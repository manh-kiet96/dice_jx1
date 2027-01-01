# BẢNG THÔNG SỐ CHI TIẾT TOÀN BỘ 53 KỸ NĂNG (ĐÃ CÂN BẰNG)

> - **Cơ chế Cộng Dồn Tổng Độc (`poisonPool`)**: Mỗi lần cast nạp thêm `poisonDps × poisonDuration` vào kho độc trên mục tiêu và **làm mới thời gian về `poisonDuration`** (VD: cast 1 nạp `200×10=2000`; sau `4s` còn `1200`; cast 2 cộng thêm `2000` -> `3200` rút đều trong `10s` mới!).
> - `hitCount`: Số lần giật sát thương gốc trên **1 lần trúng/cast**.
> - `dotTickIntervalMs` (`250ms` cố định) & `dotTickDmg`: Sát thương nhịp đầu; mỗi nhịp sau tự động tăng **`+15%`** cộng dồn và gây ST AoE.
> - `orbitHitDmgPct`: Sát thương các luân sau của Cửu Cung Phi Tinh (`0.75` = 75% luân đầu).
> - `debuffPoisonAmp`: Hệ số khuếch đại độc của **Sâu Vô Hình** (`0.5` = +50% độc ở Lv.1, tăng theo cấp).

---

## HỆ KIM (Công — Kim Sát) (3 kỹ năng)

### Tam Giới Thiền Quy (`Bậc 3` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_tam_gioi`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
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
  "collisionUnlockLv": 10,
  "hitCount": 1
}
```

### Vô Tướng Trảm (`Bậc 2` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_skill_360do_vo_tu_o_ng_tra_m_class_02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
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
  "collisionUnlockLv": 10,
  "hitCount": 1
}
```

### Đạt Ma Độ Giang (`Bậc 2` · `Kim Sát` · `Bao Tay`)
- **ID**: `kim_skill_fly_dat_ma_do_giang`
- **Cơ chế**: Kình Lực Hoành Tảo (`fly_360`)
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
  "skill_type": "fly_360",
  "hitCount": 1
}
```

---

## HỆ MỘC (Công — Độc Sát) (15 kỹ năng)

### Càn Khôn Nhất Trịch (`Bậc 2` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_360do_ca_n_kho_n_nha_t_tri_ch_class02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 5500,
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
  "hitCount": 1
}
```

### Cửu Cung Phi Tinh (`Bậc 3` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_cuu_cung`
- **Cơ chế**: Hồi Toàn Luân Chuyển (`boomerang_orbit`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 3500,
  "cooldown": 0.85,
  "speed": 500,
  "castRange": 999,
  "skill_type": "boomerang_orbit",
  "lv1Count": 3,
  "lv10Count": 5,
  "lv20Count": 10,
  "collisionUnlockLv": 10,
  "ring360OnLv20": true,
  "orbitHitDmgPct": 0.75,
  "poisonDps": 20,
  "poisonDuration": 5,
  "hitCount": 1
}
```

### Hình Tiêu Cốt Lập (`Bậc 3` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_360do_hi_nh_tie_u_co_t_la_p_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 3500,
  "cooldown": 0.8,
  "speed": 500,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionUnlockLv": 10,
  "poisonDps": 1500,
  "poisonDuration": 10,
  "collisionPersistSec": 2,
  "hitCount": 2
}
```

### Huyền Âm Trảm (`Bậc 2` · `Độc Sát` · `Đao`)
- **ID**: `moc_skill_360do_huye_n_a_m_tra_m_class02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionUnlockLv": 10,
  "groundBurnOnHit": true,
  "groundBurnDuration": 3,
  "poisonDps": 1100,
  "poisonDuration": 10,
  "hitCount": 3
}
```

