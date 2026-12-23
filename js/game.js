/* せづラボクエスト２ ～響け！ちえのメロディ～ ゲームエンジン */
(() => {
  const SAVE_KEY = "sezulabo_quest2_save_v1";

  const PARTY_DEF = [
    {
      id: "yukko", name: "ゆっこ先生", role: "主人公・指揮者（全教科＆音）",
      portrait: "assets/octopath_2d/octopath_yukko.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_yukko.png",
      maxHp: 135, maxMp: 50, atk: 24, spd: 1.15,
      subject: "mix", specialName: "虹色ハーモニー", specialType: "heal_buff",
      cutin: "assets/cutins/cutin_yukko_01_melody.jpg",
      cutinHeal: "assets/cutins/cutin_yukko_02_harmony.jpg",
      cutinUlt: "assets/cutins/cutin_yukko_03_resonance.jpg",
    },
    {
      id: "kocchan", name: "こっちゃん", role: "剣士・アタッカー（算数）",
      portrait: "assets/octopath_2d/octopath_kocchan.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_kocchan.png",
      maxHp: 125, maxMp: 30, atk: 30, spd: 1.05,
      subject: "math", specialName: "コンボ斬り", specialType: "combo_atk",
      cutin: "assets/cutins/cutin_yukko_01_melody.jpg",
    },
    {
      id: "machan", name: "まーちゃん", role: "魔導士・回復（国語）",
      portrait: "assets/octopath_2d/octopath_machan.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_machan.png",
      maxHp: 110, maxMp: 60, atk: 22, spd: 0.98,
      subject: "jp", specialName: "ことばの癒し", specialType: "heal_party",
      cutin: "assets/cutins/cutin_yukko_02_harmony.jpg",
    },
    {
      id: "mackey", name: "マッキー先生", role: "賢者・ヒント（文章題）",
      portrait: "assets/octopath_2d/octopath_mackey.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_mackey.png",
      maxHp: 120, maxMp: 55, atk: 23, spd: 0.94,
      subject: "math", specialName: "ちえの光", specialType: "sage_atk",
      cutin: "assets/cutins/cutin_yukko_03_resonance.jpg",
    },
    {
      id: "kotokappa", name: "ことかっぱ", role: "盾役・守り（ことば・単位）",
      portrait: "assets/octopath_2d/octopath_kotokappa.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_kotokappa.png",
      maxHp: 155, maxMp: 35, atk: 21, spd: 0.90,
      subject: "jp", specialName: "きゅうりガード", specialType: "guard_buff",
      cutin: "assets/cutins/cutin_yukko_02_harmony.jpg",
    }
  ];

  const STAGES = {
    meadow: {
      id: "meadow", name: "風車の草原", bg: "assets/backgrounds/bg_meadow_field.jpg",
      bgm: "battle", isBoss: false, subjectBias: "math",
      enemies: [
        { name: "クリスタルスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 140, atk: 16, shield: 3, weak: ["math"] },
        { name: "リーフスピリット", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 165, atk: 18, shield: 3, weak: ["math", "jp"] },
      ]
    },
    forest: {
      id: "forest", name: "クリスタルの森", bg: "assets/backgrounds/bg_crystal_forest.jpg",
      bgm: "boss", isBoss: true, subjectBias: "jp",
      enemies: [
        { name: "メロディバット", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, hp: 160, atk: 19, shield: 3, weak: ["jp"] },
        { name: "森の守護樹", sheet: "assets/monsters/bosses_hd.png", idx: 0, hp: 270, atk: 23, shield: 4, weak: ["jp", "math"] },
      ]
    },
    sea: {
      id: "sea", name: "星明かりの海辺", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss", isBoss: true, subjectBias: "math",
      enemies: [
        { name: "マグマクラブ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 190, atk: 22, shield: 3, weak: ["math"] },
        { name: "海のリヴァイアサン", sheet: "assets/monsters/bosses_hd.png", idx: 1, hp: 310, atk: 26, shield: 4, weak: ["math"] },
      ]
    },
    sky: {
      id: "sky", name: "天空の聖域", bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss", isBoss: true, subjectBias: "jp",
      enemies: [
        { name: "フロストオウル", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 210, atk: 24, shield: 3, weak: ["jp"] },
        { name: "天空機械グリフォン", sheet: "assets/monsters/bosses_hd.png", idx: 2, hp: 330, atk: 28, shield: 5, weak: ["jp", "math"] },
      ]
    },
    citadel: {
      id: "citadel", name: "クリスタル大聖堂", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "スターライトクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 220, atk: 25, shield: 4, weak: ["math", "jp"] },
        { name: "エクリプスドラゴン", sheet: "assets/monsters/bosses_hd.png", idx: 3, hp: 460, atk: 33, shield: 6, weak: ["math", "jp"], finalBoss: true },
      ]
    }
  };

  // デフォルトセーブ
  function defaultSave() {
    return {
      grade: 1,
      level: 1,
      exp: 0,
      cleared: [],
      autoSpeak: true,
      bond: 30,
      combo: 0,
      missed: [], // {id, q, choices, ans, hint, explain, speak, subject}
      hp: PARTY_DEF.map(p => p.maxHp),
      mp: PARTY_DEF.map(p => p.maxMp),
    };
  }

  let save = loadSave();
  let questionsPool = [];
  let battle = null;
  let atbTimer = null;

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return { ...defaultSave(), ...JSON.parse(raw) };
    } catch (_) {}
    return defaultSave();
  }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  }

  const $ = (id) => document.getElementById(id);

  function showScreen(name) {
    document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
    $(`screen-${name}`).classList.add("active");
    $("btn-home").classList.toggle("hidden", name === "title");
    updateHudPills();
    if (name === "title") window.gameAudio.playBGM("title");
    if (name === "world") {
      window.gameAudio.playBGM("field");
      refreshWorldPins();
    }
    if (name === "town") {
      window.gameAudio.playBGM("town");
      renderTown();
    }
    if (name === "ending") window.gameAudio.playBGM("ending");
  }

  function updateHudPills() {
    $("hud-grade-pill").textContent = `学年：${save.grade}年`;
    $("hud-lv-pill").textContent = `Lv.${save.level}`;
    document.querySelectorAll(".grade-btn").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.grade) === save.grade);
    });
    $("chk-auto-speak").checked = !!save.autoSpeak;
  }

  async function safeLoadQuestions(g) {
    if (typeof window.loadGradeQuestions === "function") {
      try {
        const qs = await window.loadGradeQuestions(g);
        if (Array.isArray(qs) && qs.length > 0) return qs;
      } catch (_) {}
    }
    return [
      {id:"em_m1",subject:"math",type:"calc",q:"5 ＋ 4 は いくつ？",choices:["8","9","10","11"],ans:1,hint:"5から4つかぞえよう。",explain:"5＋4＝9 です。",speak:"ご たす よん は いくつ？"},
      {id:"em_j1",subject:"jp",type:"vocab",q:"「おおきい」の はんたいは？",choices:["ながい","ちいさい","たかい","あおい"],ans:1,hint:"サイズがぎゃくのことば。",explain:"「ちいさい」がはんたいです。",speak:"おおきい の はんたいは？"}
    ];
  }

  function setGrade(g) {
    save.grade = g;
    persist();
    updateHudPills();
    safeLoadQuestions(g).then(qs => { questionsPool = qs; });
  }

  function getMaxHp(idx) {
    return PARTY_DEF[idx].maxHp + (save.level - 1) * 18;
  }
  function getMaxMp(idx) {
    return PARTY_DEF[idx].maxMp + (save.level - 1) * 6;
  }
  function getAtk(idx) {
    return PARTY_DEF[idx].atk + (save.level - 1) * 4;
  }

  function refreshWorldPins() {
    const stageIds = Object.keys(STAGES);
    let done = 0;
    stageIds.forEach(sid => {
      const btn = document.querySelector(`.map-pin[data-stage="${sid}"]`);
      if (!btn) return;
      const isCleared = save.cleared.includes(sid);
      btn.classList.toggle("cleared", isCleared);
      if (isCleared) done++;
    });
    $("world-progress").textContent = `クリア：${done} / ${stageIds.length}`;
  }

  // 港町
  function renderTown() {
    $("review-count-badge").textContent = save.missed.length;
    $("btn-start-review-battle").disabled = save.missed.length === 0;

    // 仲間ギャラリー（オクトパストラベラー風2D立ち絵）
    const gal = $("party-gallery");
    gal.innerHTML = PARTY_DEF.map((p, i) => `
      <div class="char-card">
        <img src="${p.portrait}" alt="${p.name}">
        <h4>${p.name}</h4>
        <div class="char-role">${p.role}</div>
        <div class="char-stat-mini">HP ${save.hp[i]}/${getMaxHp(i)}　MP ${save.mp[i]}/${getMaxMp(i)}</div>
      </div>
    `).join("");

    // ふくしゅう図鑑
    const rList = $("review-list");
    if (save.missed.length === 0) {
      rList.innerHTML = `<div class="review-item math">まだ まちがえた 問題は ありません！ このちょうし！</div>`;
    } else {
      rList.innerHTML = save.missed.map(q => `
        <div class="review-item ${q.subject}">
          <div><b>[${q.subject === "math" ? "算数" : "国語"}]</b> ${q.q}</div>
          <div style="color:#86efac;margin-top:3px;">こたえ：${q.choices[q.ans]}　／　${q.explain}</div>
        </div>
      `).join("");
    }
  }

  // 2x2スプライトのCSS position
  function cellPos2x2(idx) {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    return `${col * 100}% ${row * 100}%`;
  }

  function showVfx(col, row) {
    const el = $("vfx-enemy");
    el.style.backgroundPosition = `${col * 33.333}% ${row * 33.333}%`;
    el.classList.remove("hidden");
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "vfxPop 0.55s ease-out forwards";
    setTimeout(() => el.classList.add("hidden"), 560);
  }

  function showFloating(text, xPct, yPct, cls = "") {
    const layer = $("floating-layer");
    const div = document.createElement("div");
    div.className = `float-num ${cls}`;
    div.textContent = text;
    div.style.left = `${xPct}%`;
    div.style.top = `${yPct}%`;
    layer.appendChild(div);
    setTimeout(() => div.remove(), 980);
  }

  function showBanner(msg, ms = 1400) {
    const el = $("battle-banner-msg");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showBanner._t);
    showBanner._t = setTimeout(() => el.classList.add("hidden"), ms);
  }

  function playCutin(src, label) {
    return new Promise(resolve => {
      const ov = $("cutin-overlay");
      const img = $("cutin-img");
      const txt = $("cutin-text");
      img.src = src;
      txt.textContent = label || "";
      ov.classList.remove("hidden");
      img.style.animation = "none";
      void img.offsetWidth;
      img.style.animation = "cutinSlide 1.25s ease forwards";
      setTimeout(() => {
        ov.classList.add("hidden");
        resolve();
      }, 1260);
    });
  }

  // バトル開始
  async function startBattle(stageId, isReview = false) {
    try {
      if (questionsPool.length === 0) {
        questionsPool = await safeLoadQuestions(save.grade);
      }

    const st = isReview
      ? {
          id: "review", name: "ふくしゅうバトル",
          bg: "assets/backgrounds/bg_meadow_field.jpg",
          bgm: "battle", isBoss: false, subjectBias: "mix",
          enemies: [{ name: "わすれんぼスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 160, atk: 14, shield: 3, weak: ["math", "jp"] }]
        }
      : STAGES[stageId];

    // 敵のHPを学年に応じて微調整（1年は少し易しめ）
    const scale = 0.9 + (save.grade - 1) * 0.08 + (save.level - 1) * 0.1;

    battle = {
      stage: st,
      isReview,
      enemyIdx: 0,
      enemy: null,
      paused: false,
      activeActor: null,
      enemyAtb: 0,
      guardUp: false,
      heroes: PARTY_DEF.map((p, i) => ({
        idx: i,
        atb: 25 + i * 10,
        frame: 0, // 0待機 1攻撃 2魔法 3勝利
      })),
      pendingQuiz: null,
      scale,
      finished: false,
    };

    loadEnemy(0);
    $("battle-bg").style.backgroundImage = `url('${st.bg}')`;
    $("battle-stage-name").textContent = st.name;

    buildPartyDOM();
    renderBattleUI();
    showScreen("battle");
    window.gameAudio.playBGM(st.bgm);
    showBanner(`${battle.enemy.name} が あらわれた！`, 1600);

    if (atbTimer) clearInterval(atbTimer);
    atbTimer = setInterval(tickATB, 80);
    } catch (err) {
      console.error("startBattle error:", err);
      alert("ステージ開始時にエラーが起きました: " + err.message);
    }
  }

  function loadEnemy(i) {
    const def = battle.stage.enemies[i];
    const maxHp = Math.round(def.hp * battle.scale);
    battle.enemy = {
      ...def,
      maxHp,
      hp: maxHp,
      maxShield: def.shield,
      shield: def.shield,
      broken: false,
      stunTurns: 0,
    };
    battle.enemyAtb = 0;

    $("enemy-name").textContent = def.name;
    const sp = $("enemy-sprite");
    sp.style.backgroundImage = `url('${def.sheet}')`;
    sp.style.backgroundPosition = cellPos2x2(def.idx);
    sp.classList.remove("broken", "shake");
    updateEnemyHUD();
  }

  function updateEnemyHUD() {
    const e = battle.enemy;
    const pct = Math.max(0, e.hp / e.maxHp * 100);
    $("enemy-hp-fill").style.width = `${pct}%`;
    $("enemy-hp-text").textContent = `${Math.max(0, e.hp)}/${e.maxHp}`;
    $("enemy-shield").textContent = e.broken ? "0" : e.shield;
    $("enemy-break-tag").classList.toggle("hidden", !e.broken);
    $("enemy-sprite").classList.toggle("broken", e.broken);
    $("enemy-weakness").innerHTML = e.weak.map(w =>
      `<span class="weak-pill ${w}">${w === "math" ? "算" : "国"}</span>`
    ).join("");
  }

  function buildPartyDOM() {
    const zone = $("battle-party-zone");
    zone.innerHTML = PARTY_DEF.map((p, i) => `
      <div class="hero-slot" id="hero-slot-${i}" data-idx="${i}">
        <div class="hero-sprite sprite-cell" id="hero-sprite-${i}"
             style="background-image:url('${p.sheet}');background-position:0% 0%;"></div>
      </div>
    `).join("");

    const tbl = $("party-status-table");
    tbl.innerHTML = PARTY_DEF.map((p, i) => `
      <div class="p-stat-row" id="p-stat-${i}">
        <div class="p-stat-name"><span>${p.name}</span></div>
        <div class="bar-mini-label"><span>HP</span><span id="p-hp-txt-${i}"></span></div>
        <div class="hp-bar-track"><div class="hp-bar-fill" id="p-hp-bar-${i}"></div></div>
        <div class="bar-mini-label"><span>MP</span><span id="p-mp-txt-${i}"></span></div>
        <div class="hp-bar-track"><div class="mp-bar-fill" id="p-mp-bar-${i}"></div></div>
        <div class="hp-bar-track" style="margin-top:2px;"><div class="atb-bar-fill" id="p-atb-bar-${i}"></div></div>
      </div>
    `).join("");
  }

  function setHeroFrame(idx, frame) {
    const el = $(`hero-sprite-${idx}`);
    if (el) el.style.backgroundPosition = cellPos2x2(frame);
  }

  function renderBattleUI() {
    if (!battle) return;
    $("bond-fill").style.width = `${Math.min(100, save.bond)}%`;
    $("bond-pct").textContent = `${Math.min(100, Math.round(save.bond))}%`;

    PARTY_DEF.forEach((p, i) => {
      const mhp = getMaxHp(i), mmp = getMaxMp(i);
      const hp = Math.max(0, Math.min(mhp, save.hp[i]));
      const mp = Math.max(0, Math.min(mmp, save.mp[i]));
      save.hp[i] = hp; save.mp[i] = mp;
      $(`p-hp-txt-${i}`).textContent = `${hp}`;
      $(`p-hp-bar-${i}`).style.width = `${hp / mhp * 100}%`;
      $(`p-mp-txt-${i}`).textContent = `${mp}`;
      $(`p-mp-bar-${i}`).style.width = `${mp / mmp * 100}%`;
      $(`p-atb-bar-${i}`).style.width = `${Math.min(100, battle.heroes[i].atb)}%`;

      const slot = $(`hero-slot-${i}`);
      slot.classList.toggle("ko", hp <= 0);
      slot.classList.toggle("active-turn", battle.activeActor === i);
      $(`p-stat-${i}`).classList.toggle("ready", battle.heroes[i].atb >= 100 && hp > 0);
    });

    const canAct = battle.activeActor !== null && !battle.paused && !battle.finished;
    if (canAct) {
      const p = PARTY_DEF[battle.activeActor];
      $("cmd-actor-name").textContent = `▶ ${p.name} の ターン！`;
      $("cmd-attack").disabled = false;
      $("cmd-skill").disabled = false;
      $("cmd-special").disabled = save.mp[battle.activeActor] < 8;
      $("cmd-special").textContent = `🎵 ${p.specialName}`;
      $("cmd-unite").disabled = save.bond < 100;
    } else {
      $("cmd-actor-name").textContent = battle.paused ? "⏸ クイズ中（ATBていし）" : "ATB ゲージ ため中...";
      $("cmd-attack").disabled = true;
      $("cmd-skill").disabled = true;
      $("cmd-special").disabled = true;
      $("cmd-unite").disabled = true;
    }
  }

  function tickATB() {
    if (!battle || battle.paused || battle.finished) return;
    if (battle.activeActor !== null) return;

    let readyHero = null;
    for (let i = 0; i < battle.heroes.length; i++) {
      if (save.hp[i] <= 0) continue;
      battle.heroes[i].atb += 2.35 * PARTY_DEF[i].spd;
      if (battle.heroes[i].atb >= 100 && readyHero === null) {
        readyHero = i;
      }
    }

    if (readyHero !== null) {
      battle.heroes[readyHero].atb = 100;
      battle.activeActor = readyHero;
      renderBattleUI();
      return;
    }

    // 敵ATB
    battle.enemyAtb += 1.65;
    if (battle.enemyAtb >= 100) {
      battle.enemyAtb = 0;
      enemyTurn();
    }
    renderBattleUI();
  }

  async function enemyTurn() {
    if (!battle || battle.finished) return;
    const e = battle.enemy;
    if (e.broken) {
      e.stunTurns--;
      if (e.stunTurns <= 0) {
        e.broken = false;
        e.shield = e.maxShield;
        showBanner(`${e.name} は たちなおった！`, 1100);
      } else {
        showBanner(`${e.name} は BREAK で うごけない！`, 1100);
      }
      updateEnemyHUD();
      return;
    }

    battle.paused = true;
    renderBattleUI();

    if (e.finalBoss && Math.random() < 0.35) {
      window.gameAudio.sfxBreak();
      await playCutin("assets/cutins/cutin_boss_final.jpg", "エクリプス・シンフォニー！");
    }

    const alive = PARTY_DEF.map((_, i) => i).filter(i => save.hp[i] > 0);
    if (alive.length > 0) {
      const target = alive[Math.floor(Math.random() * alive.length)];
      let dmg = Math.round(e.atk * (0.85 + Math.random() * 0.3));
      if (battle.guardUp) {
        dmg = Math.round(dmg * 0.45);
        battle.guardUp = false;
        showBanner("きゅうりガードで ダメージを おさえた！", 1100);
      } else {
        showBanner(`${e.name} の こうげき！`, 950);
      }
      window.gameAudio.sfxHit();
      save.hp[target] = Math.max(0, save.hp[target] - dmg);
      showFloating(`-${dmg}`, 68 + Math.random() * 14, 48 + Math.random() * 18);
      if (alive.every(i => save.hp[i] <= 0)) {
        finishBattle(false);
        return;
      }
    }
    battle.paused = false;
    renderBattleUI();
  }

  function pickQuestion(subjectPref) {
    if (battle.isReview && save.missed.length > 0) {
      return save.missed[Math.floor(Math.random() * save.missed.length)];
    }
    let cands = questionsPool;
    if (subjectPref === "math" || subjectPref === "jp") {
      const filtered = questionsPool.filter(q => q.subject === subjectPref);
      if (filtered.length > 0) cands = filtered;
    }
    return cands[Math.floor(Math.random() * cands.length)];
  }

  function openQuiz(actionType) {
    const actorIdx = battle.activeActor;
    const p = PARTY_DEF[actorIdx];
    const subjPref = actionType === "special" && p.id === "yukko"
      ? "mix"
      : (p.subject === "mix" ? battle.stage.subjectBias : p.subject);
    const q = pickQuestion(subjPref);

    battle.paused = true;
    battle.pendingQuiz = { q, actionType, actorIdx, hintUsed: false };

    const badge = $("quiz-subject-badge");
    badge.textContent = q.subject === "math" ? "算数" : "国語";
    badge.className = `quiz-badge ${q.subject}`;
    $("quiz-actor-info").textContent = `${p.name} の ${actionType === "special" ? p.specialName : "特技クイズ"}！`;
    $("quiz-question").textContent = q.q;
    $("quiz-hint-text").classList.add("hidden");
    $("quiz-feedback").classList.add("hidden");
    $("btn-quiz-hint").disabled = false;

    const cWrap = $("quiz-choices");
    cWrap.innerHTML = q.choices.map((txt, idx) =>
      `<button class="choice-btn" data-idx="${idx}">${idx + 1}. ${txt}</button>`
    ).join("");
    cWrap.querySelectorAll(".choice-btn").forEach(btn => {
      btn.onclick = () => answerQuiz(Number(btn.dataset.idx));
    });

    $("quiz-modal").classList.remove("hidden");
    renderBattleUI();

    if (save.autoSpeak || q.type === "listen") {
      window.gameAudio.speak(q.speak || q.q);
    }
  }

  function useHint() {
    if (!battle?.pendingQuiz || battle.pendingQuiz.hintUsed) return;
    battle.pendingQuiz.hintUsed = true;
    const { q } = battle.pendingQuiz;
    $("quiz-hint-text").textContent = `👓 マッキー先生：「${q.hint}」`;
    $("quiz-hint-text").classList.remove("hidden");
    $("btn-quiz-hint").disabled = true;

    // 誤答を2つ消す
    const wrongIdxs = [0, 1, 2, 3].filter(i => i !== q.ans);
    for (let i = wrongIdxs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIdxs[i], wrongIdxs[j]] = [wrongIdxs[j], wrongIdxs[i]];
    }
    wrongIdxs.slice(0, 2).forEach(idx => {
      const btn = document.querySelector(`.choice-btn[data-idx="${idx}"]`);
      if (btn) { btn.classList.add("eliminated"); btn.disabled = true; }
    });
  }

  function answerQuiz(chosenIdx) {
    const pq = battle.pendingQuiz;
    if (!pq || pq.answered) return;
    pq.answered = true;
    const isCorrect = chosenIdx === pq.q.ans;
    pq.isCorrect = isCorrect;

    document.querySelectorAll(".choice-btn").forEach(b => {
      const i = Number(b.dataset.idx);
      b.disabled = true;
      if (i === pq.q.ans) b.classList.add("correct");
      else if (i === chosenIdx) b.classList.add("wrong");
    });

    const titleEl = $("quiz-result-title");
    if (isCorrect) {
      window.gameAudio.sfxCorrect();
      titleEl.textContent = "⭕ せいかい！！";
      titleEl.style.color = "#4ade80";
      save.combo++;
      save.bond = Math.min(100, save.bond + (battle.isReview ? 35 : 22));
      if (battle.isReview) {
        save.missed = save.missed.filter(m => m.id !== pq.q.id);
      }
    } else {
      window.gameAudio.sfxWrong();
      titleEl.textContent = "✖ おしい！ つぎは できるよ";
      titleEl.style.color = "#fb7185";
      save.combo = 0;
      if (!save.missed.some(m => m.id === pq.q.id)) {
        save.missed.push(pq.q);
      }
    }
    persist();
    $("quiz-explain").textContent = `こたえ：${pq.q.choices[pq.q.ans]}　／　${pq.q.explain}`;
    $("quiz-feedback").classList.remove("hidden");
  }

  async function resolveQuizAction() {
    $("quiz-modal").classList.add("hidden");
    const pq = battle.pendingQuiz;
    battle.pendingQuiz = null;
    const { actorIdx, actionType, isCorrect, q } = pq;
    const p = PARTY_DEF[actorIdx];

    if (!isCorrect) {
      showBanner(`${p.name} は 少し ためらった…`, 900);
      endHeroTurn(actorIdx);
      return;
    }

    if (actionType === "special") {
      save.mp[actorIdx] = Math.max(0, save.mp[actorIdx] - 8);
      setHeroFrame(actorIdx, 2);
      if (p.specialType === "heal_party" || p.specialType === "heal_buff") {
        window.gameAudio.sfxHeal();
        if (p.id === "yukko") {
          await playCutin(p.cutinHeal, "虹色ハーモニー！");
        }
        PARTY_DEF.forEach((_, i) => {
          if (save.hp[i] > 0) save.hp[i] = Math.min(getMaxHp(i), save.hp[i] + 45);
        });
        showVfx(2, 1);
        showFloating("+45 HP", 72, 48, "heal");
        showBanner("パーティ全員の HP が かいふく！", 1200);
      } else if (p.specialType === "guard_buff") {
        battle.guardUp = true;
        window.gameAudio.sfxMagic();
        showVfx(3, 1);
        showBanner("きゅうりガード発動！ つぎの攻撃を軽減！", 1200);
        dealDamageToEnemy(Math.round(getAtk(actorIdx) * 1.3), q.subject, true);
      } else {
        window.gameAudio.sfxMagic();
        if (p.id === "mackey" || p.id === "kocchan") {
          await playCutin(p.cutin, `${p.name}・${p.specialName}！`);
        }
        const mult = 1.9 + Math.min(0.8, save.combo * 0.12);
        dealDamageToEnemy(Math.round(getAtk(actorIdx) * mult), q.subject, true);
      }
    } else {
      setHeroFrame(actorIdx, 1);
      window.gameAudio.sfxMagic();
      dealDamageToEnemy(Math.round(getAtk(actorIdx) * 1.6), q.subject, true);
    }

    setTimeout(() => setHeroFrame(actorIdx, 0), 500);
    if (!battle.finished) endHeroTurn(actorIdx);
  }

  async function doNormalAttack() {
    const i = battle.activeActor;
    if (i === null || battle.paused) return;
    battle.paused = true;
    renderBattleUI();
    setHeroFrame(i, 1);
    window.gameAudio.sfxHit();
    dealDamageToEnemy(getAtk(i), null, false);
    setTimeout(() => setHeroFrame(i, 0), 420);
    if (!battle.finished) {
      endHeroTurn(i);
    }
  }

  async function doUniteAttack() {
    const i = battle.activeActor;
    if (i === null || save.bond < 100 || battle.paused) return;
    battle.paused = true;
    save.bond = 0;
    renderBattleUI();
    window.gameAudio.sfxBreak();
    await playCutin("assets/cutins/cutin_party_unite5.jpg", "5人のきずな・グランドシンフォニー！");
    showVfx(0, 2);
    const dmg = Math.round(getAtk(0) * 5.2);
    dealDamageToEnemy(dmg, "mix", true, true);
    if (!battle.finished) endHeroTurn(i);
  }

  function dealDamageToEnemy(baseDmg, subject, isQuizHit, isUnite = false) {
    const e = battle.enemy;
    const isWeak = subject === "mix" || (subject && e.weak.includes(subject));
    let dmg = baseDmg;
    if (isWeak) dmg = Math.round(dmg * 1.35);
    if (e.broken) dmg = Math.round(dmg * 2.0);

    e.hp = Math.max(0, e.hp - dmg);
    const sp = $("enemy-sprite");
    sp.classList.remove("shake");
    void sp.offsetWidth;
    sp.classList.add("shake");

    if (!isUnite) {
      if (subject === "math") showVfx(0, 0);
      else if (subject === "jp") showVfx(1, 0);
      else showVfx(2, 2);
    }

    showFloating(`-${dmg}`, 28, 36, e.broken || isUnite ? "crit" : "");

    if (isQuizHit && isWeak && !e.broken) {
      e.shield = Math.max(0, e.shield - 1);
      if (e.shield === 0) {
        e.broken = true;
        e.stunTurns = 2;
        window.gameAudio.sfxBreak();
        showFloating("BREAK!", 28, 22, "break");
        showBanner("💥 BREAK！ 敵が うごけなくなった（ダメージ2倍）！", 1600);
      }
    }

    updateEnemyHUD();

    if (e.hp <= 0) {
      if (battle.enemyIdx + 1 < battle.stage.enemies.length) {
        battle.enemyIdx++;
        setTimeout(() => {
          loadEnemy(battle.enemyIdx);
          showBanner(`つぎの敵 ${battle.enemy.name} が あらわれた！`, 1400);
        }, 650);
      } else {
        finishBattle(true);
      }
    }
  }

  function endHeroTurn(actorIdx) {
    battle.heroes[actorIdx].atb = 0;
    battle.activeActor = null;
    battle.paused = false;
    renderBattleUI();
  }

  function finishBattle(win) {
    battle.finished = true;
    battle.paused = true;
    clearInterval(atbTimer);
    renderBattleUI();

    if (!win) {
      showBanner("パーティは つかれてしまった… 港町へ もどります", 2200);
      PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      persist();
      setTimeout(() => showScreen("town"), 2200);
      return;
    }

    PARTY_DEF.forEach((_, i) => setHeroFrame(i, 3));
    window.gameAudio.sfxFanfare();

    const expGain = battle.isReview ? 80 : 60 + save.grade * 10;
    save.exp += expGain;
    let lvUp = false;
    while (save.exp >= 100) {
      save.exp -= 100;
      save.level++;
      lvUp = true;
    }
    if (lvUp) {
      PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      showVfx(3, 2);
    }

    if (!battle.isReview && !save.cleared.includes(battle.stage.id)) {
      save.cleared.push(battle.stage.id);
    }
    persist();

    showBanner(lvUp ? `🎉 勝利！ レベルアップ（Lv.${save.level}）！` : `🎉 勝利！ EXP +${expGain}`, 2400);
    setTimeout(() => {
      if (battle.stage.id === "citadel") {
        $("ending-summary").textContent = `Lv.${save.level}（${save.grade}年生モード）で クリアしました！ おめでとう！`;
        showScreen("ending");
      } else {
        showScreen("world");
      }
    }, 2400);
  }

  // イベント登録
  function bindEvents() {
    document.querySelectorAll(".grade-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        setGrade(Number(btn.dataset.grade));
      });
    });

    $("btn-start").addEventListener("click", () => {
      window.gameAudio.ensureCtx();
      window.gameAudio.sfxConfirm();
      showScreen("world");
    });

    $("btn-mute").addEventListener("click", () => {
      const m = window.gameAudio.toggleMute();
      $("btn-mute").textContent = m ? "🔇" : "🔊";
    });

    $("btn-home").addEventListener("click", () => {
      if (atbTimer) clearInterval(atbTimer);
      battle = null;
      showScreen("title");
    });

    $("btn-open-town").addEventListener("click", () => { window.gameAudio.sfxConfirm(); showScreen("town"); });
    $("btn-town-back").addEventListener("click", () => { window.gameAudio.sfxConfirm(); showScreen("world"); });

    document.querySelectorAll(".map-pin").forEach(pin => {
      pin.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        if (pin.dataset.action === "town") showScreen("town");
        else if (pin.dataset.stage) startBattle(pin.dataset.stage, false);
      });
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".town-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        $(`tab-${btn.dataset.tab}`).classList.add("active");
      });
    });

    $("btn-inn-heal").addEventListener("click", () => {
      window.gameAudio.sfxHeal();
      PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      persist();
      $("inn-msg").textContent = "✨ ぜんいんの HP・MP が まんたんに なりました！";
      renderTown();
    });

    $("chk-auto-speak").addEventListener("change", (e) => {
      save.autoSpeak = e.target.checked;
      persist();
    });

    $("btn-start-review-battle").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      startBattle("review", true);
    });

    $("btn-battle-escape").addEventListener("click", () => {
      clearInterval(atbTimer);
      battle = null;
      showScreen("world");
    });

    $("cmd-attack").addEventListener("click", doNormalAttack);
    $("cmd-skill").addEventListener("click", () => openQuiz("skill"));
    $("cmd-special").addEventListener("click", () => openQuiz("special"));
    $("cmd-unite").addEventListener("click", doUniteAttack);

    $("btn-quiz-speak").addEventListener("click", () => {
      if (battle?.pendingQuiz) {
        window.gameAudio.speak(battle.pendingQuiz.q.speak || battle.pendingQuiz.q.q);
      }
    });
    $("btn-quiz-hint").addEventListener("click", useHint);
    $("btn-quiz-continue").addEventListener("click", resolveQuizAction);

    $("btn-ending-world").addEventListener("click", () => showScreen("world"));
    $("btn-ending-title").addEventListener("click", () => showScreen("title"));
  }

  // 初期化
  bindEvents();
  updateHudPills();
  safeLoadQuestions(save.grade).then(qs => { questionsPool = qs; });
  showScreen("title");
})();
