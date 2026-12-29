# BẢNG ĐẶC TẢ TOÀN BỘ 36 KỸ NĂNG — VÕ LÂM BÀN CỜ THỦ TRẬN

> **Đã điền sẵn toàn bộ thông số nền** theo đúng các giá trị đã test & cân bằng theo từng Class (01 / 02 / 03). Bạn chỉ cần rà soát, chỉnh lại con số mong muốn hoặc điền thêm mô tả đặc biệt.

## 1. Cơ chế Class & Luyện Bí Kíp (Cấp 1 → Cấp 20)
- **Class 01 (Mặc định):** Vào game có sẵn ngay từ đầu. Luyện từ **Cấp 1 → Cấp 20** để tăng sát thương gốc và tốc độ đánh.
- **Class 02 & Class 03 (Học Bí Kíp):** Cần tìm/học **Bí Kíp** tương ứng để mở khóa. Sau khi mở, kỹ năng bắt đầu ở **Cấp 1** và phải luyện công lên **Cấp 20 (MAX)** mới mở khóa **full hiệu ứng kỹ năng** (`unlock_lv10`, `unlock_lv20_full`) và đạt **sát thương tối đa**.

## 2. Bảng chú thích chi tiết các trường
| Trường | Ý nghĩa | Ghi chú |
|---|---|---|
| `damageType` | Loại sát thương Ngũ Hành | `kim_sat` (Kim), `doc_sat` (Mộc), `bang_sat` (Thủy), `hoa_sat` (Hỏa), `loi_sat` (Thổ) |
| `castRange` | Tầm đánh (px) | `999` = toàn bản đồ; Fly ~`270-290`; Trap ~`340` |
| `castTimeSec` | Tốc độ thi triển (giây) | Thời gian tụ `pre_cast` trước khi xuất chiêu |
| `cooldownSec` | Tốc độ xuất skill / hồi chiêu (giây) | Thời gian chờ giữa 2 lần đánh |
| `projectileSpeed` | Tốc độ bay của skill (px/giây) | `null` nếu là Fly/Trap |
| `projectileCount` | Số đường đạn bắn ra mỗi lần cast | Mặc định `1`, riêng chiêu chùm thẳng là `3` |
| `hitCount` | Số lần giật sát thương trong 1 lần cast | `1` cho đạn đơn; `6-12` cho chiêu đốt theo nhịp |
| `damagePerHit_Lv1` / `Lv20` | Sát thương mỗi lần giật ở Cấp 1 và Cấp 20 | Tự tăng tiến đều từ Cấp 1 lên Cấp 20 |
| `enemyEffectDurationSec` | Thời gian sát thương/hiệu ứng tồn tại trên quái (s) | `null` nếu đánh 1 lần rồi thôi |
| `dotTickMs` | Nhịp giật sát thương trên quái (ms) | VD: `250` = 4 lần/giây, `500` = 2 lần/giây |
| `groundDurationSec` | Thời gian hiệu ứng tồn tại trên mặt đường (s) | Dùng cho Trap & Fly đánh xuống đất |
| `groundTickMs` | Nhịp giật sát thương trên mặt đường (ms) | VD: `500` |
| `slowPct` / `armorBreakPct` / `stunDurationSec` | Làm chậm / Giảm giáp / Choáng | Để `null` nếu không có |

---

## HỆ KIM (Kim Sát)

### Tam Giới Quy Thien — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/kim/skill_360do/Tam_Giới_Quy_Thien_class_03`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: kim
ten: "Tam Giới Quy Thien"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: kim_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Vô Tướng Trảm — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/kim/skill_360do/Vô_Tướng_Trảm_class_02`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: kim
ten: "Vô Tướng Trảm"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: kim_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 590       # Tốc độ bay của skill (px/giây)
  projectileCount: 3          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 120       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 390      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Tăng góc quét & +15% sát thương tia"
  unlock_lv20_full: "Bắn 5 tia thẳng xuyên 1 mục tiêu"
ghi_chu_rieng: "Bung 3 tia thẳng về hướng mục tiêu (không homing)."
```

## HỆ MỘC (Độc Sát)

