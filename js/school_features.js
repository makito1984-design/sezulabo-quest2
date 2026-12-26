/* せづラボクエスト２ 学校現場向け機能モジュール
 * - フィールドヘッダー折りたたみ整理（「⋯ その他」トレイ）
 * - 先生用設定（パスコード保護・教科/難度/バトル難易度・おたよりコード・オリジナル問題追加）
 * - ふっかつのじゅもん（ひらがな12文字・チェックサム付き端末間引き継ぎ）
 * - A4横向き印刷用「せづラボ名誉音楽隊 認定証」
 * - 低学年（1・2年生）向けやさしいひらがな表示モード
 */
(() => {
  const $ = (id) => document.getElementById(id);

  // 誤読・混同しにくい32文字のひらがなテーブル（5bit × 12文字 = 60bit）
  const JUMON_CHARS = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみ";
  const STAGE_ORDER = [
    "meadow", "forest", "sea", "dock", "sky",
    "ice_coral", "memory_vault", "citadel", "hidden_fork", "hidden_dojo"
  ];

  function getBridge() {
    return window.SezulaboGameBridge || null;
  }

  function ensureTeacherConfig(save) {
    if (!save.teacherConfig || typeof save.teacherConfig !== "object") {
      save.teacherConfig = {
        passcode: "1234",
        subjectMode: "mix",
        tierMode: 0,
        battleDiff: "normal",
        customQuestions: [],
      };
    }
    const tc = save.teacherConfig;
    if (!tc.passcode) tc.passcode = "1234";
    if (!tc.subjectMode) tc.subjectMode = "mix";
    if (typeof tc.tierMode !== "number") tc.tierMode = 0;
    if (!tc.battleDiff) tc.battleDiff = "normal";
    if (typeof tc.unlockAllChapters !== "boolean") tc.unlockAllChapters = false;
    if (!Array.isArray(tc.customQuestions)) tc.customQuestions = [];
    if (typeof save.playerName !== "string") save.playerName = "";
    if (typeof save.hiraganaMode !== "boolean") save.hiraganaMode = save.grade <= 2;
    return tc;
  }

  // =========================================================
  // 1. 低学年向けやさしいひらがな表記モード
  // =========================================================
  const HIRAGANA_LABELS = [
    ["btn-ff6-menu", "📋 メニュー", "📋 メニュー"],
    ["btn-world-map", "🗺 地図", "🗺 ちず"],
    ["btn-equip-modal", "⚔ 装備・店", "⚔ そうび・みせ"],
    ["btn-adventure-log", "📖 図鑑・記録", "📖 ずかん・きろく"],
    ["btn-chapter-drawer", "📜 章をえらぶ", "📜 しょうをえらぶ"],
    ["btn-daily-challenge", "📅 今日の挑戦", "📅 きょうのちょうせん"],
    ["btn-world-more", "⋯ その他 ▾", "⋯ そのた ▾"],
    ["btn-quest-log", "📋 クエスト帳", "📋 クエストちょう"],
    ["btn-toggle-field-town", "🏘 港町へ", "🏘 みなとまちへ"],
    ["btn-open-town", "👥 仲間・ふくしゅう", "👥 なかま・ふくしゅう"],
    ["btn-quiz-hint", "👓 ヒントメガネ（2択にする）", "👓 ヒントメガネ（2たくにする）"],
    ["cmd-skill", "✨ 特技クイズ", "✨ とくぎクイズ"],
    ["cmd-item", "🎒 どうぐ", "🎒 どうぐ"],
  ];

  function applyHiraganaMode(enabled) {
    document.body.classList.toggle("hiragana-mode", !!enabled);
    for (const [id, normalTxt, hiraTxt] of HIRAGANA_LABELS) {
      const el = $(id);
      if (el) el.textContent = enabled ? hiraTxt : normalTxt;
    }
    const chkTitle = $("chk-title-hiragana");
    if (chkTitle) chkTitle.checked = !!enabled;
    const chkTeacher = $("tc-hiragana-mode");
    if (chkTeacher) chkTeacher.checked = !!enabled;
  }

  // =========================================================
  // 2. フィールドヘッダー折りたたみトレイ & 乗り物スマート表示
  // =========================================================
  function syncSmartHeader() {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    const shipBtn = $("btn-ship-toggle");
    const airBtn = $("btn-airship-toggle");
    const mainBar = $("world-primary-actions");
    const tray = $("world-more-tray");
    const hasShip = !!(save.hasShip && save.flags && save.flags.shipObtained);
    const hasAirship = !!(save.hasAirship && save.flags && save.flags.airshipObtained);
    if (shipBtn && mainBar && tray) {
      if (hasShip && shipBtn.parentElement !== mainBar) {
        mainBar.insertBefore(shipBtn, $("btn-world-more"));
      } else if (!hasShip && shipBtn.parentElement !== tray) {
        tray.prepend(shipBtn);
      }
    }
    if (airBtn && mainBar && tray) {
      if (hasAirship && airBtn.parentElement !== mainBar) {
        mainBar.insertBefore(airBtn, $("btn-world-more"));
      } else if (!hasAirship && airBtn.parentElement !== tray) {
        tray.prepend(airBtn);
      }
    }
  }

  function bindHeaderMoreTray() {
    const moreBtn = $("btn-world-more");
    const tray = $("world-more-tray");
    if (!moreBtn || !tray) return;
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      tray.classList.toggle("hidden");
      moreBtn.classList.toggle("active", !tray.classList.contains("hidden"));
    });
    // トレイ内ボタンを押したら自動で閉じる
    tray.addEventListener("click", (e) => {
      if (e.target.closest("button")) {
        tray.classList.add("hidden");
        moreBtn.classList.remove("active");
      }
    });
    document.addEventListener("click", (e) => {
      if (!tray.classList.contains("hidden") && !tray.contains(e.target) && e.target !== moreBtn) {
        tray.classList.add("hidden");
        moreBtn.classList.remove("active");
      }
    });
  }

  // =========================================================
  // 3. ふっかつのじゅもん（ひらがな12文字・チェックサム検証付き）
  // =========================================================
  // 55bit ペイロード + 5bit チェックサム = 60bit (12文字 × 5bit)
  // [grade:3][level:6][clearedMask:10][ship:1][airship:1][goldStep:7][correctCap:9][comboCap:6][ver:2][pad:10] -> 合計55bit
  function encodeJumon(save) {
    const grade = Math.max(1, Math.min(6, Number(save.grade) || 1)); // 3bit (1..6)
    const level = Math.max(1, Math.min(63, Number(save.level) || 1)); // 6bit
    let clearedMask = 0;
    const cleared = Array.isArray(save.cleared) ? save.cleared : [];
    STAGE_ORDER.forEach((id, idx) => {
      if (cleared.includes(id)) clearedMask |= (1 << idx);
    });
    const ship = save.hasShip ? 1 : 0;
    const airship = save.hasAirship ? 1 : 0;
    const goldStep = Math.max(0, Math.min(127, Math.floor((Number(save.gold) || 0) / 50))); // 0..6350G (7bit)
    const st = save.studyStats || {};
    const totalCorrect = Math.max(0, Math.min(511, (st.mathCorrect || 0) + (st.jpCorrect || 0))); // 9bit
    const maxCombo = Math.max(0, Math.min(63, st.maxCombo || 0)); // 6bit
    const hira = save.hiraganaMode ? 1 : 0; // 1bit
    const ver = 1; // 2bit

    let bits = BigInt(0);
    const push = (val, width) => {
      bits = (bits << BigInt(width)) | (BigInt(val) & ((BigInt(1) << BigInt(width)) - BigInt(1)));
    };
    push(ver, 2);
    push(grade, 3);
    push(level, 6);
    push(clearedMask, 10);
    push(ship, 1);
    push(airship, 1);
    push(goldStep, 7);
    push(totalCorrect, 9);
    push(maxCombo, 6);
    push(hira, 1);
    push(0, 9); // 予約領域 9bit (合計55bit)

    // 11文字ぶん（55bit）を取り出し、チェックサム5bit（12文字目）を計算
    const vals = [];
    let tmp = bits;
    for (let i = 0; i < 11; i++) {
      vals.unshift(Number(tmp & BigInt(31)));
      tmp >>= BigInt(5);
    }
    let sum = 13;
    vals.forEach((v, idx) => { sum = (sum + v * (idx + 3)) & 31; });
    vals.push(sum);

    const raw = vals.map(v => JUMON_CHARS[v]).join("");
    return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
  }

  function decodeJumon(input) {
    const clean = String(input || "").replace(/[\s\-ー－‐]/g, "");
    if (clean.length !== 12) return { ok: false, error: "ひらがな 12もじ で いれてください。" };
    const vals = [];
    for (const ch of clean) {
      const idx = JUMON_CHARS.indexOf(ch);
      if (idx < 0) return { ok: false, error: `つかえない もじ「${ch}」が はいっています。` };
      vals.push(idx);
    }
    let sum = 13;
    for (let i = 0; i < 11; i++) sum = (sum + vals[i] * (i + 3)) & 31;
    if (sum !== vals[11]) {
      return { ok: false, error: "じゅもんが ちがうようです。もじの うちまちがいを かくにんしてね！" };
    }
    let bits = BigInt(0);
    for (let i = 0; i < 11; i++) bits = (bits << BigInt(5)) | BigInt(vals[i]);
    const pop = (width) => {
      const mask = (BigInt(1) << BigInt(width)) - BigInt(1);
      const out = Number(bits & mask);
      bits >>= BigInt(width);
      return out;
    };
    pop(9); // reserved
    const hira = pop(1) === 1;
    const maxCombo = pop(6);
    const totalCorrect = pop(9);
    const gold = pop(7) * 50;
    const hasAirship = pop(1) === 1;
    const hasShip = pop(1) === 1;
    const clearedMask = pop(10);
    const level = pop(6);
    const grade = pop(3);
    const ver = pop(2);

    if (ver !== 1 || grade < 1 || grade > 6 || level < 1) {
      return { ok: false, error: "じゅもんの けいしきが ただしくありません。" };
    }
    const cleared = [];
    STAGE_ORDER.forEach((id, idx) => {
      if ((clearedMask & (1 << idx)) !== 0) cleared.push(id);
    });
    return {
      ok: true,
      data: { grade, level, cleared, hasShip, hasAirship, gold, totalCorrect, maxCombo, hiraganaMode: hira }
    };
  }

  function openJumonModal() {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    const outEl = $("jumon-current-code");
    if (outEl) outEl.textContent = encodeJumon(save);
    const msgEl = $("jumon-feedback");
    if (msgEl) msgEl.textContent = "";
    const inp = $("jumon-input");
    if (inp) inp.value = "";
    $("jumon-modal")?.classList.remove("hidden");
  }

  // =========================================================
  // 4. おたよりコード（先生設定を1行で児童端末へ共有）
  // 形式: SEZU2-G{1-6}-{M|J|X}-T{0-4}-D{0-2}-{H0|H1}-{CHK2}
  // =========================================================
  const SUBJ_TO_CODE = { math: "M", jp: "J", mix: "X" };
  const CODE_TO_SUBJ = { M: "math", J: "jp", X: "mix" };
  const DIFF_TO_CODE = { easy: "0", normal: "1", hard: "2" };
  const CODE_TO_DIFF = { "0": "easy", "1": "normal", "2": "hard" };

  function calcLetterChecksum(body) {
    let h = 29;
    for (let i = 0; i < body.length; i++) {
      h = (h * 31 + body.charCodeAt(i)) % 1296;
    }
    return h.toString(36).toUpperCase().padStart(2, "0");
  }

  function encodeLetterCode(save) {
    const tc = ensureTeacherConfig(save);
    const body = `SEZU2-G${save.grade}-${SUBJ_TO_CODE[tc.subjectMode] || "X"}-T${tc.tierMode || 0}-D${DIFF_TO_CODE[tc.battleDiff] || "1"}-H${save.hiraganaMode ? 1 : 0}`;
    return `${body}-${calcLetterChecksum(body)}`;
  }

  function decodeLetterCode(raw) {
    const norm = String(raw || "").trim().toUpperCase().replace(/[－ー]/g, "-");
    const m = norm.match(/^(SEZU2-G([1-6])-([MJX])-T([0-4])-D([0-2])-H([01]))-([0-9A-Z]{2})$/);
    if (!m) return { ok: false, error: "コードの形が違います（例：SEZU2-G3-X-T0-D1-H0-XX）" };
    if (calcLetterChecksum(m[1]) !== m[7]) {
      return { ok: false, error: "チェック文字が一致しません。打ちまちがいがないか確認してください。" };
    }
    return {
      ok: true,
      data: {
        grade: Number(m[2]),
        subjectMode: CODE_TO_SUBJ[m[3]],
        tierMode: Number(m[4]),
        battleDiff: CODE_TO_DIFF[m[5]],
        hiraganaMode: m[6] === "1",
      }
    };
  }

  // =========================================================
  // 5. 先生用設定モーダル（パスコード保護＋おたよりコード入力タブ）
  // =========================================================
  let teacherUnlocked = false;

  function openTeacherModal(startTab = "letter") {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    ensureTeacherConfig(save);

    const modal = $("teacher-modal");
    if (!modal) return;
    modal.classList.remove("hidden");

    const letterPane = $("teacher-pane-letter");
    const lockPane = $("teacher-pane-lock");
    const cfgPane = $("teacher-pane-settings");
    const tabLetter = $("btn-tab-letter");
    const tabSettings = $("btn-tab-teacher-cfg");

    const showPane = (which) => {
      tabLetter?.classList.toggle("active", which === "letter");
      tabSettings?.classList.toggle("active", which === "settings");
      letterPane?.classList.toggle("hidden", which !== "letter");
      if (which === "settings") {
        lockPane?.classList.toggle("hidden", teacherUnlocked);
        cfgPane?.classList.toggle("hidden", !teacherUnlocked);
        if (teacherUnlocked) renderTeacherSettingsForm();
      } else {
        lockPane?.classList.add("hidden");
        cfgPane?.classList.add("hidden");
      }
    };

    if (tabLetter) tabLetter.onclick = () => showPane("letter");
    if (tabSettings) tabSettings.onclick = () => showPane("settings");
    showPane(startTab);
  }

  function renderTeacherSettingsForm() {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    const tc = ensureTeacherConfig(save);

    if ($("tc-grade")) $("tc-grade").value = String(save.grade);
    if ($("tc-subject-mode")) $("tc-subject-mode").value = tc.subjectMode;
    if ($("tc-tier-mode")) $("tc-tier-mode").value = String(tc.tierMode);
    if ($("tc-battle-diff")) $("tc-battle-diff").value = tc.battleDiff;
    if ($("tc-hiragana-mode")) $("tc-hiragana-mode").checked = !!save.hiraganaMode;
    if ($("tc-unlock-all")) $("tc-unlock-all").checked = !!tc.unlockAllChapters;
    if ($("tc-passcode-new")) $("tc-passcode-new").value = tc.passcode;
    if ($("tc-letter-output")) $("tc-letter-output").textContent = encodeLetterCode(save);

    renderCustomQuestionList();
  }

  function renderCustomQuestionList() {
    const b = getBridge();
    if (!b) return;
    const tc = ensureTeacherConfig(b.getSave());
    const box = $("tc-custom-q-list");
    if (!box) return;
    if (tc.customQuestions.length === 0) {
      box.innerHTML = `<div class="tc-empty">まだ登録された先生オリジナル問題はありません。</div>`;
      return;
    }
    box.innerHTML = tc.customQuestions.map((q, idx) => `
      <div class="tc-q-row">
        <div>
          <span class="quiz-badge ${q.subject}" style="font-size:11px;padding:1px 6px;">${q.subject === "math" ? "算数" : "国語"}・${q.grade}年</span>
          <b>${q.q}</b>
          <div style="font-size:11px;color:#cbd5e1;">正解：${q.choices[q.ans]}</div>
        </div>
        <button class="btn-small tc-del-q" data-del-q="${idx}" style="border-color:#fb7185;color:#fecdd3;">削除</button>
      </div>
    `).join("");
    box.querySelectorAll(".tc-del-q").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.delQ);
        tc.customQuestions.splice(i, 1);
        b.persist();
        renderCustomQuestionList();
      });
    });
  }

  // =========================================================
  // 6. A4横向き印刷用「せづラボ名誉音楽隊 認定証」
  // =========================================================
  function openCertificateModal() {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    ensureTeacherConfig(save);

    const nameInput = $("cert-name-input");
    if (nameInput) nameInput.value = save.playerName || "";
    updateCertificatePreview();
    $("cert-modal")?.classList.remove("hidden");
  }

  function updateCertificatePreview() {
    const b = getBridge();
    if (!b) return;
    const save = b.getSave();
    const name = ($("cert-name-input")?.value || save.playerName || "せづラボの ゆうしゃ").trim();
    const st = save.studyStats || {};
    const mRate = st.mathTotal > 0 ? Math.round((st.mathCorrect / st.mathTotal) * 100) : 0;
    const jRate = st.jpTotal > 0 ? Math.round((st.jpCorrect / st.jpTotal) * 100) : 0;
    const totalCleared = (save.cleared || []).length;
    const isClearAll = (save.cleared || []).includes("citadel");
    const today = new Date();
    const dateStr = `${today.getFullYear()}年 ${today.getMonth() + 1}月 ${today.getDate()}日`;

    if ($("cert-preview-name")) $("cert-preview-name").textContent = name;
    if ($("cert-preview-rank")) {
      $("cert-preview-rank").textContent = isClearAll
        ? "🌟 せづラボ名誉音楽隊 グランドマスター 認定証"
        : "🎵 せづラボ冒険音楽隊 チャレンジ認定証";
    }
    if ($("cert-preview-body")) {
      $("cert-preview-body").textContent = isClearAll
        ? `あなたは 小学${save.grade}年生の 算数と国語の ちえのメロディを ひびかせ、エクリプスドラゴンと なかよくなって せかいを すくいました。その すばらしい どりょくを たたえ、ここに 認定します。`
        : `あなたは 小学${save.grade}年生の 算数と国語の ぼうけんに いどみ、これまで ${totalCleared}つの ステージを クリアしました。まいにちの すばらしい まなびを たたえ、ここに 認定します。`;
    }
    if ($("cert-preview-stats")) {
      $("cert-preview-stats").innerHTML = `
        <div><span>レベル</span><b>Lv.${save.level}</b></div>
        <div><span>クリア章数</span><b>${totalCleared} / 10</b></div>
        <div><span>算数せいかい率</span><b>${st.mathTotal > 0 ? mRate + "%" : "—"}</b></div>
        <div><span>国語せいかい率</span><b>${st.jpTotal > 0 ? jRate + "%" : "—"}</b></div>
        <div><span>最高コンボ</span><b>${st.maxCombo || 0}連続</b></div>
        <div><span>改心させた魔物</span><b>${Object.keys(save.defeatedMonsters || {}).length}種</b></div>
      `;
    }
    if ($("cert-preview-date")) $("cert-preview-date").textContent = dateStr;
  }

  // =========================================================
  // 初期化＆イベントバインド
  // =========================================================
  function initSchoolFeatures() {
    bindHeaderMoreTray();

    // タイトル・ヘッダー・エンディング・まなび記録の導線
    ["btn-title-jumon", "btn-world-jumon"].forEach(id => {
      $(id)?.addEventListener("click", openJumonModal);
    });
    $("btn-title-letter")?.addEventListener("click", () => openTeacherModal("letter"));
    ["btn-title-teacher", "btn-world-teacher"].forEach(id => {
      $(id)?.addEventListener("click", () => openTeacherModal("settings"));
    });
    ["btn-ending-cert", "btn-study-cert", "btn-world-cert"].forEach(id => {
      $(id)?.addEventListener("click", openCertificateModal);
    });

    // タイトル画面のひらがなモードチェック
    $("chk-title-hiragana")?.addEventListener("change", (e) => {
      const b = getBridge();
      if (!b) return;
      const save = b.getSave();
      save.hiraganaMode = !!e.target.checked;
      b.persist();
      applyHiraganaMode(save.hiraganaMode);
    });

    // --- じゅもんモーダル ---
    $("btn-close-jumon")?.addEventListener("click", () => $("jumon-modal")?.classList.add("hidden"));
    $("btn-copy-jumon")?.addEventListener("click", () => {
      const code = $("jumon-current-code")?.textContent || "";
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      if ($("jumon-feedback")) {
        $("jumon-feedback").style.color = "#4ade80";
        $("jumon-feedback").textContent = "📋 ふっかつのじゅもん を コピーしました！ メモにも残してね。";
      }
    });
    $("btn-apply-jumon")?.addEventListener("click", () => {
      const b = getBridge();
      if (!b) return;
      const res = decodeJumon($("jumon-input")?.value);
      const fb = $("jumon-feedback");
      if (!res.ok) {
        if (fb) { fb.style.color = "#fb7185"; fb.textContent = `✖ ${res.error}`; }
        return;
      }
      b.applyJumonData(res.data);
      applyHiraganaMode(res.data.hiraganaMode);
      syncSmartHeader();
      if (fb) {
        fb.style.color = "#4ade80";
        fb.textContent = `✨ じゅもんを よみこみました！（${res.data.grade}年 / Lv.${res.data.level} / クリア${res.data.cleared.length}章）`;
      }
      window.gameAudio?.sfxFanfare();
    });

    // --- 先生用設定モーダル ---
    $("btn-close-teacher")?.addEventListener("click", () => $("teacher-modal")?.classList.add("hidden"));
    $("btn-apply-letter-code")?.addEventListener("click", () => {
      const b = getBridge();
      if (!b) return;
      const res = decodeLetterCode($("letter-code-input")?.value);
      const fb = $("letter-code-feedback");
      if (!res.ok) {
        if (fb) { fb.style.color = "#fb7185"; fb.textContent = `✖ ${res.error}`; }
        return;
      }
      const save = b.getSave();
      const tc = ensureTeacherConfig(save);
      tc.subjectMode = res.data.subjectMode;
      tc.tierMode = res.data.tierMode;
      tc.battleDiff = res.data.battleDiff;
      save.hiraganaMode = res.data.hiraganaMode;
      b.setGrade(res.data.grade);
      b.persist();
      applyHiraganaMode(save.hiraganaMode);
      if (fb) {
        fb.style.color = "#4ade80";
        fb.textContent = `✨ おたよりコードを設定しました！（${res.data.grade}年生・設定反映済み）`;
      }
      window.gameAudio?.sfxConfirm();
    });

    $("btn-unlock-teacher")?.addEventListener("click", () => {
      const b = getBridge();
      if (!b) return;
      const tc = ensureTeacherConfig(b.getSave());
      const entered = ($("tc-passcode-input")?.value || "").trim();
      const errEl = $("tc-passcode-error");
      if (entered === tc.passcode) {
        teacherUnlocked = true;
        if (errEl) errEl.textContent = "";
        $("teacher-pane-lock")?.classList.add("hidden");
        $("teacher-pane-settings")?.classList.remove("hidden");
        renderTeacherSettingsForm();
        window.gameAudio?.sfxConfirm();
      } else {
        if (errEl) errEl.textContent = "パスコードが違います（初期値：1234）";
        window.gameAudio?.sfxWrong();
      }
    });

    $("btn-save-teacher-cfg")?.addEventListener("click", () => {
      const b = getBridge();
      if (!b) return;
      const save = b.getSave();
      const tc = ensureTeacherConfig(save);
      const newGrade = Number($("tc-grade")?.value || save.grade);
      tc.subjectMode = $("tc-subject-mode")?.value || "mix";
      tc.tierMode = Number($("tc-tier-mode")?.value || 0);
      tc.battleDiff = $("tc-battle-diff")?.value || "normal";
      const newPass = ($("tc-passcode-new")?.value || "").trim();
      if (/^\d{4,8}$/.test(newPass)) tc.passcode = newPass;
      save.hiraganaMode = !!$("tc-hiragana-mode")?.checked;
      tc.unlockAllChapters = !!$("tc-unlock-all")?.checked;
      b.setGrade(newGrade);
      b.persist();
      b.refreshWorldPins?.();
      applyHiraganaMode(save.hiraganaMode);
      if ($("tc-letter-output")) $("tc-letter-output").textContent = encodeLetterCode(save);
      if ($("tc-save-feedback")) {
        $("tc-save-feedback").textContent = "✅ 設定を保存しました！下のおたよりコードを児童に共有できます。";
      }
      window.gameAudio?.sfxConfirm();
    });

    $("btn-copy-letter-code")?.addEventListener("click", () => {
      const code = $("tc-letter-output")?.textContent || "";
      if (navigator.clipboard && code) navigator.clipboard.writeText(code).catch(() => {});
      if ($("tc-save-feedback")) $("tc-save-feedback").textContent = `📋 おたよりコード「${code}」をコピーしました！`;
    });

    $("btn-add-custom-q")?.addEventListener("click", () => {
      const b = getBridge();
      if (!b) return;
      const save = b.getSave();
      const tc = ensureTeacherConfig(save);
      const qTxt = ($("tc-cq-q")?.value || "").trim();
      const c0 = ($("tc-cq-c0")?.value || "").trim();
      const c1 = ($("tc-cq-c1")?.value || "").trim();
      const c2 = ($("tc-cq-c2")?.value || "").trim();
      const c3 = ($("tc-cq-c3")?.value || "").trim();
      const ans = Number($("tc-cq-ans")?.value || 0);
      const subject = $("tc-cq-subject")?.value || "math";
      const grade = Number($("tc-cq-grade")?.value || save.grade);
      const hint = ($("tc-cq-hint")?.value || "").trim() || "よく考えてみよう！";
      const explain = ($("tc-cq-explain")?.value || "").trim() || `正解は「${[c0, c1, c2, c3][ans]}」です。`;
      const fb = $("tc-cq-feedback");
      if (!qTxt || !c0 || !c1 || !c2 || !c3) {
        if (fb) { fb.style.color = "#fb7185"; fb.textContent = "問題文と4つの選択肢をすべて入力してください。"; }
        return;
      }
      tc.customQuestions.push({
        id: "cq_" + Date.now().toString(36),
        grade,
        subject,
        type: "custom",
        unit: "先生問題",
        q: qTxt,
        choices: [c0, c1, c2, c3],
        ans,
        hint,
        explain,
        speak: qTxt,
      });
      b.persist();
      ["tc-cq-q", "tc-cq-c0", "tc-cq-c1", "tc-cq-c2", "tc-cq-c3", "tc-cq-hint", "tc-cq-explain"].forEach(id => {
        if ($(id)) $(id).value = "";
      });
      if (fb) { fb.style.color = "#4ade80"; fb.textContent = "✅ 先生オリジナル問題を追加しました（バトルで優先出題されます）！"; }
      renderCustomQuestionList();
      window.gameAudio?.sfxConfirm();
    });

    // --- A4認定証モーダル ---
    $("btn-close-cert")?.addEventListener("click", () => $("cert-modal")?.classList.add("hidden"));
    $("cert-name-input")?.addEventListener("input", () => {
      const b = getBridge();
      if (b) {
        b.getSave().playerName = $("cert-name-input").value;
        b.persist();
      }
      updateCertificatePreview();
    });
    $("btn-print-cert")?.addEventListener("click", () => {
      updateCertificatePreview();
      window.print();
    });

    // 初期同期
    const b = getBridge();
    if (b) {
      const save = b.getSave();
      ensureTeacherConfig(save);
      applyHiraganaMode(save.hiraganaMode);
      syncSmartHeader();
    }
  }

  window.SezulaboSchool = {
    init: initSchoolFeatures,
    applyHiraganaMode,
    syncSmartHeader,
    openTeacherModal,
    openJumonModal,
    openCertificateModal,
    encodeJumon,
    decodeJumon,
    encodeLetterCode,
    decodeLetterCode,
    ensureTeacherConfig,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initSchoolFeatures, 0));
  } else {
    setTimeout(initSchoolFeatures, 0);
  }
})();
