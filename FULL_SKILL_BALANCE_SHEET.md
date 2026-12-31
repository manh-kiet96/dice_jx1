# BẢNG THÔNG SỐ CHI TIẾT TOÀN BỘ 53 KỸ NĂNG (ĐỂ CHỈNH SỬA)

> **Chú thích các trường thông số:**
> - `damageType`: Loại sát thương Ngũ Hành (`Kim Sát`, `Độc Sát`, `Băng Sát`, `Hỏa Sát`, `Lôi Sát`).
> - `hitBreakdown`: Số lần giật sát thương (`hitCount`) & cơ cấu từng hit mỗi lần tung chiêu.
> - `damageLv1` / `damageLv20`: Sát thương gốc Cấp 1 -> Cấp 20.
> - `cooldown`: Thời gian xuất chiêu (s) · `speed`: Tốc độ bay · `castRange`: Tầm đánh (`999` = Toàn bản đồ, `450` = Duy trì/AoE, `300` = Bẫy).
> - `lv1Count` / `lv10Count` / `lv20Count`: Số đường đao/kiếm/ám khí/luân theo mốc Cấp 1 -> 10 -> 20.
> - `latchDuration` / `dotDamage` / `dotTickMs` / `poisonDps` / `groundDuration`: Thông số rút sát thương duy trì & AoE mặt đường.

---

## HỆ KIM (Công — Kim Sát) (3 kỹ năng)

### Tam Giới Thiền Quy (`Bậc 3` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_tam_gioi`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->3->5 hit xuyên quái (100% ST Kim Sát/đường đao)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 7000,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "slowPct": 0.25,
  "slowDuration": 1.5,
  "skill_type": "fan_straight_3",
  "spreadDeg": 28,
  "fanMode": "tam_gioi",
  "isPiercing": true,
  "collisionUnlockLv": 10
}
```

### Vô Tướng Trảm (`Bậc 2` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_skill_360do_vo_tu_o_ng_tra_m_class_02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit trực tiếp (100% ST Kim Sát)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 4500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "sequentialDelay": 0.09,
  "collisionUnlockLv": 10
}
```

### Đạt Ma Độ Giang (`Bậc 2` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_skill_fly_dat_ma_do_giang`
- **Cơ chế**: Kình Lực Hoành Tảo (`fly_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Kim Sát)
```json
{
  "damage": 100,
  "damageLv1": 100,
  "damageLv20": 1500,
  "cooldown": 0.2,
  "speed": 500,
  "castRange": 250,
  "critChance": 0.15,
  "critMult": 1.8,
  "skill_type": "fly_360"
}
```

---

## HỆ MỘC (Công — Độc Sát) (15 kỹ năng)

### Càn Khôn Nhất Trịch (`Bậc 2` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_360do_ca_n_kho_n_nha_t_tri_ch_class02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit xuyên quái (Độc Sát, C20: 70% ST/kiếm) + Độc Sát cộng dồn: 35/s (5 nhịp trong 2.5s)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 4000,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "spreadDeg": 28,
  "isPiercing": true,
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "collisionUnlockLv": 10,
  "poisonDps": 35,
  "poisonDuration": 2.5
}
```

### Cửu Cung Phi Tinh (`Bậc 3` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_cuu_cung`
- **Cơ chế**: Hồi Toàn Luân Chuyển (`boomerang_orbit`)
- **HitCount & Sát thương mỗi lần cast**: 3->10->20 luân hồi toàn (70% ST Độc Sát/lần chạm) + Độc Sát cộng dồn: 45/s (10 nhịp trong 5s)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "boomerang_orbit",
  "lv1Count": 3,
  "lv10Count": 10,
  "lv20Count": 20,
  "collisionUnlockLv": 10,
  "ring360OnLv20": true,
  "orbitHitDmgPct": 0.7,
  "poisonDps": 45,
  "poisonDuration": 5
}
```

### Hình Tiêu Cốt Lập (`Bậc 3` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_360do_hi_nh_tie_u_co_t_la_p_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Độc Sát) + Độc Sát cộng dồn: 45/s (20 nhịp trong 10s)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionUnlockLv": 10,
  "poisonDps": 45,
  "poisonDuration": 10,
  "collisionPersistSec": 2
}
```

