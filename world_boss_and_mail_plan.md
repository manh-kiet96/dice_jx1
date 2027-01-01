# Kế Hoạch Triển Khai: Sự Kiện Boss Thế Giới & Hệ Thống Thư (Võ Lâm Bàn Cờ)

Tài liệu này mô tả chi tiết luồng hoạt động, cấu trúc dữ liệu, logic xử lý phía Server và giao diện Client cho tính năng **Boss Thế Giới (Online theo khung giờ)** và **Hộp Thư nhận thưởng**.

---
nhóm world boss ngẫu nhiên xuất hiện:
Cổ Bách (Boss Hoàng Kim môn phái - Thiên Vương)
Huyền Giác Đại Sư (Thiếu Lâm)
Đường Bất Nhiễm (Đường Môn)
Bạch Doanh Doanh (Ngũ Độc)
Thanh Tuyệt Sư Thái (Nga Mi)
Chung Linh Tú (Thúy Yên)
Hà Nhân Ngã (Cái Bang)
Đoan Mộc Duệ (Thiên Nhẫn)
Đạo Thanh Chân Nhân (Võ Đang)
Tuyền Cơ Tử (Côn Lôn)
3. Gợi ý 2 khung giờ đặc biệt (Nếu muốn làm khác biệt)
Boss Trưa (12:00): Võ Lâm Minh Chủ (Hư Ảnh) hoặc Kỳ Tài Thập Đại (máu vừa phải, dễ đánh nhanh trong giờ nghỉ trưa).

Boss Tối (20:00): Thiên Ma Giáo Chủ hoặc Độc Cô Cầu Bại (máu dày hơn, thưởng cao hơn vì giờ cao điểm đông người chơi).
-------------

## 1. Tổng Quan Luồng Hoạt Động (Core Flow)

Khác với game MMORPG đồng bộ từng khung hình, cơ chế này được thiết kế tối ưu cho **Web Game / Thủ trụ** trên hạ tầng gọn nhẹ (như Cloudflare Workers + D1 + Durable Objects):

1. **Mở sự kiện (Scheduled Open):**
   - Mỗi ngày có 2 khung giờ cố định (ví dụ: `12:00` và `20:00`, múi giờ `Asia/Ho_Chi_Minh`).
   - Thời lượng tối đa mỗi phiên: `30 phút` (hoặc đóng sớm ngay khi Boss bị tiêu diệt).
2. **Vào phòng đánh Boss & Thoát ra (Drop-in / Drop-out):**
   - Khi sự kiện mở, người chơi bấm vào phòng Boss Thế Giới để **triệu hồi & tấn công**.
   - **Boss không hiển thị thanh máu (Hidden HP)** trên Client để tạo tính bất ngờ và tránh tình trạng canh 1% máu ăn hôi.
   - Người chơi đánh xong có thể **chủ động thoát ra** (hoặc chơi tiếp các chế độ khác). Toàn bộ sát thương gây ra đã được cộng dồn trên Server. Người chơi chỉ tham gia 1 lần vào 1 khung giờ boss diễn ra thôi nhé. 
3. **Đóng sự kiện (Close Event):**
   - Xảy ra khi 1 trong 2 điều kiện đến trước:
     - **Điều kiện A (Boss chết):** Tổng sát thương cộng dồn của tất cả người chơi $\ge$ HP tối đa của Boss $\rightarrow$ ghi nhận người tung đòn cuối cùng (**Last Hit**), khóa phòng ngay lập tức.
     - **Điều kiện B (Hết giờ):** Đồng hồ đếm ngược về `00:00` nhưng Boss chưa chết $\rightarrow$ đóng phòng, không có người nhận thưởng Last Hit.
4. **Tổng kết & Gửi Thư (Settlement & Mail Dispatch):**
   - Ngay sau khi sự kiện đóng, hệ thống chạy tác vụ tổng kết:
     - Tính **tổng sát thương** của từng người chơi đã tham gia.
     - Xếp hạng **Top Sát Thương**.
     - Xác định người **Kết Liễu (Last Hit)** (nếu Boss chết).
     - Tạo thư tự động gửi vào **Hộp Thư** của từng người chơi kèm báo cáo sát thương và vật phẩm đính kèm.

