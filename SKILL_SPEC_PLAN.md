# BẢNG ĐẶC TẢ KỸ NĂNG CHUẨN (SKILL_SPEC_PLAN)
Tài liệu này là **mẫu chuẩn** để bạn đặt trực tiếp vào từng thư mục kỹ năng (ví dụ: `skill/kim/skill_360do/skill_01/skill.json` hoặc `spec.md`). Khi có file này trong từng thư mục, mình sẽ đọc và triển khai đúng 100% logic, kích thước, tâm ảnh và thông số mà không cần đoán hay chỉnh sửa nhiều lần.

---

## 1. Cấu trúc thư mục chuẩn cho 1 Kỹ Năng (Skill)
```text
skill/
  <he>/                      # kim | moc | thuy | hoa | tho
    <loai_skill>/            # skill_360do | skill_fly | skill_trap
      skill_01/
        skill.json           # File đặc tả thông số (theo mẫu mục 2 bên dưới)
        icon_dice.webp       # Icon hiển thị trên ô bàn cờ 3x5 & thẻ Deck
        pre_cast.png         # (Tuỳ chọn) Hiệu ứng tụ khí tại ô Phù khi xuất chiêu (APNG hoặc WebP)
        main_cast...         # Sprite đạn bay 16 hướng / hiệu ứng bám quái / bẫy mặt đất
        collision...         # (Tuỳ chọn) Hiệu ứng nổ khi trúng quái hoặc khi bẫy kích hoạt
```

---