### Nhiếp Hồn Nguyệt Ảnh (`Bậc 3` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_360do_nhie_p_ho_n_nguye_t_a_nh_class02`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 4500,
  "cooldown": 0.75,
  "speed": 500,
  "castRange": 999,
  "skill_type": "projectile_360",
  "collisionLv10": {
    "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/collision01.png",
    "fps": 16,
    "anchorX": 0.458,
    "anchorY": 0.751
  },
  "hitCount": 3
}
```

### Thiên La Địa Võng (`Bậc 1` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_360do_thie_n_la_i_a_vo_ng_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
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
  "poisonDps": 200,
  "poisonDuration": 10,
  "isPiercing": false,
  "hitCount": 1
}
```

### Âm Phong Thực Cốt (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_fly_a_m_phong_thu_c_co_t_class02`
- **Cơ chế**: Sát Thương Duy Trì (`fly_cascade`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3000,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_cascade",
  "cast3UnlockLv": 10,
  "poisonDps": 1200,
  "poisonDuration": 10,
  "hitCount": 2
}
```

### Bão Vũ Lê Hoa (`Bậc 2` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_fly_ba_o_vu_le_hoa_class02`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "latchDuration": 3,
  "burstDelay": 0.4,
  "burstInterval": 0.45,
  "burstCount": 4,
  "shardSpeed": 350,
  "shardSize": 28,
  "subUnlockLv": 10,
  "hitCount": 7,
  "dotTickIntervalMs": 250,
  "latchTickPct": 0.45,
  "latchStackBonus": 0.3,
  "maxLatchStacks": 15
}
```

### Thiên Liên Tứ Sát (`Bậc 3` · `Độc Sát` · `Nỏ`)
- **ID**: `moc_skill_fly_thie_n_lie_n_tu_sa_t_class03`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 4500,
  "cooldown": 1.3,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "latchDuration": 3,
  "burstDelay": 0.4,
  "burstInterval": 0.45,
  "burstCount": 4,
  "shardSpeed": 350,
  "shardSize": 28,
  "subUnlockLv": 10,
  "hitCount": 12,
  "dotTickIntervalMs": 250,
  "latchTickPct": 0.4,
  "latchStackBonus": 0.35,
  "maxLatchStacks": 20
}
```

### Tiểu Lý Phi Đao (`Bậc 1` · `Độc Sát` · `Phi Tiêu / Phi Đao`)
- **ID**: `moc_skill_fly_tie_u_ly_phi_ao_class01`
- **Cơ chế**: Sát Thương Duy Trì (`fly_moc`)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 1.3,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_moc",
  "latchDuration": 3,
  "burstDelay": 0,
  "burstInterval": 0,
  "burstCount": 0,
  "shardSpeed": 350,
  "shardSize": 28,
  "hitCount": 3,
  "dotTickIntervalMs": 250,
  "latchTickPct": 1.0,
  "latchStackBonus": 0.25,
  "maxLatchStacks": 10
}
```

### Hàn Băng Thích (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_ha_n_ba_ng_thi_ch_class02`
- **Cơ chế**: Đặt Bẫy (`trap`)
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
  "burnDuration": 3,
  "hitCount": 3
}
```

### Loạn Hoàn Kich (`Bậc 3` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_loa_n_hoa_n_kich_class03`
- **Cơ chế**: Đặt Bẫy (`trap`)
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
  "burnDuration": 3.5,
  "hitCount": 3
}
```

### Xuyên Tâm Thích (`Bậc 1` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_xuye_n_ta_m_thi_ch_class01`
- **Cơ chế**: Đặt Bẫy (`trap`)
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
  "burnDuration": 3.5,
  "hitCount": 3
}
```

### Địa Diệm Hỏa (`Bậc 2` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_i_a_die_m_ho_a_class02`
- **Cơ chế**: Đặt Bẫy (`trap`)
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
  "burnDuration": 3.5,
  "hitCount": 3
}
```

### Độc Thích Cốt (`Bậc 1` · `Độc Sát` · `Bao Tay`)
- **ID**: `moc_skill_trap_o_c_thi_ch_co_t_class01`
- **Cơ chế**: Đặt Bẫy (`trap`)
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
  "burnDuration": 3.5,
  "hitCount": 4
}
```