---

## 2. Cấu Hình Hệ Thống (`worldBossConfig.json`)

| Tham số | Giá trị gợi ý | Ý nghĩa |
| :--- | :--- | :--- |
| `schedules` | `12:00`, `20:00` | 2 khung giờ mở Boss mỗi ngày |
| `durationMin` | `30` | Thời gian tối đa của 1 phiên đánh Boss (phút) |
| `hpMode` | `hidden_server_side` | Ẩn thanh máu phía người chơi |
| `damageBatchWindowMs` | `1500` - `2000` | Gom sát thương trên Client mỗi 1.5–2 giây gửi lên Server 1 lần |
| `antiCheatMaxDpsMultiplier` | `1.35` | Ngưỡng chặn gian lận dựa trên lực chiến/trang bị hiện tại |
| `mailExpireDays` | `7` | Tự động dọn thư sau 7 ngày để nhẹ Database |

---

## 3. Thiết Kế Cơ Sở Dữ Liệu (SQL / Cloudflare D1)

### 3.1. Bảng `boss_sessions` (Lưu các phiên Boss)
```sql
CREATE TABLE boss_sessions (
  id TEXT PRIMARY KEY,               -- VD: '2026-12-31_2000'
  boss_id TEXT NOT NULL,
  boss_name TEXT NOT NULL,
  max_hp INTEGER NOT NULL,
  current_hp INTEGER NOT NULL,
  status TEXT NOT NULL,              -- 'active' | 'killed' | 'expired'
  last_hit_user_id TEXT,             -- ID người kết liễu (NULL nếu hết giờ)
  started_at INTEGER NOT NULL,       -- Unix timestamp (ms)
  ended_at INTEGER                   -- Unix timestamp (ms)
);
```

### 3.2. Bảng `boss_damages` (Lưu tổng sát thương của từng người chơi)
```sql
CREATE TABLE boss_damages (
  session_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  total_damage INTEGER NOT NULL DEFAULT 0,
  hit_count INTEGER NOT NULL DEFAULT 0,
  last_hit_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, user_id)
);
```

### 3.3. Bảng `mails` (Hệ thống Hộp Thư & Thông Báo Sự Kiện)
```sql
CREATE TABLE mails (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,             -- ID người nhận (hoặc 'ALL' cho thông báo chung)
  type TEXT NOT NULL,                -- 'boss_reward' | 'event_notice' | 'system'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  attachments_json TEXT,             -- JSON chứa trang bị/bí kíp/ngân lượng
  is_read INTEGER NOT NULL DEFAULT 0,
  is_claimed INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX idx_mails_user ON mails(user_id, is_read, is_claimed);
```

---

## 4. Kiến Trúc Xử Lý Backend (API Endpoints)

### 4.1. `GET /api/world-boss/status`
- Trả về trạng thái sự kiện hiện tại: `inactive` (chưa đến giờ) | `active` (đang mở) | `killed` (đã bị hạ gục) | `expired` (hết giờ).
- Nếu người chơi đã đánh trong phiên, trả về `myTotalDamage` để hiển thị lại khi họ quay lại phòng.
- **Lưu ý:** Không trả về `current_hp` hoặc `max_hp` về Client khi `status === 'active'`.

### 4.2. `POST /api/world-boss/damage`
- Payload từ Client (gom mỗi 1.5–2 giây):
  ```json
  { "sessionId": "2026-12-31_2000", "damageDelta": 154200 }
  ```
- Logic xử lý trên Server (khuyên dùng **Durable Object** để xử lý tuần tự, tránh xung đột khi 2 người kết liễu cùng lúc):
  1. Kiểm tra `status === 'active'`. Nếu không, từ chối và báo sự kiện đã kết thúc.
  2. Chống gian lận: kiểm tra `damageDelta` có hợp lệ với giới hạn DPS tối đa của tài khoản không.
  3. Cộng dồn `total_damage += damageDelta` vào bản ghi của người chơi.
  4. Trừ máu Boss: `current_hp -= damageDelta`.
  5. Nếu `current_hp <= 0`:
     - Khóa ngay `status = 'killed'`, `ended_at = Date.now()`, `last_hit_user_id = currentUser.id`.
     - Kích hoạt hàm tổng kết `settleBossSession(sessionId)`.

