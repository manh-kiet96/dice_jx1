export const TALISMANS = [
  {
    "id": "kim_tam_gioi",
    "name": "Tam Giới Thiền Quy",
    "shortName": "Tam Giới Thi",
    "role": "cast",
    "classNum": 3,
    "element": "kim",
    "elementLabel": "Kim",
    "color": "#ffd54f",
    "glow": "rgba(255, 213, 79, 0.55)",
    "border": "#ffb300",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 7000,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 50,
    "icon": "./skill/kim/skill_360do/Tam_Giới_Quy_Thien_class_03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": true,
    "preCast": {
      "src": "./skill/kim/skill_360do/Tam_Giới_Quy_Thien_class_03/pre_cast.png",
      "fps": 18
    },
    "slowPct": 0.25,
    "slowDuration": 1.5,
    "projectile": {
      "src": "./skill/kim/skill_360do/Tam_Giới_Quy_Thien_class_03/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 3
    },
    "collision": {
      "src": "./skill/kim/skill_360do/Tam_Giới_Quy_Thien_class_03/collision.png",
      "fps": 20
    },
    "skill_type": "fan_straight_3",
    "spreadDeg": 28,
    "fanMode": "tam_gioi",
    "isPiercing": true,
    "collisionUnlockLv": 10,
    "hitCount": 1
  },
  {
    "id": "kim_skill_360do_vo_tu_o_ng_tra_m_class_02",
    "name": "Vô Tướng Trảm",
    "shortName": "Vô Tướng Trả",
    "role": "cast",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Kim",
    "color": "#ffd54f",
    "glow": "rgba(255, 213, 79, 0.55)",
    "border": "#ffb300",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 4500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 50,
    "icon": "./skill/kim/skill_360do/Vô_Tướng_Trảm_class_02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/kim/skill_360do/Vô_Tướng_Trảm_class_02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/kim/skill_360do/Vô_Tướng_Trảm_class_02/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 6
    },
    "collision": {
      "src": "./skill/kim/skill_360do/Vô_Tướng_Trảm_class_02/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "sequentialDelay": 0.09,
    "collisionUnlockLv": 10,
    "hitCount": 1
  },
  {
    "id": "kim_skill_fly_dat_ma_do_giang",
    "name": "Đạt Ma Độ Giang",
    "shortName": "Đạt Ma Độ Gi",
    "role": "cast",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Kim",
    "color": "#ffd54f",
    "glow": "rgba(255, 213, 79, 0.55)",
    "border": "#ffb300",
    "damage": 100,
    "damageLv1": 100,
    "damageLv20": 1500,
    "cooldown": 0.2,
    "speed": 500,
    "castRange": 250,
    "critChance": 0.15,
    "critMult": 1.8,
    "preCastSize": 38,
    "mainCastSize": 82,
    "collisionSize": 54,
    "projectileSize": 48,
    "icon": "./skill/kim/skill_fly/Đạt_Ma_Độ_Giang/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "skill_type": "fly_360",
    "preCast": {
      "src": "./skill/kim/skill_fly/Đạt_Ma_Độ_Giang/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/kim/skill_fly/Đạt_Ma_Độ_Giang/fly_main_cast_360do.webp",
      "mode": "multirow",
      "rows": 11,
      "colGap": 6,
      "minWidth": 25,
      "fps": 28
    },
    "collision": {
      "src": "./skill/kim/skill_fly/Đạt_Ma_Độ_Giang/collision.png",
      "fps": 20
    },
    "hitCount": 1
  },
  {
    "id": "moc_skill_360do_ca_n_kho_n_nha_t_tri_ch_class02",
    "name": "Càn Khôn Nhất Trịch",
    "shortName": "Càn Khôn Nhấ",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 5500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/moc/skill_360do/Càn_Khôn_Nhất_Trịch_Class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_360do/Càn_Khôn_Nhất_Trịch_Class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fan_straight_3",
    "projectile": {
      "src": "./skill/moc/skill_360do/Càn_Khôn_Nhất_Trịch_Class02/main_cast03.png",
      "fps": 16,
      "noRotate": false,
      "animated": true
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Càn_Khôn_Nhất_Trịch_Class02/sollision03.png",
      "fps": 20
    },
    "spreadDeg": 28,
    "isPiercing": true,
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "collisionUnlockLv": 10,
    "hitCount": 1
  },
  {
    "id": "moc_cuu_cung",
    "name": "Cửu Cung Phi Tinh",
    "shortName": "Cửu Cung Phi",
    "role": "cast",
    "classNum": 3,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 3500,
    "cooldown": 0.85,
    "speed": 500,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 24,
    "projectileSize": 22,
    "icon": "./skill/moc/skill_360do/Cửu_Cung_Phi_Tinh_clas03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "skill_type": "boomerang_orbit",
    "orbitSize": 16,
    "projectile": {
      "src": "./skill/moc/skill_360do/Cửu_Cung_Phi_Tinh_clas03/main_cast_360do.gif",
      "fps": 18,
      "animated": true
    },
    "orbitAnim": {
      "src": "./skill/moc/skill_360do/Cửu_Cung_Phi_Tinh_clas03/main_fly_around_dice.gif",
      "fps": 18
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Cửu_Cung_Phi_Tinh_clas03/collision.gif",
      "fps": 20
    },
    "lv1Count": 3,
    "lv10Count": 5,
    "lv20Count": 10,
    "collisionUnlockLv": 10,
    "ring360OnLv20": true,
    "orbitHitDmgPct": 0.75,
    "poisonDps": 20,
    "poisonDuration": 5,
    "hitCount": 1
  },
  {
    "id": "moc_skill_360do_hi_nh_tie_u_co_t_la_p_class03",
    "name": "Hình Tiêu Cốt Lập",
    "shortName": "Hình Tiêu Cố",
    "role": "cast",
    "classNum": 3,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 3500,
    "cooldown": 0.8,
    "speed": 500,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 98,
    "projectileSize": 52,
    "icon": "./skill/moc/skill_360do/Hình_Tiêu_Cốt_Lập_class03/5bfa7e73.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_360do/Hình_Tiêu_Cốt_Lập_class03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/moc/skill_360do/Hình_Tiêu_Cốt_Lập_class03/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 5
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Hình_Tiêu_Cốt_Lập_class03/collision.gif",
      "fps": 20
    },
    "collisionUnlockLv": 10,
    "poisonDps": 1500,
    "poisonDuration": 10,
    "mirrorHalf": "use_right",
    "collisionPersistSec": 2,
    "hitCount": 2
  },
  {
    "id": "moc_skill_360do_huye_n_a_m_tra_m_class02",
    "name": "Huyền Âm Trảm",
    "shortName": "Huyền Âm Trả",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 140,
    "projectileSize": 60,
    "icon": "./skill/moc/skill_360do/Huyền_Âm_Trảm_Class02/61605646.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_360do/Huyền_Âm_Trảm_Class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/moc/skill_360do/Huyền_Âm_Trảm_Class02/main_cast_strip8.webp",
      "asSheet": true,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8,
      "fps": 18
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Huyền_Âm_Trảm_Class02/collision.png",
      "fps": 20
    },
    "collisionUnlockLv": 10,
    "groundBurnOnHit": true,
    "groundBurnDuration": 3,
    "poisonDps": 1100,
    "poisonDuration": 10,
    "hitCount": 3
  },
  {
    "id": "moc_skill_360do_nhie_p_ho_n_nguye_t_a_nh_class02",
    "name": "Nhiếp Hồn Nguyệt Ảnh",
    "shortName": "Nhiếp Hồn Ng",
    "role": "cast",
    "classNum": 3,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 4500,
    "cooldown": 0.75,
    "speed": 500,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 140,
    "projectileSize": 48,
    "icon": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/main_cast01_360do.webp",
      "mode": "col16"
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/collision.png",
      "fps": 18
    },
    "collisionSmallSize": 70,
    "collisionLv10": {
      "src": "./skill/moc/skill_360do/Nhiếp_Hồn_Nguyệt_Ảnh_class02/collision01.png",
      "fps": 16,
      "anchorX": 0.458,
      "anchorY": 0.751
    },
    "hitCount": 3
  },
  {
    "id": "moc_skill_360do_thie_n_la_i_a_vo_ng_class01",
    "name": "Thiên La Địa Võng",
    "shortName": "Thiên La Địa",
    "role": "cast",
    "classNum": 1,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 20,
    "icon": "./skill/moc/skill_360do/Thiên_La_Địa_Võng_class01/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_360do/Thiên_La_Địa_Võng_class01/pre_cast.gif",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/moc/skill_360do/Thiên_La_Địa_Võng_class01/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 3
    },
    "collision": {
      "src": "./skill/moc/skill_360do/Thiên_La_Địa_Võng_class01/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 1,
    "lv20Count": 3,
    "poisonDps": 200,
    "poisonDuration": 10,
    "isPiercing": false,
    "hitCount": 1
  },
  {
    "id": "moc_skill_fly_a_m_phong_thu_c_co_t_class02",
    "name": "Âm Phong Thực Cốt",
    "shortName": "Âm Phong Thự",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3000,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 81,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_cascade",
    "mainCastSize": 90,
    "mainCast2Size": 102,
    "mainCast3Size": 114,
    "mainCast": {
      "src": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/fly_main_cast01.png",
      "fps": 16
    },
    "mainCast2": {
      "src": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/fly_main_cast02.png",
      "fps": 16
    },
    "mainCast3": {
      "src": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/fly_main_cast03.png",
      "fps": 16
    },
    "collision": {
      "src": "./skill/moc/skill_fly/Âm_Phong_Thực_Cốt_class02/collision.png",
      "fps": 18
    },
    "cast3UnlockLv": 10,
    "mainCast2OffsetY": -0.2,
    "poisonDps": 1200,
    "poisonDuration": 10,
    "hitCount": 2
  },
  {
    "id": "moc_skill_fly_ba_o_vu_le_hoa_class02",
    "name": "Bão Vũ Lê Hoa",
    "shortName": "Bão Vũ Lê Ho",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 30,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_moc",
    "latchDuration": 3,
    "burstDelay": 0.4,
    "burstInterval": 0.45,
    "burstCount": 4,
    "shardSpeed": 350,
    "shardSize": 28,
    "mainCastSize": 56,
    "mainCast": {
      "src": "./skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02/fly_main_cast.png",
      "fps": 20
    },
    "projectile": {
      "src": "./skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02/fly_main_cast01_360do.webp",
      "mode": "col16"
    },
    "collision": {
      "src": "./skill/moc/skill_fly/Bão_Vũ_Lê_Hoa_class02/collision.png",
      "fps": 18
    },
    "subUnlockLv": 10,
    "crispContrast": true,
    "hitCount": 7,
    "dotTickIntervalMs": 250,
    "latchTickPct": 0.45,
    "latchStackBonus": 0.30,
    "maxLatchStacks": 15
  },
  {
    "id": "moc_skill_fly_thie_n_lie_n_tu_sa_t_class03",
    "name": "Thiên Liên Tứ Sát",
    "shortName": "Thiên Liên T",
    "role": "cast",
    "classNum": 3,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 4500,
    "cooldown": 1.3,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 30,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_fly/Thiên_Liên_Tứ_Sát_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "skill_type": "fly_moc",
    "latchDuration": 3,
    "burstDelay": 0.4,
    "burstInterval": 0.45,
    "burstCount": 4,
    "shardSpeed": 350,
    "shardSize": 28,
    "mainCastSize": 56,
    "mainCast": {
      "src": "./skill/moc/skill_fly/Thiên_Liên_Tứ_Sát_class03/fly_main_cast.png",
      "fps": 20
    },
    "projectile": {
      "src": "./skill/moc/skill_fly/Thiên_Liên_Tứ_Sát_class03/fly_main_cast03_360do.webp",
      "mode": "col16"
    },
    "collision": {
      "src": "./skill/moc/skill_fly/Thiên_Liên_Tứ_Sát_class03/collision.png",
      "fps": 18
    },
    "crispContrast": true,
    "subUnlockLv": 10,
    "hitCount": 12,
    "dotTickIntervalMs": 250,
    "latchTickPct": 0.40,
    "latchStackBonus": 0.35,
    "maxLatchStacks": 20
  },
  {
    "id": "moc_skill_fly_tie_u_ly_phi_ao_class01",
    "name": "Tiểu Lý Phi Đao",
    "shortName": "Tiểu Lý Phi ",
    "role": "cast",
    "classNum": 1,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 1.3,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 30,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_fly/Tiểu_Lý_Phi_Đao_class01/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_fly/Tiểu_Lý_Phi_Đao_class01/pre_cast.gif",
      "fps": 18
    },
    "skill_type": "fly_moc",
    "latchDuration": 3,
    "burstDelay": 0,
    "burstInterval": 0,
    "burstCount": 0,
    "shardSpeed": 350,
    "shardSize": 28,
    "mainCastSize": 56,
    "mainCast": {
      "src": "./skill/moc/skill_fly/Tiểu_Lý_Phi_Đao_class01/fly_main_cast.png",
      "fps": 20
    },
    "hitCount": 3,
    "dotTickIntervalMs": 250,
    "latchTickPct": 1.0,
    "latchStackBonus": 0.25,
    "maxLatchStacks": 10
  },
  {
    "id": "moc_skill_trap_ha_n_ba_ng_thi_ch_class02",
    "name": "Hàn Băng Thích",
    "shortName": "Hàn Băng Thí",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 2.3,
    "speed": 590,
    "castRange": 300,
    "preCastSize": 38,
    "collisionSize": 112,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_trap/Hàn_Băng_Thích_Class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_trap/Hàn_Băng_Thích_Class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "trap",
    "lookAheadDist": 65,
    "trapRadius": 28,
    "burnDuration": 3,
    "trapSize": 48,
    "trapAnim": {
      "src": "./skill/moc/skill_trap/Hàn_Băng_Thích_Class02/skill_trap.webp",
      "mode": "raw_grid",
      "cols": 16,
      "rows": 2,
      "frames": 30,
      "fps": 24
    },
    "collision": {
      "src": "./skill/moc/skill_trap/Hàn_Băng_Thích_Class02/collision_frame.png",
      "fps": 22
    },
    "hitCount": 3
  },
  {
    "id": "moc_skill_trap_loa_n_hoa_n_kich_class03",
    "name": "Loạn Hoàn Kich",
    "shortName": "Loạn Hoàn Ki",
    "role": "cast",
    "classNum": 3,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 2.3,
    "speed": 590,
    "castRange": 300,
    "preCastSize": 38,
    "collisionSize": 112,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_trap/Loạn_Hoàn_Kich_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_trap/Loạn_Hoàn_Kich_class03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "trap",
    "lookAheadDist": 65,
    "trapRadius": 28,
    "burnDuration": 3.5,
    "trapSize": 48,
    "trapAnim": {
      "src": "./skill/moc/skill_trap/Loạn_Hoàn_Kich_class03/skill_trap.png",
      "fps": 20
    },
    "collision": {
      "src": "./skill/moc/skill_trap/Loạn_Hoàn_Kich_class03/sollision_frame.webp",
      "mode": "bfs_seq",
      "rowBands": 4,
      "minPixels": 180,
      "fps": 26
    },
    "hitCount": 3
  },
  {
    "id": "moc_skill_trap_xuye_n_ta_m_thi_ch_class01",
    "name": "Xuyên Tâm Thích",
    "shortName": "Xuyên Tâm Th",
    "role": "cast",
    "classNum": 1,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 2.3,
    "speed": 590,
    "castRange": 300,
    "preCastSize": 38,
    "collisionSize": 112,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_trap/Xuyên_Tâm_Thích_Class01/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_trap/Xuyên_Tâm_Thích_Class01/pre_cast.png",
      "fps": 18
    },
    "skill_type": "trap",
    "lookAheadDist": 65,
    "trapRadius": 28,
    "burnDuration": 3.5,
    "trapSize": 48,
    "trapAnim": {
      "src": "./skill/moc/skill_trap/Xuyên_Tâm_Thích_Class01/skill_trap.png",
      "fps": 20
    },
    "collision": {
      "src": "./skill/moc/skill_trap/Xuyên_Tâm_Thích_Class01/collision_frame.png",
      "fps": 22
    },
    "hitCount": 3
  },
  {
    "id": "moc_skill_trap_i_a_die_m_ho_a_class02",
    "name": "Địa Diệm Hỏa",
    "shortName": "Địa Diệm Hỏa",
    "role": "cast",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 2.3,
    "speed": 590,
    "castRange": 300,
    "preCastSize": 38,
    "collisionSize": 112,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_trap/Địa_Diệm_Hỏa_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_trap/Địa_Diệm_Hỏa_class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "trap",
    "lookAheadDist": 65,
    "trapRadius": 28,
    "burnDuration": 3.5,
    "trapSize": 48,
    "trapAnim": {
      "src": "./skill/moc/skill_trap/Địa_Diệm_Hỏa_class02/skill_trap.png",
      "fps": 20
    },
    "collision": {
      "src": "./skill/moc/skill_trap/Địa_Diệm_Hỏa_class02/collision_frame.png",
      "fps": 22
    },
    "hitCount": 3
  },
  {
    "id": "moc_skill_trap_o_c_thi_ch_co_t_class01",
    "name": "Độc Thích Cốt",
    "shortName": "Độc Thích Cố",
    "role": "cast",
    "classNum": 1,
    "element": "moc",
    "elementLabel": "Mộc",
    "color": "#6eff7a",
    "glow": "rgba(110, 255, 122, 0.55)",
    "border": "#2ec946",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 2.3,
    "speed": 590,
    "castRange": 300,
    "preCastSize": 38,
    "collisionSize": 112,
    "projectileSize": 28,
    "icon": "./skill/moc/skill_trap/Độc_Thích_Cốt_class01/icon_dice3.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/moc/skill_trap/Độc_Thích_Cốt_class01/pre_cast.png",
      "fps": 18
    },
    "skill_type": "trap",
    "lookAheadDist": 65,
    "trapRadius": 28,
    "burnDuration": 3.5,
    "trapSize": 48,
    "trapAnim": {
      "src": "./skill/moc/skill_trap/Độc_Thích_Cốt_class01/skill_trap.png",
      "fps": 20
    },
    "collision": {
      "src": "./skill/moc/skill_trap/Độc_Thích_Cốt_class01/collision_frame.png",
      "fps": 22
    },
    "hitCount": 4
  },
  {
    "id": "thuy_skill_360do_ba_ng_tung_vo_a_nh_class02",
    "name": "Băng Tung Vô Ảnh",
    "shortName": "Băng Tung Vô",
    "role": "cast",
    "classNum": 2,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 0.8,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/thuy/skill_360do/Băng_Tung_Vô_Ảnh_class02/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_360do/Băng_Tung_Vô_Ảnh_class02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fan_straight_3",
    "projectile": {
      "src": "./skill/thuy/skill_360do/Băng_Tung_Vô_Ảnh_class02/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 3
    },
    "collision": {
      "src": "./skill/thuy/skill_360do/Băng_Tung_Vô_Ảnh_class02/collision.gif",
      "fps": 20
    },
    "spreadDeg": 28,
    "isPiercing": true,
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "collisionUnlockLv": 10,
    "hitCount": 2
  },
  {
    "id": "thuy_skill_360do_ba_ng_tu_o_c_oa_t_ky_class03",
    "name": "Băng Tước Đoạt Kỳ",
    "shortName": "Băng Tước Đo",
    "role": "cast",
    "classNum": 3,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/thuy/skill_360do/Băng_Tước_Đoạt_Kỳ_class03/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_360do/Băng_Tước_Đoạt_Kỳ_class03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "spreadDeg": 28,
    "unlockLv20Fan": true,
    "projectile": {
      "src": "./skill/thuy/skill_360do/Băng_Tước_Đoạt_Kỳ_class03/main_cast02_16frame_360do.webp",
      "mode": "bfs16"
    },
    "collision": {
      "src": "./skill/thuy/skill_360do/Băng_Tước_Đoạt_Kỳ_class03/sollision01.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 3,
    "lv20Count": 3,
    "sequentialDelay": 0.09,
    "collisionUnlockLv": 10,
    "slowPct": 0.25,
    "slowPctLv20": 0.4,
    "slowDuration": 1.5,
    "hitCount": 2
  },
  {
    "id": "thuy_skill_360do_kie_m_hoa_va_n_tinh_class03",
    "name": "Kiếm Hoa Văn Tinh",
    "shortName": "Kiếm Hoa Văn",
    "role": "cast",
    "classNum": 3,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 2500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 60,
    "icon": "./skill/thuy/skill_360do/Kiếm_Hoa_Văn_Tinh_class03/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_360do/Kiếm_Hoa_Văn_Tinh_class03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/thuy/skill_360do/Kiếm_Hoa_Văn_Tinh_class03/main_cast_16frame_360do.webp",
      "mode": "bfs16"
    },
    "collision": {
      "src": "./skill/thuy/skill_360do/Kiếm_Hoa_Văn_Tinh_class03/collission01.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 3,
    "lv20Count": 9,
    "ring360OnLv20": true,
    "collisionUnlockLv": 10,
    "hitCount": 2
  },
  {
    "id": "thuy_luc_mach",
    "name": "Lục Mạch Thần Kiếm",
    "shortName": "Lục Mạch Thầ",
    "role": "cast",
    "classNum": 3,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 3500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 62,
    "icon": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": true,
    "preCast": {
      "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/pre_cast.png",
      "fps": 18
    },
    "slowPct": 0.3,
    "slowDuration": 1.5,
    "projectileVariants": [
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_01.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_02.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_03.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_04.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_05.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/main_cast_360do_sword_06.png",
        "fps": 16,
        "rotateOffset": -1.5707963
      }
    ],
    "collisionVariants": [
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword01.png",
        "fps": 20
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword02.png",
        "fps": 20
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword03.png",
        "fps": 20
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword04.png",
        "fps": 20
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword05.png",
        "fps": 20
      },
      {
        "src": "./skill/thuy/skill_360do/Lục_Mạch_Thần_Kiếm_class03/collision_sword06.png",
        "fps": 20
      }
    ],
    "skill_type": "projectile_360",
    "lv1Count": 1,
    "lv10Count": 3,
    "lv20Count": 6,
    "collisionUnlockLv": 10,
    "randomScatter": true,
    "hitCount": 2
  },
  {
    "id": "thuy_skill_360do_nha_t_du_o_ng_chi_class01",
    "name": "Nhất Dương Chỉ",
    "shortName": "Nhất Dương C",
    "role": "cast",
    "classNum": 1,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/pre_cast.png",
      "fps": 18
    },
    "skill_type": "projectile_360",
    "projectileVariants": [
      {
        "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/main_cast_360do_01.webp",
        "mode": "multirow",
        "rows": 5
      },
      {
        "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/main_cast_360do_03.webp",
        "mode": "multirow",
        "rows": 7
      },
      {
        "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/main_cast_360do_04.webp",
        "mode": "multirow",
        "rows": 5
      },
      {
        "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/main_cast_360do_05.webp",
        "mode": "grid_inset",
        "cols": 20,
        "rows": 5,
        "frames": 100,
        "inset": 2
      }
    ],
    "collision": {
      "src": "./skill/thuy/skill_360do/Nhất_Dương_Chỉ_class01/collission01.png",
      "fps": 20
    },
    "hitCount": 2
  },
  {
    "id": "thuy_skill_fly_ba_ng_vu_la_c_tinh_class03",
    "name": "Băng Vũ Lạc Tinh",
    "shortName": "Băng Vũ Lạc ",
    "role": "cast",
    "classNum": 3,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/thuy/skill_fly/Băng_Vũ_Lạc_Tinh_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_fly/Băng_Vũ_Lạc_Tinh_class03/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 5,
      "rows": 1,
      "frames": 5
    },
    "skill_type": "fly_ground_zone",
    "groundDuration": 4,
    "dotDamage": 150,
    "mainCastSize": 144,
    "slowPct": 0.3,
    "mainCast": {
      "src": "./skill/thuy/skill_fly/Băng_Vũ_Lạc_Tinh_class03/fly_main_cast.webp",
      "mode": "raw_grid",
      "cols": 5,
      "rows": 2,
      "frames": 10,
      "fps": 18
    },
    "hitCount": 4
  },
  {
    "id": "thuy_skill_fly_phong_su_o_ng_toa_i_a_nh_class01",
    "name": "Phong Sương Toái ảnh",
    "shortName": "Phong Sương ",
    "role": "cast",
    "classNum": 1,
    "element": "thuy",
    "elementLabel": "Thủy",
    "color": "#57f2ff",
    "glow": "rgba(87, 242, 255, 0.6)",
    "border": "#00bcd4",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 3400,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/thuy/skill_fly/Phong_Sương_Toái_ảnh_class01/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/thuy/skill_fly/Phong_Sương_Toái_ảnh_class01/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_ground_zone",
    "mainCastSize": 96,
    "mainCast": {
      "src": "./skill/thuy/skill_fly/Phong_Sương_Toái_ảnh_class01/fly_main_cast01.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/thuy/skill_fly/Phong_Sương_Toái_ảnh_class01/collision.png",
      "fps": 20
    },
    "groundDuration": 3,
    "dotDamage": 55,
    "slowPct": 0.22,
    "hitCount": 2
  },
  {
    "id": "hoa_skill_360do_bo_ng_huy_nh_lu_o_c_i_a_class_03",
    "name": "Bổng Huýnh Lược Địa",
    "shortName": "Bổng Huýnh L",
    "role": "cast",
    "classNum": 3,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 82,
    "icon": "./skill/hoa/skill_360do/Bổng_Huýnh_Lược_Địa_class_03/icon_dice.webp",
    "iconGrid": {
      "cols": 4,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_360do/Bổng_Huýnh_Lược_Địa_class_03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fan_straight_3",
    "projectile": {
      "src": "./skill/hoa/skill_360do/Bổng_Huýnh_Lược_Địa_class_03/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 1,
      "maxFrames": 41
    },
    "collision": {
      "src": "./skill/hoa/skill_360do/Bổng_Huýnh_Lược_Địa_class_03/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "parallelSpacing": 10,
    "hitCount": 1
  },
  {
    "id": "hoa_skill_360do_phi_long_ta_i_thie_n_class_02",
    "name": "Phi Long Tại thiên",
    "shortName": "Phi Long Tại",
    "role": "cast",
    "classNum": 2,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 4500,
    "cooldown": 0.95,
    "speed": 295,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 61,
    "icon": "./skill/hoa/skill_360do/Phi_Long_Tại_thiên_class_02/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_360do/Phi_Long_Tại_thiên_class_02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fan_straight_3",
    "projectile": {
      "src": "./skill/hoa/skill_360do/Phi_Long_Tại_thiên_class_02/main_cast_strip8.webp",
      "asSheet": true,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8,
      "fps": 18
    },
    "collision": {
      "src": "./skill/hoa/skill_360do/Phi_Long_Tại_thiên_class_02/collision.png",
      "fps": 20
    },
    "fanMode": "phi_long",
    "isPiercing": true,
    "hitCount": 1
  },
  {
    "id": "hoa_skill_360do_thie_n_ha_vo_ca_u_class_02",
    "name": "Thiên Hạ Vô Cẩu",
    "shortName": "Thiên Hạ Vô ",
    "role": "cast",
    "classNum": 2,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 5000,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 82,
    "icon": "./skill/hoa/skill_360do/Thiên_Hạ_Vô_Cẩu_class_02/icon_dice.webp",
    "iconGrid": {
      "cols": 4,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_360do/Thiên_Hạ_Vô_Cẩu_class_02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fan_straight_3",
    "projectile": {
      "src": "./skill/hoa/skill_360do/Thiên_Hạ_Vô_Cẩu_class_02/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 4
    },
    "collision": {
      "src": "./skill/hoa/skill_360do/Thiên_Hạ_Vô_Cẩu_class_02/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "parallelSpacing": 10,
    "hitCount": 1
  },
  {
    "id": "hoa_skill_fly_ta_t_ho_a_lie_u_nguye_n_class_03",
    "name": "Tật Hỏa Liêu Nguyên",
    "shortName": "Tật Hỏa Liêu",
    "role": "cast",
    "classNum": 3,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 2.1,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03/icon_dice.webp",
    "iconGrid": {
      "cols": 4,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_meteor_ground",
    "groundDuration": 3,
    "dotDamage": 135,
    "downSize": 64,
    "groundSize": 80,
    "mainCast": {
      "src": "./skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03/fly_main_cast_down.png",
      "fps": 16
    },
    "mainCast2": {
      "src": "./skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03/fly_main_cast.gif",
      "fps": 16,
      "anchorX": 0.5,
      "anchorY": 0.65
    },
    "collision": {
      "src": "./skill/hoa/skill_fly/Tật_Hỏa_Liêu_Nguyên_class_03/collision.png",
      "fps": 20
    },
    "mainCastSize": 108,
    "hitCount": 4
  },
  {
    "id": "hoa_skill_fly_thie_n_ngoa_i_lu_u_tinh_class_02",
    "name": "Thiên Ngoại Lưu Tinh",
    "shortName": "Thiên Ngoại ",
    "role": "cast",
    "classNum": 2,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 2.1,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02/a95a330b.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_meteor_ground",
    "groundDuration": 4,
    "dotDamage": 99,
    "downSize": 64,
    "groundSize": 80,
    "mainCast": {
      "src": "./skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02/fly_main_cast_down.png",
      "fps": 16
    },
    "mainCast2": {
      "src": "./skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02/fly_main_cast.png",
      "fps": 16,
      "anchorX": 0.5,
      "anchorY": 0.65
    },
    "collision": {
      "src": "./skill/hoa/skill_fly/Thiên_Ngoại_Lưu_Tinh_class_02/collision.png",
      "fps": 20
    },
    "mainCastSize": 108,
    "hitCount": 3
  },
  {
    "id": "hoa_skill_fly_tho_i_so_n_ie_n_ha_i_class01",
    "name": "Thôi Sơn Điền Hải",
    "shortName": "Thôi Sơn Điề",
    "role": "cast",
    "classNum": 1,
    "element": "hoa",
    "elementLabel": "Hỏa",
    "color": "#ff6e40",
    "glow": "rgba(255, 110, 64, 0.58)",
    "border": "#ff3d00",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 2.1,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01/pre_cast.png",
      "fps": 18
    },
    "skill_type": "fly_cascade",
    "mainCastSize": 60,
    "mainCast2Size": 68,
    "mainCast3Size": 76,
    "mainCast": {
      "src": "./skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01/fly_main_cast01.png",
      "fps": 16
    },
    "mainCast2": {
      "src": "./skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01/fly_main_cast02.png",
      "fps": 16
    },
    "mainCast3": {
      "src": "./skill/hoa/skill_fly/Thôi_Sơn_Điền_Hải_class01/fly_main_cast03.png",
      "fps": 16
    },
    "hitCount": 5,
    "groundBurnOnCast": true,
    "groundBurnDuration": 4,
    "desc": "Giáng chưởng xuống mục tiêu rồi lưu lại hỏa diễm giữa đường 4s, đốt cháy liên tục kẻ địch đi qua."
  },
  {
    "id": "tho_skill_360do_cu_u_thie_n_du_o_ng_phong_class03",
    "name": "Cửu Thiên Dương Phong",
    "shortName": "Cửu Thiên Dư",
    "role": "cast",
    "classNum": 3,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/tho/skill_360do/Cửu_Thiên_Dương_Phong_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_360do/Cửu_Thiên_Dương_Phong_class03/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/tho/skill_360do/Cửu_Thiên_Dương_Phong_class03/main_cast_360do.png",
      "fps": 16,
      "noRotate": true,
      "animated": true
    },
    "collision": {
      "src": "./skill/tho/skill_360do/Cửu_Thiên_Dương_Phong_class03/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 2,
    "lv20Count": 3,
    "isPiercing": false,
    "collisionUnlockLv": 10,
    "hitCount": 3
  },
  {
    "id": "tho_skill_360do_no_lo_i_chi_class01",
    "name": "Nộ Lôi Chỉ",
    "shortName": "Nộ Lôi Chỉ",
    "role": "cast",
    "classNum": 1,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 150,
    "damageLv1": 150,
    "damageLv20": 1800,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 54,
    "icon": "./skill/tho/skill_360do/Nộ_Lôi_Chỉ_class01/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_360do/Nộ_Lôi_Chỉ_class01/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/tho/skill_360do/Nộ_Lôi_Chỉ_class01/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 12
    },
    "collision": {
      "src": "./skill/tho/skill_360do/Nộ_Lôi_Chỉ_class01/collision.png",
      "fps": 20
    },
    "hitCount": 2
  },
  {
    "id": "tho_skill_360do_va_n_kie_m_quy_to_ng_class03",
    "name": "Vạn Kiếm Quy tông",
    "shortName": "Vạn Kiếm Quy",
    "role": "cast",
    "classNum": 3,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 0.95,
    "speed": 590,
    "castRange": 999,
    "preCastSize": 38,
    "collisionSize": 62,
    "projectileSize": 48,
    "icon": "./skill/tho/skill_360do/Vạn_Kiếm_Quy_tông_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_360do/Vạn_Kiếm_Quy_tông_class03/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "projectile_360",
    "projectile": {
      "src": "./skill/tho/skill_360do/Vạn_Kiếm_Quy_tông_class03/main_cast_360do.webp",
      "mode": "multirow",
      "rows": 7
    },
    "collision": {
      "src": "./skill/tho/skill_360do/Vạn_Kiếm_Quy_tông_class03/collision.png",
      "fps": 20
    },
    "lv1Count": 1,
    "lv10Count": 3,
    "lv20Count": 9,
    "ring360OnLv20": true,
    "collisionUnlockLv": 10,
    "collisionOffsetY": -18,
    "hitCount": 1
  },
  {
    "id": "tho_skill_fly_lo_i_o_ng_cu_u_thie_n_class02",
    "name": "Lôi Động Cửu Thiên",
    "shortName": "Lôi Động Cửu",
    "role": "cast",
    "classNum": 2,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 1.7,
    "speed": 590,
    "castRange": 280,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "fly_triple_bolt",
    "groundDuration": 4,
    "dotDamage": 99,
    "mainCastSize": 68,
    "mainCastVariants": [
      {
        "src": "./skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02/fly_main_cast01.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      },
      {
        "src": "./skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02/fly_main_cast02.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      },
      {
        "src": "./skill/tho/skill_fly/Lôi_Động_Cửu_Thiên_class02/fly_main_cast03.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      }
    ],
    "hitCount": 4
  },
  {
    "id": "tho_skill_fly_thie_n_lo_i_cha_n_nha_c_class03",
    "name": "Thiên Lôi Chấn Nhạc",
    "shortName": "Thiên Lôi Ch",
    "role": "cast",
    "classNum": 3,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 300,
    "damageLv1": 300,
    "damageLv20": 5500,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 280,
    "preCastSize": 38,
    "collisionSize": 54,
    "projectileSize": 28,
    "icon": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "fly_triple_bolt",
    "groundDuration": 4,
    "dotDamage": 135,
    "mainCastSize": 68,
    "mainCastVariants": [
      {
        "src": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/fly_main_cast01.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      },
      {
        "src": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/fly_main_cast02.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      },
      {
        "src": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/fly_main_cast03.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      },
      {
        "src": "./skill/tho/skill_fly/Thiên_Lôi_Chấn_Nhạc_class03/fly_main_cast04.png",
        "fps": 16,
        "anchorX": 0.5,
        "anchorY": 0.8
      }
    ],
    "hitCount": 5
  },
  {
    "id": "tho_skill_fly_thie_n_i_a_vo_cu_c_class02",
    "name": "Thiên Địa Vô Cực",
    "shortName": "Thiên Địa Vô",
    "role": "cast",
    "classNum": 2,
    "element": "tho",
    "elementLabel": "Thổ",
    "color": "#ffea00",
    "glow": "rgba(255, 234, 0, 0.55)",
    "border": "#ffd600",
    "damage": 220,
    "damageLv1": 220,
    "damageLv20": 3600,
    "cooldown": 1.5,
    "speed": 590,
    "castRange": 450,
    "preCastSize": 38,
    "collisionSize": 108,
    "projectileSize": 28,
    "icon": "./skill/tho/skill_fly/Thiên_Địa_Vô_Cực_class02/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "inDeck": false,
    "preCast": {
      "src": "./skill/tho/skill_fly/Thiên_Địa_Vô_Cực_class02/pre_cast.webp",
      "fps": 18,
      "mode": "raw_grid",
      "cols": 8,
      "rows": 1,
      "frames": 8
    },
    "skill_type": "fly_instant",
    "mainCastSize": 144,
    "mainCast": {
      "src": "./skill/tho/skill_fly/Thiên_Địa_Vô_Cực_class02/fly_main_cast.png",
      "fps": 18
    },
    "mainCastOffsetY": -0.15,
    "groundBurnOnCast": true,
    "groundBurnDuration": 3,
    "hitCount": 3
  },
  {
    "id": "buff_am_hanh_no_hoa",
    "name": "Ám Hành Nộ Hỏa",
    "shortName": "Ám Hành Hỏa",
    "role": "buff_team",
    "classNum": 2,
    "element": "hoa",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#ff7043",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Ám_Hành_Nộ_Hỏe_buff/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Ám_Hành_Nộ_Hỏe_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Ám_Hành_Nộ_Hỏe_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.35,
    "buffCritPct": 0.1,
    "desc": "+35% Công & +10% Hội Tâm cho 4 ô cạnh",
    "hitCount": 0
  },
  {
    "id": "buff_bi_to_thanh_phong",
    "name": "Bí Tổ Thanh Phong",
    "shortName": "Bí Tổ Phong",
    "role": "buff_team",
    "classNum": 2,
    "element": "tho",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#ffd54f",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Bi_Tô_Thanh_Phong_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Bi_Tô_Thanh_Phong_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Bi_Tô_Thanh_Phong_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffSpeedPct": 0.28,
    "buffStatusDurPct": 0.25,
    "desc": "+28% Tốc đánh & +25% Thời gian hiệu ứng",
    "hitCount": 0
  },
  {
    "id": "buff_can_khon_dai_na_di",
    "name": "Càn Khôn Đại Na Di",
    "shortName": "Càn Khôn Na",
    "role": "buff_team",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#ffe082",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Càn_Khôn_Đại_Na_Di_buff/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Càn_Khôn_Đại_Na_Di_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Càn_Khôn_Đại_Na_Di_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.35,
    "buffCritPct": 0.2,
    "desc": "Giảm tốc độ di chuyển quái & có tỷ lệ 5% (+1%/cấp) mở Cổng Không Gian 5s đẩy lùi quái về sau 300 khoảng.",
    "hitCount": 0,
    "teleportChanceBase": 0.05,
    "teleportChancePerLv": 0.01,
    "teleportBackDist": 300,
    "portalDuration": 5,
    "slowPct": 0.25
  },
  {
    "id": "buff_hoa_son_dan",
    "name": "Hoa Sơn Dẫn",
    "shortName": "Hoa Sơn Dẫn",
    "role": "buff_team",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#fff59d",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Hoa_Sơn_Dẫn_buff/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Hoa_Sơn_Dẫn_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Hoa_Sơn_Dẫn_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.3,
    "buffCritPct": 0.18,
    "desc": "Giảm 30% tốc độ di chuyển kẻ địch xung quanh (hiệu ứng giảm 50% lên Boss) & +30% Công cho 4 ô cạnh.",
    "hitCount": 0,
    "slowPct": 0.3,
    "bossSlowMult": 0.5,
    "slowDuration": 3.5
  },
  {
    "id": "buff_su_tu_hong",
    "name": "Sư Tử Hống",
    "shortName": "Sư Tử Hống",
    "role": "buff_team",
    "classNum": 2,
    "element": "tho",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#ffca28",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Sư_Tử_Hống_buff/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Sư_Tử_Hống_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Sư_Tử_Hống_buff/skill_buff_toa_ra_360do.webp",
      "fps": 18,
      "animated": true
    },
    "buffSpeedPct": 0.25,
    "buffStunChance": 0.12,
    "desc": "+25% Tốc đánh & +12% Tỷ lệ Choáng 0.4s",
    "hitCount": 0
  },
  {
    "id": "buff_thanh_am",
    "name": "Thanh Âm Phạn Xướng",
    "shortName": "Thanh Âm",
    "role": "buff_team",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": true,
    "color": "#fff176",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Thanh_Âm_Phạn_Xướng_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Thanh_Âm_Phạn_Xướng_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Thanh_Âm_Phạn_Xướng_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.25,
    "buffCritPct": 0.35,
    "desc": "Tăng mạnh +35% Tỷ lệ Chí Mạng & +25% Công cho 4 ô cạnh.",
    "hitCount": 0
  },
  {
    "id": "buff_thanh_phong_phu",
    "name": "Thanh Phong Phù",
    "shortName": "Thanh Phong",
    "role": "buff_team",
    "classNum": 2,
    "element": "thuy",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#80deea",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Thanh_Phong_Phù_Buff/icon_dice.webp",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Thanh_Phong_Phù_Buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Thanh_Phong_Phù_Buff/Thanh_Phong_Phù_Buff.png",
      "fps": 18
    },
    "buffSpeedPct": 0.38,
    "desc": "+38% Tốc độ xuất chiêu cho 4 ô cạnh",
    "hitCount": 0
  },
  {
    "id": "buff_thien_ma",
    "name": "Thiên Ma Giải Thế",
    "shortName": "Thiên Ma",
    "role": "buff_team",
    "classNum": 2,
    "element": "hoa",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#ff8a65",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Thiên_Ma_Giải_Thế_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Thiên_Ma_Giải_Thế_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Thiên_Ma_Giải_Thế_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.3,
    "buffArmorPenPct": 0.15,
    "desc": "Tăng mạnh +35% Tỷ lệ Chí Mạng, +30% Công & +15% Xuyên Kháng cho 4 ô cạnh.",
    "hitCount": 0,
    "buffCritPct": 0.35
  },
  {
    "id": "buff_tinh_tam",
    "name": "Tĩnh Tâm Quyết",
    "shortName": "Tĩnh Tâm",
    "role": "buff_team",
    "classNum": 2,
    "element": "thuy",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": false,
    "color": "#81d4fa",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Tĩnh_Tâm_Quyết_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Tĩnh_Tâm_Quyết_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Tĩnh_Tâm_Quyết_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffSpGain": 40,
    "buffSpeedPct": 0.18,
    "desc": "Tăng tốc độ hồi chiêu (-22% hồi chiêu), +40 SP & +18% Tốc đánh cho 4 ô cạnh.",
    "hitCount": 0,
    "buffCdrPct": 0.22
  },
  {
    "id": "buff_tuy_diep",
    "name": "Túy Điệp Cuồng Vũ",
    "shortName": "Túy Điệp",
    "role": "buff_team",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Buff Team",
    "skill_type": "buff_dice",
    "inDeck": true,
    "color": "#a5d6a7",
    "glow": "rgba(255,241,118,0.55)",
    "border": "#ffd600",
    "castRange": 1,
    "targetCount": 4,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.2,
    "debuffDuration": 4,
    "preCastSize": 38,
    "collisionSize": 28,
    "icon": "./skill/skill_buff/buff_team/Túy_Điệp_Cuồng_Vũ_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/buff_team/Túy_Điệp_Cuồng_Vũ_buff/pre_cast.png",
      "fps": 18
    },
    "mainCast": {
      "src": "./skill/skill_buff/buff_team/Túy_Điệp_Cuồng_Vũ_buff/cast_buff_team.png",
      "fps": 18
    },
    "buffDmgPct": 0.25,
    "buffSpeedPct": 0.28,
    "desc": "+25% Công & +28% Tốc đánh cho 4 ô cạnh",
    "hitCount": 0
  },
  {
    "id": "debuff_ki_ban",
    "name": "Kì Bán Phù",
    "shortName": "Kì Bán Phù",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "thuy",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": false,
    "color": "#80d8ff",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Ki_Bán_Phù_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Ki_Bán_Phù_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Ki_Bán_Phù_buff/cast_collision.png",
      "fps": 18
    },
    "debuffSlowPct": 0.3,
    "debuffDmgTakenAmp": 0.15,
    "desc": "Làm chậm 30% & +15% ST nhận vào (3 quái, 10s)",
    "hitCount": 0
  },
  {
    "id": "debuff_loan_tam_co",
    "name": "Loạn Tâm Cổ",
    "shortName": "Loạn Tâm Cổ",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": false,
    "color": "#b388ff",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Loạn_Tâm_Cổ_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Loạn_Tâm_Cổ_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Loạn_Tâm_Cổ_buff/cast_buff_team.png",
      "fps": 18
    },
    "debuffArmorBreakPct": 0.25,
    "debuffDmgTakenAmp": 0.25,
    "desc": "-25% Kháng & +25% Sát thương nhận vào (3 quái, 10s)",
    "hitCount": 0
  },
  {
    "id": "debuff_phong_thanh_phu",
    "name": "Phong Thành Phù",
    "shortName": "Phong Thành",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "tho",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": false,
    "color": "#ffe57f",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Phong_Thanh_Phu_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Phong_Thanh_Phu_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Phong_Thanh_Phu_buff/cast_collision.png",
      "fps": 18
    },
    "debuffArmorBreakPct": 0.35,
    "debuffSlowPct": 0.25,
    "desc": "-35% Kháng & Làm chậm 25% (3 quái, 10s)",
    "hitCount": 0
  },
  {
    "id": "debuff_sau_vo_hinh",
    "name": "Sâu Vô Hình",
    "shortName": "Sâu Vô Hình",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": true,
    "color": "#69f0ae",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Sâu_Vô_Hình_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Sâu_Vô_Hình_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Sâu_Vô_Hình_buff/cast_collision.png",
      "fps": 18
    },
    "debuffStatusDurPct": 0.5,
    "debuffArmorBreakPct": 0.2,
    "desc": "+50% Thời gian Độc, +50% ST Độc & -20% Kháng (3 quái, 10s)",
    "hitCount": 0,
    "debuffPoisonAmp": 0.5
  },
  {
    "id": "debuff_thau_thien",
    "name": "Thâu Thiên Hoán Nhật",
    "shortName": "Thâu Thiên",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "kim",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": false,
    "color": "#ffd54f",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Thâu_Thiên_Hoán_Nhật_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Thâu_Thiên_Hoán_Nhật_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Thâu_Thiên_Hoán_Nhật_buff/buff_collision.png",
      "fps": 18
    },
    "debuffArmorBreakPct": 0.35,
    "debuffSpSteal": 10,
    "desc": "-35% Kháng & +10 SP/mục tiêu (3 quái, 10s)",
    "hitCount": 0
  },
  {
    "id": "debuff_van_doc",
    "name": "Vạn Độc Thực Tâm",
    "shortName": "Vạn Độc Tâm",
    "role": "buff_enemy",
    "classNum": 2,
    "element": "moc",
    "elementLabel": "Debuff Quái",
    "skill_type": "debuff_enemy",
    "inDeck": false,
    "color": "#00e676",
    "glow": "rgba(179,136,255,0.55)",
    "border": "#7c4dff",
    "castRange": 999,
    "targetCount": 3,
    "damage": 0,
    "damageLv1": 0,
    "damageLv20": 0,
    "cooldown": 2.6,
    "debuffDuration": 10,
    "preCastSize": 38,
    "collisionSize": 30,
    "icon": "./skill/skill_buff/cast_collision/Vạn_Độc_Thực_Tâm_buff/icon_dice.png",
    "iconGrid": {
      "cols": 1,
      "rows": 1,
      "frames": 1
    },
    "preCast": {
      "src": "./skill/skill_buff/cast_collision/Vạn_Độc_Thực_Tâm_buff/pre_cast.png",
      "fps": 18
    },
    "collision": {
      "src": "./skill/skill_buff/cast_collision/Vạn_Độc_Thực_Tâm_buff/cast_collision.png",
      "fps": 18
    },
    "debuffArmorBreakPct": 0.35,
    "debuffPoisonAmp": 0.4,
    "poisonDps": 0,
    "desc": "-35% Kháng & +40% Độc Sát cộng dồn (3 quái, 10s)",
    "hitCount": 0
  }
];

export const DECK_TALISMANS = TALISMANS.filter(t => t.inDeck);
export const TALISMAN_MAP = Object.fromEntries(TALISMANS.map(t => [t.id, t]));
