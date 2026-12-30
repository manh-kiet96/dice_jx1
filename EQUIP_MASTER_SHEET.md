# BẢNG ĐẶC TẢ TRANG BỊ, CHỈ SỐ & TỶ LỆ RỚT — VÕ LÂM BÀN CỜ

Tài liệu này tổng hợp toàn bộ cấu hình trang bị, công thức chỉ số tối đa (Max), quy tắc Ngũ Hành 5/5 và tỷ lệ rơi vật phẩm hiện tại trong `src/rpg/playerState.js` để bạn dễ dàng điều chỉnh về sau.

---

## 1. Phân loại Trang Bị & Số Dòng Thuộc Tính

### A. Trang bị Kỹ năng Công (`forRole = 'cast'`)
Mỗi kỹ năng Công có **4 ô trang bị**: `Vũ Khí`, `Nhẫn`, `Ngọc Bội`, `Dây Chuyền`.
- **Vũ Khí** chia theo loại tương ứng với từng kỹ năng:
  - `no` (Nỏ): Bão Vũ Lê Hoa, Thiên Liên Tứ Sát, Thiên La Địa Võng
  - `phitieu` (Phi Tiêu / Phi Đao): Cửu Cung Phi Tinh, Nhiếp Hồn Nguyệt Ảnh, Càn Khôn Nhất Trịch, Tiểu Lý Phi Đao
  - `dao` (Đao): Huyền Âm Trảm, Vô Tướng Trảm, Cửu Thiên Dương Phong, Băng Tung Vô Ảnh, Băng Tước Đoạt Kỳ
  - `bong` (Bổng): Bổng Huỳnh Lược Địa, Thiên Hạ Vô Cẩu
  - `kiem` (Kiếm): Vạn Kiếm Quy Tông, Kiếm Hoa Vân Tinh
  - `baotay` (Bao Tay): Các kỹ năng Công còn lại
- **Số dòng thuộc tính**:
  - **Bậc 1 (Lục)**: 3 dòng hiện (hệ số `mult = 1.0`)
  - **Bậc 2 (Lam)**: 3 dòng hiện + 2 dòng ẩn = **5 dòng** (`mult = 1.45`)
  - **Bậc 3 (Tím)**: 3 dòng hiện + 3 dòng ẩn = **6 dòng** (`mult = 1.95`)

### B. Trang bị Kỹ năng Hỗ Trợ (`forRole = 'buff'`)
Mỗi kỹ năng Hỗ Trợ có **3 ô trang bị**: `Vòng Tay`, `Ngọc Bội (Hỗ Trợ)`, `Dây Chuyền (Hỗ Trợ)`. Không cần Ngũ Hành.
- **Số dòng thuộc tính**:
  - **Bậc 1 (Lục)**: 3 dòng
  - **Bậc 2 (Lam)**: 4 dòng
  - **Bậc 3 (Tím)**: 5 dòng

---

## 2. Công Thức Chỉ Số & Chỉ Số Tối Đa (`max`)

Mỗi dòng chỉ số được roll ngẫu nhiên trong khoảng `[0.85 .. 1.15] × base × mult` (hoặc `[0.90 .. 1.15]` cho 3 dòng chính của đồ Công). Do đó **chỉ số Max** tại mỗi Bậc bằng `1.15 × base × mult`:

### Đồ Công (3 dòng cố định)
| Chỉ số | Base (Vũ Khí / Ngọc Bội / Khác) | Max Bậc 1 (`×1.0`) | Max Bậc 2 (`×1.45`) | Max Bậc 3 (`×1.95`) |
| --- | --- | --- | --- | --- |
| **Sát thương (Tất cả hệ)** | Vũ Khí: `11%` · Khác: `6%` | `13%` / `7%` | `18%` / `10%` | `25%` / `13%` |
| **Tốc độ xuất chiêu** | Ngọc Bội: `9%` · Khác: `4%` | `10%` / `5%` | `15%` / `7%` | `20%` / `9%` |
| **Giảm thời gian hồi chiêu** | `3.5%` | `4%` | `6%` | `8%` |

### Đồ Công (Dòng ẩn — mở ở Bậc 2 & Bậc 3)
| Chỉ số ẩn | Base | Max Bậc 2 | Max Bậc 3 | Điều kiện kích |
| --- | --- | --- | --- | --- |
| **Tỷ lệ chí mạng** | `5%` | `8%` | `11%` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |
| **Sát thương chí mạng** | `18%` | `30%` | `40%` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |
| **Thời gian thọ thương [Độc sát]** | `0.6s` | `1.00s` | `1.35s` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |
| **Thời gian làm chậm [Băng sát]** | `0.5s` | `0.83s` | `1.12s` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |
| **Thời gian thọ thương [Lôi sát]** | `0.45s` | `0.75s` | `1.01s` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |
| **Xuyên giáp mục tiêu** | `8%` | `13%` | `18%` | 3/5, 4/5 hoặc 5/5 Ngũ Hành |

### Đồ Hỗ Trợ
| Chỉ số | Base | Max Bậc 1 | Max Bậc 2 | Max Bậc 3 |
| --- | --- | --- | --- | --- |
| **Hiệu lực Hỗ trợ** | `9%` | `10%` | `15%` | `20%` |
| **Tốc độ xuất chiêu Hỗ trợ** | `7%` | `8%` | `12%` | `16%` |
| **Giảm thời gian hồi chiêu** | `5%` | `6%` | `8%` | `11%` |
| **Thời gian duy trì Hỗ trợ** | `0.8s` | `0.92s` | `1.33s` | `1.79s` |
| **Tăng hiệu quả giảm giáp quái** | `6%` | `7%` | `10%` | `13%` |

---

## 3. Quy Tắc Kích Hoạt Ngũ Hành (5/5)

- Bản thân Kỹ năng Công mang **1 hệ** (ví dụ: **Mộc** = `1/5`).
- 4 món trang bị gắn lên kỹ năng đó (**Vũ Khí, Nhẫn, Ngọc Bội, Dây Chuyền**) phải mang **4 hệ còn lại khác nhau** (ví dụ: **Kim, Thủy, Hỏa, Thổ**) thì mới đạt **5/5 Ngũ Hành**.
- Nếu 2 món trùng hệ hoặc trùng với hệ của kỹ năng thì chỉ tính 1 lần, phần còn lại sẽ không phát sáng kích hoạt.

---

## 4. Tỷ Lệ Rớt Đồ & Bí Kíp (Hiện Tại)

| Nguồn rơi | Trang bị Bậc 1 (Lục) | Trang bị Bậc 2 (Lam) | Trang bị Bậc 3 (Tím) | Bí Kíp Bậc 2 | Bí Kíp Bậc 3 |
| --- | --- | --- | --- | --- | --- |
| **Vượt Ải Luyện** | `15%` | `10%` | `3%` | `1%` | `0.5%` |
| **Thua Ải Luyện** (theo % tiến độ) | Theo tiến độ | Theo tiến độ | — | — | — |
| **Boss Thường** (3 Boss/ngày) | Cao | Trung bình | Thấp | Theo ải | — |
| **Boss Tinh Anh** (2 khung giờ) | — | Cao | Trung bình | Có | Thấp |
| **Boss Hoàng Kim** (1 khung giờ) | — | — | **100%** (có tỷ lệ ra VK Hoàng Kim) | Có | Cao hơn |
