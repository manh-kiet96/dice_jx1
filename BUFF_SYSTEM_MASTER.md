# Hệ Thống 16 Kỹ Năng Buff & Debuff — Võ Lâm Bàn Cờ

## 1. Cấu trúc thư mục chuẩn (`skill/skill_buff/`)
```text
skill/skill_buff/
├── buff_team/                    # 10 Buff Hỗ Trợ Ô Cạnh (Trên/Dưới/Trái/Phải)
│   ├── Ám_Hành_Nộ_Hỏe_buff/
│   ├── Bi_Tổ_Thanh_Phong_buff/
│   ├── Càn_Khôn_Đại_Na_Di_buff/
│   ├── Hoa_Sơn_Dẫn_buff/
│   ├── Sư_Tử_Hống_buff/
│   ├── Thanh_Âm_Phạn_Xướng_buff/
│   ├── Thanh_Phong_Phù_Buff/
│   ├── Thiên_Ma_Giải_Thế_buff/
│   ├── Tĩnh_Tâm_Quyết_buff/
│   └── Túy_Điệp_Cuồng_Vũ_buff/
│
└── cast_collision/               # 6 Debuff Quái & Boss (3 mục tiêu, 10s)
    ├── Ki_Bán_Phù_buff/
    ├── Loạn_Tâm_Cổ_buff/
    ├── Phong_Thanh_Phu_buff/
    ├── Sâu_Vô_Hình_buff/
    ├── Thâu_Thiên_Hoán_Nhật_buff/
    └── Vạn_Độc_Thực_Tâm_buff/
```

---

## 2. Cơ chế hoạt động trong trận
- **`buff_team` (10 chiêu):** Buff cho **4 ô Phù liền kề (Trên, Dưới, Trái, Phải)**. Hiệu ứng bay quanh viên Phù được buff; hỗ trợ **chồng tối đa 4 buff khác nhau** quay quanh 4 góc của 1 viên Phù.
- **`cast_collision` (6 chiêu):** Mỗi lần cast nhắm tối đa **3 Quái/Boss**, hiệu ứng bám phía trên thanh máu trong **10 giây**. Hỗ trợ **chồng tối đa 4 debuff** cùng bay quanh đầu Quái/Boss.

---

## 3. Bảng 10 Chiêu `buff_team` (Hỗ trợ Phù cạnh)

| ID | Tên Chiêu | Thư mục | Hệ | Hiệu Ứng Chính (1★ Lv.1) |
| :--- | :--- | :--- | :--- | :--- |
| `buff_am_hanh_no_hoa` | Ám Hành Nộ Hỏa | `Ám_Hành_Nộ_Hỏe_buff` | Hỏa | +35% Công, +10% Hội tâm |
| `buff_bi_to_thanh_phong` | Bí Tổ Thanh Phong | `Bi_Tổ_Thanh_Phong_buff` | Thổ | +28% Tốc đánh, +25% Thời gian hiệu ứng |
| `buff_can_khon_dai_na_di` | Càn Khôn Đại Na Di | `Càn_Khôn_Đại_Na_Di_buff` | Kim | +35% Công, +20% Hội tâm |
| `buff_hoa_son_dan` | Hoa Sơn Dẫn | `Hoa_Sơn_Dẫn_buff` | Kim | +30% Công, +18% Hội tâm |
| `buff_su_tu_hong` | Sư Tử Hống | `Sư_Tử_Hống_buff` | Thổ | +25% Tốc đánh, +12% Tỷ lệ Choáng |
| `buff_thanh_am` | Thanh Âm Phạn Xướng | `Thanh_Âm_Phạn_Xướng_buff` | Kim | +35% Công, +15% Hội tâm |
| `buff_thanh_phong_phu` | Thanh Phong Phù | `Thanh_Phong_Phù_Buff` | Thủy | +38% Tốc độ xuất chiêu |
| `buff_thien_ma` | Thiên Ma Giải Thế | `Thiên_Ma_Giải_Thế_buff` | Hỏa | +45% Công, +15% Xuyên kháng |
| `buff_tinh_tam` | Tĩnh Tâm Quyết | `Tĩnh_Tâm_Quyết_buff` | Thủy | +40 SP mỗi lần cast, +18% Tốc đánh |
| `buff_tuy_diep` | Túy Điệp Cuồng Vũ | `Túy_Điệp_Cuồng_Vũ_buff` | Mộc | +25% Công, +28% Tốc đánh |

---

## 4. Bảng 6 Chiêu `cast_collision` (Debuff Quái/Boss — 3 mục tiêu / 10s)

| ID | Tên Chiêu | Thư mục | Hệ | Hiệu Ứng Lên Quái/Boss |
| :--- | :--- | :--- | :--- | :--- |
| `debuff_ki_ban` | Kì Bán Phù | `Ki_Bán_Phù_buff` | Thủy | Làm chậm 30% & +15% Sát thương nhận vào |
| `debuff_loan_tam_co` | Loạn Tâm Cổ | `Loạn_Tâm_Cổ_buff` | Mộc | -25% Kháng & +25% Sát thương nhận vào |
| `debuff_phong_thanh_phu` | Phong Thành Phù | `Phong_Thanh_Phu_buff` | Thổ | -35% Kháng & Làm chậm 25% |
| `debuff_sau_vo_hinh` | Sâu Vô Hình | `Sâu_Vô_Hình_buff` | Mộc | **+50% Thời gian Độc/Hiệu ứng** & -20% Kháng (Combo Độc Mộc) |
| `debuff_thau_thien` | Thâu Thiên Hoán Nhật | `Thâu_Thiên_Hoán_Nhật_buff` | Kim | -35% Kháng & Cướp +10 SP mỗi mục tiêu |
| `debuff_van_doc` | Vạn Độc Thực Tâm | `Vạn_Độc_Thực_Tâm_buff` | Mộc | -35% Kháng, **+40% Độc Sát cộng dồn** & gây Độc trực tiếp |