### Càn Khôn Nhất Trịch — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Càn_Khôn_Nhất_Trịch_Class02`
- **Files:** `icon_dice.webp`, `main_cast03.png`, `pre_cast.png`, `sollision03.png`
```yaml
he: moc
ten: "Càn Khôn Nhất Trịch"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 138       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 442      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.5  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Cửu Cung Phi Tinh — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Cửu_Cung_Phi_Tinh_clas03`
- **Files:** `collision.gif`, `cuucung.png`, `icon_dice.webp`, `main_cast_360do.gif`, `main_fly_around_dice.gif`, `readme.rtf`, `sollision.webp`
```yaml
he: moc
ten: "Cửu Cung Phi Tinh"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.15           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 540       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 140       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 460      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.0  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Giảm số lần tích luân xuống 3 cast/+1 luân"
  unlock_lv20_full: "Tia phụ gây 75% sát thương thay vì 50%"
ghi_chu_rieng: "Boomerang: chạm quái nổ DoT 2s rồi bay ngược về Dice; mỗi 4 cast tích +1 luân xoay quanh (max 20)."
```

### Hình Tiêu Cốt Lập — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Hình_Tiêu_Cốt_Lập_class03`
- **Files:** `5bfa7e73.webp`, `collision.gif`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: moc
ten: "Hình Tiêu Cốt Lập"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.5  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Huyền Âm Trảm — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Huyền_Âm_Trảm_Class02`
- **Files:** `61605646.webp`, `collision.png`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: moc
ten: "Huyền Âm Trảm"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 915       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 90       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 290      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.5  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Tăng tốc độ xuất chiêu thêm 15%"
  unlock_lv20_full: "Mỗi đòn thứ 5 gây gấp đôi sát thương độc"
ghi_chu_rieng: "Xuất chiêu cực nhanh (0.3s) & bay nhanh x1.5 (915 px/s)."
```

### Nhiếp Hồn Nguyệt Ảnh — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02`
- **Files:** `collision.png`, `collision01.png`, `icon_dice.webp`, `main_cast01_360do.webp`, `pre_cast.png`
```yaml
he: moc
ten: "Nhiếp Hồn Nguyệt Ảnh"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 138       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 442      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.5  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Thiên La Địa Võng — `Class 01` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/moc/skill_360do/Thiên_La_Địa_Võng_class01`
- **Files:** `collision.png`, `icon_dice.png`, `main_cast_360do.webp`, `pre_cast.gif`
```yaml
he: moc
ten: "Thiên La Địa Võng"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_360do
damageType: doc_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 560       # Tốc độ bay của skill (px/giây)
  projectileCount: 3          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 115       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 370      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 2.5  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 500               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Kéo dài thời gian độc lên 3.5s"
  unlock_lv20_full: "Trúng đích nổ lan độc 40px"
ghi_chu_rieng: "Bung 3 tia thẳng không homing, gây độc rút máu."
```

### Âm Phong Thực Cốt — `Class 02` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02`
- **Files:** `collision.png`, `fly_main_cast01.png`, `fly_main_cast02.png`, `fly_main_cast03.png`, `icon_dice.webp`, `pre_cast.png`
```yaml
he: moc
ten: "Âm Phong Thực Cốt"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: doc_sat
thong_so_chien_dau:
  castRange: 280              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.2           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 3                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 145       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 450      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Giảm hồi chiêu xuống 1.8s"
  unlock_lv20_full: "Tầng 3 nổ lan toàn vùng 60px"
ghi_chu_rieng: "Chuỗi 3 tầng: cast01 -> 50% chồng cast02 -> 50% chồng cast03 + collision."
```

### Bão Vũ Lê Hoa — `Class 02` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02`
- **Files:** `collision.png`, `fly_main_cast.png`, `fly_main_cast01_360do.webp`, `icon_dice.webp`, `pre_cast.png`
```yaml
he: moc
ten: "Bão Vũ Lê Hoa"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: doc_sat
thong_so_chien_dau:
  castRange: 280              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.9           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 12                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 85       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 280      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 3.0  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 250               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Phi đao phụ làm chậm 15%"
  unlock_lv20_full: "Tăng bán kính vùng bám lên 45px"
ghi_chu_rieng: "Bám quái 3s rút dame mỗi 250ms + 3 đợt phi đao 4 hướng bay xuyên."
```