### Huyền Âm Trảm (`Bậc 2` · `Độc Sát` · `Đao`)
- **ID**: `moc_skill_360do_huye_n_a_m_tra_m_class02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Độc Sát) + Độc Sát cộng dồn: 35/s (14 nhịp trong 7s) + Đốt mặt đường sau trúng: 2s
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionUnlockLv": 10,
  "groundBurnOnHit": true,
  "groundBurnDuration": 2,
  "poisonDps": 35,
  "poisonDuration": 7
}
```

### Nhiếp Hồn Nguyệt Ảnh (`Bậc 2` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_360do_nhie_p_ho_n_nguye_t_a_nh_class02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Độc Sát)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionLv10": {
    "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/collision01.png",
    "fps": 16,
    "anchorX": 0.458,
    "anchorY": 0.751
  }
}
```

### Thiên La Địa Võng (`Bậc 1` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_360do_thie_n_la_i_a_vo_ng_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->1->3 hit trực tiếp (100% ST Độc Sát) + Độc Sát cộng dồn: 25/s (7 nhịp trong 3.5s)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 1,
  "lv20Count": 3,
  "poisonDps": 25,
  "poisonDuration": 3.5,
  "isPiercing": false
}
```

### Âm Phong Thực Cốt (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_fly_a_m_phong_thu_c_co_t_class02`
- **Cơ chế**: Sát Thương Duy Trì (`fly_cascade`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit chạm (60% ST Độc Sát) + 12 nhịp rút (25% ST Độc Sát mỗi 250ms trong 3s) + 4 mảnh phụ
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_cascade",
  "cast3UnlockLv": 10
}
```

### Bão Vũ Lê Hoa (`Bậc 2` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_fly_ba_o_vu_le_hoa_class02`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit chạm (60% ST Độc Sát) + 12 nhịp rút (25% ST Độc Sát mỗi 250ms trong 3s) + 4 mảnh phụ
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "dotTickMs": 250,
  "latchDuration": 3,
  "burstDelay": 0.4,
  "burstInterval": 0.45,
  "burstCount": 3,
  "shardSpeed": 350,
  "shardSize": 28,
  "subUnlockLv": 10
}
```

### Thiên Liên Tứ Sát (`Bậc 3` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_fly_thie_n_lie_n_tu_sa_t_class03`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit chạm (60% ST Độc Sát) + 12 nhịp rút (25% ST Độc Sát mỗi 250ms trong 3s) + 4 mảnh phụ
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "dotTickMs": 250,
  "latchDuration": 3,
  "burstDelay": 0.4,
  "burstInterval": 0.45,
  "burstCount": 4,
  "shardSpeed": 350,
  "shardSize": 28,
  "subUnlockLv": 10
}
```

### Tiểu Lý Phi Đao (`Bậc 1` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_fly_tie_u_ly_phi_ao_class01`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit chạm (60% ST Độc Sát) + 12 nhịp rút (25% ST Độc Sát mỗi 250ms trong 3s) + 4 mảnh phụ
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "dotTickMs": 250,
  "latchDuration": 3,
  "burstDelay": 0,
  "burstInterval": 0,
  "burstCount": 0,
  "shardSpeed": 350,
  "shardSize": 28
}
```

### Hàn Băng Thích (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_ha_n_ba_ng_thi_ch_class02`
- **Cơ chế**: Đặt Bẫy (`trap`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit kích nổ (100% ST Độc Sát) + 8 nhịp cháy mặt đường trong 3.5s
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.3,
  "speed": 590,
  "castRange": 300,
  "skill_type": "trap",
  "lookAheadDist": 65,
  "trapRadius": 28,
  "burnDuration": 3.5
}
```

### Loạn Hoàn Kich (`Bậc 3` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_loa_n_hoa_n_kich_class03`
- **Cơ chế**: Đặt Bẫy (`trap`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit kích nổ (100% ST Độc Sát) + 8 nhịp cháy mặt đường trong 3.5s
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 2.3,
  "speed": 590,
  "castRange": 300,
  "skill_type": "trap",
  "lookAheadDist": 65,
  "trapRadius": 28,
  "burnDuration": 3.5
}
```

### Xuyên Tâm Thích (`Bậc 1` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_xuye_n_ta_m_thi_ch_class01`
- **Cơ chế**: Đặt Bẫy (`trap`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit kích nổ (100% ST Độc Sát) + 8 nhịp cháy mặt đường trong 3.5s
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.3,
  "speed": 590,
  "castRange": 300,
  "skill_type": "trap",
  "lookAheadDist": 65,
  "trapRadius": 28,
  "burnDuration": 3.5
}
```

### Địa Diệm Hỏa (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_i_a_die_m_ho_a_class02`
- **Cơ chế**: Đặt Bẫy (`trap`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit kích nổ (100% ST Độc Sát) + 8 nhịp cháy mặt đường trong 3.5s
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.3,
  "speed": 590,
  "castRange": 300,
  "skill_type": "trap",
  "lookAheadDist": 65,
  "trapRadius": 28,
  "burnDuration": 3.5
}
```

### Độc Thích Cốt (`Bậc 1` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_o_c_thi_ch_co_t_class01`
- **Cơ chế**: Đặt Bẫy (`trap`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit kích nổ (100% ST Độc Sát) + 8 nhịp cháy mặt đường trong 3.5s
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.3,
  "speed": 590,
  "castRange": 300,
  "skill_type": "trap",
  "lookAheadDist": 65,
  "trapRadius": 28,
  "burnDuration": 3.5
}
```

---

## HỆ THỦY (Công — Băng Sát) (7 kỹ năng)

### Băng Tung Vô Ảnh (`Bậc 2` · `Băng Sát` · `Đao`)
- **ID**: `thuy_skill_360do_ba_ng_tung_vo_a_nh_class02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit xuyên quái (Băng Sát, C20: 70% ST/kiếm)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "spreadDeg": 28,
  "isPiercing": true,
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "collisionUnlockLv": 10
}
```

### Băng Tước Đoạt Kỳ (`Bậc 3` · `Băng Sát` · `Đao`)
- **ID**: `thuy_skill_360do_ba_ng_tu_o_c_oa_t_ky_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->3->3 hit trực tiếp (100% ST Băng Sát)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "spreadDeg": 28,
  "unlockLv20Fan": true,
  "lv1Count": 1,
  "lv10Count": 3,
  "lv20Count": 3,
  "sequentialDelay": 0.09,
  "collisionUnlockLv": 10,
  "slowPct": 0.25,
  "slowPctLv20": 0.4,
  "slowDuration": 1.5
}
```

### Kiếm Hoa Văn Tinh (`Bậc 3` · `Băng Sát` · `Kiếm`)
- **ID**: `thuy_skill_360do_kie_m_hoa_va_n_tinh_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->3->9 hit trực tiếp (100% ST Băng Sát)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 3,
  "lv20Count": 9,
  "ring360OnLv20": true,
  "collisionUnlockLv": 10
}
```

### Lục Mạch Thần Kiếm (`Bậc 3` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_luc_mach`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->3->6 hit trực tiếp (100% ST Băng Sát)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "slowPct": 0.3,
  "slowDuration": 1.5,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 3,
  "lv20Count": 6,
  "collisionUnlockLv": 10,
  "randomScatter": true
}
```

### Nhất Dương Chỉ (`Bậc 1` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_360do_nha_t_du_o_ng_chi_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Băng Sát)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360"
}
```