### 4.3. Hàm tổng kết `settleBossSession(sessionId)`
1. Lấy toàn bộ danh sách `boss_damages` của phiên, sắp xếp giảm dần theo `total_damage`.
2. Duyệt từng người chơi:
   - Tính thứ hạng (`rank`).
   - Kiểm tra có phải `last_hit_user_id` không.
   - Roll vật phẩm theo bậc thưởng tương ứng (Last Hit / Top 1–10 / Tham gia).
   - Tạo nội dung thư hiển thị rõ **tổng sát thương của họ**, **hạng**, và **phần thưởng đính kèm**.
   - Ghi hàng loạt (batch insert) vào bảng `mails`.

### 4.4. Các API cho Hộp Thư
- `GET /api/mails`: Lấy danh sách thư của người chơi (kèm số lượng thư chưa đọc/chưa nhận để hiện chấm đỏ).
- `POST /api/mails/claim`: Nhận thưởng 1 thư (hoặc tất cả). **Bắt buộc dùng Transaction**: kiểm tra `is_claimed == 0` $\rightarrow$ cập nhật `is_claimed = 1` $\rightarrow$ cộng đồ/bạc vào túi đồ người chơi để chống bấm đúp nhận 2 lần.

---

## 5. Cơ Cấu Phần Thưởng Đề Xuất

| Hạng mục | Điều kiện | Phần thưởng gợi ý |
| :--- | :--- | :--- |
| **Kết liễu (Last Hit)** | Tung đòn đưa HP Boss về $\le 0$ | 1 Trang bị **Hoàng Kim (Bậc 4)** chắc chắn + 50% Bí kíp Bậc 3 + 50.000 Ngân lượng |
| **Top 1 Sát Thương** | Cao nhất phiên | 1 Trang bị Bậc 3 (Tím) + Bí kíp Bậc 3 + 30.000 Ngân lượng |
| **Top 2 - 3** | Hạng 2 đến 3 | 1 Trang bị Bậc 3 (Tím) + Bí kíp Bậc 2 + 20.000 Ngân lượng |
| **Top 4 - 10** | Hạng 4 đến 10 | 1 Trang bị Bậc 2 (Lam) + 10.000 Ngân lượng |
| **Tham gia** | `total_damage >= 10,000` | 3.000 Ngân lượng + 60% cơ hội rớt Trang bị Bậc 1 |

---

## 6. Giao Diện Người Dùng (UI/UX Checklist)

- [ ] **Sảnh chính:**
  - Icon **Boss Thế Giới** có hiệu ứng nhấp nháy/chấm đỏ khi đang trong khung giờ mở.
  - Icon **Hộp Thư** có badge đếm số thư chưa đọc / chưa nhận thưởng.
- [ ] **Trong phòng đánh Boss:**
  - Đồng hồ đếm ngược thời gian còn lại của sự kiện.
  - Hiển thị **Tổng sát thương cá nhân** của người chơi trong phiên (cập nhật mượt mà ngay trên màn hình).
  - Không hiển thị thanh máu Boss (thay bằng nhãn trạng thái: *Đang giao chiến*).
  - Nút **Rời phòng** cho phép thoát ra bất cứ lúc nào (lưu ý gửi nốt gói `damageDelta` cuối cùng trước khi thoát).
- [ ] **Màn hình Hộp Thư:**
  - Phân tab: *Tất cả*, *Thưởng Boss*, *Thông báo sự kiện*.
  - Nút **Nhận tất cả** và **Xóa thư đã đọc**.
  - Khi nhận thưởng trang bị, hiển thị popup chúc mừng kèm màu phẩm chất (Lục / Lam / Tím / Hoàng Kim).