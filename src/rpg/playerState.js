import { TALISMANS, TALISMAN_MAP } from '../data/talismans.js';

const SAVE_KEY = 'jx1_dice_rpg_save_v2';

export const STAGES = [
  { id: 1, name: 'Thanh Thành Sơn', desc: 'Rừng trúc ngoại ô — Quái nhẹ', waves: 3, hpMult: 1.0, rewardSilver: 180, rewardGold: 5, dropClass2Chance: 0.35, dropClass3Chance: 0.03, rarityMax: 2, x: 18, y: 68 },
  { id: 2, name: 'Tương Dương Thành', desc: 'Cổng thành binh biến — Boss Tinh Anh', waves: 4, hpMult: 1.6, rewardSilver: 320, rewardGold: 10, dropClass2Chance: 0.55, dropClass3Chance: 0.08, rarityMax: 2, x: 35, y: 45 },
  { id: 3, name: 'Biện Kinh Phủ', desc: 'Trung nguyên chiến địa — Áp lực lớn', waves: 5, hpMult: 2.5, rewardSilver: 520, rewardGold: 18, dropClass2Chance: 0.75, dropClass3Chance: 0.16, rarityMax: 3, x: 52, y: 30 },
  { id: 4, name: 'Hoa Sơn Đỉnh', desc: 'Tuyệt đỉnh luận kiếm — Boss Hoàng Kim', waves: 6, hpMult: 4.0, rewardSilver: 850, rewardGold: 30, dropClass2Chance: 0.90, dropClass3Chance: 0.30, rarityMax: 3, x: 68, y: 52 },
  { id: 5, name: 'Lâm An Thành', desc: 'Hoàng thành thất thủ — Rớt Hoàng Kim', waves: 8, hpMult: 6.5, rewardSilver: 1400, rewardGold: 50, dropClass2Chance: 1.0, dropClass3Chance: 0.50, rarityMax: 4, x: 82, y: 36 },
  { id: 6, name: 'Võ Lâm Minh Chủ', desc: 'Đại chiến cuối — Toàn Boss Hoàng Kim', waves: 10, hpMult: 10.0, rewardSilver: 2400, rewardGold: 90, dropClass2Chance: 1.0, dropClass3Chance: 0.75, rarityMax: 4, x: 85, y: 72 }
];

// Chỉ sử dụng đúng 3 loại trang bị gắn trực tiếp vào từng Kỹ năng (cả Công lẫn Buff)
export const EQUIP_SLOTS = [
  { key: 'weapon', label: 'Vũ Khí / Bao Tay' },
  { key: 'ring', label: 'Nhẫn' },
  { key: 'pendant', label: 'Ngọc Bội' }
];

export const RARITIES = [
  { id: 1, name: 'Thường', color: '#9ca3af', mult: 1.0 },
  { id: 2, name: 'Tinh Xảo', color: '#4ade80', mult: 1.6 },
  { id: 3, name: 'Hiếm', color: '#60a5fa', mult: 2.4 },
  { id: 4, name: 'Hoàng Kim', color: '#fbbf24', mult: 3.6 }
];

const EQUIP_PREFIXES = {
  weapon: ['Huyền Thiết Kiếm', 'Thanh Sương Bao Tay', 'Hỏa Long Triền Thủ', 'Định Quốc Thần Binh'],
  ring: ['Huyết Sát Giới', 'An Bang Chỉ', 'Định Quốc Giới', 'Vô Cực Thần Giới'],
  pendant: ['Ngọc Bội Thanh Tâm', 'An Bang Ngọc Bội', 'Càn Khôn Bội', 'Hoàng Kim Lệnh Bội']
};