### Băng Vũ Lạc Tinh (`Bậc 3` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_fly_ba_ng_vu_la_c_tinh_class03`
- **Cơ chế**: Tác Động AoE (`fly_ground_zone`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit giáng xuống (100% ST Băng Sát) + 8 nhịp AoE mặt đường (~25% ST Băng Sát/0.5s trong 4s)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_ground_zone",
  "groundDuration": 4,
  "dotDamage": 150,
  "slowPct": 0.3
}
```

### Phong Sương Toái ảnh (`Bậc 1` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_fly_phong_su_o_ng_toa_i_a_nh_class01`
- **Cơ chế**: Tác Động AoE (`fly_ground_zone`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit giáng xuống (100% ST Băng Sát) + 6 nhịp AoE mặt đường (~25% ST Băng Sát/0.5s trong 3s)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_ground_zone",
  "groundDuration": 3,
  "dotDamage": 55,
  "slowPct": 0.22
}
```

---

## HỆ HỎA (Công — Hỏa Sát) (6 kỹ năng)

### Bổng Huýnh Lược Địa (`Bậc 3` · `Hỏa Sát` · `Bổng`)
- **ID**: `hoa_skill_360do_bo_ng_huy_nh_lu_o_c_i_a_class_03`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit xuyên quái (Hỏa Sát, C20: 70% ST/kiếm)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "parallelSpacing": 10
}
```

