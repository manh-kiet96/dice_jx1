1/ Bước 1: Chuẩn hóa hệ thống Ngũ Hành (elements) và Vị trí trang bị (slots)
Mục đích: Trong JX1, trang bị gắn chặt với Ngũ Hành và vị trí mặc.
Cách hoạt động:
Mình bổ sung 5 hệ với hiệu ứng đặc trưng phù hợp game thủ trụ: Kim (trừ giáp), Mộc (độc sát rút máu theo thời gian), Thủy (làm chậm quái), Hỏa (thiêu đốt lan), Thổ (gây choáng/thọ thương).
Bước 2: Mở rộng Dòng Hiện (castMainStats)
Chi tiết thêm mới:
physDmgFlat & elementDmgFlat: Sát thương cộng thẳng (giúp giai đoạn đầu game dễ cân bằng trước khi % sát thương phát huy tác dụng ở cuối game).
rangePct: Cực kỳ quan trọng trong game thủ trụ, giúp trụ/nhân vật đánh xa hơn và bao quát bàn cờ tốt hơn (dòng đặc biệt cho các món cấp 3 của hệ buff)
Bước 3: Mở rộng Dòng Ẩn (castHiddenStats)
Mục đích: Đây là "linh hồn" của đồ JX1. Vì không dùng Máu/Mana/Kháng nên các dòng ẩn sẽ tập trung vào khống chế quái (CC) và phá phòng thủ.
Chi tiết thêm mới:
poisonDmgTick, slowPct, burnDmgPct, stunChancePct: Hoàn thiện bộ hiệu ứng cho đủ 4 nguyên tố (Độc, Băng, Hỏa, Lôi).
ignoreDodgePct: Dùng để khắc chế các loại quái tốc độ cao hoặc quái có khả năng né đòn ở ải sau.
bossDmgPct: Dòng chuyên trị khi đánh Boss Hoàng Kim.
skillLevelBonus (Kỹ năng vốn có +1-3 (tỷ lệ cực hiến): Dòng huyền thoại của JX1. Mình gắn thêm cờ "noScale": true và "minRarity": 3 để đảm bảo nó không bị nhân lên 2.45 lần theo statMult của đồ Hoàng Kim (chỉ rớt ở đồ Tím và Hoàng Kim, cộng cố định +1 cấp kỹ năng).
=> ví dụ: nếu nhắc đối (lôi sát -[Thổ], Băng sát [Thủy,Kim],... nhớ thêm hệ vào để người chơi biết là không hỗ trợ cho hệ của mình mặc dù vũ khí thích hợp nhưng dòng ngãu nhiên không thích hơn nhé.
Bước 5: Lưu ý khi viết hàm Roll chỉ số (Code Logic)Khi bạn đọc file JSON này để sinh ngẫu nhiên trang bị trong code:Kiểm tra thuộc tính "noScale": true. Nếu có, giữ nguyên giá trị base (ví dụ: +1 cấp kỹ năng), không nhân với statMult và rollRangeMultiplier.Đối với các dòng còn lại, áp dụng công thức chuẩn:$$\text{Giá trị cuối} = \text{base} \times \text{statMult} \times \text{random}(\text{min}, \text{max})$$Khi kiểm tra nguHanhActivation, nếu tổng số hệ khác nhau trên (Kỹ năng Công + 4 món cast) đạt đúng 5/5, kích hoạt thêm fullSetBonus (+15% sát thương và +5% giảm hồi chiêu) để khuyến khích người chơi phối đồ chuẩn Ngũ Hành.

BẢNG CẤU HÌNH:
{
  "_comment": "Cấu hình Trang Bị, Chỉ Số Max & Tỷ Lệ Rớt — Võ Lâm Bàn Cờ (JX1 Dice)",
  "rarities": [
    { "id": 1, "name": "Bậc 1 (Trắng / Lục)", "color": "#4ade80", "statMult": 1.0, "castLines": 3, "castHiddenLines": 0, "buffLines": 3 },
    { "id": 2, "name": "Bậc 2 (Lam)", "color": "#60a5fa", "statMult": 1.45, "castLines": 3, "castHiddenLines": 2, "buffLines": 4 },
    { "id": 3, "name": "Bậc 3 (Tím)", "color": "#c084fc", "statMult": 1.95, "castLines": 3, "castHiddenLines": 3, "buffLines": 5 },
    { "id": 4, "name": "Hoàng Kim", "color": "#fbbf24", "statMult": 2.45, "castLines": 3, "castHiddenLines": 3, "buffLines": 5, "hasUniqueSkill": true }
  ],
  "rollRangeMultiplier": {
    "min": 0.85,
    "max": 1.15,
    "castMainMin": 0.90,
    "castMainMax": 1.15
  },
  "elements": [
    { "id": "kim", "name": "Kim", "counters": "moc", "statusEffect": "armorShred", "color": "#eab308" },
    { "id": "moc", "name": "Mộc", "counters": "tho", "statusEffect": "poison", "color": "#22c55e" },
    { "id": "thuy", "name": "Thủy", "counters": "hoa", "statusEffect": "slow", "color": "#38bdf8" },
    { "id": "hoa", "name": "Hỏa", "counters": "kim", "statusEffect": "burn", "color": "#ef4444" },
    { "id": "tho", "name": "Thổ", "counters": "thuy", "statusEffect": "stun", "color": "#a8a29e" }
  ],
  "slots": [
    { "key": "weapon", "name": "Vũ Khí", "roles": ["cast"], "primaryStat": "dmgPct" },
    { "key": "ring", "name": "Nhẫn", "roles": ["cast"], "primaryStat": "cdrPct" },
    { "key": "bracelet", "name": "Vòng Tay", "roles": ["buff"], "primaryStat": "buffPowerPct" },
    { "key": "jade", "name": "Ngọc Bội", "roles": ["cast", "buff"], "primaryStat": "critDmgPct", "buffPrimaryStat": "buffDurSec" },
    { "key": "pendant", "name": "Dây Chuyền", "roles": ["cast", "buff"], "primaryStat": "spdPct", "buffPrimaryStat": "spdPct" }
  ],
  "skillSlots": {
    "cast": ["weapon", "ring", "jade", "pendant"],
    "buff": ["bracelet", "jade", "pendant"]
  },
  "castMainStats": [
    { "key": "dmgPct", "label": "Sát thương (Tất cả hệ)", "unit": "%", "baseWeapon": 11, "baseOther": 6 },
    { "key": "dmgFlat", "label": "Sát thương cộng thêm", "unit": "", "baseWeapon": 25, "baseOther": 12 },
    { "key": "spdPct", "label": "Tốc độ xuất chiêu", "unit": "%", "basePendant": 9, "baseOther": 4 },
    { "key": "cdrPct", "label": "Giảm thời gian hồi chiêu", "unit": "%", "baseAll": 3.5 },
    { "key": "rangePct", "label": "Phạm vi thi triển chiêu thức", "unit": "%", "baseAll": 6 }
  ],
  "castHiddenStats": [
    { "key": "critPct", "label": "Tỷ lệ chí mạng", "unit": "%", "base": 5 },
    { "key": "critDmgPct", "label": "Sát thương chí mạng", "unit": "%", "base": 18 },
    { "key": "poisonDmgTick", "label": "Độc sát mỗi giây [Hệ Mộc]", "unit": "", "base": 14 },
    { "key": "poisonDurSec", "label": "Thời gian trúng độc [Độc sát]", "unit": "s", "base": 0.6 },
    { "key": "slowDurSec", "label": "Thời gian làm chậm [Băng sát - Hệ Thủy]", "unit": "s", "base": 0.5 },
    { "key": "slowPct", "label": "Tỷ lệ làm chậm [Băng sát]", "unit": "%", "base": 12 },
    { "key": "burnDmgPct", "label": "Sát thương thiêu đốt [Hỏa sát - Hệ Hỏa]", "unit": "%", "base": 8 },
    { "key": "lightningDurSec", "label": "Thời gian thọ thương [Lôi sát - Hệ Thổ]", "unit": "s", "base": 0.45 },
    { "key": "stunChancePct", "label": "Tỷ lệ gây choáng [Hệ Thổ / Kim]", "unit": "%", "base": 4 },
    { "key": "armorPenPct", "label": "Bỏ qua phòng thủ mục tiêu", "unit": "%", "base": 8 },
    { "key": "ignoreDodgePct", "label": "Chính xác (Bỏ qua né tránh quái)", "unit": "%", "base": 10 },
    { "key": "bossDmgPct", "label": "Sát thương lên Thủ Lĩnh (Boss)", "unit": "%", "base": 10 },
    { "key": "skillLevelBonus", "label": "Kỹ năng vốn có (Tất cả kỹ năng Công)", "unit": " cấp", "base": 1-3, "noScale": true, "minRarity": 3 }
  ],
  "buffStats": [
    { "key": "buffPowerPct", "label": "Hiệu lực Hỗ trợ", "unit": "%", "base": 9 },
    { "key": "spdPct", "label": "Tốc độ xuất chiêu Hỗ trợ", "unit": "%", "base": 7 },
    { "key": "cdrPct", "label": "Giảm thời gian hồi chiêu Hỗ trợ", "unit": "%", "base": 5 },
    { "key": "buffDurSec", "label": "Thời gian duy trì Hỗ trợ", "unit": "s", "base": 0.8 },
    { "key": "debuffAmpPct", "label": "Tăng hiệu quả giảm giáp quái", "unit": "%", "base": 6 },
    { "key": "auraRadiusPct", "label": "Phạm vi vòng sáng hỗ trợ (Aura)", "unit": "%", "base": 10 },
    { "key": "teamAtkSpdPct", "label": "Tăng tốc đánh cho đồng đội trong phạm vi", "unit": "%", "base": 5 },
    { "key": "goldOnKillPct", "label": "Tăng Ngân lượng rơi khi hạ quái", "unit": "%", "base": 4 }
  ],
  "hoangKimUniquePassives": [
    { "key": "doubleCastChance", "label": "Tỷ lệ xuất chiêu 2 lần liên tiếp", "unit": "%", "value": 12 },
    { "key": "executeBelowHp", "label": "Kết liễu quái thường dưới % máu", "unit": "%", "value": 8 },
    { "key": "chainLightning", "label": "Đòn chí mạng phóng tia sét lan 3 mục tiêu", "unit": "%", "value": 35 }
  ],
  "nguHanhActivation": {
    "rule": "5 hệ khác nhau (Kỹ năng Công = 1/5 + Vũ Khí, Nhẫn, Ngọc Bội, Dây Chuyền mang 4 hệ còn lại = 5/5)",
    "unlockThresholds": { "hiddenLine1": 3, "hiddenLine2": 4, "hiddenLine3": 5 },
    "fullSetBonus": { "allDmgPct": 15, "cdrPct": 5, "label": "Ngũ Hành Tương Sinh (Đủ 5 hệ)" }
  },
  "dropRates": {
    "stageClear": { "equipTier1": 0.15, "equipTier2": 0.10, "equipTier3": 0.03, "bookTier2": 0.01, "bookTier3": 0.005 },
    "bossNormal": { "equipTier1": 0.75, "equipTier2": 0.25 },
    "bossElite": { "equipTier2": 0.70, "equipTier3": 0.30, "bookTier2": 0.10 },
    "bossHoangKim": { "equipTier3": 0.65, "equipTier4HoangKim": 0.35, "bookTier3": 0.15 }
  }
}

=> LƯU Ý THAM KHẢO VÀ TÍNH TOÁN LOGIC ĐỂ PHÙ HỢP VỚI GAME NHÉ, VÀ CÁC DÒNG NÊN TÍNH TOÁN LOGIC TƯƠNG TÁC THÍCH HỢP VÀ ĐÃ TEST KỸ NHÉ. NHỮNG CÁI NÀO BẠN THẤY CHƯA HỌP LÝ THÌ BÁO VỚI MÌNH ĐỂ MÌNH CÙNG BẠN ĐƯA RA KẾT LUẬN CUỐI - vì trang bị danh cho buff không có kich hoạt ngũ hành nên bạn tính toán kỹ nhé. 