### Thiên Liên Tứ Sát — `Class 03` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/moc/skill_fly/Thiên_Liên_Tứ_Sát_class03`
- **Files:** `collision.png`, `fly_main_cast.png`, `fly_main_cast03_360do.webp`, `icon_dice.webp`
```yaml
he: moc
ten: "Thiên Liên Tứ Sát"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: doc_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.1           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 210       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 672      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Tiểu Lý Phi Đao — `Class 01` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/moc/skill_fly/Tiểu_Lý_Phi_Đao_class01`
- **Files:** `fly_main_cast.png`, `icon_dice.webp`, `pre_cast.gif`
```yaml
he: moc
ten: "Tiểu Lý Phi Đao"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_fly
damageType: doc_sat
thong_so_chien_dau:
  castRange: 280              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.8           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 12                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 75       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 240      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: 3.0  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: 250               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng phạm vi DoT khi quái chết lên 42px"
  unlock_lv20_full: "Tăng số đợt tia phụ lên 5 đợt"
ghi_chu_rieng: "Bám quái 3s rút dame mỗi 250ms (quái chết vẫn giữ tại chỗ gây dame quái sau) + 3 đợt tia phụ 4 hướng xuyên."
```

### Hàn Băng Thích — `Class 02` · `Đặt bẫy trên đường (Trap)`
- **Thư mục:** `skill/moc/skill_trap/Hàn_Băng_Thích_Class02`
- **Files:** `collision_frame.png`, `icon_dice.webp`, `pre_cast.png`, `skill_trap.webp`
```yaml
he: moc
ten: "Hàn Băng Thích"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_trap
damageType: doc_sat
thong_so_chien_dau:
  castRange: 340              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 7                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 131       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 419      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.5       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.35               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 0.8       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 56              # Bán kính sát thương vùng (px)
  lookAheadDist: 65          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: 28             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Loạn Hoàn Kich — `Class 03` · `Đặt bẫy trên đường (Trap)`
- **Thư mục:** `skill/moc/skill_trap/Loạn_Hoàn_Kich_class03`
- **Files:** `icon_dice.webp`, `pre_cast.png`, `skill_trap.png`, `sollision_frame.webp`
```yaml
he: moc
ten: "Loạn Hoàn Kich"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_trap
damageType: doc_sat
thong_so_chien_dau:
  castRange: 340              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 7                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 158       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 506      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.5       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.35               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 0.8       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 56              # Bán kính sát thương vùng (px)
  lookAheadDist: 65          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: 28             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Xuyên Tâm Thích — `Class 01` · `Đặt bẫy trên đường (Trap)`
- **Thư mục:** `skill/moc/skill_trap/Xuyên_Tâm_Thích_Class01`
- **Files:** `collision_frame.png`, `icon_dice.png`, `pre_cast.png`, `skill_trap.png`
```yaml
he: moc
ten: "Xuyên Tâm Thích"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_trap
damageType: doc_sat
thong_so_chien_dau:
  castRange: 340              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 7                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 105       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 336      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.5       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.35               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 0.8       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 56              # Bán kính sát thương vùng (px)
  lookAheadDist: 65          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: 28             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng +10% sát thương cơ bản"
  unlock_lv20_full: "Đạt sát thương tối đa Cấp 20"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Địa Diệm Hỏa — `Class 02` · `Đặt bẫy trên đường (Trap)`
- **Thư mục:** `skill/moc/skill_trap/Địa_Diệm_Hỏa_class02`
- **Files:** `collision_frame.png`, `icon_dice.webp`, `pre_cast.png`, `skill_trap.png`
```yaml
he: moc
ten: "Địa Diệm Hỏa"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_trap
damageType: doc_sat
thong_so_chien_dau:
  castRange: 340              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 7                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 131       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 419      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.5       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.35               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 0.8       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 56              # Bán kính sát thương vùng (px)
  lookAheadDist: 65          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: 28             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Độc Thích Cốt — `Class 01` · `Đặt bẫy trên đường (Trap)`