## 2. File mẫu soạn sẵn: `skill_template.json`
Bạn chỉ cần copy file [skill_template.json](file:///Users/xiangyu/Documents/jx1_dice/skill_template.json) bỏ vào thư mục skill mới (đổi tên thành `skill.json`) rồi điền các thông số cơ bản (`baseStats`, `statusEffects`, `assets`). Nếu mục nào không dùng (ví dụ `trapConfig` trên skill bắn 360°), bạn cứ để nguyên `0` hoặc xóa bớt đều được.

### Giải thích các nhóm trường trong [skill_template.json](file:///Users/xiangyu/Documents/jx1_dice/skill_template.json) (để trống `null` hoặc `""` nếu chiêu không dùng):
- **`damageType` (Loại sát thương Ngũ Hành):**
  - `kim` → `kim_sat` (Kim Sát)
  - `moc` → `doc_sat` (Độc Sát)
  - `thuy` → `bang_sat` (Băng Sát)
  - `hoa` → `hoa_sat` (Hỏa Sát)
  - `tho` → `loi_sat` (Lôi Sát)
- **`combat`:**
  - `hitCount`: 1 lần cast giật sát thương bao nhiêu lần.
  - `damagePerHit`: Lượng sát thương mỗi lần giật.
  - `castTimeSec`: Tốc độ thi triển (thời gian tụ chiêu trước khi xuất đòn).
  - `cooldownSec`: Tốc độ xuất skill / hồi chiêu (giây).
  - `projectileSpeed`: Tốc độ bay của skill (px/giây).
- **`durationAndDot`:**
  - `enemyEffectDurationSec`: Thời gian tồn tại sát thương/hiệu ứng bám lên quái (giây).
  - `dotTickMs`: Nhịp giật sát thương lên quái (ms, ví dụ `250` hoặc `500`).
  - `groundDurationSec`: Thời gian hiệu ứng tồn tại trên mặt đường (giây, ví dụ `3.5` hoặc `4.0`).
  - `groundTickMs`: Nhịp giật sát thương trên mặt đường (ms).
- **`tags`** & **`scaling.unlocks`**: Hỗ trợ cộng chỉ số từ Trang bị / Tâm pháp và mở khóa mốc sao `pip4` / `pip7`.

---

## 3. Công thức Sát thương & Tích hợp Trang bị (Stat Pipeline)

Để sau này gắn **Trang bị (Vũ khí, Nhẫn, Ngọc bội, Áo...)**, **Tâm pháp**, và **Ngũ hành tương khắc** mà không bị lỗi cân bằng, engine sẽ tính theo đúng 4 tầng cộng dồn:

1. **Tầng 1 — Chỉ số gốc + Cộng thẳng (Flat Bonus từ Trang bị):**
   - `FlatDamage = baseStats.damage + Equip.flatDamage`
   - `CritChance = baseStats.critChance + Equip.critChance`
2. **Tầng 2 — Cộng phần trăm theo Hệ / Tag / Cấp sao / Level:**
   - `PctMult = 1 + (Level - 1) × 0.30 + (Chấm - 1) × 0.15 + Equip.elementDamagePct[element] + Equip.tagDamagePct[tags]`
   - `AtkSpeedMult = 1 + (Chấm - 1) × 0.28 + (Level - 1) × 0.08 + Equip.attackSpeedPct`
3. **Tầng 3 — Nhân tương khắc Ngũ Hành & Chí Mạng:**
   - `ElementCounterMult`: Tương khắc (`1.25`), bị khắc (`0.85`), bình thường (`1.0`).
   - `CritMult`: Nếu nổ chí mạng -> nhân `(baseStats.critDamageMult + Equip.critDamageBonus)`.
4. **Kết quả cuối:**
   - `FinalDamage = FlatDamage × PctMult × ElementCounterMult × CritMult`
   - `FinalCooldown = baseStats.cooldownSec / AtkSpeedMult`

---

## 3. Giải thích 4 Loại `skill_type` & Quy trình chạy hiệu ứng

### Loại 1: `projectile_360` (Bắn đạn 16 hướng / APNG bám mục tiêu)
- **Khi xuất chiêu:** Chạy `pre_cast` tại ô Phù (`size: 36-38px`), bắn **1 đường đạn** (`projectileCount: 1`) bay về phía quái dẫn đầu.
- **Hướng bay:** Tự động chọn 1 trong 16 hướng khớp góc bay + xoay bù góc dư (`±11.25°`) để bay mượt 360°.
- **Nếu quái chết giữa đường:** Chỉ chuyển sang quái kế tiếp nếu nằm ngay phía trước (`< 130px`, góc `±75°`); nếu không có thì bay thẳng qua vị trí cuối và mờ tan biến (`0.35s`).
- **Khi trúng quái:** Gây `damage` + áp hiệu ứng (làm chậm / độc), phát `collision` tại tâm quái (hoặc tại `anchorX, anchorY` nếu tâm ảnh gốc bị lệch). Nếu quái chết khi dính đòn, `collision` vẫn chạy hết số frame rồi mới biến mất.

### Loại 2: `fly_instant` (Giáng trực tiếp xuống tâm quái - Hệ Thủy)
- **Khi xuất chiêu:** Quét quái trong `castRange` -> phát `pre_cast` tại ô Phù -> giáng thẳng `main_cast` vào tâm quái và gây sát thương tức thì.

### Loại 3: `fly_moc` (Bám quái 3s + bung phụ 4 hướng - Hệ Mộc)
- **Khi xuất chiêu:**
  1. `main_cast` bám chặt vào tâm quái trong `latchDurationSec` (**3.0s**), rút sát thương mỗi `dotTickMs` (**250ms**).
  2. Nếu quái chết trong lúc còn thời gian bám: `main_cast` **giữ nguyên tại vị trí cuối** cho đến hết 3 giây và **vẫn rút sát thương các quái sau đi qua** vùng bán kính `28px`.
  3. Ngay sau khi `main_cast` cast xong: `main_cast_360do` (hiệu ứng phụ, **không gây sát thương**) sẽ bung **3 đợt liên tiếp** theo 4 hướng ngẫu nhiên bay thẳng rồi kết thúc.

### Loại 4: `trap` (Đặt bẫy đón đầu trên đường đi)
- **Khi xuất chiêu:** Quét quái trong `castRange`, dự đoán điểm đón đầu `lookAheadDist` (`65px`) trên đường đi và đặt `skill_trap`.
- **Khi quái đạp trúng:** Bẫy chuyển sang trạng thái **cháy trên mặt đất** trong `burnDurationSec` (**3.5s**), chồng 3 lớp lửa `collision` kích thước lớn (`112px`). Bất kỳ quái nào đi qua vùng cháy đều dính sát thương định kỳ mỗi `500ms` + làm chậm.

---

## 4. Công thức Sát thương, Cooldown & Nâng cấp (Random Dice)
- **Sát thương thực tế:**  
  `Damage = baseDamage × (1 + (Level - 1) × 0.30) × (1 + (Chấm - 1) × 0.15)`
- **Thời gian hồi chiêu (Cooldown):**  
  `Cooldown = cooldownSec / (1 + (Chấm - 1) × 0.28 + (Level - 1) × 0.08)`
- **Nâng bậc Chấm (`1★ → ★7`):** Mặc định **không tăng số lượng đạn**, chỉ tăng **% sát thương** và **tốc độ đánh**. Có thể khai báo thêm `star7Bonus` hoặc `unlockAtPip` nếu muốn mở khóa hiệu ứng đặc biệt ở cấp cao (ví dụ `★4` hoặc `★7`).