---

## HỆ THỦY (Công — Băng Sát) (7 kỹ năng)

### Băng Tung Vô Ảnh (`Bậc 2` · `Băng Sát` · `Đao`)
- **ID**: `thuy_skill_360do_ba_ng_tung_vo_a_nh_class02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 0.8,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "spreadDeg": 28,
  "isPiercing": true,
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "collisionUnlockLv": 10,
  "hitCount": 2
}
```

### Băng Tước Đoạt Kỳ (`Bậc 3` · `Băng Sát` · `Đao`)
- **ID**: `thuy_skill_360do_ba_ng_tu_o_c_oa_t_ky_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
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
  "slowDuration": 1.5,
  "hitCount": 2
}
```

### Kiếm Hoa Văn Tinh (`Bậc 3` · `Băng Sát` · `Kiếm`)
- **ID**: `thuy_skill_360do_kie_m_hoa_va_n_tinh_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 2500,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "lv1Count": 1,
  "lv10Count": 3,
  "lv20Count": 9,
  "ring360OnLv20": true,
  "collisionUnlockLv": 10,
  "hitCount": 2
}
```

### Lục Mạch Thần Kiếm (`Bậc 3` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_luc_mach`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 3500,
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
  "randomScatter": true,
  "hitCount": 2
}
```

### Nhất Dương Chỉ (`Bậc 1` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_360do_nha_t_du_o_ng_chi_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "hitCount": 2
}
```

### Băng Vũ Lạc Tinh (`Bậc 3` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_fly_ba_ng_vu_la_c_tinh_class03`
- **Cơ chế**: Tác Động AoE (`fly_ground_zone`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_ground_zone",
  "groundDuration": 4,
  "dotDamage": 150,
  "slowPct": 0.3,
  "hitCount": 4
}
```

### Phong Sương Toái ảnh (`Bậc 1` · `Băng Sát` · `Bao Tay`)
- **ID**: `thuy_skill_fly_phong_su_o_ng_toa_i_a_nh_class01`
- **Cơ chế**: Tác Động AoE (`fly_ground_zone`)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 3400,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_ground_zone",
  "groundDuration": 3,
  "dotDamage": 55,
  "slowPct": 0.22,
  "hitCount": 2
}
```

---

## HỆ HỎA (Công — Hỏa Sát) (6 kỹ năng)

### Bổng Huýnh Lược Địa (`Bậc 3` · `Hỏa Sát` · `Bổng`)
- **ID**: `hoa_skill_360do_bo_ng_huy_nh_lu_o_c_i_a_class_03`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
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
  "parallelSpacing": 10,
  "hitCount": 1
}
```

### Phi Long Tại thiên (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_360do_phi_long_ta_i_thie_n_class_02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 4500,
  "cooldown": 0.95,
  "speed": 295,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "fanMode": "phi_long",
  "isPiercing": true,
  "hitCount": 1
}
```

