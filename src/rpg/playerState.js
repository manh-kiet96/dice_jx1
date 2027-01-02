import { TALISMANS, TALISMAN_MAP } from '../data/talismans.js';

const SAVE_KEY = 'jx1_dice_rpg_save_v4';
const STAMINA_MAX = 150;
const STAMINA_COST = 10;
const STAMINA_REGEN_PER_MIN = 1; // 5 phút hồi 5 thể lực (1 thể lực / phút)
const SHOP_RESET_MS = 20 * 60 * 1000;

export const MAP_TIERS = [
  { id: '1x', label: 'Cấp 1x (10 – 19)', recText: 'Kỹ năng Bậc 1 (Cấp 1 – 5)', recClass: 1 },
  { id: '2x', label: 'Cấp 2x (20 – 29)', recText: 'Kỹ năng Bậc 1 (Cấp 5 – 10)', recClass: 1 },
  { id: '3x', label: 'Cấp 3x (30 – 39)', recText: 'Kỹ năng Bậc 1 – 2 (Cấp 8 – 12)', recClass: 2 },
  { id: '4x', label: 'Cấp 4x (40 – 49)', recText: 'Kỹ năng Bậc 2 (Cấp 10 – 14)', recClass: 2 },
  { id: '5x', label: 'Cấp 5x (50 – 59)', recText: 'Kỹ năng Bậc 2 (Cấp 12 – 16)', recClass: 2 },
  { id: '6x', label: 'Cấp 6x (60 – 69)', recText: 'Kỹ năng Bậc 2 – 3 (Cấp 14 – 18)', recClass: 3 },
  { id: '7x', label: 'Cấp 7x (70 – 79)', recText: 'Kỹ năng Bậc 3 (Cấp 15 – 19)', recClass: 3 },
  { id: '8x', label: 'Cấp 8x (80 – 89)', recText: 'Kỹ năng Bậc 3 (Cấp 17 – 20)', recClass: 3 },
  { id: '9x', label: 'Cấp 9x trở lên (90+)', recText: 'Kỹ năng Bậc 3 tối đa (Cấp 20)', recClass: 3 }
];

const RAW_MAPS_BY_TIER = {
  '1x': [
    'Vùng ngoại ô quanh 7 đại thành thị và 8 tân thủ thôn',
    'Phục Ngưu Sơn (Đông)',
    'Thanh Thành Sơn',
    'Vũ Lăng Sơn',
    'La Tiêu Sơn',
    'Hoa Sơn (khu vực ngoài)'
  ],
  '2x': [
    'Kiếm Các Tây Bắc',
    'Kiếm Các Thục Đạo',
    'Tần Lăng (tầng 1)',
    'Miêu Lĩnh',
    'Võ Di Sơn',
    'Thục Cương Sơn',
    'Điểm Thương Sơn'
  ],
  '3x': [
    'Thổ Phỉ Động (Động Thổ Phỉ)',
    'Kim Quang Động',
    'Bạch Thủy Động',
    'Phục Ngưu Sơn (Tây)',
    'Tỏa Vân Động',
    'Thiên Tầm Tháp (tầng 1, 2)'
  ],
  '4x': [
    'Điểm Thương Động (tầng 1, 2, 3)',
    'Thần Tiên Động',
    'Thanh Loa Đảo',
    'Kinh Hoàng Động',
    'Tần Lăng (tầng 2)',
    'Đông Hải Hải Tân (1, 2)',
    'Hỏa Lang Động'
  ],
  '5x': [
    'Hưởng Thủy Động',
    'Thiết Tháp Mê Cung (tầng 1, 2, 3)',
    'Nghiệt Long Động',
    'Ngọc Hoa Động',
    'Băng Huyệt Mê Cung',
    'Thiên Tâm Động'
  ],
  '6x': [
    'Hành Sơn Phái (Đỉnh Hành Sơn)',
    'Dương Giác Động',
    'Thanh Khê Động',
    'Tần Lăng (tầng 3)',
    'Linh Cốc Động',
    '108 La Hán Trận'
  ],
  '7x': [
    'Lâm Du Quan',
    'Khoái Hoạt Lâm',
    'Đào Hoa Nguyên',
    'Trường Giang Nguyên Đầu',
    'Lão Hổ Động',
    'Sơn Bảo Động',
    'Đại Tù Động',
    'Tiên Cúc Động'
  ],
  '8x': [
    'Chân Núi Trường Bạch',
    'Sa Mạc Địa Biểu',
    'Lưỡng Thủy Động',
    'Thanh Loa Đảo Sơn Động',
    'Phù Dung Động',
    'Vô Danh Động',
    'Nhạn Thạch Động',
    'Dược Vương Động (tầng 1, 2)'
  ],
  '9x': [
    'Trường Bạch Sơn (Nam / Bắc)',
    'Sa Mạc Sơn Động (tầng 1, 2, 3)',
    'Mạc Cao Quật',
    'Phong Lăng Độ (bến thuyền / trên thuyền)',
    'Dược Vương Động (tầng 3, 4)'
  ]
};

const TIER_MAP_ZONES = {
  '1x': [ [36,84], [52,82], [68,85], [24,79], [78,79], [46,76] ],
  '2x': [ [26,69], [42,67], [58,69], [72,66], [35,62], [64,61], [82,63] ],
  '3x': [ [18,58], [32,56], [48,57], [65,55], [78,56], [90,57] ],
  '4x': [ [28,51], [44,49], [74,49], [86,48], [60,50], [88,52], [38,46] ],
  '5x': [ [70,42], [82,40], [56,43], [42,41], [88,43], [76,36] ],
  '6x': [ [48,34], [55,32], [62,35], [40,36], [52,38], [64,31] ],
  '7x': [ [14,48], [16,40], [18,32], [26,38], [22,45], [12,54], [28,44], [20,26] ],
  '8x': [ [32,22], [12,24], [22,20], [84,26], [76,28], [68,24], [14,32], [26,28] ],
  '9x': [ [48,14], [18,17], [34,15], [54,20], [72,16] ]
};

export const STAGES = (() => {
  const list = [];
  let id = 1;
  for (let tIdx = 0; tIdx < MAP_TIERS.length; tIdx++) {
    const tierInfo = MAP_TIERS[tIdx];
    const names = RAW_MAPS_BY_TIER[tierInfo.id] || [];
    const zones = TIER_MAP_ZONES[tierInfo.id] || [[50, 50]];
    for (let i = 0; i < names.length; i++) {
      const progress = id - 1;
      const hpMult = +(Math.pow(1.135, progress)).toFixed(2);
      const rewardSilver = Math.round(140 + progress * 48 + Math.pow(progress, 1.38) * 14);
      const pt = zones[i % zones.length];
      list.push({
        id,
        tier: tierInfo.id,
        tierLabel: tierInfo.label,
        name: names[i],
        desc: `${tierInfo.label} • 15 đợt quái (Boss mỗi 5 đợt)`,
        recommended: tierInfo.recText,
        recommendedClass: tierInfo.recClass,
        waves: 15,
        hpMult,
        rewardSilver,
        dropsInfo: 'Bạc, Mảnh kỹ năng theo đội hình, Trang bị, Bí Kíp võ công',
        x: pt[0],
        y: pt[1]
      });
      id++;
    }
  }
  return list;
})();

export const EQUIP_SLOTS = [
  { key: 'weapon', label: 'Vũ Khí' },
  { key: 'ring', label: 'Nhẫn' },
  { key: 'bracelet', label: 'Vòng Tay' },
  { key: 'pendant', label: 'Ngọc Bội' },
  { key: 'necklace', label: 'Dây Chuyền' }
];

export const ELEMENTS = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
export const ELEMENT_LABELS = {
  kim: 'Kim',
  moc: 'Mộc',
  thuy: 'Thủy',
  hoa: 'Hỏa',
  tho: 'Thổ'
};

export const WEAPON_TYPE_LABELS = {
  no: 'Nỏ',
  phitieu: 'Phi Tiêu / Phi Đao',
  dao: 'Đao',
  bong: 'Bổng',
  kiem: 'Kiếm',
  baotay: 'Bao Tay',
  vongtay: 'Vòng Tay'
};

export const SKILL_WEAPON_MAP = {
  moc_skill_fly_ba_o_vu_le_hoa_class02: 'no',
  moc_skill_fly_thie_n_lie_n_tu_sa_t_class03: 'no',
  moc_skill_360do_thie_n_la_i_a_vo_ng_class01: 'no',
  moc_cuu_cung: 'phitieu',
  moc_skill_360do_nhie_p_ho_n_nguye_t_a_nh_class02: 'phitieu',
  moc_skill_360do_ca_n_kho_n_nha_t_tri_ch_class02: 'phitieu',
  moc_skill_fly_tie_u_ly_phi_ao_class01: 'phitieu',
  moc_skill_360do_huye_n_a_m_tra_m_class02: 'dao',
  kim_skill_360do_vo_tu_o_ng_tra_m_class02: 'dao',
  tho_skill_360do_cu_u_thie_n_du_o_ng_phong_class03: 'dao',
  thuy_skill_360do_ba_ng_tung_vo_a_nh_class02: 'dao',
  thuy_skill_360do_ba_ng_tu_o_c_oa_t_ky_class03: 'dao',
  hoa_skill_360do_bo_ng_huy_nh_lu_o_c_i_a_class_03: 'bong',
  hoa_skill_360do_thie_n_ha_vo_ca_u_class02: 'bong',
  tho_skill_360do_va_n_kie_m_quy_to_ng_class03: 'kiem',
  thuy_skill_360do_kie_m_hoa_va_n_tinh_class03: 'kiem'
};