### Phi Long Tại thiên (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_360do_phi_long_ta_i_thie_n_class_02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->18 hit xuyên quái (100% ST Hỏa Sát/luồng)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.95,
  "speed": 295,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "fanMode": "phi_long",
  "isPiercing": true
}
```

### Thiên Hạ Vô Cẩu (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_360do_thie_n_ha_vo_ca_u_class_02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit xuyên quái (Hỏa Sát, C20: 70% ST/kiếm)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "parallelSpacing": 10
}
```

### Tật Hỏa Liêu Nguyên (`Bậc 3` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_ta_t_ho_a_lie_u_nguye_n_class_03`
- **Cơ chế**: Tác Động AoE (`fly_meteor_ground`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit giáng xuống (100% ST Hỏa Sát) + 6 nhịp AoE mặt đường (~25% ST Hỏa Sát/0.5s trong 3s)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_meteor_ground",
  "groundDuration": 3,
  "dotDamage": 135
}
```

### Thiên Ngoại Lưu Tinh (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_thie_n_ngoa_i_lu_u_tinh_class_02`
- **Cơ chế**: Tác Động AoE (`fly_meteor_ground`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit giáng xuống (100% ST Hỏa Sát) + 6 nhịp AoE mặt đường (~25% ST Hỏa Sát/0.5s trong 3s)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_meteor_ground",
  "groundDuration": 3,
  "dotDamage": 99
}
```

### Thôi Sơn Điền Hải (`Bậc 1` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_tho_i_so_n_ie_n_ha_i_class01`
- **Cơ chế**: Sát Thương Duy Trì (`fly_cascade`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit chạm (60% ST Hỏa Sát) + 12 nhịp rút (25% ST Hỏa Sát mỗi 250ms trong 3s) + 4 mảnh phụ
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_cascade"
}
```

---

## HỆ THỔ (Công — Lôi Sát) (6 kỹ năng)

### Cửu Thiên Dương Phong (`Bậc 3` · `Lôi Sát` · `Đao`)
- **ID**: `tho_skill_360do_cu_u_thie_n_du_o_ng_phong_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->2->3 hit trực tiếp (100% ST Lôi Sát)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "isPiercing": false,
  "collisionUnlockLv": 10
}
```

### Nộ Lôi Chỉ (`Bậc 1` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_360do_no_lo_i_chi_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Lôi Sát)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360"
}
```

### Vạn Kiếm Quy tông (`Bậc 3` · `Lôi Sát` · `Kiếm`)
- **ID**: `tho_skill_360do_va_n_kie_m_quy_to_ng_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
- **HitCount & Sát thương mỗi lần cast**: 1->3->9 hit trực tiếp (100% ST Lôi Sát)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 3,
  "lv20Count": 9,
  "ring360OnLv20": true,
  "collisionUnlockLv": 10
}
```