export function createEquipment(slotKey, rarityId = 1) {
  const r = RARITIES.find(x => x.id === rarityId) || RARITIES[0];
  const names = EQUIP_PREFIXES[slotKey] || ['Trang Bị'];
  const name = names[Math.min(names.length - 1, rarityId - 1)];
  const m = r.mult;
  const stats = {
    dmgPct: slotKey === 'weapon' ? +(0.09 * m).toFixed(2) : (slotKey === 'ring' ? +(0.05 * m).toFixed(2) : +(0.02 * m).toFixed(2)),
    spdPct: slotKey === 'pendant' ? +(0.08 * m).toFixed(2) : +(0.02 * m).toFixed(2),
    critPct: slotKey === 'ring' ? +(0.05 * m).toFixed(2) : 0,
    armorPenPct: slotKey === 'weapon' ? +(0.06 * m).toFixed(2) : 0,
    buffPowerPct: slotKey === 'pendant' ? +(0.06 * m).toFixed(2) : +(0.04 * m).toFixed(2)
  };
  return {
    uid: `eq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    slotKey,
    rarity: rarityId,
    name,
    stats,
    price: Math.round(120 * m * m)
  };
}

export const GHOST_RIVALS = [
  { id: 'ghost_1', name: 'Độc Cô Cầu Bại', power: 1800, rank: 'Cao Thủ #3', rewardGold: 25, rewardRep: 30, stageHpMult: 1.5 },
  { id: 'ghost_2', name: 'Đông Phương Bất Bại', power: 4200, rank: 'Cao Thủ #2', rewardGold: 55, rewardRep: 65, stageHpMult: 3.0 },
  { id: 'ghost_3', name: 'Võ Lâm Minh Chủ', power: 9500, rank: 'Top 1 Thiên Hạ', rewardGold: 120, rewardRep: 150, stageHpMult: 6.0 }
];

function getDefaultDeckForElement(el) {
  const casts = TALISMANS.filter(t => t.role === 'cast' && t.classNum === 1);
  const preferred = casts.find(t => t.element === el) || casts[0];
  const second = casts.find(t => t.id !== preferred.id) || casts[1] || casts[0];
  return [
    preferred.id,
    second.id,
    'buff_thanh_am',
    'buff_tuy_diep',
    'debuff_sau_vo_hinh'
  ];
}

export function createNewProfile(heroName, element = 'kim') {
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
    skillEquipments[t.id] = { weapon: null, ring: null, pendant: null };
  }

  const deck = getDefaultDeckForElement(element);
  skillEquipments[deck[0]].weapon = createEquipment('weapon', 1);

  return {
    created: true,
    name: heroName.trim() || 'Vô Danh Hiệp Khách',
    element,
    silver: 600,
    gold: 20,
    reputation: 0,
    highestStage: 1,
    deck,
    unlockedSkills: unlocked,
    skillLevels: levels,
    skillShards: shards,
    skillEquipments,
    bag: [createEquipment('ring', 2), createEquipment('pendant', 1)],
    marketListings: [
      { uid: 'mkt_1', seller: 'Thương Nhân Biện Kinh', type: 'equip', item: createEquipment('weapon', 3), priceSilver: 950 },
      { uid: 'mkt_2', seller: 'Ẩn Sĩ Hoa Sơn', type: 'equip', item: createEquipment('pendant', 2), priceSilver: 420 },
      { uid: 'mkt_3', seller: 'Đường Môn Khách', type: 'book', talismanId: 'moc_skill_360do_ca_n_kho_n_nha_t_tri_ch_class02', priceSilver: 650 },
      { uid: 'mkt_4', seller: 'Thiên Nhẫn Sứ', type: 'book', talismanId: 'hoa_skill_360do_phi_long_ta_i_thie_n_class_02', priceSilver: 780 },
      { uid: 'mkt_5', seller: 'Đại Lý Quốc Sư', type: 'book', talismanId: 'thuy_luc_mach', priceSilver: 1450 }
    ]
  };
}

export class RPGStateManager {
  constructor() {
    this.data = this.load();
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

  save() {
    if (this.data) {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    }
  }

  initHero(name, element) {
    this.data = createNewProfile(name, element);
    this.save();
    return this.data;
  }

  getSkillEquipTotals(talismanId) {
    const out = { dmgPct: 0, spdPct: 0, critPct: 0, armorPenPct: 0, buffPowerPct: 0 };
    const eq = this.data?.skillEquipments?.[talismanId];
    if (!eq) return out;
    for (const item of Object.values(eq)) {
      if (!item?.stats) continue;
      out.dmgPct += item.stats.dmgPct || 0;
      out.spdPct += item.stats.spdPct || 0;
      out.critPct += item.stats.critPct || 0;
      out.armorPenPct += item.stats.armorPenPct || 0;
      out.buffPowerPct += item.stats.buffPowerPct || 0;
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
      return { ok: false, msg: 'Kỹ năng này chưa được học!' };
    }
    const idx = this.data.bag.findIndex(x => x.uid === uid);
    if (idx < 0) return { ok: false, msg: 'Không tìm thấy trang bị!' };
    const item = this.data.bag[idx];
    if (!this.data.skillEquipments[talismanId]) {
      this.data.skillEquipments[talismanId] = { weapon: null, ring: null, pendant: null };
    }
    const prev = this.data.skillEquipments[talismanId][item.slotKey];
    this.data.skillEquipments[talismanId][item.slotKey] = item;
    this.data.bag.splice(idx, 1);
    if (prev) this.data.bag.push(prev);
    this.save();
    const t = TALISMAN_MAP[talismanId];
    return { ok: true, msg: `Đã gắn ${item.name} vào ${t?.name || 'Kỹ năng'}!` };
  }

  unequipFromSkill(talismanId, slotKey) {
    const eq = this.data?.skillEquipments?.[talismanId];
    if (!eq || !eq[slotKey]) return false;
    this.data.bag.push(eq[slotKey]);
    eq[slotKey] = null;
    this.save();
    return true;
  }

  upgradeSkill(talismanId) {
    if (!this.data.unlockedSkills[talismanId]) {
      if ((this.data.skillShards[talismanId] || 0) >= 1) {
        this.data.unlockedSkills[talismanId] = true;
        this.data.skillLevels[talismanId] = 1;
        this.data.skillShards[talismanId] -= 1;
        this.save();
        return { ok: true, msg: 'Đã lĩnh ngộ Bí Kíp mới!' };
      }
      return { ok: false, msg: 'Chưa có Bí Kíp này!' };
    }
    const cur = this.data.skillLevels[talismanId] || 1;
    if (cur >= 20) return { ok: false, msg: 'Đã đạt cảnh giới tối đa Lv.20!' };
    const cost = 100 + cur * 65;
    if (this.data.silver < cost) return { ok: false, msg: `Cần ${cost} Bạc để luyện cấp!` };
    this.data.silver -= cost;
    this.data.skillLevels[talismanId] = cur + 1;
    this.save();
    return { ok: true, msg: `Thăng cấp Lv.${cur + 1}!` };
  }

  toggleDeckSkill(talismanId) {
    if (!this.data.unlockedSkills[talismanId]) return { ok: false, msg: 'Chưa học Bí Kíp này!' };
    const t = TALISMAN_MAP[talismanId];
    if (!t) return { ok: false, msg: 'Không tìm thấy kỹ năng!' };
    const idx = this.data.deck.indexOf(talismanId);
    if (idx >= 0) {
      if (this.data.deck.length <= 1) return { ok: false, msg: 'Cần ít nhất 1 Kỹ năng!' };
      this.data.deck.splice(idx, 1);
      this.save();
      return { ok: true, msg: 'Đã gỡ khỏi đội hình' };
    }
    const isCast = t.role === 'cast';
    const castCount = this.data.deck.filter(id => TALISMAN_MAP[id]?.role === 'cast').length;
    const buffCount = this.data.deck.filter(id => TALISMAN_MAP[id]?.role !== 'cast').length;
    if (isCast && castCount >= 2) return { ok: false, msg: 'Tối đa 2 Kỹ năng Công!' };
    if (!isCast && buffCount >= 3) return { ok: false, msg: 'Tối đa 3 Kỹ năng Buff!' };
    if (this.data.deck.length >= 5) return { ok: false, msg: 'Đội hình tối đa 5 Kỹ năng!' };
    this.data.deck.push(talismanId);
    this.save();
    return { ok: true, msg: 'Đã đưa vào đội hình!' };
  }

  listEquipOnMarket(uid, askPrice) {
    const idx = this.data.bag.findIndex(x => x.uid === uid);
    if (idx < 0) return { ok: false, msg: 'Không thấy trang bị!' };
    const price = Math.max(50, Math.round(askPrice || 200));
    const item = this.data.bag.splice(idx, 1)[0];
    this.data.marketListings.unshift({
      uid: `mkt_${Date.now()}`,
      seller: this.data.name,
      isMine: true,
      type: 'equip',
      item,
      priceSilver: price
    });
    this.save();
    return { ok: true, msg: `Đã treo ${item.name} giá ${price} Bạc (thuế sàn 5%)!` };
  }

  buyMarketItem(uid) {
    const idx = this.data.marketListings.findIndex(x => x.uid === uid);
    if (idx < 0) return { ok: false, msg: 'Món hàng đã bán!' };
    const listing = this.data.marketListings[idx];
    if (listing.isMine) {
      this.data.marketListings.splice(idx, 1);
      if (listing.type === 'equip') this.data.bag.push(listing.item);
      this.save();
      return { ok: true, msg: 'Đã thu hồi trang bị về Túi!' };
    }
    if (this.data.silver < listing.priceSilver) return { ok: false, msg: `Cần ${listing.priceSilver} Bạc!` };
    this.data.silver -= listing.priceSilver;
    this.data.marketListings.splice(idx, 1);
    if (listing.type === 'equip') {
      this.data.bag.push(listing.item);
    } else if (listing.type === 'book') {
      this.data.unlockedSkills[listing.talismanId] = true;
      this.data.skillShards[listing.talismanId] = (this.data.skillShards[listing.talismanId] || 0) + 1;
    }
    this.save();
    return { ok: true, msg: 'Giao dịch thành công!' };
  }

  buyShopPack(packType) {
    if (packType === 'equip_chest') {
      if (this.data.silver < 300) return { ok: false, msg: 'Cần 300 Bạc!' };
      this.data.silver -= 300;
      const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
      const rRoll = Math.random();
      const rarity = rRoll < 0.08 ? 4 : (rRoll < 0.32 ? 3 : 2);
      const item = createEquipment(slot, rarity);
      this.data.bag.push(item);
      this.save();
      return { ok: true, msg: `Mở được ${item.name}!` };
    }
    if (packType === 'book_chest') {
      if (this.data.gold < 15) return { ok: false, msg: 'Cần 15 Vàng!' };
      this.data.gold -= 15;
      const pool = TALISMANS.filter(t => t.classNum >= 2);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      this.data.unlockedSkills[pick.id] = true;
      this.data.skillShards[pick.id] = (this.data.skillShards[pick.id] || 0) + 1;
      this.save();
      return { ok: true, msg: `Nhận Bí Kíp: ${pick.name}!` };
    }
    return { ok: false, msg: 'Không hợp lệ' };
  }

  grantStageRewards(stageId) {
    const st = STAGES.find(s => s.id === stageId) || STAGES[0];
    this.data.silver += st.rewardSilver;
    this.data.gold += st.rewardGold;
    if (stageId >= this.data.highestStage && stageId < STAGES.length) {
      this.data.highestStage = stageId + 1;
    }

    const slot = EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].key;
    const rarity = Math.max(1, Math.min(st.rarityMax, Math.random() < 0.35 ? st.rarityMax : st.rarityMax - 1));
    const equipItem = createEquipment(slot, rarity);
    this.data.bag.push(equipItem);

    let bookDrop = null;
    const roll = Math.random();
    let bookPool = [];
    if (roll < st.dropClass3Chance) {
      bookPool = TALISMANS.filter(t => t.classNum === 3);
    } else if (roll < st.dropClass2Chance) {
      bookPool = TALISMANS.filter(t => t.classNum === 2);
    }
    if (bookPool.length > 0) {
      const book = bookPool[Math.floor(Math.random() * bookPool.length)];
      const wasUnlocked = !!this.data.unlockedSkills[book.id];
      const shardGain = wasUnlocked ? (1 + Math.floor(Math.random() * 2)) : 0;
      this.data.unlockedSkills[book.id] = true;
      this.data.skillShards[book.id] = (this.data.skillShards[book.id] || 0) + shardGain;
      bookDrop = { talismanId: book.id, name: book.name, classNum: book.classNum, isNew: !wasUnlocked, shards: shardGain };
    }

    this.save();
    return {
      silver: st.rewardSilver,
      gold: st.rewardGold,
      equipItem,
      bookDrop
    };
  }
}