export function getSkillWeaponType(talismanId) {
  const t = TALISMAN_MAP[talismanId];
  if (!t || t.role !== 'cast') return 'vongtay';
  return SKILL_WEAPON_MAP[talismanId] || 'baotay';
}

export function getSkillEquipSlots(talismanId) {
  const t = TALISMAN_MAP[talismanId];
  if (!t || t.role !== 'cast') {
    return [
      { key: 'bracelet', label: 'Vòng Tay' },
      { key: 'pendant', label: 'Ngọc Bội' },
      { key: 'necklace', label: 'Dây Chuyền' }
    ];
  }
  const wt = getSkillWeaponType(talismanId);
  return [
    { key: 'weapon', label: `Vũ Khí (${WEAPON_TYPE_LABELS[wt]})` },
    { key: 'ring', label: 'Nhẫn' },
    { key: 'pendant', label: 'Ngọc Bội' },
    { key: 'necklace', label: 'Dây Chuyền' }
  ];
}

export const RARITIES = [
  { id: 1, name: 'Bậc 1 (Lục)', short: 'Lục', color: '#4ade80', mult: 1.0 },
  { id: 2, name: 'Bậc 2 (Xanh dương)', short: 'Xanh dương', color: '#60a5fa', mult: 1.85 },
  { id: 3, name: 'Bậc 3 (Tím)', short: 'Tím', color: '#c084fc', mult: 3.1 },
  { id: 4, name: 'Hoàng Kim', short: 'Hoàng Kim', color: '#fbbf24', mult: 4.5 }
];

const EQUIP_NAME_POOL = {
  no: ['Thiên Cơ Liên Nỏ', 'Khổng Tước Linh Nỏ', 'Bạo Vũ Thần Nỏ', 'Đoạt Mệnh Tụ Tiễn'],
  phitieu: ['Tiểu Lý Phi Đao', 'Cửu Cung Phi Tinh Tiêu', 'Linh Xà Phi Đao', 'Huyền Thiết Phi Tiêu'],
  dao: ['Huyền Thiết Bảo Đao', 'Xích Tiêu Cuồng Đao', 'Đồ Long Bảo Đao', 'Băng Phách Hàn Đao'],
  bong: ['Thanh Trúc Đả Cẩu Bổng', 'Hỏa Long Bổng', 'Thiên Hạ Bổng', 'Bàn Long Tề Mi Côn'],
  kiem: ['Long Tuyền Bảo Kiếm', 'Thái A Thần Kiếm', 'Vạn Kiếm Quy Tông Kiếm', 'Thanh Sương Kiếm'],
  baotay: ['Thanh Sương Bao Tay', 'Hỏa Long Triền Thủ', 'Tử Kim Hộ Uyển', 'Định Quốc Triền Thủ'],
  bracelet: ['Bạch Ngọc Tỷ Trạc', 'Thanh Long Kim Trạc', 'An Bang Huyền Ngọc Trạc', 'Phượng Hoàng Vòng Tay'],
  ring: ['Huyết Sát Giới Chỉ', 'An Bang Kê Huyết Chỉ', 'Định Quốc Thần Giới', 'Vô Cực Linh Giới', 'Thanh Long Giới'],
  pendant: [
    'Thanh Tâm Ngọc Bội', 'An Bang Băng Tinh Bội', 'Định Quốc Linh Bội', 'Bích Huyết Ngọc Bội',
    'Vô Cực Tường Vân Bội', 'Linh Lung Phỉ Thúy Bội', 'Thiên Nhẫn Hỏa Bội', 'Càn Khôn Bội'
  ],
  necklace: [
    'An Bang Kê Huyết Hạng Liên', 'Định Quốc Ngân Tàm Chuỗi', 'Huyền Vũ Bảo Liên', 'Thiên Sơn Tuyết Liên',
    'Phượng Hoàng Kim Liên', 'Thanh Long Ngọc Chuỗi', 'Thất Tinh Bảo Liên', 'Bạch Ngọc Hạng Liên'
  ]
};

const WEAPON_IMAGES_BY_TYPE = {
  no: {
    1: ['img/item/trang_bi/vukhi/no/vukhi_item_vukhi_no_cap01.png'],
    2: ['img/item/trang_bi/vukhi/no/vukhi_item_vukhi_no_cap02.png'],
    3: ['img/item/trang_bi/vukhi/no/vukhi_item_no_cap03.png']
  },
  phitieu: {
    1: ['img/item/trang_bi/vukhi/phi_tieu_phi_dao/item_vukhi_phitieuphidao_cap01.webp'],
    2: ['img/item/trang_bi/vukhi/phi_tieu_phi_dao/vukhi__item_vukhi_phitieu_cap02.png'],
    3: ['img/item/trang_bi/vukhi/phi_tieu_phi_dao/vukhi__item_vukhi_phitieu_cap02.png']
  },
  dao: {
    1: ['img/item/trang_bi/vukhi/dao/vukhi__item_vukhi_kiem_cap1.png'],
    2: ['img/item/trang_bi/vukhi/dao/vukhi__item_vukhi_kiem_cap1.png'],
    3: ['img/item/trang_bi/vukhi/dao/vukhi__item_vukhi_dao_cap3.png', 'img/item/trang_bi/vukhi/dao/vukhi__item_vukhi_kiem_cap3_01.png']
  },
  bong: {
    1: ['img/item/trang_bi/vukhi/bong/item_vukhi_bong_cap01.webp'],
    2: ['img/item/trang_bi/vukhi/bong/item_vukhi_bong_cap02.webp', 'img/item/trang_bi/vukhi/thuong/vukhi__item_vukhi_thuong_cap2.png'],
    3: ['img/item/trang_bi/vukhi/bong/item_vukhi_bong_cap02.webp']
  },
  kiem: {
    1: ['img/item/trang_bi/vukhi/kiem/item_vukhi_kiem_cap1.webp'],
    2: ['img/item/trang_bi/vukhi/kiem/vukhi__item_vukhi_kiem_cap2.png'],
    3: ['img/item/trang_bi/vukhi/kiem/vukhi__item_vukhi_kiem_cap2.png']
  },
  baotay: {
    1: ['img/item/trang_bi/vukhi/Bao_tay/vukhi__item_vukhi_baotay_cap1.png', 'img/item/trang_bi/vukhi/Bao_tay/vukhi__item_vukhi_baotay_cap1_01.png'],
    2: ['img/item/trang_bi/vukhi/Bao_tay/vukhi__item_vukhi_baotay_cap2.png', 'img/item/trang_bi/vukhi/Bao_tay/vu_khi_baotay_02_02.png.png'],
    3: ['img/item/trang_bi/vukhi/Bao_tay/vukhi__item_vukhi_baotay_cap3_02.png']
  }
};

const HOANG_KIM_BOSS_WEAPONS = [
  { weaponType: 'baotay', name: 'Hoàng Kim Triền Thủ', icon: 'img/item/trang_bi/vukhi/Bao_tay/vukhi_baotay_bac3_chi_boss_hoang_kim_moi_rot.png' },
  { weaponType: 'kiem', name: 'Hoàng Kim Thần Kiếm', icon: 'img/item/trang_bi/vukhi/kiem/vukhi__item_vukhi_kiem_bac3_rot_khi_danh_boss_hoang_kim.png' },
  { weaponType: 'no', name: 'Hoàng Kim Bá Vương Nỏ', icon: 'img/item/trang_bi/vukhi/no/vukhi_item_no_cap3_chi_rot_khi_danh_boss_hoang_kim.png' }
];