- **Thư mục:** `skill/moc/skill_trap/Độc_Thích_Cốt_class01`
- **Files:** `collision_frame.png`, `icon_dice3.png`, `pre_cast.png`, `skill_trap.png`
```yaml
he: moc
ten: "Độc Thích Cốt"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_trap
damageType: doc_sat
thong_so_chien_dau:
  castRange: 340              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 7                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 105       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 336      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.5       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.35               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 0.8       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 56              # Bán kính sát thương vùng (px)
  lookAheadDist: 65          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: 28             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng +10% sát thương cơ bản"
  unlock_lv20_full: "Đạt sát thương tối đa Cấp 20"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

## HỆ THỦY (Băng Sát)

### Băng Tung Vô Ảnh — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/thuy/skill_360do/Băng_Tung_Vô_Ảnh_class02`
- **Files:** `collision.gif`, `icon_dice.png`, `main_cast_360do.webp`, `pre_cast.png`, `readme.rtf`
```yaml
he: thuy
ten: "Băng Tung Vô Ảnh"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: bang_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 138       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 442      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.25               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Băng Tước Đoạt Kỳ — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/thuy/skill_360do/Băng_Tước_Đoạt_Kỳ_class03`
- **Files:** `icon_dice.png`, `main_cast02_16frame_360do.webp`, `pre_cast.png`, `sollision01.png`, `sollision02.png`
```yaml
he: thuy
ten: "Băng Tước Đoạt Kỳ"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: bang_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.05           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 560       # Tốc độ bay của skill (px/giây)
  projectileCount: 3          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 120       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 390      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.2               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.2       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Tăng số tia từ 3 -> 4 tia"
  unlock_lv20_full: "Làm chậm tăng lên 35% trong 2s"
ghi_chu_rieng: "Bung 3 tia thẳng về hướng mục tiêu lúc cast (không homing)."
```

### Kiếm Hoa Văn Tinh — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/thuy/skill_360do/Kiếm_Hoa_Văn_Tinh_class03`
- **Files:** `collission01.png`, `collission02.webp`, `icon_dice.png`, `main_cast_16frame_360do.webp`, `pre_cast.png`
```yaml
he: thuy
ten: "Kiếm Hoa Văn Tinh"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: bang_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.25               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Lục Mạch Thần Kiếm — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03`
- **Files:** `collision_sword01.png`, `collision_sword02.png`, `collision_sword03.png`, `collision_sword04.png`, `collision_sword05.png`, `collision_sword06.png`, `icon_dice.png`, `main_cast_360do_sword_01.png`, `main_cast_360do_sword_02.png`, `main_cast_360do_sword_03.png`, `main_cast_360do_sword_04.png`, `main_cast_360do_sword_05.png`, `main_cast_360do_sword_06.png`, `pre_cast.png`
```yaml
he: thuy
ten: "Lục Mạch Thần Kiếm"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: bang_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.85           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 620       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 170       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 560      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.25               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mỗi 3 lần cast phóng 2 kiếm liên tiếp"
  unlock_lv20_full: "Mở khóa cộng hưởng 6 kiếm gây nổ Băng Sát AoE"
ghi_chu_rieng: "Mỗi lần cast chọn ngẫu nhiên 1 trong 6 thanh kiếm (hướng mũi xuống +90°) + collision tương ứng, bay 360°."
```

### Nhất Dương Chỉ — `Class 01` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01`
- **Files:** `collission01.png`, `icon_dice.webp`, `main_cast_360do_01.webp`, `main_cast_360do_03.webp`, `main_cast_360do_04.webp`, `main_cast_360do_05.webp`, `pre_cast.png`
```yaml
he: thuy
ten: "Nhất Dương Chỉ"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_360do
damageType: bang_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.05           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 110       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 352      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.25               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng +10% sát thương cơ bản"
  unlock_lv20_full: "Đạt sát thương tối đa Cấp 20"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Băng Vũ Lạc Tinh — `Class 03` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/thuy/skill_fly/Băng_Vũ_Lạc_Tinh_class03`
- **Files:** `fly_main_cast.webp`, `icon_dice.webp`, `pre_cast.webp`
```yaml
he: thuy
ten: "Băng Vũ Lạc Tinh"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: bang_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.2           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 8                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 140       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 440      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 4.0       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.3               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.0       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 46              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Tăng bán kính vùng băng lên 60px"
  unlock_lv20_full: "Quái đứng trong vùng >2s bị đóng băng 0.8s"
ghi_chu_rieng: "Đánh xuống mặt đất tại vị trí quái (không bám), tồn tại 4s gây sát thương & làm chậm mọi quái đi vào."
```

