# KẾ HOẠCH TRIỂN KHAI DỰ ÁN (PLAN.md)
**Tên dự án (tạm gọi):** Võ Lâm — Bàn Cờ Thủ Trận (Web Game)  
**Thể loại:** Tower Defense + Merge (bàn cờ 3×5 giống Random Dice, phong cách cổ trang u ám võ lâm thủ ải).  
**Nền tảng:** Web Browser (HTML5 Canvas + TypeScript/JavaScript).

---

## 1. Tài liệu & Link tham khảo cho Antigravity
* **Tham khảo chỉ số, hệ, công thức cân bằng (không phải source code game gốc):**
  * Repository: `https://github.com/JackyKit123/randomdice.gg`
  * Mục đích: Tham khảo cấu trúc JSON thuộc tính, chỉ số sát thương theo cấp và công thức tính DPS/Merge.
* **Prototype VFX & Logic đã xây dựng:**
  * `test-16-huong-kiem-homing.html` — Tách tự động 16 hướng kiếm (BFS Auto-Slice), bắn bung hình quạt và bẻ lái bám mục tiêu.
  * `test-combo-4-hieu-ung.html` — Chuỗi hiệu ứng đè trung tâm Boss (`FX1 -> 50% -> FX2 -> 50% -> FX3`) và mảnh vỡ tỏa 4 hướng (`FX4`).

---

## 2. Sơ đồ tổng thể game (Cập nhật 3 Loại Skill Core)