const EQUIP_IMAGES = {
  bracelet: {
    1: ['img/item/trang_bi/vong_tay/item_vongtay.png', 'img/item/trang_bi/vong_tay/vongtay_danhcho_buff.png'],
    2: ['img/item/trang_bi/vong_tay/item_vongtay.png', 'img/item/trang_bi/vong_tay/vongtay_danhcho_buff.png'],
    3: ['img/item/trang_bi/vong_tay/vongtay_danhcho_buff.png']
  },
  ring: {
    1: [
      'img/item/trang_bi/nhan/item_nhan_bac01_01.webp',
      'img/item/trang_bi/nhan/item_nhan_bac01_02.webp',
      'img/item/trang_bi/nhan/item_nhan_bac01_03.webp',
      'img/item/trang_bi/nhan/item_nhan_bac01_04.webp',
      'img/item/trang_bi/nhan/item_nhan_bac01_05.webp'
    ],
    2: [
      'img/item/trang_bi/nhan/item_nhan_bac02_01.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_02.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_03.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_04.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_05.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_06.png',
      'img/item/trang_bi/nhan/item_nhan_bac02_07.png'
    ],
    3: [
      'img/item/trang_bi/nhan/item_nhan_bac03_01.png',
      'img/item/trang_bi/nhan/item_nhan_bac03_02.png',
      'img/item/trang_bi/nhan/item_nhan_bac03_03.png',
      'img/item/trang_bi/nhan/item_nhan_bac03_04.png',
      'img/item/trang_bi/nhan/item_nhan_bac03_05.png',
      'img/item/trang_bi/nhan/item_nhan_bac03_06.png'
    ]
  },
  pendant: {
    1: ['img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap01_01.png', 'img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap01_02.png'],
    2: ['img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap02_01.png', 'img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap02_03.png'],
    3: ['img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap02_01.png', 'img/item/trang_bi/item_ngocboi/item_ngocboi__item_ngocboi_cap02_03.png']
  },
  necklace: {
    1: ['img/item/trang_bi/item_daychuyen/item_daychuyen__item_daychuyen_cap01_01.png'],
    2: ['img/item/trang_bi/item_daychuyen/item_daychuyen__item_daychuyen_cap02_02.png'],
    3: ['img/item/trang_bi/item_daychuyen/item_daychuyen__item_daychuyen_cap02_02.png']
  }
};

const WEAPON_SUBTYPES = ['no', 'phitieu', 'dao', 'bong', 'kiem', 'baotay'];

const HIDDEN_CAST_LINE_POOL = [
  { key: 'critPct', label: 'Tỷ lệ chí mạng', unit: '%', base: 5 },
  { key: 'critDmgPct', label: 'Sát thương chí mạng', unit: '%', base: 18 },
  { key: 'poisonDurSec', label: 'Thời gian trúng độc [Độc sát - Hệ Mộc]', unit: 's', base: 0.6 },
  { key: 'slowDurSec', label: 'Thời gian làm chậm [Băng sát - Hệ Thủy]', unit: 's', base: 0.5 },
  { key: 'burnDmgPct', label: 'Sát thương thiêu đốt [Hỏa sát - Hệ Hỏa]', unit: '%', base: 8 },
  { key: 'lightningDurSec', label: 'Thời gian thọ thương [Lôi sát - Hệ Thổ]', unit: 's', base: 0.45 },
  { key: 'stunChancePct', label: 'Tỷ lệ gây choáng [Hệ Thổ / Kim]', unit: '%', base: 4 },
  { key: 'armorPenPct', label: 'Giảm giáp / Bỏ qua phòng thủ mục tiêu', unit: '%', base: 8 },
  { key: 'bossDmgPct', label: 'Sát thương lên Thủ Lĩnh (Boss)', unit: '%', base: 10 },
  { key: 'skillLevelBonus', label: 'Kỹ năng vốn có (Tổng tối đa +4 cấp)', unit: ' cấp', base: 1, noScale: true, minRarity: 3 }
];

const BUFF_STAT_POOL = [
  { key: 'buffPowerPct', label: 'Hiệu lực Hỗ trợ', unit: '%', base: 9 },
  { key: 'spdPct', label: 'Tốc độ xuất chiêu Hỗ trợ', unit: '%', base: 7 },
  { key: 'cdrPct', label: 'Giảm thời gian hồi chiêu Hỗ trợ', unit: '%', base: 5 },
  { key: 'buffDurSec', label: 'Thời gian duy trì Hỗ trợ', unit: 's', base: 0.8 },
  { key: 'debuffAmpPct', label: 'Tăng hiệu quả giảm giáp quái', unit: '%', base: 6 },
  { key: 'teamAtkSpdPct', label: 'Tăng tốc đánh đồng đội xung quanh', unit: '%', base: 5 }
];

const VALID_EQUIP_ICON_SET = new Set([
  ...Object.values(WEAPON_IMAGES_BY_TYPE).flatMap(byTier => Object.values(byTier).flat()),
  ...HOANG_KIM_BOSS_WEAPONS.map(x => x.icon),
  ...Object.values(EQUIP_IMAGES).flatMap(byTier => Object.values(byTier).flat())
]);

export function getTierImagesForEquip(slotKey, rarityId = 1, weaponType = 'baotay') {
  const tier = Math.max(1, Math.min(3, rarityId || 1));
  if (slotKey === 'weapon') {
    const byTier = WEAPON_IMAGES_BY_TYPE[weaponType] || WEAPON_IMAGES_BY_TYPE.baotay;
    return byTier[tier] || byTier[1] || [];
  }
  const byTier = EQUIP_IMAGES[slotKey] || {};
  return byTier[tier] || byTier[1] || [];
}

export function getEquipLineMax(line, rarityId = 1, slotKey = 'weapon', forRole = 'cast') {
  if (line.noScale || line.key === 'skillLevelBonus') return 1;
  const r = RARITIES.find(x => x.id === rarityId) || RARITIES[0];
  const m = r.mult;
  if (forRole === 'buff') {
    const p = BUFF_STAT_POOL.find(x => x.key === line.key);
    if (!p) return line.value;
    return p.unit === 's' ? +(p.base * m * 1.15).toFixed(2) : Math.round(p.base * m * 1.15);
  }
  if (line.key === 'dmgPct') return Math.round((slotKey === 'weapon' ? 11 : 6) * m * 1.15);
  if (line.key === 'dmgFlat') return Math.round((slotKey === 'weapon' ? 25 : 12) * m * 1.15);
  if (line.key === 'spdPct') return Math.round((slotKey === 'pendant' ? 9 : 4) * m * 1.15);
  if (line.key === 'cdrPct') return Math.round(3.5 * m * 1.15);
  if (line.key === 'rangePct') return Math.round(6 * m * 1.15);
  const h = HIDDEN_CAST_LINE_POOL.find(x => x.key === line.key);
  if (!h) return line.value;
  return h.unit === 's' ? +(h.base * m * 1.15).toFixed(2) : Math.round(h.base * m * 1.15);
}

export function normalizeEquipIcon(item) {
  if (!item || !item.slotKey) return item;
  const tierImgs = getTierImagesForEquip(item.slotKey, item.rarity || 1, item.weaponType || 'baotay');
  const isBossHk = HOANG_KIM_BOSS_WEAPONS.some(x => x.icon === item.icon);
  if (item.icon && (tierImgs.includes(item.icon) || (isBossHk && (item.rarity || 1) >= 3))) {
    return item;
  }
  item.icon = tierImgs[Math.floor(Math.random() * tierImgs.length)] || null;
  return item;
}