### Phong Sương Toái ảnh — `Class 01` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/thuy/skill_fly/Phong_Sương_Toái_ảnh_class01`
- **Files:** `collision.png`, `fly_main_cast01.png`, `icon_dice.png`, `pre_cast.png`
```yaml
he: thuy
ten: "Phong Sương Toái ảnh"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_fly
damageType: bang_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.1           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 140       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 448      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng +10% sát thương cơ bản"
  unlock_lv20_full: "Đạt sát thương tối đa Cấp 20"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

## HỆ HỎA (Hỏa Sát)

### Bổng Huýnh Lược Địa — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/hoa/skill_360do/Bổng_Huýnh_Lược_Địa_class_03`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: hoa
ten: "Bổng Huýnh Lược Địa"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Phi Long Tại thiên — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/hoa/skill_360do/Phi_Long_Tại_thiên_class_02`
- **Files:** `collision.png`, `icon_dice.png`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: hoa
ten: "Phi Long Tại thiên"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 138       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 442      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Thiên Hạ Vô Cẩu — `Class 02` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/hoa/skill_360do/Thiên_Hạ_Vô_Cẩu_class_02`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.webp`, `pre_cast.png`
```yaml
he: hoa
ten: "Thiên Hạ Vô Cẩu"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.0           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 138       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 442      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Tật Hỏa Liêu Nguyên — `Class 03` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03`
- **Files:** `collision.png`, `fly_main_cast.gif`, `fly_main_cast_down.png`, `icon_dice.webp`, `pre_cast.png`
```yaml
he: hoa
ten: "Tật Hỏa Liêu Nguyên"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.3           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 6                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 175       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 560      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.0       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 38              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Tăng nhịp đốt mỗi 350ms"
  unlock_lv20_full: "Biển lửa mở rộng gấp đôi & +25% Hỏa Sát"
ghi_chu_rieng: "fly_main_cast_down rơi xuống đất -> biển lửa mặt đường 3s (không bám Boss)."
```

### Thiên Ngoại Lưu Tinh — `Class 02` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02`
- **Files:** `a95a330b.webp`, `collision.png`, `fly_main_cast.png`, `fly_main_cast_down.png`, `pre_cast.png`
```yaml
he: hoa
ten: "Thiên Ngoại Lưu Tinh"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.2           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 6                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 160       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 510      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 3.0       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Kéo dài lửa mặt đường lên 4s"
  unlock_lv20_full: "Khi chạm đất gọi thêm 1 thiên thạch phụ"
ghi_chu_rieng: "fly_main_cast_down rơi từ trên đầu quái -> chạm đất cháy mặt đường 3s (không bám Boss)."
```

### Thôi Sơn Điền Hải — `Class 01` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01`
- **Files:** `fly_main_cast01.png`, `fly_main_cast02.png`, `fly_main_cast03.png`, `fly_main_cast04.png`, `icon_dice.png`, `pre_cast.png`
```yaml
he: hoa
ten: "Thôi Sơn Điền Hải"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_fly
damageType: hoa_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.1           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 6                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 130       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 410      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "+20% bán kính nổ"
  unlock_lv20_full: "Gây thêm hiệu ứng thiêu đốt 2s"
ghi_chu_rieng: "Hỏa trụ giáng thẳng mục tiêu."
```

## HỆ THỔ (Lôi Sát)

### Cửu Thiên Dương Phong — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/tho/skill_360do/Cửu_Thiên_Dương_Phong_class03`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.png`, `pre_cast.webp`
```yaml
he: tho
ten: "Cửu Thiên Dương Phong"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: loi_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.15               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Nộ Lôi Chỉ — `Class 01` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/tho/skill_360do/Nộ_Lôi_Chỉ_class01`
- **Files:** `collision.png`, `icon_dice.png`, `main_cast_360do.webp`, `pre_cast.webp`
```yaml
he: tho
ten: "Nộ Lôi Chỉ"
class: 1                      # Mặc định có sẵn khi vào game
loai_skill: skill_360do
damageType: loi_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 1.05           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 110       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 352      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.15               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Mặc định có sẵn khi vào game"
  unlock_lv10: "Tăng +10% sát thương cơ bản"
  unlock_lv20_full: "Đạt sát thương tối đa Cấp 20"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Vạn Kiếm Quy tông — `Class 03` · `Bắn đạn 360° (Projectile)`
- **Thư mục:** `skill/tho/skill_360do/Vạn_Kiếm_Quy_tông_class03`
- **Files:** `collision.png`, `icon_dice.webp`, `main_cast_360do.webp`, `pre_cast.webp`
```yaml
he: tho
ten: "Vạn Kiếm Quy tông"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_360do
damageType: loi_sat
thong_so_chien_dau:
  castRange: 999              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 0.95           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: 580       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 165       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 528      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: 0.15               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: 1.5       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: null              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Lôi Động Cửu Thiên — `Class 02` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02`
- **Files:** `fly_main_cast01.png`, `fly_main_cast02.png`, `fly_main_cast03.png`, `icon_dice.webp`, `pre_cast.webp`, `readme.rtf`
```yaml
he: tho
ten: "Lôi Động Cửu Thiên"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: loi_sat
thong_so_chien_dau:
  castRange: 290              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.4           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 8                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 155       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 500      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: 4.0       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: 500            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 32              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Giảm hồi chiêu xuống 1.9s"
  unlock_lv20_full: "Tia sét giật thêm 1 lần choáng 0.5s"