### Thiên Hạ Vô Cẩu (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_360do_thie_n_ha_vo_ca_u_class_02`
- **Cơ chế**: Tản Xạ Xuyên Thấu (`fan_straight_3`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 5000,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "fan_straight_3",
  "lv1Count": 1,
  "lv10Count": 2,
  "lv20Count": 3,
  "parallelSpacing": 10,
  "hitCount": 1
}
```

### Tật Hỏa Liêu Nguyên (`Bậc 3` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_ta_t_ho_a_lie_u_nguye_n_class_03`
- **Cơ chế**: Tác Động AoE (`fly_meteor_ground`)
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
  "dotDamage": 135,
  "hitCount": 4
}
```

### Thiên Ngoại Lưu Tinh (`Bậc 2` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_thie_n_ngoa_i_lu_u_tinh_class_02`
- **Cơ chế**: Tác Động AoE (`fly_meteor_ground`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_meteor_ground",
  "groundDuration": 4,
  "dotDamage": 99,
  "hitCount": 3
}
```

### Thôi Sơn Điền Hải (`Bậc 1` · `Hỏa Sát` · `Bao Tay`)
- **ID**: `hoa_skill_fly_tho_i_so_n_ie_n_ha_i_class01`
- **Cơ chế**: Sát Thương Duy Trì (`fly_cascade`)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 2.1,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_cascade",
  "hitCount": 5,
  "groundBurnOnCast": true,
  "groundBurnDuration": 4,
  "desc": "Giáng chưởng xuống mục tiêu rồi lưu lại hỏa diễm giữa đường 4s, đốt cháy liên tục kẻ địch đi qua."
}
```

---

## HỆ THỔ (Công — Lôi Sát) (6 kỹ năng)

### Cửu Thiên Dương Phong (`Bậc 3` · `Lôi Sát` · `Đao`)
- **ID**: `tho_skill_360do_cu_u_thie_n_du_o_ng_phong_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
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
  "collisionUnlockLv": 10,
  "hitCount": 3
}
```

### Nộ Lôi Chỉ (`Bậc 1` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_360do_no_lo_i_chi_class01`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
```json
{
  "damage": 150,
  "damageLv1": 150,
  "damageLv20": 1800,
  "cooldown": 0.95,
  "speed": 590,
  "castRange": 999,
  "skill_type": "projectile_360",
  "hitCount": 2
}
```

### Vạn Kiếm Quy tông (`Bậc 3` · `Lôi Sát` · `Kiếm`)
- **ID**: `tho_skill_360do_va_n_kie_m_quy_to_ng_class03`
- **Cơ chế**: Định Vị Truy Tung (`projectile_360`)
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
  "collisionUnlockLv": 10,
  "hitCount": 1
}
```

### Lôi Động Cửu Thiên (`Bậc 2` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_lo_i_o_ng_cu_u_thie_n_class02`
- **Cơ chế**: Cửu Tiêu Lôi Đình (`fly_triple_bolt`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 1.7,
  "speed": 590,
  "castRange": 280,
  "skill_type": "fly_triple_bolt",
  "groundDuration": 4,
  "dotDamage": 99,
  "hitCount": 4
}
```

### Thiên Lôi Chấn Nhạc (`Bậc 3` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_thie_n_lo_i_cha_n_nha_c_class03`
- **Cơ chế**: Cửu Tiêu Lôi Đình (`fly_triple_bolt`)
```json
{
  "damage": 300,
  "damageLv1": 300,
  "damageLv20": 5500,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 280,
  "skill_type": "fly_triple_bolt",
  "groundDuration": 4,
  "dotDamage": 135,
  "hitCount": 5
}
```

### Thiên Địa Vô Cực (`Bậc 2` · `Lôi Sát` · `Bao Tay`)
- **ID**: `tho_skill_fly_thie_n_i_a_vo_cu_c_class02`
- **Cơ chế**: Cương Khí Giáng Đỉnh (`fly_instant`)
```json
{
  "damage": 220,
  "damageLv1": 220,
  "damageLv20": 3600,
  "cooldown": 1.5,
  "speed": 590,
  "castRange": 450,
  "skill_type": "fly_instant",
  "groundBurnOnCast": true,
  "groundBurnDuration": 3,
  "hitCount": 3
}
```

---

## KỸ NĂNG HỖ TRỢ & PHÁ GIÁP (16 kỹ năng)