### Lôi Động Cửu Thiên (`Bậc 2` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_lo_i_o_ng_cu_u_thie_n_class02`
- **Cơ chế**: Cửu Tiêu Lôi Đình (`fly_triple_bolt`)
- **HitCount & Sát thương mỗi lần cast**: 3 hit Lôi Sát liên tiếp (100% ST/tia) + 8 nhịp mặt đường trong 4s
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 280,
  "skill_type": "fly_triple_bolt",
  "groundDuration": 4,
  "dotDamage": 99
}
```

### Thiên Lôi Chấn Nhạc (`Bậc 3` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_thie_n_lo_i_cha_n_nha_c_class03`
- **Cơ chế**: Cửu Tiêu Lôi Đình (`fly_triple_bolt`)
- **HitCount & Sát thương mỗi lần cast**: 3 hit Lôi Sát liên tiếp (100% ST/tia) + 8 nhịp mặt đường trong 4s
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 280,
  "skill_type": "fly_triple_bolt",
  "groundDuration": 4,
  "dotDamage": 135
}
```

### Thiên Địa Vô Cực (`Bậc 2` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_thie_n_i_a_vo_cu_c_class02`
- **Cơ chế**: Cương Khí Giáng Đỉnh (`fly_instant`)
- **HitCount & Sát thương mỗi lần cast**: 1 hit trực tiếp (100% ST Lôi Sát)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 280,
  "skill_type": "fly_instant",
  "groundBurnOnCast": true,
  "groundBurnDuration": 2
}
```

---

## KỸ NĂNG HỖ TRỢ & PHÁ GIÁP (16 kỹ năng)

### Ám Hành Nộ Hỏa (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_am_hanh_no_hoa`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.35,
  "buffCritPct": 0.1,
  "desc": "+35% Công & +10% Hội Tâm cho 4 ô cạnh"
}
```

### Bí Tổ Thanh Phong (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_bi_to_thanh_phong`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffSpeedPct": 0.28,
  "buffStatusDurPct": 0.25,
  "desc": "+28% Tốc đánh & +25% Thời gian hiệu ứng"
}
```

### Càn Khôn Đại Na Di (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_can_khon_dai_na_di`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.35,
  "buffCritPct": 0.2,
  "desc": "+35% Công & +20% Hội Tâm cho 4 ô cạnh"
}
```

### Hoa Sơn Dẫn (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_hoa_son_dan`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.3,
  "buffCritPct": 0.18,
  "desc": "+30% Công & +18% Hội Tâm cho 4 ô cạnh"
}
```

### Sư Tử Hống (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_su_tu_hong`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffSpeedPct": 0.25,
  "buffStunChance": 0.12,
  "desc": "+25% Tốc đánh & +12% Tỷ lệ Choáng 0.4s"
}
```

### Thanh Âm Phạn Xướng (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thanh_am`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.35,
  "buffCritPct": 0.15,
  "desc": "+35% Công & +15% Hội Tâm cho 4 ô cạnh"
}
```

### Thanh Phong Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thanh_phong_phu`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffSpeedPct": 0.38,
  "desc": "+38% Tốc độ xuất chiêu cho 4 ô cạnh"
}
```

### Thiên Ma Giải Thế (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thien_ma`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.45,
  "buffArmorPenPct": 0.15,
  "desc": "+45% Công & +15% Xuyên Kháng"
}
```

### Tĩnh Tâm Quyết (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_tinh_tam`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffSpGain": 40,
  "buffSpeedPct": 0.18,
  "desc": "+40 SP mỗi lần cast & +18% Tốc đánh"
}
```

### Túy Điệp Cuồng Vũ (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_tuy_diep`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
- **HitCount & Sát thương mỗi lần cast**: Buff 4 ô cạnh mỗi 2.2s (không gây ST trực tiếp)
```json
{
  "skill_type": "buff_dice",
  "castRange": 1,
  "targetCount": 4,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.2,
  "debuffDuration": 4,
  "buffDmgPct": 0.25,
  "buffSpeedPct": 0.28,
  "desc": "+25% Công & +28% Tốc đánh cho 4 ô cạnh"
}
```

### Kì Bán Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_ki_ban`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffSlowPct": 0.3,
  "debuffDmgTakenAmp": 0.15,
  "desc": "Làm chậm 30% & +15% ST nhận vào (3 quái, 10s)"
}
```

### Loạn Tâm Cổ (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_loan_tam_co`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffArmorBreakPct": 0.25,
  "debuffDmgTakenAmp": 0.25,
  "desc": "-25% Kháng & +25% Sát thương nhận vào (3 quái, 10s)"
}
```

### Phong Thành Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_phong_thanh_phu`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffArmorBreakPct": 0.35,
  "debuffSlowPct": 0.25,
  "desc": "-35% Kháng & Làm chậm 25% (3 quái, 10s)"
}
```

### Sâu Vô Hình (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_sau_vo_hinh`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffStatusDurPct": 0.5,
  "debuffArmorBreakPct": 0.2,
  "desc": "+50% Thời gian Độc/Hiệu ứng & -20% Kháng (3 quái, 10s)"
}
```

### Thâu Thiên Hoán Nhật (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_thau_thien`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffArmorBreakPct": 0.35,
  "debuffSpSteal": 10,
  "desc": "-35% Kháng & +10 SP/mục tiêu (3 quái, 10s)"
}
```

### Vạn Độc Thực Tâm (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_van_doc`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
- **HitCount & Sát thương mỗi lần cast**: Đặt ấn lên 3 quái (Lv10: 4, Lv20: 5) trong 10s
```json
{
  "skill_type": "debuff_enemy",
  "castRange": 999,
  "targetCount": 3,
  "damage": 0,
  "damageLv1": 0,
  "damageLv20": 0,
  "cooldown": 2.6,
  "debuffDuration": 10,
  "debuffArmorBreakPct": 0.35,
  "debuffPoisonAmp": 0.4,
  "poisonDps": 40,
  "desc": "-35% Kháng & +40% Độc Sát cộng dồn (3 quái, 10s)"
}
```