ghi_chu_rieng: "Gom đủ chuỗi 01 -> 02 -> 03 thành 1 tia, giáng 3 tia gần nhau và lưu điện trên mặt đường 4s."
```

### Thiên Lôi Chấn Nhạc — `Class 03` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03`
- **Files:** `fly_main_cast01.png`, `fly_main_cast02.png`, `fly_main_cast03.png`, `fly_main_cast04.png`, `icon_dice.webp`, `pre_cast.webp`
```yaml
he: tho
ten: "Thiên Lôi Chấn Nhạc"
class: 3                      # Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: loi_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.1           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 210       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 672      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 03) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```

### Thiên Địa Vô Cực — `Class 02` · `Giáng / Bám mục tiêu (Fly)`
- **Thư mục:** `skill/tho/skill_fly/Thiên_Địa_Vô_Cực_class02`
- **Files:** `fly_main_cast.png`, `icon_dice.webp`, `pre_cast.webp`
```yaml
he: tho
ten: "Thiên Địa Vô Cực"
class: 2                      # Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng
loai_skill: skill_fly
damageType: loi_sat
thong_so_chien_dau:
  castRange: 270              # Tầm đánh (px)
  castTimeSec: 0.15           # Tốc độ thi triển (giây)
  cooldownSec: 2.1           # Tốc độ xuất skill / hồi chiêu (giây)
  projectileSpeed: null       # Tốc độ bay của skill (px/giây)
  projectileCount: 1          # Số đường đạn mỗi lần cast
  hitCount: 1                 # Số lần giật sát thương trong 1 lần cast
  damagePerHit_Lv1: 175       # Sát thương mỗi lần giật ở Cấp 1
  damagePerHit_Lv20: 560      # Sát thương mỗi lần giật tối đa ở Cấp 20
  critChance: 0.05            # Tỷ lệ chí mạng (5%)
  critDamageMult: 1.5         # Hệ số sát thương chí mạng
hieu_ung_thoi_gian:
  enemyEffectDurationSec: null  # Thời gian sát thương/hiệu ứng bám lên quái (s)
  dotTickMs: null               # Nhịp giật sát thương trên quái (ms)
  groundDurationSec: null       # Thời gian hiệu ứng tồn tại trên mặt đường (s)
  groundTickMs: null            # Nhịp giật sát thương trên mặt đường (ms)
khong_che_va_ho_tro:
  slowPct: null               # Làm chậm quái (0.25 = 25%)
  slowDurationSec: null       # Thời gian làm chậm (s)
  armorBreakPct: null         # Giảm giáp / tăng sát thương nhận vào
  stunDurationSec: null       # Thời gian choáng (s)
  aoeRadius: 36              # Bán kính sát thương vùng (px)
  lookAheadDist: null          # Khoảng đón đầu đặt bẫy trên đường đi (px)
  trapRadius: null             # Bán kính kích hoạt bẫy (px)
luyen_bi_kip_lv1_to_lv20:
  mo_ta_class: "Học Bí Kíp (Class 02) để mở, luyện Cấp 1 -> Cấp 20 để mở full hiệu ứng"
  unlock_lv10: "Mở rộng hiệu ứng & +15% sát thương"
  unlock_lv20_full: "Mở khóa full hiệu ứng kỹ năng & sát thương tối đa"
ghi_chu_rieng: "Đang dùng cấu hình chuẩn theo loại skill."
```