export function createEquipment(slotKey, rarityId = 1, forcedWeaponType = null, fromHoangKimBoss = false, forcedRole = null, forcedElement = null) {
  const normalizedSlot = slotKey;
  const r = RARITIES.find(x => x.id === rarityId) || RARITIES[0];
  let weaponType = null;
  let poolKey = normalizedSlot;
  let imgs = EQUIP_IMAGES[normalizedSlot] || [];
  let forcedName = null;
  let forcedIcon = null;

  // Xác định trang bị dành cho Công ('cast') hay Hỗ Trợ ('buff')
  let forRole = forcedRole;
  if (!forRole) {
    if (normalizedSlot === 'weapon' || normalizedSlot === 'ring') forRole = 'cast';
    else if (normalizedSlot === 'bracelet') forRole = 'buff';
    else forRole = Math.random() < 0.4 ? 'buff' : 'cast';
  }

  if (normalizedSlot === 'weapon') {
    if (fromHoangKimBoss && rarityId >= 3 && Math.random() < 0.5) {
      const hk = HOANG_KIM_BOSS_WEAPONS[Math.floor(Math.random() * HOANG_KIM_BOSS_WEAPONS.length)];
      weaponType = hk.weaponType;
      forcedName = hk.name;
      forcedIcon = hk.icon;
    } else {
      weaponType = forcedWeaponType || WEAPON_SUBTYPES[Math.floor(Math.random() * WEAPON_SUBTYPES.length)];
      poolKey = weaponType;
      imgs = getTierImagesForEquip('weapon', rarityId, weaponType);
    }
  } else if (normalizedSlot === 'bracelet') {
    weaponType = 'vongtay';
    poolKey = 'bracelet';
    imgs = getTierImagesForEquip('bracelet', rarityId);
  } else {
    imgs = getTierImagesForEquip(normalizedSlot, rarityId);
  }

  const names = EQUIP_NAME_POOL[poolKey] || ['Trang Bị Võ Lâm'];
  const baseName = forcedName || names[Math.floor(Math.random() * names.length)];
  const name = forRole === 'buff' && normalizedSlot !== 'bracelet' ? `${baseName} (Hỗ Trợ)` : baseName;
  const icon = forcedIcon || (imgs.length ? imgs[Math.floor(Math.random() * imgs.length)] : null);
  const m = r.mult;

  const element = forRole === 'cast' ? (forcedElement || ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)]) : null;
  const lines = [];
  const stats = { dmgPct: 0, spdPct: 0, critPct: 0, critDmgPct: 0, armorPenPct: 0, buffPowerPct: 0, cdrPct: 0, statusDurBonus: 0 };

  if (forRole === 'buff') {
    // Trang bị Hỗ Trợ: không có Ngũ Hành; Bậc 1 (3 dòng), Bậc 2 (4 dòng), Bậc 3+ (5 dòng)
    const totalLines = rarityId >= 3 ? 5 : (rarityId === 2 ? 4 : 3);
    const picked = [...BUFF_STAT_POOL].sort(() => Math.random() - 0.5).slice(0, totalLines);
    picked.forEach(p => {
      const val = p.unit === 's' ? +(p.base * m * (0.85 + Math.random() * 0.3)).toFixed(2) : Math.round(p.base * m * (0.85 + Math.random() * 0.3));
      lines.push({ key: p.key, label: p.label, value: val, unit: p.unit, hidden: false });
      if (p.unit === '%') stats[p.key] = (stats[p.key] || 0) + val / 100;
      else stats.statusDurBonus += val;
    });
  } else {
    // Trang bị Công: Bậc 1 (3 dòng hiện), Bậc 2 (3 hiện + 2 ẩn = 5), Bậc 3+ (3 hiện + 3 ẩn = 6)
    const dmgVal = Math.round((normalizedSlot === 'weapon' ? 11 : 6) * m * (0.9 + Math.random() * 0.25));
    const spdVal = Math.round((normalizedSlot === 'pendant' ? 9 : 4) * m * (0.9 + Math.random() * 0.25));
    const cdrVal = Math.round(3.5 * m * (0.9 + Math.random() * 0.25));
    lines.push({ key: 'dmgPct', label: 'Sát thương (Tất cả hệ)', value: dmgVal, unit: '%', hidden: false });
    lines.push({ key: 'spdPct', label: 'Tốc độ xuất chiêu', value: spdVal, unit: '%', hidden: false });
    lines.push({ key: 'cdrPct', label: 'Giảm thời gian hồi chiêu', value: cdrVal, unit: '%', hidden: false });
    stats.dmgPct = dmgVal / 100;
    stats.spdPct = spdVal / 100;
    stats.cdrPct = cdrVal / 100;

    const hiddenCount = rarityId >= 3 ? 3 : (rarityId === 2 ? 2 : 0);
    if (hiddenCount > 0) {
      const eligibleHidden = HIDDEN_CAST_LINE_POOL.filter(h => !h.minRarity || rarityId >= h.minRarity);
      const hiddenPicks = [...eligibleHidden].sort(() => Math.random() - 0.5).slice(0, hiddenCount);
      hiddenPicks.forEach((h, hIdx) => {
        let val;
        if (h.noScale) {
          val = 1;
        } else {
          val = h.unit === 's' ? +(h.base * m * (0.85 + Math.random() * 0.3)).toFixed(2) : Math.round(h.base * m * (0.85 + Math.random() * 0.3));
        }
        const reqParts = hIdx === 0 ? 3 : (hIdx === 1 ? (rarityId >= 3 ? 4 : 5) : 5);
        lines.push({ key: h.key, label: h.label, value: val, unit: h.unit, hidden: true, reqParts, noScale: !!h.noScale });
      });
    }
  }

  return {
    uid: `eq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    slotKey: normalizedSlot,
    forRole,
    element,
    weaponType,
    rarity: rarityId,
    name,
    icon,
    lines,
    stats,
    price: Math.round(160 * m * m)
  };
}

export const BOSS_CHALLENGES = [
  {
    id: 1, tier: 1, name: 'Boss Thường 1', bossName: 'Sơn Tặc Đầu Mục',
    icon: 'img/ngu_hanh/boss.webp', badgeColor: '#4ade80',
    scheduleText: 'Cả ngày (00:00 – 23:59)', windows: [[0, 24]],
    hpMult: 4.5, rewardSilver: 650, dropsSummary: 'Bạc, Trang bị, Bí Kíp, Mảnh kỹ năng'
  },
  {
    id: 2, tier: 1, name: 'Boss Thường 2', bossName: 'Hắc Phong Trại Chủ',
    icon: 'img/ngu_hanh/boss.webp', badgeColor: '#4ade80',
    scheduleText: 'Cả ngày (00:00 – 23:59)', windows: [[0, 24]],
    hpMult: 6.2, rewardSilver: 850, dropsSummary: 'Bạc, Trang bị, Bí Kíp, Mảnh kỹ năng'
  },
  {
    id: 3, tier: 1, name: 'Boss Thường 3', bossName: 'Bạch Hổ Đường Chủ',
    icon: 'img/ngu_hanh/boss.webp', badgeColor: '#4ade80',
    scheduleText: 'Cả ngày (00:00 – 23:59)', windows: [[0, 24]],
    hpMult: 8.5, rewardSilver: 1100, dropsSummary: 'Bạc, Trang bị, Bí Kíp, Mảnh kỹ năng'
  },
  {
    id: 4, tier: 2, name: 'Boss Tinh Anh 1', bossName: 'Độc Cô Tinh Anh',
    icon: 'img/ngu_hanh/boss_tinh_anh.png', badgeColor: '#60a5fa',
    scheduleText: '12:00 – 14:00 & 19:00 – 21:00', windows: [[12, 14], [19, 21]],
    hpMult: 15, rewardSilver: 1800, dropsSummary: 'Bạc, Trang bị, Bí Kíp, Mảnh kỹ năng'
  },
  {
    id: 5, tier: 2, name: 'Boss Tinh Anh 2', bossName: 'Diệu Dương Sứ Giả',
    icon: 'img/ngu_hanh/boss_tinh_anh.png', badgeColor: '#60a5fa',
    scheduleText: '13:00 – 15:00 & 21:00 – 23:00', windows: [[13, 15], [21, 23]],
    hpMult: 22, rewardSilver: 2400, dropsSummary: 'Bạc, Trang bị, Bí Kíp, Mảnh kỹ năng'
  },
  {
    id: 6, tier: 3, name: 'Boss Hoàng Kim', bossName: 'Võ Lâm Minh Chủ — Hoàng Kim',
    icon: 'img/ngu_hanh/boss_hoang_kim.png', badgeColor: '#fbbf24',
    scheduleText: '20:00 – 22:00 hằng ngày', windows: [[20, 22]],
    hpMult: 42, rewardSilver: 4500, dropsSummary: 'Bạc, Trang bị Hoàng Kim, Bí Kíp, Mảnh kỹ năng'
  }
];

function getDefaultDeck() {
  const casts = TALISMANS.filter(t => t.role === 'cast' && t.classNum === 1);
  const first = casts[0];
  const second = casts.find(t => t.element !== first.element) || casts[1] || first;
  return [
    first.id,
    second.id,
    'buff_thanh_am',
    'buff_tuy_diep',
    'debuff_sau_vo_hinh'
  ];
}

function generatePersonalShopItems() {
  const items = [];
  // Chỉ bán tối đa 2 Bí Kíp Bậc 2 — KHÔNG bán Bí Kíp Bậc 3
  const c2Pool = TALISMANS.filter(t => t.classNum === 2);
  const shuffledC2 = [...c2Pool].sort(() => Math.random() - 0.5).slice(0, 2);
  for (const t of shuffledC2) {
    items.push({
      uid: `shop_bk_${t.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      type: 'book',
      talismanId: t.id,
      priceSilver: (6500 + Math.floor(Math.random() * 6) * 500) * 5,
      sold: false
    });
  }
  // Còn lại là trang bị Bậc 1 (Lục) — tăng giá x3
  const slots = ['weapon', 'ring', 'bracelet', 'pendant', 'necklace'];
  for (const s of slots) {
    const eq = createEquipment(s, 1);
    items.push({
      uid: `shop_eq_${eq.uid}`,
      type: 'equip',
      item: eq,
      priceSilver: (320 + Math.floor(Math.random() * 5) * 40) * 3,
      sold: false
    });
  }
  return items;
}

