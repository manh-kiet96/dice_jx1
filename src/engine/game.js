import { TALISMANS, DECK_TALISMANS, TALISMAN_MAP } from '../data/talismans.js';
import { drawSpriteFrame, loadTalismanEntry } from './assetLoader.js';

export const CANVAS_W = 560;
export const CANVAS_H = 700;

// Đường đi của quái bao quanh bàn cờ 3x5 (giống Random Dice)
export const WAYPOINTS = [
  { x: 56, y: 520 },
  { x: 56, y: 130 },
  { x: 504, y: 130 },
  { x: 504, y: 520 }
];

// Bố cục bàn cờ 3 hàng x 5 cột ở trung tâm
const BOARD_COLS = 5;
const BOARD_ROWS = 3;
const SLOT_SIZE = 58;
const SLOT_GAP = 10;
const BOARD_W = BOARD_COLS * SLOT_SIZE + (BOARD_COLS - 1) * SLOT_GAP; // 330
const BOARD_H = BOARD_ROWS * SLOT_SIZE + (BOARD_ROWS - 1) * SLOT_GAP; // 194
const BOARD_X = (CANVAS_W - BOARD_W) / 2; // 115
const BOARD_Y = 235;
const TRAINING_CAST_SLOT = 12;
const TRAINING_BUFF_SLOTS = [7, 11, 13];
const TRAINING_ACTIVE_SLOTS = new Set([7, 11, 12, 13]);
const BOSS_CAST_SLOTS = [6, 8];
const BOSS_BUFF_SLOTS = [11, 12, 13];
const BOSS_ACTIVE_SLOTS = new Set([6, 8, 11, 12, 13]);

const UPGRADE_COSTS = [100, 200, 400, 700, 0]; // LV 1 -> MAX (5)
const ELEMENTS = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
const ELEMENT_COUNTER = {
  kim: 'moc',
  moc: 'tho',
  tho: 'thuy',
  thuy: 'hoa',
  hoa: 'kim'
};

function normalizeAngle(a) {
  if (!Number.isFinite(a)) return 0;
  const twoPi = Math.PI * 2;
  return ((((a + Math.PI) % twoPi) + twoPi) % twoPi) - Math.PI;
}

