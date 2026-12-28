/* FF6風 2Dフィールドマップ＆街（港町せづラボ）探索エンジン */
(() => {
  const FALLBACK_MAPS = {
    tileSize: 48,
    tileset: "assets/tiles_and_ui/tileset_overworld_hd.jpg",
    tilesetCols: 4,
    tilesetRows: 4,
    maps: {
      field: {
        id: "field",
        name: "せづラボ大陸（フィールド）",
        bgm: "field",
        width: 32,
        height: 22,
        spawn: { x: 13, y: 15, dir: 0 },
        blockedTiles: [3, 6],
        grid: [
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,14,14,14,14,14,14,3,3,3,3,3,3,6,6,6,6,6,6,6,3,3,3,3,3],
          [3,3,3,3,3,3,3,14,14,14,11,14,14,14,14,3,3,3,3,6,6,5,5,5,5,5,6,6,3,3,3,3],
          [3,3,3,3,3,3,3,14,14,14,2,14,14,14,3,3,3,3,6,6,5,5,2,2,15,5,5,6,3,3,3,3],
          [3,3,3,3,3,3,3,3,14,14,2,14,14,3,3,3,3,6,6,5,5,2,2,5,5,5,6,6,3,3,3,3],
          [3,3,3,3,6,6,6,6,6,6,8,6,6,6,3,3,3,6,5,5,2,2,5,5,6,6,6,3,3,3,3,3],
          [3,3,3,6,6,5,5,5,0,0,2,0,0,6,6,3,3,3,3,3,8,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,6,6,5,5,0,0,0,2,2,0,0,0,6,3,3,3,3,3,8,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,6,0,0,0,0,1,1,2,0,0,0,0,0,4,4,4,4,0,2,0,4,4,4,6,3,3,3,3,3,3],
          [3,3,6,0,1,1,1,1,2,2,0,0,0,0,4,4,4,4,4,2,2,4,4,4,4,6,6,3,3,3,3,3],
          [3,3,0,0,1,1,1,2,2,0,0,0,0,0,4,4,4,4,2,2,4,4,4,4,4,4,6,3,3,3,3,3],
          [3,3,0,0,0,1,1,2,0,0,0,0,2,2,2,2,2,2,2,4,4,10,4,4,4,4,6,3,3,3,3,3],
          [3,3,0,0,0,0,0,2,0,0,0,2,2,0,0,4,4,4,2,2,2,2,4,4,4,0,3,3,3,3,3,3],
          [3,3,3,0,0,0,0,2,2,2,2,2,0,0,0,0,4,4,4,4,4,4,4,0,0,0,3,3,3,3,3,3],
          [3,3,3,7,7,0,0,0,0,0,0,2,2,2,0,0,0,0,4,4,4,0,0,0,7,7,3,3,3,3,3,3],
          [3,3,3,7,7,7,0,0,0,0,0,0,0,9,0,0,0,0,0,0,0,0,0,7,7,7,3,3,3,3,3,3],
          [3,3,3,3,7,13,7,7,0,0,0,0,2,2,2,0,0,0,0,0,0,7,7,7,7,3,3,3,3,3,3,3],
          [3,3,3,3,7,7,7,7,7,7,7,7,7,12,7,7,7,7,7,7,7,7,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,7,7,7,7,3,3,3,12,3,3,3,3,7,7,3,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]
        ],
        landmarks: [
          { id: "town_entry", x: 13, y: 15, label: "港町せづラボ", badge: "拠点", badgeType: "town", action: "warp", targetMap: "town", targetX: 11, targetY: 2, targetDir: 0 },
          { id: "meadow", x: 7, y: 10, label: "第1章 風車の草原", badge: "算数", badgeType: "math", action: "stage", stageId: "meadow", prompt: "第1章「風車の草原」（算数ステージ）へ はいりますか？" },
          { id: "forest", x: 21, y: 11, label: "第2章 クリスタルの森", badge: "国語", badgeType: "jp", action: "stage", stageId: "forest", prompt: "第2章「クリスタルの森」（国語ステージ）へ はいりますか？" },
          { id: "sea", x: 5, y: 16, label: "第3章 星明かりの海辺", badge: "算数応用", badgeType: "math", action: "stage", stageId: "sea", prompt: "第3章「星明かりの海辺」（算数応用ステージ）へ はいりますか？" },
          { id: "sky", x: 10, y: 2, label: "第4章 天空の聖域", badge: "国語応用", badgeType: "jp", action: "stage", stageId: "sky", prompt: "第4章「天空の聖域」（国語応用ステージ）へ はいりますか？" },
          { id: "citadel", x: 24, y: 3, label: "最終章 クリスタル大聖堂", badge: "ラスボス", badgeType: "boss", action: "stage", stageId: "citadel", prompt: "最終章「クリスタル大聖堂」へ いどみますか？（ラスボス戦！）" }
        ]
      },
      town: {
        id: "town",
        name: "港町せづラボ",
        bgm: "town",
        width: 24,
        height: 18,
        spawn: { x: 11, y: 2, dir: 0 },
        blockedTiles: [3, 4, 6, 9],
        grid: [
          [4,4,4,4,4,4,4,4,4,4,2,2,2,4,4,4,4,4,4,4,4,4,4,4],
          [4,0,0,1,1,0,0,0,0,0,2,2,2,0,0,0,0,0,1,1,0,0,0,4],
          [4,0,9,9,0,0,0,0,0,0,2,2,2,0,0,0,0,9,9,0,0,0,0,4],
          [4,0,9,9,0,0,0,0,0,0,2,2,2,0,0,0,0,9,9,0,0,0,0,4],
          [4,0,0,2,0,0,0,0,0,0,2,2,2,0,0,0,0,0,2,0,0,1,0,4],
          [4,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,4],
          [4,0,2,0,0,0,0,0,2,2,2,2,2,2,2,0,0,0,0,0,2,0,0,4],
          [4,1,2,0,0,0,0,0,2,2,10,10,2,2,2,0,0,0,0,0,2,1,0,4],
          [4,1,2,0,9,9,0,0,2,2,10,10,2,2,2,0,0,9,9,0,2,1,0,4],
          [4,0,2,0,9,9,0,0,2,2,2,2,2,2,2,0,0,9,9,0,2,0,0,4],
          [4,0,2,0,0,2,0,0,0,0,2,2,2,0,0,0,0,0,2,0,2,0,0,4],
          [4,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,4],
          [4,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,4],
          [7,7,7,7,7,7,7,7,7,7,12,12,12,7,7,7,7,7,7,7,7,7,7,7],
          [3,3,3,3,3,3,3,3,3,3,12,12,12,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,12,12,12,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
          [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]
        ],
        landmarks: [
          { id: "exit_north_1", x: 10, y: 0, label: "フィールドへ", badge: "出口", badgeType: "exit", action: "warp", targetMap: "field", targetX: 13, targetY: 14, targetDir: 3 },
          { id: "exit_north_2", x: 11, y: 0, label: "フィールドへ", badge: "出口", badgeType: "exit", action: "warp", targetMap: "field", targetX: 13, targetY: 14, targetDir: 3 },
          { id: "exit_north_3", x: 12, y: 0, label: "フィールドへ", badge: "出口", badgeType: "exit", action: "warp", targetMap: "field", targetX: 13, targetY: 14, targetDir: 3 },
          { id: "inn_door", x: 3, y: 4, label: "やすらぎの宿屋", badge: "宿屋", badgeType: "inn", action: "inn" },
          { id: "school_door", x: 18, y: 4, label: "せづラボ学び舎", badge: "学年設定", badgeType: "school", action: "town_tab", tab: "inn" },
          { id: "library_door", x: 5, y: 10, label: "ふくしゅう図書館", badge: "図鑑", badgeType: "review", action: "town_tab", tab: "review" },
          { id: "guild_door", x: 18, y: 10, label: "仲間のギルド", badge: "仲間2D", badgeType: "party", action: "town_tab", tab: "party" }
        ],
        npcs: [
          { id: "npc_mackey", name: "マッキー先生", x: 16, y: 5, sprite: "assets/ff6_hd2d_battle/hd2d_battle_mackey.png", portrait: "assets/octopath_2d/octopath_mackey.png", lines: ["ようこそ 港町せづラボへ！ バトル中に むずかしい問題が 出たら、ぼくの『ヒントメガネ』を 使ってね。", "すぐ右の『せづラボ学び舎』で、いつでも 1年〜6年の 学年を きりかえられるよ！"] },
          { id: "npc_kocchan", name: "こっちゃん", x: 7, y: 7, sprite: "assets/ff6_hd2d_battle/hd2d_battle_kocchan.png", portrait: "assets/octopath_2d/octopath_kocchan.png", lines: ["モンスターの 弱点（算・国）をつくと シールドが けずれて『BREAK!』になるよ！", "BREAK中は ダメージが 2倍！ まずは 北の出口から『風車の草原』へ いってみよう！"] },
          { id: "npc_machan", name: "まーちゃん", x: 14, y: 8, sprite: "assets/ff6_hd2d_battle/hd2d_battle_machan.png", portrait: "assets/octopath_2d/octopath_machan.png", lines: ["クリスタルの噴水、きれいだね。もし まちがえた問題が あっても、左下の『ふくしゅう図書館』で 何度でも れんしゅうできるよ。", "つかれたら 左上の『やすらぎの宿屋』で ぜんかいふく してね！"] },
          { id: "npc_kotokappa", name: "ことかっぱ", x: 11, y: 15, sprite: "assets/ff6_hd2d_battle/hd2d_battle_kotokappa.png", portrait: "assets/octopath_2d/octopath_kotokappa.png", lines: ["ぷはーっ！ 港の風は きもちいいっぱ！", "きずなゲージが 100%に なったら、5人全員の『グランドシンフォニー』を うちこむっぱ！"] }
        ],
        chests: [
          { id: "chest_town_garden", x: 20, y: 1, rewardType: "bond", amount: 40, message: "宝箱を あけた！『ちえの音叉』を みつけた！（きずなゲージ +40%）" },
          { id: "chest_town_pier", x: 12, y: 15, rewardType: "exp", amount: 50, message: "宝箱を あけた！『潮風のノート』を みつけた！（経験値 +50）" }
        ]
      }
    }
  };

  const MINIMAP_COLORS = {
    0: "#5ea442", 1: "#7bc257", 2: "#c2b291", 3: "#1d5fa7",
    4: "#2e6d36", 5: "#cde2ee", 6: "#7c7063", 7: "#e5cb8d",
    8: "#a56c35", 9: "#d9534f", 10: "#38bdf8", 11: "#cbd5e1",
    12: "#8f5b2c", 13: "#475569", 14: "#93c5fd", 15: "#7e22ce"
  };

  const BADGE_COLORS = {
    math: "#0284c7", jp: "#e11d48", boss: "#9333ea",
    town: "#0d9488", inn: "#16a34a", school: "#2563eb",
    review: "#d97706", party: "#7c3aed", exit: "#475569", subdungeon: "#ea580c"
  };

  class FF6MapEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.cb = callbacks || {};
      this.data = (window.SEZULABO_MAPS_DATA && window.SEZULABO_MAPS_DATA.maps) ? window.SEZULABO_MAPS_DATA : FALLBACK_MAPS;
      this.currentMapId = "field";
      this.active = false;
      this.rafId = null;
      this.time = 0;

      // プレイヤー状態 (dir: 0下, 1左, 2右, 3上)
      this.player = {
        tx: 13, ty: 15,
        px: 13, py: 15,
        fromX: 13, fromY: 15,
        toX: 13, toY: 15,
        dir: 0,
        moving: false,
        moveProgress: 0,
        walkFrame: 0,
        stepToggle: 0
      };

      this.keys = {};
      this.padDir = null;
      this.tapTarget = null;
      this.dialog = null; // { speaker, portrait, lines, idx, confirmCb, cancelCb }
      this.lastTriggerKey = "";

      this.lastTownReturn = { mapId: "town", x: 11, y: 5, dir: 0 };

      // 画像ロード
      this.tilesetImg = new Image();
      this.landmarksImg = new Image();
      this.extraLandmarksImg = new Image();
      this.interiorTilesImg = new Image();
      this.propsImg = new Image();
      this.ff6TownTilesImg = new Image();
      this.ff6TownSnowImg = new Image();
      this.ff6TownHarborImg = new Image();
      this.ff6BuildingsImg = new Image();
      this.ff6BuildingsBlueImg = new Image();
      this.ff6ObjectsImg = new Image();
      this.playerImg = new Image();
      this.mapNpcsImg = new Image();
      this.villagersTownImg = new Image();
      this.villagersSpecialImg = new Image();
      this.villagers10Img = new Image();
      this.airshipImg = new Image();
      this.shipImg = new Image();
      this.monsterImgs = {};
      this.npcImgs = {};
      this.dpr = 1;
      this.viewW = 800;
      this.viewH = 500;
      this.dash = false;
      this.ship = false;
      this.shipPos = null;
      this.shipParticles = [];
      this.airship = false;
      this.airshipAlt = 0;
      this.airshipPos = null;
      this.airshipParticles = [];
      this.currentContinent = "";
      this.showFullMap = false;
      this.minimapCache = {};

      // シンボルエンカウント用フィールドモンスター管理
      this.fieldMonsters = [];
      this.monsterIdSeq = 1;
      this.encounterGrace = 0;

      // ドラクエ風迷路ダンジョン用ラン状態（スイッチ・撃破済み徘徊魔物・オートマッピング・フラッシュ演出）
      this.openedDungeonSwitches = new Set();
      this.defeatedDungeonMonsters = new Set();
      this.dungeonExplored = {};
      this.dungeonMonsters = [];
      this.dungeonFlashTimer = 0;

      // フィールド時間帯（morning / evening / night）
      this.timeOfDay = "morning";
      this.timeOfDayTimer = 0;

      this.dataReady = this.initData();
      this.bindInputs();
    }

    async initData() {
      if (window.SEZULABO_MAPS_DATA && window.SEZULABO_MAPS_DATA.maps && window.SEZULABO_MAPS_DATA.maps.field) {
        this.data = window.SEZULABO_MAPS_DATA;
        this.minimapCache = {};
      } else {
        try {
          const res = await fetch("data/maps.json");
          if (res.ok) {
            const json = await res.json();
            if (json && json.maps && json.maps.field) {
              this.data = json;
              this.minimapCache = {};
            }
          }
        } catch (_) {}
      }

      if (window.SEZULABO_DUNGEON_MAPS && this.data && this.data.maps) {
        Object.assign(this.data.maps, window.SEZULABO_DUNGEON_MAPS);
      }

      this.tilesetImg.src = this.data.tileset || "assets/tiles_and_ui/tileset_overworld_hd.jpg";
      this.landmarksImg.src = "assets/tiles_and_ui/overworld_landmarks_hd.png";
      this.extraLandmarksImg.src = "assets/tiles_and_ui/overworld_towns_extra_hd.png";
      this.interiorTilesImg.src = "assets/tiles_and_ui/western_interior_tiles_hd.jpg";
      this.propsImg.src = "assets/tiles_and_ui/town_and_interior_props_hd.png";
      this.ff6TownTilesImg.src = "assets/tiles_and_ui/ff6_town_tiles_hd.jpg";
      this.ff6TownSnowImg.src = "assets/tiles_and_ui/ff6_town_tiles_snow_hd.jpg";
      this.ff6TownHarborImg.src = "assets/tiles_and_ui/ff6_town_tiles_harbor_hd.jpg";
      this.ff6BuildingsImg.src = "assets/tiles_and_ui/ff6_town_buildings_hd.png";
      this.ff6BuildingsBlueImg.src = "assets/tiles_and_ui/ff6_town_buildings_blue_hd.png";
      this.ff6ObjectsImg.src = "assets/tiles_and_ui/ff6_town_objects_hd.png";
      this.playerImg.src = "assets/characters/yukko_walk_sheet.png";
      this.mapNpcsImg.src = "assets/characters/map_npcs_hd.png";
      this.villagersTownImg.src = "assets/characters/villagers_town_hd.png";
      this.villagersSpecialImg.src = "assets/characters/villagers_special_hd.png";
      this.villagers10Img.src = "assets/characters/villagers_10_hd.png";
      this.airshipImg.src = "assets/characters/airship_falcon_hd.png";
      this.shipImg.src = "assets/characters/ship_melody_hd.png";
      [
        "assets/monsters/monsters_field_hd.png",
        "assets/monsters/monsters_dungeon_hd.png",
        "assets/monsters/monsters_dungeon_hd_good.png",
        "assets/monsters/monsters_nature_hd.png",
        "assets/monsters/monsters_mystic_hd.png",
        "assets/monsters/bosses_hd.png",
        "assets/monsters/bosses_hd_good.png"
      ].forEach(src => {
        const img = new Image();
        img.src = src;
        this.monsterImgs[src] = img;
      });
      this.preloadNpcSprites();
    }

    getTile(m, x, y) {
      const row = m.grid[y];
      if (row === undefined) return 3;
      return typeof row === "string" ? parseInt(row[x], 16) : row[x];
    }

    toggleDash() {
      this.dash = !this.dash;
      return this.dash;
    }

    hasShipUnlocked() {
      return this.cb.hasShip ? !!this.cb.hasShip() : false;
    }

    hasAirshipUnlocked() {
      return this.cb.hasAirship ? !!this.cb.hasAirship() : false;
    }

    getContinentAt(x, y) {
      const m = this.map;
      if (!m || this.currentMapId !== "field" || !Array.isArray(m.continents)) return null;
      for (const c of m.continents) {
        if (x >= c.x0 && x <= c.x1 && y >= c.y0 && y <= c.y1) return c;
      }
      return null;
    }

    notifyContinent() {
      if (this.currentMapId !== "field") return;
      const tile = this.getTile(this.map, this.player.tx, this.player.ty);
      const c = this.getContinentAt(this.player.tx, this.player.ty);
      const label = this.airship
        ? (c ? `🚀 ${c.name}（上空）` : "🚀 せづラボ大空（飛行中）")
        : (this.ship || tile === 3
          ? "⛵ せづラボ大海原（航海中）"
          : (c ? `🗺 ${c.name}` : "🗺 せづラボ大世界"));
      if (label !== this.currentContinent) {
        this.currentContinent = label;
        if (this.cb.onContinentChange) this.cb.onContinentChange(label);
      }
      if (c && c.name !== this.lastContinentName) {
        this.lastContinentName = c.name;
        if (this.cb.onContinentEnter) this.cb.onContinentEnter(c, !this.airship && !this.ship, true);
      } else if (c && !this.airship && !this.ship && this.cb.onContinentEnter) {
        // 船・飛空艇から地上へ初めて降り立ったタイミングでも初回上陸イベントを判定（バナーは再表示しない）
        this.cb.onContinentEnter(c, true, false);
      }
    }

    revealFogAt(x, y) {
      if (this.currentMapId !== "field" || !this.cb.onRevealFog) return;
      const gx0 = Math.floor(x / 10);
      const gy0 = Math.floor(y / 10);
      const rad = this.airship ? 4 : (this.ship ? 3 : 2);
      const newly = [];
      for (let dy = -rad; dy <= rad; dy++) {
        for (let dx = -rad; dx <= rad; dx++) {
          if (dx * dx + dy * dy > rad * rad + 1) continue;
          const gx = gx0 + dx, gy = gy0 + dy;
          if (gx < 0 || gy < 0 || gx >= 40 || gy >= 30) continue;
          if (!this.cb.isFogExplored || !this.cb.isFogExplored(gx, gy)) {
            newly.push(`${gx},${gy}`);
          }
        }
      }
      if (newly.length > 0) this.cb.onRevealFog(newly);
    }

    ensureShipPos(nearX, nearY) {
      if (this.currentMapId !== "field" || !this.map) return;
      if (!this.hasShipUnlocked()) {
        this.shipPos = null;
        return;
      }
      if (this.shipPos) return;
      const m = this.map;
      if (m.shipSpawn && this.getTile(m, m.shipSpawn.x, m.shipSpawn.y) === 3) {
        this.shipPos = { x: m.shipSpawn.x, y: m.shipSpawn.y, dir: m.shipSpawn.dir ?? 2 };
        return;
      }
      for (let rad = 1; rad <= 35; rad++) {
        for (let dy = -rad; dy <= rad; dy++) {
          for (let dx = -rad; dx <= rad; dx++) {
            if (Math.abs(dx) !== rad && Math.abs(dy) !== rad) continue;
            const cx = nearX + dx, cy = nearY + dy;
            if (cx < 2 || cy < 2 || cx >= m.width - 2 || cy >= m.height - 2) continue;
            if (this.getTile(m, cx, cy) === 3) {
              this.shipPos = { x: cx, y: cy, dir: 2 };
              return;
            }
          }
        }
      }
    }

    boardShip(waterX, waterY) {
      if (this.currentMapId !== "field" || !this.hasShipUnlocked()) return false;
      this.airship = false;
      this.airshipAlt = 0;
      if (this.cb.onAirshipChange) this.cb.onAirshipChange(false);
      this.ship = true;
      this.tapTarget = null;
      if (typeof waterX === "number" && typeof waterY === "number") {
        this.player.tx = this.player.px = this.player.fromX = this.player.toX = waterX;
        this.player.ty = this.player.py = this.player.fromY = this.player.toY = waterY;
        this.player.moving = false;
        this.player.moveProgress = 0;
      }
      this.shipPos = { x: this.player.tx, y: this.player.ty, dir: this.player.dir };
      if (window.gameAudio) window.gameAudio.sfxConfirm();
      if (this.cb.onShipChange) this.cb.onShipChange(true);
      this.notifyContinent();
      return true;
    }

    toggleShip() {
      if (!this.hasShipUnlocked()) {
        this.openDialog({
          speaker: "帆船『メロディ号』",
          lines: [
            "まだ自分の船を持っていません！",
            "① 港町せづラボの『🔨 造船所の親方』から依頼を受け、②『第1章 風車の草原』の『🍃 風車の風結晶』＆『🕳 風車の秘密洞窟』の『🪵 伝説の船材』を集め、③ 航海士テスト＆入り江の大クラーケン戦に勝利すると入手できます！"
          ]
        });
        return false;
      }
      if (this.currentMapId !== "field") {
        this.ship = false;
        if (this.cb.onShipChange) this.cb.onShipChange(false);
        return false;
      }
      const m = this.map;
      if (this.ship) {
        const dirs = [this.player.dir, 0, 1, 2, 3];
        let blockedAccess = null;
        for (const d of dirs) {
          const [nx, ny] = this.stepCoord(this.player.tx, this.player.ty, d);
          if (nx < 0 || ny < 0 || nx >= m.width || ny >= m.height) continue;
          const tid = this.getTile(m, nx, ny);
          if (tid !== 3 && tid !== 6) {
            if (this.cb.checkContinentAccess) {
              const access = this.cb.checkContinentAccess(nx, ny);
              if (access && !access.ok) {
                blockedAccess = access;
                continue;
              }
            }
            this.shipPos = { x: this.player.tx, y: this.player.ty, dir: this.player.dir };
            this.ship = false;
            this.player.tx = this.player.px = this.player.fromX = this.player.toX = nx;
            this.player.ty = this.player.py = this.player.fromY = this.player.toY = ny;
            this.player.moving = false;
            this.player.moveProgress = 0;
            if (window.gameAudio) window.gameAudio.sfxConfirm();
            if (this.cb.onShipChange) this.cb.onShipChange(false);
            this.notifyContinent();
            this.checkStepTrigger(nx, ny, false);
            return false;
          }
        }
        if (blockedAccess) {
          if (window.gameAudio) window.gameAudio.sfxWrong();
          this.openDialog({
            speaker: `🌊 ${blockedAccess.continentName} の海域結界`,
            lines: [blockedAccess.reason]
          });
          return true;
        }
        this.openDialog({
          speaker: "帆船『メロディ号』",
          lines: ["ここは海の真ん中だ！ 陸地や砂浜のすぐそば（山以外の海岸）で おりてね。"]
        });
        return true;
      }
      const dirs = [this.player.dir, 0, 1, 2, 3];
      for (const d of dirs) {
        const [nx, ny] = this.stepCoord(this.player.tx, this.player.ty, d);
        if (nx >= 0 && ny >= 0 && nx < m.width && ny < m.height && this.getTile(m, nx, ny) === 3) {
          return this.boardShip(nx, ny);
        }
      }
      this.openDialog({
        speaker: "帆船『メロディ号』",
        lines: ["海のすぐそば（海岸）まで歩いてから ⛵ 船 に乗ろう！ 港町せづラボの南の海岸にも 船を停泊してあるよ。"]
      });
      return false;
    }

    ensureAirshipPos(nearX, nearY) {
      if (this.currentMapId !== "field" || !this.map) return;
      if (!this.hasAirshipUnlocked()) {
        this.airshipPos = null;
        return;
      }
      if (this.airshipPos) return;
      const m = this.map;
      const blocked = m.blockedTiles || [];
      const isGoodSpot = (x, y) => {
        if (x < 2 || y < 2 || x >= m.width - 2 || y >= m.height - 2) return false;
        if (blocked.includes(this.getTile(m, x, y))) return false;
        if ((m.landmarks || []).some(l => l.x === x && l.y === y)) return false;
        if ((m.chests || []).some(c => c.x === x && c.y === y)) return false;
        return true;
      };
      const preferred = [
        [nearX + 3, nearY], [nearX - 3, nearY], [nearX + 2, nearY + 1],
        [nearX - 2, nearY + 1], [nearX + 2, nearY - 1], [nearX, nearY + 3]
      ];
      for (const [cx, cy] of preferred) {
        if (isGoodSpot(cx, cy)) {
          this.airshipPos = { x: cx, y: cy, dir: 2 };
          return;
        }
      }
      for (let rad = 2; rad <= 12; rad++) {
        for (let dy = -rad; dy <= rad; dy++) {
          for (let dx = -rad; dx <= rad; dx++) {
            if (Math.abs(dx) !== rad && Math.abs(dy) !== rad) continue;
            if (isGoodSpot(nearX + dx, nearY + dy)) {
              this.airshipPos = { x: nearX + dx, y: nearY + dy, dir: 2 };
              return;
            }
          }
        }
      }
      this.airshipPos = { x: nearX, y: nearY, dir: 2 };
    }

    boardAirship() {
      if (this.currentMapId !== "field" || !this.hasAirshipUnlocked()) return false;
      if (this.ship) {
        this.shipPos = { x: this.player.tx, y: this.player.ty, dir: this.player.dir };
        this.ship = false;
        if (this.cb.onShipChange) this.cb.onShipChange(false);
      }
      this.airship = true;
      this.tapTarget = null;
      this.airshipPos = { x: this.player.tx, y: this.player.ty, dir: this.player.dir };
      if (window.gameAudio) window.gameAudio.sfxMagic();
      if (this.cb.onAirshipChange) this.cb.onAirshipChange(true);
      this.notifyContinent();
      return true;
    }

    toggleAirship() {
      if (!this.hasAirshipUnlocked()) {
        this.openDialog({
          speaker: "飛空艇『メロディ・ファルコン号』",
          lines: [
            "飛空艇はまだ入手していません！",
            "① 雲海峠の関所村の『🛠 飛空艇技師長』から依頼を受け、②『第4章 古代飛空艇ドック』の『⚙ 古代エンジンコア』＆『☁ 雲海の古代塔』の『🪶 白銀の翼パーツ』を集め、③ 起動テスト＆ファルコン防衛機戦に勝利すると入手できます！"
          ]
        });
        return false;
      }
      if (this.currentMapId !== "field") {
        this.airship = false;
        this.airshipAlt = 0;
        if (this.cb.onAirshipChange) this.cb.onAirshipChange(false);
        return false;
      }
      if (this.airship) {
        const tile = this.getTile(this.map, this.player.tx, this.player.ty);
        if ((this.map.blockedTiles || []).includes(tile)) {
          this.openDialog({
            speaker: "飛空艇『メロディ・ファルコン号』",
            lines: ["海や山の上では おりられません！ 草原や道の上で おりてね。"]
          });
          return true;
        }
        if (this.cb.checkContinentAccess) {
          const access = this.cb.checkContinentAccess(this.player.tx, this.player.ty);
          if (access && !access.ok) {
            if (window.gameAudio) window.gameAudio.sfxWrong();
            this.openDialog({
              speaker: `🌪 ${access.continentName} の上空結界`,
              lines: [access.reason]
            });
            return true;
          }
        }
        this.airship = false;
        this.airshipPos = { x: this.player.tx, y: this.player.ty, dir: this.player.dir };
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        if (this.cb.onAirshipChange) this.cb.onAirshipChange(false);
        this.notifyContinent();
        this.checkStepTrigger(this.player.tx, this.player.ty, false);
        return false;
      }
      return this.boardAirship();
    }

    toggleFullMap() {
      this.showFullMap = !this.showFullMap;
      return this.showFullMap;
    }

    preloadNpcSprites() {
      Object.values(this.data.maps).forEach(m => {
        this.getActiveNpcs(m).forEach(npc => {
          if (npc.sprite && !this.npcImgs[npc.sprite]) {
            const img = new Image();
            img.src = npc.sprite;
            this.npcImgs[npc.sprite] = img;
          }
        });
      });
    }

    get map() {
      return this.data.maps[this.currentMapId];
    }

    isDungeonMap(m = this.map) {
      return !!(m && m.type === "dq_dungeon");
    }

    /** 指定ダンジョンの1回分ラン状態（徘徊魔物撃破記録など）を初期化 */
    resetDungeonRun(stageId) {
      if (!stageId) return;
      const prefix = `dng_${stageId}_`;
      for (const k of Array.from(this.defeatedDungeonMonsters)) {
        if (k.startsWith(prefix)) this.defeatedDungeonMonsters.delete(k);
      }
      for (const k of Array.from(this.openedDungeonSwitches)) {
        if (k.startsWith(prefix)) this.openedDungeonSwitches.delete(k);
      }
    }

    /** 封印の扉（タイル7）が対応スイッチで解放済みか判定 */
    isDungeonGateOpen(m, x, y) {
      if (!m || !Array.isArray(m.gates)) return false;
      const g = m.gates.find(gt => gt.x === x && gt.y === y);
      if (!g) return false;
      return this.openedDungeonSwitches.has(g.switchId);
    }

    /** ダンジョン内のオートマッピング視界を解放（周囲半径3マス） */
    revealDungeonFogAt(x, y) {
      const m = this.map;
      if (!this.isDungeonMap(m)) return;
      if (!this.dungeonExplored[m.id]) this.dungeonExplored[m.id] = new Set();
      const set = this.dungeonExplored[m.id];
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          if (dx * dx + dy * dy > 11) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < m.width && ny < m.height) {
            set.add(`${nx},${ny}`);
          }
        }
      }
    }

    /** ダンジョン階層内の徘徊モンスターを初期化 */
    initDungeonMonsters(m, playerX, playerY) {
      if (!this.isDungeonMap(m)) {
        this.dungeonMonsters = [];
        return;
      }
      this.dungeonMonsters = (m.monsters || [])
        .filter(def => !this.defeatedDungeonMonsters.has(def.key))
        .map(def => {
          // 復帰直後にプレイヤーと同座標ならすぐ横へずらして即連戦を防ぐ
          let mx = def.x, my = def.y;
          if (Math.hypot(mx - playerX, my - playerY) < 1.5) {
            const alt = [[2, 0], [-2, 0], [0, 2], [0, -2]].find(([dx, dy]) =>
              !this.isBlocked(mx + dx, my + dy) && Math.hypot(mx + dx - playerX, my + dy - playerY) >= 1.8
            );
            if (alt) { mx += alt[0]; my += alt[1]; }
          }
          return {
            id: this.monsterIdSeq++,
            ...def,
            tx: mx, ty: my, px: mx, py: my,
            fromX: mx, fromY: my, toX: mx, toY: my,
            moving: false, moveProgress: 0,
            waitTimer: 0.5 + Math.random() * 1.0,
            alert: false,
            phase: Math.random() * Math.PI * 2
          };
        });
    }

    async start(mapId, spawnX, spawnY, dir) {
      await this.dataReady;
      if (mapId && this.data.maps[mapId]) {
        this.currentMapId = mapId;
      }
      if (this.currentMapId !== "field") {
        this.ship = false;
        this.shipParticles = [];
        this.airship = false;
        this.airshipAlt = 0;
        this.airshipParticles = [];
      }
      const m = this.map;
      const sx = (typeof spawnX === "number" && spawnX < m.width) ? spawnX : m.spawn.x;
      const sy = (typeof spawnY === "number" && spawnY < m.height) ? spawnY : m.spawn.y;
      const sd = typeof dir === "number" ? dir : (m.spawn.dir || 0);

      this.player.tx = this.player.px = this.player.fromX = this.player.toX = sx;
      this.player.ty = this.player.py = this.player.fromY = this.player.toY = sy;
      this.player.dir = sd;
      this.player.moving = false;
      this.player.moveProgress = 0;
      this.tapTarget = null;
      this.lastTriggerKey = `${this.currentMapId}:${sx},${sy}`;
      if (this.currentMapId !== "field") {
        this.fieldMonsters = [];
      } else {
        this.ensureShipPos(sx, sy);
        this.ensureAirshipPos(sx, sy);
        // 再開直後に隣接モンスターと即衝突しないよう微調整
        this.fieldMonsters = this.fieldMonsters.filter(fm => Math.hypot(fm.tx - sx, fm.ty - sy) >= 2.5);
        this.syncFieldMonsters();
      }
      if (this.isDungeonMap(m)) {
        this.initDungeonMonsters(m, sx, sy);
        this.revealDungeonFogAt(sx, sy);
      } else {
        this.dungeonMonsters = [];
      }

      this.keys = {};
      this.padDir = null;
      this.tapTarget = null;
      this.closeDialog();
      this.active = true;
      this.resize();
      this.currentContinent = "";
      if (this.cb.onMapChange) this.cb.onMapChange(m);
      if (this.currentMapId === "field") {
        this.revealFogAt(sx, sy);
        this.notifyContinent();
      }

      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.lastTime = performance.now();
      this.loop(this.lastTime);
    }

    stop() {
      this.active = false;
      this.keys = {};
      this.padDir = null;
      this.tapTarget = null;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    resize() {
      if (!this.canvas) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.viewW = Math.max(320, Math.floor(rect.width));
      this.viewH = Math.max(240, Math.floor(rect.height));
      this.canvas.width = Math.floor(this.viewW * this.dpr);
      this.canvas.height = Math.floor(this.viewH * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.imageSmoothingQuality = "high";
    }

    bindInputs() {
      window.addEventListener("resize", () => { if (this.active) this.resize(); });

      window.addEventListener("keydown", (e) => {
        if (!this.active) return;
        const k = e.key.toLowerCase();
        if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "enter"].includes(k)) {
          e.preventDefault();
        }
        if (this.dialog) {
          if (k === "enter" || k === " " || k === "z") {
            if (!this.dialog.confirmCb) this.advanceDialog();
          } else if (k === "escape") {
            this.closeDialog();
          }
          return;
        }
        if (k === "m") {
          this.toggleFullMap();
          return;
        }
        if (k === "escape" && this.showFullMap) {
          this.showFullMap = false;
          return;
        }
        if (k === "enter" || k === " " || k === "z") {
          this.interactFront();
          return;
        }
        this.keys[k] = true;
        this.tapTarget = null;
      });

      window.addEventListener("keyup", (e) => {
        this.keys[e.key.toLowerCase()] = false;
      });

      // キャンバス直接タップで目的地まで移動／話しかける
      this.canvas.addEventListener("pointerdown", (e) => {
        if (!this.active || this.dialog) return;
        if (this.showFullMap) {
          this.showFullMap = false;
          return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const cam = this.getCamera();
        const ts = this.data.tileSize;
        const tx = Math.floor((cx + cam.x) / ts);
        const ty = Math.floor((cy + cam.y) / ts);
        if (tx < 0 || ty < 0 || tx >= this.map.width || ty >= this.map.height) return;

        // 目の前のNPCや宝箱をタップしたら即調べる
        const dist = Math.abs(tx - this.player.tx) + Math.abs(ty - this.player.ty);
        if (dist <= 1) {
          if (this.tryInteractAt(tx, ty)) return;
        }
        this.tapTarget = { x: tx, y: ty };
      });
    }

    setPadDir(dir) {
      this.padDir = dir;
      if (dir !== null) this.tapTarget = null;
    }

    isBlocked(x, y) {
      const m = this.map;
      if (x < 0 || y < 0 || x >= m.width || y >= m.height) return true;
      if (this.airship && this.currentMapId === "field") return false;
      const tile = this.getTile(m, x, y);
      if (this.ship && this.currentMapId === "field") {
        return tile === 6;
      }
      if (this.currentMapId === "field" && !this.ship && this.hasShipUnlocked() && this.shipPos && x === this.shipPos.x && y === this.shipPos.y) {
        return false;
      }
      if (this.isDungeonMap(m)) {
        if (tile === 7 && this.isDungeonGateOpen(m, x, y)) return false;
        if (m.boss && m.boss.x === x && m.boss.y === y) return true;
      }
      if ((m.blockedTiles || []).includes(tile)) return true;
      if (this.getActiveNpcs(m).some(n => n.x === x && n.y === y)) return true;
      if (this.getTownVisitors().some(v => v.x === x && v.y === y)) return true;
      if ((m.chests || []).some(c => c.x === x && c.y === y)) return true;
      if ((m.props || []).some(p => p.solid !== false && p.x === x && p.y === y)) return true;
      if ((m.ff6Props || []).some(p => p.solid !== false && p.x === x && p.y === y)) return true;
      if ((m.buildings || []).some(b => x === b.doorX && y === b.doorY)) return false;
      if ((m.buildings || []).some(b => {
        const [sx, sy, sw, sh] = b.solidBox;
        return x >= sx && x < sx + sw && y >= sy && y < sy + sh;
      })) return true;
      return false;
    }

    getDesiredDir() {
      if (this.keys["arrowdown"] || this.keys["s"] || this.padDir === 0) return 0;
      if (this.keys["arrowleft"] || this.keys["a"] || this.padDir === 1) return 1;
      if (this.keys["arrowright"] || this.keys["d"] || this.padDir === 2) return 2;
      if (this.keys["arrowup"] || this.keys["w"] || this.padDir === 3) return 3;

      if (this.tapTarget) {
        const dx = this.tapTarget.x - this.player.tx;
        const dy = this.tapTarget.y - this.player.ty;
        if (dx === 0 && dy === 0) {
          this.tapTarget = null;
          return null;
        }
        // 目標がNPCや宝箱で隣接したら調べる
        if (Math.abs(dx) + Math.abs(dy) === 1 && this.tryInteractAt(this.tapTarget.x, this.tapTarget.y)) {
          this.tapTarget = null;
          return null;
        }
        const prefs = Math.abs(dx) >= Math.abs(dy)
          ? [dx > 0 ? 2 : 1, dy > 0 ? 0 : (dy < 0 ? 3 : null)]
          : [dy > 0 ? 0 : 3, dx > 0 ? 2 : (dx < 0 ? 1 : null)];
        for (const d of prefs) {
          if (d === null) continue;
          const [nx, ny] = this.stepCoord(this.player.tx, this.player.ty, d);
          if (!this.isBlocked(nx, ny)) return d;
        }
        this.tapTarget = null;
      }
      return null;
    }

    stepCoord(x, y, dir) {
      if (dir === 0) return [x, y + 1];
      if (dir === 1) return [x - 1, y];
      if (dir === 2) return [x + 1, y];
      return [x, y - 1];
    }

    interactFront() {
      if (this.dialog) {
        if (!this.dialog.confirmCb) this.advanceDialog();
        return;
      }
      if (this.airship && this.currentMapId === "field") {
        this.toggleAirship();
        return;
      }
      if (this.ship && this.currentMapId === "field") {
        this.toggleShip();
        return;
      }
      const [fx, fy] = this.stepCoord(this.player.tx, this.player.ty, this.player.dir);
      if (this.tryInteractAt(fx, fy)) return;
      // 足元のランドマークを再起動
      this.checkStepTrigger(this.player.tx, this.player.ty, true);
    }

    getActiveNpcs(m) {
      if (!m) return [];
      if (this.cb && typeof this.cb.getActiveNpcs === "function") {
        return this.cb.getActiveNpcs(m) || [];
      }
      return m.npcs || [];
    }

    tryInteractAt(x, y) {
      const m = this.map;
      // 停泊中の帆船に乗る
      if (this.currentMapId === "field" && !this.ship && !this.airship && this.hasShipUnlocked() && this.shipPos && this.shipPos.x === x && this.shipPos.y === y) {
        this.boardShip(x, y);
        return true;
      }
      // 停泊中の飛空艇に乗る
      if (this.currentMapId === "field" && !this.airship && this.hasAirshipUnlocked() && this.airshipPos && this.airshipPos.x === x && this.airshipPos.y === y) {
        this.player.tx = this.player.px = this.player.fromX = this.player.toX = x;
        this.player.ty = this.player.py = this.player.fromY = this.player.toY = y;
        this.player.dir = this.airshipPos.dir;
        this.boardAirship();
        return true;
      }
      // NPCチェック
      const npc = this.getActiveNpcs(m).find(n => n.x === x && n.y === y);
      if (npc) {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        if (npc.action === "ferry" && this.cb.onFerryOpen) {
          this.cb.onFerryOpen(npc.portId || this.currentMapId);
          return true;
        }
        if (npc.action === "ship_event" && this.cb.onShipEvent) {
          this.cb.onShipEvent();
          return true;
        }
        if (npc.action === "airship_event" && this.cb.onAirshipEvent) {
          this.cb.onAirshipEvent();
          return true;
        }
        if (npc.questId && this.cb.onQuestNpcTalk) {
          this.cb.onQuestNpcTalk(npc);
          return true;
        }
        if (npc.action === "inn") {
          const cost = this.cb.getInnCost ? this.cb.getInnCost() : 30;
          this.openDialog({
            speaker: npc.name,
            portrait: npc.portrait,
            lines: [`いらっしゃいませ！ 宿泊料は ${cost}G です。パーティ全員の HP・MP を まんたんにしますか？`],
            confirmLabel: `やすむ（${cost}G）`,
            confirmCb: () => {
              this.closeDialog();
              const showAfter = (res) => {
                if (res && res.ok === false) {
                  this.openDialog({
                    speaker: npc.name,
                    portrait: npc.portrait,
                    lines: [`🪙 ゴールドが たりません！（必要：${res.cost}G ／ 所持：${res.gold}G）`]
                  });
                  return;
                }
                this.openDialog({
                  speaker: npc.name,
                  portrait: npc.portrait,
                  lines: [`☀️ おはようございます！ ${cost}G おあずかりしました。ぐっすり やすんで、ぜんいんの HP・MP が まんたんに なりました！`]
                });
              };
              if (this.cb.onInnHeal) {
                this.cb.onInnHeal(showAfter);
              } else {
                showAfter({ ok: true, cost });
              }
            }
          });
          return true;
        }
        if (npc.action === "town_tab") {
          this.openDialog({
            speaker: npc.name,
            portrait: npc.portrait,
            lines: npc.lines,
            onFinish: () => {
              if (this.cb.onOpenTownTab) this.cb.onOpenTownTab(npc.tab);
            }
          });
          return true;
        }
        this.openDialog({
          speaker: npc.name,
          portrait: npc.portrait,
          lines: npc.lines
        });
        return true;
      }
      // 街に遊びに来ている改心魔物チェック
      const visitor = this.getTownVisitors().find(v => v.x === x && v.y === y);
      if (visitor) {
        if (window.gameAudio) window.gameAudio.sfxHeal();
        if (this.cb.onTownVisitorTalk) this.cb.onTownVisitorTalk(visitor);
        this.openDialog({
          speaker: `🎵 ${visitor.name}（改心）`,
          lines: visitor.lines || [`「${visitor.name}だよ！ あの時はありがとう♪ みんなに元気のおすそわけ（きずな+5%）！」`]
        });
        return true;
      }
      // 宝箱チェック
      const chest = (m.chests || []).find(c => c.x === x && c.y === y);
      if (chest) {
        const opened = this.cb.isChestOpened ? this.cb.isChestOpened(chest.id) : false;
        if (opened) {
          this.openDialog({ speaker: "宝箱", lines: ["宝箱は からっぽだ。"] });
        } else {
          if (window.gameAudio) window.gameAudio.sfxFanfare();
          if (this.cb.onOpenChest) this.cb.onOpenChest(chest);
          this.openDialog({ speaker: "宝箱", lines: [chest.message] });
        }
        return true;
      }
      // ドラクエ風ダンジョンのギミック（ボス・封印の扉・音叉スイッチ・回復の泉）
      if (this.isDungeonMap(m)) {
        if (m.boss && m.boss.x === x && m.boss.y === y) {
          if (window.gameAudio) window.gameAudio.sfxConfirm();
          this.openDialog({
            speaker: `👑 ボス：${m.boss.name}`,
            lines: [m.boss.prompt || `${m.boss.name} が 待ちかまえている！ 決戦に挑むか？`],
            confirmLabel: "⚔ ボスに挑む！",
            confirmCb: () => {
              if (this.cb.onDungeonBossBattle) this.cb.onDungeonBossBattle(m.boss.stageId);
            }
          });
          return true;
        }
        const gate = (m.gates || []).find(g => g.x === x && g.y === y);
        if (gate && !this.isDungeonGateOpen(m, x, y)) {
          if (window.gameAudio) window.gameAudio.sfxWrong();
          this.openDialog({
            speaker: gate.label || "🚪 封印の扉",
            lines: [gate.lockedMsg || "かたく閉ざされた『封印の扉』だ！ このフロアのどこかにある『🔘 音叉スイッチ』を探して鳴らそう！"]
          });
          return true;
        }
        const sw = (m.switches || []).find(s => s.x === x && s.y === y);
        if (sw) {
          this.activateDungeonSwitch(sw);
          return true;
        }
        const hs = (m.healSprings || []).find(h => h.x === x && h.y === y);
        if (hs) {
          this.useDungeonHealSpring(hs);
          return true;
        }
      }
      // 街や室内オブジェを調べる
      const prop = (m.props || []).find(p => p.x === x && p.y === y && p.desc)
        || (m.ff6Props || []).find(p => p.x === x && p.y === y && p.desc);
      if (prop) {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.openDialog({
          speaker: prop.label || "オブジェ",
          lines: [prop.desc]
        });
        return true;
      }
      // フィールドの道標を調べる
      if (this.currentMapId === "field" && Array.isArray(m.signposts)) {
        const sg = m.signposts.find(s => s.x === x && s.y === y);
        if (sg) {
          if (window.gameAudio) window.gameAudio.sfxConfirm();
          this.openDialog({ speaker: sg.title || "🪧 道しるべ", lines: [sg.text] });
          return true;
        }
      }
      // フィールドの名所モニュメントを調べる
      if (this.currentMapId === "field" && Array.isArray(m.wonders)) {
        const wd = m.wonders.find(w => w.x === x && w.y === y);
        if (wd) {
          const found = this.cb.isWonderFound ? this.cb.isWonderFound(wd.id) : false;
          if (!found && this.cb.onDiscoverWonder) this.cb.onDiscoverWonder(wd);
          if (window.gameAudio) (found ? window.gameAudio.sfxConfirm() : window.gameAudio.sfxFanfare());
          this.openDialog({
            speaker: `${wd.icon || "🏛"} ${wd.name}`,
            lines: found
              ? [wd.desc, "（発見済み：冒険図鑑にスタンプが記録されています）"]
              : [wd.desc, `🎉 世界の名所を発見！ スタンプGET＆経験値+${wd.exp || 60}・きずな+${wd.bond || 20}%！`]
          });
          return true;
        }
      }
      // キラキラ採取ポイントを調べる
      if (this.currentMapId === "field" && Array.isArray(m.sparkles)) {
        const sp = m.sparkles.find(s => s.x === x && s.y === y);
        if (sp && (!this.cb.isSparkleCollected || !this.cb.isSparkleCollected(sp.id))) {
          if (window.gameAudio) window.gameAudio.sfxFanfare();
          if (this.cb.onCollectSparkle) this.cb.onCollectSparkle(sp);
          this.openDialog({ speaker: "✨ キラキラ発見！", lines: [sp.text] });
          return true;
        }
      }
      return false;
    }

    checkStepTrigger(x, y, force = false) {
      if (!force && this.cb.onStep) this.cb.onStep();
      // ドラクエ風ダンジョンの踏破ギミック（スイッチ・回復の泉）
      if (this.isDungeonMap(this.map)) {
        const sw = (this.map.switches || []).find(s => s.x === x && s.y === y);
        if (sw && !this.openedDungeonSwitches.has(sw.id)) {
          this.tapTarget = null; this.keys = {}; this.padDir = null;
          this.activateDungeonSwitch(sw);
          return;
        }
        const hs = (this.map.healSprings || []).find(h => h.x === x && h.y === y);
        if (hs && (force || this.lastTriggerKey !== `heal:${this.currentMapId}:${x},${y}`)) {
          this.lastTriggerKey = `heal:${this.currentMapId}:${x},${y}`;
          this.tapTarget = null; this.keys = {}; this.padDir = null;
          this.useDungeonHealSpring(hs);
          return;
        }
      }
      // フィールドのキラキラ採取（踏むと自動獲得）
      if (this.currentMapId === "field" && Array.isArray(this.map.sparkles)) {
        const sp = this.map.sparkles.find(s => s.x === x && s.y === y);
        if (sp && (!this.cb.isSparkleCollected || !this.cb.isSparkleCollected(sp.id))) {
          if (window.gameAudio) window.gameAudio.sfxFanfare();
          if (this.cb.onCollectSparkle) this.cb.onCollectSparkle(sp);
          this.tapTarget = null;
          this.keys = {};
          this.padDir = null;
          this.openDialog({ speaker: "✨ キラキラ発見！", lines: [sp.text] });
          return;
        }
      }
      // フィールドの名所モニュメント（近づくと初回自動発見）
      if (this.currentMapId === "field" && Array.isArray(this.map.wonders)) {
        const wd = this.map.wonders.find(w => Math.abs(w.x - x) <= 1 && Math.abs(w.y - y) <= 1);
        if (wd && (!this.cb.isWonderFound || !this.cb.isWonderFound(wd.id))) {
          if (window.gameAudio) window.gameAudio.sfxFanfare();
          if (this.cb.onDiscoverWonder) this.cb.onDiscoverWonder(wd);
          this.tapTarget = null;
          this.keys = {};
          this.padDir = null;
          this.openDialog({
            speaker: `${wd.icon || "🏛"} ${wd.name}`,
            lines: [wd.desc, `🎉 世界の名所を発見！ スタンプGET＆経験値+${wd.exp || 60}・きずな+${wd.bond || 20}%！`]
          });
          return;
        }
      }
      const key = `${this.currentMapId}:${x},${y}`;
      if (!force && this.lastTriggerKey === key) return;
      const lm = (this.map.landmarks || []).find(l => l.x === x && l.y === y);
      if (!lm) {
        this.lastTriggerKey = "";
        return;
      }
      this.lastTriggerKey = key;
      this.tapTarget = null;
      this.keys = {};
      this.padDir = null;

      if (lm.action === "warp") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.start(lm.targetMap, lm.targetX, lm.targetY, lm.targetDir);
        return;
      }
      if (lm.action === "enter_interior") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.lastTownReturn = {
          mapId: this.currentMapId,
          x: typeof lm.returnX === "number" ? lm.returnX : x,
          y: typeof lm.returnY === "number" ? lm.returnY : Math.min(this.map.height - 1, y + 1),
          dir: 0
        };
        const target = this.data.maps[lm.targetMap];
        if (target) {
          this.start(lm.targetMap, target.spawn.x, target.spawn.y, target.spawn.dir);
        }
        return;
      }
      if (lm.action === "exit_interior") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        const ret = this.lastTownReturn || { mapId: "town", x: 11, y: 5, dir: 0 };
        this.start(ret.mapId, ret.x, ret.y, ret.dir);
        return;
      }
      if (lm.action === "shrine") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.openDialog({
          speaker: lm.label,
          lines: [`${lm.label} で 焚き火を囲んで やすみますか？（HP・MP 60%かいふく＆仲間トーク）`],
          confirmLabel: "やすむ（焚き火トーク）",
          confirmCb: () => {
            if (this.cb.onShrineRest) this.cb.onShrineRest(lm);
          }
        });
        return;
      }
      if (lm.action === "inn") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        const cost = this.cb.getInnCost ? this.cb.getInnCost() : 30;
        this.openDialog({
          speaker: "やすらぎの宿屋",
          lines: [`いらっしゃいませ！ 宿泊料は ${cost}G です。パーティ全員の HP・MP を まんたんにしますか？`],
          confirmLabel: `やすむ（${cost}G）`,
          confirmCb: () => {
            this.closeDialog();
            const showAfter = (res) => {
              if (res && res.ok === false) {
                this.openDialog({
                  speaker: "やすらぎの宿屋",
                  lines: [`🪙 ゴールドが たりません！（必要：${res.cost}G ／ 所持：${res.gold}G）`]
                });
                return;
              }
              this.openDialog({
                speaker: "やすらぎの宿屋",
                lines: [`☀️ おはようございます！ ${cost}G おあずかりしました。ぐっすり やすんで、ぜんいんの HP・MP が まんたんに なりました！`]
              });
            };
            if (this.cb.onInnHeal) {
              this.cb.onInnHeal(showAfter);
            } else {
              showAfter({ ok: true, cost });
            }
          }
        });
        return;
      }
      if (lm.action === "town_tab") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        if (this.cb.onOpenTownTab) this.cb.onOpenTownTab(lm.tab);
        return;
      }
      if (lm.action === "dungeon_stairs") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        if (lm.targetMap && this.data.maps[lm.targetMap]) {
          this.start(lm.targetMap, lm.targetX, lm.targetY, lm.targetDir ?? 3);
        }
        return;
      }
      if (lm.action === "exit_dungeon") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.openDialog({
          speaker: "▲ ダンジョンの入口",
          lines: ["ダンジョンから出て フィールドへ もどりますか？"],
          confirmLabel: "外へ出る",
          confirmCb: () => {
            const ret = lm.exitTo || this.map.exitTo || { mapId: "field", x: 222, y: 214, dir: 0 };
            this.start(ret.mapId || "field", ret.x, ret.y, ret.dir ?? 0);
          }
        });
        return;
      }
      if (lm.action === "stage") {
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.openDialog({
          speaker: lm.label,
          lines: [lm.prompt || `${lm.label} へ はいりますか？`],
          confirmLabel: "はい（出発する！）",
          confirmCb: () => {
            this.closeDialog();
            if (this.cb.onEnterStage) this.cb.onEnterStage(lm.stageId);
          }
        });
      }
    }

    /** 音叉スイッチ起動（封印の扉を解除） */
    activateDungeonSwitch(sw) {
      if (this.openedDungeonSwitches.has(sw.id)) {
        this.openDialog({
          speaker: sw.label || "🔘 音叉スイッチ",
          lines: ["音叉スイッチは すでに澄んだ光を放っている！ 封印の扉は開かれているぞ！"]
        });
        return;
      }
      this.openedDungeonSwitches.add(sw.id);
      this.dungeonFlashTimer = 0.65;
      if (window.gameAudio) window.gameAudio.sfxFanfare();
      this.openDialog({
        speaker: sw.label || "🔘 音叉スイッチ",
        lines: [sw.message || "キーン……！ 美しい音色が迷宮に響きわたり、遠くの『封印の扉』が開いた！"]
      });
    }

    /** ダンジョン内の回復の泉で全回復 */
    useDungeonHealSpring(hs) {
      if (window.gameAudio) window.gameAudio.sfxHeal();
      if (this.cb.onDungeonHealSpring) this.cb.onDungeonHealSpring();
      this.openDialog({
        speaker: hs.label || "💧 回復の泉",
        lines: ["澄んだ泉の水で 疲れがすーっと癒やされた！ パーティ全員の HP・MP が まんたんになった！"]
      });
    }

    openScript(scriptLines, onFinish) {
      if (!Array.isArray(scriptLines) || scriptLines.length === 0) {
        if (onFinish) onFinish();
        return;
      }
      this.dialog = {
        script: scriptLines,
        lines: scriptLines.map(s => s.text || ""),
        idx: 0,
        onFinish: onFinish || null,
        confirmCb: null
      };
      this.renderDialogDOM();
    }

    openDialog(cfg) {
      this.dialog = {
        speaker: cfg.speaker || "",
        portrait: cfg.portrait || "",
        lines: cfg.lines || [""],
        idx: 0,
        onFinish: cfg.onFinish || null,
        confirmLabel: cfg.confirmLabel || "はい",
        confirmCb: cfg.confirmCb || null,
        altLabel: cfg.altLabel || "",
        altCb: cfg.altCb || null
      };
      this.renderDialogDOM();
    }

    advanceDialog() {
      if (!this.dialog) return;
      if (this.dialog.idx + 1 < this.dialog.lines.length) {
        this.dialog.idx++;
        if (window.gameAudio) window.gameAudio.sfxConfirm();
        this.renderDialogDOM();
      } else {
        const done = this.dialog.onFinish;
        this.closeDialog();
        if (done) done();
      }
    }

    closeDialog() {
      this.dialog = null;
      const box = document.getElementById("ff6-dialog-box");
      if (box) box.classList.add("hidden");
    }

    renderDialogDOM() {
      const box = document.getElementById("ff6-dialog-box");
      if (!box || !this.dialog) return;
      box.classList.remove("hidden");

      const cur = this.dialog.script ? this.dialog.script[this.dialog.idx] : null;
      const speaker = cur ? (cur.speaker || "") : this.dialog.speaker;
      const portraitSrc = cur ? (cur.portrait || "") : this.dialog.portrait;
      const text = cur ? (cur.text || "") : this.dialog.lines[this.dialog.idx];

      const EXPR_INDEX = {
        normal: 0, happy: 1, surprised: 2, angry: 3, sad: 4,
        idea: 5, confident: 6, cheer: 7, shy: 8, determined: 9
      };
      const SHEET_MAP = {
        yukko: "assets/portraits/portraits_yukko_10.jpg",
        kocchan: "assets/portraits/portraits_kocchan_10.jpg",
        machan: "assets/portraits/portraits_machan_10.jpg",
        mackey: "assets/portraits/portraits_mackey_10.jpg",
        kotokappa: "assets/portraits/portraits_kotokappa_10.jpg"
      };
      const detectCharKey = (src, spk) => {
        const s = (src || "") + " " + (spk || "");
        if (s.includes("yukko") || s.includes("ゆっこ")) return "yukko";
        if (s.includes("kocchan") || s.includes("こっちゃん")) return "kocchan";
        if (s.includes("machan") || s.includes("まーちゃん")) return "machan";
        if (s.includes("kotokappa") || s.includes("ことかっぱ")) return "kotokappa";
        if (s.includes("mackey") || s.includes("マッキー")) return "mackey";
        return null;
      };
      const detectExpr = (explicitExpr, txt) => {
        if (explicitExpr && explicitExpr in EXPR_INDEX) return EXPR_INDEX[explicitExpr];
        const t = txt || "";
        if (t.includes("！？") || t.includes("ぷはっ") || t.includes("たいへん")) return EXPR_INDEX.surprised;
        if (t.includes("わーい") || t.includes("やった") || t.includes("ありがとう") || t.includes("ピカピカ") || t.includes("大勝利") || t.includes("ニコニコ")) return EXPR_INDEX.happy;
        if (t.includes("ぷんぷん") || t.includes("妨害") || t.includes("ゆるさない")) return EXPR_INDEX.angry;
        if (t.includes("困って") || t.includes("苦しんで") || t.includes("かすれて") || t.includes("泣いてる") || t.includes("おしかった")) return EXPR_INDEX.sad;
        if (t.includes("ヒント") || t.includes("秘密") || t.includes("設計図") || t.includes("謎") || t.includes("解読")) return EXPR_INDEX.idea;
        if (t.includes("みごと") || t.includes("完璧") || t.includes("任せて") || t.includes("わっはっは")) return EXPR_INDEX.confident;
        if (t.includes("応援") || t.includes("ファイト") || t.includes("届けましょう") || t.includes("出発しましょう")) return EXPR_INDEX.cheer;
        if (t.includes("えへへ") || t.includes("照れ")) return EXPR_INDEX.shy;
        if (t.includes("決戦") || t.includes("いくよー") || t.includes("突破") || t.includes("必ず取り戻せ")) return EXPR_INDEX.determined;
        return EXPR_INDEX.normal;
      };

      const detectVillagerPortraitIdx = (src, spk) => {
        if (typeof src === "string" && src.startsWith("villager:")) {
          const n = parseInt(src.slice(9), 10);
          if (!Number.isNaN(n) && n >= 0 && n < 10) return n;
        }
        const s = spk || "";
        if (!s || s.includes("宝箱") || s.includes("道しるべ") || s.includes("キラキラ") || s.includes("名所") || s.includes("ほこら")) return -1;
        if (s.includes("船長") || s.includes("漁師") || s.includes("釣り")) return 4;
        if (s.includes("造船") || s.includes("親方") || s.includes("技師") || s.includes("整備士") || s.includes("鍛冶")) return 5;
        if (s.includes("門番") || s.includes("兵士") || s.includes("隊長") || s.includes("剣豪")) return 6;
        if (s.includes("女将") || s.includes("薬草")) return 7;
        if (s.includes("楽士") || s.includes("詩人") || s.includes("音楽家")) return 8;
        if (s.includes("郵便") || s.includes("ガイド") || s.includes("探検") || s.includes("案内人")) return 9;
        if (s.includes("パン屋") || s.includes("番頭")) return 0;
        if (s.includes("お花") || s.includes("看板娘") || s.includes("お姉さん") || s.includes("市場") || s.includes("娘")) return 1;
        if (s.includes("少年") || s.includes("子ども")) return 2;
        if (s.includes("じいさん") || s.includes("おじいさん") || s.includes("図書館長") || s.includes("灯台守") || s.includes("村長") || s.includes("老学者") || s.includes("フクロウ") || s.includes("鑑定士")) return 3;
        return -1;
      };

      const portrait = document.getElementById("ff6-dialog-portrait");
      const charKey = detectCharKey(portraitSrc && portraitSrc.startsWith("villager:") ? "" : portraitSrc, speaker);
      const villagerPIdx = charKey ? -1 : detectVillagerPortraitIdx(portraitSrc, speaker);
      if (charKey && SHEET_MAP[charKey]) {
        const exprIdx = detectExpr(cur ? cur.expr : this.dialog.expr, text);
        const col = exprIdx % 5;
        const row = Math.floor(exprIdx / 5);
        portrait.className = "ff6-dialog-portrait expr-sheet";
        portrait.style.backgroundImage = `url('${SHEET_MAP[charKey]}')`;
        portrait.style.backgroundPosition = `${col * 25}% ${row * 100}%`;
      } else if (villagerPIdx >= 0) {
        const col = villagerPIdx % 5;
        const row = Math.floor(villagerPIdx / 5);
        portrait.className = "ff6-dialog-portrait expr-sheet";
        portrait.style.backgroundImage = "url('assets/portraits/villagers_portraits_10.jpg')";
        portrait.style.backgroundPosition = `${col * 25}% ${row * 100}%`;
      } else if (portraitSrc) {
        portrait.className = "ff6-dialog-portrait";
        portrait.style.backgroundImage = `url('${portraitSrc}')`;
        portrait.style.backgroundPosition = "center";
      } else {
        portrait.className = "ff6-dialog-portrait hidden";
        portrait.style.backgroundImage = "";
      }

      document.getElementById("ff6-dialog-speaker").textContent = speaker;
      document.getElementById("ff6-dialog-text").textContent = text;

      const actions = document.getElementById("ff6-dialog-actions");
      actions.innerHTML = "";
      if (this.dialog.confirmCb) {
        const yesBtn = document.createElement("button");
        yesBtn.className = "btn-primary-gold ff6-dlg-btn";
        yesBtn.textContent = this.dialog.confirmLabel;
        yesBtn.onclick = () => {
          const fn = this.dialog.confirmCb;
          this.closeDialog();
          fn();
        };
        actions.appendChild(yesBtn);
        if (this.dialog.altCb) {
          const altBtn = document.createElement("button");
          altBtn.className = "btn-small ff6-dlg-btn";
          altBtn.style.borderColor = "#38bdf8";
          altBtn.style.color = "#bae6fd";
          altBtn.textContent = this.dialog.altLabel || "べつの行動";
          altBtn.onclick = () => {
            const fn = this.dialog.altCb;
            this.closeDialog();
            fn();
          };
          actions.appendChild(altBtn);
        }
        const noBtn = document.createElement("button");
        noBtn.className = "btn-small ff6-dlg-btn";
        noBtn.textContent = "やめる";
        noBtn.onclick = () => this.closeDialog();
        actions.appendChild(noBtn);
      } else {
        const nextBtn = document.createElement("button");
        nextBtn.className = "btn-small ff6-dlg-btn";
        nextBtn.textContent = this.dialog.idx + 1 < this.dialog.lines.length ? "つぎへ ▶" : "とじる";
        nextBtn.onclick = () => this.advanceDialog();
        actions.appendChild(nextBtn);
      }
    }

    setEncounterGrace(sec = 3.0) {
      this.encounterGrace = Math.max(this.encounterGrace, sec);
    }

    isValidMonsterTile(x, y) {
      const m = this.map;
      if (!m || this.currentMapId !== "field") return false;
      if (x < 2 || y < 2 || x >= m.width - 2 || y >= m.height - 2) return false;
      const tid = this.getTile(m, x, y);
      // 草原・花畑・森・雪原・砂浜・天空床のみ出現（道・海・山・橋は安全）
      if (![0, 1, 4, 5, 7, 14].includes(tid)) return false;
      if ((m.landmarks || []).some(l => Math.abs(l.x - x) <= 3 && Math.abs(l.y - y) <= 3)) return false;
      if ((m.chests || []).some(c => Math.abs(c.x - x) <= 1 && Math.abs(c.y - y) <= 1)) return false;
      return true;
    }

    pickMonsterForTile(tid) {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      if (tid === 4) {
        return pick([
          { name: "メロディバット", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, hp: 115, atk: 16, shield: 2, weak: ["jp"], bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp" },
          { name: "リーフスピリット", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 120, atk: 16, shield: 2, weak: ["jp", "math"], bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp" },
          { name: "キノコマジシャン", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 125, atk: 17, shield: 2, weak: ["jp"], bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp" },
          { name: "ブックミミック", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 135, atk: 18, shield: 3, weak: ["jp"], bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp" }
        ]);
      }
      if (tid === 7) {
        return pick([
          { name: "マグマクラブ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 130, atk: 18, shield: 3, weak: ["math"], bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "math" },
          { name: "スターライトクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 135, atk: 18, shield: 3, weak: ["math", "jp"], bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "mix" },
          { name: "サンゴタートル", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, hp: 140, atk: 17, shield: 3, weak: ["math"], bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "math" }
        ]);
      }
      if (tid === 5) {
        return pick([
          { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 145, atk: 19, shield: 3, weak: ["jp"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "jp" },
          { name: "ユキダルマナイト", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 150, atk: 20, shield: 3, weak: ["math"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "math" },
          { name: "ギアスライム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, hp: 140, atk: 18, shield: 3, weak: ["math"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "math" }
        ]);
      }
      if (tid === 14) {
        return pick([
          { name: "クラウドウィスプ", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 145, atk: 19, shield: 3, weak: ["jp"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "jp" },
          { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 165, atk: 21, shield: 3, weak: ["math", "jp"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "mix" },
          { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 145, atk: 19, shield: 3, weak: ["jp"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "jp" }
        ]);
      }
      return pick([
        { name: "クリスタルスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 95, atk: 13, shield: 2, weak: ["math"], bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "math" },
        { name: "かぜうさぎ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 100, atk: 14, shield: 2, weak: ["math"], bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "math" },
        { name: "ハニービーナイト", sheet: "assets/monsters/monsters_nature_hd.png", idx: 3, hp: 112, atk: 15, shield: 2, weak: ["math", "jp"], bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "mix" },
        { name: "リーフスピリット", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 110, atk: 15, shield: 2, weak: ["math", "jp"], bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "mix" }
      ]);
    }

    syncFieldMonsters() {
      if (this.currentMapId !== "field" || !this.map) {
        this.fieldMonsters = [];
        return;
      }
      const p = this.player;
      // 遠すぎるシンボルを整理
      this.fieldMonsters = this.fieldMonsters.filter(fm => Math.hypot(fm.px - p.px, fm.py - p.py) <= 24);
      const targetCount = 12;
      let guard = 0;
      while (this.fieldMonsters.length < targetCount && guard < 90) {
        guard++;
        const angle = Math.random() * Math.PI * 2;
        const dist = 6 + Math.random() * 13;
        const x = Math.round(p.tx + Math.cos(angle) * dist);
        const y = Math.round(p.ty + Math.sin(angle) * dist);
        if (!this.isValidMonsterTile(x, y)) continue;
        if (this.fieldMonsters.some(fm => Math.abs(fm.tx - x) <= 2 && Math.abs(fm.ty - y) <= 2)) continue;
        const tid = this.getTile(this.map, x, y);
        const rareCount = this.fieldMonsters.filter(f => f.isRare).length;
        let def;
        if (rareCount < 2 && this.timeOfDay === "night" && Math.random() < 0.22) {
          def = Math.random() < 0.5
            ? { name: "🌙 スターライトファントム", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 135, atk: 17, shield: 3, weak: ["math", "jp"], bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "mix", isRare: true, isNightRare: true }
            : { name: "🌙 ムーンうさぎ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 120, atk: 15, shield: 2, weak: ["math", "jp"], bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "mix", isRare: true, isNightRare: true };
        } else if (rareCount < 2 && Math.random() < 0.14) {
          def = Math.random() < 0.5
            ? { name: "✨ ゴールドスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 110, atk: 14, shield: 2, weak: ["math", "jp"], bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "mix", isRare: true }
            : { name: "✨ プリズムうさぎ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 115, atk: 14, shield: 2, weak: ["math", "jp"], bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "mix", isRare: true };
        } else {
          def = this.pickMonsterForTile(tid);
        }
        this.fieldMonsters.push({
          id: this.monsterIdSeq++,
          ...def,
          tx: x, ty: y, px: x, py: y,
          fromX: x, fromY: y, toX: x, toY: y,
          moving: false, moveProgress: 0,
          waitTimer: 0.4 + Math.random() * 1.4,
          alert: false,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    updateFieldMonsters(dt) {
      if (this.currentMapId !== "field") return;
      if (this.encounterGrace > 0) this.encounterGrace = Math.max(0, this.encounterGrace - dt);
      this.syncFieldMonsters();

      const p = this.player;
      const isSafeVehicle = this.airship || this.ship;
      for (let i = 0; i < this.fieldMonsters.length; i++) {
        const fm = this.fieldMonsters[i];
        const distToPlayer = Math.hypot(fm.px - p.px, fm.py - p.py);
        fm.alert = !isSafeVehicle && this.encounterGrace <= 0 && distToPlayer <= (fm.isRare ? 5.5 : 4.2);

        if (fm.moving) {
          const spd = fm.alert ? (fm.isRare ? 3.5 : 3.2) : 1.9;
          fm.moveProgress += dt * spd;
          if (fm.moveProgress >= 1) {
            fm.tx = fm.px = fm.toX;
            fm.ty = fm.py = fm.toY;
            fm.moving = false;
            fm.moveProgress = 0;
            fm.waitTimer = fm.alert ? 0.12 : (0.7 + Math.random() * 1.5);
          } else {
            fm.px = fm.fromX + (fm.toX - fm.fromX) * fm.moveProgress;
            fm.py = fm.fromY + (fm.toY - fm.fromY) * fm.moveProgress;
          }
        } else {
          fm.waitTimer -= dt;
          if (fm.waitTimer <= 0) {
            const dirs = [0, 1, 2, 3];
            let chosenDir = null;
            if (fm.alert) {
              // 金色レア魔物はプレイヤーから逃げる！ 通常魔物は追いかける
              const dx = fm.isRare ? (fm.tx - p.tx) : (p.tx - fm.tx);
              const dy = fm.isRare ? (fm.ty - p.ty) : (p.ty - fm.ty);
              const prefs = Math.abs(dx) >= Math.abs(dy)
                ? [dx > 0 ? 2 : (dx < 0 ? 1 : null), dy > 0 ? 0 : (dy < 0 ? 3 : null)]
                : [dy > 0 ? 0 : (dy < 0 ? 3 : null), dx > 0 ? 2 : (dx < 0 ? 1 : null)];
              for (const d of prefs) {
                if (d === null) continue;
                const [nx, ny] = this.stepCoord(fm.tx, fm.ty, d);
                if (this.isValidMonsterTile(nx, ny)) { chosenDir = d; break; }
              }
            } else {
              const shuffled = dirs.sort(() => Math.random() - 0.5);
              for (const d of shuffled) {
                const [nx, ny] = this.stepCoord(fm.tx, fm.ty, d);
                if (this.isValidMonsterTile(nx, ny)) { chosenDir = d; break; }
              }
            }
            if (chosenDir !== null) {
              const [nx, ny] = this.stepCoord(fm.tx, fm.ty, chosenDir);
              fm.fromX = fm.tx; fm.fromY = fm.ty;
              fm.toX = nx; fm.toY = ny;
              fm.moving = true; fm.moveProgress = 0;
            } else {
              fm.waitTimer = 0.8;
            }
          }
        }

        // 接触判定（シンボルエンカウント発動！）
        if (!isSafeVehicle && this.encounterGrace <= 0 && !this.dialog && Math.hypot(fm.px - p.px, fm.py - p.py) < 0.65) {
          this.fieldMonsters.splice(i, 1);
          this.tapTarget = null;
          this.keys = {};
          this.padDir = null;
          this.encounterGrace = 3.0;
          if (window.gameAudio) window.gameAudio.sfxBreak();
          if (this.cb.onSymbolEncounter) {
            this.cb.onSymbolEncounter(fm);
          }
          return;
        }
      }
    }

    /** ダンジョン内の徘徊モンスターAI（通路をパトロールし、近づくと追跡！） */
    updateDungeonMonsters(dt) {
      const m = this.map;
      if (!this.isDungeonMap(m) || this.dungeonMonsters.length === 0) return;
      if (this.encounterGrace > 0) this.encounterGrace = Math.max(0, this.encounterGrace - dt);
      const p = this.player;
      const canStepMob = (nx, ny) => {
        if (nx <= 0 || ny <= 0 || nx >= m.width - 1 || ny >= m.height - 1) return false;
        const tid = this.getTile(m, nx, ny);
        if (tid === 1 || tid === 3 || tid === 5 || tid === 7) return false;
        if (m.boss && Math.abs(m.boss.x - nx) <= 2 && Math.abs(m.boss.y - ny) <= 1) return false;
        if ((m.landmarks || []).some(l => l.x === nx && l.y === ny)) return false;
        if ((m.chests || []).some(c => c.x === nx && c.y === ny)) return false;
        if ((m.healSprings || []).some(h => h.x === nx && h.y === ny)) return false;
        return true;
      };
      for (let i = 0; i < this.dungeonMonsters.length; i++) {
        const dm = this.dungeonMonsters[i];
        const dist = Math.hypot(dm.px - p.px, dm.py - p.py);
        dm.alert = this.encounterGrace <= 0 && dist <= 3.8;
        if (dm.moving) {
          const spd = dm.alert ? 2.6 : 1.5;
          dm.moveProgress += dt * spd;
          if (dm.moveProgress >= 1) {
            dm.tx = dm.px = dm.toX;
            dm.ty = dm.py = dm.toY;
            dm.moving = false;
            dm.moveProgress = 0;
            dm.waitTimer = dm.alert ? 0.22 : (0.7 + Math.random() * 1.1);
          } else {
            dm.px = dm.fromX + (dm.toX - dm.fromX) * dm.moveProgress;
            dm.py = dm.fromY + (dm.toY - dm.fromY) * dm.moveProgress;
          }
        } else {
          dm.waitTimer -= dt;
          if (dm.waitTimer <= 0) {
            let chosenDir = null;
            if (dm.alert) {
              const dx = p.tx - dm.tx;
              const dy = p.ty - dm.ty;
              const prefs = Math.abs(dx) >= Math.abs(dy)
                ? [dx > 0 ? 2 : (dx < 0 ? 1 : null), dy > 0 ? 0 : (dy < 0 ? 3 : null)]
                : [dy > 0 ? 0 : (dy < 0 ? 3 : null), dx > 0 ? 2 : (dx < 0 ? 1 : null)];
              for (const d of prefs) {
                if (d === null) continue;
                const [nx, ny] = this.stepCoord(dm.tx, dm.ty, d);
                if (canStepMob(nx, ny)) { chosenDir = d; break; }
              }
            } else {
              const dirs = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
              for (const d of dirs) {
                const [nx, ny] = this.stepCoord(dm.tx, dm.ty, d);
                if (canStepMob(nx, ny)) { chosenDir = d; break; }
              }
            }
            if (chosenDir !== null) {
              const [nx, ny] = this.stepCoord(dm.tx, dm.ty, chosenDir);
              dm.fromX = dm.tx; dm.fromY = dm.ty;
              dm.toX = nx; dm.toY = ny;
              dm.moving = true; dm.moveProgress = 0;
            } else {
              dm.waitTimer = 0.8;
            }
          }
        }
        if (this.encounterGrace <= 0 && !this.dialog && Math.hypot(dm.px - p.px, dm.py - p.py) < 0.62) {
          this.dungeonMonsters.splice(i, 1);
          if (dm.key) this.defeatedDungeonMonsters.add(dm.key);
          this.tapTarget = null;
          this.keys = {};
          this.padDir = null;
          this.encounterGrace = 3.0;
          if (window.gameAudio) window.gameAudio.sfxBreak();
          if (this.cb.onSymbolEncounter) this.cb.onSymbolEncounter(dm);
          return;
        }
      }
    }

    getTownVisitors() {
      if (this.currentMapId === "field" || !this.cb.getTownRedeemedVisitors) return [];
      return this.cb.getTownRedeemedVisitors(this.currentMapId) || [];
    }

    cycleTimeOfDay() {
      const order = ["morning", "evening", "night"];
      this.timeOfDay = order[(order.indexOf(this.timeOfDay) + 1) % order.length];
      this.timeOfDayTimer = 0;
      if (this.cb.onTimeOfDayChange) this.cb.onTimeOfDayChange(this.timeOfDay);
      return this.timeOfDay;
    }

    update(dt) {
      this.time += dt;
      if (this.currentMapId === "field" && !this.dialog) {
        this.timeOfDayTimer += dt;
        if (this.timeOfDayTimer >= 75) {
          this.cycleTimeOfDay();
        }
      }
      const targetAlt = (this.airship && this.currentMapId === "field") ? 1 : 0;
      if (this.airshipAlt < targetAlt) {
        this.airshipAlt = Math.min(targetAlt, this.airshipAlt + dt * 2.8);
      } else if (this.airshipAlt > targetAlt) {
        this.airshipAlt = Math.max(targetAlt, this.airshipAlt - dt * 3.0);
      }

      // 飛空艇のクリスタル推進パーティクル更新
      if (this.airshipParticles.length > 0) {
        for (let i = this.airshipParticles.length - 1; i >= 0; i--) {
          const pt = this.airshipParticles[i];
          pt.life -= dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          if (pt.life <= 0) this.airshipParticles.splice(i, 1);
        }
      }

      // 帆船の白い航跡（波しぶき）パーティクル更新
      if (this.shipParticles.length > 0) {
        for (let i = this.shipParticles.length - 1; i >= 0; i--) {
          const pt = this.shipParticles[i];
          pt.life -= dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          if (pt.life <= 0) this.shipParticles.splice(i, 1);
        }
      }

      if (this.dialog) return;

      const p = this.player;
      const isDash = this.dash || this.keys["shift"];
      const isFlying = this.airship && this.currentMapId === "field";
      const isSailing = this.ship && this.currentMapId === "field";
      const curTile = this.getTile(this.map, p.tx, p.ty);
      const roadMult = (!isFlying && !isSailing && this.currentMapId === "field" && curTile === 2) ? 1.35 : 1.0;
      const moveSpeed = isFlying ? 16.5 : (isSailing ? 9.6 : (isDash ? 11.5 : 5.6) * roadMult);

      if (p.moving) {
        p.moveProgress += dt * moveSpeed;
        if (p.moveProgress >= 1) {
          p.tx = p.px = p.toX;
          p.ty = p.py = p.toY;
          p.moving = false;
          p.moveProgress = 0;
          p.walkFrame = 0;
          if (this.currentMapId === "field") this.revealFogAt(p.tx, p.ty);
          if (this.isDungeonMap(this.map)) this.revealDungeonFogAt(p.tx, p.ty);
          if (isFlying) {
            this.airshipPos = { x: p.tx, y: p.ty, dir: p.dir };
            this.notifyContinent();
          } else if (isSailing) {
            const landTile = this.getTile(this.map, p.tx, p.ty);
            if (landTile !== 3 && landTile !== 6) {
              // 陸地・砂浜に接岸して自動下船！ 船は直前の海マスに停泊
              this.shipPos = { x: p.fromX, y: p.fromY, dir: p.dir };
              this.ship = false;
              if (window.gameAudio) window.gameAudio.sfxConfirm();
              if (this.cb.onShipChange) this.cb.onShipChange(false);
              this.notifyContinent();
              this.checkStepTrigger(p.tx, p.ty, false);
            } else {
              this.shipPos = { x: p.tx, y: p.ty, dir: p.dir };
              this.notifyContinent();
            }
          } else if (this.currentMapId === "field" && this.hasShipUnlocked() && this.shipPos && p.tx === this.shipPos.x && p.ty === this.shipPos.y) {
            // 停泊中の帆船に歩み寄ると自動乗船！
            this.boardShip(p.tx, p.ty);
          } else if (this.currentMapId === "field" && this.hasAirshipUnlocked() && this.airshipPos && p.tx === this.airshipPos.x && p.ty === this.airshipPos.y) {
            // 停泊中の飛空艇に歩み寄ると自動搭乗＆離陸！
            this.boardAirship();
          } else {
            this.notifyContinent();
            this.checkStepTrigger(p.tx, p.ty, false);
          }
        } else {
          p.px = p.fromX + (p.toX - p.fromX) * p.moveProgress;
          p.py = p.fromY + (p.toY - p.fromY) * p.moveProgress;
          p.walkFrame = p.moveProgress < 0.5 ? (p.stepToggle ? 1 : 3) : 2;
        }
      }

      if (isFlying && this.airshipAlt > 0.2 && (p.moving || Math.random() < 0.35)) {
        const backX = p.dir === 1 ? 0.55 : (p.dir === 2 ? -0.55 : 0);
        const backY = p.dir === 3 ? 0.55 : (p.dir === 0 ? -0.55 : 0);
        this.airshipParticles.push({
          x: p.px + 0.5 + backX + (Math.random() - 0.5) * 0.25,
          y: p.py + 0.5 + backY + (Math.random() - 0.5) * 0.25,
          vx: backX * 1.4 + (Math.random() - 0.5) * 0.6,
          vy: backY * 1.4 + (Math.random() - 0.5) * 0.6,
          life: 0.42,
          maxLife: 0.42,
          size: 2.5 + Math.random() * 3.5
        });
        if (this.airshipParticles.length > 40) this.airshipParticles.shift();
      }

      if (isSailing && (p.moving || Math.random() < 0.22)) {
        const backX = p.dir === 1 ? 0.5 : (p.dir === 2 ? -0.5 : 0);
        const backY = p.dir === 3 ? 0.5 : (p.dir === 0 ? -0.5 : 0);
        this.shipParticles.push({
          x: p.px + 0.5 + backX + (Math.random() - 0.5) * 0.3,
          y: p.py + 0.65 + backY + (Math.random() - 0.5) * 0.2,
          vx: backX * 0.65 + (Math.random() - 0.5) * 0.35,
          vy: backY * 0.65 + (Math.random() - 0.5) * 0.35,
          life: 0.55,
          maxLife: 0.55,
          size: 3.0 + Math.random() * 3.2
        });
        if (this.shipParticles.length > 36) this.shipParticles.shift();
      }

      if (!p.moving && !this.dialog) {
        const dir = this.getDesiredDir();
        if (dir !== null) {
          p.dir = dir;
          if (isFlying && this.airshipPos) this.airshipPos.dir = dir;
          if (isSailing && this.shipPos) this.shipPos.dir = dir;
          const [nx, ny] = this.stepCoord(p.tx, p.ty, dir);
          // 帆船で未解禁大陸の陸地へ接岸しようとした場合は海域結界でブロック！
          if (isSailing && this.cb.checkContinentAccess && nx >= 0 && ny >= 0 && nx < this.map.width && ny < this.map.height) {
            const nextTile = this.getTile(this.map, nx, ny);
            if (nextTile !== 3 && nextTile !== 6) {
              const access = this.cb.checkContinentAccess(nx, ny);
              if (access && !access.ok) {
                this.keys = {};
                this.padDir = null;
                this.tapTarget = null;
                if (window.gameAudio) window.gameAudio.sfxWrong();
                this.openDialog({
                  speaker: `🌊 ${access.continentName} の海域結界`,
                  lines: [access.reason]
                });
                return;
              }
            }
          }
          if (!this.isBlocked(nx, ny)) {
            p.fromX = p.tx;
            p.fromY = p.ty;
            p.toX = nx;
            p.toY = ny;
            p.moving = true;
            p.moveProgress = 0;
            p.stepToggle = 1 - p.stepToggle;
          } else if (this.isDungeonMap(this.map)) {
            // ダンジョン内のボスや封印の扉へぶつかったら自動で調べる
            const isBossBump = this.map.boss && this.map.boss.x === nx && this.map.boss.y === ny;
            const isLockedGate = this.getTile(this.map, nx, ny) === 7 && !this.isDungeonGateOpen(this.map, nx, ny);
            if (isBossBump || isLockedGate) {
              this.keys = {};
              this.padDir = null;
              this.tapTarget = null;
              this.tryInteractAt(nx, ny);
            }
          }
        }
      }

      if (this.dungeonFlashTimer > 0) {
        this.dungeonFlashTimer = Math.max(0, this.dungeonFlashTimer - dt);
      }

      if (!this.dialog) {
        this.updateFieldMonsters(dt);
        this.updateDungeonMonsters(dt);
      }
    }

    getCamera() {
      const ts = this.data.tileSize;
      const m = this.map;
      const worldW = m.width * ts;
      const worldH = m.height * ts;
      let x = this.player.px * ts + ts / 2 - this.viewW / 2;
      let y = this.player.py * ts + ts / 2 - this.viewH / 2;
      if (worldW <= this.viewW) x = -(this.viewW - worldW) / 2;
      else x = Math.max(0, Math.min(worldW - this.viewW, x));
      if (worldH <= this.viewH) y = -(this.viewH - worldH) / 2;
      else y = Math.max(0, Math.min(worldH - this.viewH, y));
      return { x: Math.round(x), y: Math.round(y) };
    }

    drawLandmarkSprite(ctx, cellIdx, dx, dy, dw, dh, shadow = true) {
      if (!this.landmarksImg.complete || this.landmarksImg.naturalWidth === 0) return false;
      const cw = this.landmarksImg.naturalWidth / 3;
      const ch = this.landmarksImg.naturalHeight / 3;
      const sc = cellIdx % 3;
      const sr = Math.floor(cellIdx / 3);
      ctx.save();
      if (shadow) {
        ctx.shadowColor = "rgba(4, 10, 26, 0.55)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 6;
      }
      ctx.drawImage(this.landmarksImg, sc * cw, sr * ch, cw, ch, dx, dy, dw, dh);
      ctx.restore();
      return true;
    }

    /** 地形に自然に馴染む新規ワールドマップ用ランドマーク（3列×2行・水なし）を描画 */
    drawExtraLandmarkSprite(ctx, cellIdx, dx, dy, dw, dh, shadow = true) {
      if (!this.extraLandmarksImg.complete || this.extraLandmarksImg.naturalWidth === 0) return false;
      const cw = this.extraLandmarksImg.naturalWidth / 3;
      const ch = this.extraLandmarksImg.naturalHeight / 2;
      const sc = cellIdx % 3;
      const sr = Math.floor(cellIdx / 3);
      ctx.save();
      if (shadow) {
        ctx.shadowColor = "rgba(4, 10, 26, 0.52)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 6;
      }
      ctx.drawImage(this.extraLandmarksImg, sc * cw, sr * ch, cw, ch, dx, dy, dw, dh);
      ctx.restore();
      return true;
    }

    render() {
      const ctx = this.ctx;
      const w = this.viewW;
      const h = this.viewH;
      const ts = this.data.tileSize;
      const m = this.map;
      const cam = this.getCamera();

      const isInterior = m.type === "interior";
      const isFF6Town = m.type === "ff6_town";
      const isDQDungeon = m.type === "dq_dungeon";
      const DUNGEON_THEMES = {
        meadow_ruin:     { bg: "#121610", floor: "#968c72", floorAlt: "#8a8067", mortar: "#6b624d", wallTop: "#1f261c", wallFace: "#4d5943", wallEdge: "#84996e", carpet: "#a16207", carpetTrim: "#fde047", hazard: "#0e7490", hazardGlow: "#67e8f9", rune: "#bef264" },
        crystal_forest:  { bg: "#09140e", floor: "#788f68", floorAlt: "#6d835e", mortar: "#4f6344", wallTop: "#0e2116", wallFace: "#1e4a2f", wallEdge: "#4ade80", carpet: "#6d3b8a", carpetTrim: "#d8b4fe", hazard: "#065f46", hazardGlow: "#34d399", rune: "#c4b5fd" },
        sea_cavern:      { bg: "#09131d", floor: "#6f8da3", floorAlt: "#648196", mortar: "#486073", wallTop: "#101e2e", wallFace: "#244363", wallEdge: "#60a5fa", carpet: "#1d6587", carpetTrim: "#7dd3fc", hazard: "#0284c7", hazardGlow: "#bae6fd", rune: "#38bdf8" },
        ancient_dock:    { bg: "#111318", floor: "#868b96", floorAlt: "#7a7f8a", mortar: "#565a63", wallTop: "#1c1f26", wallFace: "#594f40", wallEdge: "#f59e0b", carpet: "#784c20", carpetTrim: "#fbbf24", hazard: "#0c4a6e", hazardGlow: "#38bdf8", rune: "#fbbf24" },
        sky_sanctuary:   { bg: "#142033", floor: "#dbe4f0", floorAlt: "#cdd8e8", mortar: "#94a3b8", wallTop: "#2c3a4f", wallFace: "#64748b", wallEdge: "#fde68a", carpet: "#2563eb", carpetTrim: "#facc15", hazard: "#38bdf8", hazardGlow: "#ffffff", rune: "#fde047" },
        ice_coral:       { bg: "#0b1626", floor: "#8cb4cf", floorAlt: "#7fa7c2", mortar: "#5b8099", wallTop: "#132945", wallFace: "#2b6ca3", wallEdge: "#bae6fd", carpet: "#be4d76", carpetTrim: "#fbcfe8", hazard: "#0ea5e9", hazardGlow: "#e0f2fe", rune: "#67e8f9" },
        memory_vault:    { bg: "#170f0b", floor: "#9e8166", floorAlt: "#91755b", mortar: "#6b543f", wallTop: "#24140d", wallFace: "#59301c", wallEdge: "#d4a446", carpet: "#991b1b", carpetTrim: "#facc15", hazard: "#2d1a38", hazardGlow: "#c084fc", rune: "#fde047" },
        crystal_citadel: { bg: "#0f091c", floor: "#786999", floorAlt: "#6d5f8c", mortar: "#4e4269", wallTop: "#170d2b", wallFace: "#442c73", wallEdge: "#c084fc", carpet: "#7e22ce", carpetTrim: "#fde047", hazard: "#312e81", hazardGlow: "#a855f7", rune: "#f0abfc" },
        lava_forge:      { bg: "#170b09", floor: "#806e67", floorAlt: "#73625c", mortar: "#52443f", wallTop: "#1f1412", wallFace: "#59372e", wallEdge: "#fb923c", carpet: "#9a3412", carpetTrim: "#facc15", hazard: "#dc2626", hazardGlow: "#fde047", rune: "#fb923c" }
      };
      const dTheme = isDQDungeon ? (DUNGEON_THEMES[m.dungeonTheme] || DUNGEON_THEMES.meadow_ruin) : null;
      ctx.fillStyle = isDQDungeon ? dTheme.bg : (isInterior ? "#16111b" : (isFF6Town ? "#143d1f" : "#0b2244"));
      ctx.fillRect(0, 0, w, h);

      const hasTiles = this.tilesetImg.complete && this.tilesetImg.naturalWidth > 0;
      const hasIntTiles = this.interiorTilesImg.complete && this.interiorTilesImg.naturalWidth > 0;
      const activeFF6TileImg = m.tileTheme === "snow" ? this.ff6TownSnowImg
        : (m.tileTheme === "harbor" ? this.ff6TownHarborImg : this.ff6TownTilesImg);
      const hasFF6Tiles = activeFF6TileImg.complete && activeFF6TileImg.naturalWidth > 0;
      const srcTileW = hasTiles ? this.tilesetImg.naturalWidth / this.data.tilesetCols : 384;
      const srcTileH = hasTiles ? this.tilesetImg.naturalHeight / this.data.tilesetRows : 384;
      const intTileW = hasIntTiles ? this.interiorTilesImg.naturalWidth / 2 : 512;
      const intTileH = hasIntTiles ? this.interiorTilesImg.naturalHeight / 2 : 512;
      const ff6TileW = hasFF6Tiles ? activeFF6TileImg.naturalWidth / 3 : 256;
      const ff6TileH = hasFF6Tiles ? activeFF6TileImg.naturalHeight / 3 : 256;
      const INTERIOR_FALLBACK = { 0: "#9b6b3f", 1: "#9f1239", 2: "#443a35", 3: "#cbd5e1" };
      const FF6_TOWN_FALLBACK = { 0: "#2e8b3c", 1: "#429e52", 2: "#a6b099", 3: "#7c5a36", 4: "#5c3d24", 5: "#174d26", 6: "#2563eb", 7: "#925b2d", 8: "#855832" };

      const startCol = Math.max(0, Math.floor(cam.x / ts) - 1);
      const endCol = Math.min(m.width - 1, Math.ceil((cam.x + w) / ts) + 1);
      const startRow = Math.max(0, Math.floor(cam.y / ts) - 1);
      const endRow = Math.min(m.height - 1, Math.ceil((cam.y + h) / ts) + 1);

      // 1. 高精細シームレス地形／西洋風内装タイル描画
      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          const tid = this.getTile(m, c, r);
          const dx = c * ts - cam.x;
          const dy = r * ts - cam.y;
          if (isDQDungeon) {
            const isGateOpen = tid === 7 && this.isDungeonGateOpen(m, c, r);
            const effTid = isGateOpen ? 2 : tid;
            const hsh = ((c * 374761393) ^ (r * 668265263)) >>> 0;
            if (effTid === 1) {
              // ドラクエ風 2.5D石壁：下に通路があれば立体壁面を描画！
              const below = r < m.height - 1 ? this.getTile(m, c, r + 1) : 1;
              const hasFace = below !== 1 && below !== 3;
              ctx.fillStyle = dTheme.wallTop;
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              // 上面の石ブロック模様
              ctx.strokeStyle = "rgba(0,0,0,0.28)";
              ctx.lineWidth = 1;
              ctx.strokeRect(dx + 1, dy + 1, ts - 2, ts - 2);
              if (hasFace) {
                const faceH = Math.round(ts * 0.58);
                const faceY = dy + ts - faceH;
                ctx.fillStyle = dTheme.wallFace;
                ctx.fillRect(dx, faceY, ts + 0.5, faceH + 0.5);
                // レンガ／本棚／氷柱ディテール
                if (m.dungeonTheme === "memory_vault") {
                  // 古文書迷宮の本棚風ディテール
                  ctx.fillStyle = "#3b1f12";
                  ctx.fillRect(dx + 2, faceY + 3, ts - 4, faceH - 6);
                  const bookCols = ["#dc2626", "#2563eb", "#16a34a", "#eab308", "#9333ea"];
                  for (let bi = 0; bi < 6; bi++) {
                    ctx.fillStyle = bookCols[(hsh + bi) % bookCols.length];
                    ctx.fillRect(dx + 4 + bi * 6, faceY + 5, 4.5, faceH - 10);
                  }
                } else {
                  ctx.fillStyle = "rgba(0,0,0,0.24)";
                  ctx.fillRect(dx, faceY + Math.floor(faceH / 2), ts + 0.5, 2);
                  ctx.fillRect(dx + Math.floor(ts / 2) + ((r % 2) * 8 - 4), faceY, 2, Math.floor(faceH / 2));
                  ctx.fillRect(dx + Math.floor(ts / 4), faceY + Math.floor(faceH / 2), 2, Math.ceil(faceH / 2));
                }
                // 上縁ハイライト＆下縁影
                ctx.fillStyle = dTheme.wallEdge;
                ctx.fillRect(dx, faceY, ts + 0.5, 3);
                ctx.fillStyle = "rgba(0,0,0,0.45)";
                ctx.fillRect(dx, dy + ts - 3, ts + 0.5, 3);
              } else {
                // 壁上端の縁取りハイライト
                const upOpen = r > 0 && this.getTile(m, c, r - 1) !== 1;
                const ltOpen = c > 0 && this.getTile(m, c - 1, r) !== 1;
                const rtOpen = c < m.width - 1 && this.getTile(m, c + 1, r) !== 1;
                ctx.fillStyle = "rgba(255,255,255,0.08)";
                if (upOpen) ctx.fillRect(dx, dy, ts + 0.5, 3);
                if (ltOpen) ctx.fillRect(dx, dy, 3, ts + 0.5);
                if (rtOpen) ctx.fillRect(dx + ts - 3, dy, 3, ts + 0.5);
              }
            } else if (effTid === 3) {
              // 地下河川・溶岩・星空の奈落
              ctx.fillStyle = dTheme.hazard;
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              const shimmer = 0.22 + 0.22 * Math.sin(this.time * 3.2 + c * 0.9 + r * 0.7);
              ctx.fillStyle = dTheme.hazardGlow;
              ctx.globalAlpha = shimmer;
              ctx.fillRect(dx + 6 + (hsh % 10), dy + 10 + ((hsh >> 3) % 14), ts * 0.45, 3);
              ctx.fillRect(dx + 10 + ((hsh >> 5) % 8), dy + 26 + ((hsh >> 7) % 10), ts * 0.35, 2.5);
              ctx.globalAlpha = 1;
              ctx.strokeStyle = "rgba(0,0,0,0.38)";
              ctx.lineWidth = 2;
              ctx.strokeRect(dx + 1, dy + 1, ts - 2, ts - 2);
            } else if (effTid === 7) {
              // 封印の扉（施錠中：鉄格子＋輝く結晶ロック）
              ctx.fillStyle = dTheme.floor;
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              ctx.fillStyle = "#334155";
              ctx.fillRect(dx + 2, dy + 2, ts - 4, ts - 4);
              ctx.strokeStyle = "#facc15";
              ctx.lineWidth = 2.5;
              ctx.strokeRect(dx + 3, dy + 3, ts - 6, ts - 6);
              for (let gx = dx + 10; gx < dx + ts - 8; gx += 8) {
                ctx.fillStyle = "#94a3b8";
                ctx.fillRect(gx, dy + 5, 3, ts - 10);
              }
              const lockGlow = 0.65 + 0.35 * Math.sin(this.time * 4.5);
              ctx.fillStyle = `rgba(250, 204, 21, ${lockGlow})`;
              ctx.beginPath();
              ctx.arc(dx + ts / 2, dy + ts / 2, 7, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#0f172a";
              ctx.fillRect(dx + ts / 2 - 2, dy + ts / 2 - 2, 4, 6);
            } else {
              // 通行可能な床(0)・絨毯(2)・橋(4)・魔法陣(6)
              ctx.fillStyle = (c + r) % 2 === 0 ? dTheme.floor : dTheme.floorAlt;
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              ctx.strokeStyle = dTheme.mortar;
              ctx.lineWidth = 1;
              ctx.strokeRect(dx + 0.5, dy + 0.5, ts - 1, ts - 1);
              if (effTid === 2) {
                ctx.fillStyle = dTheme.carpet;
                ctx.fillRect(dx + 3, dy + 3, ts - 6, ts - 6);
                ctx.strokeStyle = dTheme.carpetTrim;
                ctx.lineWidth = 1.5;
                ctx.strokeRect(dx + 4, dy + 4, ts - 8, ts - 8);
              } else if (effTid === 6) {
                const rg = 0.45 + 0.35 * Math.sin(this.time * 3.8 + c + r);
                ctx.save();
                ctx.strokeStyle = dTheme.rune;
                ctx.globalAlpha = rg;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(dx + ts / 2, dy + ts / 2, ts * 0.36, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(dx + ts / 2, dy + ts / 2, ts * 0.20, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
              } else if (hsh % 7 === 0) {
                // 石床の細かな質感・苔・小石
                ctx.fillStyle = "rgba(0,0,0,0.14)";
                ctx.fillRect(dx + 8 + (hsh % 18), dy + 10 + ((hsh >> 4) % 18), 5, 3);
              }
              // 上の壁からの落ち影（立体感！）
              if (r > 0 && this.getTile(m, c, r - 1) === 1) {
                ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
                ctx.fillRect(dx, dy, ts + 0.5, 8);
              }
            }
          } else if (isInterior) {
            const itid = Math.max(0, Math.min(3, tid));
            if (itid === 1) {
              // 絨毯オートタイル：内側はシームレスな深紅ベルベット、外周のみ金縁トリム！
              if (hasIntTiles) {
                const cx0 = intTileW + intTileW * 0.26;
                const cy0 = intTileH * 0.26;
                const cw0 = intTileW * 0.48;
                const ch0 = intTileH * 0.48;
                ctx.drawImage(this.interiorTilesImg, cx0, cy0, cw0, ch0, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = "#8f1628";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
              const upC = r > 0 && this.getTile(m, c, r - 1) === 1;
              const dnC = r < m.height - 1 && this.getTile(m, c, r + 1) === 1;
              const ltC = c > 0 && this.getTile(m, c - 1, r) === 1;
              const rtC = c < m.width - 1 && this.getTile(m, c + 1, r) === 1;
              const bdr = 5;
              ctx.fillStyle = "#d4a446";
              if (!upC) ctx.fillRect(dx, dy, ts + 0.5, bdr);
              if (!dnC) ctx.fillRect(dx, dy + ts - bdr, ts + 0.5, bdr);
              if (!ltC) ctx.fillRect(dx, dy, bdr, ts + 0.5);
              if (!rtC) ctx.fillRect(dx + ts - bdr, dy, bdr, ts + 0.5);
              ctx.fillStyle = "#7a1020";
              if (!upC) ctx.fillRect(dx, dy + bdr, ts + 0.5, 2);
              if (!dnC) ctx.fillRect(dx, dy + ts - bdr - 2, ts + 0.5, 2);
              if (!ltC) ctx.fillRect(dx + bdr, dy, 2, ts + 0.5);
              if (!rtC) ctx.fillRect(dx + ts - bdr - 2, dy, 2, ts + 0.5);
            } else if (itid === 2) {
              // 壁オートタイル：下に床がある壁面だけ西洋漆喰壁を描画し、上端・側壁は落ち着いた木枠天井キャップに
              const floorBelow = r < m.height - 1 && this.getTile(m, c, r + 1) !== 2;
              if (floorBelow && hasIntTiles) {
                ctx.drawImage(this.interiorTilesImg, 0, intTileH, intTileW, intTileH, dx, dy, ts + 0.5, ts + 0.5);
              } else if (floorBelow) {
                ctx.fillStyle = "#5a4a3f";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = "#221a21";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
                // 室内に面する内縁にダークウッドのモールディング枠線
                const fUp = r > 0 && this.getTile(m, c, r - 1) !== 2;
                const fLt = c > 0 && this.getTile(m, c - 1, r) !== 2;
                const fRt = c < m.width - 1 && this.getTile(m, c + 1, r) !== 2;
                const wBelow = r < m.height - 1 && this.getTile(m, c, r + 1) === 2 && (r + 1 < m.height - 1 && this.getTile(m, c, r + 2) !== 2);
                ctx.fillStyle = "#4d382a";
                if (wBelow) ctx.fillRect(dx, dy + ts - 6, ts + 0.5, 6);
                if (fUp) ctx.fillRect(dx, dy, ts + 0.5, 5);
                if (fLt) ctx.fillRect(dx, dy, 5, ts + 0.5);
                if (fRt) ctx.fillRect(dx + ts - 5, dy, 5, ts + 0.5);
              }
            } else {
              if (hasIntTiles) {
                const sc = itid % 2;
                const sr = Math.floor(itid / 2);
                ctx.drawImage(this.interiorTilesImg, sc * intTileW, sr * intTileH, intTileW, intTileH, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = INTERIOR_FALLBACK[itid] || "#443a35";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
            }
            if (itid !== 2 && r > 0 && this.getTile(m, c, r - 1) === 2) {
              ctx.fillStyle = "rgba(15, 10, 20, 0.28)";
              ctx.fillRect(dx, dy, ts + 0.5, 7);
            }
          } else if (isFF6Town) {
            const ftid = Math.max(0, Math.min(8, tid));
            if (ftid === 7) {
              // 橋＆桟橋オートタイル：下に水面を描き、横橋／縦桟橋を自動判別して外縁だけに手すりを描画！
              if (hasFF6Tiles) {
                ctx.drawImage(activeFF6TileImg, 0, 2 * ff6TileH, ff6TileW, ff6TileH, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = "#2563eb";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
              const upB = r > 0 && this.getTile(m, c, r - 1) === 7;
              const dnB = r < m.height - 1 && this.getTile(m, c, r + 1) === 7;
              const ltB = c > 0 && this.getTile(m, c - 1, r) === 7;
              const rtB = c < m.width - 1 && this.getTile(m, c + 1, r) === 7;
              const upW = r > 0 && this.getTile(m, c, r - 1) === 6;
              const dnW = r < m.height - 1 && this.getTile(m, c, r + 1) === 6;
              const ltW = c > 0 && this.getTile(m, c - 1, r) === 6;
              const rtW = c < m.width - 1 && this.getTile(m, c + 1, r) === 6;
              const isHoriz = (ltB || rtB) && (upW || dnW || (!upB && !dnB) || (!ltW && !rtW));
              // 木板デッキ本体（落ち影付き）
              ctx.fillStyle = "rgba(10, 18, 28, 0.32)";
              ctx.fillRect(dx, dy + ts - 3, ts + 0.5, 5);
              const woodBase = m.tileTheme === "snow" ? "#8b6440" : (m.tileTheme === "harbor" ? "#a67546" : "#966336");
              const woodDark = "#54351c";
              const woodHi = m.tileTheme === "snow" ? "#b38b66" : "#bf8e5b";
              ctx.fillStyle = woodBase;
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              if (isHoriz) {
                // 横橋：縦方向の板目＋上下の外縁のみ手すり
                for (let px = 0; px < ts; px += 8) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx + px, dy, 1.5, ts);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx + px + 1.5, dy + 4, 1, ts - 8);
                }
                if (!upB) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx, dy, ts + 0.5, 7);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx, dy + 1, ts + 0.5, 3);
                  for (let px = 4; px < ts; px += 16) {
                    ctx.fillStyle = "#3f2612";
                    ctx.fillRect(dx + px, dy, 4, 9);
                  }
                }
                if (!dnB) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx, dy + ts - 7, ts + 0.5, 7);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx, dy + ts - 6, ts + 0.5, 3);
                  for (let px = 4; px < ts; px += 16) {
                    ctx.fillStyle = "#3f2612";
                    ctx.fillRect(dx + px, dy + ts - 9, 4, 9);
                  }
                }
              } else {
                // 縦桟橋：横方向の板目＋左右の外縁のみ手すり＆先端の杭
                for (let py = 0; py < ts; py += 8) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx, dy + py, ts, 1.5);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx + 4, dy + py + 1.5, ts - 8, 1);
                }
                if (!ltB) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx, dy, 6, ts + 0.5);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx + 1, dy, 2.5, ts + 0.5);
                  ctx.fillStyle = "#3f2612";
                  ctx.fillRect(dx, dy + 6, 7, 6);
                  ctx.fillRect(dx, dy + ts - 12, 7, 6);
                }
                if (!rtB) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx + ts - 6, dy, 6, ts + 0.5);
                  ctx.fillStyle = woodHi;
                  ctx.fillRect(dx + ts - 4, dy, 2.5, ts + 0.5);
                  ctx.fillStyle = "#3f2612";
                  ctx.fillRect(dx + ts - 7, dy + 6, 7, 6);
                  ctx.fillRect(dx + ts - 7, dy + ts - 12, 7, 6);
                }
                if (!dnB) {
                  ctx.fillStyle = woodDark;
                  ctx.fillRect(dx, dy + ts - 5, ts + 0.5, 5);
                }
              }
            } else if (ftid === 8) {
              // 柵＆白い欄干オートタイル：背景に草/雪を描き、縦横に自然連結！
              if (hasFF6Tiles) {
                ctx.drawImage(activeFF6TileImg, 0, 0, ff6TileW, ff6TileH, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = FF6_TOWN_FALLBACK[0];
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
              const upF = r > 0 && this.getTile(m, c, r - 1) === 8;
              const dnF = r < m.height - 1 && this.getTile(m, c, r + 1) === 8;
              const ltF = c > 0 && this.getTile(m, c - 1, r) === 8;
              const rtF = c < m.width - 1 && this.getTile(m, c + 1, r) === 8;
              const isStoneRail = m.tileTheme === "harbor";
              const colMain = isStoneRail ? "#e2e8f0" : "#8c5a32";
              const colDark = isStoneRail ? "#64748b" : "#4a2c14";
              const colHi = isStoneRail ? "#ffffff" : "#b88252";
              // 横連結バー
              if (ltF || rtF || (!upF && !dnF)) {
                const x0 = ltF ? dx : dx + 8;
                const x1 = rtF ? dx + ts : dx + ts - 8;
                ctx.fillStyle = colDark;
                ctx.fillRect(x0, dy + 16, x1 - x0, 14);
                ctx.fillStyle = colMain;
                ctx.fillRect(x0, dy + 17, x1 - x0, 4);
                ctx.fillRect(x0, dy + 24, x1 - x0, 4);
              }
              // 縦連結バー
              if (upF || dnF) {
                const y0 = upF ? dy : dy + 10;
                const y1 = dnF ? dy + ts : dy + ts - 10;
                ctx.fillStyle = colDark;
                ctx.fillRect(dx + ts / 2 - 4, y0, 8, y1 - y0);
                ctx.fillStyle = colMain;
                ctx.fillRect(dx + ts / 2 - 2.5, y0, 5, y1 - y0);
              }
              // 支柱
              const postXs = (ltF || rtF || (!upF && !dnF)) ? [dx + 8, dx + ts / 2 - 3, dx + ts - 14] : [dx + ts / 2 - 4];
              postXs.forEach(px => {
                ctx.fillStyle = colDark;
                ctx.fillRect(px - 1, dy + 11, 8, 24);
                ctx.fillStyle = colMain;
                ctx.fillRect(px, dy + 12, 6, 21);
                ctx.fillStyle = colHi;
                ctx.fillRect(px + 1, dy + 12, 2, 18);
              });
            } else if (ftid === 4 && (m.tileTheme === "snow" || m.tileTheme === "harbor")) {
              // 温泉木デッキ(snow)＆地中海花壇(harbor)：内側をシームレスに敷き詰め、外周のみ縁取り！
              if (hasFF6Tiles) {
                const sx0 = ff6TileW + ff6TileW * (m.tileTheme === "snow" ? 0.16 : 0.04);
                const sy0 = ff6TileH + ff6TileH * (m.tileTheme === "snow" ? 0.16 : 0.04);
                const sw0 = ff6TileW * (m.tileTheme === "snow" ? 0.68 : 0.42);
                const sh0 = ff6TileH * (m.tileTheme === "snow" ? 0.68 : 0.42);
                ctx.drawImage(activeFF6TileImg, sx0, sy0, sw0, sh0, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = m.tileTheme === "snow" ? "#92623a" : "#c2593f";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
              const up4 = r > 0 && this.getTile(m, c, r - 1) === 4;
              const dn4 = r < m.height - 1 && this.getTile(m, c, r + 1) === 4;
              const lt4 = c > 0 && this.getTile(m, c - 1, r) === 4;
              const rt4 = c < m.width - 1 && this.getTile(m, c + 1, r) === 4;
              ctx.fillStyle = m.tileTheme === "snow" ? "#78716c" : "#a14a2f";
              if (!up4) ctx.fillRect(dx, dy, ts + 0.5, 4);
              if (!dn4) ctx.fillRect(dx, dy + ts - 4, ts + 0.5, 4);
              if (!lt4) ctx.fillRect(dx, dy, 4, ts + 0.5);
              if (!rt4) ctx.fillRect(dx + ts - 4, dy, 4, ts + 0.5);
            } else if (ftid === 6 && this.currentMapId === "town_sky") {
              // 浮遊都市アリアの外周は海ではなく青空と雲海として描画
              ctx.fillStyle = "#7dd3fc";
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              const drift = Math.sin(this.time * 0.9 + c * 0.5 + r * 0.4) * 3;
              ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
              ctx.beginPath();
              ctx.ellipse(dx + ts * 0.5 + drift, dy + ts * 0.52, ts * 0.48, ts * 0.28, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "rgba(224, 242, 254, 0.62)";
              ctx.beginPath();
              ctx.ellipse(dx + ts * 0.26 - drift * 0.5, dy + ts * 0.30, ts * 0.30, ts * 0.18, 0, 0, Math.PI * 2);
              ctx.fill();
            } else {
              if (hasFF6Tiles) {
                const sc = ftid % 3;
                const sr = Math.floor(ftid / 3);
                ctx.drawImage(activeFF6TileImg, sc * ff6TileW, sr * ff6TileH, ff6TileW, ff6TileH, dx, dy, ts + 0.5, ts + 0.5);
              } else {
                ctx.fillStyle = FF6_TOWN_FALLBACK[ftid] || "#2e8b3c";
                ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
              }
              if (ftid === 6 && (r * 5 + c * 11) % 3 === 0) {
                const glint = 0.18 + 0.16 * Math.sin(this.time * 3.5 + r + c);
                ctx.fillStyle = `rgba(224, 242, 254, ${glint})`;
                ctx.fillRect(dx + 8, dy + ts * 0.45, ts - 16, 2);
              }
            }
            // 街タイルの自然な境界馴染ませ（石畳の縁取り・水辺の護岸影・森の木陰）
            if (ftid === 2) {
              const gUp = r > 0 && this.getTile(m, c, r - 1) !== 2 && this.getTile(m, c, r - 1) !== 7;
              const gDn = r < m.height - 1 && this.getTile(m, c, r + 1) !== 2 && this.getTile(m, c, r + 1) !== 7;
              const gLt = c > 0 && this.getTile(m, c - 1, r) !== 2 && this.getTile(m, c - 1, r) !== 7;
              const gRt = c < m.width - 1 && this.getTile(m, c + 1, r) !== 2 && this.getTile(m, c + 1, r) !== 7;
              ctx.fillStyle = "rgba(25, 35, 22, 0.22)";
              if (gUp) ctx.fillRect(dx, dy, ts + 0.5, 3);
              if (gDn) ctx.fillRect(dx, dy + ts - 3, ts + 0.5, 3);
              if (gLt) ctx.fillRect(dx, dy, 3, ts + 0.5);
              if (gRt) ctx.fillRect(dx + ts - 3, dy, 3, ts + 0.5);
            } else if (ftid === 6 && this.currentMapId !== "town_sky") {
              const lUp = r > 0 && this.getTile(m, c, r - 1) !== 6 && this.getTile(m, c, r - 1) !== 7;
              const lLt = c > 0 && this.getTile(m, c - 1, r) !== 6 && this.getTile(m, c - 1, r) !== 7;
              const lRt = c < m.width - 1 && this.getTile(m, c + 1, r) !== 6 && this.getTile(m, c + 1, r) !== 7;
              if (lUp) {
                ctx.fillStyle = "rgba(51, 65, 85, 0.55)";
                ctx.fillRect(dx, dy, ts + 0.5, 5);
                ctx.fillStyle = "rgba(224, 247, 255, 0.28)";
                ctx.fillRect(dx, dy + 5, ts + 0.5, 2.5);
              }
              if (lLt) {
                ctx.fillStyle = "rgba(15, 35, 65, 0.34)";
                ctx.fillRect(dx, dy, 4, ts + 0.5);
              }
              if (lRt) {
                ctx.fillStyle = "rgba(15, 35, 65, 0.34)";
                ctx.fillRect(dx + ts - 4, dy, 4, ts + 0.5);
              }
            } else if ((ftid === 0 || ftid === 1) && r > 0 && this.getTile(m, c, r - 1) === 5) {
              ctx.fillStyle = "rgba(8, 28, 16, 0.28)";
              ctx.fillRect(dx, dy, ts + 0.5, 6);
            }
          } else {
            const isTownMap = this.currentMapId !== "field";
            const drawTid = (isTownMap && tid === 9) ? 0
              : (isTownMap && tid === 10) ? 2
              : (!isTownMap && tid === 9) ? 0
              : tid;
            if (hasTiles) {
              const sc = drawTid % this.data.tilesetCols;
              const sr = Math.floor(drawTid / this.data.tilesetCols);
              ctx.drawImage(this.tilesetImg, sc * srcTileW, sr * srcTileH, srcTileW, srcTileH, dx, dy, ts + 0.5, ts + 0.5);
            } else {
              ctx.fillStyle = MINIMAP_COLORS[drawTid] || "#334155";
              ctx.fillRect(dx, dy, ts + 0.5, ts + 0.5);
            }

            // 海岸線の自然な波打ち際・ソフトブレンド
            if (tid === 3) {
              const wave = 0.26 + 0.16 * Math.sin(this.time * 2.8 + r * 0.9 + c * 0.7);
              const nUp = r > 0 && this.getTile(m, c, r - 1) !== 3;
              const nDn = r < m.height - 1 && this.getTile(m, c, r + 1) !== 3;
              const nLt = c > 0 && this.getTile(m, c - 1, r) !== 3;
              const nRt = c < m.width - 1 && this.getTile(m, c + 1, r) !== 3;
              if (nUp || nDn || nLt || nRt) {
                // 浅瀬の柔らかなシアン縁＋波しぶき
                ctx.fillStyle = "rgba(125, 211, 252, 0.24)";
                if (nUp) ctx.fillRect(dx, dy, ts + 0.5, 8);
                if (nDn) ctx.fillRect(dx, dy + ts - 8, ts + 0.5, 8);
                if (nLt) ctx.fillRect(dx, dy, 8, ts + 0.5);
                if (nRt) ctx.fillRect(dx + ts - 8, dy, 8, ts + 0.5);
                ctx.fillStyle = `rgba(224, 247, 255, ${wave})`;
                if (nUp) ctx.fillRect(dx, dy, ts + 0.5, 3);
                if (nDn) ctx.fillRect(dx, dy + ts - 3, ts + 0.5, 3);
                if (nLt) ctx.fillRect(dx, dy, 3, ts + 0.5);
                if (nRt) ctx.fillRect(dx + ts - 3, dy, 3, ts + 0.5);
              }
              if ((r * 7 + c * 13) % 5 === 0) {
                const glint = 0.12 + 0.14 * Math.sin(this.time * 3.2 + r + c);
                ctx.fillStyle = `rgba(224, 242, 254, ${glint})`;
                ctx.fillRect(dx + 8, dy + ts * 0.48, ts - 16, 2);
              }
            } else if (!isTownMap) {
              // タイル境界の自然な影・馴染ませ（正方形グリッド感をやわらげる）
              if (tid === 2) {
                const dUp = r > 0 && this.getTile(m, c, r - 1) !== 2;
                const dDn = r < m.height - 1 && this.getTile(m, c, r + 1) !== 2;
                const dLt = c > 0 && this.getTile(m, c - 1, r) !== 2;
                const dRt = c < m.width - 1 && this.getTile(m, c + 1, r) !== 2;
                ctx.fillStyle = "rgba(42, 34, 22, 0.18)";
                if (dUp) ctx.fillRect(dx, dy, ts + 0.5, 3);
                if (dDn) ctx.fillRect(dx, dy + ts - 3, ts + 0.5, 3);
                if (dLt) ctx.fillRect(dx, dy, 3, ts + 0.5);
                if (dRt) ctx.fillRect(dx + ts - 3, dy, 3, ts + 0.5);
              } else if (tid === 0 || tid === 1 || tid === 7) {
                const upT = r > 0 ? this.getTile(m, c, r - 1) : tid;
                if (upT === 4 || upT === 6 || upT === 5) {
                  ctx.fillStyle = "rgba(10, 22, 18, 0.24)";
                  ctx.fillRect(dx, dy, ts + 0.5, 6);
                }
              }

              // フィールドの自然な風景ディテール（正しいタイルIDに修正：0草 / 4森 / 5雪 / 7砂浜）
              const hsh = ((c * 73856093) ^ (r * 19349663)) >>> 0;
              if (tid === 0) {
                if (hsh % 11 === 0) {
                  const sway = Math.sin(this.time * 2.4 + c * 0.6 + r * 0.4) * 1.4;
                  const fCols = ["#fde047", "#f472b6", "#ffffff", "#7dd3fc"];
                  ctx.fillStyle = fCols[hsh % fCols.length];
                  ctx.beginPath();
                  ctx.arc(dx + 12 + (hsh % 18) + sway, dy + 14 + ((hsh >> 4) % 16), 2.3, 0, Math.PI * 2);
                  ctx.arc(dx + 22 + (hsh % 14) + sway, dy + 24 + ((hsh >> 6) % 12), 2.0, 0, Math.PI * 2);
                  ctx.fill();
                } else if (hsh % 17 === 3) {
                  const sway = Math.sin(this.time * 3.1 + c + r) * 1.8;
                  ctx.strokeStyle = "rgba(134, 239, 172, 0.55)";
                  ctx.lineWidth = 1.4;
                  ctx.beginPath();
                  ctx.moveTo(dx + 16, dy + 32);
                  ctx.lineTo(dx + 14 + sway, dy + 22);
                  ctx.moveTo(dx + 22, dy + 33);
                  ctx.lineTo(dx + 24 + sway, dy + 23);
                  ctx.stroke();
                }
              } else if (tid === 4 && hsh % 19 === 0) {
                // 森の木漏れ日＆小さな光の粒子
                const glow = 0.22 + 0.22 * Math.sin(this.time * 2.6 + c + r);
                ctx.fillStyle = `rgba(254, 249, 195, ${glow})`;
                ctx.beginPath();
                ctx.arc(dx + 18 + (hsh % 14), dy + 16 + ((hsh >> 3) % 14), 2.8, 0, Math.PI * 2);
                ctx.fill();
              } else if (tid === 7 && hsh % 15 === 0) {
                // 砂浜の小さな貝殻＆ヒトデ
                ctx.fillStyle = hsh % 2 === 0 ? "rgba(253, 164, 175, 0.68)" : "rgba(254, 243, 199, 0.78)";
                ctx.beginPath();
                ctx.arc(dx + 14 + (hsh % 20), dy + 18 + ((hsh >> 5) % 16), 2.2, 0, Math.PI * 2);
                ctx.fill();
              } else if (tid === 5 && hsh % 15 === 0) {
                // 雪原のきらめく氷結晶
                const spk = 0.30 + 0.36 * Math.sin(this.time * 3.6 + c * 1.1 + r);
                ctx.fillStyle = `rgba(186, 230, 253, ${spk})`;
                ctx.fillRect(dx + 14 + (hsh % 18), dy + 16 + ((hsh >> 4) % 16), 3, 3);
              }
            }
          }
        }
      }

      // =========================================================
      // 2〜6. 立体オブジェクト（建物・オブジェ・ランドマーク・宝箱・NPC・魔物・プレイヤー）
      // 足元Y座標（sortY）によるリアルタイムY-sort描画＋ラベル最前面レイヤー
      // =========================================================
      const ySortQueue = [];
      const topLabels = [];
      const addSortable = (sortY, order, drawFn) => {
        ySortQueue.push({ sortY, order, drawFn });
      };

      // 2. FF6風 40x30街マップの西洋建築(大建築スプライト)＆街オブジェ
      if (isFF6Town) {
        const activeBldgImg = m.buildingStyle === "blue" ? this.ff6BuildingsBlueImg : this.ff6BuildingsImg;
        if (Array.isArray(m.buildings) && activeBldgImg.complete && activeBldgImg.naturalWidth > 0) {
          const bw = activeBldgImg.naturalWidth / 2;
          const bh = activeBldgImg.naturalHeight / 2;
          m.buildings.forEach(b => {
            const bx = b.x * ts - cam.x;
            const by = b.y * ts - cam.y;
            const dw = b.w * ts;
            const dh = b.h * ts;
            if (bx + dw < -ts || by + dh < -ts || bx > w + ts || by > h + ts) return;
            const sc = b.idx % 2;
            const sr = Math.floor(b.idx / 2);
            // 建物の壁最下段（doorY付近）を奥行き基準にして、後ろへ回ると屋根に隠れ、前に出ると手前に表示！
            addSortable(b.y + b.h - 0.15, 1, () => {
              ctx.save();
              ctx.shadowColor = "rgba(6, 16, 12, 0.45)";
              ctx.shadowBlur = 10;
              ctx.shadowOffsetY = 5;
              ctx.drawImage(activeBldgImg, sc * bw, sr * bh, bw, bh, bx, by, dw, dh);
              ctx.restore();
            });
          });
        }
        if (Array.isArray(m.ff6Props) && this.ff6ObjectsImg.complete && this.ff6ObjectsImg.naturalWidth > 0) {
          const ow = this.ff6ObjectsImg.naturalWidth / 3;
          const oh = this.ff6ObjectsImg.naturalHeight / 2;
          m.ff6Props.forEach(pr => {
            const px0 = pr.x * ts - cam.x;
            const py0 = pr.y * ts - cam.y;
            if (px0 < -ts * 3 || py0 < -ts * 3 || px0 > w + ts * 3 || py0 > h + ts * 3) return;
            const sc = pr.idx % 3;
            const sr = Math.floor(pr.idx / 3);
            const scale = pr.scale || 1.15;
            const dw = ts * scale;
            const dh = ts * scale;
            const ox = px0 + (ts - dw) / 2;
            const oy = py0 + ts - dh - 2;
            addSortable(pr.y + 0.90, 2, () => {
              ctx.fillStyle = "rgba(6, 16, 12, 0.30)";
              ctx.beginPath();
              ctx.ellipse(px0 + ts / 2, py0 + ts - 4, dw * 0.32, ts * 0.14, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.drawImage(this.ff6ObjectsImg, sc * ow, sr * oh, ow, oh, ox, oy, dw, dh);
              if (pr.idx === 4) {
                const flick = 0.22 + 0.08 * Math.sin(this.time * 5.0 + pr.x * 1.9 + pr.y);
                const rad = ts * 1.35;
                const gx = px0 + ts / 2;
                const gy = oy + dh * 0.22;
                const grd = ctx.createRadialGradient(gx, gy, 2, gx, gy, rad);
                grd.addColorStop(0, `rgba(255, 224, 130, ${flick})`);
                grd.addColorStop(1, "rgba(255, 190, 90, 0)");
                ctx.fillStyle = grd;
                ctx.beginPath();
                ctx.arc(gx, gy, rad, 0, Math.PI * 2);
                ctx.fill();
              }
            });
          });
        }
      } else if (this.currentMapId !== "field" && !isInterior && !isDQDungeon) {
        const houses = [[2, 2], [17, 2], [4, 8], [17, 8]];
        houses.forEach(([hx, hy]) => {
          const x = hx * ts - cam.x - ts * 0.15;
          const y = hy * ts - cam.y - ts * 0.35;
          addSortable(hy + 1.8, 1, () => this.drawLandmarkSprite(ctx, 6, x, y, ts * 2.3, ts * 2.35, true));
        });
        const fx = 10 * ts - cam.x - ts * 0.12;
        const fy = 7 * ts - cam.y - ts * 0.25;
        addSortable(8.8, 1, () => this.drawLandmarkSprite(ctx, 7, fx, fy, ts * 2.24, ts * 2.24, true));
      }

      // 2.5 街オブジェ＆西洋風室内家具（ベンチ・街灯・花壇・屋台・暖炉・ピアノ等）
      if (Array.isArray(m.props) && m.props.length > 0 && this.propsImg.complete && this.propsImg.naturalWidth > 0) {
        const pw = this.propsImg.naturalWidth / 4;
        const ph = this.propsImg.naturalHeight / 4;
        m.props.forEach(pr => {
          const px0 = pr.x * ts - cam.x;
          const py0 = pr.y * ts - cam.y;
          if (px0 < -ts * 2 || py0 < -ts * 2 || px0 > w + ts * 2 || py0 > h + ts * 2) return;
          const sc = pr.idx % 4;
          const sr = Math.floor(pr.idx / 4);
          const scale = pr.scale || 1.12;
          const dw = ts * scale;
          const dh = ts * scale;
          const ox = px0 + (ts - dw) / 2;
          const oy = py0 + ts - dh - (pr.idx === 15 ? 4 : 2);
          const sortY = pr.idx === 15 ? (pr.y - 0.5) : (pr.y + 0.88);
          addSortable(sortY, 2, () => {
            if (pr.idx !== 15) {
              ctx.fillStyle = "rgba(8, 12, 24, 0.30)";
              ctx.beginPath();
              ctx.ellipse(px0 + ts / 2, py0 + ts - 5, ts * 0.36, ts * 0.13, 0, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.drawImage(this.propsImg, sc * pw, sr * ph, pw, ph, ox, oy, dw, dh);
            if (pr.idx === 1 || pr.idx === 10 || pr.idx === 12) {
              const flick = 0.22 + 0.08 * Math.sin(this.time * 5.2 + pr.x * 1.7 + pr.y);
              const rad = pr.idx === 10 ? ts * 1.65 : (pr.idx === 1 ? ts * 1.35 : ts * 0.85);
              const gx = px0 + ts / 2;
              const gy = pr.idx === 1 ? py0 + ts * 0.15 : py0 + ts * 0.45;
              const grd = ctx.createRadialGradient(gx, gy, 2, gx, gy, rad);
              grd.addColorStop(0, `rgba(255, 224, 130, ${flick})`);
              grd.addColorStop(1, "rgba(255, 190, 90, 0)");
              ctx.fillStyle = grd;
              ctx.beginPath();
              ctx.arc(gx, gy, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          });
        });
      }

      // 2.6 ドラクエ風ダンジョンの立体要素（壁松明・音叉スイッチ・回復の泉・階段・徘徊魔物・ボス）
      if (isDQDungeon) {
        // 壁の松明（ゆらめく炎＋温かな光輪）
        (m.torches || []).forEach(tc => {
          const tx = tc.x * ts - cam.x + ts / 2;
          const ty = tc.y * ts - cam.y + ts * 0.62;
          if (tx < -ts * 2 || ty < -ts * 2 || tx > w + ts * 2 || ty > h + ts * 2) return;
          const flick = 0.26 + 0.09 * Math.sin(this.time * 7.2 + tc.x * 1.7 + tc.y);
          addSortable(tc.y + 0.96, 2, () => {
            const grd = ctx.createRadialGradient(tx, ty - 4, 2, tx, ty - 4, ts * 1.75);
            grd.addColorStop(0, `rgba(255, 214, 110, ${flick})`);
            grd.addColorStop(1, "rgba(255, 160, 60, 0)");
            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(tx, ty - 4, ts * 1.75, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#5c3b1e";
            ctx.fillRect(tx - 2.5, ty - 2, 5, 10);
            ctx.fillStyle = "#fb923c";
            ctx.beginPath();
            ctx.arc(tx, ty - 5, 4.8 + Math.sin(this.time * 12 + tc.x) * 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(tx, ty - 6, 2.5, 0, Math.PI * 2);
            ctx.fill();
          });
        });

        // 音叉スイッチ（未起動は金色点滅、起動後はエメラルド輝き）
        (m.switches || []).forEach(sw => {
          const sx = sw.x * ts - cam.x + ts / 2;
          const sy = sw.y * ts - cam.y + ts / 2;
          if (sx < -ts * 2 || sy < -ts * 2 || sx > w + ts * 2 || sy > h + ts * 2) return;
          const active = this.openedDungeonSwitches.has(sw.id);
          const pulse = 0.6 + 0.4 * Math.sin(this.time * 5.2);
          addSortable(sw.y + 0.72, 2, () => {
            ctx.fillStyle = "#334155";
            ctx.beginPath();
            ctx.ellipse(sx, sy + 6, ts * 0.34, ts * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = active ? "#34d399" : `rgba(250, 204, 21, ${pulse})`;
            ctx.beginPath();
            ctx.arc(sx, sy - 2, ts * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2;
            ctx.stroke();
          });
          topLabels.push({ cx: sx, y: sy - 22, text: active ? "✓ 解除済スイッチ" : "🔘 音叉スイッチ", color: active ? "#047857" : "#b45309" });
        });

        // 回復の泉（キラキラ湧き水）
        (m.healSprings || []).forEach(hs => {
          const hx = hs.x * ts - cam.x + ts / 2;
          const hy = hs.y * ts - cam.y + ts / 2;
          if (hx < -ts * 2 || hy < -ts * 2 || hx > w + ts * 2 || hy > h + ts * 2) return;
          const ripple = 0.55 + 0.45 * Math.sin(this.time * 4.2);
          addSortable(hs.y + 0.70, 2, () => {
            const grd = ctx.createRadialGradient(hx, hy, 3, hx, hy, ts * 0.85);
            grd.addColorStop(0, "rgba(103, 232, 249, 0.48)");
            grd.addColorStop(1, "rgba(56, 189, 248, 0)");
            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(hx, hy, ts * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#0ea5e9";
            ctx.beginPath();
            ctx.ellipse(hx, hy + 4, ts * 0.38, ts * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(224, 242, 254, ${ripple})`;
            ctx.lineWidth = 2;
            ctx.stroke();
          });
          topLabels.push({ cx: hx, y: hy - 20, text: "💧 回復の泉", color: "#0369a1" });
        });

        // ダンジョン徘徊モンスター（シンボルエンカウント）
        this.dungeonMonsters.forEach(dm => {
          const mx = dm.px * ts - cam.x;
          const my = dm.py * ts - cam.y;
          if (mx < -ts * 2 || my < -ts * 2 || mx > w + ts * 2 || my > h + ts * 2) return;
          const hop = Math.abs(Math.sin(this.time * (dm.alert ? 9.0 : 4.5) + dm.phase)) * (dm.alert ? 6 : 3.5);
          addSortable(dm.py + 0.94, 3, () => {
            ctx.fillStyle = "rgba(0,0,0,0.42)";
            ctx.beginPath();
            ctx.ellipse(mx + ts / 2, my + ts - 6, ts * 0.34, ts * 0.13, 0, 0, Math.PI * 2);
            ctx.fill();
            if (dm.alert) {
              ctx.strokeStyle = "rgba(239, 68, 68, 0.9)";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(mx + ts / 2, my + ts - 6, ts * 0.44, ts * 0.18, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
            const mImg = this.monsterImgs[dm.sheet];
            if (mImg && mImg.complete && mImg.naturalWidth > 0) {
              const cw = mImg.naturalWidth / 2;
              const ch = mImg.naturalHeight / 2;
              const sc = dm.idx % 2;
              const sr = Math.floor(dm.idx / 2);
              const sz = ts * 1.14;
              ctx.drawImage(mImg, sc * cw, sr * ch, cw, ch, mx + (ts - sz) / 2, my + ts - sz - 4 - hop, sz, sz);
            } else {
              ctx.fillStyle = "#ef4444";
              ctx.beginPath();
              ctx.arc(mx + ts / 2, my + ts / 2 - hop, ts * 0.32, 0, Math.PI * 2);
              ctx.fill();
            }
          });
          if (dm.alert) {
            topLabels.push({ cx: mx + ts / 2, y: my - 12 - hop, text: "！", color: "#dc2626" });
          }
        });

        // 最深部のボス待機シンボル（大迫力オーラ付き！）
        if (m.boss) {
          const b = m.boss;
          const bx = b.x * ts - cam.x;
          const by = b.y * ts - cam.y;
          if (bx > -ts * 3 && by > -ts * 3 && bx < w + ts * 3 && by < h + ts * 3) {
            const bob = Math.sin(this.time * 3.0) * 4;
            const aura = 0.36 + 0.24 * Math.sin(this.time * 4.2);
            addSortable(b.y + 0.96, 3, () => {
              const grd = ctx.createRadialGradient(bx + ts / 2, by + ts / 2, 6, bx + ts / 2, by + ts / 2, ts * 1.35);
              grd.addColorStop(0, `rgba(250, 204, 21, ${aura})`);
              grd.addColorStop(0.55, `rgba(239, 68, 68, ${aura * 0.7})`);
              grd.addColorStop(1, "rgba(239, 68, 68, 0)");
              ctx.fillStyle = grd;
              ctx.beginPath();
              ctx.arc(bx + ts / 2, by + ts / 2, ts * 1.35, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "rgba(0,0,0,0.48)";
              ctx.beginPath();
              ctx.ellipse(bx + ts / 2, by + ts - 4, ts * 0.56, ts * 0.20, 0, 0, Math.PI * 2);
              ctx.fill();
              const bImg = this.monsterImgs[b.sheet];
              if (bImg && bImg.complete && bImg.naturalWidth > 0) {
                const cw = bImg.naturalWidth / 2;
                const ch = bImg.naturalHeight / 2;
                const sc = b.idx % 2;
                const sr = Math.floor(b.idx / 2);
                const sz = ts * 1.85;
                ctx.drawImage(bImg, sc * cw, sr * ch, cw, ch, bx + (ts - sz) / 2, by + ts - sz - 4 + bob, sz, sz);
              }
            });
            topLabels.push({ cx: bx + ts / 2, y: by - ts * 0.95 + bob, text: `👑 ボス：${b.name}`, color: "#991b1b" });
          }
        }
      }

      // 3. フィールドの立体ミニチュア・ランドマーク＆光の輪（地形に一致する水なし新アイコン対応）
      const cleared = this.cb.getCleared ? this.cb.getCleared() : [];
      // sheet:"extra" = overworld_towns_extra_hd.png (0:港町水なし 1:森の宿場町 2:雪山温泉村 3:岩山洞窟 4:氷晶洞窟 5:古代飛空艇ドック)
      // sheet:"base"  = overworld_landmarks_hd.png (1:風車小屋 2:クリスタル遺跡 3:海辺洞窟 4:天空神殿 5:大聖堂)
      const FIELD_ICON_MAP = {
        town_entry: { sheet: "extra", idx: 0 },
        town_sea_entry: { sheet: "extra", idx: 0 },
        town_coral_entry: { sheet: "extra", idx: 0 },
        town_forest_entry: { sheet: "extra", idx: 1 },
        town_old_entry: { sheet: "extra", idx: 1 },
        town_mountain_entry: { sheet: "extra", idx: 2 },
        town_snow_entry: { sheet: "extra", idx: 2 },
        town_sky_entry: { sheet: "base", idx: 4 },
        meadow: { sheet: "base", idx: 1 },
        forest: { sheet: "base", idx: 2 },
        sea: { sheet: "base", idx: 3 },
        dock: { sheet: "extra", idx: 5 },
        sky: { sheet: "base", idx: 4 },
        ice_coral: { sheet: "extra", idx: 4 },
        memory_vault: { sheet: "base", idx: 2 },
        citadel: { sheet: "base", idx: 5 },
        hidden_fork: { sheet: "base", idx: 2 },
        hidden_dojo: { sheet: "base", idx: 5 }
      };
      const SUBDUNGEON_ICON_MAP = {
        sq_dng_wind: { sheet: "extra", idx: 3 },
        sq_dng_forge: { sheet: "extra", idx: 3 },
        sq_dng_dragon: { sheet: "extra", idx: 3 },
        sq_dng_ice: { sheet: "extra", idx: 4 },
        sq_dng_cloud: { sheet: "base", idx: 4 },
        sq_dng_coral: { sheet: "base", idx: 5 },
        sq_dng_mush: { sheet: "base", idx: 2 },
        sq_dng_star: { sheet: "base", idx: 2 },
        sq_dng_ship: { sheet: "base", idx: 2 },
        sq_dng_archive: { sheet: "base", idx: 2 },
      };
      const seenLabels = new Set();
      (m.landmarks || []).forEach(lm => {
        const cx = lm.x * ts - cam.x + ts / 2;
        const cy = lm.y * ts - cam.y + ts / 2;
        if (cx < -ts * 4 || cy < -ts * 4 || cx > w + ts * 4 || cy > h + ts * 4) return;
        const pulse = 0.62 + 0.38 * Math.sin(this.time * 3.8);
        const isCleared = lm.action === "stage" && cleared.includes(lm.stageId);
        const isFieldIcon = this.currentMapId === "field" && (lm.id in FIELD_ICON_MAP || lm.badgeType === "subdungeon");

        // 足元の光輪・ドア誘導は常に地面レイヤーに描画
        if (isDQDungeon && (lm.action === "dungeon_stairs" || lm.action === "exit_dungeon")) {
          // ドラクエ風 石階段タイル（のぼり／くだり）を描画
          const sx0 = lm.x * ts - cam.x + 5;
          const sy0 = lm.y * ts - cam.y + 5;
          const sw0 = ts - 10;
          const sh0 = ts - 10;
          const isDown = lm.action === "dungeon_stairs" && (lm.label || "").includes("▼");
          ctx.save();
          ctx.fillStyle = isDown ? "#0f172a" : "#475569";
          ctx.fillRect(sx0, sy0, sw0, sh0);
          ctx.strokeStyle = isDown ? "#facc15" : "#38bdf8";
          ctx.lineWidth = 2;
          ctx.strokeRect(sx0, sy0, sw0, sh0);
          const steps = 4;
          for (let st = 0; st < steps; st++) {
            const frac = st / steps;
            const shade = isDown ? Math.round(145 - frac * 90) : Math.round(95 + frac * 110);
            ctx.fillStyle = `rgb(${shade}, ${shade + 8}, ${shade + 22})`;
            const stepY = sy0 + 2 + st * ((sh0 - 4) / steps);
            const inset = isDown ? st * 2 : (steps - 1 - st) * 2;
            ctx.fillRect(sx0 + 2 + inset, stepY, sw0 - 4 - inset * 2, (sh0 - 4) / steps - 1.5);
          }
          ctx.restore();
        } else if (lm.action === "enter_interior") {
          const glow = 0.26 + 0.16 * Math.sin(this.time * 4.2 + lm.x);
          const arrowBob = Math.sin(this.time * 4.6 + lm.x) * 2.5;
          ctx.save();
          const grd = ctx.createRadialGradient(cx, cy + ts * 0.12, 2, cx, cy + ts * 0.12, ts * 0.54);
          grd.addColorStop(0, `rgba(254, 240, 138, ${glow + 0.22})`);
          grd.addColorStop(1, "rgba(251, 191, 36, 0)");
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(cx, cy + ts * 0.12, ts * 0.54, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(254, 243, 199, ${0.75 + 0.25 * pulse})`;
          ctx.beginPath();
          ctx.moveTo(cx, cy - ts * 0.26 + arrowBob);
          ctx.lineTo(cx - 5, cy - ts * 0.13 + arrowBob);
          ctx.lineTo(cx + 5, cy - ts * 0.13 + arrowBob);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.strokeStyle = isCleared
            ? `rgba(74, 222, 128, ${pulse * 0.82})`
            : (lm.badgeType === "subdungeon" ? `rgba(251, 146, 60, ${pulse * 0.85})` : `rgba(250, 204, 21, ${pulse * 0.82})`);
          ctx.lineWidth = isFieldIcon ? 2.6 : 2.2;
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy + ts * (isFieldIcon ? 0.22 : 0.18),
            ts * (isFieldIcon ? 0.86 : 0.44),
            ts * (isFieldIcon ? 0.38 : 0.22),
            0, 0, Math.PI * 2
          );
          ctx.stroke();
          ctx.restore();
        }

        let drawnSz = 0;
        if (this.currentMapId === "field" && lm.id in FIELD_ICON_MAP) {
          const bob = (lm.id === "sky" || lm.id === "town_sky_entry") ? Math.sin(this.time * 2.4) * 4 : 0;
          const isTown = lm.badgeType === "town";
          const isBigBoss = lm.id === "citadel" || lm.id === "hidden_dojo" || lm.id === "hidden_fork";
          drawnSz = isBigBoss ? ts * 3.35 : (isTown ? ts * 3.1 : ts * 2.95);
          const spec = FIELD_ICON_MAP[lm.id];
          addSortable(lm.y + 0.65, 1, () => {
            if (spec.sheet === "extra") {
              this.drawExtraLandmarkSprite(ctx, spec.idx, cx - drawnSz / 2, cy - drawnSz * 0.64 + bob, drawnSz, drawnSz, true);
            } else {
              this.drawLandmarkSprite(ctx, spec.idx, cx - drawnSz / 2, cy - drawnSz * 0.64 + bob, drawnSz, drawnSz, true);
            }
          });
        } else if (this.currentMapId === "field" && lm.badgeType === "subdungeon") {
          const bob = lm.id === "sq_dng_cloud" ? Math.sin(this.time * 2.6 + lm.x) * 3 : 0;
          drawnSz = ts * 2.55;
          const spec = SUBDUNGEON_ICON_MAP[lm.id] || { sheet: "base", idx: 2 };
          addSortable(lm.y + 0.65, 1, () => {
            if (spec.sheet === "extra") {
              this.drawExtraLandmarkSprite(ctx, spec.idx, cx - drawnSz / 2, cy - drawnSz * 0.62 + bob, drawnSz, drawnSz, true);
            } else {
              this.drawLandmarkSprite(ctx, spec.idx, cx - drawnSz / 2, cy - drawnSz * 0.62 + bob, drawnSz, drawnSz, true);
            }
          });
        }

        if (!seenLabels.has(lm.label)) {
          seenLabels.add(lm.label);
          const labelY = drawnSz > 0 ? (cy - drawnSz * 0.62 - 8) : (cy - ts * 0.56);
          topLabels.push({ cx, y: labelY, text: isCleared ? `✓ ${lm.label}` : lm.label, color: BADGE_COLORS[lm.badgeType] || "#0f172a" });
        }
      });

      // 4. 宝箱（高精細スプライト・Y-sort対応）
      (m.chests || []).forEach(ch => {
        const opened = this.cb.isChestOpened ? this.cb.isChestOpened(ch.id) : false;
        const x = ch.x * ts - cam.x;
        const y = ch.y * ts - cam.y;
        if (x < -ts * 2 || y < -ts * 2 || x > w + ts * 2 || y > h + ts * 2) return;
        addSortable(ch.y + 0.85, 2, () => {
          ctx.save();
          if (opened) ctx.globalAlpha = 0.45;
          const drawn = this.drawLandmarkSprite(ctx, 8, x - 2, y - 4, ts + 4, ts + 4, true);
          if (!drawn) {
            ctx.fillStyle = opened ? "#64748b" : "#d97706";
            ctx.fillRect(x + 10, y + 14, ts - 20, ts - 22);
          }
          ctx.restore();
        });
      });

      // 4.2 フィールドの十字路道標（🪧）
      if (this.currentMapId === "field" && Array.isArray(m.signposts)) {
        m.signposts.forEach(sg => {
          const x = sg.x * ts - cam.x;
          const y = sg.y * ts - cam.y;
          if (x < -ts || y < -ts || x > w + ts || y > h + ts) return;
          addSortable(sg.y + 0.85, 2, () => {
            ctx.fillStyle = "rgba(0,0,0,0.34)";
            ctx.beginPath();
            ctx.ellipse(x + ts / 2, y + ts - 6, ts * 0.24, ts * 0.1, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#5c3a1e";
            ctx.fillRect(x + ts / 2 - 3, y + 16, 6, ts - 22);
            ctx.fillStyle = "#b57d44";
            ctx.strokeStyle = "#3f2612";
            ctx.lineWidth = 2;
            ctx.fillRect(x + 9, y + 10, ts - 18, 15);
            ctx.strokeRect(x + 9, y + 10, ts - 18, 15);
            ctx.fillStyle = "#fef3c7";
            ctx.fillRect(x + 13, y + 15, ts - 26, 2);
            ctx.fillRect(x + 15, y + 19, ts - 30, 2);
          });
        });
      }

      // 4.4 世界の名所モニュメント（12か所：石造台座つきで地面に自然に接地）
      if (this.currentMapId === "field" && Array.isArray(m.wonders)) {
        m.wonders.forEach(wd => {
          const cx = wd.x * ts - cam.x + ts / 2;
          const cy = wd.y * ts - cam.y + ts / 2;
          if (cx < -ts * 2 || cy < -ts * 2 || cx > w + ts * 2 || cy > h + ts * 2) return;
          const found = this.cb.isWonderFound ? this.cb.isWonderFound(wd.id) : false;
          const pulse = 0.55 + 0.45 * Math.sin(this.time * 3.4 + wd.x);
          addSortable(wd.y + 0.82, 2, () => {
            ctx.save();
            // 石造の小さな丸台座＆落ち影
            ctx.fillStyle = "rgba(10, 18, 28, 0.36)";
            ctx.beginPath();
            ctx.ellipse(cx, cy + ts * 0.26, ts * 0.48, ts * 0.22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#cbd5e1";
            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(cx, cy + ts * 0.16, ts * 0.40, ts * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = found ? `rgba(74, 222, 128, ${pulse})` : `rgba(253, 224, 71, ${pulse})`;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.ellipse(cx, cy + ts * 0.18, ts * 0.52, ts * 0.24, 0, 0, Math.PI * 2);
            ctx.stroke();
            const bob = Math.sin(this.time * 2.6 + wd.x) * 2.2;
            ctx.font = "22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(wd.icon || "🏛", cx, cy - 6 + bob);
            ctx.restore();
          });
          topLabels.push({ cx, y: cy - ts * 0.68, text: found ? `✓ ${wd.name}` : `★ ${wd.name}`, color: found ? "#15803d" : "#b45309" });
        });
      }

      // 4.6 キラキラ採取ポイント（✨ 36か所）
      if (this.currentMapId === "field" && Array.isArray(m.sparkles)) {
        m.sparkles.forEach(sp => {
          if (this.cb.isSparkleCollected && this.cb.isSparkleCollected(sp.id)) return;
          const cx = sp.x * ts - cam.x + ts / 2;
          const cy = sp.y * ts - cam.y + ts / 2;
          if (cx < -ts || cy < -ts || cx > w + ts || cy > h + ts) return;
          const t = this.time * 4.5 + sp.x * 0.7;
          const s = 6 + Math.sin(t) * 3.5;
          ctx.save();
          const grd = ctx.createRadialGradient(cx, cy, 1, cx, cy, 16);
          grd.addColorStop(0, "rgba(254, 249, 195, 0.95)");
          grd.addColorStop(0.5, "rgba(56, 189, 248, 0.45)");
          grd.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(cx, cy, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fef9c3";
          ctx.beginPath();
          ctx.moveTo(cx, cy - s);
          ctx.lineTo(cx + s * 0.28, cy - s * 0.28);
          ctx.lineTo(cx + s, cy);
          ctx.lineTo(cx + s * 0.28, cy + s * 0.28);
          ctx.lineTo(cx, cy + s);
          ctx.lineTo(cx - s * 0.28, cy + s * 0.28);
          ctx.lineTo(cx - s, cy);
          ctx.lineTo(cx - s * 0.28, cy - s * 0.28);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      }

      // 5. NPC（Y-sort対応・ラベルは最前面）
      const resolveNpcSprite = (n) => {
        const nm = (n.name || "") + " " + (n.id || "");
        if (nm.includes("大王")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 5 };
        if (nm.includes("ゆっこ")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 0 };
        if (nm.includes("こっちゃん")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 1 };
        if (nm.includes("まーちゃん")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 2 };
        if (nm.includes("ことかっぱ")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 4 };
        if (nm.includes("マッキー")) return { img: this.mapNpcsImg, cols: 3, rows: 2, idx: 3 };
        if (typeof n.villagerIdx === "number" && n.villagerIdx >= 0 && n.villagerIdx < 10) {
          return { img: this.villagers10Img, cols: 5, rows: 2, idx: n.villagerIdx };
        }
        if (n.action === "ferry" || nm.includes("船長") || nm.includes("漁師") || nm.includes("釣り")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 4 };
        if (n.action === "ship_event" || n.action === "airship_event" || nm.includes("造船") || nm.includes("親方") || nm.includes("技師") || nm.includes("整備士") || nm.includes("鍛冶")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 5 };
        if (nm.includes("門番") || nm.includes("兵士") || nm.includes("隊長") || nm.includes("剣豪")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 6 };
        if (nm.includes("女将") || nm.includes("薬草")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 7 };
        if (nm.includes("楽士") || nm.includes("詩人") || nm.includes("音楽家")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 8 };
        if (nm.includes("郵便") || nm.includes("ガイド") || nm.includes("探検") || nm.includes("案内人")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 9 };
        if (nm.includes("パン屋") || nm.includes("番頭")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 0 };
        if (nm.includes("お花") || nm.includes("看板娘") || nm.includes("お姉さん") || nm.includes("市場") || nm.includes("娘")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 1 };
        if (nm.includes("少年") || nm.includes("子ども")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 2 };
        if (nm.includes("じいさん") || nm.includes("おじいさん") || nm.includes("図書館長") || nm.includes("灯台守") || nm.includes("村長") || nm.includes("フクロウ") || nm.includes("鑑定士")) return { img: this.villagers10Img, cols: 5, rows: 2, idx: 3 };
        return { img: this.villagers10Img, cols: 5, rows: 2, idx: (Math.abs(n.x * 7 + n.y * 3) % 10) };
      };

      this.getActiveNpcs(m).forEach(npc => {
        const x = npc.x * ts - cam.x;
        const y = npc.y * ts - cam.y;
        if (x < -ts * 2 || y < -ts * 2 || x > w + ts * 2 || y > h + ts * 2) return;
        const bob = Math.sin(this.time * 3 + npc.x) * 2;
        const spInfo = resolveNpcSprite(npc);
        addSortable(npc.y + 0.94, 3, () => {
          ctx.fillStyle = "rgba(0,0,0,0.36)";
          ctx.beginPath();
          ctx.ellipse(x + ts / 2, y + ts - 6, ts * 0.3, ts * 0.12, 0, 0, Math.PI * 2);
          ctx.fill();
          if (spInfo.img && spInfo.img.complete && spInfo.img.naturalWidth > 0) {
            const cols = spInfo.cols || 3;
            const rows = spInfo.rows || 2;
            const cw = spInfo.img.naturalWidth / cols;
            const ch = spInfo.img.naturalHeight / rows;
            const sc = spInfo.idx % cols;
            const sr = Math.floor(spInfo.idx / cols);
            ctx.drawImage(spInfo.img, sc * cw, sr * ch, cw, ch, x - 8, y - 18 + bob, ts + 16, ts + 16);
          } else if (this.npcImgs[npc.sprite] && this.npcImgs[npc.sprite].complete && this.npcImgs[npc.sprite].naturalWidth > 0) {
            const img = this.npcImgs[npc.sprite];
            ctx.drawImage(img, 0, 0, img.naturalWidth / 2, img.naturalHeight / 2, x - 6, y - 16 + bob, ts + 12, ts + 12);
          } else {
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(x + ts / 2, y + ts / 2, ts * 0.34, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        topLabels.push({ cx: x + ts / 2, y: y - 14, text: npc.name, color: "rgba(15, 23, 42, 0.88)" });
        if (npc.questId && this.cb.getQuestStatus) {
          const st = this.cb.getQuestStatus(npc.questId);
          const mark = st === "done" ? "✓" : (st === "ready" ? "！" : (st === "active" ? "？" : "！"));
          const col = st === "done" ? "#16a34a" : (st === "ready" ? "#0284c7" : (st === "active" ? "#d97706" : "#eab308"));
          const qBob = Math.sin(this.time * 5 + npc.x) * 3;
          topLabels.push({ cx: x + ts / 2, y: y - 34 + qBob, text: mark, color: col });
        } else if (this.cb.getNpcEventMark) {
          const em = this.cb.getNpcEventMark(npc);
          if (em) {
            const qBob = Math.sin(this.time * 5 + npc.x) * 3;
            topLabels.push({ cx: x + ts / 2, y: y - 34 + qBob, text: em.mark, color: em.color });
          }
        }
      });

      // 5.2 街に遊びに来ている改心した魔物（Y-sort対応）
      const visitors = this.getTownVisitors();
      if (visitors.length > 0) {
        visitors.forEach(vis => {
          const vx = vis.x * ts - cam.x;
          const vy = vis.y * ts - cam.y;
          if (vx < -ts * 2 || vy < -ts * 2 || vx > w + ts * 2 || vy > h + ts * 2) return;
          const hop = Math.abs(Math.sin(this.time * 3.8 + vis.x)) * 5;
          addSortable(vis.y + 0.94, 3, () => {
            ctx.fillStyle = "rgba(0,0,0,0.34)";
            ctx.beginPath();
            ctx.ellipse(vx + ts / 2, vy + ts - 6, ts * 0.34, ts * 0.13, 0, 0, Math.PI * 2);
            ctx.fill();
            const vImg = this.monsterImgs[vis.goodSheet];
            if (vImg && vImg.complete && vImg.naturalWidth > 0) {
              const cw = vImg.naturalWidth / 2;
              const ch = vImg.naturalHeight / 2;
              const sc = vis.idx % 2;
              const sr = Math.floor(vis.idx / 2);
              const sz = ts * 1.2;
              ctx.drawImage(vImg, sc * cw, sr * ch, cw, ch, vx + (ts - sz) / 2, vy + ts - sz - 4 - hop, sz, sz);
            }
          });
          topLabels.push({ cx: vx + ts / 2, y: vy - 16 - hop, text: `♪ ${vis.name}`, color: "rgba(15, 118, 110, 0.92)" });
        });
      }

      // 5.5 フィールド・シンボルモンスター描画（Y-sort対応）
      if (this.currentMapId === "field" && this.fieldMonsters.length > 0) {
        this.fieldMonsters.forEach(fm => {
          const mx = fm.px * ts - cam.x;
          const my = fm.py * ts - cam.y;
          if (mx < -ts * 2 || my < -ts * 2 || mx > w + ts * 2 || my > h + ts * 2) return;
          const hop = Math.abs(Math.sin(this.time * (fm.alert ? 9.5 : 4.8) + fm.phase)) * (fm.alert ? 7 : 4);
          addSortable(fm.py + 0.94, 3, () => {
            if (fm.isRare) {
              const aura = 0.45 + 0.35 * Math.sin(this.time * 7 + fm.phase);
              const grd = ctx.createRadialGradient(mx + ts / 2, my + ts / 2 - hop, 4, mx + ts / 2, my + ts / 2 - hop, ts * 0.9);
              grd.addColorStop(0, `rgba(254, 240, 138, ${aura})`);
              grd.addColorStop(1, "rgba(250, 204, 21, 0)");
              ctx.fillStyle = grd;
              ctx.beginPath();
              ctx.arc(mx + ts / 2, my + ts / 2 - hop, ts * 0.9, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = "rgba(0,0,0,0.38)";
            ctx.beginPath();
            ctx.ellipse(mx + ts / 2, my + ts - 6, ts * 0.34, ts * 0.13, 0, 0, Math.PI * 2);
            ctx.fill();
            if (fm.alert) {
              ctx.strokeStyle = fm.isRare ? "rgba(250, 204, 21, 0.95)" : "rgba(239, 68, 68, 0.85)";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(mx + ts / 2, my + ts - 6, ts * 0.44, ts * 0.18, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
            const mImg = this.monsterImgs[fm.sheet];
            if (mImg && mImg.complete && mImg.naturalWidth > 0) {
              const cw = mImg.naturalWidth / 2;
              const ch = mImg.naturalHeight / 2;
              const sc = fm.idx % 2;
              const sr = Math.floor(fm.idx / 2);
              const sz = ts * 1.16;
              ctx.save();
              if (fm.isRare) ctx.filter = "brightness(1.22) saturate(1.4) drop-shadow(0 0 6px #facc15)";
              ctx.drawImage(mImg, sc * cw, sr * ch, cw, ch, mx + (ts - sz) / 2, my + ts - sz - 4 - hop, sz, sz);
              ctx.restore();
            } else {
              ctx.fillStyle = fm.isRare ? "#facc15" : "#ef4444";
              ctx.beginPath();
              ctx.arc(mx + ts / 2, my + ts / 2 - hop, ts * 0.34, 0, Math.PI * 2);
              ctx.fill();
            }
          });
          if (fm.isRare) {
            topLabels.push({ cx: mx + ts / 2, y: my - 14 - hop, text: fm.alert ? "✨逃げる！" : "✨レア！", color: "#ca8a04" });
          } else if (fm.alert) {
            topLabels.push({ cx: mx + ts / 2, y: my - 12 - hop, text: "！", color: "#dc2626" });
          }
        });
      }

      const drawShipSprite = (cx, cy, dir, sz) => {
        if (this.shipImg.complete && this.shipImg.naturalWidth > 0) {
          const cw = this.shipImg.naturalWidth / 2;
          const ch = this.shipImg.naturalHeight / 2;
          const sc = dir % 2;
          const sr = Math.floor(dir / 2);
          ctx.drawImage(this.shipImg, sc * cw, sr * ch, cw, ch, cx - sz / 2, cy - sz / 2, sz, sz);
        } else {
          ctx.fillStyle = "#b45309";
          ctx.beginPath();
          ctx.ellipse(cx, cy, sz * 0.36, sz * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawAirshipSprite = (cx, cy, dir, sz, tilt = 0) => {
        if (this.airshipImg.complete && this.airshipImg.naturalWidth > 0) {
          const cw = this.airshipImg.naturalWidth / 2;
          const ch = this.airshipImg.naturalHeight / 2;
          const sc = dir % 2;
          const sr = Math.floor(dir / 2);
          ctx.save();
          ctx.translate(cx, cy);
          if (tilt) ctx.rotate(tilt);
          ctx.drawImage(this.airshipImg, sc * cw, sr * ch, cw, ch, -sz / 2, -sz / 2, sz, sz);
          ctx.restore();
        } else {
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.ellipse(cx, cy, sz * 0.36, sz * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      // 5.7 港町に停泊している定期連絡船（Y-sort対応）
      if (this.currentMapId !== "field" && m.harborShip) {
        const hs = m.harborShip;
        const hx = hs.x * ts - cam.x + ts / 2;
        const hy = hs.y * ts - cam.y + ts / 2;
        if (hx > -ts * 3 && hy > -ts * 3 && hx < w + ts * 3 && hy < h + ts * 3) {
          const bob = Math.sin(this.time * 2.4) * 3.0;
          addSortable(hs.y + 0.9, 2, () => {
            ctx.fillStyle = "rgba(8, 30, 62, 0.38)";
            ctx.beginPath();
            ctx.ellipse(hx, hy + ts * 0.44, ts * 0.85, ts * 0.28, 0, 0, Math.PI * 2);
            ctx.fill();
            drawShipSprite(hx, hy - 8 + bob, hs.dir ?? 2, ts * 2.1);
          });
          topLabels.push({ cx: hx, y: hy - ts * 1.12 + bob, text: "⚓ 定期連絡船", color: "rgba(15, 118, 110, 0.92)" });
        }
      }

      // 5.75 フィールド停泊中のマイ帆船『メロディ号』
      if (this.currentMapId === "field" && !this.ship && this.hasShipUnlocked() && this.shipPos) {
        const sx = this.shipPos.x * ts - cam.x + ts / 2;
        const sy = this.shipPos.y * ts - cam.y + ts / 2;
        if (sx > -ts * 3 && sy > -ts * 3 && sx < w + ts * 3 && sy < h + ts * 3) {
          const waveBob = Math.sin(this.time * 2.6) * 2.6;
          addSortable(this.shipPos.y + 0.9, 2, () => {
            ctx.fillStyle = "rgba(8, 30, 62, 0.38)";
            ctx.beginPath();
            ctx.ellipse(sx, sy + ts * 0.42, ts * 0.72, ts * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();
            drawShipSprite(sx, sy - 6 + waveBob, this.shipPos.dir ?? 2, ts * 1.9);
          });
          const dShip = Math.hypot(this.shipPos.x - this.player.px, this.shipPos.y - this.player.py);
          if (dShip <= 8.5) {
            topLabels.push({ cx: sx, y: sy - ts * 1.05 + waveBob, text: "⛵ メロディ号（乗る）", color: "rgba(3, 105, 161, 0.92)" });
          }
        }
      }

      // 5.8 フィールド停泊中の飛空艇『メロディ・ファルコン号』
      if (this.currentMapId === "field" && !this.airship && this.airshipAlt <= 0.02 && this.hasAirshipUnlocked() && this.airshipPos) {
        const ax = this.airshipPos.x * ts - cam.x + ts / 2;
        const ay = this.airshipPos.y * ts - cam.y + ts / 2;
        if (ax > -ts * 3 && ay > -ts * 3 && ax < w + ts * 3 && ay < h + ts * 3) {
          const idleBob = Math.sin(this.time * 2.8) * 2.2;
          addSortable(this.airshipPos.y + 0.9, 2, () => {
            ctx.fillStyle = "rgba(5, 12, 28, 0.42)";
            ctx.beginPath();
            ctx.ellipse(ax, ay + ts * 0.46, ts * 0.78, ts * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();
            drawAirshipSprite(ax, ay - 6 + idleBob, this.airshipPos.dir ?? 2, ts * 2.05, 0);
          });
          const dPlayer = Math.hypot(this.airshipPos.x - this.player.px, this.airshipPos.y - this.player.py);
          if (dPlayer <= 7.5) {
            topLabels.push({ cx: ax, y: ay - ts * 1.05 + idleBob, text: "🚀 飛空艇（乗る）", color: "rgba(14, 116, 144, 0.92)" });
          }
        }
      }

      // 6. プレイヤー（徒歩＆帆船はY-sortへ参加、飛行中の飛空艇は上空最前面へ）
      const px = this.player.px * ts - cam.x;
      const py = this.player.py * ts - cam.y;
      const alt = this.currentMapId === "field" ? this.airshipAlt : 0;
      const showAirshipFlight = this.currentMapId === "field" && (this.airship || alt > 0.02);
      const showShipSail = this.currentMapId === "field" && this.ship && !showAirshipFlight;

      if (!showAirshipFlight) {
        addSortable(this.player.py + 0.95, 4, () => {
          if (showShipSail) {
            if (this.shipParticles.length > 0) {
              ctx.save();
              this.shipParticles.forEach(pt => {
                const ratio = Math.max(0, pt.life / pt.maxLife);
                const ptx = pt.x * ts - cam.x;
                const pty = pt.y * ts - cam.y;
                ctx.fillStyle = `rgba(224, 247, 255, ${ratio * 0.75})`;
                ctx.beginPath();
                ctx.arc(ptx, pty, pt.size * ratio, 0, Math.PI * 2);
                ctx.fill();
              });
              ctx.restore();
            }
            const waveBob = Math.sin(this.time * 3.8) * 2.8;
            ctx.fillStyle = "rgba(8, 30, 62, 0.38)";
            ctx.beginPath();
            ctx.ellipse(px + ts / 2, py + ts * 0.86, ts * 0.72, ts * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();
            drawShipSprite(px + ts / 2, py + ts * 0.42 + waveBob, this.player.dir, ts * 1.95);
          } else {
            ctx.fillStyle = "rgba(0,0,0,0.42)";
            ctx.beginPath();
            ctx.ellipse(px + ts / 2, py + ts - 5, ts * 0.32, ts * 0.14, 0, 0, Math.PI * 2);
            ctx.fill();
            if (this.playerImg.complete && this.playerImg.naturalWidth > 0) {
              const fw = this.playerImg.naturalWidth / 4;
              const fh = this.playerImg.naturalHeight / 4;
              ctx.drawImage(
                this.playerImg,
                this.player.walkFrame * fw, this.player.dir * fh, fw, fh,
                px - 8, py - 18, ts + 16, ts + 16
              );
            } else {
              ctx.fillStyle = "#facc15";
              ctx.beginPath();
              ctx.arc(px + ts / 2, py + ts / 2, ts * 0.36, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });
      }

      // すべての立体オブジェクトをY座標昇順で描画！
      ySortQueue.sort((a, b) => (a.sortY - b.sortY) || (a.order - b.order));
      for (let i = 0; i < ySortQueue.length; i++) {
        ySortQueue[i].drawFn();
      }

      // ラベル類は立体物に隠れないよう最前面レイヤーで描画
      for (let i = 0; i < topLabels.length; i++) {
        const lb = topLabels[i];
        this.drawLabel(ctx, lb.cx, lb.y, lb.text, lb.color);
      }

      // 6.2 飛行中：眼下を流れる高高度の雲海パララックス＆飛空艇本体
      if (this.currentMapId === "field" && alt > 0.05) {
        ctx.save();
        for (let i = 0; i < 9; i++) {
          const speedX = 34 + (i % 3) * 18;
          const rawX = (i * 230 + this.time * speedX - cam.x * 0.45) % (w + 360);
          const cx = rawX < -180 ? rawX + w + 360 : rawX;
          const rawY = (i * 157 - cam.y * 0.45 + 90) % (h + 240);
          const cy = rawY < -120 ? rawY + h + 240 : rawY;
          const rx = 70 + (i % 3) * 32;
          const ry = 28 + (i % 2) * 14;
          const alpha = 0.24 * alt;
          const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, rx);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.6, `rgba(224, 242, 254, ${alpha * 0.55})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (showAirshipFlight) {
        const flyLift = 38 * alt + Math.sin(this.time * 5.2) * 5 * alt;
        const shipSz = ts * (2.05 + 0.6 * alt);
        const shadowScale = 0.84 - 0.26 * alt;
        const shadowY = py + ts * 0.96 + 24 * alt;

        ctx.fillStyle = `rgba(4, 10, 26, ${0.42 - 0.16 * alt})`;
        ctx.beginPath();
        ctx.ellipse(px + ts / 2, shadowY, ts * shadowScale, ts * 0.34 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        if (this.airshipParticles.length > 0) {
          ctx.save();
          this.airshipParticles.forEach(pt => {
            const ratio = Math.max(0, pt.life / pt.maxLife);
            const ptx = pt.x * ts - cam.x;
            const pty = pt.y * ts - cam.y - flyLift;
            ctx.fillStyle = `rgba(125, 211, 252, ${ratio * 0.85 * alt})`;
            ctx.beginPath();
            ctx.arc(ptx, pty, pt.size * ratio, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }

        const bankTilt = this.player.moving && (this.player.dir === 1 || this.player.dir === 2)
          ? (this.player.dir === 2 ? 0.045 : -0.045) * alt
          : 0;
        drawAirshipSprite(px + ts / 2, py + ts * 0.42 - flyLift, this.player.dir, shipSz, bankTilt);
      }

      // 7. HD-2D 流れる雲の影＆大陸ごとの環境パーティクル・色調演出
      if (this.currentMapId === "field") {
        ctx.save();
        for (let i = 0; i < 4; i++) {
          const cloudX = ((this.time * (18 + alt * 30) + i * 380) % (w + 420)) - 210;
          const cloudY = (i * 170 + 60) % Math.max(260, h);
          const grad = ctx.createRadialGradient(cloudX, cloudY, 20, cloudX, cloudY, 150);
          grad.addColorStop(0, `rgba(10, 22, 48, ${0.16 * (1 - alt * 0.6)})`);
          grad.addColorStop(1, "rgba(10, 22, 48, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(cloudX, cloudY, 160, 75, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        const curCont = this.getContinentAt(this.player.tx, this.player.ty);
        const cname = curCont ? curCont.name : "";
        if (cname.includes("白銀")) {
          ctx.fillStyle = "rgba(186, 230, 253, 0.09)";
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 26; i++) {
            const sx = ((i * 97 + this.time * 24 + Math.sin(this.time * 1.4 + i) * 16) % (w + 40)) - 20;
            const sy = ((i * 61 + this.time * 40) % (h + 20)) - 10;
            ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
            ctx.beginPath();
            ctx.arc(sx, sy, 1.8 + (i % 3) * 0.6, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (cname.includes("エメラルド")) {
          ctx.fillStyle = "rgba(16, 185, 129, 0.06)";
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 18; i++) {
            const sx = ((i * 113 + this.time * 14 + Math.sin(this.time * 2.1 + i) * 24) % (w + 40)) - 20;
            const sy = ((i * 71 + Math.cos(this.time * 1.6 + i) * 20) % h + h) % h;
            const glow = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 3.2 + i));
            ctx.fillStyle = `rgba(190, 242, 100, ${glow})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (cname.includes("星潮") || cname.includes("サンゴ") || this.ship) {
          ctx.fillStyle = "rgba(251, 191, 36, 0.05)";
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 6; i++) {
            const bx = ((i * 190 + this.time * (36 + (i % 3) * 8)) % (w + 80)) - 40;
            const by = 45 + (i * 67) % Math.max(120, Math.floor(h * 0.55)) + Math.sin(this.time * 3 + i) * 8;
            const flap = Math.sin(this.time * 9 + i * 2) * 3.5;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(bx - 7, by + flap);
            ctx.quadraticCurveTo(bx - 3, by - 3, bx, by);
            ctx.quadraticCurveTo(bx + 3, by - 3, bx + 7, by + flap);
            ctx.stroke();
          }
        } else if (cname.includes("雲海") || cname.includes("古の森")) {
          for (let i = 0; i < 20; i++) {
            const sx = (i * 127 + Math.floor(this.time * 12)) % w;
            const sy = (i * 83 + 20) % h;
            const a = 0.25 + 0.55 * Math.abs(Math.sin(this.time * 2.8 + i));
            ctx.fillStyle = `rgba(253, 224, 71, ${a})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // はじまりの風大陸・記憶の秘境島：舞う花びら＆蝶
          for (let i = 0; i < 14; i++) {
            const sx = ((i * 107 + this.time * 22 + Math.sin(this.time * 2 + i) * 20) % (w + 40)) - 20;
            const sy = ((i * 59 + this.time * 14) % (h + 20)) - 10;
            ctx.fillStyle = i % 3 === 0 ? "rgba(253, 224, 71, 0.65)" : "rgba(255, 228, 230, 0.65)";
            ctx.beginPath();
            ctx.ellipse(sx, sy, 3.0, 1.6, this.time * 1.5 + i, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 街ごとの時間帯・気候ライティング＆天候パーティクル演出
      if (isFF6Town && m.ambientTint) {
        ctx.fillStyle = m.ambientTint;
        ctx.fillRect(0, 0, w, h);
      }
      if (isFF6Town && m.weather) {
        ctx.save();
        for (let i = 0; i < 28; i++) {
          if (m.weather === "snow") {
            const sx = ((i * 97 + this.time * (22 + (i % 5) * 6) + Math.sin(this.time * 1.5 + i) * 18) % (w + 40)) - 20;
            const sy = ((i * 61 + this.time * (38 + (i % 4) * 10)) % (h + 20)) - 10;
            ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
            ctx.beginPath();
            ctx.arc(sx, sy, 1.8 + (i % 3) * 0.7, 0, Math.PI * 2);
            ctx.fill();
          } else if (m.weather === "stars") {
            const sx = (i * 113 + 37) % w;
            const sy = (i * 73 + 29) % Math.max(120, Math.floor(h * 0.65));
            const alpha = 0.25 + 0.55 * Math.abs(Math.sin(this.time * 2.4 + i * 1.3));
            ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 1.4 + (i % 2) * 0.9, 0, Math.PI * 2);
            ctx.fill();
          } else if (m.weather === "leaves") {
            const sx = ((i * 89 + this.time * 26 + Math.sin(this.time * 2 + i) * 22) % (w + 40)) - 20;
            const sy = ((i * 53 + this.time * 18) % (h + 20)) - 10;
            ctx.fillStyle = i % 2 === 0 ? "rgba(134, 239, 172, 0.65)" : "rgba(253, 224, 71, 0.55)";
            ctx.beginPath();
            ctx.ellipse(sx, sy, 3.2, 1.6, this.time + i, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 画面上下のやさしいHD-2Dビネット（奥行感）
      const vig = ctx.createLinearGradient(0, 0, 0, h);
      vig.addColorStop(0, "rgba(8, 16, 36, 0.24)");
      vig.addColorStop(0.14, "rgba(8, 16, 36, 0)");
      vig.addColorStop(0.86, "rgba(8, 16, 36, 0)");
      vig.addColorStop(1, "rgba(8, 16, 36, 0.32)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // 7.8 フィールド時間帯ライティング（夕方・夜＆星空・ホタル）
      if (this.currentMapId === "field") {
        if (this.timeOfDay === "evening") {
          ctx.fillStyle = "rgba(234, 88, 12, 0.14)";
          ctx.fillRect(0, 0, w, h);
        } else if (this.timeOfDay === "night") {
          ctx.fillStyle = "rgba(15, 23, 66, 0.34)";
          ctx.fillRect(0, 0, w, h);
          ctx.save();
          for (let i = 0; i < 24; i++) {
            const sx = (i * 131 + 29) % w;
            const sy = (i * 79 + 19) % Math.max(120, Math.floor(h * 0.55));
            const a = 0.25 + 0.65 * Math.abs(Math.sin(this.time * 2.6 + i));
            ctx.fillStyle = `rgba(254, 249, 195, ${a})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 1.3 + (i % 2) * 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
          for (let i = 0; i < 12; i++) {
            const fx = ((i * 149 + Math.sin(this.time * 1.2 + i) * 35) % w + w) % w;
            const fy = ((i * 97 + Math.cos(this.time * 1.1 + i) * 28) % h + h) % h;
            const fa = 0.35 + 0.55 * Math.abs(Math.sin(this.time * 3.8 + i * 1.7));
            ctx.fillStyle = `rgba(190, 242, 100, ${fa})`;
            ctx.beginPath();
            ctx.arc(fx, fy, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // 7.6 ドラクエ風ダンジョンのたいまつ視界ビネット＆スイッチ解除フラッシュ
      if (isDQDungeon) {
        const pxScr = this.player.px * ts - cam.x + ts / 2;
        const pyScr = this.player.py * ts - cam.y + ts / 2;
        const radLight = ctx.createRadialGradient(pxScr, pyScr, ts * 2.5, pxScr, pyScr, Math.max(w, h) * 0.68);
        radLight.addColorStop(0, "rgba(0, 0, 0, 0)");
        radLight.addColorStop(0.65, "rgba(4, 8, 18, 0.16)");
        radLight.addColorStop(1, "rgba(4, 8, 18, 0.44)");
        ctx.fillStyle = radLight;
        ctx.fillRect(0, 0, w, h);
        if (this.dungeonFlashTimer > 0) {
          ctx.fillStyle = `rgba(254, 240, 138, ${Math.min(0.45, this.dungeonFlashTimer * 0.7)})`;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 8. FF6風ミニマップ（右上）
      this.drawMiniMap(ctx, w);
    }

    drawLabel(ctx, cx, y, text, bgColor) {
      ctx.save();
      ctx.font = "700 12px 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', sans-serif";
      const tw = ctx.measureText(text).width;
      const padX = 8;
      const bw = tw + padX * 2;
      const bh = 20;
      const bx = Math.round(cx - bw / 2);
      const by = Math.round(y - bh / 2);

      ctx.fillStyle = bgColor;
      ctx.strokeStyle = "#f5d27a";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cx, y + 0.5);
      ctx.restore();
    }

    getMinimapBitmap(m) {
      if (this.minimapCache[m.id]) return this.minimapCache[m.id];
      const off = document.createElement("canvas");
      off.width = m.width;
      off.height = m.height;
      const octx = off.getContext("2d");
      const imgData = octx.createImageData(m.width, m.height);
      const data = imgData.data;
      const srcPalette = m.type === "dq_dungeon"
        ? { 0: "#94a3b8", 1: "#1e293b", 2: "#eab308", 3: "#0284c7", 4: "#b45309", 5: "#475569", 6: "#a855f7", 7: "#f97316" }
        : (m.type === "interior"
        ? { 0: "#9b6b3f", 1: "#b91c1c", 2: "#3f3530", 3: "#d8dee9" }
        : (m.type === "ff6_town"
          ? (m.tileTheme === "snow"
            ? { 0: "#e2eef8", 1: "#cbd5e1", 2: "#94a3b8", 3: "#475569", 4: "#92623a", 5: "#1e463a", 6: "#38bdf8", 7: "#8b5a2b", 8: "#78502d" }
            : (m.tileTheme === "harbor"
              ? { 0: "#65a34e", 1: "#ebd59b", 2: "#e5dec9", 3: "#c99e63", 4: "#d97757", 5: "#2d6a4f", 6: "#22b8cf", 7: "#9c6b3b", 8: "#e2e8f0" }
              : { 0: "#2e8b3c", 1: "#429e52", 2: "#a6b099", 3: "#7c5a36", 4: "#5c3d24", 5: "#174d26", 6: "#2563eb", 7: "#925b2d", 8: "#855832" }))
          : MINIMAP_COLORS));
      const rgbPalette = {};
      Object.entries(srcPalette).forEach(([k, hex]) => {
        const n = parseInt(hex.slice(1), 16);
        rgbPalette[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      });
      let idx = 0;
      for (let r = 0; r < m.height; r++) {
        const row = m.grid[r];
        const isStr = typeof row === "string";
        for (let c = 0; c < m.width; c++) {
          const tid = isStr ? parseInt(row[c], 16) : row[c];
          const rgb = rgbPalette[tid] || [51, 65, 85];
          data[idx++] = rgb[0];
          data[idx++] = rgb[1];
          data[idx++] = rgb[2];
          data[idx++] = 255;
        }
      }
      octx.putImageData(imgData, 0, 0);
      this.minimapCache[m.id] = off;
      return off;
    }

    drawMiniMap(ctx, canvasW) {
      const m = this.map;
      const bmp = this.getMinimapBitmap(m);
      const cornerScale = m.width >= 300 ? 0.52 : (m.width > 64 ? 1.55 : 4.8);
      const scale = this.showFullMap
        ? Math.min((canvasW - 80) / m.width, (this.viewH - 120) / m.height)
        : cornerScale;
      const mw = Math.round(m.width * scale);
      const mh = Math.round(m.height * scale);
      const ox = this.showFullMap ? Math.round((canvasW - mw) / 2) : (canvasW - mw - 14);
      const oy = this.showFullMap ? Math.round((this.viewH - mh) / 2) : 12;

      ctx.save();
      if (this.showFullMap) {
        ctx.fillStyle = "rgba(4, 10, 26, 0.8)";
        ctx.fillRect(0, 0, canvasW, this.viewH);
      }
      ctx.fillStyle = "rgba(8, 16, 36, 0.9)";
      ctx.strokeStyle = "#d9b66b";
      ctx.lineWidth = this.showFullMap ? 3 : 2;
      ctx.fillRect(ox - 5, oy - 5, mw + 10, mh + 10);
      ctx.strokeRect(ox - 5, oy - 5, mw + 10, mh + 10);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(bmp, ox, oy, mw, mh);
      ctx.imageSmoothingEnabled = true;

      // 世界地図の「雲（霧）晴らし」オーバーレイ（未踏エリアを雲で覆う）
      let fogPct = 100;
      if (this.currentMapId === "field" && this.cb.isFogExplored) {
        const cols = 40, rows = 30;
        const cw = mw / cols;
        const ch = mh / rows;
        let seen = 0;
        ctx.fillStyle = this.showFullMap ? "rgba(12, 24, 48, 0.72)" : "rgba(12, 24, 48, 0.62)";
        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            if (this.cb.isFogExplored(gx, gy)) {
              seen++;
            } else {
              ctx.fillRect(ox + gx * cw, oy + gy * ch, cw + 0.6, ch + 0.6);
            }
          }
        }
        fogPct = Math.round((seen / (cols * rows)) * 100);
      } else if (this.isDungeonMap(m)) {
        // ドラクエ風ダンジョン・オートマッピング（未踏通路は完全に暗闇で覆い、歩くほど地図が完成！）
        const seenSet = this.dungeonExplored[m.id] || new Set();
        ctx.fillStyle = "#060a16";
        for (let ry = 0; ry < m.height; ry++) {
          for (let rx = 0; rx < m.width; rx++) {
            if (!seenSet.has(`${rx},${ry}`)) {
              ctx.fillRect(ox + rx * scale, oy + ry * scale, scale + 0.5, scale + 0.5);
            }
          }
        }
        // 踏破済みの宝箱・スイッチ・回復の泉・扉・ボス・徘徊魔物をミニマップに表示
        const dot = this.showFullMap ? 8 : 4.5;
        (m.chests || []).forEach(ch => {
          const opened = this.cb.isChestOpened ? this.cb.isChestOpened(ch.id) : false;
          if (opened || !seenSet.has(`${ch.x},${ch.y}`)) return;
          ctx.fillStyle = "#facc15";
          ctx.fillRect(ox + ch.x * scale - dot / 2, oy + ch.y * scale - dot / 2, dot, dot);
        });
        (m.switches || []).forEach(sw => {
          if (!seenSet.has(`${sw.x},${sw.y}`)) return;
          ctx.fillStyle = this.openedDungeonSwitches.has(sw.id) ? "#34d399" : "#e879f9";
          ctx.fillRect(ox + sw.x * scale - dot / 2, oy + sw.y * scale - dot / 2, dot, dot);
        });
        (m.healSprings || []).forEach(hs => {
          if (!seenSet.has(`${hs.x},${hs.y}`)) return;
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(ox + hs.x * scale - dot / 2, oy + hs.y * scale - dot / 2, dot, dot);
        });
        this.dungeonMonsters.forEach(dm => {
          if (!seenSet.has(`${dm.tx},${dm.ty}`)) return;
          ctx.fillStyle = "#f87171";
          ctx.fillRect(ox + dm.px * scale - 2, oy + dm.py * scale - 2, 4, 4);
        });
        if (m.boss && seenSet.has(`${m.boss.x},${m.boss.y}`)) {
          ctx.fillStyle = "#ef4444";
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 1.5;
          const bDot = this.showFullMap ? 10 : 6;
          ctx.fillRect(ox + m.boss.x * scale - bDot / 2, oy + m.boss.y * scale - bDot / 2, bDot, bDot);
          ctx.strokeRect(ox + m.boss.x * scale - bDot / 2, oy + m.boss.y * scale - bDot / 2, bDot, bDot);
        }
      }

      // ランドマーク点（全体マップ時は名称も表示）
      const cleared = this.cb.getCleared ? this.cb.getCleared() : [];
      const dngSeen = this.isDungeonMap(m) ? (this.dungeonExplored[m.id] || new Set()) : null;
      (m.landmarks || []).forEach(lm => {
        if (dngSeen && !dngSeen.has(`${lm.x},${lm.y}`)) return;
        const lx = ox + lm.x * scale;
        const ly = oy + lm.y * scale;
        const isCleared = lm.action === "stage" && cleared.includes(lm.stageId);
        ctx.fillStyle = (lm.action === "warp" || lm.action === "exit_dungeon") ? "#2dd4bf" : (isCleared ? "#4ade80" : "#facc15");
        const dot = this.showFullMap ? 7 : 4;
        ctx.fillRect(lx - dot / 2, ly - dot / 2, dot, dot);
        if (this.showFullMap && lm.label) {
          this.drawLabel(ctx, lx, ly - 14, isCleared ? `✓ ${lm.label}` : lm.label, BADGE_COLORS[lm.badgeType] || "#0f172a");
        }
      });

      // 全体マップ時は発見済み名所を★マーカー表示
      if (this.showFullMap && this.currentMapId === "field" && Array.isArray(m.wonders)) {
        m.wonders.forEach(wd => {
          const found = this.cb.isWonderFound ? this.cb.isWonderFound(wd.id) : false;
          const explored = this.cb.isFogExplored ? this.cb.isFogExplored(Math.floor(wd.x / 10), Math.floor(wd.y / 10)) : true;
          if (!found && !explored) return;
          const wx = ox + wd.x * scale;
          const wy = oy + wd.y * scale;
          ctx.fillStyle = found ? "#4ade80" : "#fde047";
          ctx.beginPath();
          ctx.arc(wx, wy, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 全体マップ時は9つの大陸・島名と解禁／🔒封印状態を表示
      if (this.showFullMap && this.currentMapId === "field" && Array.isArray(m.continents)) {
        ctx.save();
        ctx.font = "900 12px 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        m.continents.forEach(c => {
          const lx = typeof c.lx === "number" ? c.lx : (typeof c.x === "number" ? c.x : (c.x0 + c.x1) / 2);
          const ly = typeof c.ly === "number" ? c.ly : (typeof c.y === "number" ? c.y : (c.y0 + c.y1) / 2);
          const cx = ox + lx * scale;
          const cy = oy + ly * scale;
          const unlocked = this.cb.isContinentUnlocked ? this.cb.isContinentUnlocked(c.name) : true;
          const label = unlocked ? `★ ${c.name}` : `🔒 ${c.name}`;
          const tw = ctx.measureText(label).width;
          ctx.fillStyle = unlocked ? "rgba(12, 32, 64, 0.84)" : "rgba(15, 23, 42, 0.86)";
          ctx.strokeStyle = unlocked ? (c.airshipOnly ? "#fde047" : "#38bdf8") : "#64748b";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(cx - tw / 2 - 7, cy - 10, tw + 14, 20, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = !unlocked ? "#cbd5e1" : (c.airshipOnly ? "#fde047" : "#e0f2fe");
          ctx.fillText(label, cx, cy + 0.5);
        });
        ctx.restore();
      }

      // フィールド・シンボルモンスター点（通常は赤、レアは金色）
      if (this.currentMapId === "field" && !this.showFullMap && this.fieldMonsters.length > 0) {
        this.fieldMonsters.forEach(fm => {
          ctx.fillStyle = fm.isRare ? "#facc15" : "#f87171";
          const fx = ox + fm.px * scale;
          const fy = oy + fm.py * scale;
          const sz = fm.isRare ? 4.5 : 3;
          ctx.fillRect(fx - sz / 2, fy - sz / 2, sz, sz);
        });
      }

      // 停泊中のマイ帆船マーカー（エメラルド＋白枠）
      if (this.currentMapId === "field" && !this.ship && this.hasShipUnlocked() && this.shipPos) {
        const sx = ox + this.shipPos.x * scale;
        const sy = oy + this.shipPos.y * scale;
        const sDot = this.showFullMap ? 8 : 5;
        ctx.fillStyle = "#0ea5e9";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.fillRect(sx - sDot / 2, sy - sDot / 2, sDot, sDot);
        ctx.strokeRect(sx - sDot / 2, sy - sDot / 2, sDot, sDot);
        if (this.showFullMap) {
          this.drawLabel(ctx, sx, sy + 14, "⛵ 船", "#0369a1");
        }
      }

      // 停泊中の飛空艇マーカー（水色＋金枠）
      if (this.currentMapId === "field" && !this.airship && this.hasAirshipUnlocked() && this.airshipPos) {
        const ax = ox + this.airshipPos.x * scale;
        const ay = oy + this.airshipPos.y * scale;
        const aDot = this.showFullMap ? 8 : 5;
        ctx.fillStyle = "#38bdf8";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1.5;
        ctx.fillRect(ax - aDot / 2, ay - aDot / 2, aDot, aDot);
        ctx.strokeRect(ax - aDot / 2, ay - aDot / 2, aDot, aDot);
        if (this.showFullMap) {
          this.drawLabel(ctx, ax, ay - 14, "🚀 飛空艇", "#0e7490");
        }
      }

      // プレイヤー現在地（白＋赤枠で点滅）
      if (Math.floor(this.time * 4) % 2 === 0) {
        const px = ox + this.player.px * scale;
        const py = oy + this.player.py * scale;
        const pDot = this.showFullMap ? 8 : 5;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 1.5;
        ctx.fillRect(px - pDot / 2, py - pDot / 2, pDot, pDot);
        ctx.strokeRect(px - pDot / 2, py - pDot / 2, pDot, pDot);
      }

      // 現在座標ラベル（ミニマップ直下）
      const coordTxt = this.isDungeonMap(m)
        ? `⚔ ${m.floorLabel || "迷宮"} (${this.player.tx}, ${this.player.ty})`
        : (this.airship && this.currentMapId === "field"
          ? `🚀 飛空艇 (${this.player.tx}, ${this.player.ty})`
          : (this.ship && this.currentMapId === "field"
            ? `⛵ 航海中 (${this.player.tx}, ${this.player.ty})`
            : `座標 (${this.player.tx}, ${this.player.ty})`));
      this.drawLabel(ctx, ox + mw / 2, oy + mh + 16, coordTxt, "rgba(15, 23, 42, 0.88)");

      if (this.showFullMap) {
        const mapCaption = this.isDungeonMap(m)
          ? `⚔ ${m.name} 踏破マップ — タップで閉じる`
          : `🗺 せづラボ大世界 全体マップ（${m.width}×${m.height}${this.currentMapId === "field" ? `・探索率 ${fogPct}%` : ""}）— タップで閉じる`;
        this.drawLabel(ctx, canvasW / 2, oy - 18, mapCaption, "#0f172a");
      }
      ctx.restore();
    }

    loop(now) {
      if (!this.active) {
        this.rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.update(dt);
      if (!this.active) {
        this.rafId = null;
        return;
      }
      this.render();
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  }

  window.FF6MapEngine = FF6MapEngine;
})();