### Ám Hành Nộ Hỏa (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_am_hanh_no_hoa`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "+35% Công & +10% Hội Tâm cho 4 ô cạnh",
  "hitCount": 0
}
```

### Bí Tổ Thanh Phong (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_bi_to_thanh_phong`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "+28% Tốc đánh & +25% Thời gian hiệu ứng",
  "hitCount": 0
}
```

### Càn Khôn Đại Na Di (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_can_khon_dai_na_di`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "Giảm tốc độ di chuyển quái & có tỷ lệ 5% (+1%/cấp) mở Cổng Không Gian 5s đẩy lùi quái về sau 300 khoảng.",
  "hitCount": 0,
  "teleportChanceBase": 0.05,
  "teleportChancePerLv": 0.01,
  "teleportBackDist": 300,
  "portalDuration": 5,
  "slowPct": 0.25
}
```

### Hoa Sơn Dẫn (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_hoa_son_dan`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "Giảm 30% tốc độ di chuyển kẻ địch xung quanh (hiệu ứng giảm 50% lên Boss) & +30% Công cho 4 ô cạnh.",
  "hitCount": 0,
  "slowPct": 0.3,
  "bossSlowMult": 0.5,
  "slowDuration": 3.5
}
```

### Sư Tử Hống (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_su_tu_hong`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "+25% Tốc đánh & +12% Tỷ lệ Choáng 0.4s",
  "hitCount": 0
}
```

### Thanh Âm Phạn Xướng (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thanh_am`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "buffCritPct": 0.35,
  "desc": "Tăng mạnh +35% Tỷ lệ Chí Mạng & +25% Công cho 4 ô cạnh.",
  "hitCount": 0
}
```

### Thanh Phong Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thanh_phong_phu`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "+38% Tốc độ xuất chiêu cho 4 ô cạnh",
  "hitCount": 0
}
```

### Thiên Ma Giải Thế (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_thien_ma`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "buffArmorPenPct": 0.15,
  "desc": "Tăng mạnh +35% Tỷ lệ Chí Mạng, +30% Công & +15% Xuyên Kháng cho 4 ô cạnh.",
  "hitCount": 0,
  "buffCritPct": 0.35
}
```

### Tĩnh Tâm Quyết (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_tinh_tam`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "Tăng tốc độ hồi chiêu (-22% hồi chiêu), +40 SP & +18% Tốc đánh cho 4 ô cạnh.",
  "hitCount": 0,
  "buffCdrPct": 0.22
}
```

### Túy Điệp Cuồng Vũ (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `buff_tuy_diep`
- **Cơ chế**: Hào Quang Hộ Thể (`buff_dice`)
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
  "desc": "+25% Công & +28% Tốc đánh cho 4 ô cạnh",
  "hitCount": 0
}
```

### Kì Bán Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_ki_ban`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "Làm chậm 30% & +15% ST nhận vào (3 quái, 10s)",
  "hitCount": 0
}
```

### Loạn Tâm Cổ (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_loan_tam_co`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "-25% Kháng & +25% Sát thương nhận vào (3 quái, 10s)",
  "hitCount": 0
}
```

### Phong Thành Phù (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_phong_thanh_phu`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "-35% Kháng & Làm chậm 25% (3 quái, 10s)",
  "hitCount": 0
}
```

### Sâu Vô Hình (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_sau_vo_hinh`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "+50% Thời gian Độc, +50% ST Độc & -20% Kháng (3 quái, 10s)",
  "hitCount": 0,
  "debuffPoisonAmp": 0.5
}
```

### Thâu Thiên Hoán Nhật (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_thau_thien`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "-35% Kháng & +10 SP/mục tiêu (3 quái, 10s)",
  "hitCount": 0
}
```

### Vạn Độc Thực Tâm (`Bậc 2` · `Hỗ Trợ / Phá Giáp` · `Vòng Tay`)
- **ID**: `debuff_van_doc`
- **Cơ chế**: Chú Thuật Phá Giáp (`debuff_enemy`)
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
  "desc": "-35% Kháng & +40% Độc Sát cộng dồn (3 quái, 10s)",
  "hitCount": 0
}
```