function getDirectionFrame(angle, total = 16) {
  let normalized = angle - Math.PI / 2;
  normalized = ((normalized % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  return Math.round((normalized / (Math.PI * 2)) * total) % total;
}

export class JX1DiceGame {
  constructor(canvas, assets, onUIUpdate) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.assets = assets;
    this.onUIUpdate = onUIUpdate;

    this.pathLengths = [];
    this.totalPathLength = 0;
    this._computePathMetrics();

    this.slots = [];
    this.reset();
    this._bindInput();
  }

  _computePathMetrics() {
    this.pathLengths = [];
    let total = 0;
    for (let i = 0; i < WAYPOINTS.length - 1; i++) {
      const a = WAYPOINTS[i];
      const b = WAYPOINTS[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      this.pathLengths.push(len);
      total += len;
    }
    this.totalPathLength = total;
  }

  getPointAtDistance(dist) {
    let d = Math.max(0, Math.min(this.totalPathLength, dist));
    for (let i = 0; i < this.pathLengths.length; i++) {
      const segLen = this.pathLengths[i];
      if (d <= segLen || i === this.pathLengths.length - 1) {
        const t = segLen > 0 ? d / segLen : 0;
        const a = WAYPOINTS[i];
        const b = WAYPOINTS[i + 1];
        return {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          angle: Math.atan2(b.y - a.y, b.x - a.x)
        };
      }
      d -= segLen;
    }
    return { ...WAYPOINTS[WAYPOINTS.length - 1], angle: Math.PI / 2 };
  }

  reset() {
    this.trainingMode = true;
    this.trainingCastMode = 'auto';
    this._manualCastQueue = 0;
    this.stageConfig = null;
    this.stageCompleted = false;
    this.bossChallengeTier = 0;
    this.bossState = 'idle'; // 'idle' | 'setup' | 'fighting' | 'done'
    this.bossTimer = 30;
    this.onBossTimeout = null;
    this.activeDeck = DECK_TALISMANS.map(t => t.id);
    this.onStageComplete = null;
    this.onGameOver = null;
    this.onElementCast = null;
    this.sp = 99999;
    this.summonCost = 10;
    this.lives = 3;
    this.wave = 1;
    this.waveTimer = 18;
    this.spawnTimer = 0.6;
    this.enemiesSpawnedInWave = 0;
    this.paused = false;
    this.speedMult = 1;
    this.gameOver = false;
    this.shardWaveOffset = 0;
    this.totalKills = 0;
    this.damageBySkill = {};
    this._uiDirty = false;
    this._uiSyncTimer = 0;
    this.selectedSlotIndex = null;

    this.deckLevels = {};
    this.skillMasteryLevels = {}; // Cấp Bí Kíp ngoài trận: Lv.1 -> Lv.20
    for (const t of TALISMANS) {
      this.deckLevels[t.id] = 1;
      this.skillMasteryLevels[t.id] = 1;
    }

    this.equipStats = {
      dmgPct: 0,
      spdPct: 0,
      critPct: 0,
      armorPenPct: 0,
      buffPowerPct: 0
    };
    this.skillEquipMap = {};

    this.slots = [];
    for (let r = 0; r < BOARD_ROWS; r++) {
      for (let c = 0; c < BOARD_COLS; c++) {
        this.slots.push({
          index: r * BOARD_COLS + c,
          row: r,
          col: c,
          x: BOARD_X + c * (SLOT_SIZE + SLOT_GAP) + SLOT_SIZE / 2,
          y: BOARD_Y + r * (SLOT_SIZE + SLOT_GAP) + SLOT_SIZE / 2,
          talismanId: null,
          pip: 0,
          cooldownTimer: 0,
          preCastTimer: 0,
          pulse: 0,
          castCount: 0,
          orbitCount: 0,
          buffDmgBonus: 0,
          buffSpeedBonus: 0,
          buffCritBonus: 0,
          buffTeamSheet: null
        });
      }
    }

    this.enemies = [];
    this.projectiles = [];
    this.traps = [];
    this.teleportPortals = [];
    this.vfx = [];
    this.delayedActions = [];
    this.latchedEffects = []; // Hiệu ứng main_cast của Mộc bám vào quái 3s
    this.shards = [];
    this.floatingTexts = [];
    this.mergeRings = [];

    this.dragState = null;

    // Bàn cờ bắt đầu trống để người dùng tự đặt từng Phù test riêng lẻ
    this._emitUI();
  }

  _emitUI() {
    if (!this.onUIUpdate) return;
    const selSlot = this.selectedSlotIndex != null ? this.slots[this.selectedSlotIndex] : null;
    this.onUIUpdate({
      trainingMode: this.trainingMode,
      bossChallengeTier: this.bossChallengeTier || 0,
      bossState: this.bossState || 'idle',
      bossTimer: Math.max(0, Math.ceil(this.bossTimer || 0)),
      sp: Math.floor(this.sp),
      summonCost: this.summonCost,
      lives: this.lives,
      wave: this.wave,
      waveTimer: Math.ceil(this.waveTimer),
      deckLevels: { ...this.deckLevels },
      skillMasteryLevels: { ...this.skillMasteryLevels },
      equipStats: { ...this.equipStats },
      selectedSlot: selSlot && selSlot.talismanId ? { ...selSlot } : null,
      upgradeCosts: UPGRADE_COSTS,
      paused: this.paused,
      speedMult: this.speedMult,
      gameOver: this.gameOver,
      totalKills: this.totalKills,
      damageBySkill: { ...this.damageBySkill },
      emptySlots: this.slots.filter(s => !s.talismanId).length
    });
  }

  async summonDice(forcedId = null) {
    if (this.gameOver) return false;
    const empty = this.slots.filter(s => !s.talismanId);
    if (empty.length === 0) {
      this._addToast(CANVAS_W / 2, BOARD_Y - 18, 'Bàn cờ đã đầy!', '#ff8080');
      return false;
    }
    if (!forcedId && !this.trainingMode && this.sp < this.summonCost) {
      this._addToast(CANVAS_W / 2, BOARD_Y - 18, 'Không đủ Linh Khí (SP)!', '#ffcf6e');
      return false;
    }

    const deckIds = this.activeDeck && this.activeDeck.length > 0 ? this.activeDeck : DECK_TALISMANS.map(t => t.id);
    const hasAttackOnBoard = this.slots.some(s => s.talismanId && TALISMAN_MAP[s.talismanId]?.role === 'cast');
    const castIds = deckIds.filter(id => TALISMAN_MAP[id]?.role === 'cast');
    const poolIds = (!forcedId && !this.trainingMode && !hasAttackOnBoard && castIds.length > 0) ? castIds : deckIds;
    const chosen = forcedId
      ? TALISMAN_MAP[forcedId]
      : TALISMAN_MAP[poolIds[Math.floor(Math.random() * poolIds.length)]];
    if (!chosen) return false;

    await loadTalismanEntry(this.assets, chosen);

    if (!forcedId && !this.trainingMode) {
      this.sp -= this.summonCost;
      this.summonCost += 10;
    }

    const slot = empty[Math.floor(Math.random() * empty.length)];
    slot.talismanId = chosen.id;
    slot.pip = 1;
    slot.cooldownTimer = 0.2;
    slot.pulse = 1;
    slot.castCount = 0;
    slot.orbitCount = 0;
    this.selectedSlotIndex = slot.index;

    this.mergeRings.push({ x: slot.x, y: slot.y, r: 10, maxR: 46, color: chosen.color, life: 0.35, maxLife: 0.35 });
    this._emitUI();
    return true;
  }

  async setMode({
    trainingMode = true,
    stageConfig = null,
    activeDeck = null,
    skillLevels = null,
    equipStats = null,
    skillEquipMap = null,
    bossChallengeTier = 0,
    onStageComplete = null,
    onGameOver = null,
    onBossTimeout = null,
    onElementCast = null
  } = {}) {
    this.reset();
    this.trainingMode = trainingMode;
    this.stageConfig = stageConfig;
    this.bossChallengeTier = bossChallengeTier || 0;
    this._bossChallengeSpawned = false;
    this.stageCompleted = false;
    this.onStageComplete = onStageComplete;
    this.onGameOver = onGameOver;
    this.onBossTimeout = onBossTimeout;
    this.onElementCast = onElementCast;
    if (activeDeck && activeDeck.length > 0) {
      this.activeDeck = [...activeDeck];
      await Promise.all(this.activeDeck.map(id => loadTalismanEntry(this.assets, TALISMAN_MAP[id])));
    }
    if (skillLevels) {
      Object.assign(this.skillMasteryLevels, skillLevels);
    }
    if (equipStats) {
      this.equipStats = { ...equipStats };
    }
    if (skillEquipMap) {
      this.skillEquipMap = { ...skillEquipMap };
    }
    if (!trainingMode) {
      this.sp = 200;
      this.summonCost = 50;
      this.lives = 3;
      this.wave = 1;
      this.waveTimer = 16;
      this.spawnTimer = 0.8;
      if (this.bossChallengeTier > 0) {
        // Phòng Đánh Boss: 5 ô Kim Tự Tháp (2 Công phía trước, 3 Buff phía sau), không SP/roll
        this.sp = 0;
        this.bossState = 'setup';
        this.bossTimer = 30;
        this.slots[6].x = 246; this.slots[6].y = 395;
        this.slots[8].x = 314; this.slots[8].y = 395;
        this.slots[11].x = 212; this.slots[11].y = 463;
        this.slots[12].x = 280; this.slots[12].y = 463;
        this.slots[13].x = 348; this.slots[13].y = 463;
        const deckIds = this.activeDeck || [];
        const castSlots = [6, 8];
        const buffSlots = [11, 12, 13];
        castSlots.forEach((sIdx, i) => {
          const id = deckIds[i];
          if (id && TALISMAN_MAP[id]) {
            this.slots[sIdx].talismanId = id;
            this.slots[sIdx].pip = 1;
            this.slots[sIdx].cooldownTimer = 0.05;
          }
        });
        buffSlots.forEach((sIdx, i) => {
          const id = deckIds[2 + i];
          if (id && TALISMAN_MAP[id]) {
            this.slots[sIdx].talismanId = id;
            this.slots[sIdx].pip = 1;
            this.slots[sIdx].cooldownTimer = 0.02;
          }
        });
        this._addToast(CANVAS_W / 2, 110, `Sắp xếp 2 ô Công & bấm Triệu Hồi Boss!`, '#fbbf24');
      }
    }
    this._emitUI();
  }

  summonChallengeBoss() {
    if (this.bossChallengeTier <= 0 || this.bossState !== 'setup') return;
    this.bossState = 'fighting';
    this.bossTimer = 30;
    this._bossChallengeSpawned = true;
    const stageMult = this.stageConfig?.hpMult || 1.0;
    const bossHp = 120000 * stageMult;
    const element = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    const bossArmor = Math.min(0.55, 0.15 + (this.bossChallengeTier - 1) * 0.12);
    this.enemies = [{
      id: 'challenge_boss_' + Date.now(),
      x: CANVAS_W / 2,
      y: 56,
      targetY: 220,
      isStaticBoss: true,
      dist: 0,
      hp: bossHp,
      maxHp: bossHp,
      armor: bossArmor,
      element,
      speed: 0,
      radius: 28,
      isBoss: true,
      bossTier: this.bossChallengeTier,
      spReward: 0,
      slowTimer: 0,
      slowPct: 0,
      poisonTimer: 0,
      poisonPool: 0,
      poisonDps: 0,
      poisonTick: 0,
      poisonStacks: 0,
      poisonAmp: 0,
      statusDurBonus: 0,
      dmgTakenAmp: 0,
      debuffTimer: 0,
      armorBreakPct: 0,
      debuffSheet: null,
      debuffElapsed: 0,
      debuffs: [],
      hitFlash: 0
    }];
    this._addToast(CANVAS_W / 2, 145, `BOSS XUẤT HIỆN — 30 GIÂY!`, '#ff5c7a');
    this._emitUI();
  }

  setSkillMastery(id, lv) {
    this.skillMasteryLevels[id] = Math.max(1, Math.min(20, lv));
    this._emitUI();
  }

  setSlotPip(slotIndex, pip) {
    const s = this.slots[slotIndex];
    if (s && s.talismanId) {
      s.pip = Math.max(1, Math.min(7, pip));
      s.pulse = 1;
      this._emitUI();
    }
  }

  clearSlot(slotIndex) {
    const s = this.slots[slotIndex];
    if (s) {
      s.talismanId = null;
      s.pip = 0;
      s.orbitCount = 0;
      s.castCount = 0;
      if (this.selectedSlotIndex === slotIndex) this.selectedSlotIndex = null;
      this._emitUI();
    }
  }

  clearBoard() {
    for (const s of this.slots) {
      s.talismanId = null;
      s.pip = 0;
      s.orbitCount = 0;
      s.castCount = 0;
    }
    this.selectedSlotIndex = null;
    this.projectiles = [];
    this.traps = [];
    this.latchedEffects = [];
    this._emitUI();
  }

  clearEnemies() {
    this.enemies = [];
    this.traps = [];
    this.vfx = [];
    this.latchedEffects = [];
    this._emitUI();
  }

  spawnEnemyNow() {
    this._spawnEnemy(false);
  }

  upgradeTalisman(id) {
    if (this.gameOver) return;
    const lv = this.deckLevels[id] || 1;
    if (lv >= 5) return;
    const cost = UPGRADE_COSTS[lv - 1];
    if (this.sp < cost) {
      this._addToast(CANVAS_W / 2, BOARD_Y - 18, `Cần ${cost} SP để thăng cấp!`, '#ffcf6e');
      return;
    }
    this.sp -= cost;
    this.deckLevels[id] = lv + 1;
    const t = TALISMAN_MAP[id];
    for (const s of this.slots) {
      if (s.talismanId === id) {
        s.pulse = 1;
        this.mergeRings.push({ x: s.x, y: s.y, r: 12, maxR: 42, color: t.color, life: 0.35, maxLife: 0.35 });
      }
    }
    this._addToast(CANVAS_W / 2, BOARD_Y - 20, `${t.shortName} -> LV.${lv + 1}!`, t.color);
    this._emitUI();
  }

  upgradeDeckDice(id) {
    return this.upgradeTalisman(id);
  }

  invalidateMapCache() {
    this._staticMapCanvas = null;
    this._staticMapKey = null;
  }

  spawnBossNow() {
    if (this.gameOver) return;
    this._spawnEnemy(true);
    this._addToast(WAYPOINTS[0].x + 55, WAYPOINTS[0].y - 30, 'BOSS XUẤT HIỆN!', '#ff5c7a');
  }

  spawnTrainingDummy() {
    this.enemies = [{
      id: 'training_dummy',
      x: CANVAS_W / 2,
      y: 360,
      dist: 0,
      hp: 999999999,
      maxHp: 999999999,
      armor: 0.15,
      element: 'kim',
      speed: 0,
      radius: 30,
      isBoss: true,
      isDummy: true,
      bossTier: 1,
      spReward: 0,
      slowTimer: 0,
      slowPct: 0,
      poisonTimer: 0,
      poisonPool: 0,
      poisonDps: 0,
      poisonTick: 0,
      poisonStacks: 0,
      poisonAmp: 0,
      statusDurBonus: 0,
      dmgTakenAmp: 0,
      debuffTimer: 0,
      armorBreakPct: 0,
      debuffSheet: null,
      debuffElapsed: 0,
      debuffs: [],
      hitFlash: 0,
      dummyAnimElapsed: 0
    }];
  }

  async setTrainingFormation({ castId, buffIds = [], skillLevels = null, skillEquipMap = null, castMode = 'auto' } = {}) {
    this.trainingMode = true;
    this.trainingCastMode = castMode;
    this._manualCastQueue = 0;
    if (skillLevels) Object.assign(this.skillMasteryLevels, skillLevels);
    if (skillEquipMap) this.skillEquipMap = { ...skillEquipMap };
    const toLoad = [castId, ...buffIds].filter(Boolean);
    await Promise.all(toLoad.map(id => loadTalismanEntry(this.assets, TALISMAN_MAP[id])));

    // Đẩy 4 ô _|_ xuống sát đáy (cách cạnh dưới 50px)
    const bottomY = CANVAS_H - 50 - SLOT_SIZE / 2; // 621
    const topY = bottomY - (SLOT_SIZE + SLOT_GAP); // 553
    this.slots[7].x = CANVAS_W / 2; this.slots[7].y = topY;
    this.slots[11].x = CANVAS_W / 2 - (SLOT_SIZE + SLOT_GAP); this.slots[11].y = bottomY;
    this.slots[12].x = CANVAS_W / 2; this.slots[12].y = bottomY;
    this.slots[13].x = CANVAS_W / 2 + (SLOT_SIZE + SLOT_GAP); this.slots[13].y = bottomY;

    for (const s of this.slots) {
      s.talismanId = null;
      s.pip = 0;
      s.cooldownTimer = 0;
      s.buffDmgBonus = 0;
      s.buffSpeedBonus = 0;
      s.buffTeamSheets = [];
      s.orbitCount = 0;
    }

    if (castId && TALISMAN_MAP[castId]) {
      if (!this.skillMasteryLevels[castId]) this.skillMasteryLevels[castId] = 1;
      const castSlot = this.slots[TRAINING_CAST_SLOT];
      castSlot.talismanId = castId;
      castSlot.pip = 1;
      castSlot.cooldownTimer = 0.05;
      this.selectedSlotIndex = TRAINING_CAST_SLOT;
    }
    TRAINING_BUFF_SLOTS.forEach((slotIdx, i) => {
      const bId = buffIds[i];
      if (bId && TALISMAN_MAP[bId]) {
        if (!this.skillMasteryLevels[bId]) this.skillMasteryLevels[bId] = 1;
        const bSlot = this.slots[slotIdx];
        bSlot.talismanId = bId;
        bSlot.pip = 1;
        bSlot.cooldownTimer = 0.02;
      }
    });

    this.projectiles = [];
    this.effects = [];
    this.traps = [];
    this.floatingTexts = [];
    this.damageBySkill = {};
    this.spawnTrainingDummy();
    this._emitUI();
  }

  triggerTrainingSingleCast() {
    if (!this.trainingMode) return;
    this._manualCastQueue = 1;
    for (const idx of TRAINING_ACTIVE_SLOTS) {
      const s = this.slots[idx];
      if (s?.talismanId) s.cooldownTimer = 0;
    }
  }

  _spawnEnemy(isBoss = false) {
    const stageMult = this.stageConfig?.hpMult || 1.0;
    const scale = (1 + (this.wave - 1) * 0.42) * stageMult;
    const baseHp = isBoss ? 75000 * scale : (2600 + this.enemiesSpawnedInWave * 260) * scale;
    const speed = isBoss ? 34 : 54 + Math.min(22, this.wave * 2);
    const element = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    const pos = this.getPointAtDistance(0);
    const bossArmor = this.stageConfig ? Math.min(0.55, 0.15 + (this.stageConfig.id - 1) * 0.08) : 0.35;
    const bossTier = this.bossChallengeTier || (this.wave >= 15 ? 3 : (this.wave >= 10 ? 2 : 1));
    this.enemies.push({
      id: Math.random().toString(36).slice(2),
      x: pos.x,
      y: pos.y,
      dist: 0,
      hp: baseHp,
      maxHp: baseHp,
      armor: isBoss ? bossArmor : 0.10,
      element,
      speed,
      radius: isBoss ? 24 : 14,
      isBoss,
      bossTier,
      spReward: isBoss ? 350 : 25,
      slowTimer: 0,
      slowPct: 0,
      poisonTimer: 0,
      poisonPool: 0,
      poisonDps: 0,
      poisonTick: 0,
      poisonStacks: 0,
      poisonAmp: 0,
      statusDurBonus: 0,
      dmgTakenAmp: 0,
      debuffTimer: 0,
      armorBreakPct: 0,
      debuffSheet: null,
      debuffElapsed: 0,
      debuffs: [],
      hitFlash: 0
    });
  }

  _addToast(x, y, text, color = '#ffffff') {
    this.floatingTexts.push({ x, y, text, color, life: 0.9, maxLife: 0.9, vy: -38, size: 13 });
  }

  _bindInput() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * CANVAS_W,
        y: ((clientY - rect.top) / rect.height) * CANVAS_H
      };
    };

    const findSlot = (x, y) => {
      return this.slots.find(s =>
        Math.abs(x - s.x) <= SLOT_SIZE / 2 && Math.abs(y - s.y) <= SLOT_SIZE / 2
      );
    };

    const onDown = (e) => {
      if (this.gameOver) return;
      const { x, y } = getPos(e);
      const slot = findSlot(x, y);
      if (slot && slot.talismanId) {
        this.selectedSlotIndex = slot.index;
        this._emitUI();
        this.dragState = { fromIndex: slot.index, x, y };
      }
    };

    const onMove = (e) => {
      if (!this.dragState) return;
      if (e.cancelable) e.preventDefault();
      const { x, y } = getPos(e);
      this.dragState.x = x;
      this.dragState.y = y;
    };

    const onUp = (e) => {
      if (!this.dragState) return;
      const fromSlot = this.slots[this.dragState.fromIndex];
      const toSlot = findSlot(this.dragState.x, this.dragState.y);

      if (this.bossChallengeTier > 0) {
        // Trong phòng Boss: chỉ cho hoán đổi vị trí 2 ô Công phía trước khi đang setup
        if (
          this.bossState === 'setup' &&
          toSlot &&
          toSlot.index !== fromSlot.index &&
          BOSS_CAST_SLOTS.includes(fromSlot.index) &&
          BOSS_CAST_SLOTS.includes(toSlot.index)
        ) {
          const tmpId = fromSlot.talismanId;
          fromSlot.talismanId = toSlot.talismanId;
          toSlot.talismanId = tmpId;
          fromSlot.pulse = 0.8;
          toSlot.pulse = 0.8;
          this._addToast(toSlot.x, toSlot.y - 24, 'Đã đổi vị trí Công!', '#38bdf8');
          this._emitUI();
        }
        this.dragState = null;
        return;
      }

      if (
        toSlot &&
        toSlot.index !== fromSlot.index &&
        toSlot.talismanId === fromSlot.talismanId &&
        toSlot.pip === fromSlot.pip &&
        fromSlot.pip < 7
      ) {
        // Hợp nhất (Merge): nâng cấp sao +1 và đổi ngẫu nhiên kỹ năng trong bộ bài hiện tại
        const newPip = fromSlot.pip + 1;
        const deckIds = this.activeDeck && this.activeDeck.length > 0 ? this.activeDeck : DECK_TALISMANS.map(t => t.id);
        const nextId = deckIds[Math.floor(Math.random() * deckIds.length)];
        const nextTalisman = TALISMAN_MAP[nextId] || DECK_TALISMANS[0];
        loadTalismanEntry(this.assets, nextTalisman);

        fromSlot.talismanId = null;
        fromSlot.pip = 0;
        fromSlot.cooldownTimer = 0;

        toSlot.talismanId = nextTalisman.id;
        toSlot.pip = newPip;
        toSlot.cooldownTimer = 0.15;
        toSlot.pulse = 1.2;

        this.mergeRings.push({
          x: toSlot.x,
          y: toSlot.y,
          r: 8,
          maxR: 54,
          color: nextTalisman.color,
          life: 0.45,
          maxLife: 0.45
        });
        this._addToast(toSlot.x, toSlot.y - 24, `Hợp thành ${newPip}★!`, nextTalisman.color);
        this._emitUI();
      }
      this.dragState = null;
    };

    this.canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    this.canvas.addEventListener('touchstart', (e) => { e.preventDefault(); onDown(e); }, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
  }

  update(rawDt) {
    if (this.paused || this.gameOver) return;
    const dt = rawDt * this.speedMult;

    // 1. Wave & Spawn
    if (this.stageConfig && !this.trainingMode) {
      if (this.bossChallengeTier > 0) {
        if (this.bossState === 'fighting' && !this.stageCompleted) {
          if (this._bossChallengeSpawned && this.enemies.length === 0) {
            this.bossState = 'done';
            this.stageCompleted = true;
            this.paused = true;
            if (this.onStageComplete) this.onStageComplete(this.stageConfig);
          } else {
            this.bossTimer -= dt;
            this._uiDirty = true;
            if (this.bossTimer <= 0) {
              this.bossTimer = 0;
              this.bossState = 'done';
              this.stageCompleted = true;
              this.paused = true;
              const boss = this.enemies[0];
              const progress = boss ? Math.max(0, Math.min(1, (boss.maxHp - boss.hp) / boss.maxHp)) : 0;
              if (this.onBossTimeout) this.onBossTimeout(progress);
            }
          }
        }
      } else if (this.wave > this.stageConfig.waves) {
        if (this.enemies.length === 0 && !this.stageCompleted) {
          this.stageCompleted = true;
          this.paused = true;
          if (this.onStageComplete) this.onStageComplete(this.stageConfig);
        }
      } else {
        this.waveTimer -= dt;
        if (this.waveTimer <= 0) {
          this.wave++;
          this.waveTimer = 16;
          this.enemiesSpawnedInWave = 0;
          if (this.wave <= this.stageConfig.waves && this.wave % 5 === 0) {
            this._spawnEnemy(true);
            this._addToast(CANVAS_W / 2, 110, `ẢI ${this.stageConfig.id} — BOSS ĐỢT ${this.wave}!`, '#ff5c7a');
          } else if (this.wave <= this.stageConfig.waves) {
            this._addToast(CANVAS_W / 2, 110, `ĐỢT ${this.wave}/${this.stageConfig.waves}`, '#7ae2ff');
          }
        }
        if (this.wave <= this.stageConfig.waves) {
          this.spawnTimer -= dt;
          if (this.spawnTimer <= 0) {
            if (this.enemies.length < 24) {
              this._spawnEnemy(false);
              this.enemiesSpawnedInWave++;
              this.spawnTimer = Math.max(0.65, 1.45 - this.wave * 0.05);
            } else {
              this.spawnTimer = 0.45;
            }
          }
        }
      }
    } else {
      // Phòng Tập Luyện: chỉ dùng 1 Cột Tập Luyện cố định ở hướng 12 giờ
      if (this.enemies.length === 0 || !this.enemies.some(e => e.isDummy)) {
        this.spawnTrainingDummy();
      }
    }

    // 2. Update Enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.isDummy) {
        e.hp = e.maxHp;
        e.dummyAnimElapsed = (e.dummyAnimElapsed || 0) + dt;
      }
      if (e.hitFlash > 0) e.hitFlash -= dt;

      if (e.slowTimer > 0) {
        e.slowTimer -= dt;
        if (e.slowTimer <= 0) e.slowPct = 0;
      }

      if (e.debuffs && e.debuffs.length > 0) {
        let maxArmorBreak = 0;
        let maxSlow = 0;
        let maxStatusDur = 0;
        let maxDmgAmp = 0;
        let maxPoisonAmp = 0;
        for (let d = e.debuffs.length - 1; d >= 0; d--) {
          const db = e.debuffs[d];
          db.timer -= dt;
          db.elapsed += dt;
          if (db.timer <= 0) {
            e.debuffs.splice(d, 1);
          } else {
            maxArmorBreak = Math.max(maxArmorBreak, db.armorBreak || 0);
            maxSlow = Math.max(maxSlow, db.slowPct || 0);
            maxStatusDur = Math.max(maxStatusDur, db.statusDurBonus || 0);
            maxDmgAmp = Math.max(maxDmgAmp, db.dmgTakenAmp || 0);
            maxPoisonAmp = Math.max(maxPoisonAmp, db.poisonAmp || 0);
          }
        }
        e.armorBreakPct = maxArmorBreak;
        e.statusDurBonus = maxStatusDur;
        e.dmgTakenAmp = maxDmgAmp;
        e.poisonAmp = maxPoisonAmp;
        if (maxSlow > 0) {
          e.slowPct = Math.max(e.slowPct, maxSlow);
          e.slowTimer = Math.max(e.slowTimer, 0.2);
        }
        e.debuffTimer = e.debuffs.length > 0 ? Math.max(...e.debuffs.map(x => x.timer)) : 0;
      } else if (e.debuffTimer > 0) {
        e.debuffTimer -= dt;
        e.debuffElapsed += dt;
        if (e.debuffTimer <= 0) {
          e.armorBreakPct = 0;
          e.debuffSheet = null;
        }
      }

      if (e.poisonTimer > 0 && (e.poisonPool || 0) > 0) {
        e.poisonTimer -= dt;
        e.poisonTick -= dt;
        let tickDrain = 0;
        if (e.poisonTick <= 0) {
          e.poisonTick = 0.5;
          // Cơ chế Cộng Dồn Tổng Độc (Poison Pool): gom TẤT CẢ các lần cast thành 1 lần rút duy nhất mỗi 0.5s
          const remainTime = Math.max(0.5, e.poisonTimer + 0.5);
          const tickFraction = e.poisonTimer <= 0 ? 1 : Math.min(1, 0.5 / remainTime);
          const rawDrain = e.poisonPool * tickFraction;
          e.poisonPool = Math.max(0, e.poisonPool - rawDrain);
          e.poisonDps = e.poisonTimer > 0 ? (e.poisonPool / e.poisonTimer) : 0;
          tickDrain += rawDrain;
        }
        if (e.poisonTimer <= 0 || e.poisonPool <= 0.5) {
          if (e.poisonPool > 0.5) {
            tickDrain += e.poisonPool;
          }
          e.poisonTimer = 0;
          e.poisonPool = 0;
          e.poisonStacks = 0;
          e.poisonDps = 0;
        }
        if (tickDrain > 0) {
          const ampMult = 1 + (e.poisonAmp || 0);
          this._damageEnemy(e, tickDrain * ampMult, '#78ff82', true, 'moc', e.poisonSourceId || null, true);
        }
      }

      if (e.latchStacksMap) {
        for (const [sid, st] of Object.entries(e.latchStacksMap)) {
          st.timer -= dt;
          if (st.timer <= 0) delete e.latchStacksMap[sid];
        }
      }

      if (e.isDummy) {
        e.hp = e.maxHp;
        continue;
      }

      if (e.hp <= 0) {
        this._onEnemyKilled(i);
        continue;
      }

      const effSpeed = e.speed * (1 - e.slowPct);
      e.dist += effSpeed * dt;
      if (e.isStaticBoss) {
        if (e.y < (e.targetY || 118)) {
          e.y = Math.min(e.targetY || 118, e.y + 72 * dt);
        }
        continue;
      }
      const pos = this.getPointAtDistance(e.dist);
      e.x = pos.x;
      e.y = pos.y;

      if (e.dist >= this.totalPathLength) {
        this.enemies.splice(i, 1);
        if (!this.trainingMode) {
          this.lives = Math.max(0, this.lives - 1);
          this._addToast(pos.x - 30, pos.y - 20, '-1 ❤️', '#ff4d6d');
          if (this.lives <= 0) {
            this.gameOver = true;
            if (this.onGameOver) this.onGameOver();
          }
          this._emitUI();
        }
      }
    }

    // 3. Tính Buff Team xung quanh (4 ô cạnh: trên/dưới/trái/phải, tối đa 4 buff chồng) & chạy Skill Dispatcher
    for (const s of this.slots) {
      s.buffDmgBonus = 0;
      s.buffSpeedBonus = 0;
      s.buffCritBonus = 0;
      s.buffArmorPenBonus = 0;
      s.buffStatusDurBonus = 0;
      s.buffStunChance = 0;
      s.buffCdrBonus = 0;
      s.buffTeamSheets = [];
    }
    for (const b of this.slots) {
      if (!b.talismanId) continue;
      const bt = TALISMAN_MAP[b.talismanId];
      if (bt.skill_type !== 'buff_dice') continue;
      const bAsset = this.assets.talismans[b.talismanId];
      const blv = this.skillMasteryLevels[b.talismanId] || 1;
      const bEquip = this._getSkillEquip(b.talismanId);
      const mult = (1 + (b.pip - 1) * 0.2 + (blv - 1) * 0.05) * (1 + (bEquip.buffPowerPct || 0));
      const dmgAdd = (bt.buffDmgPct || 0) * mult;
      const spdAdd = (bt.buffSpeedPct || 0) * mult;
      const critAdd = (bt.buffCritPct || 0) * (1 + (b.pip - 1) * 0.15 + (blv - 1) * 0.04) * (1 + (bEquip.buffPowerPct || 0));
      const penAdd = (bt.buffArmorPenPct || 0) * (1 + (b.pip - 1) * 0.1 + (blv - 1) * 0.04) * (1 + (bEquip.buffPowerPct || 0));
      const durAdd = (bt.buffStatusDurPct || 0) * (1 + (b.pip - 1) * 0.1 + (blv - 1) * 0.04) * (1 + (bEquip.buffPowerPct || 0));
      const stunAdd = (bt.buffStunChance || 0) * (1 + (blv - 1) * 0.03);
      const cdrAdd = (bt.buffCdrPct || 0) * (1 + (b.pip - 1) * 0.1 + (blv - 1) * 0.04) * (1 + (bEquip.buffPowerPct || 0));
      for (const s of this.slots) {
        const isAdjacent = Math.abs(s.row - b.row) + Math.abs(s.col - b.col) === 1;
        const isBossPyramidBuff = this.bossChallengeTier > 0 && BOSS_BUFF_SLOTS.includes(b.index) && BOSS_CAST_SLOTS.includes(s.index);
        if (s.index !== b.index && s.talismanId && (isAdjacent || isBossPyramidBuff)) {
          s.buffDmgBonus += dmgAdd;
          s.buffSpeedBonus += spdAdd;
          s.buffCritBonus += critAdd;
          s.buffArmorPenBonus += penAdd;
          s.buffStatusDurBonus += durAdd;
          s.buffStunChance += stunAdd;
          s.buffCdrBonus += cdrAdd;
          if (bAsset?.mainCast && s.buffTeamSheets.length < 4 && !s.buffTeamSheets.includes(bAsset.mainCast)) {
            s.buffTeamSheets.push(bAsset.mainCast);
          }
        }
      }
    }

    for (const slot of this.slots) {
      if (slot.pulse > 0) slot.pulse = Math.max(0, slot.pulse - dt * 2.5);
      if (slot.preCastTimer > 0) slot.preCastTimer = Math.max(0, slot.preCastTimer - dt);
      if (!slot.talismanId) continue;

      const t = TALISMAN_MAP[slot.talismanId];
      const lv = this.deckLevels[slot.talismanId] || 1;
      const sEquip = this._getSkillEquip(slot.talismanId);
      const cdrFactor = Math.max(0.35, 1 - (sEquip.cdrPct || 0) - (slot.buffCdrBonus || 0));
      const cdMult = cdrFactor / (1 + (slot.pip - 1) * 0.28 + (lv - 1) * 0.08 + slot.buffSpeedBonus + (sEquip.spdPct || 0));
      slot.cooldownTimer -= dt;

      const canCastNow = !this.trainingMode || this.trainingCastMode !== 'manual' || this._manualCastQueue > 0;
      if (canCastNow && slot.cooldownTimer <= 0 && (t.skill_type === 'buff_dice' || this.enemies.length > 0)) {
        const fired = this._dispatchSkill(slot, t, lv);
        if (fired) {
          if (this.onElementCast) this.onElementCast(t.element);
          slot.cooldownTimer = t.cooldown * cdMult;
          slot.preCastTimer = 0.32;
        } else {
          slot.cooldownTimer = 0.15;
        }
      }
    }
    if (this.trainingMode && this.trainingCastMode === 'manual' && this._manualCastQueue > 0) {
      this._manualCastQueue = 0;
    }

    for (let i = this.teleportPortals.length - 1; i >= 0; i--) {
      const pt = this.teleportPortals[i];
      pt.life -= dt;
      for (const e of this.enemies) {
        if (!e.isStaticBoss && !e.isDummy && !pt.hitIds.has(e.id) && Math.hypot(e.x - pt.x, e.y - pt.y) <= 28 + e.radius) {
          pt.hitIds.add(e.id);
          e.dist = Math.max(0, e.dist - (pt.backDist || 300));
          const pos = this.getPointAtDistance(e.dist);
          e.x = pos.x;
          e.y = pos.y;
          e.slowPct = Math.max(e.slowPct || 0, 0.25);
          e.slowTimer = Math.max(e.slowTimer || 0, 1.5);
          this._addToast(e.x, e.y - 18, `⏪ -${pt.backDist || 300}`, '#c084fc');
        }
      }
      if (pt.life <= 0) this.teleportPortals.splice(i, 1);
    }

    // 4. Update Traps (Loại 3: Đặt bẫy đón đầu -> cháy trên mặt đất 3-4s gây dame mọi quái đi qua)
    for (let i = this.traps.length - 1; i >= 0; i--) {
      const trap = this.traps[i];
      trap.elapsed += dt;

      if (!trap.burning) {
        trap.life -= dt;
        for (const e of this.enemies) {
          if (Math.hypot(e.x - trap.x, e.y - trap.y) <= trap.radius + e.radius) {
            trap.burning = true;
            trap.burnLife = trap.burnDuration;
            trap.burnElapsed = 0;
            trap.hitCooldowns = new Map();
            break;
          }
        }
        if (!trap.burning && trap.life <= 0) {
          this.traps.splice(i, 1);
          continue;
        }
      }

      if (trap.burning) {
        trap.burnLife -= dt;
        trap.burnElapsed += dt;
        const t = TALISMAN_MAP[trap.talismanId];

        // Giảm cooldown tick của từng quái trong vùng bẫy
        for (const [eid, cd] of trap.hitCooldowns.entries()) {
          if (cd - dt <= 0) trap.hitCooldowns.delete(eid);
          else trap.hitCooldowns.set(eid, cd - dt);
        }

        // Bất kỳ quái nào chạm vùng bẫy đang cháy đều dính sát thương + làm chậm
        for (const e of this.enemies) {
          if (Math.hypot(e.x - trap.x, e.y - trap.y) <= trap.radius + e.radius) {
            if (!trap.hitCooldowns.has(e.id)) {
              const burstHits = (!trap.hasBurstHit && (t.hitCount || 1) > 1) ? (t.hitCount || 1) : 1;
              if (burstHits > 1) {
                trap.hasBurstHit = true;
                this._dealMultiHit(e, trap.damage, t.color, t, burstHits, 0.06);
              } else {
                this._damageEnemy(e, trap.damage, t.color, false, t.element, t.id);
              }
              trap.hitCooldowns.set(e.id, 0.5);
            }
            e.slowPct = Math.max(e.slowPct, 0.35);
            e.slowTimer = Math.max(e.slowTimer, 0.8);
          }
        }

        if (trap.burnLife <= 0) {
          this.traps.splice(i, 1);
        }
      }
    }

    // 5. Update Projectiles (360°, Boomerang quay về Dice, 3-tia thẳng)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      if (p.hoverTimer > 0) {
        p.hoverTimer -= dt;
        p.age += dt;
        const target = this.enemies.find(e => e.id === p.targetId);
        if (target) {
          p.angle = Math.atan2(target.y - p.y, target.x - p.x);
          p.vx = Math.cos(p.angle) * p.speed;
          p.vy = Math.sin(p.angle) * p.speed;
          p.frameIndex = getDirectionFrame(p.angle, p.totalFrames);
        }
        continue;
      }
      p.age += dt;
      p.life -= dt;

      if (p.returning) {
        const homeAngle = Math.atan2(p.homeY - p.y, p.homeX - p.x);
        p.angle = homeAngle;
        p.vx = Math.cos(homeAngle) * p.speed;
        p.vy = Math.sin(homeAngle) * p.speed;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const distHome = Math.hypot(p.homeX - p.x, p.homeY - p.y);
        if (p.isBoomerang) {
          const totalD = Math.max(40, p.startDist || 160);
          p.boomScale = Math.min(1.0, Math.max(0.2, 1.0 - 0.8 * (distHome / totalD)));
        }
        const arriveDist = Math.max(22, p.speed * dt * 1.25);
        if (distHome <= arriveDist || p.life <= 0) {
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      if (!p.isStraight) {
        let target = this.enemies.find(e => e.id === p.targetId);
        if (target) {
          p.lastTargetX = target.x;
          p.lastTargetY = target.y;
        } else if (!p.targetLost) {
          // Quái mục tiêu chết: chỉ chuyển sang quái ở gần phía trước (<130px, góc ±75°),
          // nếu không có thì bay thẳng tới điểm cuối của quái rồi tan biến đẹp mắt
          let best = null;
          let bestDist = 130;
          for (const e of this.enemies) {
            const d = Math.hypot(e.x - p.x, e.y - p.y);
            if (d > bestDist) continue;
            const angToE = Math.atan2(e.y - p.y, e.x - p.x);
            if (Math.abs(normalizeAngle(angToE - p.angle)) <= Math.PI * 0.42) {
              bestDist = d;
              best = e;
            }
          }
          if (best) {
            target = best;
            p.targetId = best.id;
            p.lastTargetX = best.x;
            p.lastTargetY = best.y;
          } else {
            p.targetLost = true;
            p.life = Math.min(p.life, 0.35);
          }
        }

        if (target && p.age >= p.homingDelay) {
          const distToTarget = Math.hypot(target.x - p.x, target.y - p.y);
          const targetAngle = Math.atan2(target.y - p.y, target.x - p.x);
          const diff = normalizeAngle(targetAngle - p.angle);
          const effectiveTurn = distToTarget < 75 ? Math.max(p.turnRate, 36.0) : p.turnRate;
          const maxTurn = effectiveTurn * dt;
          p.angle = Math.abs(diff) <= maxTurn ? targetAngle : p.angle + Math.sign(diff) * maxTurn;
          const curSpeed = Math.min(p.speed, Math.hypot(p.vx, p.vy) + 640 * dt);
          p.vx = Math.cos(p.angle) * curSpeed;
          p.vy = Math.sin(p.angle) * curSpeed;
          p.frameIndex = getDirectionFrame(p.angle, p.totalFrames);
          if (p.isBoomerang) {
            const totalD = Math.max(40, p.startDist || 160);
            p.boomScale = Math.max(0.2, Math.min(1.0, 0.2 + 0.8 * (distToTarget / totalD)));
          }
        } else if (p.targetLost && p.lastTargetX != null) {
          // Nếu đã bay tới gần vị trí quái vừa chết -> tan biến gọn
          if (Math.hypot(p.lastTargetX - p.x, p.lastTargetY - p.y) <= 18) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Va chạm với quái (đạn isVisualOnly bỏ qua; đạn isPiercing bay xuyên gây sát thương + collision + hiệu ứng)
      if (!p.isVisualOnly) {
        const t = TALISMAN_MAP[p.talismanId];
        const asset = this.assets.talismans[t.id];
        if (p.isPiercing) {
          for (const e of this.enemies) {
            if (!p.hitIds) p.hitIds = new Set();
            if (!p.hitIds.has(e.id) && Math.hypot(e.x - p.x, e.y - p.y) <= e.radius + p.radius) {
              p.hitIds.add(e.id);
              this._onProjectileHitEnemy(p, e, t, asset);
            }
          }
        } else {
          let hitEnemy = null;
          for (const e of this.enemies) {
            if (Math.hypot(e.x - p.x, e.y - p.y) <= e.radius + p.radius) {
              hitEnemy = e;
              break;
            }
          }

          if (hitEnemy) {
            this._onProjectileHitEnemy(p, hitEnemy, t, asset);
            if (p.isBoomerang) {
              p.returning = true;
              p.life = 2.0;
              p.boomScale = 0.2;
            } else {
              this.projectiles.splice(i, 1);
            }
            continue;
          }
        }
      }

      if (p.life <= 0) {
        this.projectiles.splice(i, 1);
      }
    }

    // 5b. Update Latched Mộc Fly Effects:
    // - Bám quái 3s rút dame mỗi 250ms; nếu quái chết giữa chừng vẫn giữ tại chỗ & gây dame cho quái sau chạm phải
    // - Sau khi main_cast cast xong -> bung liên tiếp 3 đợt main_cast_360 phụ (không gây sát thương) rồi kết thúc đợt cast
    for (let i = this.latchedEffects.length - 1; i >= 0; i--) {
      const le = this.latchedEffects[i];
      const target = this.enemies.find(e => e.id === le.targetId);

      le.elapsed += dt;
      le.life -= dt;
      le.dotTimer -= dt;

      if (target) {
        le.x = target.x;
        le.y = target.y;
      }

      if (le.dotTimer <= 0 && (!le.maxTicks || (le.tickIndex || 0) < le.maxTicks)) {
        le.dotTimer += le.dotInterval;
        le.tickIndex = (le.tickIndex || 0) + 1;
        // Sát thương mỗi nhịp đã được nhân theo tầng Ấn Ký (stackMult) lúc bắn trúng
        const tickDmg = Math.round(le.dotDamage);
        for (const e of this.enemies) {
          if (e.id === le.targetId || Math.hypot(e.x - le.x, e.y - le.y) <= le.aoeRadius + e.radius) {
            this._damageEnemy(e, tickDmg, le.color, true, 'moc', le.talismanId);
          }
        }
      }

      if (le.burstsLeft > 0) {
        le.burstTimer -= dt;
        if (le.burstTimer <= 0) {
          le.burstsLeft--;
          le.burstTimer += le.burstInterval;
          this._spawn4WayStraightProjectiles(le.x, le.y, le.talismanId, le.lv, le.pierceDamage);
        }
      }

      if (le.life <= 0) {
        this.latchedEffects.splice(i, 1);
      }
    }

    // 6. Update VFX
    for (let i = this.vfx.length - 1; i >= 0; i--) {
      const fx = this.vfx[i];
      fx.elapsed += dt;
      if (fx.fallFromY != null && fx.fallToY != null) {
        const prog = Math.min(1, fx.elapsed / fx.duration);
        fx.y = fx.fallFromY + (fx.fallToY - fx.fallFromY) * prog;
      }
      if (fx.targetId) {
        const target = this.enemies.find(e => e.id === fx.targetId);
        if (target) {
          fx.x = target.x;
          fx.y = target.y + (fx.offsetY || 0);
          if (fx.dotTick > 0) {
            fx.dotTimer -= dt;
            if (fx.dotTimer <= 0) {
              fx.dotTimer += fx.dotTick;
              this._damageEnemy(target, fx.dotDamage, fx.dotColor || '#7aff87', true);
            }
          }
        } else if (fx.removeOnTargetDeath) {
          this.vfx.splice(i, 1);
          continue;
        } else if (fx.dotTick > 0) {
          fx.dotTimer -= dt;
          if (fx.dotTimer <= 0) {
            fx.dotTimer += fx.dotTick;
            const r = fx.dotAoERadius || 34;
            for (const e of this.enemies) {
              if (Math.hypot(e.x - fx.x, e.y - fx.y) <= r + e.radius) {
                this._damageEnemy(e, fx.dotDamage, fx.dotColor || '#7aff87', true, fx.dotElement);
              }
            }
          }
        }
      }
      if (!fx.hasTriggeredNext && fx.onHalf && fx.elapsed >= fx.duration * 0.5) {
        fx.hasTriggeredNext = true;
        fx.onHalf(fx.x, fx.y);
      }
      if (fx.elapsed >= fx.duration) {
        if (fx.onComplete) fx.onComplete(fx.x, fx.y);
        this.vfx.splice(i, 1);
      }
    }

    // 6b. Delayed Actions (ví dụ: Thổ Fly 04 giáng 3 tia sét lệch thời gian)
    for (let i = this.delayedActions.length - 1; i >= 0; i--) {
      const da = this.delayedActions[i];
      da.delay -= dt;
      if (da.delay <= 0) {
        da.fn();
        this.delayedActions.splice(i, 1);
      }
    }

    // 7. Update Shards (Mảnh vỡ tỏa 4 hướng)
    for (let i = this.shards.length - 1; i >= 0; i--) {
      const s = this.shards[i];
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      for (const e of this.enemies) {
        if (!s.hitIds.has(e.id) && Math.hypot(e.x - s.x, e.y - s.y) <= e.radius + 10) {
          s.hitIds.add(e.id);
          this._damageEnemy(e, s.damage, s.color);
          s.life = 0;
          break;
        }
      }

      if (s.life <= 0) this.shards.splice(i, 1);
    }

    // 8. Floating texts & merge rings
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }

    // Giới hạn số lượng thực thể VFX/đạn/chữ bay để tối ưu cho thiết bị yếu
    if (this.projectiles.length > 75) this.projectiles.splice(0, this.projectiles.length - 75);
    if (this.vfx.length > 28) this.vfx.splice(0, this.vfx.length - 28);
    if (this.latchedEffects.length > 20) this.latchedEffects.splice(0, this.latchedEffects.length - 20);
    if (this.shards.length > 36) this.shards.splice(0, this.shards.length - 36);
    if (this.floatingTexts.length > 22) this.floatingTexts.splice(0, this.floatingTexts.length - 22);
    if (this.traps.length > 14) this.traps.splice(0, this.traps.length - 14);

    if (this._uiDirty) {
      this._uiSyncTimer -= dt;
      if (this._uiSyncTimer <= 0) {
        this._uiDirty = false;
        this._uiSyncTimer = 0.18;
        this._emitUI();
      }
    }
    for (let i = this.mergeRings.length - 1; i >= 0; i--) {
      const mr = this.mergeRings[i];
      mr.life -= dt;
      if (mr.life <= 0) this.mergeRings.splice(i, 1);
    }
  }

  _getSkillEquip(talismanId) {
    return this.skillEquipMap?.[talismanId] || this.equipStats || { dmgPct: 0, spdPct: 0, critPct: 0, armorPenPct: 0, buffPowerPct: 0 };
  }

  _dispatchSkill(slot, t, deckLv) {
    const asset = this.assets.talismans[t.id];
    const lv = this.skillMasteryLevels[t.id] || 1;
    const mLv = lv;
    const sEquip = this._getSkillEquip(t.id);

    // Buff Team: Tỏa vòng hào quang + hồi SP nếu có buffSpGain (có nhân cấp & trang bị của Buff)
    if (t.skill_type === 'buff_dice') {
      if (t.buffSpGain) {
        const spAdd = Math.round(t.buffSpGain * (1 + (slot.pip - 1) * 0.25 + (mLv - 1) * 0.05) * (1 + (sEquip.buffPowerPct || 0)));
        this.sp += spAdd;
        this._addToast(slot.x, slot.y - 22, `+${spAdd} SP`, '#80d8ff');
        this._emitUI();
      }
      if (t.teleportChanceBase && this.enemies.length > 0 && !this.trainingMode && this.bossChallengeTier <= 0) {
        const chance = t.teleportChanceBase + (mLv - 1) * (t.teleportChancePerLv || 0.01);
        if (Math.random() < chance && this.teleportPortals.length < 4) {
          const targetE = this.enemies[0];
          this.teleportPortals.push({
            x: targetE.x,
            y: targetE.y,
            life: t.portalDuration || 5,
            backDist: t.teleportBackDist || 300,
            hitIds: new Set()
          });
          this._addToast(targetE.x, targetE.y - 26, '🌀 Cổng Không Gian (5s)', '#c084fc');
        }
      }
      if (t.slowPct && this.enemies.length > 0) {
        const slowBase = t.slowPct * (1 + (mLv - 1) * 0.03);
        for (const e of this.enemies) {
          const effSlow = e.isBoss ? slowBase * (t.bossSlowMult ?? 0.5) : slowBase;
          e.slowPct = Math.max(e.slowPct || 0, Math.min(0.6, effSlow));
          e.slowTimer = Math.max(e.slowTimer || 0, t.slowDuration || 3.0);
        }
      }
      this.mergeRings.push({
        x: slot.x,
        y: slot.y,
        r: 12,
        maxR: 86,
        color: t.color || '#fff176',
        life: 0.55,
        maxLife: 0.55
      });
      return true;
    }

    const d1 = t.damageLv1 ?? t.damage ?? 0;
    const d20 = t.damageLv20 ?? (d1 * 3.5);
    const effMLv = Math.min(24, mLv + (sEquip.skillLevelBonus || 0));
    const baseAtMastery = d1 + (d20 - d1) * Math.pow((effMLv - 1) / 19, 1.15) + (sEquip.dmgFlat || 0);
    const dmg = Math.round(baseAtMastery * (1 + (deckLv - 1) * 0.25) * (1 + (slot.pip - 1) * 0.25) * (1 + (slot.buffDmgBonus || 0) + (sEquip.dmgPct || 0)));
    const effRange = (t.castRange || 260) * (1 + (sEquip.rangePct || 0));
    // Tìm quái dẫn đầu (dist lớn nhất) trong effRange
    const inRange = this.enemies
      .filter(e => Math.hypot(e.x - slot.x, e.y - slot.y) <= effRange)
      .sort((a, b) => b.dist - a.dist);

    if (inRange.length === 0) return false;
    const target = this._pickSmartTarget(inRange);

    // Pre-cast VFX tại ô Phù
    if (asset?.preCast) {
      this.vfx.push({
        sheet: asset.preCast,
        x: slot.x,
        y: slot.y,
        elapsed: 0,
        duration: asset.preCast.duration || (asset.preCast.frames / asset.preCast.fps),
        targetSize: t.preCastSize || 38,
        loop: false
      });
    }

    if (t.skill_type === 'debuff_enemy') {
      // Cast Collision: cast tối đa 3 quái/Boss (Cấp 10: 4, Cấp 20: 5), nhân cấp kỹ năng & trang bị Buff
      const lvMult = (1 + (lv - 1) * 0.05) * (1 + (sEquip.buffPowerPct || 0));
      const maxTargets = lv >= 20 ? 5 : (lv >= 10 ? 4 : (t.targetCount || 3));
      const dur = (t.debuffDuration || 10.0) + (sEquip.statusDurBonus || 0) + (lv >= 10 ? 1.5 : 0);
      const picked = inRange.slice(0, maxTargets);
      for (const e of picked) {
        if (!e.debuffs) e.debuffs = [];
        const existing = e.debuffs.find(x => x.id === t.id);
        const info = {
          id: t.id,
          name: t.shortName || t.name || 'Suy yếu',
          sheet: asset?.collision || null,
          timer: dur,
          elapsed: existing ? existing.elapsed : 0,
          armorBreak: (t.debuffArmorBreakPct || 0) * lvMult * (1 + (sEquip.debuffAmpPct || 0)),
          slowPct: Math.min(0.75, (t.debuffSlowPct || 0) * lvMult),
          statusDurBonus: (t.debuffStatusDurPct || 0) * lvMult,
          dmgTakenAmp: (t.debuffDmgTakenAmp || 0) * lvMult,
          poisonAmp: (t.debuffPoisonAmp || 0) * lvMult
        };
        if (existing) {
          Object.assign(existing, info);
        } else {
          if (e.debuffs.length >= 4) e.debuffs.shift();
          e.debuffs.push(info);
        }
        // Toàn bộ kỹ năng Hỗ Trợ / Buff / Debuff không gây sát thương trực tiếp hay sát thương độc
        if (t.debuffSpSteal) {
          const spGain = Math.round(t.debuffSpSteal * lvMult);
          this.sp += spGain;
          this._addToast(e.x, e.y - 24, `+${spGain} SP`, '#ffd54f');
        }
        e.debuffTimer = Math.max(e.debuffTimer, dur);
        if (asset?.collision && !e.debuffSheet) e.debuffSheet = asset.collision;
      }
      return true;
    }

    if (t.skill_type === 'fan_straight_3') {
      const distToTarget = Math.hypot(target.x - slot.x, target.y - slot.y);
      const leadDist = Math.min(48, (distToTarget / Math.max(1, t.speed)) * (target.speed * (1 - (target.slowPct || 0))));
      const aimPt = this.getPointAtDistance(target.dist + leadDist);
      const baseAngle = Math.atan2(aimPt.y - slot.y, aimPt.x - slot.x);
      const framesLen = asset?.projectileFrames?.length || 16;
      const spread = ((t.spreadDeg || 28) * Math.PI) / 180;
      const angles = [];

      if (t.fanMode === 'tam_gioi') {
        const midSpread = (20 * Math.PI) / 180;
        const outerOffset = (70 * Math.PI) / 180; // 20° và 160° đối xứng hai bên
        if (lv < 10) {
          angles.push(baseAngle);
        } else if (lv < 20) {
          angles.push(baseAngle - midSpread, baseAngle, baseAngle + midSpread);
        } else {
          angles.push(
            baseAngle - outerOffset,
            baseAngle - midSpread,
            baseAngle,
            baseAngle + midSpread,
            baseAngle + outerOffset
          );
        }
      } else if (t.fanMode === 'phi_long') {
        const count = lv < 10 ? 1 : Math.min(lv, 18);
        const totalSpread = Math.min(Math.PI * 0.72, (count - 1) * 0.12);
        for (let i = 0; i < count; i++) {
          const offset = count === 1 ? 0 : -totalSpread / 2 + (i / (count - 1)) * totalSpread;
          angles.push(baseAngle + offset);
        }
      } else {
        const c1 = t.lv1Count ?? 1;
        const c10 = t.lv10Count ?? 2;
        const c20 = t.lv20Count ?? 3;
        const count = lv >= 20 ? c20 : (lv >= 10 ? c10 : c1);
        for (let i = 0; i < count; i++) {
          if (t.parallelSpacing) {
            angles.push(baseAngle);
          } else {
            const offset = count === 1 ? 0 : (i - (count - 1) / 2) * (spread / 2);
            angles.push(baseAngle + offset);
          }
        }
      }

      const perpX = -Math.sin(baseAngle);
      const perpY = Math.cos(baseAngle);
      angles.forEach((angle, idx) => {
        const latOff = t.parallelSpacing ? (idx - (angles.length - 1) / 2) * t.parallelSpacing : 0;
        this.projectiles.push({
          talismanId: t.id,
          lv,
          variantIndex: -1,
          shotIndex: idx,
          critBonus: (slot.buffCritBonus || 0) + (this.equipStats?.critPct || 0),
          x: slot.x + perpX * latOff,
          y: slot.y + perpY * latOff,
          vx: Math.cos(angle) * t.speed,
          vy: Math.sin(angle) * t.speed,
          angle,
          speed: t.speed,
          frameIndex: getDirectionFrame(angle, framesLen),
          totalFrames: framesLen,
          radius: 16,
          damage: dmg,
          life: 2.1,
          age: 0,
          homingDelay: 99,
          turnRate: 0,
          targetId: null,
          isStraight: true,
          isPiercing: !!t.isPiercing && angles.length >= 3,
          hitIds: new Set()
        });
      });
      return true;
    }

    if (t.skill_type === 'boomerang_orbit') {
      // Mộc 07: Lv.10+ bắt đầu tích luân mỗi 5 cast (max 10); Lv.20 max 20 luân, sát thương luân phụ 70%
      const maxOrbits = lv >= 20 ? 20 : (lv >= 10 ? 10 : 0);
      const activeOrbits = Math.min(slot.orbitCount || 0, maxOrbits);
      const totalShots = 1 + activeOrbits;
      const baseAngle = Math.atan2(target.y - slot.y, target.x - slot.x);
      const startDist = Math.hypot(target.x - slot.x, target.y - slot.y);
      const subMult = lv >= 20 ? (t.orbitHitDmgPct || 0.75) : 0.5;
      for (let i = 0; i < totalShots; i++) {
        const shotDmg = i === 0 ? dmg : Math.max(10, Math.round(dmg * subMult));
        this.projectiles.push({
          talismanId: t.id,
          lv,
          variantIndex: -1,
          shotIndex: i,
          x: slot.x,
          y: slot.y,
          homeX: slot.x,
          homeY: slot.y,
          startDist,
          boomScale: 1.0,
          vx: Math.cos(baseAngle) * t.speed,
          vy: Math.sin(baseAngle) * t.speed,
          angle: baseAngle,
          speed: t.speed,
          frameIndex: 0,
          totalFrames: 16,
          radius: 14,
          damage: shotDmg,
          life: 3.0,
          age: 0,
          delay: i * 0.08,
          homingDelay: 0.02,
          turnRate: 18,
          targetId: target.id,
          isStraight: false,
          isBoomerang: true
        });
      }
      if (maxOrbits > 0) {
        slot.castCount = (slot.castCount || 0) + 1;
        if (slot.castCount % 5 === 0 && (slot.orbitCount || 0) < maxOrbits) {
          slot.orbitCount = (slot.orbitCount || 0) + 1;
        }
      }
      return true;
    }

    if (t.skill_type === 'fly_meteor_ground') {
      // Hỏa Fly 01 & 02: fly_main_cast_down rơi từ trên đầu quái xuống đất -> chạm đất sinh lửa cháy trên mặt đường 3s (không bám Boss)
      const landX = target.x;
      const landY = target.y;
      const fallDur = 0.36;
      const dotDmg = Math.max(15, Math.round((t.dotDamage || 65) * (1 + (lv - 1) * 0.3) * (1 + (slot.pip - 1) * 0.15) * (1 + (slot.buffDmgBonus || 0))));

      if (asset?.mainCast) {
        this.vfx.push({
          sheet: asset.mainCast,
          x: landX,
          y: landY - 72,
          fallFromY: landY - 72,
          fallToY: landY,
          elapsed: 0,
          duration: fallDur,
          targetSize: t.downSize || 64,
          loop: false,
          onComplete: (cx, cy) => {
            if (asset.collision) {
              this.vfx.push({
                sheet: asset.collision,
                x: cx,
                y: cy,
                elapsed: 0,
                duration: asset.collision.frames / asset.collision.fps,
                targetSize: t.collisionSize || 68,
                loop: false
              });
            }
            for (const e of this.enemies) {
              if (Math.hypot(e.x - cx, e.y - cy) <= 36 + e.radius) {
                this._dealMultiHit(e, dmg, t.color, t, t.hitCount || 1, 0.07);
              }
            }
            if (asset.mainCast2) {
              const sizeMult = lv >= 20 ? 1.5 : (lv >= 10 ? 1.25 : 1.0);
              this.traps.push({
                talismanId: t.id,
                x: cx,
                y: cy,
                radius: Math.round(32 * sizeMult),
                damage: dotDmg,
                elapsed: 0,
                life: 0,
                burning: true,
                burnDuration: t.groundDuration || 3.0,
                burnLife: t.groundDuration || 3.0,
                burnElapsed: 0,
                hitCooldowns: new Map(),
                groundSheet: asset.mainCast2,
                groundSize: Math.round((t.mainCastSize || t.groundSize || 78) * sizeMult)
              });
            }
          }
        });
      }
      return true;
    }

    if (t.skill_type === 'fly_triple_bolt') {
      // Thổ Fly 04: Gom 01 -> 02 -> 03 thành 1 tia, giáng 3 tia xuống đất và tồn tại 4 giây trên mặt đường
      const variants = asset?.mainCastVariants || [];
      if (variants.length === 0) return false;
      const s1 = variants[0];
      const s2 = variants[1] || variants[0];
      const s3 = variants[2] || variants[0];
      const s4 = variants[3] || null;
      const dotDmg = Math.max(15, Math.round((t.dotDamage || 55) * (1 + (lv - 1) * 0.3) * (1 + (slot.pip - 1) * 0.15) * (1 + (slot.buffDmgBonus || 0))));
      const groundDur = t.groundDuration || 4.0;
      const boltCount = Math.max(1, t.hitCount || 3);
      const offsets = [];
      for (let bi = 0; bi < boltCount; bi++) {
        if (bi === 0) offsets.push([0, 0]);
        else {
          const ang = (bi / boltCount) * Math.PI * 2;
          offsets.push([Math.round(Math.cos(ang) * 20), Math.round(Math.sin(ang) * 10)]);
        }
      }
      offsets.forEach(([ox, oy], idx) => {
        const delay = idx * 0.16;
        const bx = target.x + ox;
        const by = target.y + oy;
        const spawnUnifiedBolt = () => {
          for (const e of this.enemies) {
            if (Math.hypot(e.x - bx, e.y - by) <= 32 + e.radius) {
              this._damageEnemy(e, dmg, t.color, false, t.element, t.id);
            }
          }
          this.vfx.push({
            sheet: s1,
            x: bx,
            y: by,
            elapsed: 0,
            duration: s1.frames / s1.fps,
            targetSize: t.mainCastSize || 68,
            loop: false,
            onHalf: (cx2, cy2) => {
              this.vfx.push({
                sheet: s2,
                x: cx2,
                y: cy2,
                elapsed: 0,
                duration: s2.frames / s2.fps,
                targetSize: t.mainCastSize || 68,
                loop: false,
                onHalf: (cx3, cy3) => {
                  const spawnTrap = (tx, ty, sheet) => {
                    this.traps.push({
                      talismanId: t.id,
                      x: tx,
                      y: ty,
                      radius: 30,
                      damage: dotDmg,
                      elapsed: 0,
                      life: 0,
                      burning: true,
                      burnDuration: groundDur,
                      burnLife: groundDur,
                      burnElapsed: 0,
                      hitCooldowns: new Map(),
                      groundSheet: sheet,
                      groundSize: t.mainCastSize || 68
                    });
                  };
                  if (s4) {
                    this.vfx.push({
                      sheet: s3,
                      x: cx3,
                      y: cy3,
                      elapsed: 0,
                      duration: s3.frames / s3.fps,
                      targetSize: t.mainCastSize || 68,
                      loop: false,
                      onHalf: (cx4, cy4) => spawnTrap(cx4, cy4, s4)
                    });
                  } else {
                    spawnTrap(cx3, cy3, s3);
                  }
                }
              });
            }
          });
        };
        if (delay === 0) spawnUnifiedBolt();
        else this.delayedActions.push({ delay, fn: spawnUnifiedBolt });
      });
      return true;
    }

    if (t.skill_type === 'projectile_360') {
      const baseAngle = Math.atan2(target.y - slot.y, target.x - slot.x);
      const c1 = t.lv1Count ?? 1;
      const c10 = t.lv10Count ?? c1;
      const c20 = t.lv20Count ?? c10;
      const count = lv >= 20 ? c20 : (lv >= 10 ? c10 : c1);
      const isRing360 = !!t.ring360OnLv20 && lv >= 20 && count > 1;
      const isScatter = !!t.randomScatter && count > 1;
      const order = Array.from({ length: count }, (_, idx) => idx);
      if (isScatter) {
        for (let k = order.length - 1; k > 0; k--) {
          const j = Math.floor(Math.random() * (k + 1));
          [order[k], order[j]] = [order[j], order[k]];
        }
      }

      for (let i = 0; i < count; i++) {
        let variantIndex = -1;
        let framesLen = asset?.projectileFrames?.length || 16;
        if (asset?.projectileVariants && asset.projectileVariants.length > 0) {
          variantIndex = Math.floor(Math.random() * asset.projectileVariants.length);
          const pv = asset.projectileVariants[variantIndex];
          if (pv && !pv.isSheet && pv.frames) {
            framesLen = pv.frames.length || 16;
          }
        }

        let spawnX = slot.x;
        let spawnY = slot.y;
        let startAngle = baseAngle + ((i === 0 ? 0 : (Math.random() < 0.5 ? 1 : -1) * 0.14));
        if (isRing360) {
          startAngle = (i / count) * Math.PI * 2;
          spawnX = slot.x + Math.cos(startAngle) * 26;
          spawnY = slot.y + Math.sin(startAngle) * 26;
        } else if (isScatter) {
          const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.6;
          const dist = 20 + Math.random() * 22;
          spawnX = slot.x + Math.cos(ang) * dist;
          spawnY = slot.y + Math.sin(ang) * dist;
          startAngle = Math.atan2(target.y - spawnY, target.x - spawnX);
        }
        const shotDmg = (isRing360 && i > 0) ? Math.max(10, Math.round(dmg * 0.8)) : dmg;

        this.projectiles.push({
          talismanId: t.id,
          lv,
          variantIndex,
          shotIndex: i,
          critBonus: (slot.buffCritBonus || 0) + (this.equipStats?.critPct || 0),
          x: spawnX,
          y: spawnY,
          vx: Math.cos(startAngle) * t.speed * 0.85,
          vy: Math.sin(startAngle) * t.speed * 0.85,
          angle: startAngle,
          speed: t.speed,
          frameIndex: getDirectionFrame(startAngle, framesLen),
          totalFrames: framesLen,
          radius: 15,
          damage: shotDmg,
          life: 2.8,
          age: 0,
          delay: (isRing360 || isScatter) ? 0 : i * (t.sequentialDelay || 0.09),
          hoverTimer: isScatter ? (0.06 + order[i] * 0.11) : 0,
          homingDelay: isRing360 ? 0.14 : (isScatter ? 0.01 : 0.04),
          turnRate: 18.0,
          targetId: target.id,
          isStraight: false
        });
      }
      return true;
    }

    if (t.skill_type === 'fly_moc') {
      // Phương án A — Tích tầng Ấn Ký trên mục tiêu: càng bắn trúng liên tiếp, ST càng cộng dồn khủng!
      const dotInterval = (t.dotTickIntervalMs || 250) / 1000;
      const ticks = Math.max(1, t.hitCount || Math.round((t.latchDuration || 3.0) / dotInterval));
      const latchDur = t.latchDuration || (ticks * dotInterval);
      const burstDelay = t.burstDelay || 0.4;
      const burstInterval = t.burstInterval || 0.45;
      const canSub = (t.projectile || asset?.projectile) && (!t.subUnlockLv || lv >= t.subUnlockLv);

      const maxStacks = t.maxLatchStacks || 10;
      const stackBonus = t.latchStackBonus ?? 0.25;
      const tickPct = t.latchTickPct ?? 0.45;
      if (!target.latchStacksMap) target.latchStacksMap = {};
      const prev = target.latchStacksMap[t.id];
      const nextCount = Math.min(maxStacks, (prev?.count || 0) + 1);
      target.latchStacksMap[t.id] = {
        count: nextCount,
        maxCount: maxStacks,
        timer: Math.max(latchDur, 3.0) + 1.5,
        name: t.shortName || t.name
      };
      const stackMult = 1 + (nextCount - 1) * stackBonus;
      const baseTickDmg = t.latchTickPct
        ? dmg * tickPct * stackMult
        : (t.dotTickDmg
          ? t.dotTickDmg * (1 + (lv - 1) * 0.12) * (1 + (deckLv - 1) * 0.25) * (1 + (slot.pip - 1) * 0.25) * (1 + (slot.buffDmgBonus || 0) + (sEquip.dmgPct || 0))
          : dmg * 0.25);

      this._damageEnemy(target, dmg * 0.6, t.color, false, t.element, t.id);
      this.latchedEffects.push({
        talismanId: t.id,
        lv,
        sheet: asset?.mainCast || null,
        sheet2: asset?.mainCast2 || null,
        centerCollision: asset?.collision || null,
        centerCollisionSize: t.collisionSize || 30,
        targetId: target.id,
        x: target.x,
        y: target.y,
        aoeRadius: lv >= 20 ? 52 : 38,
        elapsed: 0,
        life: Math.max(latchDur, ticks * dotInterval),
        dotInterval,
        dotTimer: dotInterval,
        maxTicks: ticks,
        dotDamage: Math.max(8, Math.round(baseTickDmg)),
        burstInterval,
        burstTimer: burstDelay,
        burstsLeft: canSub ? (t.burstCount ?? 3) : 0,
        pierceDamage: Math.max(6, Math.round(dmg * 0.25)),
        targetSize: t.mainCastSize || 54,
        targetSize2: t.mainCast2Size || 36,
        crispContrast: !!t.crispContrast,
        color: t.color
      });
      return true;
    }

    if (t.skill_type === 'fly_ground_zone') {
      // Thủy Fly: Đánh xuống mặt đất tại vị trí quái, không bám quái, tồn tại 4s gây sát thương vùng
      const gx = target.x;
      const gy = target.y;
      const dotDmg = Math.max(15, Math.round((t.dotDamage || 75) * (1 + (lv - 1) * 0.3) * (1 + (slot.pip - 1) * 0.15) * (1 + (slot.buffDmgBonus || 0))));
      this._dealMultiHit(target, dmg, t.color, t, t.hitCount || 1, 0.08);
      if (asset?.mainCast) {
        this.traps.push({
          talismanId: t.id,
          x: gx,
          y: gy,
          radius: 46,
          damage: dotDmg,
          elapsed: 0,
          life: 0,
          burning: true,
          burnDuration: t.groundDuration || 4.0,
          burnLife: t.groundDuration || 4.0,
          burnElapsed: 0,
          hitCooldowns: new Map(),
          groundSheet: asset.mainCast,
          groundSize: t.mainCastSize || 72
        });
      }
      return true;
    }

    if (t.skill_type === 'fly_cascade') {
      // Mộc Fly 02: fly_main_cast01 chạy 50% -> chồng fly_main_cast02 -> 50% chồng fly_main_cast03 + collision
      this._dealMultiHit(target, dmg, t.color, t, t.hitCount || 1, 0.08);
      if (t.poisonDps) {
        this._applyPoison(target, t.poisonDps * (1 + (lv - 1) * 0.08), t.poisonDuration || 10, t.id);
      }
      if (asset?.mainCast) {
        const off1 = Math.round((t.mainCastSize || 60) * (t.mainCastOffsetY || 0));
        const off2 = Math.round((t.mainCast2Size || 68) * (t.mainCast2OffsetY ?? t.mainCastOffsetY ?? 0));
        const off3 = Math.round((t.mainCast3Size || 76) * (t.mainCast3OffsetY ?? t.mainCastOffsetY ?? 0));
        this.vfx.push({
          sheet: asset.mainCast,
          x: target.x,
          y: target.y + off1,
          offsetY: off1,
          targetId: target.id,
          elapsed: 0,
          duration: asset.mainCast.frames / asset.mainCast.fps,
          targetSize: t.mainCastSize || 60,
          alpha: t.id === 'moc_skill_fly_a_m_phong_thu_c_co_t_class02' ? 0.55 : 1,
          loop: false,
          onHalf: (cx2, cy2) => {
            if (asset.mainCast2) {
              this.vfx.push({
                sheet: asset.mainCast2,
                x: cx2,
                y: cy2 - off1 + off2,
                offsetY: off2,
                targetId: target.id,
                elapsed: 0,
                duration: asset.mainCast2.frames / asset.mainCast2.fps,
                targetSize: t.mainCast2Size || 68,
                loop: false,
                onHalf: (cx3, cy3) => {
                  if (asset.mainCast3 && lv >= (t.cast3UnlockLv ?? 10)) {
                    this.vfx.push({
                      sheet: asset.mainCast3,
                      x: cx3,
                      y: cy3 - off2 + off3,
                      offsetY: off3,
                      targetId: target.id,
                      elapsed: 0,
                      duration: asset.mainCast3.frames / asset.mainCast3.fps,
                      targetSize: t.mainCast3Size || 76,
                      loop: false
                    });
                  }
                  if (asset.collision) {
                    this.vfx.push({
                      sheet: asset.collision,
                      x: cx3,
                      y: cy3 - off2 + off3,
                      offsetY: off3,
                      targetId: target.id,
                      elapsed: 0,
                      duration: asset.collision.frames / asset.collision.fps,
                      targetSize: t.collisionSize || 60,
                      loop: false
                    });
                  }
                  if (t.groundBurnOnCast && (asset.mainCast3 || asset.mainCast)) {
                    this.traps.push({
                      talismanId: t.id,
                      x: cx3,
                      y: cy3 - off2,
                      radius: 36,
                      damage: Math.max(15, Math.round(dmg * 0.3)),
                      elapsed: 0,
                      life: 0,
                      burning: true,
                      burnDuration: t.groundBurnDuration || 3.0,
                      burnLife: t.groundBurnDuration || 3.0,
                      burnElapsed: 0,
                      hitCooldowns: new Map(),
                      groundSheet: asset.mainCast3 || asset.mainCast,
                      groundSize: t.mainCast3Size || 76
                    });
                  }
                }
              });
            }
          }
        });
      }
      return true;
    }

    if (t.skill_type === 'fly_360') {
      // 360° Fly Skill (VD: Đạt Ma Độ Giang): tính góc từ Dice -> Quái, đánh liên tục & tung fly_main_cast360 + 1 collision
      const angle = Math.atan2(target.y - slot.y, target.x - slot.x);
      const critChance = (t.critChance ?? 0.08) + (slot.buffCritBonus || 0) + (this.equipStats?.critPct || 0);
      const critMult = t.critMult ?? 1.6;
      const isCrit = Math.random() < critChance;
      const finalDmg = isCrit ? dmg * critMult : dmg;
      this._damageEnemy(target, finalDmg, isCrit ? '#ffe066' : t.color, false, t.element, t.id);

      if (asset?.mainCast) {
        const totalFrames = asset.mainCast.frames || 1;
        if (totalFrames >= 64) {
          const dirs = 16;
          const perDir = Math.max(1, Math.floor(totalFrames / dirs));
          const dirIdx = getDirectionFrame(angle, dirs);
          this.vfx.push({
            sheet: asset.mainCast,
            x: target.x,
            y: target.y,
            startFrame: dirIdx * perDir,
            frameCount: perDir,
            targetId: target.id,
            elapsed: 0,
            duration: perDir / (asset.mainCast.fps || 24),
            targetSize: t.mainCastSize || 82,
            loop: false
          });
        } else {
          this.vfx.push({
            sheet: asset.mainCast,
            x: target.x,
            y: target.y,
            angle,
            targetId: target.id,
            elapsed: 0,
            duration: asset.mainCast.frames / asset.mainCast.fps,
            targetSize: t.mainCastSize || 82,
            loop: false
          });
        }
      }
      if (asset?.collision) {
        this.vfx.push({
          sheet: asset.collision,
          x: target.x,
          y: target.y,
          targetId: target.id,
          elapsed: 0,
          duration: asset.collision.frames / asset.collision.fps,
          targetSize: t.collisionSize || 54,
          loop: false
        });
      }
      return true;
    }

    if (t.skill_type === 'fly_instant') {
      // Giáng thẳng vào tâm quái + mảnh vỡ 4 hướng (+10° mỗi đợt)
      const waveOffset = this.shardWaveOffset;
      this.shardWaveOffset = (this.shardWaveOffset + (t.shardAngleStepDeg || 10)) % 360;

      this._dealMultiHit(target, dmg, t.color, t, t.hitCount || 1, 0.07);
      target.slowPct = Math.max(target.slowPct, 0.3);
      target.slowTimer = Math.max(target.slowTimer, 1.2);

      if (asset?.mainCast) {
        const offY = Math.round((t.mainCastSize || 56) * (t.mainCastOffsetY || 0));
        this.vfx.push({
          sheet: asset.mainCast,
          x: target.x,
          y: target.y + offY,
          offsetY: offY,
          targetId: target.id,
          elapsed: 0,
          duration: asset.mainCast.frames / asset.mainCast.fps,
          targetSize: t.mainCastSize || 56,
          loop: false,
          onHalf: (cx, cy) => {
            if (t.hasShards) {
              this._spawn4WayShards(cx, cy, dmg * 0.4, t.shardColor || t.color, waveOffset);
            }
          }
        });
        if (t.groundBurnOnCast) {
          this.traps.push({
            talismanId: t.id,
            x: target.x,
            y: target.y + offY,
            radius: 36,
            damage: Math.max(15, Math.round(dmg * 0.3)),
            elapsed: 0,
            life: 0,
            burning: true,
            burnDuration: t.groundBurnDuration || 2.0,
            burnLife: t.groundBurnDuration || 2.0,
            burnElapsed: 0,
            hitCooldowns: new Map(),
            groundSheet: asset.mainCast,
            groundSize: Math.round((t.mainCastSize || 72) * 0.85)
          });
        }
      }
      return true;
    }

    if (t.skill_type === 'trap') {
      // Tính điểm đón đầu trên đường đi (lookAheadDist)
      if (this.traps.length >= 10) return false;
      const aheadDist = Math.min(this.totalPathLength - 20, target.dist + (t.lookAheadDist || 65));
      const pos = this.getPointAtDistance(aheadDist);
      this.traps.push({
        talismanId: t.id,
        x: pos.x,
        y: pos.y,
        radius: t.trapRadius || 28,
        damage: dmg,
        elapsed: 0,
        life: 8.0,
        burning: false,
        burnDuration: t.burnDuration || 3.5,
        burnLife: 0,
        burnElapsed: 0
      });
      return true;
    }

    return false;
  }

  _spawn4WayStraightProjectiles(cx, cy, talismanId, lv, pierceDamage = 15) {
    const t = TALISMAN_MAP[talismanId];
    const asset = this.assets.talismans[talismanId];
    const framesLen = asset?.projectileFrames?.length || 16;
    const speed = t.shardSpeed || 340;
    const baseOffset = Math.random() * Math.PI * 2;

    for (let i = 0; i < 4; i++) {
      // 4 hướng ngẫu nhiên quanh tâm quái, bay xuyên thẳng và gây sát thương nhỏ
      const angle = baseOffset + (i * Math.PI) / 2 + (Math.random() - 0.5) * 0.45;
      this.projectiles.push({
        talismanId,
        lv,
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle,
        speed,
        frameIndex: getDirectionFrame(angle, framesLen),
        totalFrames: framesLen,
        radius: 10,
        damage: pierceDamage,
        life: 0.75,
        age: 0,
        homingDelay: 99,
        turnRate: 0,
        targetId: null,
        isStraight: true,
        isPiercing: true,
        hitIds: new Set(),
        customSize: t.shardSize || 24
      });
    }
  }

  _spawn4WayShards(cx, cy, damage, color, offsetDeg = 0) {
    const baseAngles = [0, 90, 180, 270];
    for (const deg of baseAngles) {
      const rad = ((deg + offsetDeg) * Math.PI) / 180;
      const speed = 260;
      this.shards.push({
        x: cx,
        y: cy,
        vx: Math.cos(rad) * speed,
        vy: Math.sin(rad) * speed,
        angle: rad,
        damage: Math.max(15, Math.round(damage)),
        color,
        life: 0.7,
        maxLife: 0.7,
        hitIds: new Set()
      });
    }
  }

  _onProjectileHitEnemy(p, hitEnemy, t, asset) {
    const isCrit = Math.random() < (0.08 + (p.critBonus || 0));
    const finalDmg = isCrit ? p.damage * 1.6 : p.damage;
    this._damageEnemy(hitEnemy, finalDmg, isCrit ? '#ffe066' : t.color, false, t.element, t.id);
    if ((t.hitCount || 1) > 1 && this.delayedActions.length < 120) {
      for (let h = 1; h < t.hitCount; h++) {
        this.delayedActions.push({
          delay: h * 0.08,
          fn: () => {
            if (hitEnemy.hp > 0) {
              const c2 = Math.random() < (0.08 + (p.critBonus || 0));
              this._damageEnemy(hitEnemy, c2 ? p.damage * 1.6 : p.damage, c2 ? '#ffe066' : t.color, false, t.element, t.id);
            }
          }
        });
      }
    }

    if (t.slowPct) {
      const slowVal = (p.lv >= 20 && t.slowPctLv20) ? t.slowPctLv20 : t.slowPct;
      hitEnemy.slowPct = Math.max(hitEnemy.slowPct, slowVal);
      hitEnemy.slowTimer = Math.max(hitEnemy.slowTimer, t.slowDuration || 1.5);
    }
    if (t.poisonDps) {
      this._applyPoison(hitEnemy, t.poisonDps * (1 + (p.lv - 1) * 0.08), t.poisonDuration || 10.0, t.id);
    }

    const canCollision = !t.collisionUnlockLv || (p.lv >= t.collisionUnlockLv);
    let colSheet = canCollision ? ((p.lv >= 10 && asset?.collisionLv10) ? asset.collisionLv10 : (asset?.collision || null)) : null;
    if (canCollision && p.variantIndex >= 0 && asset?.collisionVariants?.[p.variantIndex]) {
      colSheet = asset.collisionVariants[p.variantIndex];
    }
    if (colSheet && this.vfx.length < 90 && (!p.isBoomerang || p.shotIndex === 0)) {
      const colY = hitEnemy.y + (t.collisionOffsetY || 0);
      const isLv10Stack = !!(p.lv >= 10 && asset?.collisionLv10);
      const colSize = (p.lv < 10 && asset?.collisionLv10) ? Math.round((t.collisionSize || 58) * 0.5) : (t.collisionSize || 58);
      const isPersist = !!t.collisionPersistSec && !p.isBoomerang;
      this.vfx.push({
        sheet: colSheet,
        x: hitEnemy.x,
        y: colY,
        offsetY: t.collisionOffsetY || 0,
        targetId: hitEnemy.id,
        removeOnTargetDeath: !!p.isBoomerang,
        elapsed: 0,
        duration: p.isBoomerang ? 2.0 : (isPersist ? t.collisionPersistSec : (colSheet.duration || (colSheet.frames / colSheet.fps))),
        targetSize: colSize,
        loop: !!p.isBoomerang || isPersist,
        spin: !!p.isBoomerang,
        dotTick: p.isBoomerang ? 0.5 : (isPersist ? 0.4 : 0),
        dotTimer: p.isBoomerang ? 0.5 : 0.4,
        dotDamage: Math.round(p.damage * (isPersist ? 0.2 : 0.25)),
        dotAoERadius: 34,
        dotColor: t.color,
        dotElement: t.element
      });
      if (t.collisionSmallSize && (!asset?.collisionLv10 || isLv10Stack)) {
        this.vfx.push({
          sheet: colSheet,
          x: hitEnemy.x,
          y: colY,
          offsetY: t.collisionOffsetY || 0,
          targetId: hitEnemy.id,
          elapsed: 0,
          duration: colSheet.duration || (colSheet.frames / colSheet.fps),
          targetSize: t.collisionSmallSize,
          loop: false
        });
      }
    }

    // Huyền Âm Trảm: sau khi trúng quái rơi xuống đường cháy khoảng 2s
    if (t.groundBurnOnHit && (asset?.collision || asset?.mainCast)) {
      this.traps.push({
        talismanId: t.id,
        x: hitEnemy.x,
        y: hitEnemy.y,
        radius: 34,
        damage: Math.max(12, Math.round(p.damage * 0.22)),
        elapsed: 0,
        life: 0,
        burning: true,
        burnDuration: t.groundBurnDuration || 2.0,
        burnLife: t.groundBurnDuration || 2.0,
        burnElapsed: 0,
        hitCooldowns: new Map(),
        groundSheet: asset.collision || asset.mainCast,
        groundSize: Math.round((t.collisionSize || 60) * 0.85)
      });
    }
  }

  _dealMultiHit(target, hitDmg, color, t, count = 1, gapSec = 0.08) {
    this._damageEnemy(target, hitDmg, color, false, t.element, t.id);
    if (count > 1 && this.delayedActions.length < 140) {
      for (let h = 1; h < count; h++) {
        this.delayedActions.push({
          delay: h * gapSec,
          fn: () => {
            if (target.hp > 0) {
              this._damageEnemy(target, hitDmg, color, false, t.element, t.id);
            }
          }
        });
      }
    }
  }

  _applyPoison(e, dps, baseDuration, skillId = null) {
    // Cơ chế Poison Pool:
    // Cast 1: poisonDps * duration -> nạp vào e.poisonPool, set e.poisonTimer = duration
    // Cast 2: cộng thêm (poisonDps * duration) vào phần e.poisonPool còn lại, làm mới e.poisonTimer = duration
    const extDur = baseDuration * (1 + (e.statusDurBonus || 0));
    const addedPool = Math.max(0, dps * extDur);
    e.poisonPool = Math.min(9999999, (e.poisonPool || 0) + addedPool);
    e.poisonTimer = Math.max(e.poisonTimer || 0, extDur);
    e.poisonDps = e.poisonTimer > 0 ? (e.poisonPool / e.poisonTimer) : 0;
    e.poisonStacks = Math.min(99, (e.poisonStacks || 0) + 1);
    if (!e.poisonTick || e.poisonTick <= 0) e.poisonTick = 0.5;
    if (skillId) e.poisonSourceId = skillId;
  }

  _getEffectiveHp(e) {
    if (!e || e.isDummy) return e ? e.hp : 0;
    // Tính thời gian còn lại trước khi quái chạm cổng (trừ 0.6s đệm an toàn để không lọt cổng)
    const effSpeed = Math.max(1, (e.speed || 0) * (1 - (e.slowPct || 0)));
    const remainDist = Math.max(0, (this.totalPathLength || 0) - (e.dist || 0));
    const safeTimeToExit = (this.totalPathLength > 0 && e.speed > 0)
      ? Math.max(0, (remainDist / effSpeed) - 0.6)
      : Infinity;
    let poisonRem = 0;
    if (e.poisonTimer > 0 && (e.poisonPool || 0) > 0) {
      const poisonRatio = Number.isFinite(safeTimeToExit)
        ? Math.min(1, safeTimeToExit / e.poisonTimer)
        : 1;
      poisonRem = e.poisonPool * (1 + (e.poisonAmp || 0)) * poisonRatio;
    }
    let inFlightRaw = 0;
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i];
      if (!p || p.targetId !== e.id || p.isShard) continue;
      const t = TALISMAN_MAP[p.talismanId];
      const hitCount = Math.max(1, Number(t?.hitCount || 1));
      inFlightRaw += (p.damage || 0) * hitCount;
      // Cộng luôn phần độc mà viên đạn đang bay tới sẽ gây ra nếu trúng đích
      if (t?.poisonDps > 0 && t?.poisonDuration > 0) {
        const pLv = p.lv || 1;
        inFlightRaw += t.poisonDps * (1 + (pLv - 1) * 0.08) * t.poisonDuration * (1 + (e.statusDurBonus || 0));
      }
    }
    const effArmor = Math.max(0, Math.min(0.75, (e.armor || 0) - (e.armorBreakPct || 0)));
    const vulnMult = 1 + (e.dmgTakenAmp || 0);
    const estIncoming = (poisonRem + inFlightRaw) * (1 - effArmor) * vulnMult;
    return e.hp - estIncoming;
  }

  _pickSmartTarget(candidates) {
    if (!candidates || candidates.length === 0) return null;
    if (this.trainingMode) return candidates[0];
    // Ưu tiên mục tiêu xa nhất chưa chắc chắn chết bởi độc rút hoặc đạn đang bay tới
    for (const e of candidates) {
      if (this._getEffectiveHp(e) > 0) return e;
    }
    return candidates[0];
  }

  _damageEnemy(e, amount, color, isDot = false, attackElement = null, sourceSkillId = null, isPoisonTick = false) {
    const sEquip = sourceSkillId ? this._getSkillEquip(sourceSkillId) : null;
    // Khắc hệ Ngũ Hành chuẩn VLTK1: khắc +30%, bị khắc -15%
    const isCounter = attackElement && ELEMENT_COUNTER[attackElement] === e.element;
    const isCountered = attackElement && ELEMENT_COUNTER[e.element] === attackElement;
    const counterMult = isCounter ? 1.30 : (isCountered ? 0.85 : 1.0);
    // Kháng hiệu lực (trần 75% chuẩn VLTK1) sau Phá Giáp & Xuyên Kháng
    const effArmor = Math.max(0, Math.min(0.75, (e.armor || 0) - (e.armorBreakPct || 0) - (sEquip?.armorPenPct || this.equipStats?.armorPenPct || 0)));
    const vulnMult = 1 + (e.dmgTakenAmp || 0);
    const bossMult = e.isBoss ? (1 + (sEquip?.bossDmgPct || 0)) : 1;
    const dmg = Math.max(1, Math.round(amount * counterMult * (1 - effArmor) * vulnMult * bossMult));
    if (!isDot && sEquip?.stunChancePct && Math.random() < sEquip.stunChancePct) {
      e.slowTimer = Math.max(e.slowTimer || 0, 0.8);
      e.slowPct = Math.max(e.slowPct || 0, 0.85);
    }
    e.hp -= dmg;
    if (sourceSkillId) {
      this.damageBySkill[sourceSkillId] = (this.damageBySkill[sourceSkillId] || 0) + dmg;
      this._uiDirty = true;
    }
    if (!isDot) e.hitFlash = 0.05;
    if (isPoisonTick) {
      // Gom hiển thị rút độc: chỉ giữ 1 con số độc duy nhất trên mỗi mục tiêu mỗi nhịp 0.5s
      this.floatingTexts = this.floatingTexts.filter(ft => !(ft.poisonOwnerId === e.id));
      this.floatingTexts.push({
        x: e.x,
        y: e.y - e.radius - 14,
        text: `☠ ${dmg.toLocaleString('vi-VN')}`,
        color: '#78ff82',
        life: 0.65,
        maxLife: 0.65,
        vy: -24,
        size: 12,
        poisonOwnerId: e.id
      });
    } else {
      this.floatingTexts.push({
        x: e.x + (Math.random() - 0.5) * 18,
        y: e.y - e.radius - 6,
        text: isCounter ? `${dmg}!` : `${dmg}`,
        color: isCounter ? '#ffe066' : (isDot ? '#7aff87' : color),
        life: 0.55,
        maxLife: 0.55,
        vy: -34,
        size: isCounter ? 14 : (isDot ? 11 : 13)
      });
    }
  }

  _onEnemyKilled(index) {
    const e = this.enemies[index];
    this.sp += e.spReward;
    this.totalKills++;
    this._addToast(e.x, e.y - 16, `+${e.spReward} SP`, '#ffe066');
    this.enemies.splice(index, 1);
    this._emitUI();
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // 1. Background u tối Võ Lâm + Đường đi
    this._drawMap(ctx);

    // 2. Bẫy trên đường (Traps)
    this._drawTraps(ctx);

    // 3. Bàn cờ 3x5
    this._drawBoard(ctx);

    // 4. Quái / Boss
    this._drawEnemies(ctx);

    // 5. Đạn bay 360 độ
    this._drawProjectiles(ctx);

    // 6. VFX chồng lớp
    this._drawVFX(ctx);

    // 7. Mảnh vỡ 4 hướng
    this._drawShards(ctx);

    // 8. Chữ sát thương & hiệu ứng hợp thành
    this._drawFloatingTexts(ctx);

    // 9. Kéo thả Phù
    this._drawDragGhost(ctx);
  }

  _drawMap(ctx) {
    const cacheKey = `${this.trainingMode ? 1 : 0}_${this.bossChallengeTier > 0 ? 1 : 0}_${this.assets.bg ? 1 : 0}`;
    if (typeof document !== 'undefined') {
      if (this._staticMapCanvas && this._staticMapKey === cacheKey) {
        ctx.drawImage(this._staticMapCanvas, 0, 0);
        return;
      }
      const off = document.createElement('canvas');
      off.width = CANVAS_W;
      off.height = CANVAS_H;
      const octx = off.getContext('2d');
      this._renderStaticMap(octx);
      this._staticMapCanvas = off;
      this._staticMapKey = cacheKey;
      ctx.drawImage(off, 0, 0);
      return;
    }
    this._renderStaticMap(ctx);
  }

  _renderStaticMap(ctx) {
    if (this.assets.bg) {
      const img = this.assets.bg;
      const scale = Math.max(CANVAS_W / img.width, CANVAS_H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (CANVAS_W - dw) / 2, (CANVAS_H - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = '#0d1014';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    // Lớp phủ u tối + vignette cổ trang
    const grad = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, 120, CANVAS_W / 2, CANVAS_H / 2, 460);
    grad.addColorStop(0, 'rgba(10, 14, 18, 0.56)');
    grad.addColorStop(1, 'rgba(4, 6, 9, 0.88)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    if (this.trainingMode) return;
    if (this.bossChallengeTier > 0) {
      this._drawPortal(ctx, CANVAS_W / 2, 56, '#ff5470', 'BOSS');
      return;
    }

    // Đường đi của quái
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Viền ngoài phát sáng nhẹ
    ctx.strokeStyle = 'rgba(85, 110, 125, 0.35)';
    ctx.lineWidth = 42;
    ctx.beginPath();
    WAYPOINTS.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.stroke();

    // Mặt đường đá tối
    ctx.strokeStyle = 'rgba(18, 22, 28, 0.92)';
    ctx.lineWidth = 34;
    ctx.stroke();

    // Đường chỉ dẫn giữa
    ctx.setLineDash([8, 10]);
    ctx.strokeStyle = 'rgba(140, 180, 200, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Cổng Spawn (Trái dưới) & Cổng Đích (Phải dưới)
    this._drawPortal(ctx, WAYPOINTS[0].x, WAYPOINTS[0].y, '#38f2d7', 'XUẤT');
    this._drawPortal(ctx, WAYPOINTS[3].x, WAYPOINTS[3].y, '#ff5470', 'CỔNG');
  }

  _drawPortal(ctx, x, y, color, label) {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 2, x, y, 24);
    g.addColorStop(0, '#05070a');
    g.addColorStop(0.65, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e8f4f8';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 32);
    ctx.restore();
  }

  _drawTraps(ctx) {
    if (this.teleportPortals && this.teleportPortals.length > 0) {
      const nowSec = performance.now() / 1000;
      for (const pt of this.teleportPortals) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(nowSec * 3.5);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 1.5);
        ctx.stroke();
        ctx.fillStyle = 'rgba(168, 85, 247, 0.28)';
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const trap of this.traps) {
      const t = TALISMAN_MAP[trap.talismanId];
      const asset = this.assets.talismans[t.id];
      if (trap.burning && trap.groundSheet) {
        const frame = Math.floor(trap.burnElapsed * trap.groundSheet.fps) % trap.groundSheet.frames;
        drawSpriteFrame(ctx, trap.groundSheet, frame, trap.x, trap.y, trap.groundSize || 78, 1.0);
      } else if (trap.burning && asset?.collision) {
        const total = asset.collision.frames;
        const baseFrame = Math.floor(trap.burnElapsed * asset.collision.fps);
        const mainSize = t.collisionSize || 112;
        const sideSize = Math.round(mainSize * 0.82);

        // Chồng 3 lớp lửa trái - phải - giữa cho bẫy cháy rực rỡ (sát thương vẫn giữ 1 nhịp / 500ms)
        drawSpriteFrame(ctx, asset.collision, (baseFrame + 6) % total, trap.x - 16, trap.y + 4, sideSize, 0.85);
        drawSpriteFrame(ctx, asset.collision, (baseFrame + 13) % total, trap.x + 16, trap.y - 4, sideSize, 0.85);
        drawSpriteFrame(ctx, asset.collision, baseFrame % total, trap.x, trap.y, mainSize, 1.0);
      } else if (asset?.trapAnim) {
        const frame = Math.floor(trap.elapsed * asset.trapAnim.fps) % asset.trapAnim.frames;
        drawSpriteFrame(ctx, asset.trapAnim, frame, trap.x, trap.y, t.trapSize || 48, 1.0);
      } else {
        ctx.strokeStyle = t.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(trap.x, trap.y, trap.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _drawBoard(ctx) {
    // Khung nền bàn cờ (ẩn khung 3x5 khi đang ở Phòng Tập hình _|_)
    if (!this.trainingMode && this.bossChallengeTier <= 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(12, 16, 22, 0.78)';
      ctx.strokeStyle = 'rgba(96, 130, 150, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(BOARD_X - 14, BOARD_Y - 14, BOARD_W + 28, BOARD_H + 28, 16);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const dragFrom = this.dragState ? this.slots[this.dragState.fromIndex] : null;

    for (const slot of this.slots) {
      if (this.trainingMode && !TRAINING_ACTIVE_SLOTS.has(slot.index)) continue;
      if (this.bossChallengeTier > 0 && !BOSS_ACTIVE_SLOTS.has(slot.index)) continue;
      const isValidMergeTarget =
        dragFrom &&
        slot.index !== dragFrom.index &&
        slot.talismanId === dragFrom.talismanId &&
        slot.pip === dragFrom.pip &&
        dragFrom.pip < 7;

      const rx = slot.x - SLOT_SIZE / 2;
      const ry = slot.y - SLOT_SIZE / 2;

      ctx.save();
      const isSelected = this.selectedSlotIndex === slot.index;
      ctx.fillStyle = 'rgba(20, 26, 34, 0.92)';
      ctx.strokeStyle = isValidMergeTarget ? '#ffe066' : (isSelected ? '#38f2d7' : 'rgba(72, 92, 108, 0.45)');
      ctx.lineWidth = (isValidMergeTarget || isSelected) ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.roundRect(rx, ry, SLOT_SIZE, SLOT_SIZE, 10);
      ctx.fill();
      ctx.stroke();

      if (slot.talismanId && (!this.dragState || this.dragState.fromIndex !== slot.index)) {
        this._drawDiceInSlot(ctx, slot.x, slot.y, slot.talismanId, slot.pip, slot.pulse, slot.buffDmgBonus > 0 || slot.buffSpeedBonus > 0);
        // Hiệu ứng buff_team bay quanh Dice (tối đa 4 buff chồng lên cùng quay quanh 4 góc)
        if (slot.buffTeamSheets && slot.buffTeamSheets.length > 0) {
          const nowSec = performance.now() / 1000;
          const cnt = slot.buffTeamSheets.length;
          slot.buffTeamSheets.forEach((bSheet, k) => {
            const frame = Math.floor(nowSec * bSheet.fps) % bSheet.frames;
            const ang = nowSec * 2.6 + (k / cnt) * Math.PI * 2;
            const bx = slot.x + Math.cos(ang) * 24;
            const by = slot.y + Math.sin(ang) * 24;
            drawSpriteFrame(ctx, bSheet, frame, bx, by, 22, 0.95);
          });
        }
        // Vẽ các luân xoay quanh Dice cho Mộc 07
        if (slot.orbitCount > 0) {
          const t = TALISMAN_MAP[slot.talismanId];
          const asset = this.assets.talismans[slot.talismanId];
          if (asset?.orbitSheet) {
            const nowSec = performance.now() / 1000;
            const frame = Math.floor(nowSec * asset.orbitSheet.fps) % asset.orbitSheet.frames;
            for (let k = 0; k < slot.orbitCount; k++) {
              const ang = nowSec * 2.6 + (k / slot.orbitCount) * Math.PI * 2;
              const ox = slot.x + Math.cos(ang) * 28;
              const oy = slot.y + Math.sin(ang) * 28;
              drawSpriteFrame(ctx, asset.orbitSheet, frame, ox, oy, t?.orbitSize || 16, 1.0);
            }
          }
        }
      }
      ctx.restore();
    }

    // Vòng hợp thành
    for (const mr of this.mergeRings) {
      const t = 1 - mr.life / mr.maxLife;
      const r = mr.r + (mr.maxR - mr.r) * t;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t);
      ctx.strokeStyle = mr.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(mr.x, mr.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawDiceInSlot(ctx, x, y, talismanId, pip, pulse = 0, isBuffed = false) {
    const t = TALISMAN_MAP[talismanId];
    const asset = this.assets.talismans[talismanId];
    const scale = pulse > 0.65
      ? 1 - ((pulse - 0.65) / 0.35) * 0.12
      : 1 + (pulse / 0.65) * 0.14;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Hào quang ngũ hành quanh viên Phù (nhẹ, không tạo Gradient mỗi frame)
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = t.color;
    ctx.beginPath();
    ctx.arc(0, 0, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Viền viên xúc xắc (viền vàng sáng nếu đang được Kim Buff)
    ctx.fillStyle = '#141b24';
    ctx.strokeStyle = isBuffed ? '#fff176' : t.border;
    ctx.lineWidth = isBuffed ? 2.6 : 2;
    ctx.beginPath();
    ctx.roundRect(-24, -24, 48, 48, 9);
    ctx.fill();
    ctx.stroke();

    // Icon võ lâm bên trong
    if (asset?.icon) {
      const cols = t.iconGrid?.cols || 1;
      const fw = asset.icon.width / cols;
      const fh = asset.icon.height;
      ctx.globalAlpha = 0.85;
      ctx.drawImage(asset.icon, 0, 0, fw, fh, -16, -16, 32, 32);
      ctx.globalAlpha = 1;
    }

    // Chấm sao (Pip 1-6 hoặc ★ 7) kiểu Random Dice
    this._drawPips(ctx, pip, t.color);
    ctx.restore();
  }

  _drawPips(ctx, pip, color) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#070b10';
    ctx.lineWidth = 2;

    if (pip >= 7) {
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText('★', 0, 1);
      ctx.fillText('★', 0, 1);
      ctx.restore();
      return;
    }

    const coords = {
      1: [[0, 0]],
      2: [[-10, -10], [10, 10]],
      3: [[-11, -11], [0, 0], [11, 11]],
      4: [[-10, -10], [10, -10], [-10, 10], [10, 10]],
      5: [[-11, -11], [11, -11], [0, 0], [-11, 11], [11, 11]],
      6: [[-10, -12], [10, -12], [-10, 0], [10, 0], [-10, 12], [10, 12]]
    };

    const pts = coords[pip] || coords[1];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();
  }

  _drawEnemies(ctx) {
    for (const e of this.enemies) {
      ctx.save();
      if (e.isDummy) {
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.beginPath();
        ctx.ellipse(e.x, e.y + 34, 28, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        if (e.hitFlash > 0 && this.assets.trainingDummyHit) {
          const sheet = this.assets.trainingDummyHit;
          const frame = Math.floor((e.dummyAnimElapsed || 0) * sheet.fps) % sheet.canvases.length;
          drawSpriteFrame(ctx, sheet, frame, e.x, e.y, 78, 1);
        } else if (this.assets.trainingDummyIdle) {
          ctx.drawImage(this.assets.trainingDummyIdle, e.x - 32, e.y - 40, 64, 78);
        }
        if (e.poisonTimer > 0 && (e.poisonPool || 0) > 0 && this.assets.poisonEffect) {
          const ps = this.assets.poisonEffect;
          if (ps.frames > 0 && ps.fps > 0) {
            const pFrame = Math.floor((performance.now() / 1000) * ps.fps) % ps.frames;
            drawSpriteFrame(ctx, ps, pFrame, e.x, e.y, 48, 0.6);
          }
        }
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CỘT TẬP LUYỆN', e.x, e.y + 48);
        if (e.poisonTimer > 0 && (e.poisonPool || 0) > 0) {
          ctx.fillStyle = '#78ff82';
          ctx.font = 'bold 10px system-ui, sans-serif';
          ctx.fillText(`Độc: ${Math.round(e.poisonPool).toLocaleString('vi-VN')} (${e.poisonTimer.toFixed(1)}s)`, e.x, e.y + 62);
        }
        if (e.latchStacksMap) {
          const entries = Object.values(e.latchStacksMap);
          if (entries.length > 0) {
            const top = entries.reduce((a, b) => (b.count > a.count ? b : a), entries[0]);
            const yOff = (e.poisonTimer > 0 && (e.poisonPool || 0) > 0) ? 75 : 62;
            ctx.fillStyle = '#34d399';
            ctx.font = 'bold 10px system-ui, sans-serif';
            ctx.fillText(`Ấn ký: ${top.count}/${top.maxCount}`, e.x, e.y + yOff);
          }
        }
        if (e.debuffs && e.debuffs.length > 0) {
          ctx.fillStyle = '#ffd54f';
          ctx.font = 'bold 9.5px system-ui, sans-serif';
          ctx.fillText(`Debuff: ${e.debuffs.map(d => d.name || 'Suy yếu').slice(0, 2).join(', ')}`, e.x, e.y - 46);
        }
        ctx.restore();
        continue;
      }

      // Bóng
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.ellipse(e.x, e.y + e.radius + 4, e.radius * 0.85, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Thân quái / Boss + ảnh Ngũ Hành / Boss vừa khít bên trong viền
      ctx.fillStyle = e.isBoss ? '#591628' : '#2c2233';
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
      ctx.fill();

      const bossLogo = (e.bossTier >= 3 || this.wave >= 15)
        ? (this.assets.bossHoangKimImg || this.assets.bossTinhAnhImg || this.assets.bossImg)
        : ((e.bossTier === 2 || this.wave >= 10) ? (this.assets.bossTinhAnhImg || this.assets.bossImg) : this.assets.bossImg);
      const bodyImg = e.isBoss ? (bossLogo || this.assets.elements?.[e.element]) : this.assets.elements?.[e.element];
      if (bodyImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(e.x, e.y, Math.max(1, e.radius - 1), 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(bodyImg, e.x - e.radius, e.y - e.radius, e.radius * 2, e.radius * 2);
        ctx.restore();
      } else {
        ctx.fillStyle = e.isBoss ? '#ffd6de' : '#d8cce0';
        ctx.font = `bold ${e.isBoss ? 11 : 9}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.isBoss ? 'BOSS' : 'QUÁI', e.x, e.y);
      }

      if (e.hitFlash > 0) {
        ctx.fillStyle = 'rgba(230, 251, 255, 0.25)';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = e.slowTimer > 0 ? '#4de1ff' : (e.poisonTimer > 0 ? '#6eff7a' : (e.isBoss ? '#ff4d6d' : '#9e7bb5'));
      ctx.lineWidth = e.isBoss ? 3 : 2;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
      ctx.stroke();

      // Vòng hiệu ứng trạng thái lên Quái & Boss (Độc / Băng / Phá Giáp)
      if (e.poisonTimer > 0 || e.slowTimer > 0 || e.debuffTimer > 0) {
        ctx.save();
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = e.poisonTimer > 0 ? 'rgba(110,255,122,0.8)' : (e.slowTimer > 0 ? 'rgba(87,242,255,0.85)' : 'rgba(255,213,79,0.85)');
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Thanh máu + Icon Ngũ Hành đặt ngay bên trái thanh máu cho dễ nhìn
      const bw = e.isBoss ? 48 : 30;
      const bh = 5;
      const bx = e.x - bw / 2;
      const by = e.y - e.radius - 10;
      const elemImg = this.assets.elements?.[e.element];
      if (elemImg) {
        const iconS = e.isBoss ? 18 : 14;
        ctx.drawImage(elemImg, bx - iconS - 4, by + bh / 2 - iconS / 2, iconS, iconS);
      }

      // Hiệu ứng Độc bám ở tâm quái (làm mờ nhẹ 65%)
      if (e.poisonTimer > 0 && this.assets.poisonEffect) {
        const ps = this.assets.poisonEffect;
        const pFrame = Math.floor((performance.now() / 1000) * ps.fps) % ps.frames;
        drawSpriteFrame(ctx, ps, pFrame, e.x, e.y, e.isBoss ? 52 : 34, 0.65);
      }

      ctx.fillStyle = '#120d14';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = e.isBoss ? '#ff3b5c' : '#e64949';
      ctx.fillRect(bx, by, bw * Math.max(0, e.hp / e.maxHp), bh);
      if (e.latchStacksMap) {
        const entries = Object.values(e.latchStacksMap);
        if (entries.length > 0) {
          const top = entries.reduce((a, b) => (b.count > a.count ? b : a), entries[0]);
          if (top.count >= 2) {
            ctx.fillStyle = '#34d399';
            ctx.font = 'bold 9.5px system-ui, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`×${top.count}`, bx + bw + 4, by + bh);
          }
        }
      }
      ctx.restore();

      // Vẽ hiệu ứng cast_collision bay trên đầu quái/Boss phía trên thanh máu (chồng nhiều buff quay quanh)
      if (e.debuffs && e.debuffs.length > 0) {
        const active = e.debuffs.filter(d => d.sheet);
        const cnt = active.length;
        const nowSec = performance.now() / 1000;
        active.forEach((db, idx) => {
          const frame = Math.floor(db.elapsed * db.sheet.fps) % db.sheet.frames;
          const ox = cnt === 1 ? 0 : Math.cos(nowSec * 3.2 + (idx / cnt) * Math.PI * 2) * (e.isBoss ? 14 : 10);
          const oy = cnt === 1 ? 0 : Math.sin(nowSec * 3.2 + (idx / cnt) * Math.PI * 2) * 4;
          drawSpriteFrame(ctx, db.sheet, frame, e.x + ox, by - 14 + oy, e.isBoss ? 28 : 22, 0.95);
        });
      } else if (e.debuffTimer > 0 && e.debuffSheet) {
        const frame = Math.floor(e.debuffElapsed * e.debuffSheet.fps) % e.debuffSheet.frames;
        drawSpriteFrame(ctx, e.debuffSheet, frame, e.x, e.y - e.radius - 18, e.isBoss ? 34 : 24, 1.0);
      }
    }
  }

  _drawProjectiles(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.projectiles) {
      const t = TALISMAN_MAP[p.talismanId];
      const asset = this.assets.talismans[p.talismanId];
      if (asset?.projectileSheet) {
        const sheet = asset.projectileSheet;
        const frame = Math.floor(p.age * sheet.fps) % sheet.frames;
        const spin = p.isBoomerang ? (p.age * 14) : (t.projectile?.noRotate ? 0 : p.angle);
        ctx.save();
        ctx.translate(p.x, p.y);
        if (spin !== 0) ctx.rotate(spin);
        const boomMult = p.isBoomerang ? (p.boomScale ?? 1.0) : 1.0;
        drawSpriteFrame(ctx, sheet, frame, 0, 0, (p.customSize || t.projectileSize || 46) * boomMult, 1.0);
        ctx.restore();
      } else {
        let projImg = asset?.projectile?.img || null;
        let projFrames = asset?.projectileFrames || [];
        let projMaxDim = asset?.projectileMaxDim || 0;

        if (p.buffWave && asset?.buffWaves) {
          projImg = asset.buffWaves.img;
          projFrames = asset.buffWaves.frames;
          projMaxDim = asset.buffWaves.maxDim;
        } else if (p.variantIndex >= 0 && asset?.projectileVariants?.[p.variantIndex]) {
          const v = asset.projectileVariants[p.variantIndex];
          if (v.isSheet && v.sheet) {
            const frame = Math.floor(p.age * v.sheet.fps) % v.sheet.frames;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle + (v.rotateOffset || 0));
            drawSpriteFrame(ctx, v.sheet, frame, 0, 0, p.customSize || t.projectileSize || 34, 1.0);
            ctx.restore();
            continue;
          }
          projImg = v.img;
          projFrames = v.frames;
          projMaxDim = v.maxDim;
        }

        if (projImg && projFrames.length > 0) {
          const total = projFrames.length;
          const flipX = (t.mirrorHalf === 'use_left' && Math.cos(p.angle) > 0) ||
                        (t.mirrorHalf === 'use_right' && Math.cos(p.angle) < 0);
          const drawAngle = flipX ? (Math.PI - p.angle) : p.angle;
          const useTopFallback = (t.fallbackTopAngle != null) && (Math.sin(drawAngle) < -0.72);
          const frameAngle = useTopFallback ? t.fallbackTopAngle : drawAngle;
          const frameIdx = (flipX || useTopFallback) ? getDirectionFrame(frameAngle, total) : (p.frameIndex % total);
          const f = projFrames[frameIdx % total];
          const maxD = t.perFrameScale ? Math.max(f.sw, f.sh, 1) : (projMaxDim || Math.max(f.sw, f.sh, 1));
          const targetS = p.customSize || t.projectileSize || 48;
          const scale = targetS / maxD;
          const dw = f.sw * scale;
          const dh = f.sh * scale;

          // Chỉ bù góc dư khi số hướng <= 24 hoặc khi dùng góc thay thế (fallbackTopAngle)
          const residual = useTopFallback
            ? normalizeAngle(drawAngle - t.fallbackTopAngle)
            : (total <= 24 ? normalizeAngle(drawAngle - (Math.PI / 2 + (frameIdx / total) * Math.PI * 2)) : 0);

          ctx.save();
          if (p.targetLost) ctx.globalAlpha = Math.max(0, p.life / 0.35);
          ctx.translate(p.x, p.y);
          if (flipX) ctx.scale(-1, 1);
          if (residual !== 0) ctx.rotate(residual);
          ctx.drawImage(projImg, f.sx, f.sy, f.sw, f.sh, -dw / 2, -dh / 2, dw, dh);
          ctx.restore();
        } else {
          ctx.fillStyle = t.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  _drawVFX(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const le of this.latchedEffects) {
      if (le.sheet) {
        const frame = Math.floor(le.elapsed * le.sheet.fps) % le.sheet.frames;
        if (le.crispContrast) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.filter = 'contrast(1.4) brightness(0.85)';
          drawSpriteFrame(ctx, le.sheet, frame, le.x, le.y, le.targetSize || 54, 1.0);
          ctx.restore();
        } else {
          drawSpriteFrame(ctx, le.sheet, frame, le.x, le.y, le.targetSize || 54, 1.0);
        }
      }
      if (le.sheet2) {
        const frame2 = Math.floor(le.elapsed * le.sheet2.fps) % le.sheet2.frames;
        drawSpriteFrame(ctx, le.sheet2, frame2, le.x, le.y - 10, le.targetSize2 || 38, 1.0);
      }
      if (le.centerCollision) {
        const frameC = Math.floor(le.elapsed * le.centerCollision.fps) % le.centerCollision.frames;
        drawSpriteFrame(ctx, le.centerCollision, frameC, le.x, le.y, le.centerCollisionSize || 30, 1.0);
      }
    }
    for (const fx of this.vfx) {
      const progress = fx.elapsed / fx.duration;
      const total = fx.sheet.frames;
      const frame = fx.frameCount != null
        ? (fx.startFrame || 0) + Math.min(fx.frameCount - 1, Math.floor(progress * fx.frameCount))
        : (fx.loop
          ? Math.floor(fx.elapsed * fx.sheet.fps) % total
          : Math.min(total - 1, Math.floor(progress * total)));
      if (fx.spin || fx.angle != null) {
        ctx.save();
        ctx.translate(fx.x, fx.y);
        ctx.rotate(fx.spin ? fx.elapsed * 12 : fx.angle);
        drawSpriteFrame(ctx, fx.sheet, frame, 0, 0, fx.targetSize || 48, 1.0);
        ctx.restore();
      } else {
        drawSpriteFrame(ctx, fx.sheet, frame, fx.x, fx.y, fx.targetSize || 48, 1.0);
      }
    }
    ctx.restore();
  }

  _drawShards(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.shards) {
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, -4);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-6, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  _drawFloatingTexts(ctx) {
    ctx.save();
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = `bold ${ft.size}px system-ui, sans-serif`;
      ctx.strokeStyle = 'rgba(0,0,0,0.85)';
      ctx.lineWidth = 3;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }

  _drawDragGhost(ctx) {
    if (!this.dragState) return;
    const fromSlot = this.slots[this.dragState.fromIndex];
    if (!fromSlot || !fromSlot.talismanId) return;
    ctx.save();
    ctx.globalAlpha = 0.88;
    this._drawDiceInSlot(ctx, this.dragState.x, this.dragState.y, fromSlot.talismanId, fromSlot.pip, 0.15);
    ctx.restore();
  }
}