```text
+-----------------------------------------------------------------------+
|                           WEB APPLICATION                             |
|    [UI Tabs: Bản đồ | Nhân vật | Cẩm nang | Luyện phù | Túi đồ ...]   |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                      GAME ENGINE (HTML5 Canvas)                       |
|                                                                       |
|  +-----------------------+     +-----------------------------------+  |
|  |   CORE LOOP (60fps)   |     |        STATE & DATA MANAGER       |  |
|  | - update(dt)          |<--->| - SP (Linh khí / Bạc)             |  |
|  | - render(ctx)         |     | - Wave / Boss HP / Lives          |  |
|  +-----------------------+     | - Deck (5 loại phù mang theo)     |  |
|              |                 +-----------------------------------+  |
|              v                                                        |
|  +-----------------------------------------------------------------+  |
|  |                   THẾ GIỚI TRONG TRẬN (IN-GAME)                 |  |
|  |                                                                 |  |
|  |   [ Đường đi của Quái / Boss ]                                  |  |
|  |      Spawn -> Waypoint 1 -> Waypoint 2 -> ... -> Cổng           |  |
|  |                                                                 |  |
|  |   [ Bàn cờ 3x5 (15 ô đặt Phù / Trận) ]                          |  |
|  |      - Spawn Phù ngẫu nhiên bằng SP                             |  |
|  |      - Drag & Drop Merge 2 Phù cùng loại & cùng cấp (1->7)      |  |
|  +-----------------------------------------------------------------+  |
|              |                                                        |
|              v                                                        |
|  +-----------------------------------------------------------------+  |
|  |             HỆ THỐNG 3 LOẠI SKILL (CORE COMBAT)                 |  |
|  |                                                                 |  |
|  |  [Loại 1: SKILL BAY 360° (Projectile / Homing)]                 |  |
|  |    - Sprite sheet nhiều hướng (16/32 góc) -> BFS auto-slice     |  |
|  |    - Tính toán đường bay & bẻ lái mượt (Fan Burst + Homing)     |  |
|  |    - Chạm quái -> kích hoạt hiệu ứng collision                  |  |
|  |                                                                 |  |
|  |  [Loại 2: SKILL FLY (Instant Direct-Cast + Mảnh vỡ)]            |  |
|  |    - Quái vào tầm cast của Dice -> cast thẳng vào tâm quái      |  |
|  |    - Không cần đường đạn bay (chạy main_cast tại tâm quái)      |  |
|  |    - Sau collision 1: bắn mảnh vỡ collision_360 tỏa 4 hướng     |  |
|  |      (0°, 90°, 180°, 270°) -> đợt sau nhích +10° để bung khác   |  |
|  |                                                                 |  |
|  |  [Loại 3: ĐẶT BẪY (Trap / Ground Hazard)]                       |  |
|  |    - Quét quái trong tầm -> tính điểm đón đầu trên waypoints    |  |
|  |    - Đặt bẫy xuống mặt đường trước khi quái đi tới              |  |
|  |    - Quái đạp trúng -> gây sát thương + chạy collision theo     |  |
|  |      thời lượng duration (giây) được cấu hình                   |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------------------------------------------+
3. Đặc tả kỹ thuật chi tiết cho 3 Loại Skill (Core Game)
Loại 1: Skill bay 360 độ (skill_type: "projectile_360")
Mục đích: Các chiêu phóng kiếm, phi tinh, ám khí có đường bay rõ ràng.

Logic tính toán đường bay & góc xoay:

Dùng file sprite sheet nhiều góc độ (ví dụ 16 hướng chia đều 360°), tách tự động bằng detectSwordFrames() (BFS).

Áp dụng hàm normalizeAngle() để tính góc xoay ngắn nhất giữa hướng hiện tại và mục tiêu, giúp đạn lượn mượt mà.

Mỗi frame cập nhật lại frameIndex = getDirectionFrame(p.angle) khớp với hướng bay thực tế.

Va chạm: Mỗi khi hypot(p.x - enemy.x, p.y - enemy.y) <= enemy.radius + p.radius, trừ máu và sinh hiệu ứng collision ngay tại điểm chạm (hoặc đè tại tâm quái).

Loại 2: Skill Fly (skill_type: "fly_instant")
Mục đích: Các chiêu thiên lôi, chú ấn, hỏa trụ giáng thẳng vào người quái khi quái lọt vào tầm castRange của Dice/Phù.

Logic thực thi:

Không sinh đạn bay. Ngay khi kích hoạt cooldown và có quái trong tầm -> phát trực tiếp animation main_cast tại trung tâm (enemy.x, enemy.y).

Mảnh vỡ (collision_360): Các skill có cờ hasShards: true sẽ sinh ra 4 mảnh vỡ tỏa ra xung quanh sau khi collision_1 triển khai (từ tâm quái).

Quy tắc xoay góc theo đợt (Wave Angle Offset):

Đợt 1 bắn 4 hướng: 0°, 90°, 180°, 270°.

Đợt tiếp theo cộng thêm một góc nhích +10° (shardWaveOffset += 10) -> 10°, 100°, 190°, 280°... giúp các đợt nổ bung theo nhiều hướng khác nhau không bị trùng lặp.

Loại 3: Đặt Bẫy (skill_type: "trap")
Mục đích: Phù trận, bẫy độc, bẫy gai đặt sẵn trên đường đi để đón đầu quái.

Logic tính toán vị trí đặt bẫy (Intercept Prediction):

Quét quái trong tầm castRange -> lấy vị trí hiện tại trên đường đi (waypoints) cộng thêm khoảng dự đoán phía trước (lookAheadDist, ví dụ 60px–100px dọc theo hướng di chuyển của quái) để đặt bẫy ngay trước mũi quái.

Kích hoạt & Thời lượng hiệu ứng:

Khi quái đạp trúng vùng bẫy (dist <= trap.radius + enemy.radius):

Trừ máu (hoặc gây hiệu ứng chậm/độc/choáng).

Phát hiệu ứng collision tại vị trí bẫy/quái với thời lượng cố định collisionDuration (tính bằng giây, ví dụ 0.8s hoặc 1.5s, có thể lặp lại animation cho đến khi hết giờ).
4. Cấu trúc dữ liệu mẫu (src/data/talismans.json)
[
  {
    "id": "kim_phi_kiem",
    "name": "Cửu Cung Phi Kiếm",
    "element": "kim",
    "skill_type": "projectile_360",
    "castRange": 999,
    "damage": 95,
    "cooldown": 1.1,
    "sprite_projectile": "sword_16dir.webp",
    "sprite_collision": "fx1_impact.webp",
    "projectileCount": 6,
    "spreadDeg": 95
  },
  {
    "id": "hoa_thien_loi",
    "name": "Chú Ấn Nổ",
    "element": "hoa",
    "skill_type": "fly_instant",
    "castRange": 260,
    "damage": 180,
    "cooldown": 1.8,
    "sprite_main_cast": "fx_main_cast.webp",
    "sprite_collision": "fx1_impact.webp",
    "hasCollision360": true,
    "sprite_shards": "fx4_shards.webp",
    "shardAngleStepDeg": 10
  },
  {
    "id": "moc_doc_tran",
    "name": "Mộc Độc Phù Trận",
    "element": "moc",
    "skill_type": "trap",
    "castRange": 320,
    "lookAheadDist": 80,
    "damage": 140,
    "cooldown": 3.0,
    "trapRadius": 34,
    "sprite_trap": "trap_moc.webp",
    "sprite_collision": "fx_trap_poison.webp",
    "collisionDuration": 1.2
  }
]
5. Cấu trúc thư mục cập nhật cho Antigravity - theo Clean Architechture:
6. Thứ tự triển khai (Walkthrough cho Antigravity)
Core & Assets: Tạo gameLoop.ts, state.ts (có biến đếm góc shardWaveOffset), và assetLoader.ts.

Board & Enemies: Dựng enemy.ts (đi theo waypoints) và towerSlot.ts (bàn cờ 3×5, spawn bằng SP, kéo-thả merge).

Skill Dispatcher: Trong towerSlot.ts, khi phù hết cooldown sẽ đọc skill_type:

Nếu "projectile_360" -> gọi projectile.ts (bắn đạn nhiều hướng + homing).

Nếu "fly_instant" -> kiểm tra quái trong castRange, gọi vfxManager.spawnMainCast(enemy) và kích hoạt shardSystem.spawn4Way(enemy, state.shardWaveOffset) sau collision_1, đồng thời tăng state.shardWaveOffset = (state.shardWaveOffset + 10) % 360.

Nếu "trap" -> kiểm tra quái trong castRange, tính điểm lookAheadDist trên waypoints rồi gọi trap.ts đặt bẫy; khi quái đạp trúng thì chạy vfxManager.spawnTimedCollision(trap, trap.collisionDuration).

Render Order (Z-Index): drawMap() -> drawTraps() -> drawBoard() -> drawEnemies() -> drawProjectiles() -> drawVFX (FX1 -> FX2 -> FX3) -> drawShards (FX4) -> drawFloatingTexts().