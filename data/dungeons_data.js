/* せづラボクエスト２ ～響け！ちえのメロディ～
 * ドラクエ風 迷路ダンジョンデータ生成モジュール（全20ダンジョン・全30階層）
 * - 本編8章＋隠し2ダンジョン：各2階層（1F/B1F → 最深部2F/B2F、音叉スイッチ＆封印の扉・回復の泉・ボス部屋つき）
 * - サブクエ専用10ダンジョン：各1階層（分岐迷路・行き止まり宝箱・徘徊魔物・回復の泉・ボス部屋つき）
 * - すべての迷路は固定シードで決定論的に生成し、常に100%踏破可能・全宝箱到達可能
 */
(() => {
  // 決定論的乱数生成器（Mulberry32）
  function createRng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // BFS距離マップ算出（指定タイルを通行可能とみなす）
  function computeDistances(grid, sx, sy, blockedSet) {
    const H = grid.length;
    const W = grid[0].length;
    const dist = Array.from({ length: H }, () => Array(W).fill(-1));
    const parent = Array.from({ length: H }, () => Array(W).fill(null));
    if (sx < 0 || sy < 0 || sx >= W || sy >= H || blockedSet.has(grid[sy][sx])) {
      return { dist, parent };
    }
    const q = [[sx, sy]];
    dist[sy][sx] = 0;
    let head = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (head < q.length) {
      const [cx, cy] = q[head++];
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        if (dist[ny][nx] !== -1 || blockedSet.has(grid[ny][nx])) continue;
        dist[ny][nx] = dist[cy][cx] + 1;
        parent[ny][nx] = [cx, cy];
        q.push([nx, ny]);
      }
    }
    return { dist, parent };
  }

  // ドラクエ風迷路フロアを1階層生成
  // Tile凡例: 0=床 1=壁 2=儀式の道/絨毯 3=水路/溶岩/奈落 4=橋 5=柱 6=古代魔法陣 7=封印の扉
  function buildDungeonFloor(cfg) {
    const W = cfg.width || 25;
    const H = cfg.height || 19;
    const rng = createRng(cfg.seed);

    // 全面を壁(1)で初期化
    const grid = Array.from({ length: H }, () => Array(W).fill(1));

    // 1. 入口部屋（左下〜中央下）と目標部屋（右上〜中央上）の座標を決定
    const startX = 3;
    const startY = H - 3;
    const goalX = cfg.goalSide === "left" ? 3 : W - 4;
    const goalY = 3;

    // 2. 奇数座標格子で再帰バックトラッキング迷路を掘削
    const visited = Array.from({ length: H }, () => Array(W).fill(false));
    function carveMaze(x, y) {
      visited[y][x] = true;
      grid[y][x] = 0;
      const dirs = shuffle([[2, 0], [-2, 0], [0, 2], [0, -2]], rng);
      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 1 && nx <= W - 2 && ny >= 1 && ny <= H - 2 && !visited[ny][nx]) {
          grid[y + dy / 2][x + dx / 2] = 0;
          carveMaze(nx, ny);
        }
      }
    }
    carveMaze(startX, startY);

    // 3. 入口の小部屋（3×3）とゴール／ボス広間（5×3）を彫り抜く
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const rx = startX + dx;
        const ry = startY + dy;
        if (rx >= 1 && rx <= W - 2 && ry >= 1 && ry <= H - 2) {
          grid[ry][rx] = 0;
        }
      }
    }

    const goalHalfW = cfg.hasBoss ? 2 : 1;
    const goalHalfH = cfg.hasBoss ? 1 : 1;
    const gxMin = Math.max(1, goalX - goalHalfW);
    const gxMax = Math.min(W - 2, goalX + goalHalfW);
    const gyMin = Math.max(1, goalY - goalHalfH);
    const gyMax = Math.min(H - 2, goalY + goalHalfH);

    // ボス部屋がある場合、扉を1か所に絞るため外周を一旦壁で整形し、南側1マスのみ通路へ接続
    const gatePos = cfg.hasSwitch ? { x: goalX, y: Math.min(H - 2, gyMax + 1) } : null;
    if (cfg.hasSwitch && gatePos) {
      for (let y = Math.max(1, gyMin - 1); y <= Math.min(H - 2, gyMax + 1); y++) {
        for (let x = Math.max(1, gxMin - 1); x <= Math.min(W - 2, gxMax + 1); x++) {
          grid[y][x] = 1;
        }
      }
    }
    for (let y = gyMin; y <= gyMax; y++) {
      for (let x = gxMin; x <= gxMax; x++) {
        grid[y][x] = cfg.hasBoss ? 2 : 0;
      }
    }
    if (cfg.hasBoss) {
      grid[goalY][goalX] = 6; // ボス祭壇の魔法陣
    }
    if (gatePos) {
      grid[gatePos.y][gatePos.x] = 7; // 封印の扉（スイッチで開く）
      if (gatePos.y + 1 <= H - 2) grid[gatePos.y + 1][gatePos.x] = 0;
      // 扉の手前が入口から孤立していないか確認し、孤立していれば最も近い到達可能マスへ接続通路を掘る
      const preBlocked = new Set([1, 3, 5, 7]);
      const preBfs = computeDistances(grid, startX, startY, preBlocked);
      const ax = gatePos.x;
      const ay = Math.min(H - 2, gatePos.y + 1);
      if (preBfs.dist[ay][ax] === -1) {
        let best = null;
        for (let y = 1; y <= H - 2; y++) {
          for (let x = 1; x <= W - 2; x++) {
            if (preBfs.dist[y][x] === -1) continue;
            if (x >= gxMin - 1 && x <= gxMax + 1 && y >= gyMin - 1 && y <= gyMax + 1) continue;
            const md = Math.abs(x - ax) + Math.abs(y - ay);
            if (!best || md < best.md) best = { x, y, md };
          }
        }
        if (best) {
          let cx = ax;
          let cy = ay;
          // ボス部屋の外壁より南側（cy = ay）を保ったまま横移動し、その後縦移動で確実に接続する
          while (cx !== best.x) {
            if (!(cx >= gxMin - 1 && cx <= gxMax + 1 && cy >= gyMin - 1 && cy <= gyMax + 1)) {
              grid[cy][cx] = 0;
            }
            cx += best.x > cx ? 1 : -1;
          }
          while (cy !== best.y) {
            if (!(cx >= gxMin - 1 && cx <= gxMax + 1 && cy >= gyMin - 1 && cy <= gyMax + 1)) {
              grid[cy][cx] = 0;
            }
            cy += best.y > cy ? 1 : -1;
          }
          grid[ay][ax] = 0;
        }
      }
    }

    // 4. ドラクエらしい周回ルート・小部屋（分岐の楽しさUP）を数か所だけ開ける
    const extraOpenTarget = cfg.extraLoops ?? 7;
    let opened = 0;
    for (let attempt = 0; attempt < 220 && opened < extraOpenTarget; attempt++) {
      const rx = 2 + Math.floor(rng() * (W - 4));
      const ry = 2 + Math.floor(rng() * (H - 4));
      if (grid[ry][rx] !== 1) continue;
      // 封印部屋の壁は絶対に壊さない！
      if (gatePos && rx >= gxMin - 1 && rx <= gxMax + 1 && ry >= gyMin - 1 && ry <= gyMax + 1) continue;
      const horiz = (grid[ry][rx - 1] === 0 && grid[ry][rx + 1] === 0 && grid[ry - 1][rx] === 1 && grid[ry + 1][rx] === 1);
      const vert = (grid[ry - 1][rx] === 0 && grid[ry + 1][rx] === 0 && grid[ry][rx - 1] === 1 && grid[ry][rx + 1] === 1);
      if (horiz || vert) {
        grid[ry][rx] = 0;
        opened++;
      }
    }

    // 5. 壁の一部を水路・溶岩・奈落(3)や柱(5)で彩り、視認性とダンジョン情緒をアップ
    const isNearGoalWall = (x, y) => gatePos && x >= gxMin - 1 && x <= gxMax + 1 && y >= gyMin - 1 && y <= gyMax + 1;
    if (cfg.useHazardDecor) {
      for (let y = 2; y <= H - 3; y++) {
        for (let x = 2; x <= W - 3; x++) {
          if (grid[y][x] !== 1 || isNearGoalWall(x, y)) continue;
          // 上下左右が壁で囲まれた厚壁の内側を水路/溶岩プールに装飾
          let wallNeighbors = 0;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            if (grid[y + dy][x + dx] === 1 || grid[y + dy][x + dx] === 3) wallNeighbors++;
          }
          if (wallNeighbors >= 3 && rng() < 0.28) {
            grid[y][x] = 3;
          }
        }
      }
    }

    // 6. 入口からのBFS（封印の扉(7)が閉じている状態）で各マスの距離を計算
    const lockedBlocked = new Set([1, 3, 5, 7]);
    const bfsLocked = computeDistances(grid, startX, startY, lockedBlocked);

    // 行き止まり＆遠方候補を抽出（宝箱・スイッチ配置用）
    const deadEnds = [];
    const farCells = [];
    for (let y = 1; y <= H - 2; y++) {
      for (let x = 1; x <= W - 2; x++) {
        const d = bfsLocked.dist[y][x];
        if (d < 5) continue;
        if (Math.abs(x - startX) <= 2 && Math.abs(y - startY) <= 2) continue;
        if (x >= gxMin && x <= gxMax && y >= gyMin && y <= gyMax) continue;
        if (gatePos && Math.abs(x - gatePos.x) <= 1 && Math.abs(y - gatePos.y) <= 1) continue;
        let openNbrs = 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (!lockedBlocked.has(grid[y + dy][x + dx])) openNbrs++;
        }
        if (openNbrs === 1) deadEnds.push({ x, y, d });
        farCells.push({ x, y, d });
      }
    }
    deadEnds.sort((a, b) => b.d - a.d);
    farCells.sort((a, b) => b.d - a.d);

    const usedCoords = new Set([`${startX},${startY}`, `${goalX},${goalY}`]);
    if (gatePos) {
      usedCoords.add(`${gatePos.x},${gatePos.y}`);
      usedCoords.add(`${gatePos.x},${gatePos.y + 1}`);
    }

    // 7. 音叉スイッチ（hasSwitch時）：封印の扉を開けるスイッチを離れた行き止まり／最奥に配置
    const switches = [];
    const gates = [];
    if (cfg.hasSwitch && gatePos) {
      const swId = `${cfg.id}_sw1`;
      // 扉からできるだけ離れ、かつ確実に到達できる地点を選択
      const swPool = deadEnds.length > 0 ? deadEnds : farCells;
      let chosen = swPool.find(p => Math.hypot(p.x - gatePos.x, p.y - gatePos.y) >= 7 && !usedCoords.has(`${p.x},${p.y}`))
        || swPool[0]
        || { x: Math.min(W - 2, startX + 2), y: startY };
      grid[chosen.y][chosen.x] = 6; // 魔法陣床
      usedCoords.add(`${chosen.x},${chosen.y}`);
      switches.push({
        id: swId,
        x: chosen.x,
        y: chosen.y,
        label: cfg.switchLabel || "🔘 音叉スイッチ",
        message: cfg.switchMsg || "キーン……！ 美しい音色が迷宮に響きわたり、遠くの『封印の扉』が開いた！"
      });
      gates.push({
        id: `${cfg.id}_gate1`,
        x: gatePos.x,
        y: gatePos.y,
        switchId: swId,
        label: "🚪 封印の扉",
        lockedMsg: "かたく閉ざされた『封印の扉』だ！ このフロアのどこかにある『🔘 音叉スイッチ』を探して鳴らそう！"
      });
    }

    // 8. 宝箱（行き止まりのご褒美！ ドラクエ探索の醍醐味）
    const chests = [];
    const chestSpecs = cfg.chests || [];
    const chestPool = [...deadEnds, ...farCells];
    for (let i = 0; i < chestSpecs.length; i++) {
      const spec = chestSpecs[i];
      const spot = chestPool.find(p => {
        if (usedCoords.has(`${p.x},${p.y}`)) return false;
        // 他の宝箱と近すぎないよう分散
        return !chests.some(c => Math.hypot(c.x - p.x, c.y - p.y) < 4);
      }) || chestPool.find(p => !usedCoords.has(`${p.x},${p.y}`));
      if (!spot) break;
      usedCoords.add(`${spot.x},${spot.y}`);
      chests.push({
        id: `${cfg.id}_ch${i + 1}`,
        x: spot.x,
        y: spot.y,
        ...spec
      });
    }

    // 9. 回復の泉（ボス部屋のすぐ手前、または階段手前に配置して子どもでも安心！）
    const healSprings = [];
    if (cfg.hasHealSpring) {
      let hx = gatePos ? gatePos.x : goalX;
      let hy = gatePos ? Math.min(H - 2, gatePos.y + 1) : Math.min(H - 2, gyMax + 1);
      // 扉のすぐ左か右の空きマスを優先
      const candidates = [
        [hx - 1, hy], [hx + 1, hy], [hx, hy + 1], [hx, hy],
        [goalX - 1, gyMax], [goalX + 1, gyMax]
      ];
      const unlockedBlocked = new Set([1, 3, 5]);
      const pickHeal = candidates.find(([cx, cy]) =>
        cx >= 1 && cy >= 1 && cx <= W - 2 && cy <= H - 2 &&
        !unlockedBlocked.has(grid[cy][cx]) &&
        !(cx === goalX && cy === goalY) &&
        !(gatePos && cx === gatePos.x && cy === gatePos.y) &&
        !usedCoords.has(`${cx},${cy}`)
      );
      if (pickHeal) {
        usedCoords.add(`${pickHeal[0]},${pickHeal[1]}`);
        healSprings.push({
          id: `${cfg.id}_heal`,
          x: pickHeal[0],
          y: pickHeal[1],
          label: "💧 回復の泉"
        });
      }
    }

    // 10. 徘徊モンスター（シンボルエンカウント）を迷路内の通路に分散配置
    const monsters = [];
    const monsterDefs = cfg.monsters || [];
    const monsterCount = cfg.monsterCount ?? 4;
    const unlockedBlocked = new Set([1, 3, 5]);
    const monCandidates = shuffle(farCells.filter(p =>
      p.d >= 6 &&
      !usedCoords.has(`${p.x},${p.y}`) &&
      !(p.x >= gxMin - 1 && p.x <= gxMax + 1 && p.y >= gyMin - 1 && p.y <= gyMax + 1)
    ), rng);
    for (let i = 0; i < monsterCount && monsterDefs.length > 0; i++) {
      const spot = monCandidates.find(p =>
        !usedCoords.has(`${p.x},${p.y}`) &&
        !monsters.some(m => Math.hypot(m.x - p.x, m.y - p.y) < 4)
      );
      if (!spot) break;
      usedCoords.add(`${spot.x},${spot.y}`);
      const def = monsterDefs[i % monsterDefs.length];
      monsters.push({
        key: `${cfg.id}_m${i + 1}`,
        x: spot.x,
        y: spot.y,
        ...def
      });
    }

    // 11. たいまつ・クリスタル灯篭（通路沿いの壁に装飾配置）
    const torches = [];
    for (let y = 1; y <= H - 3; y++) {
      for (let x = 2; x <= W - 3; x++) {
        if (grid[y][x] === 1 && !unlockedBlocked.has(grid[y + 1][x])) {
          if ((x * 7 + y * 13) % 9 === 0 && !torches.some(t => Math.hypot(t.x - x, t.y - y) < 4)) {
            torches.push({ x, y });
          }
        }
      }
    }
    // ボス部屋の上壁にも対称に松明を灯す
    if (cfg.hasBoss && gyMin - 1 >= 0) {
      if (grid[gyMin - 1][gxMin] === 1) torches.push({ x: gxMin, y: gyMin - 1 });
      if (grid[gyMin - 1][gxMax] === 1) torches.push({ x: gxMax, y: gyMin - 1 });
    }

    // 12. ランドマーク（入口・階段）とボス待機シンボル
    const landmarks = [];
    if (cfg.entryAction === "exit_dungeon") {
      landmarks.push({
        id: `${cfg.id}_exit`,
        x: startX,
        y: startY,
        label: "▲ そとへ出る",
        badgeType: "town",
        action: "exit_dungeon",
        exitTo: cfg.exitTo
      });
    } else if (cfg.upTarget) {
      landmarks.push({
        id: `${cfg.id}_up`,
        x: startX,
        y: startY,
        label: cfg.upLabel || "▲ まえの階へ",
        badgeType: "town",
        action: "dungeon_stairs",
        targetMap: cfg.upTarget.mapId,
        targetX: cfg.upTarget.x,
        targetY: cfg.upTarget.y,
        targetDir: 0
      });
    }

    if (cfg.downTarget) {
      grid[goalY][goalX] = 2;
      landmarks.push({
        id: `${cfg.id}_down`,
        x: goalX,
        y: goalY,
        label: cfg.downLabel || "▼ つぎの階へ",
        badgeType: "stage",
        action: "dungeon_stairs",
        targetMap: cfg.downTarget.mapId,
        targetX: cfg.downTarget.x,
        targetY: cfg.downTarget.y,
        targetDir: 3
      });
    }

    const boss = cfg.hasBoss ? {
      stageId: cfg.stageId,
      x: goalX,
      y: goalY,
      name: cfg.bossName,
      sheet: cfg.bossSheet,
      idx: cfg.bossIdx,
      prompt: cfg.bossPrompt || `${cfg.bossName} が 待ちかまえている！ いよいよ決戦だ！`
    } : null;

    // 入口の床を少し整えてプレイヤーの初期位置を階段の1マス横/上に設定
    const spawnX = startX + 1 <= W - 2 && !lockedBlocked.has(grid[startY][startX + 1]) ? startX + 1 : startX;
    const spawnY = startY;

    return {
      id: cfg.id,
      type: "dq_dungeon",
      dungeonTheme: cfg.theme,
      stageId: cfg.stageId,
      floorLabel: cfg.floorLabel,
      name: cfg.name,
      bgm: cfg.bgm || "dungeon",
      width: W,
      height: H,
      blockedTiles: [1, 3, 5, 7],
      spawn: { x: spawnX, y: spawnY, dir: 3 },
      exitTo: cfg.exitTo,
      grid: grid.map(r => r.join("")),
      landmarks,
      chests,
      switches,
      gates,
      healSprings,
      monsters,
      torches,
      boss,
      npcs: []
    };
  }

  // 全20ダンジョン定義（フィールド入口座標と完全連動）
  const DUNGEON_SPECS = [
    // ===== 本編8章（各2階層：1F → 最深部2F/B2F） =====
    {
      stageId: "meadow", name: "第1章 風車の草原・迷いの風道", theme: "meadow_ruin",
      floors: 2, useSwitchOnF2: false, exitTo: { mapId: "field", x: 156, y: 139, dir: 0 },
      bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "math",
      boss: { name: "ハニービーナイト", sheet: "assets/monsters/monsters_nature_hd.png", idx: 3, prompt: "風車の最深部で『ハニービーナイト』が 羽音をうならせている！ こっちゃんと一緒に戦おう！" },
      mobs: [
        { name: "かぜうさぎ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 90, atk: 12, shield: 2, weak: ["math"] },
        { name: "クリスタルスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 85, atk: 11, shield: 2, weak: ["math"] },
        { name: "リーフスピリット", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 95, atk: 12, shield: 2, weak: ["math", "jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 80, message: "宝箱から『🪙 80G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 2, message: "宝箱から『🧪 やくそう ×2』を見つけた！" },
        { rewardType: "bond", amount: 20, message: "宝箱から『風の音叉』を見つけた！（きずな+20%）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 110, message: "宝箱から『🪙 110G』を見つけた！" },
        { rewardType: "exp", amount: 45, message: "宝箱から『算数の古ノート』を見つけた！（経験値+45）" }
      ]
    },
    {
      stageId: "forest", name: "第2章 クリスタルの森・迷いの樹海", theme: "crystal_forest",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 316, y: 169, dir: 0 },
      bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp",
      boss: { name: "森の守護樹", sheet: "assets/monsters/bosses_hd.png", idx: 0, prompt: "大樹海の奥で『森の守護樹』が ことばを乱されて苦しんでいる！ 3人で癒やしに行こう！" },
      mobs: [
        { name: "キノコマジシャン", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 115, atk: 15, shield: 2, weak: ["jp"] },
        { name: "メロディバット", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, hp: 110, atk: 14, shield: 2, weak: ["jp"] },
        { name: "リーフスピリット", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 120, atk: 15, shield: 2, weak: ["jp", "math"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 120, message: "宝箱から『🪙 120G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 1, message: "宝箱から『💧 エーテル ×1』を見つけた！" },
        { rewardType: "exp", amount: 55, message: "宝箱から『ことばの葉しおり』を見つけた！（経験値+55）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 150, message: "宝箱から『🪙 150G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 2, message: "宝箱から『🧪 やくそう ×2』を見つけた！" }
      ]
    },
    {
      stageId: "sea", name: "第3章 星明かりの海辺・潮騒の海洞", theme: "sea_cavern",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 42, y: 247, dir: 0 },
      bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "math",
      boss: { name: "海のリヴァイアサン", sheet: "assets/monsters/bosses_hd.png", idx: 1, prompt: "潮騒の海洞最深部で『海のリヴァイアサン』が 大波を起こしている！ ことかっぱと4人で挑もう！" },
      mobs: [
        { name: "サンゴタートル", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, hp: 135, atk: 17, shield: 3, weak: ["math"] },
        { name: "スターライトクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 130, atk: 16, shield: 2, weak: ["math", "jp"] },
        { name: "マグマクラブ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 140, atk: 18, shield: 3, weak: ["math"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 150, message: "宝箱から『🪙 150G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 2, message: "宝箱から『🧪 やくそう ×2』を見つけた！" },
        { rewardType: "bond", amount: 25, message: "宝箱から『星砂の小びん』を見つけた！（きずな+25%）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 180, message: "宝箱から『🪙 180G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" }
      ]
    },
    {
      stageId: "dock", name: "第4章 古代飛空艇ドック・歯車迷宮", theme: "ancient_dock",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 108, y: 87, dir: 0 },
      bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "mix",
      boss: { name: "ドック守護ゴーレム", sheet: "assets/monsters/bosses_hd.png", idx: 2, prompt: "古代格納庫の最深部で『ドック守護ゴーレム』が エンジンコアを守っている！ 5人全員の力で突破しよう！" },
      mobs: [
        { name: "ギアスライム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, hp: 150, atk: 19, shield: 3, weak: ["math"] },
        { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 145, atk: 18, shield: 3, weak: ["jp"] },
        { name: "ハニービーナイト", sheet: "assets/monsters/monsters_nature_hd.png", idx: 3, hp: 155, atk: 19, shield: 3, weak: ["math", "jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 180, message: "宝箱から『🪙 180G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" },
        { rewardType: "exp", amount: 70, message: "宝箱から『古代の歯車設計図』を見つけた！（経験値+70）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 220, message: "宝箱から『🪙 220G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 1, message: "宝箱から『🍬 きずなキャンディ ×1』を見つけた！" }
      ]
    },
    {
      stageId: "sky", name: "第5章 天空の聖域・鐘楼の回廊", theme: "sky_sanctuary",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 86, y: 55, dir: 0 },
      bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "jp",
      boss: { name: "天空機械グリフォン", sheet: "assets/monsters/bosses_hd.png", idx: 2, prompt: "雲の上の鐘楼で『天空機械グリフォン』が 翼を広げている！ 鐘の音を取り戻そう！" },
      mobs: [
        { name: "クラウドウィスプ", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 165, atk: 20, shield: 3, weak: ["jp"] },
        { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 160, atk: 20, shield: 3, weak: ["jp"] },
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 175, atk: 21, shield: 3, weak: ["math", "jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 200, message: "宝箱から『🪙 200G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 3, message: "宝箱から『🧪 やくそう ×3』を見つけた！" },
        { rewardType: "bond", amount: 30, message: "宝箱から『天空の羽根ペン』を見つけた！（きずな+30%）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 240, message: "宝箱から『🪙 240G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" }
      ]
    },
    {
      stageId: "ice_coral", name: "第6章 氷結と珊瑚の洞・氷晶迷宮", theme: "ice_coral",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 292, y: 67, dir: 0 },
      bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "mix",
      boss: { name: "珊瑚の巨獣", sheet: "assets/monsters/bosses_hd.png", idx: 1, prompt: "氷柱と虹色珊瑚の最奥で『珊瑚の巨獣』が 待ちかまえている！ 第5の音色を目覚めさせよう！" },
      mobs: [
        { name: "ユキダルマナイト", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 180, atk: 22, shield: 3, weak: ["math"] },
        { name: "スターライトクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 175, atk: 21, shield: 3, weak: ["math", "jp"] },
        { name: "サンゴタートル", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, hp: 185, atk: 22, shield: 3, weak: ["math"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 230, message: "宝箱から『🪙 230G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 1, message: "宝箱から『🍬 きずなキャンディ ×1』を見つけた！" },
        { rewardType: "exp", amount: 85, message: "宝箱から『白銀のクリスタル片』を見つけた！（経験値+85）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 260, message: "宝箱から『🪙 260G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" }
      ]
    },
    {
      stageId: "memory_vault", name: "第7章 記憶の地下書庫・古文書迷宮", theme: "memory_vault",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 42, y: 163, dir: 0 },
      bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp",
      boss: { name: "記憶の守護竜", sheet: "assets/monsters/bosses_hd.png", idx: 0, prompt: "大書庫の最深部で『記憶の守護竜』が 試練を課してくる！ わすれんぼう大王の楽譜を託されよう！" },
      mobs: [
        { name: "ブックミミック", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 195, atk: 23, shield: 4, weak: ["jp"] },
        { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 190, atk: 22, shield: 3, weak: ["jp"] },
        { name: "クラウドウィスプ", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 190, atk: 23, shield: 3, weak: ["jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 260, message: "宝箱から『🪙 260G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 3, message: "宝箱から『🧪 やくそう ×3』を見つけた！" },
        { rewardType: "exp", amount: 100, message: "宝箱から『大王の漢字ドリル』を見つけた！（経験値+100）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 300, message: "宝箱から『🪙 300G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 1, message: "宝箱から『🍬 きずなキャンディ ×1』を見つけた！" }
      ]
    },
    {
      stageId: "citadel", name: "最終章 クリスタル大聖堂・星光の迷宮", theme: "crystal_citadel",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 342, y: 49, dir: 0 },
      bg: "assets/backgrounds/bg_final_citadel.jpg", subjectBias: "mix",
      boss: { name: "エクリプスドラゴン", sheet: "assets/monsters/bosses_hd.png", idx: 3, prompt: "大聖堂の祭壇で『エクリプスドラゴン』が 静かにこちらを見つめている……！ いよいよ最終決戦だ！" },
      mobs: [
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 215, atk: 24, shield: 4, weak: ["math", "jp"] },
        { name: "ユキダルマナイト", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 210, atk: 24, shield: 4, weak: ["math"] },
        { name: "ブックミミック", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 210, atk: 24, shield: 4, weak: ["jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 320, message: "宝箱から『🪙 320G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 3, message: "宝箱から『💧 エーテル ×3』を見つけた！" },
        { rewardType: "bond", amount: 35, message: "宝箱から『虹色の指揮棒ケース』を見つけた！（きずな+35%）" }
      ],
      chestsF2: [
        { rewardType: "gold", amount: 400, message: "宝箱から『🪙 400G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 2, message: "宝箱から『🍬 きずなキャンディ ×2』を見つけた！" }
      ]
    },
    // ===== 隠しダンジョン2種（各2階層） =====
    {
      stageId: "hidden_fork", name: "外伝 忘れられた音叉島・共鳴迷宮", theme: "crystal_citadel",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 346, y: 255, dir: 0 },
      bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "mix",
      boss: { name: "ハーモニーリヴァイアサン", sheet: "assets/monsters/bosses_hd.png", idx: 1, prompt: "黄金の音叉が響く最深部で『ハーモニーリヴァイアサン』が 究極の試練を待っている！" },
      mobs: [
        { name: "スターライトクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 230, atk: 26, shield: 4, weak: ["math", "jp"] },
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 240, atk: 27, shield: 4, weak: ["math", "jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 380, message: "宝箱から『🪙 380G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 2, message: "宝箱から『🍬 きずなキャンディ ×2』を見つけた！" }
      ],
      chestsF2: [
        { rewardType: "exp", amount: 140, message: "宝箱から『黄金の音叉譜』を見つけた！（経験値+140）" },
        { rewardType: "item", itemId: "itm_ether", amount: 3, message: "宝箱から『💧 エーテル ×3』を見つけた！" }
      ]
    },
    {
      stageId: "hidden_dojo", name: "外伝 伝説の知恵道場・究極迷宮", theme: "memory_vault",
      floors: 2, useSwitchOnF2: true, exitTo: { mapId: "field", x: 196, y: 63, dir: 0 },
      bg: "assets/backgrounds/bg_final_citadel.jpg", subjectBias: "mix",
      boss: { name: "レジェンド・マッキー＆真ゆっこ先生", sheet: "assets/monsters/bosses_hd.png", idx: 3, prompt: "伝説の知恵道場・最奥！ 幻影の『レジェンド・マッキー』と『真ゆっこ先生』との究極連戦に挑むか！？" },
      mobs: [
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 250, atk: 28, shield: 4, weak: ["math", "jp"] },
        { name: "ブックミミック", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 245, atk: 27, shield: 4, weak: ["jp"] }
      ],
      chestsF1: [
        { rewardType: "gold", amount: 450, message: "宝箱から『🪙 450G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 2, message: "宝箱から『🍬 きずなキャンディ ×2』を見つけた！" }
      ],
      chestsF2: [
        { rewardType: "exp", amount: 180, message: "宝箱から『知恵マスターの奥義書』を見つけた！（経験値+180）" },
        { rewardType: "item", itemId: "itm_potion", amount: 4, message: "宝箱から『🧪 やくそう ×4』を見つけた！" }
      ]
    },

    // ===== サブクエ専用ダンジョン（全10種・各1階層コンパクト迷路） =====
    {
      stageId: "sq_dng_wind", name: "🕳 風車の秘密洞窟", theme: "meadow_ruin",
      floors: 1, exitTo: { mapId: "field", x: 172, y: 169, dir: 0 },
      bg: "assets/backgrounds/bg_meadow_field.jpg", subjectBias: "math",
      boss: { name: "風車の番人ゴブリン", sheet: "assets/monsters/monsters_field_hd.png", idx: 3 },
      mobs: [{ name: "ゲイルコウモリ", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, hp: 90, atk: 12, shield: 2, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 90, message: "宝箱から『🪙 90G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 1, message: "宝箱から『🧪 やくそう ×1』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_forge", name: "🌋 炎の鍛冶場跡", theme: "lava_forge",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 156, y: 202, dir: 0 },
      bg: "assets/backgrounds/bg_final_citadel.jpg", subjectBias: "math",
      boss: { name: "紅蓮の鍛冶ゴーレム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2 },
      mobs: [{ name: "マグマスライム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, hp: 140, atk: 17, shield: 3, weak: ["jp"] }],
      chestsF1: [
        { rewardType: "gold", amount: 180, message: "宝箱から『🪙 180G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_mush", name: "🍄 光るキノコ迷宮", theme: "crystal_forest",
      floors: 1, exitTo: { mapId: "field", x: 334, y: 149, dir: 0 },
      bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "jp",
      boss: { name: "迷宮のキノコ賢者", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2 },
      mobs: [{ name: "ネオンマッシュ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 110, atk: 14, shield: 2, weak: ["jp"] }],
      chestsF1: [
        { rewardType: "gold", amount: 120, message: "宝箱から『🪙 120G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 2, message: "宝箱から『🧪 やくそう ×2』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_star", name: "🌟 星詠みの古代遺跡", theme: "crystal_citadel",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 340, y: 203, dir: 0 },
      bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "mix",
      boss: { name: "星詠みの古代神竜", sheet: "assets/monsters/bosses_hd.png", idx: 0 },
      mobs: [{ name: "星屑のガーディアン", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 200, atk: 24, shield: 4, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 300, message: "宝箱から『🪙 300G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 2, message: "宝箱から『🍬 きずなキャンディ ×2』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_ship", name: "⚓ 難破船の宝物庫", theme: "sea_cavern",
      floors: 1, exitTo: { mapId: "field", x: 88, y: 251, dir: 0 },
      bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "math",
      boss: { name: "宝物庫の海賊甲冑", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1 },
      mobs: [{ name: "深海スライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 125, atk: 15, shield: 2, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 150, message: "宝箱から『🪙 150G』を見つけた！" },
        { rewardType: "bond", amount: 25, message: "宝箱から『海賊のコンパス』を見つけた！（きずな+25%）" }
      ]
    },
    {
      stageId: "sq_dng_coral", name: "🐚 サンゴの海底神殿", theme: "sea_cavern",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 254, y: 255, dir: 0 },
      bg: "assets/backgrounds/bg_starlight_sea.jpg", subjectBias: "jp",
      boss: { name: "海底神殿の真珠姫", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0 },
      mobs: [{ name: "サンゴウルフ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 135, atk: 16, shield: 3, weak: ["jp"] }],
      chestsF1: [
        { rewardType: "gold", amount: 170, message: "宝箱から『🪙 170G』を見つけた！" },
        { rewardType: "item", itemId: "itm_ether", amount: 2, message: "宝箱から『💧 エーテル ×2』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_cloud", name: "☁ 雲海の古代塔", theme: "sky_sanctuary",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 67, y: 87, dir: 0 },
      bg: "assets/backgrounds/bg_sky_sanctuary.jpg", subjectBias: "mix",
      boss: { name: "天空のタクト番人", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3 },
      mobs: [{ name: "ストームバード", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 145, atk: 17, shield: 3, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 190, message: "宝箱から『🪙 190G』を見つけた！" },
        { rewardType: "exp", amount: 75, message: "宝箱から『雲海の楽譜片』を見つけた！（経験値+75）" }
      ]
    },
    {
      stageId: "sq_dng_ice", name: "❄ 氷結晶の地下宮殿", theme: "ice_coral",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 257, y: 98, dir: 0 },
      bg: "assets/backgrounds/bg_crystal_forest.jpg", subjectBias: "math",
      boss: { name: "白銀の氷晶帝", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2 },
      mobs: [{ name: "フロストファング", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 165, atk: 20, shield: 3, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 220, message: "宝箱から『🪙 220G』を見つけた！" },
        { rewardType: "item", itemId: "itm_potion", amount: 3, message: "宝箱から『🧪 やくそう ×3』を見つけた！" }
      ]
    },
    {
      stageId: "sq_dng_archive", name: "📚 忘れられた書庫跡", theme: "memory_vault",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 52, y: 163, dir: 0 },
      bg: "assets/backgrounds/bg_final_citadel.jpg", subjectBias: "jp",
      boss: { name: "大書庫の星賢者", sheet: "assets/monsters/bosses_hd.png", idx: 2 },
      mobs: [{ name: "古文書の精霊", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 175, atk: 21, shield: 3, weak: ["jp"] }],
      chestsF1: [
        { rewardType: "gold", amount: 250, message: "宝箱から『🪙 250G』を見つけた！" },
        { rewardType: "exp", amount: 95, message: "宝箱から『星賢者の辞書』を見つけた！（経験値+95）" }
      ]
    },
    {
      stageId: "sq_dng_dragon", name: "⛰ 竜の牙の試練洞", theme: "lava_forge",
      floors: 1, useSwitchOnF1: true, exitTo: { mapId: "field", x: 354, y: 77, dir: 0 },
      bg: "assets/backgrounds/bg_final_citadel.jpg", subjectBias: "mix",
      boss: { name: "試練の古竜ヴァルハラ", sheet: "assets/monsters/bosses_hd.png", idx: 1 },
      mobs: [{ name: "ドラゴニックナイト", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 200, atk: 24, shield: 4, weak: ["math"] }],
      chestsF1: [
        { rewardType: "gold", amount: 290, message: "宝箱から『🪙 290G』を見つけた！" },
        { rewardType: "item", itemId: "itm_candy", amount: 2, message: "宝箱から『🍬 きずなキャンディ ×2』を見つけた！" }
      ]
    }
  ];

  const dungeonEntryByStage = {};
  const dungeonMaps = {};

  DUNGEON_SPECS.forEach((spec, idx) => {
    const baseSeed = 20261227 + idx * 7919;
    const mobs = (spec.mobs || []).map(m => ({ ...m, bg: spec.bg, subjectBias: spec.subjectBias }));
    const f1Id = `dng_${spec.stageId}_f1`;
    dungeonEntryByStage[spec.stageId] = f1Id;

    if (spec.floors === 2) {
      const f2Id = `dng_${spec.stageId}_f2`;
      const f1 = buildDungeonFloor({
        id: f1Id,
        stageId: spec.stageId,
        theme: spec.theme,
        floorLabel: "1F",
        name: `${spec.name}（1F）`,
        bgm: "battle",
        width: 25,
        height: 19,
        seed: baseSeed,
        goalSide: "right",
        entryAction: "exit_dungeon",
        exitTo: spec.exitTo,
        downTarget: { mapId: f2Id, x: 4, y: 16 },
        downLabel: "▼ 最深部（B2F）へ",
        hasSwitch: false,
        hasHealSpring: false,
        hasBoss: false,
        useHazardDecor: true,
        extraLoops: 8,
        chests: spec.chestsF1 || [],
        monsters: mobs,
        monsterCount: 4
      });
      const f2 = buildDungeonFloor({
        id: f2Id,
        stageId: spec.stageId,
        theme: spec.theme,
        floorLabel: "最深部",
        name: `${spec.name}（最深部）`,
        bgm: "battle",
        width: 25,
        height: 19,
        seed: baseSeed + 3571,
        goalSide: "right",
        upTarget: { mapId: f1Id, x: 21, y: 4 },
        upLabel: "▲ 1Fへもどる",
        exitTo: spec.exitTo,
        hasSwitch: !!spec.useSwitchOnF2,
        hasHealSpring: true,
        hasBoss: true,
        bossName: spec.boss.name,
        bossSheet: spec.boss.sheet,
        bossIdx: spec.boss.idx,
        bossPrompt: spec.boss.prompt,
        useHazardDecor: true,
        extraLoops: 6,
        chests: spec.chestsF2 || [],
        monsters: mobs,
        monsterCount: 4
      });
      // 階段の戻り先座標を実際の階段のすぐ横の安全な床へ同期
      const f1Down = f1.landmarks.find(l => l.action === "dungeon_stairs");
      const f2Up = f2.landmarks.find(l => l.action === "dungeon_stairs");
      if (f1Down && f2Up) {
        f1Down.targetX = f2.spawn.x;
        f1Down.targetY = f2.spawn.y;
        const f1Blocked = new Set([1, 3, 5, 7]);
        const safeRet = [[-1, 0], [0, 1], [1, 0], [0, -1]]
          .map(([dx, dy]) => [f1Down.x + dx, f1Down.y + dy])
          .find(([rx, ry]) => ry >= 0 && ry < f1.height && rx >= 0 && rx < f1.width && !f1Blocked.has(Number(f1.grid[ry][rx])));
        f2Up.targetX = safeRet ? safeRet[0] : f1Down.x;
        f2Up.targetY = safeRet ? safeRet[1] : f1Down.y;
      }
      dungeonMaps[f1Id] = f1;
      dungeonMaps[f2Id] = f2;
    } else {
      const f1 = buildDungeonFloor({
        id: f1Id,
        stageId: spec.stageId,
        theme: spec.theme,
        floorLabel: "B1F",
        name: `${spec.name}（迷宮）`,
        bgm: "battle",
        width: 23,
        height: 17,
        seed: baseSeed + 101,
        goalSide: "right",
        entryAction: "exit_dungeon",
        exitTo: spec.exitTo,
        hasSwitch: !!spec.useSwitchOnF1,
        hasHealSpring: true,
        hasBoss: true,
        bossName: spec.boss.name,
        bossSheet: spec.boss.sheet,
        bossIdx: spec.boss.idx,
        bossPrompt: `${spec.name} の主『${spec.boss.name}』が 待ちかまえている！ 決戦に挑もう！`,
        useHazardDecor: true,
        extraLoops: 6,
        chests: spec.chestsF1 || [],
        monsters: mobs,
        monsterCount: 3
      });
      dungeonMaps[f1Id] = f1;
    }
  });

  window.SEZULABO_DUNGEON_ENTRY = dungeonEntryByStage;
  window.SEZULABO_DUNGEON_MAPS = dungeonMaps;
  if (window.SEZULABO_MAPS_DATA && window.SEZULABO_MAPS_DATA.maps) {
    Object.assign(window.SEZULABO_MAPS_DATA.maps, dungeonMaps);
  }
})();