function todayStr(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createNewProfile(heroName) {
  const unlocked = {};
  const levels = {};
  const shards = {};
  const skillEquipments = {};

  for (const t of TALISMANS) {
    const isStarter = (t.role === 'cast' && t.classNum === 1) ||
      ['buff_thanh_am', 'buff_tuy_diep', 'debuff_sau_vo_hinh', 'buff_tinh_tam'].includes(t.id);
    unlocked[t.id] = isStarter;
    levels[t.id] = 1;
    shards[t.id] = isStarter ? 2 : 0;
    skillEquipments[t.id] = { weapon: null, ring: null, bracelet: null, pendant: null, necklace: null };
  }

  const deck = getDefaultDeck();
  const starterEl = TALISMAN_MAP[deck[0]]?.element || 'kim';
  const starterWeapon = createEquipment('weapon', 1, getSkillWeaponType(deck[0]), false, 'cast', starterEl);
  starterWeapon.equippedTo = deck[0];
  skillEquipments[deck[0]].weapon = starterWeapon;
  const now = Date.now();

  return {
    created: true,
    uid: `JX${Math.floor(100000 + Math.random() * 900000)}`,
    name: (heroName || '').trim() || 'Vô Danh Hiệp Khách',
    silver: 600,
    reputation: 0,
    stamina: STAMINA_MAX,
    lastStaminaAt: now,
    highestStage: 1,
    deck,
    unlockedSkills: unlocked,
    skillLevels: levels,
    skillShards: shards,
    skillBooks: {},
    mails: [
      {
        id: 'mail_welcome_wb',
        type: 'event_notice',
        title: 'Thông Báo: Sự Kiện Boss Thế Giới Sắp Ra Mắt',
        content: 'Hiệp khách thân mến! Tính năng Boss Thế Giới (12:00 & 20:00 mỗi ngày) cùng phần thưởng Hoàng Kim đang được hoàn thiện. Toàn bộ phần thưởng Top Sát Thương & Kết Liễu sau này sẽ được gửi trực tiếp tại Hộp Thư này!',
        silver: 500,
        isRead: false,
        isClaimed: false,
        createdAt: now
      }
    ],
    skillEquipments,
    bag: [
      starterWeapon,
      createEquipment('ring', 2, null, false, 'cast', starterEl),
      createEquipment('pendant', 1, null, false, 'cast', starterEl),
      createEquipment('bracelet', 1, null, false, 'buff')
    ],
    shopPersonal: {
      resetAt: now + SHOP_RESET_MS,
      items: generatePersonalShopItems()
    },
    bossDaily: {
      date: todayStr(now),
      used: { 1: false, 2: false, 3: false }
    },
    tutorialSeen: false
  };
}

export class RPGStateManager {
  constructor() {
    this.data = this.load();
    if (this.data) this._ensureDefaults();
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.created) return parsed;
      }
    } catch {}
    return null;
  }

  _ensureDefaults() {
    const d = this.data;
    const now = Date.now();
    if (!d.uid) d.uid = `JX${Math.floor(100000 + Math.random() * 900000)}`;
    if (typeof d.stamina !== 'number') d.stamina = STAMINA_MAX;
    if (!d.lastStaminaAt) d.lastStaminaAt = now;
    if (!d.shopPersonal || !Array.isArray(d.shopPersonal.items)) {
      d.shopPersonal = { resetAt: now + SHOP_RESET_MS, items: generatePersonalShopItems() };
    }
    if (!d.bossDaily || d.bossDaily.date !== todayStr(now)) {
      d.bossDaily = { date: todayStr(now), used: { 1: false, 2: false, 3: false } };
    }
    if (typeof d.tutorialSeen !== 'boolean') d.tutorialSeen = false;
    if (typeof d.staminaPotions !== 'number') d.staminaPotions = 0;
    if (!d.skillBooks || typeof d.skillBooks !== 'object') d.skillBooks = {};
    if (!Array.isArray(d.mails)) {
      d.mails = [
        {
          id: 'mail_welcome_stamina',
          type: 'welcome_gift',
          title: 'Quà Tân Thủ: 50 Bình Thể Lực',
          content: 'Chào mừng Hiệp khách gia nhập Dice JX! Ban điều hành gửi tặng 50 Bình Thể Lực (mỗi bình hồi +20 Thể Lực) để bạn thoải mái cày ải.',
          silver: 0,
          staminaPotions: 50,
          isRead: false,
          isClaimed: false,
          createdAt: now
        },
        {
          id: 'mail_welcome_wb',
          type: 'event_notice',
          title: 'Thông Báo: Sự Kiện Boss Thế Giới Sắp Ra Mắt',
          content: 'Hiệp khách thân mến! Tính năng Boss Thế Giới (12:00 & 20:00 mỗi ngày) cùng phần thưởng Hoàng Kim đang được hoàn thiện. Toàn bộ phần thưởng Top Sát Thương & Kết Liễu sau này sẽ được gửi trực tiếp tại Hộp Thư này!',
          silver: 500,
          isRead: false,
          isClaimed: false,
          createdAt: now
        }
      ];
    }
    // Gửi trực tiếp quà tri ân cho toàn bộ người chơi (kể cả tài khoản đã tạo từ trước)
    if (!d.mails.some(m => m.id === 'mail_gift_20270102')) {
      d.mails.unshift({
        id: 'mail_gift_20270102',
        type: 'welcome_gift',
        title: 'Quà Tri Ân: 50 Bình Thể Lực + 2 Vạn Lượng',
        content: 'Cảm ơn Hiệp khách đã đồng hành cùng Dice JX! Ban điều hành gửi tặng trực tiếp 50 Bình Thể Lực (mỗi bình hồi +20 Thể Lực) và 20.000 lượng.',
        silver: 20000,
        staminaPotions: 50,
        isRead: false,
        isClaimed: false,
        createdAt: now
      });
    }
    const equippedUidToSkill = {};
    for (const t of TALISMANS) {
      if (!d.skillEquipments[t.id]) {
        d.skillEquipments[t.id] = { weapon: null, ring: null, bracelet: null, pendant: null, necklace: null };
      } else {
        for (const [sk, item] of Object.entries(d.skillEquipments[t.id])) {
          if (item) {
            normalizeEquipIcon(item);
            item.equippedTo = t.id;
            equippedUidToSkill[item.uid] = t.id;
            const existingInBag = d.bag.find(x => x.uid === item.uid);
            if (existingInBag) {
              existingInBag.equippedTo = t.id;
              normalizeEquipIcon(existingInBag);
              d.skillEquipments[t.id][sk] = existingInBag;
            } else {
              d.bag.push(item);
            }
          }
        }
      }
    }
    for (const item of d.bag || []) {
      normalizeEquipIcon(item);
      if (equippedUidToSkill[item.uid]) {
        item.equippedTo = equippedUidToSkill[item.uid];
      } else {
        item.equippedTo = null;
      }
    }
    for (const entry of d.shopPersonal?.items || []) {
      if (entry?.item) normalizeEquipIcon(entry.item);
    }
    this.syncStamina(now);
    this.syncPersonalShop(now);
  }

  save() {
    if (this.data) {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    }
  }

  initHero(name) {
    this.data = createNewProfile(name);
    this.save();
    return this.data;
  }

  syncStamina(now = Date.now()) {
    if (!this.data) return 0;
    if (this.data.stamina >= STAMINA_MAX) {
      this.data.stamina = STAMINA_MAX;
      this.data.lastStaminaAt = now;
      return this.data.stamina;
    }
    const elapsedMs = Math.max(0, now - (this.data.lastStaminaAt || now));
    const mins = Math.floor(elapsedMs / 60000);
    if (mins > 0) {
      const gained = mins * STAMINA_REGEN_PER_MIN;
      this.data.stamina = Math.min(STAMINA_MAX, this.data.stamina + gained);
      this.data.lastStaminaAt = this.data.stamina >= STAMINA_MAX
        ? now
        : (this.data.lastStaminaAt + mins * 60000);
      this.save();
    }
    return this.data.stamina;
  }

  getStaminaStatus(now = Date.now()) {
    this.syncStamina(now);
    const cur = this.data?.stamina ?? STAMINA_MAX;
    const nextRegenSec = cur >= STAMINA_MAX
      ? 0
      : Math.max(1, Math.ceil((60000 - ((now - (this.data.lastStaminaAt || now)) % 60000)) / 1000));
    return {
      current: cur,
      max: STAMINA_MAX,
      costPerRun: STAMINA_COST,
      regenPerMin: STAMINA_REGEN_PER_MIN,
      nextRegenSec
    };
  }

  consumeStamina(cost = STAMINA_COST, now = Date.now()) {
    this.syncStamina(now);
    if (this.data.stamina < cost) {
      return { ok: false, msg: `Không đủ Thể lực (cần ${cost}, hiện có ${this.data.stamina}/${STAMINA_MAX})!` };
    }
    if (this.data.stamina >= STAMINA_MAX) {
      this.data.lastStaminaAt = now;
    }
    this.data.stamina -= cost;
    this.save();
    return { ok: true };
  }

  syncPersonalShop(now = Date.now()) {
    if (!this.data) return;
    if (!this.data.shopPersonal || now >= this.data.shopPersonal.resetAt) {
      this.data.shopPersonal = {
        resetAt: now + SHOP_RESET_MS,
        items: generatePersonalShopItems()
      };
      this.save();
    }
  }

  buyPersonalShopItem(uid) {
    this.syncPersonalShop();
    const itemEntry = this.data.shopPersonal.items.find(x => x.uid === uid);
    if (!itemEntry || itemEntry.sold) return { ok: false, msg: 'Vật phẩm này đã được mua!' };
    if (this.data.silver < itemEntry.priceSilver) {
      return { ok: false, msg: `Cần ${itemEntry.priceSilver.toLocaleString('vi-VN')} Bạc!` };
    }
    this.data.silver -= itemEntry.priceSilver;
    itemEntry.sold = true;
    if (itemEntry.type === 'equip') {
      this.data.bag.push({ ...itemEntry.item, uid: `eq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` });
    } else if (itemEntry.type === 'book') {
      this.data.skillBooks[itemEntry.talismanId] = (this.data.skillBooks[itemEntry.talismanId] || 0) + 1;
    }
    this.save();
    return {
      ok: true,
      msg: itemEntry.type === 'book'
        ? 'Đã mua Bí Kíp! Vào Hành Trang > Nguyên Liệu để học.'
        : 'Mua vật phẩm thành công!'
    };
  }

  getSkillElementalActivation(talismanId) {
    const t = TALISMAN_MAP[talismanId];
    const eq = this.data?.skillEquipments?.[talismanId] || {};
    if (!t || t.role !== 'cast') {
      return { isCast: false, activeCount: 0, totalParts: 0, parts: [] };
    }
    const skillEl = t.element;
    // Đủ 5/5 Ngũ Hành khi Kỹ năng + 4 món trang bị mang 5 hệ KHÁC NHAU (Kim, Mộc, Thủy, Hỏa, Thổ)
    const usedElements = new Set([skillEl]);
    const parts = [
      { key: 'skill', element: skillEl, label: `Kỹ năng (${ELEMENT_LABELS[skillEl] || skillEl})`, active: true }
    ];
    for (const [k, lbl] of [['weapon', 'Vũ Khí'], ['ring', 'Nhẫn'], ['pendant', 'Ngọc Bội'], ['necklace', 'Dây Chuyền']]) {
      const itemEl = eq[k]?.element || null;
      const isUniqueOther = !!itemEl && !usedElements.has(itemEl);
      if (isUniqueOther) usedElements.add(itemEl);
      parts.push({
        key: k,
        element: itemEl,
        label: itemEl ? `${lbl} (${ELEMENT_LABELS[itemEl] || itemEl})` : lbl,
        active: isUniqueOther
      });
    }
    const activeCount = parts.filter(p => p.active).length;
    return { isCast: true, skillEl, activeCount, totalParts: 5, parts };
  }

  getSkillEquipTotals(talismanId) {
    const out = { dmgPct: 0, dmgFlat: 0, spdPct: 0, critPct: 0, critDmgPct: 0, armorPenPct: 0, buffPowerPct: 0, cdrPct: 0, rangePct: 0, bossDmgPct: 0, stunChancePct: 0, burnDmgPct: 0, skillLevelBonus: 0, statusDurBonus: 0 };
    const eq = this.data?.skillEquipments?.[talismanId];
    if (!eq) return out;
    const act = this.getSkillElementalActivation(talismanId);
    for (const item of Object.values(eq)) {
      if (!item) continue;
      if (Array.isArray(item.lines) && item.lines.length > 0) {
        for (const ln of item.lines) {
          const unlocked = !ln.hidden || (act.isCast && act.activeCount >= (ln.reqParts || 5));
          if (!unlocked) continue;
          if (ln.key === 'skillLevelBonus') {
            out.skillLevelBonus = Math.min(4, out.skillLevelBonus + (ln.value || 1));
          } else if (ln.unit === '%') {
            out[ln.key] = (out[ln.key] || 0) + ln.value / 100;
          } else if (ln.unit === 's') {
            out.statusDurBonus += ln.value;
          } else {
            out[ln.key] = (out[ln.key] || 0) + ln.value;
          }
        }
      } else if (item.stats) {
        out.dmgPct += item.stats.dmgPct || 0;
        out.spdPct += item.stats.spdPct || 0;
        out.critPct += item.stats.critPct || 0;
        out.armorPenPct += item.stats.armorPenPct || 0;
        out.buffPowerPct += item.stats.buffPowerPct || 0;
      }
    }
    // Ngũ Hành Tương Sinh: Đủ 5/5 hệ khác nhau thưởng thêm +15% Sát thương & +5% Giảm hồi chiêu
    if (act.isCast && act.activeCount >= 5) {
      out.dmgPct += 0.15;
      out.cdrPct += 0.05;
    }
    return out;
  }

  getAllSkillEquipMap() {
    const map = {};
    for (const t of TALISMANS) {
      map[t.id] = this.getSkillEquipTotals(t.id);
    }
    return map;
  }

  equipItemToSkill(uid, talismanId) {
    if (!this.data?.unlockedSkills?.[talismanId]) {
      return { ok: false, msg: 'Kỹ năng này chưa được lĩnh ngộ!' };
    }
    const t = TALISMAN_MAP[talismanId];
    const idx = this.data.bag.findIndex(x => x.uid === uid);
    if (idx < 0) return { ok: false, msg: 'Không tìm thấy trang bị trong Túi đồ!' };
    const item = this.data.bag[idx];
    const slotKey = item.slotKey;

    const isCast = t?.role === 'cast';
    if (isCast && (slotKey === 'bracelet' || item.forRole === 'buff')) {
      return { ok: false, msg: 'Trang bị này chỉ dành cho Kỹ năng Hỗ Trợ!' };
    }
    if (!isCast && (slotKey === 'weapon' || slotKey === 'ring' || item.forRole === 'cast')) {
      return { ok: false, msg: 'Kỹ năng Hỗ Trợ chỉ dùng trang bị Hỗ Trợ (Vòng Tay, Ngọc Bội, Dây Chuyền)!' };
    }
    if (isCast && slotKey === 'weapon') {
      const reqType = getSkillWeaponType(talismanId);
      const itemType = item.weaponType || 'baotay';
      if (itemType !== reqType) {
        return { ok: false, msg: `${t.shortName} chỉ trang bị được ${WEAPON_TYPE_LABELS[reqType]}!` };
      }
    }

    if (!this.data.skillEquipments[talismanId]) {
      this.data.skillEquipments[talismanId] = { weapon: null, ring: null, bracelet: null, pendant: null, necklace: null };
    }
    // Nếu món này đang gắn ở kỹ năng khác thì gỡ khỏi kỹ năng cũ trước
    if (item.equippedTo && this.data.skillEquipments[item.equippedTo]) {
      this.data.skillEquipments[item.equippedTo][slotKey] = null;
    }
    const prev = this.data.skillEquipments[talismanId][slotKey];
    if (prev) prev.equippedTo = null;
    item.equippedTo = talismanId;
    this.data.skillEquipments[talismanId][slotKey] = item;
    this.save();
    return { ok: true, msg: `Đã trang bị ${item.name} cho ${t?.name || 'Kỹ năng'}!` };
  }

  unequipFromSkill(talismanId, slotKey) {
    const eq = this.data?.skillEquipments?.[talismanId];
    if (!eq || !eq[slotKey]) return false;
    const item = eq[slotKey];
    item.equippedTo = null;
    for (const bItem of this.data.bag) {
      if (bItem.uid === item.uid || (bItem.equippedTo === talismanId && bItem.slotKey === slotKey)) {
        bItem.equippedTo = null;
      }
    }
    if (!this.data.bag.some(x => x.uid === item.uid)) {
      this.data.bag.push(item);
    }
    eq[slotKey] = null;
    this.save();
    return true;
  }

  learnSkillBook(talismanId) {
    const count = this.data?.skillBooks?.[talismanId] || 0;
    if (count <= 0) return { ok: false, msg: 'Không có Bí Kíp này trong Hành Trang!' };
    const t = TALISMAN_MAP[talismanId];
    if (!t) return { ok: false, msg: 'Bí Kíp không hợp lệ!' };

    this.data.skillBooks[talismanId] = count - 1;
    if (this.data.skillBooks[talismanId] <= 0) delete this.data.skillBooks[talismanId];

    const alreadyUnlocked = !!this.data.unlockedSkills[talismanId];
    if (!alreadyUnlocked) {
      this.data.unlockedSkills[talismanId] = true;
      this.data.skillLevels[talismanId] = Math.max(1, this.data.skillLevels[talismanId] || 1);
      this.save();
      return { ok: true, unlockedNew: true, msg: `Lĩnh ngộ thành công Bí Kíp: ${t.name}!` };
    }
    this.data.skillShards[talismanId] = (this.data.skillShards[talismanId] || 0) + 3;
    this.save();
    return { ok: true, unlockedNew: false, msg: `Đã lĩnh ngộ ${t.name} trước đó — chuyển hóa thành +3 Mảnh kỹ năng!` };
  }

  getUpgradeCost(talismanId) {
    const cur = this.data?.skillLevels?.[talismanId] || 1;
    const t = TALISMAN_MAP[talismanId];
    const classMult = t?.classNum === 3 ? 1.8 : (t?.classNum === 2 ? 1.35 : 1.0);
    return {
      silver: Math.round((250 + cur * cur * 45) * classMult),
      shards: Math.max(2, cur * 2 + Math.floor(cur / 3) * 2)
    };
  }

  upgradeSkill(talismanId) {
    if (!this.data.unlockedSkills[talismanId]) {
      return { ok: false, msg: 'Cần nhặt Bí Kíp để lĩnh ngộ kỹ năng này!' };
    }
    const cur = this.data.skillLevels[talismanId] || 1;
    if (cur >= 20) return { ok: false, msg: 'Đã đạt cảnh giới tối đa Cấp 20!' };
    const cost = this.getUpgradeCost(talismanId);
    const haveShards = this.data.skillShards[talismanId] || 0;
    if (haveShards < cost.shards) {
      return { ok: false, msg: `Cần ${cost.shards} Mảnh kỹ năng (hiện có ${haveShards}) — hãy mang kỹ năng đi luyện ải!` };
    }
    if (this.data.silver < cost.silver) {
      return { ok: false, msg: `Cần ${cost.silver.toLocaleString('vi-VN')} Bạc để nâng cấp!` };
    }
    this.data.silver -= cost.silver;
    this.data.skillShards[talismanId] = haveShards - cost.shards;
    this.data.skillLevels[talismanId] = cur + 1;
    this.save();
    return { ok: true, msg: `Thăng cấp kỹ năng lên Cấp ${cur + 1}!` };
  }

  setDeckSlot(slotIndex, talismanId) {
    if (!this.data.unlockedSkills[talismanId]) return { ok: false, msg: 'Chưa lĩnh ngộ Bí Kíp này!' };
    const t = TALISMAN_MAP[talismanId];
    if (!t) return { ok: false, msg: 'Không tìm thấy kỹ năng!' };

    // Ô 0,1 = Công | Ô 2,3,4 = Buff
    const targetIsCastSlot = slotIndex < 2;
    const skillIsCast = t.role === 'cast';
    if (targetIsCastSlot && !skillIsCast) {
      return { ok: false, msg: '2 ô bên trái chỉ nhận Kỹ năng Công!' };
    }
    if (!targetIsCastSlot && skillIsCast) {
      return { ok: false, msg: '3 ô bên phải chỉ nhận Kỹ năng Hỗ Trợ / Buff!' };
    }

    const existingIdx = this.data.deck.indexOf(talismanId);
    if (existingIdx >= 0) {
      if (existingIdx === slotIndex) return { ok: true, msg: 'Kỹ năng đã ở ô này!' };
      [this.data.deck[existingIdx], this.data.deck[slotIndex]] = [this.data.deck[slotIndex], this.data.deck[existingIdx]];
      this.save();
      return { ok: true, msg: 'Đã hoán đổi vị trí trong đội hình!' };
    }

    const nextDeck = [...this.data.deck];
    nextDeck[slotIndex] = talismanId;
    this.data.deck = nextDeck;
    this.save();
    return { ok: true, msg: `Đã xếp ${t.shortName} vào ô #${slotIndex + 1}!` };
  }

  swapDeckSlots(fromIdx, toIdx) {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= 5 || toIdx >= 5) return false;
    const fromIsCast = fromIdx < 2;
    const toIsCast = toIdx < 2;
    if (fromIsCast !== toIsCast) return false;
    [this.data.deck[fromIdx], this.data.deck[toIdx]] = [this.data.deck[toIdx], this.data.deck[fromIdx]];
    this.save();
    return true;
  }

  toggleDeckSkill(talismanId) {
    if (!this.data.unlockedSkills[talismanId]) return { ok: false, msg: 'Chưa lĩnh ngộ Bí Kíp này!' };
    const t = TALISMAN_MAP[talismanId];
    if (!t) return { ok: false, msg: 'Không tìm thấy kỹ năng!' };
    if (this.data.deck.includes(talismanId)) {
      return { ok: true, msg: `${t.shortName} đang có trong đội hình (kéo thả để đổi vị trí).` };
    }
    if (t.role === 'cast') {
      this.data.deck[1] = talismanId;
      this.save();
      return { ok: true, msg: `Đã đưa ${t.shortName} vào ô Công #2!` };
    } else {
      this.data.deck[4] = talismanId;
      this.save();
      return { ok: true, msg: `Đã đưa ${t.shortName} vào ô Hỗ Trợ #5!` };
    }
  }

  grantStageRewards(stageId, damageBySkill = null) {
    const st = STAGES.find(s => s.id === stageId) || STAGES[0];
    this.data.silver += st.rewardSilver;
    if (stageId >= this.data.highestStage && stageId < STAGES.length) {
      this.data.highestStage = stageId + 1;
    }

    // Tỷ lệ rớt trang bị: Bậc 1 (Lục) 15%, Bậc 2 (Xanh dương) 10%, Bậc 3 (Tím) 3%
    let equipItem = null;
    const eqRoll = Math.random();
    let dropRarity = 0;
    if (eqRoll < 0.03) dropRarity = 3;
    else if (eqRoll < 0.13) dropRarity = 2;
    else if (eqRoll < 0.28) dropRarity = 1;

    if (dropRarity > 0) {
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      equipItem = createEquipment(slot, dropRarity);
      this.data.bag.push(equipItem);
    }

    // Thưởng mảnh kỹ năng theo độ cao của ải + thưởng thêm cho kỹ năng gây ST cao nhất (MVP)
    const stageTierBonus = Math.min(4, Math.floor(Math.max(0, (st.id || 1) - 1) / 5));
    let mvpSkillId = null;
    let mvpDmg = 0;
    if (damageBySkill && typeof damageBySkill === 'object') {
      for (const tid of this.data.deck) {
        const d = damageBySkill[tid] || 0;
        if (d > mvpDmg) {
          mvpDmg = d;
          mvpSkillId = tid;
        }
      }
    }
    const deckShards = [];
    for (const tid of this.data.deck) {
      const baseGain = 1 + stageTierBonus + (Math.random() < 0.45 ? 1 : 0);
      const isMvp = tid === mvpSkillId && mvpDmg > 0;
      const mvpBonus = isMvp ? (stageTierBonus >= 2 ? 2 : 1) : 0;
      const gain = baseGain + mvpBonus;
      this.data.skillShards[tid] = (this.data.skillShards[tid] || 0) + gain;
      const t = TALISMAN_MAP[tid];
      if (t) deckShards.push({ id: tid, name: t.shortName, classNum: t.classNum || 1, gain, isMvp });
    }

    // Tỷ lệ rớt Bí Kíp ẩn: Bậc 2 = 1%, Bậc 3 = 0.5%
    let bookDrop = null;
    const roll = Math.random();
    let bookPool = [];
    if (roll < 0.005) {
      bookPool = TALISMANS.filter(t => t.classNum === 3);
    } else if (roll < 0.015) {
      bookPool = TALISMANS.filter(t => t.classNum === 2);
    }
    if (bookPool.length > 0) {
      const book = bookPool[Math.floor(Math.random() * bookPool.length)];
      this.data.skillBooks[book.id] = (this.data.skillBooks[book.id] || 0) + 1;
      bookDrop = { talismanId: book.id, name: book.name, classNum: book.classNum, isNew: !this.data.unlockedSkills[book.id] };
    }

    this.save();
    return {
      silver: st.rewardSilver,
      equipItem,
      deckShards,
      bookDrop
    };
  }

  grantStagePartialRewards(stageId, wavesCleared = 0, totalKills = 0) {
    const st = STAGES.find(s => s.id === stageId) || STAGES[0];
    const progress = Math.min(0.95, Math.max(0, (wavesCleared + Math.min(1, totalKills / 12) * 0.6) / (st.waves || 15)));
    if (progress <= 0.04) {
      return { silver: 0, equipItem: null, deckShards: [], bookDrop: null, progressPct: 0 };
    }
    const silver = Math.max(10, Math.round(st.rewardSilver * progress * 0.85));
    this.data.silver += silver;

    let equipItem = null;
    const eqRoll = Math.random();
    if (eqRoll < 0.03 * progress) {
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      equipItem = createEquipment(slot, 3);
    } else if (eqRoll < 0.13 * progress) {
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      equipItem = createEquipment(slot, 2);
    } else if (eqRoll < 0.28 * progress) {
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      equipItem = createEquipment(slot, 1);
    }
    if (equipItem) this.data.bag.push(equipItem);

    const deckShards = [];
    if (progress >= 0.2) {
      for (const tid of this.data.deck) {
        if (Math.random() < progress) {
          this.data.skillShards[tid] = (this.data.skillShards[tid] || 0) + 1;
          const t = TALISMAN_MAP[tid];
          if (t) deckShards.push({ id: tid, name: t.shortName, classNum: t.classNum || 1, gain: 1 });
        }
      }
    }

    this.save();
    return {
      silver,
      equipItem,
      deckShards,
      bookDrop: null,
      progressPct: Math.round(progress * 100)
    };
  }

  getBossWindowStatus(bossId, now = Date.now()) {
    const cfg = BOSS_CHALLENGES.find(b => b.id === bossId) || BOSS_CHALLENGES[0];
    const today = todayStr(now);
    if (!this.data.bossDaily || this.data.bossDaily.date !== today) {
      this.data.bossDaily = { date: today, used: {} };
    }
    const usedToday = !!this.data.bossDaily.used[cfg.id];
    const d = new Date(now);
    const curHour = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
    let isOpen = false;
    let nextOpenSec = 0;

    for (const [startH, endH] of cfg.windows) {
      if (curHour >= startH && curHour < endH) {
        isOpen = true;
        break;
      }
    }
    if (!isOpen) {
      let minWaitHours = 24;
      for (const [startH] of cfg.windows) {
        let diff = startH - curHour;
        if (diff <= 0) diff += 24;
        if (diff < minWaitHours) minWaitHours = diff;
      }
      nextOpenSec = Math.max(1, Math.round(minWaitHours * 3600));
    }

    return {
      ...cfg,
      usedToday,
      isOpen,
      nextOpenSec
    };
  }

  markBossAttemptUsed(bossId) {
    const today = todayStr();
    if (!this.data.bossDaily || this.data.bossDaily.date !== today) {
      this.data.bossDaily = { date: today, used: {} };
    }
    this.data.bossDaily.used[bossId] = true;
    this.save();
  }

  grantBossRewards(bossId) {
    const cfg = BOSS_CHALLENGES.find(b => b.id === bossId) || BOSS_CHALLENGES[0];
    this.markBossAttemptUsed(cfg.id);
    this.data.silver += cfg.rewardSilver;

    const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
    const rarity = cfg.tier === 3 ? 3 : (cfg.tier === 2 ? (Math.random() < 0.3 ? 3 : 2) : (Math.random() < 0.25 ? 2 : 1));
    const equipItem = createEquipment(slot, rarity, null, cfg.tier === 3);
    this.data.bag.push(equipItem);

    const shardGain = cfg.tier === 3 ? 5 : (cfg.tier === 2 ? 3 : 2);
    const deckShards = [];
    for (const tid of this.data.deck) {
      this.data.skillShards[tid] = (this.data.skillShards[tid] || 0) + shardGain;
      const t = TALISMAN_MAP[tid];
      if (t) deckShards.push({ id: tid, name: t.shortName, classNum: t.classNum || 1, gain: shardGain });
    }

    let bookDrop = null;
    if (cfg.tier >= 2 && Math.random() < (cfg.tier === 3 ? 0.15 : 0.10)) {
      const pool = TALISMANS.filter(t => t.classNum === cfg.tier);
      if (pool.length) {
        const book = pool[Math.floor(Math.random() * pool.length)];
        this.data.skillBooks[book.id] = (this.data.skillBooks[book.id] || 0) + 1;
        bookDrop = { talismanId: book.id, name: book.name, classNum: book.classNum, isNew: !this.data.unlockedSkills[book.id] };
      }
    }

    this.save();
    return {
      silver: cfg.rewardSilver,
      equipItem,
      deckShards,
      bookDrop
    };
  }

  grantBossPartialRewards(bossId, progressRatio = 0) {
    const cfg = BOSS_CHALLENGES.find(b => b.id === bossId) || BOSS_CHALLENGES[0];
    this.markBossAttemptUsed(cfg.id);
    const pct = Math.max(0.05, Math.min(0.99, progressRatio));
    const silverGain = Math.max(80, Math.round(cfg.rewardSilver * pct * 0.75));
    this.data.silver += silverGain;

    let equipItem = null;
    if (pct >= 0.35 && Math.random() < pct * 0.65) {
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      const rarity = cfg.tier === 3 ? (pct >= 0.7 ? 3 : 2) : (cfg.tier === 2 ? 2 : 1);
      equipItem = createEquipment(slot, rarity, null, false);
      this.data.bag.push(equipItem);
    }

    const deckShards = [];
    const shardGain = pct >= 0.5 ? (cfg.tier >= 2 ? 2 : 1) : 1;
    for (const tid of this.data.deck) {
      this.data.skillShards[tid] = (this.data.skillShards[tid] || 0) + shardGain;
      const t = TALISMAN_MAP[tid];
      if (t) deckShards.push({ id: tid, name: t.shortName, classNum: t.classNum || 1, gain: shardGain });
    }
    this.save();
    return { silver: silverGain, equipItem, deckShards, progressPct: Math.round(pct * 100) };
  }

  getUnreadMailCount() {
    return (this.data?.mails || []).filter(m => !m.isRead || (!m.isClaimed && m.silver > 0)).length;
  }

  markMailRead(mailId) {
    const m = (this.data?.mails || []).find(x => x.id === mailId);
    if (m) { m.isRead = true; this.save(); }
  }

  claimMail(mailId) {
    const m = (this.data?.mails || []).find(x => x.id === mailId);
    if (!m) return { ok: false, msg: 'Không tìm thấy thư!' };
    m.isRead = true;
    if (m.isClaimed) return { ok: false, msg: 'Đã nhận thưởng thư này rồi!' };
    m.isClaimed = true;
    if (m.silver > 0) this.data.silver += m.silver;
    if (m.staminaPotions > 0) {
      this.data.staminaPotions = (this.data.staminaPotions || 0) + m.staminaPotions;
    }
    this.save();
    const parts = [];
    if (m.silver > 0) parts.push(`+${m.silver.toLocaleString('vi-VN')} lượng`);
    if (m.staminaPotions > 0) parts.push(`+${m.staminaPotions} Bình Thể Lực`);
    return { ok: true, msg: parts.length ? `Đã nhận ${parts.join(' & ')} từ Hộp Thư!` : 'Đã đọc thư!' };
  }

  useStaminaPotions(count = 1) {
    const qty = Math.max(1, Math.floor(Number(count) || 1));
    const have = this.data?.staminaPotions || 0;
    if (have < qty) return { ok: false, msg: `Không đủ Bình Thể Lực (hiện có ${have})!` };
    this.syncStamina();
    if (this.data.stamina >= STAMINA_MAX) {
      return { ok: false, msg: `Thể lực đã đầy (${STAMINA_MAX}/${STAMINA_MAX})!` };
    }
    this.data.staminaPotions -= qty;
    const before = this.data.stamina;
    this.data.stamina = Math.min(STAMINA_MAX, this.data.stamina + qty * 20);
    const gained = this.data.stamina - before;
    this.save();
    return { ok: true, msg: `Đã dùng ${qty} Bình Thể Lực (+${gained} Thể Lực)!`, gained };
  }

  sellEquipFromBag(uid) {
    const idx = this.data.bag.findIndex(x => x.uid === uid);
    if (idx < 0) return { ok: false, msg: 'Không tìm thấy trang bị!' };
    const item = this.data.bag[idx];
    if (item.equippedTo) {
      const t = TALISMAN_MAP[item.equippedTo];
      return { ok: false, msg: `Đang trang bị cho ${t?.shortName || 'Kỹ năng'} — hãy tháo ra trước khi bán!` };
    }
    this.data.bag.splice(idx, 1);
    const gain = Math.max(50, Math.round((item.price || 150) * 0.7));
    this.data.silver += gain;
    this.save();
    return { ok: true, msg: `Đã bán ${item.name} nhận +${gain.toLocaleString('vi-VN')} lượng!` };
  }

  _vnqtSign(b64) {
    const salt = 'DICE_JX1_VNQT_2027_SECRET_KEY';
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    const str = salt + '|' + b64;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
    }
    return h1.toString(36) + '-' + h2.toString(36);
  }

  exportSaveVNQT() {
    this.save();
    const json = JSON.stringify({ format: 'vnqt_v2', exportedAt: Date.now(), profile: this.data });
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin);
    return `VNQT2:${b64}:${this._vnqtSign(b64)}`;
  }

  importSaveVNQT(rawText) {
    try {
      const txt = String(rawText || '').trim();
      if (!txt.startsWith('VNQT2:')) {
        return { ok: false, msg: 'File .vnqt cũ hoặc không đúng định dạng mã hóa VNQT2!' };
      }
      const parts = txt.split(':');
      if (parts.length !== 3) return { ok: false, msg: 'File .vnqt bị hỏng!' };
      const [, b64, sig] = parts;
      if (this._vnqtSign(b64) !== sig) {
        return { ok: false, msg: 'File .vnqt đã bị chỉnh sửa hoặc không hợp lệ!' };
      }
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      const profile = parsed?.profile || parsed;
      if (!profile || !profile.created || !profile.deck) {
        return { ok: false, msg: 'File .vnqt không hợp lệ!' };
      }
      // Giữ nguyên Cửa Hàng hiện tại trên máy nếu chưa hết 20 phút, tránh spam save/import để đổi đồ bán
      const prevShop = this.data?.shopPersonal;
      this.data = profile;
      if (prevShop && Array.isArray(prevShop.items) && prevShop.resetAt > Date.now()) {
        this.data.shopPersonal = prevShop;
      }
      this._ensureDefaults();
      this.save();
      return { ok: true, msg: `Đã nhập dữ liệu nhân vật ${this.data.name}!` };
    } catch {
      return { ok: false, msg: 'Không thể đọc file .vnqt!' };
    }
  }
}
