/* せづラボクエスト２ ～響け！ちえのメロディ～ ゲームエンジン */
(() => {
  const SAVE_KEY = "sezulabo_quest2_save_v1";

  const PARTY_DEF = [
    {
      id: "yukko", name: "ゆっこ先生", role: "超速サポーター・指揮者（全教科＆音）",
      trait: "⚡超速", badgeCls: "spd",
      portrait: "assets/octopath_2d/octopath_yukko.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_yukko.png",
      maxHp: 130, maxMp: 55, atk: 17, spd: 1.55, skillMult: 1.45, dmgReduce: 0,
      hpGrowth: 15, atkGrowth: 3,
      subject: "mix", specialName: "虹色ハーモニー", specialType: "heal_buff",
      traitDesc: "ゲージ超速＆クイズ正解できずな+8%！ 攻撃は控えめだが支援が得意",
      specialDesc: "全体HP+35回復＆次2回の味方攻撃1.35倍＆きずな+15%",
      cutin: "assets/cutins/cutin_yukko_01_melody.jpg",
      cutinHeal: "assets/cutins/cutin_yukko_02_harmony.jpg",
      cutinUlt: "assets/cutins/cutin_yukko_03_resonance.jpg",
      joinStage: null, joinLabel: "はじめから仲間",
    },
    {
      id: "kocchan", name: "こっちゃん", role: "重撃アタッカー・剣士（算数）",
      trait: "💥重撃", badgeCls: "pow",
      portrait: "assets/octopath_2d/octopath_kocchan.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_kocchan.png",
      maxHp: 140, maxMp: 30, atk: 44, spd: 0.72, skillMult: 1.70, dmgReduce: 0,
      hpGrowth: 18, atkGrowth: 6,
      subject: "math", specialName: "コンボ斬り", specialType: "combo_atk",
      traitDesc: "ゲージは遅いが攻撃力は最強クラス！ 一撃必殺のパワー型",
      specialDesc: "コンボ連動の超威力斬撃＋弱点ならシールド2破壊",
      cutin: "assets/cutins/cutin_kocchan_combo.jpg",
      joinStage: "meadow", joinLabel: "第1章『風車の草原』クリアで加入",
    },
    {
      id: "machan", name: "まーちゃん", role: "特技特化・魔導ヒーラー（国語）",
      trait: "✨魔導", badgeCls: "mag",
      portrait: "assets/octopath_2d/octopath_machan.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_machan.png",
      maxHp: 100, maxMp: 75, atk: 15, spd: 1.25, skillMult: 2.35, dmgReduce: 0,
      hpGrowth: 12, atkGrowth: 3,
      subject: "jp", specialName: "ことばの癒し", specialType: "heal_party",
      traitDesc: "HPと通常攻撃は低めだが、高速＆クイズ特技が2.35倍の魔導型！",
      specialDesc: "全体HP+70大回復＋戦闘不能の仲間をHP40%で蘇生",
      cutin: "assets/cutins/cutin_machan_heal.jpg",
      joinStage: "forest", joinLabel: "第2章『クリスタルの森』クリアで加入",
    },
    {
      id: "mackey", name: "マッキー先生", role: "弱点無視ブレイカー・賢者（文章題）",
      trait: "👓破盾", badgeCls: "brk",
      portrait: "assets/octopath_2d/octopath_mackey.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_mackey.png",
      maxHp: 125, maxMp: 65, atk: 26, spd: 1.05, skillMult: 1.65, dmgReduce: 0,
      hpGrowth: 15, atkGrowth: 4,
      subject: "math", specialName: "ちえの光", specialType: "sage_atk",
      traitDesc: "安定した中速バランス型。どんな敵のシールドも確実に削る軍師",
      specialDesc: "弱点無視でシールド2破壊＋きずな+25%",
      cutin: "assets/cutins/cutin_mackey_sage.jpg",
      joinStage: "dock", joinLabel: "第4章『古代飛空艇ドック』クリアで加入",
    },
    {
      id: "kotokappa", name: "ことかっぱ", role: "鉄壁タンク・反撃の盾（ことば・単位）",
      trait: "🛡鉄壁", badgeCls: "tank",
      portrait: "assets/octopath_2d/octopath_kotokappa.png",
      sheet: "assets/ff6_hd2d_battle/hd2d_battle_kotokappa.png",
      maxHp: 215, maxMp: 35, atk: 24, spd: 0.64, skillMult: 1.50, dmgReduce: 0.30,
      hpGrowth: 26, atkGrowth: 3,
      subject: "jp", specialName: "きゅうりガード", specialType: "guard_buff",
      traitDesc: "ゲージ最遅だが超HP＆常時ダメージ30%軽減！ 守りと反撃の要",
      specialDesc: "2回分の60%軽減ガード＋反撃カウンター付与＆攻撃",
      cutin: "assets/cutins/cutin_kotokappa_guard.jpg",
      joinStage: "sea", joinLabel: "第3章『星明かりの海辺』クリアで加入",
    }
  ];

  const STAGES = {
    meadow: {
      id: "meadow", name: "風車の草原", bg: "assets/backgrounds/bg_meadow_field.jpg",
      bgm: "battle", isBoss: false, subjectBias: "math",
      enemies: [
        { name: "かぜうさぎ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 130, atk: 15, shield: 2, weak: ["math"] },
        { name: "ハニービーナイト", sheet: "assets/monsters/monsters_nature_hd.png", idx: 3, hp: 165, atk: 18, shield: 3, weak: ["math", "jp"] },
      ]
    },
    forest: {
      id: "forest", name: "クリスタルの森", bg: "assets/backgrounds/bg_crystal_forest.jpg",
      bgm: "boss", isBoss: true, subjectBias: "jp",
      enemies: [
        { name: "キノコマジシャン", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 165, atk: 19, shield: 3, weak: ["jp"] },
        { name: "森の守護樹", sheet: "assets/monsters/bosses_hd.png", idx: 0, hp: 270, atk: 23, shield: 4, weak: ["jp", "math"] },
      ]
    },
    sea: {
      id: "sea", name: "星明かりの海辺", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss", isBoss: true, subjectBias: "math",
      enemies: [
        { name: "サンゴタートル", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, hp: 195, atk: 21, shield: 3, weak: ["math"] },
        { name: "海のリヴァイアサン", sheet: "assets/monsters/bosses_hd.png", idx: 1, hp: 310, atk: 26, shield: 4, weak: ["math"] },
      ]
    },
    sky: {
      id: "sky", name: "天空の聖域", bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss", isBoss: true, subjectBias: "jp",
      enemies: [
        { name: "クラウドウィスプ", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 215, atk: 24, shield: 3, weak: ["jp"] },
        { name: "天空機械グリフォン", sheet: "assets/monsters/bosses_hd.png", idx: 2, hp: 330, atk: 28, shield: 5, weak: ["jp", "math"] },
      ]
    },
    dock: {
      id: "dock", name: "古代飛空艇ドック", bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "ギアスライム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, hp: 200, atk: 22, shield: 3, weak: ["math"] },
        { name: "ドック守護ゴーレム", sheet: "assets/monsters/bosses_hd.png", idx: 2, hp: 320, atk: 26, shield: 4, weak: ["math", "jp"] },
      ]
    },
    ice_coral: {
      id: "ice_coral", name: "氷結の縦穴・陽だまりの珊瑚洞", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "ユキダルマナイト", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 220, atk: 24, shield: 3, weak: ["math"] },
        { name: "珊瑚の巨獣", sheet: "assets/monsters/bosses_hd.png", idx: 1, hp: 350, atk: 28, shield: 5, weak: ["math", "jp"] },
      ]
    },
    memory_vault: {
      id: "memory_vault", name: "記憶の地下書庫（旧村）", bg: "assets/backgrounds/bg_crystal_forest.jpg",
      bgm: "boss", isBoss: true, subjectBias: "jp",
      enemies: [
        { name: "ブックミミック", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 235, atk: 25, shield: 4, weak: ["jp"] },
        { name: "記憶の守護竜", sheet: "assets/monsters/bosses_hd.png", idx: 0, hp: 380, atk: 30, shield: 5, weak: ["jp", "math"] },
      ]
    },
    citadel: {
      id: "citadel", name: "クリスタル大聖堂", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 250, atk: 26, shield: 4, weak: ["math", "jp"] },
        { name: "エクリプスドラゴン", sheet: "assets/monsters/bosses_hd.png", idx: 3, hp: 480, atk: 33, shield: 6, weak: ["math", "jp"], finalBoss: true },
      ]
    },
    hidden_fork: {
      id: "hidden_fork", name: "忘れられた音叉島", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "オメガクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 270, atk: 28, shield: 4, weak: ["math", "jp"] },
        { name: "ハーモニーリヴァイアサン", sheet: "assets/monsters/bosses_hd.png", idx: 1, hp: 460, atk: 34, shield: 6, weak: ["math", "jp"] },
      ]
    },
    hidden_dojo: {
      id: "hidden_dojo", name: "伝説の知恵道場", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, subjectBias: "mix",
      enemies: [
        { name: "プリズムフェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 320, atk: 29, shield: 4, weak: ["math", "jp"] },
        { name: "レジェンド・マッキー", sheet: "assets/monsters/bosses_hd.png", idx: 2, hp: 420, atk: 32, shield: 5, weak: ["math", "jp"] },
        { name: "真ゆっこ先生（幻影）", sheet: "assets/monsters/bosses_hd.png", idx: 3, hp: 540, atk: 36, shield: 6, weak: ["math", "jp"], finalBoss: true },
      ]
    },
    // === サブクエ専用ダンジョン（全10種） ===
    sq_dng_wind: {
      id: "sq_dng_wind", name: "風車の秘密洞窟", bg: "assets/backgrounds/bg_meadow_field.jpg",
      bgm: "battle", isBoss: false, isSubDungeon: true, subjectBias: "math",
      questId: "sq_dng_q_wind", rewardGold: 180, rewardEquip: "wpn_wind_crystal",
      enemies: [
        { name: "ゲイルコウモリ", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, hp: 115, atk: 13, shield: 2, weak: ["math"] },
        { name: "風車の番人ゴブリン", sheet: "assets/monsters/monsters_field_hd.png", idx: 3, hp: 165, atk: 16, shield: 3, weak: ["math", "jp"] },
      ]
    },
    sq_dng_forge: {
      id: "sq_dng_forge", name: "炎の鍛冶場跡", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "math",
      questId: "sq_dng_q_forge", rewardGold: 360, rewardEquip: "wpn_flame_blade",
      enemies: [
        { name: "マグマスライム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, hp: 175, atk: 20, shield: 3, weak: ["jp"] },
        { name: "鍛冶場の炎騎士", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 220, atk: 23, shield: 4, weak: ["math"] },
        { name: "紅蓮の鍛冶ゴーレム", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 295, atk: 26, shield: 5, weak: ["math", "jp"] },
      ]
    },
    sq_dng_mush: {
      id: "sq_dng_mush", name: "光るキノコ迷宮", bg: "assets/backgrounds/bg_crystal_forest.jpg",
      bgm: "battle", isBoss: false, isSubDungeon: true, subjectBias: "jp",
      questId: "sq_dng_q_mush", rewardGold: 220, rewardEquip: "wpn_mush_tome",
      enemies: [
        { name: "ネオンマッシュ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, hp: 130, atk: 15, shield: 2, weak: ["jp"] },
        { name: "迷宮のキノコ賢者", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, hp: 190, atk: 18, shield: 3, weak: ["jp", "math"] },
      ]
    },
    sq_dng_star: {
      id: "sq_dng_star", name: "星詠みの古代遺跡", bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "mix",
      questId: "sq_dng_q_star", rewardGold: 600, rewardEquip: "arm_galaxy_mantle",
      enemies: [
        { name: "星屑のガーディアン", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 250, atk: 27, shield: 4, weak: ["math"] },
        { name: "アストラルグリフォン", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 280, atk: 29, shield: 4, weak: ["jp"] },
        { name: "星詠みの古代神竜", sheet: "assets/monsters/bosses_hd.png", idx: 0, hp: 410, atk: 33, shield: 6, weak: ["math", "jp"] },
      ]
    },
    sq_dng_ship: {
      id: "sq_dng_ship", name: "難破船の宝物庫", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "battle", isBoss: false, isSubDungeon: true, subjectBias: "math",
      questId: "sq_dng_q_ship", rewardGold: 260, rewardEquip: "arm_coral_shield",
      enemies: [
        { name: "深海スライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 145, atk: 17, shield: 3, weak: ["math"] },
        { name: "宝物庫の海賊甲冑", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 215, atk: 20, shield: 4, weak: ["math", "jp"] },
      ]
    },
    sq_dng_coral: {
      id: "sq_dng_coral", name: "サンゴの海底神殿", bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "jp",
      questId: "sq_dng_q_coral", rewardGold: 300, rewardEquip: "arm_pearl_robe",
      enemies: [
        { name: "サンゴウルフ", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 160, atk: 18, shield: 3, weak: ["jp"] },
        { name: "クリスタルクラゲ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, hp: 200, atk: 21, shield: 4, weak: ["math"] },
        { name: "海底神殿の真珠姫", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 260, atk: 23, shield: 4, weak: ["jp", "math"] },
      ]
    },
    sq_dng_cloud: {
      id: "sq_dng_cloud", name: "雲海の古代塔", bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "mix",
      questId: "sq_dng_q_cloud", rewardGold: 340, rewardEquip: "wpn_cloud_baton",
      enemies: [
        { name: "ストームバード", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, hp: 170, atk: 19, shield: 3, weak: ["math"] },
        { name: "雲海の魔導書", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, hp: 210, atk: 22, shield: 4, weak: ["jp"] },
        { name: "天空のタクト番人", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 280, atk: 25, shield: 5, weak: ["math", "jp"] },
      ]
    },
    sq_dng_ice: {
      id: "sq_dng_ice", name: "氷結晶の地下宮殿", bg: "assets/backgrounds/bg_crystal_forest.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "math",
      questId: "sq_dng_q_ice", rewardGold: 420, rewardEquip: "arm_silver_crystal",
      enemies: [
        { name: "フロストファング", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, hp: 195, atk: 22, shield: 3, weak: ["math"] },
        { name: "氷柱の騎士", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 240, atk: 25, shield: 4, weak: ["jp"] },
        { name: "白銀の氷晶帝", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 325, atk: 28, shield: 5, weak: ["math", "jp"] },
      ]
    },
    sq_dng_archive: {
      id: "sq_dng_archive", name: "忘れられた書庫跡", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "jp",
      questId: "sq_dng_q_archive", rewardGold: 460, rewardEquip: "wpn_sage_star_staff",
      enemies: [
        { name: "古文書の精霊", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, hp: 210, atk: 23, shield: 4, weak: ["jp"] },
        { name: "禁書ガーゴイル", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, hp: 255, atk: 26, shield: 4, weak: ["math"] },
        { name: "大書庫の星賢者", sheet: "assets/monsters/bosses_hd.png", idx: 2, hp: 350, atk: 29, shield: 5, weak: ["jp", "math"] },
      ]
    },
    sq_dng_dragon: {
      id: "sq_dng_dragon", name: "竜の牙の試練洞", bg: "assets/backgrounds/bg_final_citadel.jpg",
      bgm: "boss", isBoss: true, isSubDungeon: true, subjectBias: "mix",
      questId: "sq_dng_q_dragon", rewardGold: 550, rewardEquip: "wpn_dragon_slayer",
      enemies: [
        { name: "ドラゴニックナイト", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 240, atk: 26, shield: 4, weak: ["math"] },
        { name: "紅蓮フェニックス", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, hp: 275, atk: 28, shield: 5, weak: ["jp"] },
        { name: "試練の古竜ヴァルハラ", sheet: "assets/monsters/bosses_hd.png", idx: 1, hp: 390, atk: 32, shield: 6, weak: ["math", "jp"] },
      ]
    }
  };

  // === 武器・防具カタログ（ショップ購入品＋サブクエダンジョン限定レア装備） ===
  const EQUIP_CATALOG = {
    // === 武器（計24種：キャラ別装備対応） ===
    wpn_wood_baton: { id: "wpn_wood_baton", slot: "weapon", users: ["yukko", "mackey"], icon: "🪄", name: "きのタクト", price: 0, atk: 3, mp: 4, desc: "旅立ちの指揮棒。わずかに魔力が高まる。" },
    wpn_bronze_sword: { id: "wpn_bronze_sword", slot: "weapon", users: ["kocchan", "kotokappa"], icon: "🗡", name: "ブロンズソード", price: 80, atk: 6, desc: "扱いやすい青銅の剣。序盤の頼れる相棒。" },
    wpn_cucumber_club: { id: "wpn_cucumber_club", slot: "weapon", users: ["kotokappa"], icon: "🥒", name: "きゅうりこんぼう", price: 95, atk: 7, def: 3, hp: 10, desc: "ことかっぱ専用！ ずっしり頑丈な特製こんぼう。" },
    wpn_melody_wand: { id: "wpn_melody_wand", slot: "weapon", users: ["yukko", "machan"], icon: "🎵", name: "メロディワンド", price: 140, atk: 8, mp: 10, desc: "音符が響く魔法の杖。MPも増える。" },
    wpn_ribbon_rod: { id: "wpn_ribbon_rod", slot: "weapon", users: ["machan", "yukko"], icon: "🎀", name: "リボンロッド", price: 165, atk: 10, mp: 14, spd: 0.06, desc: "ひらひらリボンが舞う可愛らしい魔導ロッド。" },
    wpn_chalk_scepter: { id: "wpn_chalk_scepter", slot: "weapon", users: ["mackey"], icon: "📏", name: "チョークの錫杖", price: 210, atk: 14, mp: 16, desc: "マッキー先生専用！ どんな難問も解き明かす教鞭杖。" },
    wpn_crystal_sword: { id: "wpn_crystal_sword", slot: "weapon", users: ["kocchan"], icon: "⚔", name: "クリスタルソード", price: 240, atk: 15, spd: 0.08, desc: "こっちゃん専用！ 澄んだ結晶の剣。すばやさも少しアップ。" },
    wpn_wind_flute: { id: "wpn_wind_flute", slot: "weapon", users: ["yukko"], icon: "🪈", name: "疾風のフルート", price: 300, atk: 16, spd: 0.16, mp: 8, desc: "ゆっこ先生専用！ 風の力を宿す笛。行動がとても速くなる。" },
    wpn_steel_greatsword: { id: "wpn_steel_greatsword", slot: "weapon", users: ["kocchan"], icon: "🗡", name: "はがねの大剣", price: 310, atk: 22, hp: 15, desc: "こっちゃん専用！ 豪快な一撃を叩き込む重量級の大剣。" },
    wpn_kappa_halberd: { id: "wpn_kappa_halberd", slot: "weapon", users: ["kotokappa", "kocchan"], icon: "🔱", name: "河童の水槍", price: 390, atk: 24, def: 6, hp: 20, desc: "水流をまとった長い槍。攻守のバランスに優れる。" },
    wpn_holy_staff: { id: "wpn_holy_staff", slot: "weapon", users: ["machan", "mackey", "yukko"], icon: "✨", name: "せいなる音叉杖", price: 420, atk: 21, mp: 20, hp: 15, desc: "聖堂の響きを宿す杖。HPとMPを大きく補強。" },
    wpn_maestro_harp: { id: "wpn_maestro_harp", slot: "weapon", users: ["yukko"], icon: "🎻", name: "マエストロの竪琴", price: 510, atk: 24, mp: 28, spd: 0.22, desc: "ゆっこ先生専用！ 奇跡の旋律を奏でる最高峰の楽器武器。" },
    wpn_mythril_blade: { id: "wpn_mythril_blade", slot: "weapon", users: ["kocchan", "kotokappa"], icon: "⚔", name: "ミスリルブレイド", price: 560, atk: 29, def: 5, desc: "名工が鍛えた白銀の剣。攻守ともに優秀。" },
    // 武器（サブクエダンジョン限定レア）
    wpn_wind_crystal: { id: "wpn_wind_crystal", slot: "weapon", users: ["kocchan", "kotokappa"], icon: "⚔", name: "かぜのクリスタル剣", price: 0, rare: true, source: "風車の秘密洞窟", atk: 16, spd: 0.15, desc: "風の精霊が宿る秘剣。鋭く素早い一撃！" },
    wpn_mush_tome: { id: "wpn_mush_tome", slot: "weapon", users: ["machan", "mackey"], icon: "📖", name: "きのこの魔導書", price: 0, rare: true, source: "光るキノコ迷宮", atk: 18, mp: 22, desc: "光るキノコの知恵が記された不思議な魔導書。" },
    wpn_cloud_baton: { id: "wpn_cloud_baton", slot: "weapon", users: ["yukko"], icon: "🪄", name: "雲海のタクト", price: 0, rare: true, source: "雲海の古代塔", atk: 23, spd: 0.20, mp: 15, desc: "ゆっこ先生専用！ 雲の上の旋律を奏でる伝説の指揮棒。" },
    wpn_flame_blade: { id: "wpn_flame_blade", slot: "weapon", users: ["kocchan"], icon: "🔥", name: "フレイムブレイド", price: 0, rare: true, source: "炎の鍛冶場跡", atk: 27, hp: 25, desc: "こっちゃん専用！ 燃え盛る炎をまとった名工の秘宝剣。" },
    wpn_sage_star_staff: { id: "wpn_sage_star_staff", slot: "weapon", users: ["mackey", "machan"], icon: "🌟", name: "賢者の星杖", price: 0, rare: true, source: "忘れられた書庫跡", atk: 30, mp: 35, spd: 0.15, desc: "星々の知恵を極めた大賢者の秘杖。" },
    wpn_dragon_slayer: { id: "wpn_dragon_slayer", slot: "weapon", users: ["kocchan", "kotokappa"], icon: "🐉", name: "ドラゴンスレイヤー", price: 0, rare: true, source: "竜の牙の試練洞", atk: 38, hp: 35, def: 6, desc: "古竜の試練を制した者だけが振るえる最強の剣！" },
    // ご当地限定武器（5街）
    wpn_harbor_anchor: { id: "wpn_harbor_anchor", slot: "weapon", users: ["kotokappa", "kocchan"], icon: "⚓", name: "港町の錨ソード", price: 190, townOnly: "town", townName: "港町せづラボ", atk: 13, def: 4, desc: "港町せづラボ限定。潮風を斬る頼もしい錨剣。" },
    wpn_emerald_bow: { id: "wpn_emerald_bow", slot: "weapon", users: ["yukko", "machan"], icon: "🍃", name: "エメラルドの弦弓", price: 270, townOnly: "town_forest", townName: "木漏れ日の宿場町", atk: 16, spd: 0.14, desc: "木漏れ日の宿場町限定。森の風をまとう速射弓。" },
    wpn_cloud_wrench: { id: "wpn_cloud_wrench", slot: "weapon", users: ["kotokappa", "mackey"], icon: "🔧", name: "雲海技師のスパナ杖", price: 350, townOnly: "town_mountain", townName: "雲海峠の関所村", atk: 20, mp: 18, desc: "雲海峠の関所村限定。飛空艇技師が鍛えた魔導工具。" },
    wpn_coral_trident: { id: "wpn_coral_trident", slot: "weapon", users: ["kotokappa", "kocchan"], icon: "🔱", name: "サンゴの三叉槍", price: 330, townOnly: "town_coral", townName: "サンゴの漁村", atk: 22, hp: 20, desc: "サンゴの漁村限定。美しい赤サンゴで飾られた海神の槍。" },
    wpn_memory_quill: { id: "wpn_memory_quill", slot: "weapon", users: ["mackey", "machan"], icon: "🪶", name: "旧村の記憶ペン杖", price: 490, townOnly: "town_old_village", townName: "せづラボ旧村", atk: 27, mp: 30, desc: "せづラボ旧村限定。古の知恵が込められた伝説の羽ペン杖。" },

    // === 防具（計18種：キャラ別装備対応） ===
    arm_travel_cloak: { id: "arm_travel_cloak", slot: "armor", users: ["yukko", "kocchan", "machan", "mackey", "kotokappa"], icon: "🧥", name: "たびびとのマント", price: 0, def: 3, hp: 10, desc: "軽くて丈夫な全員装備できる冒険者の基本マント。" },
    arm_leather_vest: { id: "arm_leather_vest", slot: "armor", users: ["kocchan", "kotokappa"], icon: "🦺", name: "レザーベスト", price: 70, def: 6, hp: 15, desc: "しなやかな革の防具。前衛キャラのダメージを軽減。" },
    arm_musician_robe: { id: "arm_musician_robe", slot: "armor", users: ["yukko", "machan", "mackey"], icon: "👘", name: "楽士のローブ", price: 150, def: 9, hp: 20, mp: 12, desc: "音をまとう美しいローブ。魔導・指揮系キャラの魔力を高める。" },
    arm_kappa_shell_armor: { id: "arm_kappa_shell_armor", slot: "armor", users: ["kotokappa"], icon: "🐢", name: "かっぱの甲羅よろい", price: 180, def: 13, hp: 35, desc: "ことかっぱ専用！ 硬い甲羅をさらに鍛え上げた鉄壁防具。" },
    arm_healer_veil: { id: "arm_healer_veil", slot: "armor", users: ["machan"], icon: "🌸", name: "癒しのヴェール", price: 230, def: 12, mp: 22, hp: 20, desc: "まーちゃん専用！ やさしい光で魔力を高める癒しの衣。" },
    arm_silver_mail: { id: "arm_silver_mail", slot: "armor", users: ["kocchan", "kotokappa"], icon: "🛡", name: "シルバーメイル", price: 260, def: 14, hp: 35, desc: "銀色に輝く軽鎧。大きなダメージを防ぐ。" },
    arm_sage_coat: { id: "arm_sage_coat", slot: "armor", users: ["mackey", "yukko"], icon: "🧥", name: "賢者のロングコート", price: 320, def: 16, mp: 24, hp: 25, desc: "知的な風格がただよう軍師・指揮者向けの高級コート。" },
    arm_spirit_dress: { id: "arm_spirit_dress", slot: "armor", users: ["yukko", "machan"], icon: "👗", name: "精霊のドレス", price: 380, def: 18, mp: 20, spd: 0.12, desc: "精霊の加護で素早く動ける軽やかな礼装。" },
    arm_knight_plate: { id: "arm_knight_plate", slot: "armor", users: ["kocchan", "kotokappa"], icon: "🛡", name: "紅蓮の騎士プレート", price: 440, def: 21, hp: 48, atk: 4, desc: "闘志が燃え上がる紅の重鎧。防御と攻撃を両立！" },
    arm_conductor_coat: { id: "arm_conductor_coat", slot: "armor", users: ["yukko"], icon: "🎼", name: "指揮者の燕尾服", price: 480, def: 22, mp: 28, spd: 0.18, desc: "ゆっこ先生専用！ 華麗な身のこなしを生む最高級礼服。" },
    arm_royal_armor: { id: "arm_royal_armor", slot: "armor", users: ["kocchan", "kotokappa"], icon: "🛡", name: "王国の聖騎士鎧", price: 520, def: 25, hp: 55, desc: "聖騎士に伝わる重厚な名鎧。" },
    // 防具（サブクエダンジョン限定レア）
    arm_coral_shield: { id: "arm_coral_shield", slot: "armor", users: ["kotokappa", "kocchan"], icon: "🛡", name: "星潮のサンゴ盾", price: 0, rare: true, source: "難破船の宝物庫", def: 17, hp: 42, desc: "星潮の海で磨かれた堅牢なサンゴの大盾。" },
    arm_pearl_robe: { id: "arm_pearl_robe", slot: "armor", users: ["machan", "mackey", "yukko"], icon: "👗", name: "パールシェルローブ", price: 0, rare: true, source: "サンゴの海底神殿", def: 19, hp: 30, mp: 25, desc: "真珠の輝きが魔物を鎮める海底神殿の秘衣。" },
    arm_silver_crystal: { id: "arm_silver_crystal", slot: "armor", users: ["kocchan", "kotokappa"], icon: "❄", name: "白銀のクリスタル鎧", price: 0, rare: true, source: "氷結晶の地下宮殿", def: 26, hp: 65, spd: 0.10, desc: "凍てつく光で守る白銀の伝説鎧。" },
    arm_galaxy_mantle: { id: "arm_galaxy_mantle", slot: "armor", users: ["yukko", "machan", "mackey"], icon: "🌌", name: "銀河のハーモニーマント", price: 0, rare: true, source: "星詠みの古代遺跡", def: 32, hp: 80, mp: 35, spd: 0.20, desc: "銀河の調和をまとう最強の奇跡防具！" },
    // ご当地限定防具（3街）
    arm_star_surf_cape: { id: "arm_star_surf_cape", slot: "armor", users: ["kocchan", "yukko"], icon: "🌊", name: "星潮の波乗りケープ", price: 290, townOnly: "town_sea", townName: "星降る港町", def: 15, hp: 35, spd: 0.10, desc: "星降る港町限定。星明かりがきらめく軽いマント。" },
    arm_aria_wings: { id: "arm_aria_wings", slot: "armor", users: ["yukko", "machan"], icon: "🪽", name: "アリアの天使羽衣", price: 460, townOnly: "town_sky", townName: "浮遊都市アリア", def: 21, mp: 26, spd: 0.16, desc: "浮遊都市アリア限定。雲の上を舞うように軽やかな羽衣。" },
    arm_onsen_yukata: { id: "arm_onsen_yukata", slot: "armor", users: ["yukko", "kocchan", "machan", "mackey", "kotokappa"], icon: "♨️", name: "白銀温泉の癒し羽織", price: 410, townOnly: "town_snow", townName: "白銀の温泉村", def: 19, hp: 55, desc: "白銀の温泉村限定。全員装備でき、体力が大きく伸びる。" },
  };

  // === 消費アイテムカタログ（全13種・基本は単体回復／全体回復＆全体復活は非売品の貴重品） ===
  const ITEM_CATALOG = {
    itm_potion: { id: "itm_potion", icon: "🍎", name: "げんきリンゴジュース", price: 40, target: "single", desc: "仲間1人の HP を +80 回復する。" },
    itm_melon_pan: { id: "itm_melon_pan", icon: "🥐", name: "焼きたてメロンパン", price: 90, target: "single", desc: "仲間1人の HP を +180 大回復する！" },
    itm_ether: { id: "itm_ether", icon: "🍵", name: "ほっこりミント茶", price: 55, target: "single", desc: "仲間1人の MP を +30 回復する。" },
    itm_melody_honey: { id: "itm_melody_honey", icon: "🍯", name: "音符のはちみつシロップ", price: 110, target: "single", desc: "仲間1人の MP を +70 大回復する！" },
    itm_revive_bell: { id: "itm_revive_bell", icon: "🔔", name: "めざめのチャイム", price: 110, target: "single_ko", desc: "倒れた仲間1人を HP50% で復活させる！" },
    itm_bento: { id: "itm_bento", icon: "🍱", name: "ゆっこ特製おべんとう", price: 0, rareItem: true, source: "宝箱・今日の挑戦", desc: "【貴重・全体】パーティ全員の HP・MP を まんたんにする幻の豪華弁当！" },
    itm_miracle_chorus: { id: "itm_miracle_chorus", icon: "🌟", name: "きせきの大合唱オルゴール", price: 0, rareItem: true, source: "宝箱・今日の挑戦", desc: "【超貴重・全体】倒れた仲間全員を復活させ、全員の HP・MP を全回復する秘宝！" },
    itm_candy: { id: "itm_candy", icon: "🍬", name: "きずなキャンディ", price: 90, desc: "きずなゲージを +35% アップする！" },
    itm_cucumber_pickles: { id: "itm_cucumber_pickles", icon: "🥒", name: "かりかりきゅうり漬", price: 85, battleOnly: true, desc: "【バトル用】反撃ガードを2回ぶん付与！ 敵の攻撃を軽減＆反撃！" },
    itm_tempo_metronome: { id: "itm_tempo_metronome", icon: "⏱", name: "テンポのメトロノーム", price: 95, battleOnly: true, desc: "【バトル用】味方全員のATBゲージを +55 進めて一気に行動！" },
    itm_hint_scroll: { id: "itm_hint_scroll", icon: "📜", name: "ひらめきノート", price: 75, battleOnly: true, desc: "【バトル用】敵のシールドを即座に1破壊＆次ターン攻撃力UP！" },
    itm_chalk_bomb: { id: "itm_chalk_bomb", icon: "💥", name: "チョークの閃光玉", price: 110, battleOnly: true, desc: "【バトル用】敵に 95 の固定ダメージ＆シールドを1削る！" },
    itm_lullaby_box: { id: "itm_lullaby_box", icon: "🎵", name: "こもりうたオルゴール", price: 130, battleOnly: true, desc: "【バトル用】敵のATBゲージを0に戻し、大技チャージも1ターン遅延！" },
  };

  function pickRandomConsumableId() {
    const all = Object.values(ITEM_CATALOG);
    const rares = all.filter(it => it.rareItem);
    const normals = all.filter(it => !it.rareItem);
    const pool = (rares.length > 0 && Math.random() < 0.14) ? rares : normals;
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  const FORGE_COSTS = [120, 240, 420]; // +1, +2, +3

  // === 街に遊びに来る改心魔物（全8町の広場安全座標 (16,14) / (20,14)） ===
  const TOWN_REDEEMED_VISITORS = {
    town: [{ stage: "meadow", name: "かぜうさぎ", goodSheet: "assets/monsters/monsters_nature_hd.png", idx: 0, x: 16, y: 14, lines: ["「ぴょん♪ 風車の草原ではありがとう！ 港町の風がきもちいいよ〜♪」", "「元気のおすそわけ！ きずなゲージが少しアップしたよ！」"] }],
    town_forest: [{ stage: "forest", name: "森の守護樹", goodSheet: "assets/monsters/bosses_hd_good.png", idx: 0, x: 16, y: 14, lines: ["「やさしい言葉を思い出させてくれてありがとう♪ 森の宿場町のみんなと仲直りしたよ！」", "「森のめぐみをどうぞ！ パーティのHPが少し回復したよ！」"] }],
    town_sea: [{ stage: "sea", name: "サンゴタートル", goodSheet: "assets/monsters/monsters_nature_hd.png", idx: 2, x: 16, y: 14, lines: ["「のんびり港町にあそびに来たよ〜♪ 星降る海はやっぱり最高だね！」", "「お礼にきずなパワーを分けてあげるよ！」"] }],
    town_mountain: [{ stage: "dock", name: "ギアスライム", goodSheet: "assets/monsters/monsters_dungeon_hd_good.png", idx: 0, x: 16, y: 14, lines: ["「ぷるぷる♪ 飛空艇の整備をお手伝いしてるんだ！ ありがとう！」", "「ピカピカの元気パワーをどうぞ♪」"] }],
    town_sky: [{ stage: "sky", name: "クラウドウィスプ", goodSheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, x: 16, y: 14, lines: ["「ふわふわ〜♪ 浮遊都市アリアに音楽が戻ってうれしいな！」", "「雲の上のメロディで みんなを応援するよ♪」"] }],
    town_snow: [{ stage: "ice_coral", name: "ユキダルマナイト", goodSheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, x: 16, y: 14, lines: ["「温泉村に遊びに来たよ！ 心がぽかぽかして溶けそうなくらい嬉しいな♪」", "「あたたかい応援パワーを贈るよ！」"] }],
    town_coral: [{ stage: "sea", name: "海のリヴァイアサン", goodSheet: "assets/monsters/bosses_hd_good.png", idx: 1, x: 20, y: 14, lines: ["「穏やかな海のテンポを取り戻してくれた礼を言いに来たぞ♪」", "「海原の加護を授けよう！ きずなパワーが満ちていく！」"] }],
    town_old_village: [{ stage: "memory_vault", name: "ブックミミック", goodSheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, x: 16, y: 14, lines: ["「本を読む楽しさを思い出したよ〜♪ 旧村の図書係になったんだ！」", "「知恵のひらめきパワーをプレゼント♪」"] }],
  };

  // === 称号・実績バッジ（全12種） ===
  const TITLES_DEF = [
    { id: "t_start", name: "🌱 はじまりの冒険者", cond: "冒険をスタートする", check: () => true },
    { id: "t_combo5", name: "🔥 ひらめき連撃", cond: "5連続正解を達成する", check: (s) => (s.studyStats?.maxCombo || 0) >= 5 },
    { id: "t_combo10", name: "👑 ひらめきマスター", cond: "10連続正解を達成する", check: (s) => (s.studyStats?.maxCombo || 0) >= 10 },
    { id: "t_just5", name: "⚡ 光速の賢者", cond: "ジャスト回答を5回決める", check: (s) => (s.studyStats?.justCount || 0) >= 5 },
    { id: "t_buddy", name: "🤝 魔物のともだち", cond: "魔物を5種類以上改心させる", check: (s) => Object.keys(s.defeatedMonsters || {}).length >= 5 },
    { id: "t_forge", name: "🔨 名工の相棒", cond: "装備を+3まで鍛える", check: (s) => Object.values(s.equipLevels || {}).some(v => v >= 3) },
    { id: "t_ship", name: "⛵ 七つの海の航海士", cond: "マイ帆船『メロディ号』を入手", check: (s) => !!s.hasShip },
    { id: "t_airship", name: "🚀 大空のパイロット", cond: "飛空艇『ファルコン号』を入手", check: (s) => !!s.hasAirship },
    { id: "t_daily", name: "📅 毎日コツコツ名人", cond: "今日のデイリー挑戦をクリア", check: (s) => (s.dailyStreak || 0) >= 1 },
    { id: "t_rare", name: "💎 レア装備ハンター", cond: "レア装備を3個以上入手する", check: (s) => Object.entries(EQUIP_CATALOG).filter(([id, it]) => it.rare && (s.inventory?.[id] || 0) > 0).length >= 3 },
    { id: "t_night", name: "🌙 夜空の探検家", cond: "夜のフィールドでキラキラを見つける", check: (s) => (s.studyStats?.nightFound || 0) >= 1 },
    { id: "t_hero", name: "🌟 世界を救うメロディ", cond: "最終章『クリスタル大聖堂』をクリア", check: (s) => (s.cleared || []).includes("citadel") },
  ];

  // デフォルトセーブ
  function defaultSave() {
    return {
      grade: 1,
      level: 1,
      exp: 0,
      cleared: [],
      recruited: ["yukko"],
      hasShip: false,
      hasAirship: false,
      flags: {
        visitedPortIntro: false,
        talkedShipwright: false,
        windRestored: false,
        shipTimberObtained: false,
        shipTrialPassed: false,
        shipBossDefeated: false,
        shipObtained: false,
        shipFromJumon: false,
        forestRestored: false,
        seaRestored: false,
        talkedAirshipEng: false,
        dockCoreObtained: false,
        airshipWingObtained: false,
        airshipQuizPassed: false,
        airshipTrialBattleWon: false,
        airshipObtained: false,
        airshipFromJumon: false,
        skyRestored: false,
        silverRestored: false,
        scoreObtained: false,
        citadelSealBroken: false,
        epilogueCleared: false,
        festivalCelebrated: false,
        unlockedEastContinent: false,
        unlockedSWContinent: false,
        unlockedCoralIsland: false,
        unlockedNWContinent: false,
        unlockedNEContinent: false,
        unlockedMemoryIsland: false,
        unlockedHiddenFork: false,
        unlockedHiddenDojo: false,
        visitedContinents: ["はじまりの風大陸"],
        seenShrines: [],
      },
      openedChests: [],
      visitedTowns: ["town"],
      seenTownEvents: [],
      collectedSparkles: [],
      foundWonders: [],
      exploredFog: [],
      defeatedMonsters: {},
      seenPrologue: false,
      acceptedQuests: [],
      completedQuests: [],
      autoSpeak: true,
      bond: 30,
      combo: 0,
      gold: 120,
      inventory: { wpn_wood_baton: 2, arm_travel_cloak: 2 },
      items: { itm_potion: 2, itm_ether: 1 },
      equipLevels: {},
      buddyMonster: null,
      activeTitle: "t_start",
      unlockedTitles: ["t_start"],
      dailyDoneDate: "",
      dailyStreak: 0,
      playerName: "",
      hiraganaMode: true,
      teacherConfig: {
        passcode: "1234",
        subjectMode: "mix",
        tierMode: 0,
        battleDiff: "normal",
        customQuestions: [],
      },
      studyStats: { mathTotal: 0, mathCorrect: 0, jpTotal: 0, jpCorrect: 0, justCount: 0, maxCombo: 0, reviewCleared: 0, nightFound: 0 },
      equipped: {
        yukko: { weapon: "wpn_wood_baton", armor: "arm_travel_cloak" },
        kocchan: { weapon: null, armor: null },
        machan: { weapon: null, armor: null },
        mackey: { weapon: null, armor: null },
        kotokappa: { weapon: null, armor: null },
      },
      missed: [], // {id, q, choices, ans, hint, explain, speak, subject}
      hp: PARTY_DEF.map(p => p.maxHp),
      mp: PARTY_DEF.map(p => p.maxMp),
    };
  }

  function ensureEquipSave(s) {
    if (typeof s.gold !== "number" || Number.isNaN(s.gold)) s.gold = 120;
    if (!s.inventory || typeof s.inventory !== "object") {
      s.inventory = { wpn_wood_baton: 2, arm_travel_cloak: 2 };
    }
    if (!s.items || typeof s.items !== "object") {
      s.items = { itm_potion: 2, itm_ether: 1 };
    }
    if (!s.equipLevels || typeof s.equipLevels !== "object") s.equipLevels = {};
    if (!s.studyStats || typeof s.studyStats !== "object") {
      s.studyStats = { mathTotal: 0, mathCorrect: 0, jpTotal: 0, jpCorrect: 0, justCount: 0, maxCombo: 0, reviewCleared: 0, nightFound: 0 };
    }
    if (!Array.isArray(s.unlockedTitles)) s.unlockedTitles = ["t_start"];
    if (!s.activeTitle) s.activeTitle = "t_start";
    if (typeof s.dailyStreak !== "number") s.dailyStreak = 0;
    if (typeof s.dailyDoneDate !== "string") s.dailyDoneDate = "";
    if (!s.equipped || typeof s.equipped !== "object") {
      s.equipped = {};
    }
    PARTY_DEF.forEach(p => {
      if (!s.equipped[p.id] || typeof s.equipped[p.id] !== "object") {
        s.equipped[p.id] = {
          weapon: p.id === "yukko" ? "wpn_wood_baton" : null,
          armor: p.id === "yukko" ? "arm_travel_cloak" : null,
        };
      }
      // キャラ別装備ルールに合わない装備が旧セーブに残っていれば安全に外す（所持品は維持）
      ["weapon", "armor"].forEach(slot => {
        const eid = s.equipped[p.id][slot];
        if (eid && EQUIP_CATALOG[eid] && !canHeroEquip(p.id, EQUIP_CATALOG[eid])) {
          s.equipped[p.id][slot] = null;
        }
      });
    });
  }

  function canHeroEquip(heroId, it) {
    if (!it) return true;
    if (!Array.isArray(it.users) || it.users.length === 0) return true;
    return it.users.includes(heroId);
  }

  function formatEquipUsers(it) {
    if (!it || !Array.isArray(it.users) || it.users.length === 0 || it.users.length >= PARTY_DEF.length) {
      return "全員装備可";
    }
    return it.users.map(uid => {
      const p = PARTY_DEF.find(x => x.id === uid);
      return p ? p.name.replace("先生", "") : uid;
    }).join("・");
  }

  function getEquipForgeLv(itemId) {
    return (save && save.equipLevels && save.equipLevels[itemId]) || 0;
  }

  function getEquipDisplayName(it) {
    if (!it) return "";
    const lv = getEquipForgeLv(it.id);
    return lv > 0 ? `${it.name} +${lv}` : it.name;
  }

  function getScaledEquipItem(it) {
    if (!it) return null;
    const lv = getEquipForgeLv(it.id);
    const mult = 1 + lv * 0.2;
    return {
      ...it,
      atk: it.atk ? Math.round(it.atk * mult) : 0,
      def: it.def ? Math.round(it.def * mult) : 0,
      hp: it.hp ? Math.round(it.hp * mult) : 0,
      mp: it.mp ? Math.round(it.mp * mult) : 0,
      spd: it.spd ? Number((it.spd * mult).toFixed(2)) : 0,
    };
  }

  function addEquipToInventory(itemId, count = 1) {
    if (!itemId || !EQUIP_CATALOG[itemId]) return;
    ensureEquipSave(save);
    save.inventory[itemId] = (save.inventory[itemId] || 0) + count;
  }

  function getEquippedCount(itemId) {
    ensureEquipSave(save);
    let used = 0;
    PARTY_DEF.forEach(p => {
      const eq = save.equipped[p.id];
      if (!eq) return;
      if (eq.weapon === itemId) used++;
      if (eq.armor === itemId) used++;
    });
    return used;
  }

  function getEquipBonus(idx) {
    const p = PARTY_DEF[idx];
    const bonus = { hp: 0, mp: 0, atk: 0, def: 0, spd: 0 };
    if (!p || !save || !save.equipped) return bonus;
    const eq = save.equipped[p.id];
    if (!eq) return bonus;
    [eq.weapon, eq.armor].forEach(id => {
      const raw = id && EQUIP_CATALOG[id];
      if (!raw) return;
      const it = getScaledEquipItem(raw);
      bonus.hp += it.hp || 0;
      bonus.mp += it.mp || 0;
      bonus.atk += it.atk || 0;
      bonus.def += it.def || 0;
      bonus.spd += it.spd || 0;
    });
    return bonus;
  }

  function syncRecruitedFromCleared(s) {
    if (!Array.isArray(s.recruited)) s.recruited = ["yukko"];
    if (!s.recruited.includes("yukko")) s.recruited.unshift("yukko");
    if (!Array.isArray(s.visitedTowns)) s.visitedTowns = ["town"];
    if (!s.visitedTowns.includes("town")) s.visitedTowns.unshift("town");
    if (!Array.isArray(s.collectedSparkles)) s.collectedSparkles = [];
    if (!Array.isArray(s.foundWonders)) s.foundWonders = [];
    if (!Array.isArray(s.exploredFog)) s.exploredFog = [];
    if (!s.defeatedMonsters || typeof s.defeatedMonsters !== "object") s.defeatedMonsters = {};
    ensureEquipSave(s);
    const cleared = Array.isArray(s.cleared) ? s.cleared : [];
    PARTY_DEF.forEach(p => {
      if (p.joinStage && cleared.includes(p.joinStage) && !s.recruited.includes(p.id)) {
        s.recruited.push(p.id);
      }
    });
    if (!s.flags || typeof s.flags !== "object") s.flags = {};
    if (!Array.isArray(s.flags.seenShrines)) s.flags.seenShrines = [];
    if (!Array.isArray(s.seenTownEvents)) s.seenTownEvents = [];
    if (cleared.includes("meadow")) s.flags.windRestored = true;
    if (cleared.includes("sq_dng_wind")) s.flags.shipTimberObtained = true;
    // 旧バージョン（第1章クリアだけで船を入手できた時代）のセーブで第2章未到達＆港ボス未撃破なら、
    // じゅもん読込を除き未入手状態へ整理して新3段階イベントを体験できるようにする
    const validShipState = cleared.includes("forest") || !!s.flags.shipBossDefeated || !!s.flags.shipFromJumon;
    if ((s.hasShip || s.flags.shipObtained) && validShipState) {
      s.hasShip = true;
      s.flags.talkedShipwright = true;
      s.flags.shipTimberObtained = true;
      s.flags.shipTrialPassed = true;
      s.flags.shipBossDefeated = true;
      s.flags.shipObtained = true;
    } else {
      s.hasShip = false;
      s.flags.shipObtained = false;
    }
    if (cleared.includes("forest")) s.flags.forestRestored = true;
    if (cleared.includes("sea")) s.flags.seaRestored = true;
    if (cleared.includes("dock")) s.flags.dockCoreObtained = true;
    if (cleared.includes("sq_dng_cloud")) s.flags.airshipWingObtained = true;
    // 旧バージョン（第4章クリアだけで飛空艇を入手できた時代）のセーブで第5章未到達＆試運転バトル未勝利なら、
    // じゅもん読込を除き未入手へ整理して新3段階イベントを体験できるようにする
    const validAirshipState = cleared.includes("sky") || !!s.flags.airshipTrialBattleWon || !!s.flags.airshipFromJumon;
    if ((s.hasAirship || s.flags.airshipObtained) && validAirshipState) {
      s.hasAirship = true;
      s.flags.talkedAirshipEng = true;
      s.flags.airshipWingObtained = true;
      s.flags.airshipObtained = true;
      s.flags.airshipQuizPassed = true;
      s.flags.airshipTrialBattleWon = true;
    } else {
      s.hasAirship = false;
      s.flags.airshipObtained = false;
    }
    if (cleared.includes("sky")) s.flags.skyRestored = true;
    if (cleared.includes("ice_coral")) s.flags.silverRestored = true;
    if (cleared.includes("memory_vault")) s.flags.scoreObtained = true;
    if (cleared.includes("sky") && cleared.includes("ice_coral") && cleared.includes("memory_vault")) {
      s.flags.citadelSealBroken = true;
    }
    if (cleared.includes("citadel")) s.flags.epilogueCleared = true;

    // 各新大陸・離島の解禁フラグを正式進行フラグと完全同期
    const shipReady = !!(s.hasShip && s.flags.shipObtained);
    const airshipReady = !!(s.hasAirship && s.flags.airshipObtained);
    s.flags.unlockedEastContinent = shipReady;
    s.flags.unlockedSWContinent = shipReady && (cleared.includes("forest") || !!s.flags.forestRestored);
    s.flags.unlockedCoralIsland = shipReady && (cleared.includes("forest") || !!s.flags.forestRestored);
    s.flags.unlockedNWContinent = shipReady && (cleared.includes("sea") || !!s.flags.seaRestored);
    s.flags.unlockedNEContinent = airshipReady && (cleared.includes("sky") || !!s.flags.skyRestored);
    s.flags.unlockedMemoryIsland = airshipReady && (cleared.includes("ice_coral") || !!s.flags.silverRestored);
    s.flags.unlockedHiddenFork = airshipReady && (cleared.includes("citadel") || !!s.flags.epilogueCleared);
    s.flags.unlockedHiddenDojo = airshipReady && (cleared.includes("citadel") || !!s.flags.epilogueCleared);
    if (!Array.isArray(s.flags.visitedContinents)) s.flags.visitedContinents = ["はじまりの風大陸"];
    if (!s.flags.visitedContinents.includes("はじまりの風大陸")) s.flags.visitedContinents.unshift("はじまりの風大陸");
    return s;
  }

  /** イベント達成済みでマイ帆船を正式所持しているか判定 */
  function isShipOwned() {
    return !!(save && save.hasShip && save.flags && save.flags.shipObtained);
  }

  /** イベント達成済みで飛空艇を正式所持しているか判定 */
  function isAirshipOwned() {
    return !!(save && save.hasAirship && save.flags && save.flags.airshipObtained);
  }

  /** 新大陸・離島ごとの渡航／上陸解禁ルール定義（海路・空路・定期船で完全統一） */
  const CONTINENT_GATE_RULES = {
    "はじまりの風大陸": {
      flagKey: null,
      check: () => true,
      reason: ""
    },
    "エメラルド大樹大陸": {
      flagKey: "unlockedEastContinent",
      check: () => isShipOwned(),
      reason: "東海峡に激しい向かい風が吹いている！ 港町せづラボの『🔨 造船所の親方』の3段階船づくりイベントを達成してマイ帆船『メロディ号』を入手すると渡れるようになる！"
    },
    "サンゴの楽園島": {
      flagKey: "unlockedCoralIsland",
      check: () => !!(save.flags && save.flags.unlockedCoralIsland) || (isShipOwned() && (save.cleared || []).includes("forest")),
      reason: "濃い潮霧がサンゴ島を包んでいて接岸できない！ 第2章『クリスタルの森』をクリアして『森の音色』を取り戻すと、南のサンゴ島への海霧が晴れるぞ！"
    },
    "星潮の南西大陸": {
      flagKey: "unlockedSWContinent",
      check: () => !!(save.flags && save.flags.unlockedSWContinent) || (isShipOwned() && (save.cleared || []).includes("forest")),
      reason: "荒れ狂う海流が南西大陸の海岸をふさいでいる！ まずは東大陸の第2章『クリスタルの森』をクリアして『森の音色』を取り戻そう！"
    },
    "雲海と翼の北西大陸": {
      flagKey: "unlockedNWContinent",
      check: () => !!(save.flags && save.flags.unlockedNWContinent) || (isShipOwned() && (save.cleared || []).includes("sea")),
      reason: "渦潮と暗雲が北西大陸の岸辺を閉ざしている！ 南西大陸の第3章『星明かりの海辺』をクリアして『海のテンポ』を取り戻すと航路が開かれるぞ！"
    },
    "白銀と聖堂の北東大陸": {
      flagKey: "unlockedNEContinent",
      check: () => !!(save.flags && save.flags.unlockedNEContinent) || (isAirshipOwned() && (save.cleared || []).includes("sky")),
      reason: "猛吹雪の結界が北東大陸を覆っていて上陸・着陸できない！ 飛空艇『メロディ・ファルコン号』を入手し、第5章『天空の聖域』をクリアして鐘の音を響かせよう！"
    },
    "記憶の秘境島": {
      flagKey: "unlockedMemoryIsland",
      check: () => !!(save.flags && save.flags.unlockedMemoryIsland) || (isAirshipOwned() && (save.cleared || []).includes("ice_coral")),
      reason: "記憶の深い霧が西の秘境島を閉ざしている！ 北東大陸の第6章『氷結と珊瑚の洞』をクリアして『白銀の音色』を目覚めさせると、せづラボ旧村への霧が晴れるぞ！"
    },
    "忘れられた音叉島": {
      flagKey: "unlockedHiddenFork",
      check: () => !!(save.flags && save.flags.unlockedHiddenFork) || (isAirshipOwned() && (save.cleared || []).includes("citadel")),
      reason: "古代調律師の強い結界が離島を守っている！ 最終章『クリスタル大聖堂』をクリアすると結界が解かれ、最南東の離島『忘れられた音叉島』へ上陸できるぞ！"
    },
    "古の森島（飛空艇専用）": {
      flagKey: "unlockedHiddenDojo",
      check: () => !!(save.flags && save.flags.unlockedHiddenDojo) || (isAirshipOwned() && (save.cleared || []).includes("citadel")),
      reason: "伝説の知恵道場を守る光の結界が張られている！ 最終章『クリスタル大聖堂』をクリアすると挑戦状が届き、古の森島へ着陸できるようになるぞ！"
    }
  };

  /** 指定大陸が解禁済みか判定（先生設定の全章フリー解放ON時は常に解禁） */
  function isContinentUnlocked(continentName) {
    if (!continentName) return true;
    if (save.teacherConfig && save.teacherConfig.unlockAllChapters) return true;
    const rule = CONTINENT_GATE_RULES[continentName];
    if (!rule) return true;
    return !!rule.check();
  }

  /** 大陸への上陸・着陸可否とロック理由を返す */
  function checkContinentAccessByName(continentName) {
    if (!continentName || isContinentUnlocked(continentName)) return { ok: true, continentName: continentName || "" };
    const rule = CONTINENT_GATE_RULES[continentName];
    return {
      ok: false,
      continentName,
      reason: (rule && rule.reason) || `${continentName} はまだ結界に閉ざされている！`
    };
  }

  /** 解禁済み大陸の数を集計（全9大陸・島） */
  function countUnlockedContinents() {
    const names = Object.keys(CONTINENT_GATE_RULES);
    return { unlocked: names.filter(n => isContinentUnlocked(n)).length, total: names.length };
  }

  function getNextEventGuide() {
    const fl = save.flags || {};
    const c = save.cleared || [];
    const hasWind = !!(fl.windRestored || c.includes("meadow"));
    const hasTimber = !!(fl.shipTimberObtained || c.includes("sq_dng_wind"));
    if (!hasWind) return "📌 第1章『風車の草原』でこっちゃんを助け風結晶を入手しよう";
    if (!isShipOwned()) {
      if (!fl.talkedShipwright) return "⛵ 港町せづラボの『造船所の親方』に会って船づくりの依頼を聞こう！";
      if (!hasTimber) return "🪵 北西の『🕳 風車の秘密洞窟（172,168）』で『伝説の船材』を入手しよう！";
      if (!fl.shipTrialPassed) return "⛵ 港町せづラボの『造船所の親方』に2つの素材を届け、航海士テストに挑もう！";
      return "🐙 港町の『造船所の親方』のもとで『入り江の大クラーケン』を倒し船を進水させよう！";
    }
    if (!c.includes("forest")) return "📌 船で東大陸へ！第2章『クリスタルの森』でまーちゃんを探そう";
    if (!c.includes("sea")) return "📌 南西大陸へ！第3章『星明かりの海辺』でことかっぱと合流";
    if (!fl.dockCoreObtained && !c.includes("dock")) return "📌 北西大陸へ！第4章『古代飛空艇ドック』でマッキー先生＆コア入手";
    if (!isAirshipOwned()) {
      const hasWing = !!(fl.airshipWingObtained || c.includes("sq_dng_cloud"));
      if (!fl.talkedAirshipEng) return "🚀 雲海峠の関所村の『飛空艇技師長』に会って飛空艇復活の依頼を聞こう！";
      if (!hasWing) return "🪶 北西大陸の西『☁ 雲海の古代塔（67,86）』で『白銀の翼パーツ』を入手しよう！";
      if (!fl.airshipQuizPassed) return "🚀 雲海峠の関所村の『飛空艇技師長』に2つの部品を届け、起動テストに挑もう！";
      return "🤖 雲海峠の『飛空艇技師長』のもとで『ファルコン防衛機』に勝ち、飛空艇を入手しよう！";
    }
    if (!c.includes("sky")) return "📌 飛空艇で雲の上へ！第5章『天空の聖域』で鐘の音を取り戻そう";
    if (!c.includes("ice_coral")) return "📌 北東大陸へ！第6章『氷結と珊瑚の洞』で白銀の音色を目覚めさせよう";
    if (!c.includes("memory_vault")) return "📌 西の秘境島『せづラボ旧村』の第7章『記憶の地下書庫』で楽譜を託されよう";
    if (!c.includes("citadel")) return "👑 封印解除！最終章『クリスタル大聖堂』でハルモニアに歌を届けよう！";
    if (!fl.festivalCelebrated) return "🎉 港町せづラボへ戻って『世界ちえの音楽祭』を祝おう！";
    return "🌟 世界を救った！ 隠しダンジョン2種＆全26サブクエ制覇を目指そう！";
  }

  /** 章・ダンジョンの解放判定（先生設定の全章解放ONなら常に許可） */
  function checkStageAccess(stageId) {
    if (save.teacherConfig && save.teacherConfig.unlockAllChapters) {
      return { ok: true };
    }
    const c = save.cleared || [];
    const fl = save.flags || {};
    if (STAGES[stageId] && STAGES[stageId].isSubDungeon) return { ok: true };
    if (stageId === "meadow") return { ok: true };
    if (stageId === "forest") {
      if (!c.includes("meadow") && !fl.windRestored) {
        return { ok: false, reason: "第1章『風車の草原』をクリアして『風車の風結晶』を手に入れよう！" };
      }
      if (!isShipOwned()) {
        return { ok: false, reason: "港町せづラボの『🔨 造船所の親方』の船づくりイベント（風結晶＋風車の秘密洞窟『伝説の船材』＋航海士テスト＆入り江のボス撃破）を達成してマイ帆船『メロディ号』を入手しよう！" };
      }
      return { ok: true };
    }
    if (stageId === "sea") {
      return (c.includes("forest") && isShipOwned())
        ? { ok: true }
        : { ok: false, reason: "帆船『メロディ号』を入手し、第2章『クリスタルの森』をクリアすると解放されます！" };
    }
    if (stageId === "dock") {
      return (c.includes("sea") && isShipOwned())
        ? { ok: true }
        : { ok: false, reason: "第3章『星明かりの海辺』をクリアすると解放されます！" };
    }
    if (stageId === "sky") {
      if (!c.includes("dock") && !fl.dockCoreObtained) {
        return { ok: false, reason: "第4章『古代飛空艇ドック』をクリアして『古代エンジンコア』を手に入れよう！" };
      }
      return isAirshipOwned()
        ? { ok: true }
        : { ok: false, reason: "雲海峠の関所村の『🛠 飛空艇技師長』の3段階イベント（古代エンジンコア＋雲海の古代塔『白銀の翼パーツ』＋起動テスト＆試運転バトル）を突破して飛空艇を入手しよう！" };
    }
    if (stageId === "ice_coral") {
      return (c.includes("sky") && isAirshipOwned())
        ? { ok: true }
        : { ok: false, reason: "飛空艇を入手し、第5章『天空の聖域』をクリアすると北東大陸が解禁されます！" };
    }
    if (stageId === "memory_vault") {
      return (c.includes("ice_coral") && isAirshipOwned())
        ? { ok: true }
        : { ok: false, reason: "第6章『氷結と珊瑚の洞』をクリアすると記憶の秘境島の霧が晴れます！" };
    }
    if (stageId === "citadel") {
      const need = [];
      if (!c.includes("sky")) need.push("第5章『天空の聖域』");
      if (!c.includes("ice_coral")) need.push("第6章『氷結と珊瑚の洞』");
      if (!c.includes("memory_vault")) need.push("第7章『記憶の地下書庫』");
      return (need.length === 0 || fl.citadelSealBroken)
        ? { ok: true }
        : { ok: false, reason: `強い光の結界が扉を閉ざしている！ ${need.join("・")} をクリアして結界を解こう！` };
    }
    if (stageId === "hidden_fork") {
      return (isAirshipOwned() && c.includes("citadel"))
        ? { ok: true }
        : { ok: false, reason: "最終章『クリスタル大聖堂』をクリアすると離島の結界が解かれ挑戦できます！" };
    }
    if (stageId === "hidden_dojo") {
      return c.includes("citadel")
        ? { ok: true }
        : { ok: false, reason: "最終章『クリスタル大聖堂』をクリアすると挑戦状が届き、解放されます！" };
    }
    return { ok: true };
  }

  /** ストーリー整合性を保つための動的NPCフィルタ＆代理スタッフ変換 */
  function getActiveNpcsForMap(m) {
    const raw = (m && m.npcs) || [];
    const mid = m ? m.id : "";
    const out = [];
    for (const npc of raw) {
      // 港町せづラボ広場：散り散りになった仲間4人は加入後に帰還登場
      if (mid === "town") {
        if (npc.id === "npc_kocchan" && !isRecruited("kocchan")) continue;
        if (npc.id === "npc_machan" && !isRecruited("machan")) continue;
        if (npc.id === "npc_kotokappa" && !isRecruited("kotokappa")) continue;
        if (npc.id === "npc_mackey" && !isRecruited("mackey")) continue;
      }
      // 屋内4施設：客席にいる仲間＆大王は解放後に登場、受付は未加入時は代理スタッフが担当
      if (mid === "interior_inn") {
        if (npc.id === "npc_inn_kappa" && !isRecruited("kotokappa")) continue;
        if (npc.id === "npc_inn_host" && !isRecruited("machan")) {
          out.push({
            ...npc,
            name: "宿屋の女将さん",
            villagerIdx: 7,
            portrait: "villager:7",
            lines: ["いらっしゃいませ！ まーちゃんが旅から戻るまで、わたくしが宿屋を守っていますよ。旅の疲れを癒やしていってくださいね！"],
          });
          continue;
        }
      }
      if (mid === "interior_school") {
        if (npc.id === "npc_school_kocchan" && !isRecruited("kocchan")) continue;
        if (npc.id === "npc_school_mackey" && !isRecruited("mackey")) {
          out.push({
            ...npc,
            name: "学び舎の助手さん",
            villagerIdx: 3,
            portrait: "villager:3",
            lines: ["マッキー先生は北西大陸へ調査に向かわれました！ 先生の留守中も、ここでいつでも 1年〜6年の学年設定を切り替えられますよ。"],
          });
          continue;
        }
      }
      if (mid === "interior_library") {
        if (npc.id === "npc_lib_daioh" && !(save.cleared || []).includes("memory_vault")) continue;
        if (npc.id === "npc_lib_machan" && !isRecruited("machan")) {
          out.push({
            ...npc,
            name: "図書館の司書さん",
            villagerIdx: 1,
            portrait: "villager:1",
            lines: ["まーちゃんが戻ってくるまで図書室をお預かりしています！ まちがえた問題の『ふくしゅう図鑑』やリベンジバトルはこちらからどうぞ。"],
          });
          continue;
        }
      }
      if (mid === "interior_guild") {
        if (npc.id === "npc_guild_kocchan" && !isRecruited("kocchan")) continue;
        if (npc.id === "npc_guild_kappa" && !isRecruited("kotokappa")) {
          out.push({
            ...npc,
            name: "ギルドの受付員さん",
            villagerIdx: 9,
            portrait: "villager:9",
            lines: ["ことかっぱさんは南西の海辺を守りに出発しました！ 仲間たちのプロフィールや成長記録はこちらから確認できますよ。"],
          });
          continue;
        }
      }
      // せづラボ旧村のわすれんぼう大王：進行度に応じてポートレートと前置きを自然に同期
      if (mid === "town_old_village" && npc.id === "npc_tov_king") {
        out.push({
          ...npc,
          portrait: "assets/octopath_2d/octopath_daiou.png",
        });
        continue;
      }
      out.push(npc);
    }

    // クリア後の港町せづラボ広場には、わすれんぼう大王が音楽祭ゲストとしてお祝いに登場！
    if (mid === "town" && (save.cleared || []).includes("citadel")) {
      out.push({
        id: "npc_town_festival_daiou",
        name: "わすれんぼう大王",
        x: 18,
        y: 13,
        portrait: "assets/octopath_2d/octopath_daiou.png",
        lines: [
          "わっはっは！ 世界ちえの音楽祭、最高に盛り上がっておるのう！ ハルモニアの歌声も空いっぱいに響いておるぞ！",
          "もっと腕を磨きたくなったら、離島の『忘れられた音叉島』と古の森島『伝説の知恵道場』にも ぜひ挑んでみるのじゃ！"
        ],
      });
    }
    return out;
  }

  /** 未加入キャラが到着イベント等で喋らないよう安全フィルタリング */
  function filterScriptByParty(lines) {
    const speakerToHeroId = {
      "こっちゃん": "kocchan",
      "まーちゃん": "machan",
      "ことかっぱ": "kotokappa",
      "マッキー先生": "mackey",
    };
    const filtered = (lines || []).filter(ln => {
      const hid = speakerToHeroId[ln.speaker];
      return !hid || isRecruited(hid);
    });
    return filtered.length > 0 ? filtered : (lines || []).slice(0, 1);
  }

  let currentDungeonReturn = null;

  /** ダンジョン最深部での章ボス戦突入 */
  function startStageBossBattle(stageId) {
    if (mapEngine) {
      lastMapState = { id: mapEngine.currentMapId, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
    }
    const chStory = window.SEZULABO_STORY && window.SEZULABO_STORY.chapters && window.SEZULABO_STORY.chapters[stageId];
    if (chStory && chStory.intro && !save.cleared.includes(stageId) && mapEngine) {
      mapEngine.openScript(chStory.intro, () => startBattle(stageId, false));
    } else {
      startBattle(stageId, false);
    }
  }

  /** ドラクエ風迷路ダンジョン入口へ突入 */
  function enterDungeonFlow(stageId) {
    const dngId = window.SEZULABO_DUNGEON_ENTRY && window.SEZULABO_DUNGEON_ENTRY[stageId];
    if (!dngId || !mapEngine) {
      startStageBossBattle(stageId);
      return;
    }
    const dngMap = window.SEZULABO_DUNGEON_MAPS && window.SEZULABO_DUNGEON_MAPS[dngId];
    if (dngMap && dngMap.exitTo) {
      currentDungeonReturn = { id: dngMap.exitTo.mapId || "field", x: dngMap.exitTo.x, y: dngMap.exitTo.y, dir: dngMap.exitTo.dir ?? 0 };
    } else if (mapEngine.currentMapId === "field") {
      currentDungeonReturn = { id: "field", x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
    }
    if (mapEngine.resetDungeonRun) mapEngine.resetDungeonRun(stageId);
    mapEngine.start(dngId).then(() => {
      const m = mapEngine.map;
      showMapToast(`⚔ 迷路ダンジョン『${m ? m.name : ""}』に突入！ 宝箱と最深部のボスを探そう！`);
    });
  }

  /** フィールド・章選択ドロワー共通のステージ突入フロー */
  function enterStageFlow(stageId, options = {}) {
    const access = checkStageAccess(stageId);
    if (!access.ok) {
      if (mapEngine) {
        mapEngine.openDialog({
          speaker: stageId === "citadel" ? "🔮 大聖堂の封印結界" : "🔒 まだ進めないようだ",
          lines: [access.reason],
        });
      } else {
        showMapToast(`🔒 ${access.reason}`);
      }
      return;
    }
    const dngId = window.SEZULABO_DUNGEON_ENTRY && window.SEZULABO_DUNGEON_ENTRY[stageId];
    const allowQuickBoss = !!(options.fromDrawer && (save.cleared.includes(stageId) || (save.teacherConfig && save.teacherConfig.unlockAllChapters)));
    if (dngId && mapEngine && !options.directBoss) {
      if (allowQuickBoss) {
        const stName = (STAGES[stageId] && STAGES[stageId].name) || stageId;
        mapEngine.openDialog({
          speaker: `⚔ ${stName}`,
          lines: ["迷路ダンジョンを探検しますか？ それとも最深部のボスとすぐ戦いますか？"],
          confirmLabel: "🗺 迷路ダンジョンを探検",
          confirmCb: () => enterDungeonFlow(stageId),
          altLabel: "⚔ ボスとすぐ戦う",
          altCb: () => startStageBossBattle(stageId),
        });
      } else {
        enterDungeonFlow(stageId);
      }
      return;
    }
    startStageBossBattle(stageId);
  }

  const FERRY_PORTS = [
    { id: "town", name: "港町せづラボ", continent: "はじまりの風大陸", reqLabel: "", check: () => true },
    { id: "town_forest", name: "木漏れ日の宿場町", continent: "エメラルド大樹大陸", reqLabel: "帆船『メロディ号』入手で東大陸解禁", check: () => isContinentUnlocked("エメラルド大樹大陸") },
    { id: "town_sea", name: "星降る港町", continent: "星潮の南西大陸", reqLabel: "第2章クリアで南西大陸解禁", check: () => isContinentUnlocked("星潮の南西大陸") },
    { id: "town_coral", name: "サンゴの漁村", continent: "サンゴの楽園島", reqLabel: "第2章クリアでサンゴ島解禁", check: () => isContinentUnlocked("サンゴの楽園島") },
    { id: "town_mountain", name: "雲海峠の関所村", continent: "雲海と翼の北西大陸", reqLabel: "第3章クリアで北西大陸解禁", check: () => isContinentUnlocked("雲海と翼の北西大陸") },
    { id: "town_snow", name: "白銀の温泉村", continent: "白銀と聖堂の北東大陸", reqLabel: "飛空艇入手＋第5章クリアで北東大陸解禁", check: () => isContinentUnlocked("白銀と聖堂の北東大陸") },
    { id: "town_old_village", name: "せづラボ旧村", continent: "記憶の秘境島", reqLabel: "飛空艇入手＋第6章クリアで秘境島解禁", check: () => isContinentUnlocked("記憶の秘境島") }
  ];

  const WARP_TOWNS = [
    { id: "town", name: "港町せづラボ", continent: "はじまりの風大陸", sx: 17, sy: 27, dir: 3 },
    { id: "town_forest", name: "木漏れ日の宿場町", continent: "エメラルド大樹大陸", sx: 17, sy: 27, dir: 3 },
    { id: "town_sea", name: "星降る港町", continent: "星潮の南西大陸", sx: 17, sy: 27, dir: 3 },
    { id: "town_mountain", name: "雲海峠の関所村", continent: "雲海と翼の北西大陸", sx: 17, sy: 27, dir: 3 },
    { id: "town_sky", name: "浮遊都市アリア", continent: "雲海と翼の北西大陸・天空", sx: 17, sy: 27, dir: 3 },
    { id: "town_snow", name: "白銀の温泉村", continent: "白銀と聖堂の北東大陸", sx: 17, sy: 27, dir: 3 },
    { id: "town_coral", name: "サンゴの漁村", continent: "サンゴの楽園島", sx: 17, sy: 27, dir: 3 },
    { id: "town_old_village", name: "せづラボ旧村", continent: "記憶の秘境島", sx: 17, sy: 27, dir: 3 }
  ];

  const MONSTER_SHEET_PAIR = {
    "assets/monsters/monsters_field_hd.png":   { bad: "assets/monsters/monsters_field_hd_bad.png",  good: "assets/monsters/monsters_field_hd.png" },
    "assets/monsters/monsters_nature_hd.png":  { bad: "assets/monsters/monsters_nature_hd_bad.png", good: "assets/monsters/monsters_nature_hd.png" },
    "assets/monsters/monsters_mystic_hd.png":  { bad: "assets/monsters/monsters_mystic_hd_bad.png", good: "assets/monsters/monsters_mystic_hd.png" },
    "assets/monsters/monsters_dungeon_hd.png": { bad: "assets/monsters/monsters_dungeon_hd.png",    good: "assets/monsters/monsters_dungeon_hd_good.png" },
    "assets/monsters/bosses_hd.png":           { bad: "assets/monsters/bosses_hd.png",              good: "assets/monsters/bosses_hd_good.png" },
  };

  function getBadMonsterSheet(sheet) {
    return (MONSTER_SHEET_PAIR[sheet] && MONSTER_SHEET_PAIR[sheet].bad) || sheet;
  }

  function getGoodMonsterSheet(sheet) {
    return (MONSTER_SHEET_PAIR[sheet] && MONSTER_SHEET_PAIR[sheet].good) || sheet;
  }

  function getRedeemQuote(name) {
    const n = name || "";
    if (n.includes("大クラーケン")) return "「ぷしゅ〜っ♪ 港の歌声が聴こえて 心が落ち着いたよ！ よい航海を♪」";
    if (n.includes("ファルコン防衛機")) return "「パイロット認証完了！ 黄金の翼『メロディ・ファルコン号』を君たちに託そう♪」";
    if (n.includes("エクリプスドラゴン")) return "「…ああ、思い出したぞ！ みんなと歌った あの温かなメロディを…♪」";
    if (n.includes("守護樹") || n.includes("トレント") || n.includes("エルダー")) return "「ありがとう… やさしい言葉と森の歌を 思い出したよ♪」";
    if (n.includes("リヴァイアサン")) return "「穏やかな海のテンポが戻った… ありがとう、また海で会おう♪」";
    if (n.includes("グリフォン")) return "「雲の上の鐘の響きを思い出したよ！ 空の旅に祝福を♪」";
    if (n.includes("スライム")) return "「あっ！ 楽しい算数のリズム、思い出したぷる〜♪」";
    if (n.includes("バット")) return "「ごめんね！ ほんとはみんなで歌いたかったんだ♪」";
    if (n.includes("リーフ")) return "「やさしい言葉のおかげで 心がぽかぽか晴れたよ♪」";
    if (n.includes("ゴーレム") || n.includes("ギア") || n.includes("ナイト")) return "「カチコチの頭が ほぐれたぞ！ もう暴れないよ、ありがとう♪」";
    if (n.includes("オウル")) return "「ホッホー♪ あたたかい心と知恵を 思い出したよ！」";
    if (n.includes("クラブ")) return "「カッカしてごめんよ！ 笑顔が一番だね♪」";
    if (n.includes("クラゲ")) return "「きらきら星の歌、ちゃんと思い出したよ〜♪」";
    if (n.includes("うさぎ")) return "「ぴょん♪ 風といっしょに踊るの思い出したよ！」";
    if (n.includes("キノコ")) return "「ふふっ、いたずらしてごめんね！ 仲直りしよう♪」";
    if (n.includes("タートル")) return "「のんびり海を泳ぐのが一番だねぇ、ありがとう♪」";
    if (n.includes("ハニービー")) return "「ぶんぶん♪ 仲直りのしるしに ハチミツをどうぞ♪」";
    if (n.includes("ユキダルマ")) return "「心がぽかぽかしてきたよ！ また遊ぼうね♪」";
    if (n.includes("クラウド")) return "「ふわふわ〜♪ 楽しいメロディが聞こえてきたよ！」";
    if (n.includes("ブック")) return "「あっ！ 本を読む楽しさを 思い出したよ〜♪」";
    if (n.includes("フェニックス")) return "「七色の羽が よろこんで輝いているよ！ ありがとう♪」";
    return "「あっ、大切なことを思い出したよ！ もう悪さはしないよ♪」";
  }

  const BESTIARY_DEF = [
    { name: "クリスタルスライム", area: "草原", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, weak: "算", buddy: { type: "math", val: 0.12, label: "算数ダメ+12%" } },
    { name: "メロディバット", area: "森", sheet: "assets/monsters/monsters_field_hd.png", idx: 1, weak: "国", buddy: { type: "jp", val: 0.12, label: "国語ダメ+12%" } },
    { name: "リーフスピリット", area: "草原・森", sheet: "assets/monsters/monsters_field_hd.png", idx: 2, weak: "算・国", buddy: { type: "regen", val: 8, label: "毎行動HP+8" } },
    { name: "ギアスライム", area: "雪原・ドック", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 0, weak: "算", buddy: { type: "gold", val: 0.25, label: "獲得G+25%" } },
    { name: "フロストオウル", area: "雪原・天空", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, weak: "国", buddy: { type: "jp", val: 0.18, label: "国語ダメ+18%" } },
    { name: "マグマクラブ", area: "砂浜", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, weak: "算", buddy: { type: "math", val: 0.18, label: "算数ダメ+18%" } },
    { name: "スターライトクラゲ", area: "砂浜", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 3, weak: "算・国", buddy: { type: "bond", val: 6, label: "きずな+6%" } },
    { name: "かぜうさぎ", area: "草原", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, weak: "算", buddy: { type: "exp", val: 0.20, label: "経験値+20%" } },
    { name: "キノコマジシャン", area: "森", sheet: "assets/monsters/monsters_nature_hd.png", idx: 1, weak: "国", buddy: { type: "jp", val: 0.15, label: "国語ダメ+15%" } },
    { name: "サンゴタートル", area: "砂浜", sheet: "assets/monsters/monsters_nature_hd.png", idx: 2, weak: "算", buddy: { type: "regen", val: 12, label: "毎行動HP+12" } },
    { name: "ハニービーナイト", area: "草原", sheet: "assets/monsters/monsters_nature_hd.png", idx: 3, weak: "算・国", buddy: { type: "gold", val: 0.20, label: "獲得G+20%" } },
    { name: "ユキダルマナイト", area: "雪原", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 0, weak: "算", buddy: { type: "math", val: 0.20, label: "算数ダメ+20%" } },
    { name: "クラウドウィスプ", area: "天空", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, weak: "国", buddy: { type: "bond", val: 8, label: "きずな+8%" } },
    { name: "ブックミミック", area: "森・書庫", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 2, weak: "国", buddy: { type: "exp", val: 0.25, label: "経験値+25%" } },
    { name: "プリズムフェニックス", area: "天空・大聖堂", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 3, weak: "算・国", buddy: { type: "regen", val: 18, label: "毎行動HP+18" } },
    { name: "エクリプスドラゴン", area: "大聖堂（ボス）", sheet: "assets/monsters/bosses_hd.png", idx: 3, weak: "算・国", buddy: { type: "all", val: 0.22, label: "全攻撃+22%" } },
    { name: "✨ ゴールドスライム", area: "各地（レア）", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, weak: "算・国", isRare: true, buddy: { type: "gold", val: 0.50, label: "獲得G+50%" } },
    { name: "✨ プリズムうさぎ", area: "各地（レア）", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, weak: "算・国", isRare: true, buddy: { type: "exp", val: 0.45, label: "経験値+45%" } },
    { name: "🌙 スターライトファントム", area: "夜のフィールド（レア）", sheet: "assets/monsters/monsters_mystic_hd.png", idx: 1, weak: "算・国", isRare: true, buddy: { type: "bond", val: 12, label: "きずな+12%" } },
    { name: "🌙 ムーンうさぎ", area: "夜のフィールド（レア）", sheet: "assets/monsters/monsters_nature_hd.png", idx: 0, weak: "算・国", isRare: true, buddy: { type: "all", val: 0.18, label: "全攻撃+18%" } }
  ];

  function getActiveBuddy() {
    if (!save || !save.buddyMonster) return null;
    return BESTIARY_DEF.find(b => b.name === save.buddyMonster) || null;
  }

  function checkTitles(silent = false) {
    ensureEquipSave(save);
    let newly = [];
    TITLES_DEF.forEach(t => {
      if (!save.unlockedTitles.includes(t.id) && t.check(save)) {
        save.unlockedTitles.push(t.id);
        newly.push(t);
      }
    });
    if (newly.length > 0) {
      persist();
      if (!silent) showMapToast(`🏅 新しい称号を獲得：${newly[0].name}`);
    }
  }

  let save = loadSave();
  let questionsPool = [];
  let battle = null;
  let atbTimer = null;
  let battleEndTimer = null;
  let waveTimer = null;
  let quizTimerId = null;
  let quizStartTime = 0;
  let mapEngine = null;
  let lastMapState = { id: "field", x: 222, y: 214, dir: 0 };
  let pendingClearStory = null;
  let activeQuestBattle = null;
  let questQuizState = null;

  function clearBattleTimers() {
    if (atbTimer) { clearInterval(atbTimer); atbTimer = null; }
    if (battleEndTimer) { clearTimeout(battleEndTimer); battleEndTimer = null; }
    if (waveTimer) { clearTimeout(waveTimer); waveTimer = null; }
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return syncRecruitedFromCleared({ ...defaultSave(), ...JSON.parse(raw) });
    } catch (_) {}
    return defaultSave();
  }

  function isRecruited(idxOrId) {
    const id = typeof idxOrId === "number" ? PARTY_DEF[idxOrId]?.id : idxOrId;
    return (save.recruited || ["yukko"]).includes(id);
  }

  function getActivePartyIndices() {
    const defaultOrder = [0, 1, 2, 4, 3]; // ゆっこ→こっちゃん→まーちゃん→ことかっぱ→マッキーの加入順
    const order = Array.isArray(save.partyOrder) && save.partyOrder.length === defaultOrder.length
      ? save.partyOrder
      : defaultOrder;
    const active = order.filter(i => isRecruited(i));
    return active.length > 0 ? active : [0];
  }

  function getBattleHero(actorIdx) {
    return battle ? battle.heroes.find(h => h.idx === actorIdx) : null;
  }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  }

  const $ = (id) => document.getElementById(id);

  function updateVehicleButtons() {
    const isField = mapEngine && mapEngine.currentMapId === "field";
    const ownedShip = isShipOwned();
    const ownedAirship = isAirshipOwned();
    const shipBtn = $("btn-ship-toggle");
    if (shipBtn) {
      if (!ownedShip) {
        shipBtn.textContent = "⛵ 船:未入手";
      } else {
        shipBtn.textContent = (mapEngine && mapEngine.ship) ? "⛵ 船:航海中" : "⛵ 船:OFF";
      }
      // 未入手時は町からでも入手手順の案内を確認できるよう押下可能にする
      shipBtn.disabled = ownedShip ? !isField : false;
    }
    const airBtn = $("btn-airship-toggle");
    if (airBtn) {
      if (!ownedAirship) {
        airBtn.textContent = "🚀 飛空艇:未入手";
      } else {
        airBtn.textContent = (mapEngine && mapEngine.airship) ? "🚀 飛空艇:飛行中" : "🚀 飛空艇:OFF";
      }
      airBtn.disabled = ownedAirship ? !isField : false;
    }
    window.SezulaboSchool?.syncSmartHeader();
  }

  function openFerryModal(fromPortId) {
    const cur = FERRY_PORTS.find(p => p.id === fromPortId);
    const listEl = $("ferry-dest-list");
    const subEl = $("ferry-modal-sub");
    if (subEl) {
      subEl.textContent = cur
        ? `現在地：${cur.name}（${cur.continent}）— どの港町へ 定期連絡船で渡りますか？`
        : "定期連絡船で どの大陸の港町へ 渡りますか？";
    }
    if (listEl) {
      listEl.innerHTML = FERRY_PORTS.filter(p => p.id !== fromPortId).map(p => {
        const unlocked = p.check ? p.check() : true;
        return `
        <button class="ferry-dest-btn ${unlocked ? "" : "locked"}" data-port="${p.id}" ${unlocked ? "" : "disabled"}>
          <div class="ferry-dest-main">
            <span class="ferry-dest-name">${unlocked ? "⚓" : "🔒"} ${p.name}</span>
            <span class="ferry-dest-cont">${p.continent}${unlocked ? "" : `（${p.reqLabel}）`}</span>
          </div>
          <span class="ferry-dest-go">${unlocked ? "乗船 ▶" : "未開通"}</span>
        </button>
      `;
      }).join("");
      listEl.querySelectorAll(".ferry-dest-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const destId = btn.dataset.port;
          const dest = FERRY_PORTS.find(p => p.id === destId);
          $("ferry-modal").classList.add("hidden");
          window.gameAudio.sfxConfirm();
          if (mapEngine && dest) {
            mapEngine.start(dest.id, 17, 27, 3).then(() => {
              mapEngine.openDialog({
                speaker: "⚓ 定期船の船長",
                lines: [
                  `ボォ〜〜ッ！ 潮風にのって ${dest.continent} の『${dest.name}』へ 到着したぞ！`,
                  "また別の大陸へ渡りたくなったら、いつでも桟橋の船長に声をかけてくれよな！"
                ]
              });
            });
          }
        });
      });
    }
    $("ferry-modal").classList.remove("hidden");
  }

  /** 帆船『メロディ号』の航海士テスト（算国3問・2問以上正解で進水式＆入手） */
  async function startShipTrialQuiz() {
    if (questionsPool.length === 0) {
      questionsPool = await safeLoadQuestions(save.grade);
    }
    const picked = [
      pickQuestion("math", { ignoreReview: true }),
      pickQuestion("jp", { ignoreReview: true }),
      pickQuestion("mix", { ignoreReview: true }),
    ];
    questQuizState = {
      quest: { title: "⛵ 帆船『メロディ号』航海士テスト（2問以上で合格！）", giver: "🔨 造船所の親方" },
      list: picked,
      idx: 0,
      correct: 0,
      answered: false,
      vehicleTrial: "ship",
    };
    window.gameAudio.sfxConfirm();
    renderQuestQuiz();
    $("quest-quiz-modal").classList.remove("hidden");
  }

  /** 飛空艇『メロディ・ファルコン号』の起動テスト（算国3問・2問以上正解で試運転バトルへ） */
  async function startAirshipQuiz() {
    if (questionsPool.length === 0) {
      questionsPool = await safeLoadQuestions(save.grade);
    }
    const picked = [
      pickQuestion("math", { ignoreReview: true }),
      pickQuestion("jp", { ignoreReview: true }),
      pickQuestion("mix", { ignoreReview: true }),
    ];
    questQuizState = {
      quest: { title: "🚀 飛空艇『ファルコン号』起動テスト（2問以上でロック解除！）", giver: "🛠 飛空艇技師長" },
      list: picked,
      idx: 0,
      correct: 0,
      answered: false,
      vehicleTrial: "airship",
    };
    window.gameAudio.sfxConfirm();
    renderQuestQuiz();
    $("quest-quiz-modal").classList.remove("hidden");
  }

  /** 飛空艇『メロディ・ファルコン号』の最終試運転バトル */
  function startAirshipTrialBattle() {
    if (mapEngine) {
      lastMapState = { id: mapEngine.currentMapId, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
    }
    const trialObj = {
      id: "airship_launch_trial",
      isAirshipTrial: true,
      title: "🚀 飛空艇・最終試運転バトル",
      giver: "🛠 飛空艇技師長",
      bg: "assets/backgrounds/bg_sky_sanctuary.jpg",
      bgm: "boss",
      isBoss: true,
      enemy: {
        name: "ファルコン防衛機",
        sheet: "assets/monsters/bosses_hd.png",
        idx: 2,
        hp: 230,
        atk: 20,
        shield: 4,
        weak: ["math", "jp"],
      },
    };
    startBattle(null, false, trialObj);
  }

  /** 帆船『メロディ号』進水式・港の入り江ボス戦（船入手専用バトル） */
  function startShipTrialBattle() {
    if (mapEngine) {
      lastMapState = { id: mapEngine.currentMapId, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
    }
    const trialObj = {
      id: "ship_launch_trial",
      isShipTrial: true,
      title: "⛵ 進水式防衛戦・入り江の大クラーケン",
      giver: "🔨 造船所の親方",
      bg: "assets/backgrounds/bg_starlight_sea.jpg",
      bgm: "boss",
      isBoss: true,
      enemy: {
        name: "入り江の大クラーケン",
        sheet: "assets/monsters/monsters_dungeon_hd.png",
        idx: 3,
        hp: 175,
        atk: 17,
        shield: 3,
        weak: ["math", "jp"],
      },
    };
    startBattle(null, false, trialObj);
  }

  function triggerShipEvent() {
    if (!mapEngine) return;
    if (isShipOwned()) {
      mapEngine.openDialog({
        speaker: "🔨 造船所の親方",
        portrait: "villager:5",
        lines: [
          "おおっ、マイ帆船『メロディ号』の調子はどうだい？",
          "フィールドの海辺に立って『⛵ 船』を押すか、停泊してる船へ歩み寄ればいつでも出航できるぜ！ 砂浜や草原に突っ込めば自動で上陸だ！"
        ]
      });
      return;
    }
    if (!save.flags) save.flags = {};
    const hasWind = !!(save.flags.windRestored || save.cleared.includes("meadow"));
    const hasTimber = !!(save.flags.shipTimberObtained || save.cleared.includes("sq_dng_wind"));

    // 第1段階：まず親方から正式に造船の依頼を受ける（必須！）
    if (!save.flags.talkedShipwright) {
      save.flags.talkedShipwright = true;
      if (hasWind) save.flags.windRestored = true;
      if (hasTimber) save.flags.shipTimberObtained = true;
      persist();
      refreshWorldPins();
      const followUp = (hasWind && hasTimber)
        ? "……おおっ！？ もう2つとも手に入れてるじゃねえか！ 準備ができたらもういちど話しかけてくれ、すぐ船を組み上げて最終試験だ！"
        : (hasWind
          ? "おおっ、『🍃 風車の風結晶』はもう持ってるんだな！ あとは北西の『🕳 風車の秘密洞窟（座標 172, 168）』の奥から『🪵 伝説の船材』を取ってきてくれ！"
          : (hasTimber
            ? "おおっ、『🪵 伝説の船材』はもう見つけてきたのか！ あとは第1章『風車の草原』をクリアして『🍃 風車の風結晶』を手に入れてきてくれ！"
            : "2つの素材がそろったら、『⛵ 航海士テスト』と進水式の試練を突破して、晴れて『メロディ号』を託すぜ！ 頼んだぞ！"));
      mapEngine.openDialog({
        speaker: "🔨 造船所の親方",
        portrait: "villager:5",
        lines: [
          "やあ ゆっこ先生！ 海を渡るためのマイ帆船『メロディ号』を 今まさに造っているところなんだ！",
          "だが船を完成させるには、この大陸の2か所から特別な素材が必要なんだ――① 第1章『風車の草原』最深部の『🍃 風車の風結晶』、② 港町から北西の『🕳 風車の秘密洞窟（座標 172, 168）』最深部の『🪵 伝説の船材』だ！",
          followUp
        ]
      });
      return;
    }

    // 第2段階：2つの素材（風車の風結晶＆伝説の船材）が両方そろうまで待機
    if (!hasWind || !hasTimber) {
      const lines = [];
      if (!hasWind && !hasTimber) {
        lines.push("マイ帆船『メロディ号』の完成には、まだ2つの素材が足りないぞ！");
        lines.push("① 第1章『風車の草原』で『🍃 風車の風結晶』を、② 港町の北西にある『🕳 風車の秘密洞窟（座標 172, 168）』で『🪵 伝説の船材』を手に入れてきてくれ！");
      } else if (hasWind && !hasTimber) {
        lines.push("おおっ、『🍃 風車の風結晶』を手に入れたんだな！ 純白の帆はこれでバッチリだ！");
        lines.push("あとは港町の北西の草原にある『🕳 風車の秘密洞窟（座標 172, 168）』の最深部を攻略して、『🪵 伝説の船材』を持ってきてくれ！ そしたら船体が完成するぜ！");
      } else {
        lines.push("おおっ、『🪵 伝説の船材』を手に入れたんだな！ 頑丈な船体が組めるぜ！");
        lines.push("あとは第1章『風車の草原』をクリアして『🍃 風車の風結晶』を持ってきてくれ！ そしたら帆が完成するぜ！");
      }
      mapEngine.openDialog({
        speaker: "🔨 造船所の親方",
        portrait: "villager:5",
        lines
      });
      return;
    }

    save.flags.windRestored = true;
    save.flags.shipTimberObtained = true;
    persist();

    // 第3段階-A：航海士テスト（算国3問・2問以上正解）
    if (!save.flags.shipTrialPassed) {
      mapEngine.openDialog({
        speaker: "🔨 造船所の親方",
        portrait: "villager:5",
        lines: [
          "おおおおっ！！ 『🍃 風車の風結晶』と『🪵 伝説の船材』――2つの秘宝がそろったな！！",
          "カンカンカン……よし、完璧な船体と黄金の風を受ける帆が完成したぜ！！ だが大海原へ出るには船長の資格が必要だ！",
          "まずはわしが出す『⛵ 航海士テスト（算国3問・2問以上正解で合格）』に挑戦してくれ！ 準備はいいか？"
        ],
        confirmLabel: "⛵ 航海士テストに挑戦（3問）",
        confirmCb: () => startShipTrialQuiz()
      });
      return;
    }

    // 第3段階-B：進水式防衛戦（入り江の大クラーケン撃破で正式入手！）
    mapEngine.openDialog({
      speaker: "🔨 造船所の親方",
      portrait: "villager:5",
      lines: [
        "航海士テストは合格済みだ！ あとは港の入り江をふさいで暴れている『🐙 入り江の大クラーケン』を笑顔に戻すだけだぜ！",
        "こいつに勝利して航路を開けば、いよいよマイ帆船『メロディ号』の進水式だ！ 準備はいいか！？"
      ],
      confirmLabel: "⚔ 入り江のボスに挑む！",
      confirmCb: () => startShipTrialBattle()
    });
  }

  function triggerAirshipEvent() {
    if (!mapEngine) return;
    if (isAirshipOwned()) {
      mapEngine.openDialog({
        speaker: "🛠 飛空艇技師長",
        portrait: "villager:5",
        lines: [
          "『メロディ・ファルコン号』は絶好調だぞ！",
          "フィールドで『🚀 飛空艇』を押せば、高い山脈に囲まれた『天空の聖域』『クリスタル大聖堂』『伝説の知恵道場』へも ひとっ飛びだ！"
        ]
      });
      return;
    }
    if (!save.flags) save.flags = {};
    const hasCore = !!(save.flags.dockCoreObtained || save.cleared.includes("dock"));
    const hasWing = !!(save.flags.airshipWingObtained || save.cleared.includes("sq_dng_cloud"));

    // 第1段階：まず飛空艇技師長から正式に復活の依頼を受ける（必須！）
    if (!save.flags.talkedAirshipEng) {
      save.flags.talkedAirshipEng = true;
      if (hasCore) save.flags.dockCoreObtained = true;
      if (hasWing) save.flags.airshipWingObtained = true;
      persist();
      refreshWorldPins();
      const followUp = (hasCore && hasWing)
        ? "……おおおおっ！？ もう2つとも手に入れてるじゃないか！ 準備ができたらもういちど話しかけてくれ、すぐ機体を組み上げて起動テストだ！"
        : (hasCore
          ? "おおっ、『⚙ 古代エンジンコア』はもう手に入れたんだな！ あとは西の崖にある『☁ 雲海の古代塔（座標 67, 86）』の最深部から『🪶 白銀の翼パーツ』を取ってきてくれ！"
          : (hasWing
            ? "おおっ、『🪶 白銀の翼パーツ』はもう見つけてきたのか！ あとは第4章『古代飛空艇ドック』の最深部から『⚙ 古代エンジンコア』を取ってきてくれ！"
            : "2つの古代パーツがそろったら、『🚀 起動テスト』と『試運転バトル』の最終試験を突破して、晴れて大空へ飛び立てるぜ！ 頼んだぞ！"));
      mapEngine.openDialog({
        speaker: "🛠 飛空艇技師長",
        portrait: "villager:5",
        lines: [
          "よくぞ『雲海と翼の北西大陸』まで渡ってきたな！ ここで伝説の飛空艇『メロディ・ファルコン号』を復活させようとしているんだ！",
          "だが大空へ飛び立つには、この北西大陸の2か所から古代パーツを集める必要がある――① 第4章『古代飛空艇ドック』最深部の『⚙ 古代エンジンコア』、② 西の崖にある『☁ 雲海の古代塔（座標 67, 86）』最深部の『🪶 白銀の翼パーツ』だ！",
          followUp
        ]
      });
      return;
    }

    // 第2段階：2つの古代パーツ（エンジンコア＆白銀の翼パーツ）が両方そろうまで待機
    if (!hasCore || !hasWing) {
      const lines = [];
      if (!hasCore && !hasWing) {
        lines.push("伝説の飛空艇『メロディ・ファルコン号』の復活には、まだ2つの古代パーツが足りないぞ！");
        lines.push("① 第4章『古代飛空艇ドック』で『⚙ 古代エンジンコア』を、② 西の崖の『☁ 雲海の古代塔（座標 67, 86）』で『🪶 白銀の翼パーツ』を手に入れてきてくれ！");
      } else if (hasCore && !hasWing) {
        lines.push("おおっ、『⚙ 古代エンジンコア』はバッチリだ！ 動力はこれで完璧だぞ！");
        lines.push("あとは北西大陸の西の崖にある『☁ 雲海の古代塔（座標 67, 86）』の最深部を攻略して、『🪶 白銀の翼パーツ』を持ってきてくれ！ そしたら翼が完成するぜ！");
      } else {
        lines.push("おおっ、『🪶 白銀の翼パーツ』を見つけてきたか！ 美しい翼が組めるぜ！");
        lines.push("あとは第4章『古代飛空艇ドック』をクリアして『⚙ 古代エンジンコア』を持ってきてくれ！ そしたら動力機関が完成するぜ！");
      }
      mapEngine.openDialog({
        speaker: "🛠 飛空艇技師長",
        portrait: "villager:5",
        lines
      });
      return;
    }

    save.flags.dockCoreObtained = true;
    save.flags.airshipWingObtained = true;
    persist();

    // 第3段階-A：起動テスト（算国3問・2問以上正解でロック解除）
    if (!save.flags.airshipQuizPassed) {
      mapEngine.openDialog({
        speaker: "🛠 飛空艇技師長",
        portrait: "villager:5",
        lines: [
          "おおおおっ！！ 『⚙ 古代エンジンコア』と『🪶 白銀の翼パーツ』――2つの古代パーツがそろったな！！",
          "ガシャン！ キュイーン……翼と機関が完璧にかみ合ったぞ！ だが古代の安全ロックを外すには、まず『🚀 起動テスト（算国3問・2問以上正解）』を突破する必要がある！",
          "準備はいいか？ ロックを解除して『メロディ・ファルコン号』を目覚めさせよう！"
        ],
        confirmLabel: "🚀 起動テストに挑戦（3問）",
        confirmCb: () => startAirshipQuiz()
      });
      return;
    }

    // 第3段階-B：試運転バトル（ファルコン防衛機撃破で正式入手！）
    mapEngine.openDialog({
      speaker: "🛠 飛空艇技師長",
      portrait: "villager:5",
      lines: [
        "起動パスワードは解除済みだ！ あとは最後の試験――古代の自動警備装置『ファルコン防衛機』との試運転バトルだけだぞ！",
        "見事勝利してパイロット認証をクリアすれば、伝説の飛空艇『メロディ・ファルコン号』が完全に君たちのものになる！ いくぞ！"
      ],
      confirmLabel: "⚔ 試運転バトルへ！",
      confirmCb: () => startAirshipTrialBattle()
    });
  }

  function showContinentBanner(cont) {
    const el = $("continent-banner");
    const tEl = $("continent-banner-title");
    const sEl = $("continent-banner-sub");
    if (!el || !tEl || !sEl || !cont) return;
    tEl.textContent = `🗺 ${cont.name}`;
    sEl.textContent = cont.airshipOnly ? "飛空艇だけが辿り着ける秘境" : "新しい大地へ 足を踏み入れた！";
    el.classList.remove("hidden");
    clearTimeout(showContinentBanner._t);
    showContinentBanner._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function showMapToast(msg) {
    const el = $("map-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showMapToast._t);
    showMapToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function updateExploreHUD() {
    const pill = $("world-explore-pill");
    if (!pill) return;
    const seen = Array.isArray(save.exploredFog) ? save.exploredFog.length : 0;
    const pct = Math.min(100, Math.round((seen / 1200) * 100));
    const wCnt = Array.isArray(save.foundWonders) ? save.foundWonders.length : 0;
    pill.textContent = `🧭 探索 ${pct}%｜名所 ${wCnt}/12`;
  }

  function openAdventureModal(tab = "warp") {
    const modal = $("adventure-modal");
    if (!modal) return;
    document.querySelectorAll(".adv-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.advtab === tab));
    document.querySelectorAll(".adv-panel").forEach(p => p.classList.toggle("active", p.id === `adv-panel-${tab}`));
    renderWarpList();
    renderExploreCollection();
    renderBestiary();
    renderStoryChronicle();
    renderStudyReport();
    modal.classList.remove("hidden");
  }

  function renderWarpList() {
    const el = $("warp-town-list");
    if (!el) return;
    const visited = save.visitedTowns || ["town"];
    el.innerHTML = WARP_TOWNS.map(t => {
      const ok = visited.includes(t.id);
      return `
        <button class="warp-card ${ok ? "" : "locked"}" data-warp-id="${t.id}" ${ok ? "" : "disabled"}>
          <div class="warp-card-name">${ok ? "🎵 " : "🔒 "}${t.name}</div>
          <div class="warp-card-sub">${ok ? t.continent : "未訪問（一度訪れるとワープ登録！）"}</div>
        </button>
      `;
    }).join("");
    el.querySelectorAll(".warp-card:not(.locked)").forEach(btn => {
      btn.addEventListener("click", () => {
        const t = WARP_TOWNS.find(x => x.id === btn.dataset.warpId);
        if (!t || !mapEngine) return;
        $("adventure-modal").classList.add("hidden");
        window.gameAudio.sfxMagic();
        mapEngine.start(t.id).then(() => {
          showMapToast(`🎵 メロディワープで『${t.name}』の 入り口へ 移動した！`);
        });
      });
    });
  }

  function renderExploreCollection() {
    const sumEl = $("explore-summary-cards");
    const listEl = $("wonder-checklist");
    const fieldMap = window.SEZULABO_MAPS_DATA && window.SEZULABO_MAPS_DATA.maps && window.SEZULABO_MAPS_DATA.maps.field;
    const wonders = (fieldMap && fieldMap.wonders) || [];
    const totalSparkles = (fieldMap && fieldMap.sparkles) ? fieldMap.sparkles.length : 36;
    const totalChests = (fieldMap && fieldMap.chests) ? fieldMap.chests.length : 24;
    const foundW = save.foundWonders || [];
    const gotSp = save.collectedSparkles || [];
    const fieldOpenedChests = (fieldMap && fieldMap.chests)
      ? fieldMap.chests.filter(c => (save.openedChests || []).includes(c.id)).length
      : 0;
    const fogPct = Math.min(100, Math.round(((save.exploredFog || []).length / 1200) * 100));

    if (sumEl) {
      sumEl.innerHTML = `
        <div class="explore-stat-card"><div class="explore-stat-num">${fogPct}%</div><div class="explore-stat-lbl">🗺 地図の霧晴らし</div></div>
        <div class="explore-stat-card"><div class="explore-stat-num">${foundW.length}/${wonders.length || 12}</div><div class="explore-stat-lbl">🏛 世界の名所</div></div>
        <div class="explore-stat-card"><div class="explore-stat-num">${gotSp.length}/${totalSparkles}</div><div class="explore-stat-lbl">✨ キラキラ発見</div></div>
        <div class="explore-stat-card"><div class="explore-stat-num">${fieldOpenedChests}/${totalChests}</div><div class="explore-stat-lbl">🎁 フィールド宝箱</div></div>
      `;
    }
    if (listEl) {
      listEl.innerHTML = wonders.map(wd => {
        const ok = foundW.includes(wd.id);
        return `
          <div class="wonder-card ${ok ? "found" : ""}">
            <div class="wonder-icon">${ok ? (wd.icon || "🏛") : "❓"}</div>
            <div class="wonder-info">
              <div class="wonder-name">${ok ? `✓ ${wd.name}` : "？？？"}</div>
              <div class="wonder-desc">${ok ? wd.desc : `未発見（ヒント：${wd.continent || "世界のどこか"}）`}</div>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  let partyChatIdx = 0;

  function getStoryProgressKey() {
    const c = save.cleared || [];
    const fl = save.flags || {};
    if (c.includes("citadel")) return "post_game";
    if (c.includes("memory_vault") && c.includes("sky") && c.includes("ice_coral")) return "after_memory_vault";
    if (c.includes("ice_coral")) return "after_ice_coral";
    if (c.includes("sky")) return "after_sky";
    if (isAirshipOwned()) return "after_airship";
    if (c.includes("dock") || fl.dockCoreObtained) return "after_dock_need_airship";
    if (c.includes("sea")) return "after_sea";
    if (c.includes("forest")) return "after_forest";
    if (isShipOwned()) return "after_ship";
    if (c.includes("meadow") || fl.windRestored) return "after_meadow_need_ship";
    return "start";
  }

  function openPartyChat() {
    if (!mapEngine) return;
    const story = window.SEZULABO_STORY || {};
    const chats = story.partyChats || {};
    const key = getStoryProgressKey();
    const list = chats[key] || chats.start || [];
    if (!list.length) return;
    const script = list[partyChatIdx % list.length];
    partyChatIdx++;
    window.gameAudio.sfxConfirm();
    mapEngine.openScript(script);
  }

  function renderStoryChronicle() {
    const objEl = $("story-objective-box");
    const listEl = $("story-chronicle-list");
    const story = window.SEZULABO_STORY || {};
    const key = getStoryProgressKey();
    const obj = (story.objectives && story.objectives[key]) || {
      chapter: "冒険中",
      goal: "8つの街と大陸をめぐって『ちえのメロディ』を取り戻そう！"
    };
    if (objEl) {
      objEl.innerHTML = `
        <div class="story-obj-kicker">🧭 現在の章：${obj.chapter}</div>
        <div class="story-obj-text">つぎの目標：${obj.goal}</div>
      `;
    }
    if (!listEl) return;
    const cleared = save.cleared || [];
    const order = [
      { id: "__prologue__", title: "序章『無音のエクリプス』", summary: "世界ちえの音楽祭の前夜、黒い日食『無音のエクリプス』が大陸を包み、5人の仲間は散り散りになった。ゆっこ先生は仲間とメロディを取り戻す旅へ出発する。", unlocked: true },
      ...["meadow", "forest", "sea", "dock", "sky", "ice_coral", "memory_vault", "citadel", "hidden_fork", "hidden_dojo"].map(id => {
        const ch = (story.chapters && story.chapters[id]) || {};
        return {
          id,
          title: ch.title || id,
          summary: ch.summary || "",
          unlocked: cleared.includes(id)
        };
      })
    ];
    listEl.innerHTML = order.map(item => `
      <div class="story-chapter-card ${item.unlocked ? "done" : "locked"}">
        <div class="story-ch-head">
          <div class="story-ch-title">${item.unlocked ? "📖 " : "🔒 "}${item.title}</div>
          ${item.unlocked ? `<button class="story-replay-btn" data-replay-ch="${item.id}">▶ もう一度見る</button>` : ""}
        </div>
        <div class="story-ch-summary">${item.unlocked ? item.summary : "まだ解放されていません（この章をクリアすると記録されます）"}</div>
      </div>
    `).join("");

    listEl.querySelectorAll(".story-replay-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const chId = btn.dataset.replayCh;
        let lines = null;
        if (chId === "__prologue__") lines = story.prologue;
        else if (story.chapters && story.chapters[chId]) {
          lines = [...(story.chapters[chId].intro || []), ...(story.chapters[chId].clear || [])];
        }
        if (lines && lines.length && mapEngine) {
          $("adventure-modal").classList.add("hidden");
          window.gameAudio.sfxConfirm();
          mapEngine.openScript(lines);
        }
      });
    });
  }

  function renderBestiary() {
    const sumEl = $("bestiary-summary-text");
    const gridEl = $("bestiary-grid");
    const defeated = save.defeatedMonsters || {};
    const seenCount = BESTIARY_DEF.filter(b => (defeated[b.name] || 0) > 0).length;
    const curBuddy = getActiveBuddy();
    if (sumEl) {
      sumEl.textContent = `改心させた魔物：${seenCount} / ${BESTIARY_DEF.length} 種｜現在のおとも：${curBuddy ? `${curBuddy.name}（${curBuddy.buddy.label}）` : "なし（タップでセット！）"}`;
    }
    if (gridEl) {
      gridEl.innerHTML = BESTIARY_DEF.map(b => {
        const cnt = defeated[b.name] || 0;
        const ok = cnt > 0;
        const isBuddy = save.buddyMonster === b.name;
        const col = (b.idx % 2) * 100;
        const row = Math.floor(b.idx / 2) * 100;
        return `
          <div class="bestiary-card ${ok ? "" : "unseen"} ${b.isRare ? "rare" : ""} ${isBuddy ? "buddy-active" : ""}">
            <div class="bestiary-sprite" style="background-image:url('${ok ? getGoodMonsterSheet(b.sheet) : getBadMonsterSheet(b.sheet)}');background-position:${col}% ${row}%;"></div>
            <div class="bestiary-name">${ok ? b.name : "？？？"}</div>
            <div class="bestiary-meta">${ok ? `${b.area}｜弱点:${b.weak}｜改心:${cnt}` : `出現：${b.area}`}</div>
            ${ok && b.buddy ? `<div class="bestiary-buddy-desc">🎵 ${b.buddy.label}</div>
              <button class="buddy-set-btn ${isBuddy ? "active" : ""}" data-buddy-name="${b.name}">${isBuddy ? "★ おとも中" : "おともにする"}</button>` : ""}
          </div>
        `;
      }).join("");
      gridEl.querySelectorAll(".buddy-set-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const nm = btn.dataset.buddyName;
          save.buddyMonster = (save.buddyMonster === nm) ? null : nm;
          persist();
          window.gameAudio.sfxConfirm();
          renderBestiary();
          showMapToast(save.buddyMonster ? `🤝 『${save.buddyMonster}』をおともにセットした！` : "おともを外しました");
        });
      });
    }
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function renderStudyReport() {
    ensureEquipSave(save);
    checkTitles(true);
    const st = save.studyStats;
    const mathRate = st.mathTotal > 0 ? Math.round((st.mathCorrect / st.mathTotal) * 100) : 50;
    const jpRate = st.jpTotal > 0 ? Math.round((st.jpCorrect / st.jpTotal) * 100) : 50;
    const speedScore = Math.min(100, 35 + (st.justCount || 0) * 12);
    const comboScore = Math.min(100, 30 + (st.maxCombo || 0) * 7);
    const reviewScore = Math.min(100, 40 + (st.reviewCleared || 0) * 15);

    // 5軸レーダーチャート描画
    const cv = $("study-radar-canvas");
    if (cv) {
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      const cx = w / 2, cy = h / 2 + 6, maxR = 72;
      ctx.clearRect(0, 0, w, h);
      const labels = ["算数力", "国語力", "ひらめき速度", "連続集中", "ふくしゅう"];
      const vals = [mathRate, jpRate, speedScore, comboScore, reviewScore];
      for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (Math.PI * 2 * i) / 5;
          const r = (maxR * ring) / 4;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
        ctx.stroke();
      }
      ctx.beginPath();
      vals.forEach((v, i) => {
        const a = -Math.PI / 2 + (Math.PI * 2 * i) / 5;
        const r = maxR * (Math.max(15, v) / 100);
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#fef08a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      labels.forEach((lbl, i) => {
        const a = -Math.PI / 2 + (Math.PI * 2 * i) / 5;
        ctx.fillText(lbl, cx + Math.cos(a) * (maxR + 22), cy + Math.sin(a) * (maxR + 18));
      });
    }

    const diagEl = $("study-diagnosis-box");
    if (diagEl) {
      let typeName = "🌟 バランス知恵の冒険者";
      if (mathRate >= jpRate + 15) typeName = "⚔ スピード算数剣士";
      else if (jpRate >= mathRate + 15) typeName = "📖 ことばの魔導士";
      else if ((st.justCount || 0) >= 8) typeName = "⚡ 光速ひらめきマスター";
      diagEl.innerHTML = `
        <div class="study-diag-title">きみのタイプ：${typeName}</div>
        <div>算数正答率：<b>${st.mathTotal > 0 ? mathRate + "%" : "未挑戦"}</b>（${st.mathCorrect}/${st.mathTotal}）　／　国語正答率：<b>${st.jpTotal > 0 ? jpRate + "%" : "未挑戦"}</b>（${st.jpCorrect}/${st.jpTotal}）</div>
        <div>⚡ ジャスト回答：<b>${st.justCount || 0}回</b>　／　🔥 最大コンボ：<b>${st.maxCombo || 0}連続</b>　／　📚 ふくしゅう撃破：<b>${st.reviewCleared || 0}問</b></div>
      `;
    }

    const dailyEl = $("study-daily-card");
    if (dailyEl) {
      const doneToday = save.dailyDoneDate === getTodayKey();
      dailyEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div><b>📅 今日のデイリーチャレンジ</b>（累計達成：${save.dailyStreak || 0}日）<br><span style="color:#cbd5e1;">3問クイズで +200G・+60EXP・どうぐプレゼント！</span></div>
          <button id="btn-study-daily-go" class="btn-small daily-btn ${doneToday ? "done" : ""}">${doneToday ? "✓ 本日クリア済" : "▶ 今すぐ挑戦！"}</button>
        </div>
      `;
      const dBtn = $("btn-study-daily-go");
      if (dBtn) dBtn.onclick = () => {
        $("adventure-modal").classList.add("hidden");
        startDailyChallenge();
      };
    }

    const tGrid = $("titles-grid");
    if (tGrid) {
      tGrid.innerHTML = TITLES_DEF.map(t => {
        const unlocked = save.unlockedTitles.includes(t.id);
        const eq = save.activeTitle === t.id;
        return `
          <button class="title-card ${unlocked ? "unlocked" : "locked"} ${eq ? "equipped" : ""}" data-title-id="${t.id}" ${unlocked ? "" : "disabled"}>
            <div class="title-card-name">${unlocked ? t.name : "🔒 ？？？"} ${eq ? "【装着中】" : ""}</div>
            <div class="title-card-cond">${t.cond}</div>
          </button>
        `;
      }).join("");
      tGrid.querySelectorAll(".title-card.unlocked").forEach(btn => {
        btn.addEventListener("click", () => {
          save.activeTitle = btn.dataset.titleId;
          persist();
          updateHudPills();
          renderStudyReport();
          window.gameAudio.sfxConfirm();
        });
      });
    }
  }

  function initMapEngine() {
    if (mapEngine || typeof window.FF6MapEngine !== "function") return;
    const canvas = $("world-canvas");
    if (!canvas) return;
    mapEngine = new window.FF6MapEngine(canvas, {
      getCleared: () => save.cleared || [],
      hasShip: () => isShipOwned(),
      hasAirship: () => isAirshipOwned(),
      isFogExplored: (gx, gy) => (save.exploredFog || []).includes(`${gx},${gy}`),
      onRevealFog: (cells) => {
        if (!Array.isArray(save.exploredFog)) save.exploredFog = [];
        let added = 0;
        cells.forEach(k => {
          if (!save.exploredFog.includes(k)) {
            save.exploredFog.push(k);
            added++;
          }
        });
        if (added > 0) {
          persist();
          updateExploreHUD();
        }
      },
      onContinentEnter: (cont, isLanded = false, showBanner = true) => {
        if (showBanner) showContinentBanner(cont);
        if (!cont || !cont.name || !isLanded || !isContinentUnlocked(cont.name)) return;
        if (!save.flags) save.flags = {};
        if (!Array.isArray(save.flags.visitedContinents)) save.flags.visitedContinents = ["はじまりの風大陸"];
        if (!save.flags.visitedContinents.includes(cont.name)) {
          save.flags.visitedContinents.push(cont.name);
          persist();
          const arrivals = window.SEZULABO_STORY && window.SEZULABO_STORY.continentArrivalEvents;
          const ev = arrivals && arrivals[cont.name];
          if (ev && ev.length && mapEngine && !mapEngine.dialog) {
            const safeLines = filterScriptByParty(ev);
            setTimeout(() => {
              if (mapEngine && mapEngine.currentMapId === "field" && !mapEngine.dialog) {
                mapEngine.openScript(safeLines);
              }
            }, 350);
          }
        }
      },
      checkContinentAccess: (x, y) => {
        if (!mapEngine) return { ok: true };
        const cont = mapEngine.getContinentAt(x, y);
        return checkContinentAccessByName(cont ? cont.name : "");
      },
      isContinentUnlocked: (name) => isContinentUnlocked(name),
      isSparkleCollected: (id) => (save.collectedSparkles || []).includes(id),
      onCollectSparkle: (sp) => {
        if (!Array.isArray(save.collectedSparkles)) save.collectedSparkles = [];
        if (!save.collectedSparkles.includes(sp.id)) {
          save.collectedSparkles.push(sp.id);
          ensureEquipSave(save);
          const isNight = mapEngine && mapEngine.timeOfDay === "night";
          const oldLv = save.level;
          const oldExp = save.exp;
          let gainedExp = 0;
          if (sp.rewardType === "bond") {
            save.bond = Math.min(100, save.bond + (sp.amount || 12) + (isNight ? 8 : 0));
          } else {
            gainedExp = Math.round((sp.amount || 20) * (isNight ? 1.5 : 1));
            save.exp += gainedExp;
            while (save.exp >= 100) { save.exp -= 100; save.level++; }
          }
          if (isNight) {
            save.gold += 30;
            save.studyStats.nightFound = (save.studyStats.nightFound || 0) + 1;
          }
          if (save.level > oldLv) {
            PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
          }
          persist();
          checkTitles();
          updateHudPills();
          updateExploreHUD();
          showMapToast(isNight
            ? `🌙 夜のキラキラボーナス！ +30G＆報酬UP！（${save.collectedSparkles.length}/36）`
            : `✨ キラキラ発見！（${save.collectedSparkles.length}/36）`);
          if (save.level > oldLv) {
            showFieldLevelUp(oldLv, oldExp, gainedExp, "キラキラ発見");
          }
        }
      },
      isWonderFound: (id) => (save.foundWonders || []).includes(id),
      onDiscoverWonder: (wd) => {
        if (!Array.isArray(save.foundWonders)) save.foundWonders = [];
        if (!save.foundWonders.includes(wd.id)) {
          save.foundWonders.push(wd.id);
          const oldLv = save.level;
          const oldExp = save.exp;
          const gainedExp = wd.exp || 60;
          save.exp += gainedExp;
          while (save.exp >= 100) { save.exp -= 100; save.level++; }
          save.bond = Math.min(100, save.bond + (wd.bond || 20));
          if (save.level > oldLv) {
            PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
          }
          persist();
          updateHudPills();
          updateExploreHUD();
          showMapToast(`🏛 名所発見：${wd.name}（${save.foundWonders.length}/12）`);
          if (save.level > oldLv) {
            showFieldLevelUp(oldLv, oldExp, gainedExp, `名所『${wd.name}』発見`);
          }
        }
      },
      isChestOpened: (id) => (save.openedChests || []).includes(id),
      onOpenChest: (chest) => {
        if (!save.openedChests) save.openedChests = [];
        if (!save.openedChests.includes(chest.id)) {
          save.openedChests.push(chest.id);
          ensureEquipSave(save);
          const oldLv = save.level;
          const oldExp = save.exp;
          let gainedExp = 0;
          if (chest.rewardType === "bond") save.bond = Math.min(100, save.bond + (chest.amount || 15));
          if (chest.rewardType === "gold") save.gold = (save.gold || 0) + (chest.amount || 50);
          if (chest.rewardType === "item" && chest.itemId) {
            save.items[chest.itemId] = (save.items[chest.itemId] || 0) + (chest.amount || 1);
          }
          if (chest.rewardType === "exp") {
            gainedExp = chest.amount || 40;
            save.exp += gainedExp;
            while (save.exp >= 100) { save.exp -= 100; save.level++; }
          }
          if (save.level > oldLv) {
            PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
          }
          persist();
          updateHudPills();
          updateExploreHUD();
          if (save.level > oldLv) {
            showFieldLevelUp(oldLv, oldExp, gainedExp, "宝箱のボーナス");
          }
        }
      },
      onStep: () => {
        save.steps = (save.steps || 0) + 1;
      },
      getInnCost: () => getInnCost(),
      onInnHeal: (onAfterStay) => {
        return stayAtInnWithFade(onAfterStay);
      },
      onOpenTownTab: (tabName) => {
        showScreen("town");
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
        document.querySelectorAll(".town-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
      },
      getQuestStatus: (qid) => getQuestStatus(qid),
      getActiveNpcs: (m) => getActiveNpcsForMap(m),
      onQuestNpcTalk: (npc) => handleQuestNpc(npc),
      onFerryOpen: (portId) => openFerryModal(portId),
      onShipEvent: () => triggerShipEvent(),
      onAirshipEvent: () => triggerAirshipEvent(),
      getNpcEventMark: (npc) => {
        const fl = save.flags || {};
        if (npc.action === "ship_event") {
          if (isShipOwned()) return null;
          const hasWind = !!(fl.windRestored || save.cleared.includes("meadow"));
          const hasTimber = !!(fl.shipTimberObtained || save.cleared.includes("sq_dng_wind"));
          if (!fl.talkedShipwright) return { mark: "！", color: "#eab308" };
          if (hasWind && hasTimber) return { mark: "！", color: "#0284c7" };
          return { mark: "？", color: "#d97706" };
        }
        if (npc.action === "airship_event") {
          if (isAirshipOwned()) return null;
          const hasCore = !!(fl.dockCoreObtained || save.cleared.includes("dock"));
          const hasWing = !!(fl.airshipWingObtained || save.cleared.includes("sq_dng_cloud"));
          if (!fl.talkedAirshipEng) return { mark: "！", color: "#eab308" };
          if (hasCore && hasWing) return { mark: "！", color: "#0284c7" };
          return { mark: "？", color: "#d97706" };
        }
        return null;
      },
      onShrineRest: (lm) => {
        window.gameAudio.sfxHeal();
        PARTY_DEF.forEach((_, i) => {
          const mhp = getMaxHp(i), mmp = getMaxMp(i);
          save.hp[i] = Math.min(mhp, save.hp[i] + Math.round(mhp * 0.6));
          save.mp[i] = Math.min(mmp, save.mp[i] + Math.round(mmp * 0.6));
        });
        save.bond = Math.min(100, save.bond + 10);
        if (!save.flags) save.flags = {};
        if (!Array.isArray(save.flags.seenShrines)) save.flags.seenShrines = [];

        const story = window.SEZULABO_STORY || {};
        const loreMap = story.shrineLoreEvents || {};
        let extraLines = [];
        if (lm && lm.id && loreMap[lm.id] && !save.flags.seenShrines.includes(lm.id)) {
          save.flags.seenShrines.push(lm.id);
          extraLines = loreMap[lm.id];
        } else {
          const allEvs = story.shrineEvents || [];
          const validEvs = allEvs.filter(ev => Array.isArray(ev.req) ? ev.req.every(id => isRecruited(id)) : true);
          const picked = validEvs.length ? validEvs[Math.floor(Math.random() * validEvs.length)] : null;
          extraLines = picked ? (picked.lines || picked) : [{ speaker: lm.label, portrait: "", text: "すこし たいりょくが もどった！" }];
        }
        persist();
        updateHudPills();
        mapEngine.openScript([
          { speaker: lm.label, portrait: "", text: "焚き火で ひとやすみした！ パーティ全員の HP・MP が 60%かいふく＆きずな+10%！（全回復は 町の宿屋へ）" },
          ...extraLines
        ]);
      },
      onSymbolEncounter: (monster) => {
        if (mapEngine) {
          lastMapState = { id: mapEngine.currentMapId, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
        }
        startBattle(null, false, null, monster);
      },
      onEnterStage: (stageId) => {
        enterStageFlow(stageId, { fromField: true });
      },
      onDungeonBossBattle: (stageId) => {
        startStageBossBattle(stageId);
      },
      onDungeonHealSpring: () => {
        PARTY_DEF.forEach((_, i) => {
          save.hp[i] = getMaxHp(i);
          save.mp[i] = getMaxMp(i);
        });
        persist();
        updateHudPills();
      },
      onMapChange: (m) => {
        lastMapState = { id: m.id, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
        const isDng = m.type === "dq_dungeon";
        const isTown = m.id !== "field" && !isDng;
        const titleEl = $("world-map-title");
        if (titleEl) titleEl.textContent = isDng ? `⚔ ${m.name}` : (isTown ? `🏘 ${m.name}` : `🗺 ${m.name}`);
        const toggleBtn = $("btn-toggle-field-town");
        if (toggleBtn) {
          toggleBtn.textContent = isDng ? "🚪 ダンジョン脱出" : (isTown ? "🌍 フィールドへ" : "🏘 港町へ");
          const mainBar = $("world-primary-actions");
          const tray = $("world-more-tray");
          if (isDng && mainBar && toggleBtn.parentElement !== mainBar) {
            mainBar.insertBefore(toggleBtn, $("btn-world-more"));
          } else if (!isDng && tray && toggleBtn.parentElement !== tray) {
            const ref = $("btn-open-town");
            if (ref && ref.parentElement === tray) tray.insertBefore(toggleBtn, ref);
            else tray.appendChild(toggleBtn);
          }
        }
        if (WARP_TOWNS.some(t => t.id === m.id)) {
          if (!Array.isArray(save.visitedTowns)) save.visitedTowns = ["town"];
          if (!save.visitedTowns.includes(m.id)) {
            save.visitedTowns.push(m.id);
            persist();
            showMapToast(`🎵 メロディワープ登録！ いつでも『${m.name}』へ 移動できます！`);
          }
          if (!save.flags) save.flags = {};
          // クリア後の港町帰還：「世界ちえの音楽祭」祝賀＆隠しダンジョン解放イベント
          if (m.id === "town" && (save.cleared || []).includes("citadel") && !save.flags.festivalCelebrated) {
            save.flags.festivalCelebrated = true;
            persist();
            refreshWorldPins();
            const fest = window.SEZULABO_STORY && window.SEZULABO_STORY.festivalEvent;
            if (fest && fest.length) {
              setTimeout(() => {
                if (mapEngine && mapEngine.currentMapId === "town") mapEngine.openScript(fest);
              }, 300);
            }
          } else {
            const tEv = window.SEZULABO_STORY && window.SEZULABO_STORY.townEvents && window.SEZULABO_STORY.townEvents[m.id];
            if (tEv && tEv.length) {
              if (!Array.isArray(save.seenTownEvents)) save.seenTownEvents = [];
              if (!save.seenTownEvents.includes(m.id)) {
                save.seenTownEvents.push(m.id);
                if (m.id === "town") save.flags.visitedPortIntro = true;
                persist();
                const safeLines = filterScriptByParty(tEv);
                setTimeout(() => {
                  if (mapEngine && mapEngine.currentMapId === m.id) mapEngine.openScript(safeLines);
                }, 260);
              }
            }
          }
        }
        updateVehicleButtons();
        updateExploreHUD();
        window.gameAudio.playBGM(m.bgm || "field");
      },
      onContinentChange: (label) => {
        const titleEl = $("world-map-title");
        if (titleEl && mapEngine && mapEngine.currentMapId === "field") {
          titleEl.textContent = label;
        }
      },
      onShipChange: () => updateVehicleButtons(),
      onAirshipChange: () => updateVehicleButtons(),
      getTownRedeemedVisitors: (townId) => (TOWN_REDEEMED_VISITORS[townId] || []).filter(v => (save.cleared || []).includes(v.stage)),
      onTownVisitorTalk: () => {
        PARTY_DEF.forEach((_, i) => { if (save.hp[i] > 0) save.hp[i] = Math.min(getMaxHp(i), save.hp[i] + 15); });
        save.bond = Math.min(100, save.bond + 5);
        persist();
        updateHudPills();
      },
      onTimeOfDayChange: (tod) => {
        const btn = $("btn-time-toggle");
        if (btn) btn.textContent = tod === "morning" ? "☀️ 朝" : (tod === "evening" ? "🌇 夕方" : "🌙 夜");
        if (tod === "night") showMapToast("🌙 夜になった！ 夜のキラキラは報酬UP＆レア魔物が出現！");
      }
    });
  }

  function showScreen(name) {
    if (name !== "world" && mapEngine) {
      lastMapState = { id: mapEngine.currentMapId, x: mapEngine.player.tx, y: mapEngine.player.ty, dir: mapEngine.player.dir };
      mapEngine.stop();
    }
    document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
    $(`screen-${name}`).classList.add("active");
    $("btn-home").classList.toggle("hidden", name === "title");
    updateHudPills();
    if (name === "title") window.gameAudio.playBGM("title");
    if (name === "world") {
      initMapEngine();
      refreshWorldPins();
      if (mapEngine) {
        mapEngine.start(lastMapState.id, lastMapState.x, lastMapState.y, lastMapState.dir).then(() => {
          if (!save.seenPrologue && window.SEZULABO_STORY && window.SEZULABO_STORY.prologue) {
            save.seenPrologue = true;
            persist();
            mapEngine.openScript(window.SEZULABO_STORY.prologue);
          } else if (pendingClearStory) {
            const lines = pendingClearStory;
            pendingClearStory = null;
            mapEngine.openScript(lines);
          }
        });
      } else {
        window.gameAudio.playBGM("field");
      }
    }
    if (name === "town") {
      window.gameAudio.playBGM("town");
      renderTown();
    }
    if (name === "ending") window.gameAudio.playBGM("ending");
  }

  function updateHudPills() {
    ensureEquipSave(save);
    $("hud-grade-pill").textContent = `学年：${save.grade}年`;
    $("hud-lv-pill").textContent = `Lv.${save.level}｜仲間 ${getActivePartyIndices().length}/5｜🪙 ${save.gold || 0}G`;
    const tPill = $("hud-title-pill");
    if (tPill) {
      const tObj = TITLES_DEF.find(t => t.id === save.activeTitle) || TITLES_DEF[0];
      tPill.textContent = tObj.name;
    }
    const dBtn = $("btn-daily-challenge");
    if (dBtn) {
      const done = save.dailyDoneDate === getTodayKey();
      dBtn.classList.toggle("done", done);
      dBtn.textContent = done ? "📅 デイリー済" : "📅 今日の挑戦";
    }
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
    if (typeof save.hiraganaMode !== "boolean") {
      save.hiraganaMode = g <= 2;
    }
    persist();
    updateHudPills();
    safeLoadQuestions(g).then(qs => { questionsPool = qs; });
    window.SezulaboSchool?.applyHiraganaMode(save.hiraganaMode);
  }

  function getMaxHp(idx) {
    const p = PARTY_DEF[idx];
    const b = getEquipBonus(idx);
    return p.maxHp + (save.level - 1) * (p.hpGrowth || 16) + b.hp;
  }
  function getMaxMp(idx) {
    const b = getEquipBonus(idx);
    return PARTY_DEF[idx].maxMp + (save.level - 1) * 6 + b.mp;
  }
  function getAtk(idx) {
    const p = PARTY_DEF[idx];
    const b = getEquipBonus(idx);
    return p.atk + (save.level - 1) * (p.atkGrowth || 4) + b.atk;
  }
  function getDef(idx) {
    const p = PARTY_DEF[idx];
    const b = getEquipBonus(idx);
    return (p.def || 4) + Math.floor((save.level - 1) * 1.5) + b.def;
  }
  function getSpd(idx) {
    const p = PARTY_DEF[idx];
    const b = getEquipBonus(idx);
    return Number((p.spd + b.spd).toFixed(2));
  }

  function refreshWorldPins() {
    const mainStageIds = Object.keys(STAGES).filter(id => !STAGES[id].isSubDungeon);
    const subStageIds = Object.keys(STAGES).filter(id => !!STAGES[id].isSubDungeon);
    let doneMain = 0;
    let doneSub = 0;
    mainStageIds.forEach(sid => {
      const isCleared = save.cleared.includes(sid);
      const access = checkStageAccess(sid);
      if (isCleared) doneMain++;
      document.querySelectorAll(`.chapter-card[data-stage="${sid}"]`).forEach(btn => {
        btn.classList.toggle("cleared", isCleared);
        btn.classList.toggle("locked", !access.ok);
        btn.title = access.ok ? "" : access.reason;
      });
    });
    subStageIds.forEach(sid => {
      if (save.cleared.includes(sid)) doneSub++;
    });
    $("world-progress").textContent = `本編 ${doneMain}/${mainStageIds.length}｜サブ洞窟 ${doneSub}/${subStageIds.length}｜${getNextEventGuide()}`;
  }

  // 港町
  function getInnCost() {
    return Math.min(150, 30 + ((save.level || 1) - 1) * 10);
  }

  let innStayBusy = false;
  function stayAtInnWithFade(onAfterStay) {
    if (innStayBusy) return { ok: false, busy: true };
    const cost = getInnCost();
    if ((save.gold || 0) < cost) {
      window.gameAudio.sfxWrong();
      const res = { ok: false, cost, gold: save.gold || 0 };
      if (onAfterStay) onAfterStay(res);
      return res;
    }
    innStayBusy = true;
    save.gold -= cost;
    PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
    persist();
    updateHudPills();

    const overlay = $("inn-fade-overlay");
    if (window.gameAudio && window.gameAudio.pauseBGM) window.gameAudio.pauseBGM();
    if (overlay) overlay.classList.add("active");

    // 暗転開始と同時にドラクエ風おやすみジングルを再生し、鳴り終わったら明転＆BGM再開
    const jingleMs = (window.gameAudio && window.gameAudio.sfxInnStay) ? window.gameAudio.sfxInnStay() : 2850;
    setTimeout(() => {
      if (overlay) overlay.classList.remove("active");
      setTimeout(() => {
        if (window.gameAudio && window.gameAudio.resumeBGM) window.gameAudio.resumeBGM();
        innStayBusy = false;
        if (onAfterStay) onAfterStay({ ok: true, cost });
      }, 560);
    }, Math.max(2400, jingleMs));

    return { ok: true, cost, pending: true };
  }

  function renderTown() {
    $("review-count-badge").textContent = save.missed.length;
    $("btn-start-review-battle").disabled = save.missed.length === 0;
    const innBtn = $("btn-inn-heal");
    if (innBtn) {
      innBtn.textContent = `ぜんかいふく する（${getInnCost()}G）`;
    }

    // 仲間ギャラリー（加入済みは通常表示、未加入はシルエット＆加入条件表示）
    const gal = $("party-gallery");
    const displayOrder = [0, 1, 2, 4, 3];
    gal.innerHTML = displayOrder.map(i => {
      const p = PARTY_DEF[i];
      const joined = isRecruited(i);
      if (!joined) {
        return `
          <div class="char-card locked">
            <img src="${p.portrait}" alt="未加入の仲間">
            <h4>？？？</h4>
            <span class="char-join-badge">🔒 ${p.joinLabel}</span>
            <div class="char-role">まだ合流していません</div>
          </div>
        `;
      }
      const spdPct = Math.min(100, Math.round(p.spd / 1.6 * 100));
      const atkPct = Math.min(100, Math.round(p.atk / 46 * 100));
      const hpPct = Math.min(100, Math.round(p.maxHp / 220 * 100));
      return `
        <div class="char-card">
          <img src="${p.portrait}" alt="${p.name}">
          <h4>${p.name} <span class="trait-pill ${p.badgeCls}">${p.trait}</span></h4>
          <div class="char-role">${p.role}</div>
          <div class="char-trait-desc">${p.traitDesc}</div>
          <div class="char-meters">
            <div class="char-meter-row"><span>速度</span><div class="char-meter-bar"><div class="char-meter-fill spd" style="width:${spdPct}%"></div></div></div>
            <div class="char-meter-row"><span>攻撃</span><div class="char-meter-bar"><div class="char-meter-fill atk" style="width:${atkPct}%"></div></div></div>
            <div class="char-meter-row"><span>HP</span><div class="char-meter-bar"><div class="char-meter-fill hp" style="width:${hpPct}%"></div></div></div>
          </div>
          <div class="char-stat-mini">HP ${save.hp[i]}/${getMaxHp(i)}　MP ${save.mp[i]}/${getMaxMp(i)}　攻 ${getAtk(i)}</div>
        </div>
      `;
    }).join("");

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
  async function startBattle(stageId, isReview = false, questOverride = null, symbolEnemy = null) {
    try {
      if (questionsPool.length === 0) {
        questionsPool = await safeLoadQuestions(save.grade);
      }
      activeQuestBattle = questOverride || null;

    const st = symbolEnemy
      ? {
          id: `symbol_${symbolEnemy.id}`, name: symbolEnemy.isRare ? `✨ レアバトル：${symbolEnemy.name}` : `フィールドバトル：${symbolEnemy.name}`,
          bg: symbolEnemy.bg || "assets/backgrounds/bg_meadow_field.jpg",
          bgm: "battle", isBoss: false, subjectBias: symbolEnemy.subjectBias || "mix",
          enemies: [{
            name: symbolEnemy.name, sheet: symbolEnemy.sheet, idx: symbolEnemy.idx,
            hp: symbolEnemy.hp, atk: symbolEnemy.atk, shield: symbolEnemy.shield, weak: symbolEnemy.weak, isRare: !!symbolEnemy.isRare
          }]
        }
      : (questOverride
      ? {
          id: `quest_${questOverride.id}`,
          name: (questOverride.isAirshipTrial || questOverride.isShipTrial) ? questOverride.title : `サブクエ：${questOverride.title}`,
          bg: questOverride.bg || "assets/backgrounds/bg_meadow_field.jpg",
          bgm: questOverride.bgm || "battle",
          isBoss: !!questOverride.isBoss,
          subjectBias: "mix",
          enemies: [questOverride.enemy]
        }
      : (isReview
      ? {
          id: "review", name: "ふくしゅうバトル",
          bg: "assets/backgrounds/bg_meadow_field.jpg",
          bgm: "battle", isBoss: false, subjectBias: "mix",
          enemies: [{ name: "わすれんぼスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 160, atk: 14, shield: 3, weak: ["math", "jp"] }]
        }
      : STAGES[stageId]));

    // 現在の仲間人数・レベルに応じて歯ごたえのある強さに調整
    const activeIndices = getActivePartyIndices();
    const partyCount = activeIndices.length;
    const partyHpFactor = Math.min(1.15, 0.65 + partyCount * 0.12);
    const partyAtkFactor = Math.min(1.25, 0.78 + partyCount * 0.12);
    const scale = (1.05 + (save.grade - 1) * 0.10 + (save.level - 1) * 0.12) * partyHpFactor;

    clearBattleTimers();
    battle = {
      stage: st,
      isReview,
      isSymbol: !!symbolEnemy,
      isRare: !!(symbolEnemy && symbolEnemy.isRare),
      enemyIdx: 0,
      enemy: null,
      paused: false,
      waveTransition: false,
      activeActor: null,
      enemyAtb: 0,
      guardStacks: 0,
      harmonyBuff: 0,
      heroes: activeIndices.map((idx, pos) => ({
        idx,
        atb: Math.min(85, Math.round(18 + PARTY_DEF[idx].spd * 22 + pos * 6)),
        frame: 0, // 0待機 1攻撃 2魔法 3勝利
      })),
      pendingQuiz: null,
      scale,
      atkScale: partyAtkFactor * (
        save.teacherConfig?.battleDiff === "easy" ? 0.6 :
        save.teacherConfig?.battleDiff === "hard" ? 1.3 : 1.0
      ),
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

    atbTimer = setInterval(tickATB, 80);
    } catch (err) {
      console.error("startBattle error:", err);
      alert("ステージ開始時にエラーが起きました: " + err.message);
    }
  }

  function loadEnemy(i) {
    const def = battle.stage.enemies[i];
    const maxHp = Math.round(def.hp * battle.scale);
    let initShield = def.shield;
    if (battle.nextWaveShieldBreak > 0) {
      initShield = Math.max(1, initShield - battle.nextWaveShieldBreak);
      battle.nextWaveShieldBreak = 0;
    }
    battle.enemy = {
      ...def,
      maxHp,
      hp: maxHp,
      maxShield: def.shield,
      shield: initShield,
      broken: false,
      stunTurns: 0,
      enraged: false,
      chargeTurns: 0,
    };
    battle.enemyAtb = 0;

    $("enemy-name").textContent = def.name;
    preloadEnemyGifs(def.sheet, def.idx);
    if (enemyAnimTimer) { clearTimeout(enemyAnimTimer); enemyAnimTimer = null; }
    enemyAnimState = "";
    const sp = $("enemy-sprite");
    sp.classList.remove("broken", "shake", "defeat-normal", "defeat-boss", "redeem-happy", "enraged");
    setEnemyAnim("idle", 0);
    const burst = $("enemy-burst-layer");
    if (burst) burst.innerHTML = "";
    const bubble = $("enemy-redeem-bubble");
    if (bubble) bubble.classList.add("hidden");
    updateEnemyHUD();
  }

  function updateEnemyHUD() {
    const e = battle.enemy;
    const pct = Math.max(0, e.hp / e.maxHp * 100);
    $("enemy-hp-fill").style.width = `${pct}%`;
    $("enemy-hp-text").textContent = `${Math.max(0, e.hp)}/${e.maxHp}`;
    $("enemy-shield").textContent = e.broken ? "0" : e.shield;
    $("enemy-break-tag").classList.toggle("hidden", !e.broken);
    const chTag = $("enemy-boss-charge");
    if (chTag) {
      const showCharge = !!(e.enraged && e.chargeTurns > 0 && !e.broken);
      chTag.classList.toggle("hidden", !showCharge);
      if (showCharge) chTag.textContent = `⚠ 大技まであと${e.chargeTurns}ターン！ブレイクで阻止！`;
    }
    $("enemy-sprite").classList.toggle("broken", e.broken);
    $("enemy-sprite").classList.toggle("enraged", !!e.enraged && !e.broken);
    if (!enemyAnimTimer && enemyAnimState !== "redeem") {
      const desired = getEnemyBaseAnimState();
      if (enemyAnimState !== desired) setEnemyAnim(desired, 0);
    }
    $("enemy-weakness").innerHTML = e.weak.map(w =>
      `<span class="weak-pill ${w}">${w === "math" ? "算" : "国"}</span>`
    ).join("");
  }

  const MONSTER_SHEET_KEYS = {
    "assets/monsters/monsters_field_hd.png": "field",
    "assets/monsters/monsters_field_hd_bad.png": "field",
    "assets/monsters/monsters_nature_hd.png": "nature",
    "assets/monsters/monsters_nature_hd_bad.png": "nature",
    "assets/monsters/monsters_mystic_hd.png": "mystic",
    "assets/monsters/monsters_mystic_hd_bad.png": "mystic",
    "assets/monsters/monsters_dungeon_hd.png": "dungeon",
    "assets/monsters/monsters_dungeon_hd_good.png": "dungeon",
    "assets/monsters/bosses_hd.png": "bosses",
    "assets/monsters/bosses_hd_good.png": "bosses",
  };
  const ENEMY_GIF_STATES = ["idle", "enraged", "broken", "attack", "hurt", "redeem"];
  let enemyAnimState = "";
  let enemyAnimTimer = null;
  const preloadedEnemyKeys = new Set();

  function getEnemyGifPath(sheet, idx, state) {
    const key = MONSTER_SHEET_KEYS[sheet] || "field";
    const i = Number.isInteger(idx) ? idx : 0;
    return `assets/monsters/anim/${key}_${i}_${state}.gif`;
  }

  function preloadEnemyGifs(sheet, idx) {
    const key = `${MONSTER_SHEET_KEYS[sheet] || "field"}_${idx}`;
    if (preloadedEnemyKeys.has(key)) return;
    preloadedEnemyKeys.add(key);
    ENEMY_GIF_STATES.forEach(st => {
      const img = new Image();
      img.src = getEnemyGifPath(sheet, idx, st);
    });
  }

  function getEnemyBaseAnimState() {
    if (!battle || !battle.enemy) return "idle";
    if (battle.enemy.broken) return "broken";
    if (battle.enemy.enraged) return "enraged";
    return "idle";
  }

  function setEnemyAnim(state, durationMs = 0) {
    const sp = $("enemy-sprite");
    if (!sp || !battle || !battle.enemy) return;
    if (enemyAnimTimer) {
      clearTimeout(enemyAnimTimer);
      enemyAnimTimer = null;
    }
    const prev = enemyAnimState;
    enemyAnimState = state;
    const url = getEnemyGifPath(battle.enemy.sheet, battle.enemy.idx, state);
    sp.classList.add("has-gif");
    sp.style.backgroundImage = "none";
    let img = $("enemy-sprite-img");
    if (!img) {
      img = document.createElement("img");
      img.id = "enemy-sprite-img";
      img.className = "enemy-gif-img";
      img.draggable = false;
      sp.innerHTML = "";
      sp.appendChild(img);
    }
    img.alt = battle.enemy.name || "モンスター";
    if (prev === state && (state === "attack" || state === "hurt")) {
      img.src = "";
      void img.offsetWidth;
    }
    if (img.getAttribute("data-gif-state") !== state || state === "attack" || state === "hurt") {
      img.src = url;
      img.setAttribute("data-gif-state", state);
    }
    if (durationMs > 0) {
      enemyAnimTimer = setTimeout(() => {
        enemyAnimTimer = null;
        if (!battle || !battle.enemy || battle.finished || enemyAnimState === "redeem") return;
        setEnemyAnim(getEnemyBaseAnimState(), 0);
      }, durationMs);
    }
  }

  const HERO_GIF_STATES = ["idle", "pinch", "attack", "cast", "hurt", "victory"];
  const heroAnimState = {};
  const heroAnimTimers = {};
  let battleGifsPreloaded = false;

  function getHeroGifPath(idx, state) {
    const p = PARTY_DEF[idx];
    const id = p ? p.id : "yukko";
    return `assets/ff6_hd2d_battle/anim/${id}_${state}.gif`;
  }

  function preloadBattleGifs() {
    if (battleGifsPreloaded) return;
    battleGifsPreloaded = true;
    PARTY_DEF.forEach((p, idx) => {
      HERO_GIF_STATES.forEach(st => {
        const img = new Image();
        img.src = getHeroGifPath(idx, st);
      });
    });
  }

  function getHeroBaseAnimState(idx) {
    const mhp = getMaxHp(idx);
    const hp = save.hp[idx] ?? mhp;
    if (hp > 0 && mhp > 0 && hp / mhp < 0.3) return "pinch";
    return "idle";
  }

  function setHeroAnim(idx, state, durationMs = 0) {
    const el = $(`hero-sprite-${idx}`);
    if (!el) return;
    if (heroAnimTimers[idx]) {
      clearTimeout(heroAnimTimers[idx]);
      delete heroAnimTimers[idx];
    }
    const prev = heroAnimState[idx];
    heroAnimState[idx] = state;
    const url = getHeroGifPath(idx, state);
    if (el.tagName === "IMG") {
      if (prev === state && (state === "attack" || state === "hurt")) {
        el.src = "";
        void el.offsetWidth;
      }
      if (el.getAttribute("data-gif-state") !== state || state === "attack" || state === "hurt") {
        el.src = url;
        el.setAttribute("data-gif-state", state);
      }
    } else {
      el.style.backgroundImage = `url('${url}')`;
      el.style.backgroundSize = "contain";
      el.style.backgroundPosition = "center bottom";
    }
    if (durationMs > 0) {
      heroAnimTimers[idx] = setTimeout(() => {
        delete heroAnimTimers[idx];
        if (!battle || battle.finished) return;
        setHeroAnim(idx, getHeroBaseAnimState(idx), 0);
      }, durationMs);
    }
  }

  function buildPartyDOM() {
    preloadBattleGifs();
    Object.keys(heroAnimTimers).forEach(k => { clearTimeout(heroAnimTimers[k]); delete heroAnimTimers[k]; });
    Object.keys(heroAnimState).forEach(k => delete heroAnimState[k]);

    const zone = $("battle-party-zone");
    zone.innerHTML = battle.heroes.map((h, pos) => {
      const p = PARTY_DEF[h.idx];
      const initState = getHeroBaseAnimState(h.idx);
      heroAnimState[h.idx] = initState;
      return `
      <div class="hero-slot" id="hero-slot-${h.idx}" data-idx="${pos}" style="--idle-delay:${(pos * 0.28).toFixed(2)}s;">
        <img class="hero-sprite hero-gif" id="hero-sprite-${h.idx}"
             src="${getHeroGifPath(h.idx, initState)}"
             data-gif-state="${initState}"
             alt="${p.name}" draggable="false" />
      </div>
    `;
    }).join("");

    const tbl = $("party-status-table");
    tbl.style.gridTemplateColumns = `repeat(${battle.heroes.length}, 1fr)`;
    tbl.innerHTML = battle.heroes.map(h => {
      const p = PARTY_DEF[h.idx];
      const i = h.idx;
      return `
      <div class="p-stat-row" id="p-stat-${i}">
        <div class="p-stat-head">
          <img class="p-stat-face" src="${p.portrait}" alt="${p.name}">
          <div class="p-stat-name"><span>${p.name}</span><span class="trait-pill ${p.badgeCls}">${p.trait}</span></div>
        </div>
        <div class="bar-mini-label"><span>HP</span><span id="p-hp-txt-${i}"></span></div>
        <div class="hp-bar-track"><div class="hp-bar-fill" id="p-hp-bar-${i}"></div></div>
        <div class="bar-mini-label"><span>MP</span><span id="p-mp-txt-${i}"></span></div>
        <div class="hp-bar-track"><div class="mp-bar-fill" id="p-mp-bar-${i}"></div></div>
        <div class="hp-bar-track" style="margin-top:2px;"><div class="atb-bar-fill" id="p-atb-bar-${i}"></div></div>
      </div>
    `;
    }).join("");
  }

  function setHeroFrame(idx, frame) {
    if (frame === 1) { setHeroAnim(idx, "attack", 560); return; }
    if (frame === 2) { setHeroAnim(idx, "cast", 950); return; }
    if (frame === 3) { setHeroAnim(idx, "victory", 0); return; }
    setHeroAnim(idx, getHeroBaseAnimState(idx), 0);
  }

  function triggerAnimClass(el, cls, ms = 480) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }

  function lungeHero(idx) {
    setHeroAnim(idx, "attack", 560);
    triggerAnimClass($(`hero-slot-${idx}`), "lunge-atk", 520);
  }

  function hurtHero(idx) {
    setHeroAnim(idx, "hurt", 480);
    triggerAnimClass($(`hero-slot-${idx}`), "hurt-recoil", 440);
  }

  function lungeEnemy() {
    setEnemyAnim("attack", 560);
    triggerAnimClass($("enemy-sprite"), "enemy-lunge", 520);
  }

  function renderBattleUI() {
    if (!battle) return;
    $("bond-fill").style.width = `${Math.min(100, save.bond)}%`;
    $("bond-pct").textContent = `${Math.min(100, Math.round(save.bond))}%`;

    const comboPill = $("battle-combo-pill");
    if (comboPill) {
      const showC = save.combo >= 2;
      comboPill.classList.toggle("hidden", !showC);
      if (showC) {
        const bonusPct = save.combo >= 10 ? 30 : (save.combo >= 5 ? 20 : (save.combo >= 3 ? 10 : 0));
        comboPill.textContent = bonusPct > 0 ? `🔥 ${save.combo}コンボ（攻+${bonusPct}%）` : `🔥 ${save.combo}コンボ`;
      }
    }
    const pZone = $("battle-party-zone");
    if (pZone) {
      pZone.classList.toggle("combo-aura-1", save.combo >= 3 && save.combo < 5);
      pZone.classList.toggle("combo-aura-2", save.combo >= 5 && save.combo < 10);
      pZone.classList.toggle("combo-aura-3", save.combo >= 10);
    }
    const buddyPill = $("battle-buddy-pill");
    if (buddyPill) {
      const b = getActiveBuddy();
      buddyPill.classList.toggle("hidden", !b);
      if (b) buddyPill.textContent = `🤝 ${b.name}（${b.buddy.label}）`;
    }

    const buffsEl = $("battle-buffs");
    if (buffsEl) {
      const chips = [];
      if (battle.harmonyBuff > 0) chips.push(`<span class="buff-chip atk">🎵 攻撃1.35倍×${battle.harmonyBuff}</span>`);
      if (battle.guardStacks > 0) chips.push(`<span class="buff-chip def">🛡 反撃ガード×${battle.guardStacks}</span>`);
      buffsEl.innerHTML = chips.join("");
    }

    battle.heroes.forEach(h => {
      const i = h.idx;
      const mhp = getMaxHp(i), mmp = getMaxMp(i);
      const hp = Math.max(0, Math.min(mhp, save.hp[i]));
      const mp = Math.max(0, Math.min(mmp, save.mp[i]));
      save.hp[i] = hp; save.mp[i] = mp;
      $(`p-hp-txt-${i}`).textContent = `${hp}`;
      $(`p-hp-bar-${i}`).style.width = `${hp / mhp * 100}%`;
      $(`p-mp-txt-${i}`).textContent = `${mp}`;
      $(`p-mp-bar-${i}`).style.width = `${mp / mmp * 100}%`;
      $(`p-atb-bar-${i}`).style.width = `${Math.min(100, h.atb)}%`;

      const slot = $(`hero-slot-${i}`);
      if (slot) {
        slot.classList.toggle("ko", hp <= 0);
        slot.classList.toggle("active-turn", battle.activeActor === i);
      }
      if (!battle.finished && !heroAnimTimers[i] && heroAnimState[i] !== "victory") {
        const desired = hp <= 0 ? "idle" : getHeroBaseAnimState(i);
        if (heroAnimState[i] !== desired) setHeroAnim(i, desired, 0);
      }
      const statRow = $(`p-stat-${i}`);
      if (statRow) statRow.classList.toggle("ready", h.atb >= 100 && hp > 0);
    });

    const partyCount = battle.heroes.length;
    $("cmd-unite").textContent = partyCount === 1 ? "🌈 ソロ必殺技" : `🌈 ${partyCount}人合体技`;

    const canAct = battle.activeActor !== null && !battle.paused && !battle.finished;
    const subNote = $("cmd-sub-note");
    const itemBtn = $("cmd-item");
    if (canAct) {
      const p = PARTY_DEF[battle.activeActor];
      const hasShield = !!(battle.enemy && !battle.enemy.broken && battle.enemy.shield > 0);
      $("cmd-actor-name").textContent = `▶ ${p.name}（${p.trait}）の ターン！`;
      if (subNote) {
        subNote.textContent = hasShield
          ? `🛡 シールド中！『✨ 特技クイズ』で弱点をつこう｜🎵 ${p.specialDesc}`
          : `💥 BREAK中！攻撃2倍チャンス！｜🎵 ${p.specialDesc}`;
      }
      $("cmd-attack").textContent = hasShield ? "⚔ けんせい" : "⚔ 追撃！";
      $("cmd-attack").disabled = false;
      $("cmd-skill").disabled = false;
      $("cmd-special").disabled = save.mp[battle.activeActor] < 8;
      $("cmd-special").textContent = `🎵 ${p.specialName}`;
      if (itemBtn) itemBtn.disabled = false;
      $("cmd-unite").disabled = save.bond < 100;
    } else {
      $("cmd-actor-name").textContent = battle.finished
        ? "✨ バトル終了！"
        : (battle.paused ? "⏸ こうどう中（ATBていし）" : "ATB ゲージ ため中...");
      if (subNote) subNote.textContent = "";
      $("cmd-attack").disabled = true;
      $("cmd-skill").disabled = true;
      $("cmd-special").disabled = true;
      if (itemBtn) itemBtn.disabled = true;
      $("cmd-unite").disabled = true;
    }
  }

  function tickATB() {
    if (!battle || battle.paused || battle.finished) return;
    if (battle.activeActor !== null) return;

    const partyCount = battle.heroes.length;
    const heroSpdBoost = partyCount === 1 ? 1.45 : (partyCount === 2 ? 1.2 : 1.0);

    let readyHero = null;
    for (let k = 0; k < battle.heroes.length; k++) {
      const h = battle.heroes[k];
      if (save.hp[h.idx] <= 0) continue;
      h.atb += 2.35 * getSpd(h.idx) * heroSpdBoost;
      if (h.atb >= 100 && readyHero === null) {
        readyHero = h;
      }
    }

    if (readyHero !== null) {
      readyHero.atb = 100;
      battle.activeActor = readyHero.idx;
      renderBattleUI();
      return;
    }

    // 敵ATB（難易度強化＆怒り状態でさらに加速）
    const baseEnemySpd = partyCount <= 1 ? 1.55 : (partyCount === 2 ? 1.85 : 2.25);
    const enemySpd = baseEnemySpd * (battle.enemy && battle.enemy.enraged ? 1.28 : 1.0);
    battle.enemyAtb += enemySpd;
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

    const alive = battle.heroes.map(h => h.idx).filter(i => save.hp[i] > 0);
    if (e.enraged && e.chargeTurns > 0) {
      e.chargeTurns--;
      updateEnemyHUD();
      if (e.chargeTurns <= 0 && alive.length > 0) {
        e.chargeTurns = 2;
        updateEnemyHUD();
        window.gameAudio.sfxBreak();
        if (e.finalBoss) {
          await playCutin("assets/cutins/cutin_boss_final.jpg", "エクリプス・シンフォニー！");
        }
        showBanner(`💥 ${e.name} の 本気大技！！ 全員に衝撃が走る！`, 1500);
        lungeEnemy();
        alive.forEach((ti, k) => {
          const tp = PARTY_DEF[ti];
          let dmg = Math.max(2, Math.round(e.atk * 1.65 * (battle.atkScale || 1)) - Math.round(getDef(ti) * 0.45));
          if (tp.dmgReduce > 0) dmg = Math.round(dmg * (1 - tp.dmgReduce));
          if (battle.guardStacks > 0) dmg = Math.round(dmg * 0.45);
          hurtHero(ti);
          save.hp[ti] = Math.max(0, save.hp[ti] - dmg);
          showFloating(`-${dmg}`, 66 + k * 4, 44 + (k % 2) * 10, "crit");
        });
        if (battle.guardStacks > 0) battle.guardStacks--;
        if (alive.every(i => save.hp[i] <= 0)) {
          finishBattle(false);
          return;
        }
        if (battle && !battle.finished && !battle.waveTransition) {
          battle.paused = false;
          renderBattleUI();
        }
        return;
      }
    }

    if (e.finalBoss && Math.random() < 0.35) {
      window.gameAudio.sfxBreak();
      await playCutin("assets/cutins/cutin_boss_final.jpg", "エクリプス・シンフォニー！");
    }

    if (alive.length > 0) {
      let countered = false;
      const roll = Math.random();
      const canAoe = (battle.stage && battle.stage.isBoss) || e.atk >= 20;

      if (e.enraged && roll < 0.35) {
        // 怒りボスの2連撃
        showBanner(`🔥 ${e.name} の 怒涛の2連撃！！`, 1250);
        window.gameAudio.sfxHit();
        lungeEnemy();
        for (let hit = 0; hit < 2; hit++) {
          const curAlive = battle.heroes.map(h => h.idx).filter(i => save.hp[i] > 0);
          if (curAlive.length === 0) break;
          const target = curAlive[Math.floor(Math.random() * curAlive.length)];
          const tp = PARTY_DEF[target];
          let dmg = Math.max(2, Math.round(e.atk * (battle.atkScale || 1) * (0.90 + Math.random() * 0.2)) - Math.round(getDef(target) * 0.48));
          if (tp.dmgReduce > 0) dmg = Math.round(dmg * (1 - tp.dmgReduce));
          if (battle.guardStacks > 0) {
            dmg = Math.round(dmg * 0.45);
            battle.guardStacks--;
            countered = true;
          }
          hurtHero(target);
          save.hp[target] = Math.max(0, save.hp[target] - dmg);
          showFloating(`-${dmg}`, 66 + hit * 10 + Math.random() * 6, 46 + hit * 10, "crit");
        }
      } else if (canAoe && alive.length >= 2 && roll < 0.65) {
        // 全体なぎはらい
        showBanner(`🌪 ${e.name} の はげしい全体攻撃！`, 1200);
        window.gameAudio.sfxHit();
        lungeEnemy();
        const hadGuard = battle.guardStacks > 0;
        alive.forEach((ti, k) => {
          const tp = PARTY_DEF[ti];
          let dmg = Math.max(2, Math.round(e.atk * 0.85 * (battle.atkScale || 1)) - Math.round(getDef(ti) * 0.48));
          if (tp.dmgReduce > 0) dmg = Math.round(dmg * (1 - tp.dmgReduce));
          if (hadGuard) dmg = Math.round(dmg * 0.45);
          hurtHero(ti);
          save.hp[ti] = Math.max(0, save.hp[ti] - dmg);
          showFloating(`-${dmg}`, 66 + k * 4, 46 + (k % 2) * 10);
        });
        if (hadGuard) {
          battle.guardStacks--;
          countered = true;
        }
      } else if (roll < 0.90 && Math.random() < 0.35) {
        // 痛恨の強撃
        const target = alive[Math.floor(Math.random() * alive.length)];
        const tp = PARTY_DEF[target];
        let dmg = Math.max(3, Math.round(e.atk * 1.55 * (battle.atkScale || 1)) - Math.round(getDef(target) * 0.48));
        if (tp.dmgReduce > 0) dmg = Math.round(dmg * (1 - tp.dmgReduce));
        if (battle.guardStacks > 0) {
          dmg = Math.round(dmg * 0.40);
          battle.guardStacks--;
          countered = true;
          showBanner("🛡 きゅうりガードで痛恨の一撃を軽減＆反撃！", 1250);
        } else {
          showBanner(`💢 ${e.name} の つうこんの一撃！！`, 1200);
        }
        window.gameAudio.sfxBreak();
        lungeEnemy();
        hurtHero(target);
        save.hp[target] = Math.max(0, save.hp[target] - dmg);
        showFloating(`-${dmg}`, 68 + Math.random() * 14, 46 + Math.random() * 14, "crit");
      } else {
        // 通常こうげき（防御貫通強化）
        const target = alive[Math.floor(Math.random() * alive.length)];
        const tp = PARTY_DEF[target];
        let dmg = Math.max(2, Math.round(e.atk * (battle.atkScale || 1) * (0.95 + Math.random() * 0.3)) - Math.round(getDef(target) * 0.48));
        if (tp.dmgReduce > 0) {
          dmg = Math.round(dmg * (1 - tp.dmgReduce));
        }
        if (battle.guardStacks > 0) {
          dmg = Math.round(dmg * 0.40);
          battle.guardStacks--;
          countered = true;
          showBanner("🛡 きゅうりガードで60%軽減＆反撃カウンター！", 1200);
        } else if (tp.dmgReduce > 0) {
          showBanner(`${e.name} の こうげき！ 🛡 ${tp.name}の鉄壁で軽減！`, 1050);
        } else {
          showBanner(`${e.name} の こうげき！`, 950);
        }
        window.gameAudio.sfxHit();
        lungeEnemy();
        hurtHero(target);
        save.hp[target] = Math.max(0, save.hp[target] - dmg);
        showFloating(`-${dmg}`, 68 + Math.random() * 14, 48 + Math.random() * 18);
      }

      if (alive.every(i => save.hp[i] <= 0)) {
        finishBattle(false);
        return;
      }
      if (countered && battle && !battle.finished && battle.enemy && battle.enemy.hp > 0) {
        const counterDmg = Math.max(12, Math.round(getAtk(4) * 1.1));
        dealDamageToEnemy(counterDmg, "jp", false, false, 0);
      }
    }
    if (battle && !battle.finished && !battle.waveTransition) {
      battle.paused = false;
      renderBattleUI();
    }
  }

  function getCurrentStageTier(stageIdOverride) {
    const sid = stageIdOverride || (battle && battle.stage ? battle.stage.id : null);
    if (window.SezulaboQuestionEngine) {
      return window.SezulaboQuestionEngine.getTierForStage(sid, (save.cleared || []).length);
    }
    return 1;
  }

  let lastReviewQuestionId = null;
  function pickQuestion(subjectPref, opts) {
    const o = opts || {};
    if (!o.ignoreReview && battle && battle.isReview && save.missed.length > 0) {
      const pool = save.missed.length > 1
        ? save.missed.filter(m => m.id !== lastReviewQuestionId)
        : save.missed;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      lastReviewQuestionId = picked.id;
      return picked;
    }
    if (window.SezulaboQuestionEngine) {
      const tier = o.tier || getCurrentStageTier(o.stageId);
      return window.SezulaboQuestionEngine.drawQuestion({
        grade: save.grade,
        subjectPref: subjectPref || "mix",
        tier,
        externalPool: questionsPool,
        teacherConfig: save.teacherConfig || {},
      });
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
    battle.pendingQuiz = { q, actionType, actorIdx, hintUsed: false, isJust: false };

    const badge = $("quiz-subject-badge");
    badge.textContent = q.subject === "math" ? "算数" : "国語";
    badge.className = `quiz-badge ${q.subject}`;
    const tierBadge = $("quiz-tier-badge");
    if (tierBadge) {
      const tLabel = (window.SezulaboQuestionEngine && window.SezulaboQuestionEngine.TIER_LABELS[q.tier]) || "⭐きほん";
      tierBadge.textContent = q.unit ? `${tLabel}・${q.unit}` : tLabel;
      tierBadge.classList.remove("hidden");
    }
    $("quiz-actor-info").textContent = `${p.name} の ${actionType === "special" ? p.specialName : "特技クイズ"}！`;
    $("quiz-question").textContent = q.q;
    $("quiz-hint-text").classList.add("hidden");
    $("quiz-feedback").classList.add("hidden");
    $("btn-quiz-hint").disabled = false;

    // ジャスト回答（早押し6秒）タイマー
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
    quizStartTime = performance.now();
    const tFill = $("quiz-timer-fill");
    const tLabel = $("quiz-timer-label");
    if (tFill) { tFill.style.width = "100%"; tFill.classList.remove("expired"); }
    if (tLabel) tLabel.textContent = "⚡ ジャスト回答ボーナス！ あと 6.0秒（時間切れでもOK）";
    quizTimerId = setInterval(() => {
      const left = Math.max(0, 6000 - (performance.now() - quizStartTime));
      const pct = (left / 6000) * 100;
      if (tFill) {
        tFill.style.width = `${pct}%`;
        tFill.classList.toggle("expired", left <= 0);
      }
      if (tLabel) {
        tLabel.textContent = left > 0
          ? `⚡ ジャスト回答ボーナス！ あと ${(left / 1000).toFixed(1)}秒`
          : "じっくり考えてOK！（通常威力で攻撃）";
      }
      if (left <= 0 && quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
    }, 80);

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
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
    const elapsed = performance.now() - quizStartTime;
    const isCorrect = chosenIdx === pq.q.ans;
    const isJust = isCorrect && elapsed <= 6000 && !pq.hintUsed;
    pq.isCorrect = isCorrect;
    pq.isJust = isJust;

    ensureEquipSave(save);
    if (pq.q.subject === "math") {
      save.studyStats.mathTotal = (save.studyStats.mathTotal || 0) + 1;
      if (isCorrect) save.studyStats.mathCorrect = (save.studyStats.mathCorrect || 0) + 1;
    } else {
      save.studyStats.jpTotal = (save.studyStats.jpTotal || 0) + 1;
      if (isCorrect) save.studyStats.jpCorrect = (save.studyStats.jpCorrect || 0) + 1;
    }

    document.querySelectorAll(".choice-btn").forEach(b => {
      const i = Number(b.dataset.idx);
      b.disabled = true;
      if (i === pq.q.ans) b.classList.add("correct");
      else if (i === chosenIdx) b.classList.add("wrong");
    });

    const titleEl = $("quiz-result-title");
    if (isCorrect) {
      window.gameAudio.sfxCorrect();
      save.combo++;
      if (save.combo > (save.studyStats.maxCombo || 0)) save.studyStats.maxCombo = save.combo;
      if (isJust) {
        save.studyStats.justCount = (save.studyStats.justCount || 0) + 1;
        titleEl.textContent = "⚡ ジャスト回答！！（威力1.25倍＆きずな+5%）";
        titleEl.style.color = "#fde047";
      } else {
        titleEl.textContent = "⭕ せいかい！！";
        titleEl.style.color = "#4ade80";
      }
      const yukkoBonus = PARTY_DEF[pq.actorIdx]?.id === "yukko" ? 8 : 0;
      const justBond = isJust ? 5 : 0;
      save.bond = Math.min(100, save.bond + (battle.isReview ? 35 : 22) + yukkoBonus + justBond);
      if (battle.isReview) {
        save.missed = save.missed.filter(m => m.id !== pq.q.id);
        save.studyStats.reviewCleared = (save.studyStats.reviewCleared || 0) + 1;
      }
    } else {
      window.gameAudio.sfxWrong();
      if (battle && !battle.finished) {
        battle.enemyAtb = Math.min(95, (battle.enemyAtb || 0) + 35);
      }
      titleEl.textContent = "✖ おしい！ 敵のゲージが すすんだ！";
      titleEl.style.color = "#fb7185";
      save.combo = 0;
      if (!save.missed.some(m => m.id === pq.q.id)) {
        save.missed.push(pq.q);
      }
    }
    checkTitles(true);
    persist();
    $("quiz-explain").textContent = `こたえ：${pq.q.choices[pq.q.ans]}　／　${pq.q.explain}`;
    $("quiz-feedback").classList.remove("hidden");
  }

  async function resolveQuizAction() {
    $("quiz-modal").classList.add("hidden");
    if (!battle || !battle.pendingQuiz) return;
    const pq = battle.pendingQuiz;
    battle.pendingQuiz = null;
    const { actorIdx, actionType, isCorrect, isJust, q } = pq;
    const p = PARTY_DEF[actorIdx];

    if (!isCorrect) {
      battle.lastHitJust = false;
      showBanner(`${p.name} は 少し ためらった…`, 900);
      endHeroTurn(actorIdx);
      return;
    }
    battle.lastHitJust = !!isJust;

    if (actionType === "special") {
      save.mp[actorIdx] = Math.max(0, save.mp[actorIdx] - 8);
      setHeroFrame(actorIdx, 2);
      if (p.specialType === "heal_buff") {
        window.gameAudio.sfxHeal();
        await playCutin(p.cutinHeal, "虹色ハーモニー！");
        battle.heroes.forEach(h => {
          if (save.hp[h.idx] > 0) save.hp[h.idx] = Math.min(getMaxHp(h.idx), save.hp[h.idx] + 35);
        });
        battle.harmonyBuff = (battle.harmonyBuff || 0) + 2;
        save.bond = Math.min(100, save.bond + 15);
        showVfx(2, 1);
        showFloating("+35 HP & ATK↑", 70, 48, "heal");
        showBanner("🎵 虹色ハーモニー！ HP+35＆次2回の味方攻撃1.35倍＆きずな+15%！", 1500);
      } else if (p.specialType === "heal_party") {
        window.gameAudio.sfxHeal();
        let revived = 0;
        battle.heroes.forEach(h => {
          const mhp = getMaxHp(h.idx);
          if (save.hp[h.idx] <= 0) {
            save.hp[h.idx] = Math.round(mhp * 0.4);
            revived++;
          } else {
            save.hp[h.idx] = Math.min(mhp, save.hp[h.idx] + 70);
          }
        });
        showVfx(2, 1);
        showFloating(revived > 0 ? "+70 HP & 蘇生!" : "+70 HP", 70, 48, "heal");
        showBanner(revived > 0 ? "✨ ことばの癒し！ 大回復＆たおれた仲間を蘇生！" : "✨ ことばの癒し！ パーティ全員の HP が 70 回復！", 1400);
      } else if (p.specialType === "guard_buff") {
        battle.guardStacks = (battle.guardStacks || 0) + 2;
        window.gameAudio.sfxMagic();
        showVfx(3, 1);
        showBanner("🛡 きゅうりガード発動！ 2回分の60%軽減＆反撃カウンター！", 1400);
        dealDamageToEnemy(Math.round(getAtk(actorIdx) * 1.35), q.subject, true, false, 1);
      } else if (p.specialType === "sage_atk") {
        window.gameAudio.sfxMagic();
        await playCutin(p.cutin, `${p.name}・${p.specialName}！`);
        save.bond = Math.min(100, save.bond + 25);
        showBanner("👓 ちえの光！ 弱点無視でシールド2破壊＆きずな+25%！", 1400);
        lungeHero(actorIdx);
        dealDamageToEnemy(Math.round(getAtk(actorIdx) * 1.75), "mix", true, false, 2);
      } else {
        window.gameAudio.sfxMagic();
        await playCutin(p.cutin, `${p.name}・${p.specialName}！`);
        const mult = 2.0 + Math.min(1.1, save.combo * 0.16);
        showBanner(`💥 コンボ斬り！（${save.combo}コンボ・弱点なら盾2破壊）`, 1300);
        lungeHero(actorIdx);
        dealDamageToEnemy(Math.round(getAtk(actorIdx) * mult), q.subject, true, false, 2);
      }
    } else {
      setHeroFrame(actorIdx, 1);
      lungeHero(actorIdx);
      window.gameAudio.sfxMagic();
      const mult = p.skillMult || 1.6;
      dealDamageToEnemy(Math.round(getAtk(actorIdx) * mult), q.subject, true, false, 1);
    }

    // GIFアニメ終了タイマーが自動で待機/ピンチへ復帰します
    if (battle && !battle.finished) endHeroTurn(actorIdx);
  }

  async function doNormalAttack() {
    if (!battle || battle.finished) return;
    const i = battle.activeActor;
    if (i === null || battle.paused) return;
    battle.paused = true;
    renderBattleUI();
    setHeroFrame(i, 1);
    lungeHero(i);
    window.gameAudio.sfxHit();
    const shielded = !!(battle.enemy && !battle.enemy.broken && battle.enemy.shield > 0);
    const dmg = shielded ? Math.max(4, Math.round(getAtk(i) * 0.35)) : getAtk(i);
    if (shielded) {
      showBanner("🛡 シールドに阻まれた！『✨ 特技クイズ』で弱点をついてブレイクしよう！", 1400);
    } else {
      showBanner(`💥 ${PARTY_DEF[i].name} の ブレイク追撃！！`, 950);
    }
    dealDamageToEnemy(dmg, null, false, false, 0);
    // GIFアニメ終了タイマーが自動で待機/ピンチへ復帰します
    if (battle && !battle.finished) {
      endHeroTurn(i);
    }
  }

  async function doUniteAttack() {
    if (!battle || battle.finished) return;
    const i = battle.activeActor;
    if (i === null || save.bond < 100 || battle.paused) return;
    battle.paused = true;
    save.bond = 0;
    renderBattleUI();
    window.gameAudio.sfxBreak();
    const cnt = battle.heroes.length;
    const cutinImg = cnt === 1 ? PARTY_DEF[0].cutinUlt : "assets/cutins/cutin_party_unite5.jpg";
    const cutinLabel = cnt === 1
      ? "ゆっこ先生・レゾナンスソロ！"
      : (cnt === 5 ? "5人のきずな・グランドシンフォニー！" : `${cnt}人のきずな・ハーモニーアタック！`);
    await playCutin(cutinImg, cutinLabel);
    if (!battle || battle.finished) return;
    battle.heroes.forEach(h => { if (save.hp[h.idx] > 0) lungeHero(h.idx); });
    showVfx(0, 2);
    const avgAtk = battle.heroes.reduce((s, h) => s + getAtk(h.idx), 0) / cnt;
    const baseUniteAtk = Math.max(26 + (save.level - 1) * 4, avgAtk);
    const mult = cnt === 1 ? 3.8 : (cnt === 5 ? 5.2 : 3.6 + cnt * 0.35);
    const dmg = Math.round(baseUniteAtk * mult);
    dealDamageToEnemy(dmg, "mix", true, true, 2);
    if (battle && !battle.finished) endHeroTurn(i);
  }

  // =========================================================
  // 敵撃破演出 ＆ 勝利・レベルアップ豪華演出
  // =========================================================
  let celebOnClose = null;
  let celebTimers = [];

  function clearCelebTimers() {
    celebTimers.forEach(t => clearTimeout(t));
    celebTimers = [];
  }

  function playEnemyDefeatFx(isBoss, enemy) {
    return new Promise(resolve => {
      // 第1段階：黒い霧をはらうインパクト演出
      if (isBoss) window.gameAudio.sfxBossDefeat();
      else window.gameAudio.sfxEnemyDefeat();

      const flash = $("battle-flash");
      if (flash) {
        flash.classList.remove("hidden", "boss");
        void flash.offsetWidth;
        if (isBoss) flash.classList.add("boss");
        setTimeout(() => {
          flash.classList.add("hidden");
          flash.classList.remove("boss");
        }, isBoss ? 920 : 460);
      }

      const screen = $("screen-battle");
      if (isBoss && screen) {
        screen.classList.remove("boss-shake");
        void screen.offsetWidth;
        screen.classList.add("boss-shake");
        setTimeout(() => screen.classList.remove("boss-shake"), 720);
        showVfx(3, 1);
        setTimeout(() => showVfx(2, 0), 240);
        setTimeout(() => showVfx(3, 2), 480);
      }

      const sp = $("enemy-sprite");
      if (sp) {
        sp.classList.remove("shake", "defeat-normal", "defeat-boss", "redeem-happy");
        void sp.offsetWidth;
        sp.classList.add("shake");
      }

      const burst = $("enemy-burst-layer");
      if (burst) {
        burst.innerHTML = "";
        const count = isBoss ? 30 : 18;
        const palette = isBoss
          ? ["#ffffff", "#fde047", "#fb923c", "#f472b6", "#38bdf8", "#c084fc"]
          : ["#ffffff", "#fde047", "#7dd3fc", "#4ade80"];
        for (let i = 0; i < count; i++) {
          const p = document.createElement("div");
          p.className = "burst-particle" + (i % 2 === 0 ? " star" : "");
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
          const dist = (isBoss ? 80 : 50) + Math.random() * (isBoss ? 95 : 65);
          p.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
          p.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist)}px`);
          p.style.setProperty("--p-col", palette[i % palette.length]);
          p.style.setProperty("--p-dur", `${(isBoss ? 0.72 : 0.54) + Math.random() * 0.2}s`);
          burst.appendChild(p);
        }
      }

      // 第2段階：思い出し（改心）演出 — 笑顔の『良いバージョン』に変化＋セリフ吹き出し＆音符
      const phase2Delay = isBoss ? 780 : 480;
      const phase2Dur = isBoss ? 1550 : 1220;

      setTimeout(() => {
        window.gameAudio.sfxHeal();
        if (sp && enemy) {
          sp.classList.remove("broken", "shake", "defeat-normal", "defeat-boss", "enraged");
          setEnemyAnim("redeem", 0);
          void sp.offsetWidth;
          sp.classList.add("redeem-happy");
        }
        const bubble = $("enemy-redeem-bubble");
        if (bubble && enemy) {
          bubble.textContent = getRedeemQuote(enemy.name);
          bubble.classList.remove("hidden");
        }
        if (burst) {
          const icons = ["🎵", "✨", "💛", "🎶", "🌸", "⭐"];
          for (let i = 0; i < (isBoss ? 14 : 9); i++) {
            const note = document.createElement("div");
            note.className = "redeem-note";
            note.textContent = icons[i % icons.length];
            const nx = Math.round((Math.random() - 0.5) * 190);
            const ny = Math.round(-55 - Math.random() * 95);
            note.style.setProperty("--nx", `${nx}px`);
            note.style.setProperty("--ny", `${ny}px`);
            note.style.setProperty("--n-dur", `${(0.9 + Math.random() * 0.45).toFixed(2)}s`);
            burst.appendChild(note);
          }
        }
        showBanner(
          isBoss
            ? `🌟 ${enemy ? enemy.name : "ボス"} が 本来の笑顔を 思い出した！！`
            : `✨ ${enemy ? enemy.name : "魔物"} が 笑顔を 思い出した！`,
          phase2Dur
        );
      }, phase2Delay);

      setTimeout(() => {
        const bubble = $("enemy-redeem-bubble");
        if (bubble) bubble.classList.add("hidden");
        resolve();
      }, phase2Delay + phase2Dur);
    });
  }

  function spawnConfetti(count = 40) {
    const layer = $("confetti-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const colors = ["#facc15", "#38bdf8", "#4ade80", "#f472b6", "#fb923c", "#c084fc", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.setProperty("--c-x", `${(Math.random() * 100).toFixed(1)}%`);
      piece.style.setProperty("--c-col", colors[i % colors.length]);
      piece.style.setProperty("--c-dur", `${(1.9 + Math.random() * 1.8).toFixed(2)}s`);
      piece.style.setProperty("--c-delay", `${(Math.random() * 1.2).toFixed(2)}s`);
      layer.appendChild(piece);
    }
  }

  function closeCelebrationModal() {
    clearCelebTimers();
    const ov = $("celebration-overlay");
    if (ov) ov.classList.add("hidden");
    const layer = $("confetti-layer");
    if (layer) layer.innerHTML = "";
    document.querySelectorAll("#battle-party-zone .hero-slot.victory-hop").forEach(el => {
      el.classList.remove("victory-hop");
    });
    const cb = celebOnClose;
    celebOnClose = null;
    if (typeof cb === "function") cb();
  }

  function showCelebrationModal(opts) {
    const ov = $("celebration-overlay");
    if (!ov) {
      if (opts && typeof opts.onClose === "function") opts.onClose();
      return;
    }
    clearCelebTimers();
    celebOnClose = opts.onClose || null;

    const leveledUp = opts.newLv > opts.oldLv;
    const lvDiff = Math.max(0, opts.newLv - opts.oldLv);

    $("celeb-kicker").textContent = opts.kicker || (leveledUp ? "LEVEL UP!" : "VICTORY!");
    $("celeb-title").textContent = opts.title || "🎉 バトルに しょうり！";

    const pills = [];
    if (opts.expGain > 0) pills.push(`<span class="celeb-reward-pill">⭐ EXP +${opts.expGain}</span>`);
    if (opts.goldGain > 0) pills.push(`<span class="celeb-reward-pill gold">🪙 +${opts.goldGain} G</span>`);
    if (opts.bondGain > 0) pills.push(`<span class="celeb-reward-pill bond">💖 きずな +${opts.bondGain}%</span>`);
    if (opts.extraPill) pills.push(`<span class="celeb-reward-pill">${opts.extraPill}</span>`);
    $("celeb-rewards").innerHTML = pills.join("");

    const lvLabel = $("celeb-lv-label");
    const expText = $("celeb-exp-text");
    const expFill = $("celeb-exp-fill");
    const lvBanner = $("celeb-lv-banner");
    const statsGrid = $("celeb-stats-grid");
    const milestoneEl = $("celeb-milestone");

    lvLabel.textContent = `Lv.${opts.oldLv}`;
    expText.textContent = `EXP ${opts.oldExp} / 100`;
    expFill.style.transition = "none";
    expFill.style.width = `${Math.min(100, Math.max(0, opts.oldExp))}%`;
    void expFill.offsetWidth;
    expFill.style.transition = "";

    lvBanner.classList.add("hidden");
    statsGrid.classList.add("hidden");
    statsGrid.innerHTML = "";

    if (opts.milestone) {
      milestoneEl.innerHTML = `
        ${opts.milestone.img ? `<img src="${opts.milestone.img}" alt="milestone">` : ""}
        <div class="celeb-milestone-text">${opts.milestone.html}</div>
      `;
      milestoneEl.classList.remove("hidden");
    } else {
      milestoneEl.classList.add("hidden");
      milestoneEl.innerHTML = "";
    }

    spawnConfetti(leveledUp || opts.milestone ? 52 : 24);
    ov.classList.remove("hidden");

    if (leveledUp) {
      celebTimers.push(setTimeout(() => {
        expFill.style.width = "100%";
        expText.textContent = "EXP 100 / 100";
      }, 120));

      celebTimers.push(setTimeout(() => {
        window.gameAudio.sfxLevelUp();
        lvLabel.textContent = `Lv.${opts.newLv}`;
        expText.textContent = `EXP ${opts.newExp} / 100`;
        expFill.style.transition = "none";
        expFill.style.width = "0%";
        void expFill.offsetWidth;
        expFill.style.transition = "";
        expFill.style.width = `${Math.min(100, Math.max(0, opts.newExp))}%`;

        lvBanner.textContent = `✨ LEVEL UP! Lv.${opts.oldLv} → Lv.${opts.newLv}（HP・MP全回復！） ✨`;
        lvBanner.classList.remove("hidden");

        const activeIndices = getActivePartyIndices();
        statsGrid.innerHTML = activeIndices.map(idx => {
          const p = PARTY_DEF[idx];
          const hpAdd = (p.hpGrowth || 16) * lvDiff;
          const mpAdd = 6 * lvDiff;
          const atkAdd = (p.atkGrowth || 4) * lvDiff;
          return `
            <div class="celeb-stat-card">
              <div class="celeb-stat-name">${p.name}</div>
              <div class="celeb-stat-gains">
                <span class="gain-chip">HP +${hpAdd}</span>
                <span class="gain-chip mp">MP +${mpAdd}</span>
                <span class="gain-chip atk">こうげき +${atkAdd}</span>
              </div>
            </div>
          `;
        }).join("");
        statsGrid.classList.remove("hidden");
      }, 900));
    } else {
      celebTimers.push(setTimeout(() => {
        expFill.style.width = `${Math.min(100, Math.max(0, opts.newExp))}%`;
        expText.textContent = `EXP ${opts.newExp} / 100`;
      }, 120));
    }
  }

  function showFieldLevelUp(oldLv, oldExp, expGain, sourceLabel) {
    showCelebrationModal({
      kicker: "LEVEL UP!",
      title: `🌟 ${sourceLabel}で レベルアップ！`,
      expGain,
      bondGain: 0,
      oldLv,
      newLv: save.level,
      oldExp,
      newExp: save.exp,
      milestone: null,
      onClose: null,
    });
  }

  function dealDamageToEnemy(baseDmg, subject, isQuizHit, isUnite = false, shieldBreak = 1) {
    if (!battle || battle.finished || !battle.enemy || battle.enemy.hp <= 0) return;
    const e = battle.enemy;
    const isWeak = subject === "mix" || (subject && e.weak.includes(subject));
    let dmg = baseDmg;
    if (battle.harmonyBuff > 0) {
      dmg = Math.round(dmg * 1.35);
      battle.harmonyBuff--;
    }
    if (save.combo >= 10) dmg = Math.round(dmg * 1.30);
    else if (save.combo >= 5) dmg = Math.round(dmg * 1.20);
    else if (save.combo >= 3) dmg = Math.round(dmg * 1.10);

    if (isQuizHit && battle.lastHitJust) {
      dmg = Math.round(dmg * 1.25);
      battle.lastHitJust = false;
      showFloating("⚡JUST!", 28, 16, "break");
    }
    const buddy = getActiveBuddy();
    if (buddy && buddy.buddy) {
      if (buddy.buddy.type === "all" || (subject && buddy.buddy.type === subject)) {
        dmg = Math.round(dmg * (1 + buddy.buddy.val));
      }
    }
    if (isWeak) dmg = Math.round(dmg * 1.35);
    if (e.broken) dmg = Math.round(dmg * 2.0);

    e.hp = Math.max(0, e.hp - dmg);
    const sp = $("enemy-sprite");
    setEnemyAnim("hurt", 480);
    sp.classList.remove("shake");
    void sp.offsetWidth;
    sp.classList.add("shake");

    if (!isUnite) {
      if (subject === "math") showVfx(0, 0);
      else if (subject === "jp") showVfx(1, 0);
      else showVfx(2, 2);
    }

    showFloating(`-${dmg}`, 28, 36, e.broken || isUnite ? "crit" : "");

    if (isQuizHit && isWeak && !e.broken && shieldBreak > 0) {
      e.shield = Math.max(0, e.shield - shieldBreak);
      if (e.shield === 0) {
        e.broken = true;
        e.stunTurns = 2;
        window.gameAudio.sfxBreak();
        showFloating("BREAK!", 28, 22, "break");
        if (e.chargeTurns > 0) {
          e.chargeTurns = 0;
          save.bond = Math.min(100, save.bond + 15);
          showBanner("💥 BREAKで大技を阻止！！ きずな+15%＆ダメージ2倍！", 1800);
        } else {
          showBanner("💥 BREAK！ 敵が うごけなくなった（ダメージ2倍）！", 1600);
        }
      }
    }

    const isLastEnemyNow = battle.enemyIdx + 1 >= battle.stage.enemies.length;
    const isBossNow = !!(e.finalBoss || (battle.stage && battle.stage.isBoss && isLastEnemyNow));
    if (e.hp > 0 && isBossNow && !e.enraged && e.hp <= Math.floor(e.maxHp * 0.5)) {
      e.enraged = true;
      e.chargeTurns = 2;
      window.gameAudio.sfxBreak();
      showBanner(`🔥 ${e.name} が 本気モードに突入！ 2ターン後の大技をブレイクで止めろ！`, 1900);
    }

    updateEnemyHUD();

    if (e.hp <= 0) {
      const isLastEnemy = battle.enemyIdx + 1 >= battle.stage.enemies.length;
      const isBossEnemy = !!(e.finalBoss || (battle.stage && battle.stage.isBoss && isLastEnemy));
      battle.waveTransition = true;
      battle.paused = true;
      renderBattleUI();
      showBanner(isBossEnemy ? `💥 ${e.name} を うちたおした！！` : `✨ ${e.name} を たおした！`, isBossEnemy ? 1400 : 950);
      if (waveTimer) clearTimeout(waveTimer);
      playEnemyDefeatFx(isBossEnemy, e).then(() => {
        if (!battle || battle.finished) return;
        if (!isLastEnemy) {
          const goNextWave = () => {
            if (!battle || battle.finished) return;
            battle.enemyIdx++;
            loadEnemy(battle.enemyIdx);
            battle.waveTransition = false;
            battle.paused = false;
            showBanner(`つぎの敵 ${battle.enemy.name} が あらわれた！`, 1400);
            renderBattleUI();
          };
          if (!battle.isSymbol && !battle.isReview) {
            openDungeonFork(goNextWave);
          } else {
            goNextWave();
          }
        } else {
          finishBattle(true);
        }
      });
    }
  }

  function endHeroTurn(actorIdx) {
    if (!battle) return;
    battle.lastHitJust = false;
    const buddy = getActiveBuddy();
    if (buddy && buddy.buddy && buddy.buddy.type === "regen" && !battle.finished) {
      const healAmt = buddy.buddy.val;
      battle.heroes.forEach(bh => {
        if (save.hp[bh.idx] > 0) {
          save.hp[bh.idx] = Math.min(getMaxHp(bh.idx), save.hp[bh.idx] + healAmt);
        }
      });
    }
    const h = getBattleHero(actorIdx);
    if (h) h.atb = 0;
    battle.activeActor = null;
    if (!battle.waveTransition && !battle.finished) {
      battle.paused = false;
    }
    renderBattleUI();
  }

  function openBattleItemModal(pickingItemId = null) {
    if (!battle || battle.finished || battle.activeActor === null || battle.paused) return;
    ensureEquipSave(save);
    const list = $("battle-item-list");
    if (!list) return;

    if (pickingItemId && ITEM_CATALOG[pickingItemId]) {
      const it = ITEM_CATALOG[pickingItemId];
      const needKo = it.target === "single_ko";
      list.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div style="font-weight:900;color:#fde047;">👉 ${it.icon} ${it.name} を だれにつかう？</div>
          <button class="btn-small" id="btn-battle-item-back">◀ もどる</button>
        </div>
        ${battle.heroes.map(h => {
          const p = PARTY_DEF[h.idx];
          const hp = save.hp[h.idx], mhp = getMaxHp(h.idx);
          const mp = save.mp[h.idx], mmp = getMaxMp(h.idx);
          const isKo = hp <= 0;
          const disabled = needKo ? !isKo : isKo;
          return `
            <button class="battle-item-btn" data-target-hero="${h.idx}" ${disabled ? "disabled" : ""}>
              <div>
                <div style="font-weight:800;font-size:0.95rem;">${p.name}${isKo ? "（せんとうふのう）" : ""}</div>
                <div style="font-size:0.8rem;color:#cbd5e1;">HP ${hp}/${mhp} ／ MP ${mp}/${mmp}</div>
              </div>
              <span class="shop-item-owned">${disabled ? "対象外" : "えらぶ"}</span>
            </button>
          `;
        }).join("")}
      `;
      const backBtn = $("btn-battle-item-back");
      if (backBtn) backBtn.addEventListener("click", () => openBattleItemModal(null));
      list.querySelectorAll("[data-target-hero]:not(:disabled)").forEach(btn => {
        btn.addEventListener("click", () => useBattleItem(pickingItemId, Number(btn.dataset.targetHero)));
      });
      $("battle-item-modal").classList.remove("hidden");
      return;
    }

    const all = Object.values(ITEM_CATALOG);
    list.innerHTML = all.map(it => {
      const cnt = save.items[it.id] || 0;
      return `
        <button class="battle-item-btn" data-use-item="${it.id}" ${cnt <= 0 ? "disabled" : ""}>
          <div>
            <div style="font-weight:800;font-size:0.95rem;">${it.icon} ${it.name}${it.rareItem ? " <span style='color:#fde047;font-size:0.75rem;'>★貴重</span>" : ""}</div>
            <div style="font-size:0.78rem;color:#cbd5e1;">${it.desc}</div>
          </div>
          <span class="shop-item-owned">残り ${cnt}</span>
        </button>
      `;
    }).join("");
    list.querySelectorAll(".battle-item-btn:not(:disabled)").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.useItem;
        const it = ITEM_CATALOG[id];
        if (it && (it.target === "single" || it.target === "single_ko")) {
          window.gameAudio.sfxConfirm();
          openBattleItemModal(id);
        } else {
          useBattleItem(id, null);
        }
      });
    });
    $("battle-item-modal").classList.remove("hidden");
  }

  function useBattleItem(itemId, targetIdx = null) {
    if (!battle || battle.finished || battle.activeActor === null) return;
    ensureEquipSave(save);
    if ((save.items[itemId] || 0) <= 0) return;
    const actorIdx = battle.activeActor;
    const it = ITEM_CATALOG[itemId];
    const tIdx = targetIdx !== null ? targetIdx : actorIdx;
    const tHero = PARTY_DEF[tIdx];
    save.items[itemId]--;
    $("battle-item-modal").classList.add("hidden");
    battle.paused = true;
    renderBattleUI();

    if (itemId === "itm_potion") {
      window.gameAudio.sfxHeal();
      if (save.hp[tIdx] > 0) save.hp[tIdx] = Math.min(getMaxHp(tIdx), save.hp[tIdx] + 80);
      showVfx(2, 1);
      showFloating("+80 HP", 70, 48, "heal");
      showBanner(`${it.icon} ${it.name}！ ${tHero.name} の HP が 80 回復！`, 1400);
    } else if (itemId === "itm_melon_pan") {
      window.gameAudio.sfxHeal();
      if (save.hp[tIdx] > 0) save.hp[tIdx] = Math.min(getMaxHp(tIdx), save.hp[tIdx] + 180);
      showVfx(2, 1);
      showFloating("+180 HP", 70, 48, "heal");
      showBanner(`${it.icon} ${it.name}！ ${tHero.name} の HP が 180 大回復！`, 1400);
    } else if (itemId === "itm_ether") {
      window.gameAudio.sfxHeal();
      save.mp[tIdx] = Math.min(getMaxMp(tIdx), save.mp[tIdx] + 30);
      showVfx(2, 1);
      showFloating("+30 MP", 70, 48, "heal");
      showBanner(`${it.icon} ${it.name}！ ${tHero.name} の MP が 30 回復！`, 1400);
    } else if (itemId === "itm_melody_honey") {
      window.gameAudio.sfxHeal();
      save.mp[tIdx] = Math.min(getMaxMp(tIdx), save.mp[tIdx] + 70);
      showVfx(2, 1);
      showFloating("+70 MP", 70, 48, "heal");
      showBanner(`${it.icon} ${it.name}！ ${tHero.name} の MP が 70 大回復！`, 1400);
    } else if (itemId === "itm_revive_bell") {
      window.gameAudio.sfxHeal();
      const mhp = getMaxHp(tIdx);
      save.hp[tIdx] = Math.max(1, Math.round(mhp * 0.5));
      showVfx(2, 1);
      showFloating("復活!", 70, 46, "heal");
      showBanner(`${it.icon} ${it.name}！ ${tHero.name} が戦線に復活した！`, 1400);
    } else if (itemId === "itm_bento") {
      window.gameAudio.sfxFanfare();
      battle.heroes.forEach(h => {
        if (save.hp[h.idx] > 0) save.hp[h.idx] = getMaxHp(h.idx);
        save.mp[h.idx] = getMaxMp(h.idx);
      });
      showVfx(2, 1);
      showFloating("全員HP・MP全回復!", 70, 46, "heal");
      showBanner(`${it.icon} ${it.name}！ パーティ全員の HP・MP が まんたんになった！`, 1550);
    } else if (itemId === "itm_miracle_chorus") {
      window.gameAudio.sfxFanfare();
      battle.heroes.forEach(h => {
        save.hp[h.idx] = getMaxHp(h.idx);
        save.mp[h.idx] = getMaxMp(h.idx);
      });
      showVfx(2, 1);
      showFloating("全員復活&全回復!", 70, 46, "heal");
      showBanner(`${it.icon} ${it.name}！ 奇跡の響きで全員が復活＆完全回復した！`, 1650);
    } else if (itemId === "itm_candy") {
      window.gameAudio.sfxMagic();
      save.bond = Math.min(100, save.bond + 35);
      showFloating("きずな+35%", 70, 42, "heal");
      showBanner(`${it.icon} ${it.name}！ きずなゲージが 35% アップ！`, 1400);
    } else if (itemId === "itm_cucumber_pickles") {
      window.gameAudio.sfxMagic();
      battle.guardStacks = (battle.guardStacks || 0) + 2;
      showFloating("反撃ガード×2!", 70, 44, "heal");
      showBanner(`${it.icon} ${it.name}！ 反撃ガードを 2回ぶん はった！`, 1400);
    } else if (itemId === "itm_tempo_metronome") {
      window.gameAudio.sfxMagic();
      battle.heroes.forEach(h => {
        if (save.hp[h.idx] > 0) h.atb = Math.min(100, (h.atb || 0) + 55);
      });
      showFloating("ATB+55!", 70, 44, "heal");
      showBanner(`${it.icon} ${it.name}！ 味方全員の行動ゲージが 一気に進んだ！`, 1400);
    } else if (itemId === "itm_hint_scroll") {
      window.gameAudio.sfxBreak();
      battle.harmonyBuff = (battle.harmonyBuff || 0) + 1;
      const e = battle.enemy;
      if (e && !e.broken && e.shield > 0) {
        e.shield = Math.max(0, e.shield - 1);
        if (e.shield === 0) {
          e.broken = true;
          e.stunTurns = 2;
          if (e.chargeTurns > 0) {
            e.chargeTurns = 0;
            save.bond = Math.min(100, save.bond + 15);
          }
          showFloating("BREAK!", 28, 22, "break");
        }
        updateEnemyHUD();
      }
      showBanner(`${it.icon} ${it.name}！ 敵のシールド破壊＆攻撃力アップ！`, 1400);
    } else if (itemId === "itm_chalk_bomb") {
      window.gameAudio.sfxBreak();
      showBanner(`${it.icon} ${it.name}！ まぶしい閃光が敵を貫く！`, 1400);
      dealDamageToEnemy(95, "math", true, false, 1);
    } else if (itemId === "itm_lullaby_box") {
      window.gameAudio.sfxMagic();
      battle.enemyAtb = 0;
      if (battle.enemy && battle.enemy.enraged && battle.enemy.chargeTurns > 0) {
        battle.enemy.chargeTurns++;
        updateEnemyHUD();
      }
      showFloating("敵ATBリセット!", 28, 26, "break");
      showBanner(`${it.icon} ${it.name}！ 敵がうっとりして動きが遅れた！`, 1450);
    }
    persist();
    setTimeout(() => {
      if (battle && !battle.finished) endHeroTurn(actorIdx);
    }, 650);
  }

  function openDungeonFork(onDone) {
    const modal = $("dungeon-fork-modal");
    if (!modal) { onDone(); return; }
    modal.classList.remove("hidden");
    const chestBtn = $("btn-fork-chest");
    const fireBtn = $("btn-fork-fire");
    const riddleBtn = $("btn-fork-riddle");

    if (chestBtn) chestBtn.onclick = () => {
      modal.classList.add("hidden");
      ensureEquipSave(save);
      const g = 50 + Math.floor(Math.random() * 35);
      save.gold += g;
      const pickedId = pickRandomConsumableId();
      save.items[pickedId] = (save.items[pickedId] || 0) + 1;
      persist();
      updateHudPills();
      window.gameAudio.sfxFanfare();
      showBanner(`🎁 光る宝箱！ +${g}G と『${ITEM_CATALOG[pickedId].name}』を手に入れた！`, 1800);
      setTimeout(onDone, 900);
    };

    if (fireBtn) fireBtn.onclick = () => {
      modal.classList.add("hidden");
      window.gameAudio.sfxHeal();
      battle.heroes.forEach(h => {
        const mhp = getMaxHp(h.idx), mmp = getMaxMp(h.idx);
        if (save.hp[h.idx] > 0) save.hp[h.idx] = Math.min(mhp, save.hp[h.idx] + Math.round(mhp * 0.4));
        save.mp[h.idx] = Math.min(mmp, save.mp[h.idx] + Math.round(mmp * 0.3));
      });
      persist();
      renderBattleUI();
      showBanner("🔥 あたたかい焚き火でひと休み！ HP+40%・MP+30%回復！", 1600);
      setTimeout(onDone, 900);
    };

    if (riddleBtn) riddleBtn.onclick = async () => {
      modal.classList.add("hidden");
      if (questionsPool.length === 0) questionsPool = await safeLoadQuestions(save.grade);
      const picked = [pickQuestion("mix", { ignoreReview: true })];
      questQuizState = {
        quest: { title: "🧩 なぞなぞの扉（正解で次の敵を弱体化！）", giver: "なぞなぞの扉" },
        list: picked,
        idx: 0,
        correct: 0,
        answered: false,
        onRiddleFinish: onDone,
      };
      renderQuestQuiz();
      $("quest-quiz-modal").classList.remove("hidden");
    };
  }

  async function startDailyChallenge() {
    ensureEquipSave(save);
    if (save.dailyDoneDate === getTodayKey()) {
      showMapToast("📅 今日のデイリーチャレンジはクリア済み！ また明日チャレンジしてね！");
      return;
    }
    if (questionsPool.length === 0) questionsPool = await safeLoadQuestions(save.grade);
    const picked = [
      pickQuestion("math", { ignoreReview: true }),
      pickQuestion("jp", { ignoreReview: true }),
      pickQuestion("mix", { ignoreReview: true }),
    ];
    questQuizState = {
      quest: { title: "📅 今日のデイリーチャレンジ（2問以上正解でクリア！）", giver: "ゆっこ先生" },
      list: picked,
      idx: 0,
      correct: 0,
      answered: false,
      isDaily: true,
    };
    window.gameAudio.sfxConfirm();
    renderQuestQuiz();
    $("quest-quiz-modal").classList.remove("hidden");
  }

  function finishBattle(win) {
    if (!battle || battle.finished) return;
    battle.finished = true;
    battle.paused = true;
    clearBattleTimers();
    renderBattleUI();

    const finishedStageId = battle.stage ? battle.stage.id : null;
    const wasSymbol = !!battle.isSymbol;

    if (!win) {
      activeQuestBattle = null;
      const lostGold = Math.floor((save.gold || 0) * 0.2);
      save.gold = Math.max(0, (save.gold || 0) - lostGold);
      showBanner(`全滅してしまった… 所持金 -${lostGold}G で 港町へ もどります`, 2400);
      PARTY_DEF.forEach((_, i) => {
        save.hp[i] = Math.max(1, Math.round(getMaxHp(i) * 0.6));
        save.mp[i] = Math.round(getMaxMp(i) * 0.6);
      });
      persist();
      updateHudPills();
      battleEndTimer = setTimeout(() => {
        battleEndTimer = null;
        battle = null;
        showScreen("town");
      }, 2400);
      return;
    }

    battle.heroes.forEach((h, pos) => {
      if ((save.hp[h.idx] ?? 0) > 0) {
        setHeroAnim(h.idx, "victory", 0);
        const slot = $(`hero-slot-${h.idx}`) || document.querySelectorAll("#battle-party-zone .hero-slot")[pos];
        if (slot) slot.classList.add("victory-hop");
      }
    });
    window.gameAudio.sfxFanfare();

    // 倒した魔物を冒険図鑑に記録
    if (!save.defeatedMonsters || typeof save.defeatedMonsters !== "object") save.defeatedMonsters = {};
    if (battle.stage && Array.isArray(battle.stage.enemies)) {
      battle.stage.enemies.forEach(en => {
        if (en && en.name) save.defeatedMonsters[en.name] = (save.defeatedMonsters[en.name] || 0) + 1;
      });
    }

    const oldLv = save.level;
    const oldExp = save.exp;
    const curStage = battle.stage || null;
    const isSubDng = !!(curStage && curStage.isSubDungeon);
    const firstClearNow = !!(finishedStageId && !save.cleared.includes(finishedStageId));
    const buddy = getActiveBuddy();
    let expGain = battle.isRare ? 150 : (battle.isSymbol ? (35 + save.grade * 5) : (battle.isReview ? 80 : (isSubDng ? 95 + save.grade * 10 : 60 + save.grade * 10)));
    let goldGain = (isSubDng && firstClearNow && curStage.rewardGold)
      ? curStage.rewardGold
      : (battle.isRare ? 200 : (battle.isSymbol ? (35 + save.grade * 8) : (battle.isReview ? 50 : 75 + save.grade * 15)));
    let bondGain = battle.isRare ? 30 : (battle.isSymbol ? 10 : 0);
    if (buddy && buddy.buddy) {
      if (buddy.buddy.type === "exp") expGain = Math.round(expGain * (1 + buddy.buddy.val));
      if (buddy.buddy.type === "gold") goldGain = Math.round(goldGain * (1 + buddy.buddy.val));
      if (buddy.buddy.type === "bond") bondGain += buddy.buddy.val;
    }
    ensureEquipSave(save);
    save.gold += goldGain;
    save.exp += expGain;
    if (bondGain > 0) save.bond = Math.min(100, save.bond + bondGain);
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

    let newlyRecruited = null;
    let unlockedWindCrystalNow = false;
    let unlockedShipTimberNow = false;
    let unlockedShipVehicleNow = false;
    let unlockedAirshipNow = false;
    let unlockedAirshipWingNow = false;
    let unlockedAirshipVehicleNow = false;
    let unlockedContinentText = "";
    let unlockedSealNow = false;
    let wonRareEquip = null;
    const wasRare = !!battle.isRare;
    if (activeQuestBattle) {
      const qObj = activeQuestBattle;
      activeQuestBattle = null;
      if (qObj.isShipTrial) {
        if (!save.flags) save.flags = {};
        save.flags.talkedShipwright = true;
        save.flags.windRestored = true;
        save.flags.shipTimberObtained = true;
        save.flags.shipTrialPassed = true;
        save.flags.shipBossDefeated = true;
        save.flags.shipObtained = true;
        save.flags.unlockedEastContinent = true;
        save.hasShip = true;
        save.bond = Math.min(100, (save.bond || 0) + 20);
        unlockedShipVehicleNow = true;
        pendingClearStory = filterScriptByParty([
          { speaker: "🔨 造船所の親方", portrait: "villager:5", text: "すげえ！！ 『入り江の大クラーケン』まで 笑顔にしちまったな！！ これで港の航路が完全に開いたぜ！" },
          { speaker: "ナレーション", portrait: "", text: "伝説の船材と風結晶がまばゆく共鳴し、純白の帆が黄金の風をはらむ――港じゅうの拍手の中、マイ帆船『メロディ号』の進水式が盛大に執り行われた！" },
          { speaker: "🔨 造船所の親方", portrait: "villager:5", text: "約束どおり、この『メロディ号』は ゆっこ先生たちのものだ！ これで東海峡の風が静まり、『エメラルド大樹大陸』への航路も開通したぜ！" },
          { speaker: "ナレーション", portrait: "", text: "🎉 マイ帆船『⛵ メロディ号』を入手＆新大陸『エメラルド大樹大陸』が解禁された！！（きずな+20%）" },
          { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "うわーっ、苦労して造り上げたぼくらの船だ！！ さあ東の『エメラルド大樹大陸』へ まーちゃんを 探しに行こう！" },
          { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "親方さん、ありがとうございます！ フィールドの海岸で『⛵ 船』ボタンを押すか、停泊している船に歩み寄って出航しましょう！" }
        ]);
      } else if (qObj.isAirshipTrial) {
        if (!save.flags) save.flags = {};
        save.flags.talkedAirshipEng = true;
        save.flags.dockCoreObtained = true;
        save.flags.airshipWingObtained = true;
        save.flags.airshipQuizPassed = true;
        save.flags.airshipTrialBattleWon = true;
        save.flags.airshipObtained = true;
        save.hasAirship = true;
        save.bond = Math.min(100, (save.bond || 0) + 20);
        unlockedAirshipVehicleNow = true;
        pendingClearStory = filterScriptByParty([
          { speaker: "🛠 飛空艇技師長", portrait: "villager:5", text: "す、すげえ！！ 古代の『ファルコン防衛機』を 完璧に認めさせやがった！" },
          { speaker: "ナレーション", portrait: "", text: "エンジンコアと白銀の翼が黄金の光を放ち――伝説の飛空艇『メロディ・ファルコン号』が ついに完全起動した！！" },
          { speaker: "ナレーション", portrait: "", text: "🎉 伝説の飛空艇『🚀 メロディ・ファルコン号』を入手した！！（雲の上の天空エリアへ飛行可能！）" },
          { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "やったぞ！ フィールドで『🚀 飛空艇』ボタンを押せば、高い山脈を越えて 雲の上へ飛び立てるようになった！" },
          { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "うわーっ、大空の冒険だー！ まずは雲の上にある『浮遊都市アリア』と 第5章『天空の聖域』へ 飛んで行こう！" },
          { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "技師長さん、本当にありがとうございます！ 5人の想いを乗せて、いざ大空へ出発しましょう！" }
        ]);
      } else {
        completeQuest(qObj, false);
        pendingClearStory = [{ speaker: qObj.giver, portrait: "", text: qObj.complete }];
      }
    } else if (!battle.isReview && !battle.isSymbol && finishedStageId) {
      const firstClear = !save.cleared.includes(finishedStageId);
      if (firstClear) save.cleared.push(finishedStageId);
      if (!save.flags) save.flags = {};
      if (finishedStageId === "meadow" && !save.flags.windRestored) {
        save.flags.windRestored = true;
        unlockedWindCrystalNow = true;
      }
      if (finishedStageId === "sq_dng_wind" && !save.flags.shipTimberObtained) {
        save.flags.shipTimberObtained = true;
        unlockedShipTimberNow = true;
      }
      if (finishedStageId === "forest") {
        save.flags.forestRestored = true;
        if (!save.flags.unlockedSWContinent && isShipOwned()) {
          save.flags.unlockedSWContinent = true;
          save.flags.unlockedCoralIsland = true;
          unlockedContinentText = "『星潮の南西大陸』＆『サンゴの楽園島』";
        }
      }
      if (finishedStageId === "sea") {
        save.flags.seaRestored = true;
        if (!save.flags.unlockedNWContinent && isShipOwned()) {
          save.flags.unlockedNWContinent = true;
          unlockedContinentText = "『雲海と翼の北西大陸』";
        }
      }
      if (finishedStageId === "dock" && !save.flags.dockCoreObtained) {
        save.flags.dockCoreObtained = true;
        unlockedAirshipNow = true;
      }
      if (finishedStageId === "sq_dng_cloud" && !save.flags.airshipWingObtained) {
        save.flags.airshipWingObtained = true;
        unlockedAirshipWingNow = true;
      }
      if (finishedStageId === "sky") {
        save.flags.skyRestored = true;
        if (!save.flags.unlockedNEContinent && isAirshipOwned()) {
          save.flags.unlockedNEContinent = true;
          unlockedContinentText = "『白銀と聖堂の北東大陸』";
        }
      }
      if (finishedStageId === "ice_coral") {
        save.flags.silverRestored = true;
        if (!save.flags.unlockedMemoryIsland && isAirshipOwned()) {
          save.flags.unlockedMemoryIsland = true;
          unlockedContinentText = "『記憶の秘境島（せづラボ旧村）』";
        }
      }
      if (finishedStageId === "memory_vault") save.flags.scoreObtained = true;
      if (save.cleared.includes("sky") && save.cleared.includes("ice_coral") && save.cleared.includes("memory_vault") && !save.flags.citadelSealBroken) {
        save.flags.citadelSealBroken = true;
        unlockedSealNow = true;
      }
      if (finishedStageId === "citadel") {
        save.flags.epilogueCleared = true;
        save.flags.unlockedHiddenFork = true;
        save.flags.unlockedHiddenDojo = true;
      }
      // 段階的仲間加入チェック
      PARTY_DEF.forEach((p, idx) => {
        if (p.joinStage === finishedStageId && !isRecruited(p.id)) {
          if (!Array.isArray(save.recruited)) save.recruited = ["yukko"];
          save.recruited.push(p.id);
          save.hp[idx] = getMaxHp(idx);
          save.mp[idx] = getMaxMp(idx);
          newlyRecruited = p;
        }
      });
      if (isSubDng && firstClear && curStage) {
        if (curStage.rewardEquip && EQUIP_CATALOG[curStage.rewardEquip]) {
          addEquipToInventory(curStage.rewardEquip, 1);
          wonRareEquip = EQUIP_CATALOG[curStage.rewardEquip];
        }
        if (curStage.questId) {
          if (!Array.isArray(save.acceptedQuests)) save.acceptedQuests = [];
          if (!save.acceptedQuests.includes(curStage.questId)) save.acceptedQuests.push(curStage.questId);
          if (!Array.isArray(save.completedQuests)) save.completedQuests = [];
          if (!save.completedQuests.includes(curStage.questId)) save.completedQuests.push(curStage.questId);
        }
      }
      const chStory = window.SEZULABO_STORY && window.SEZULABO_STORY.chapters && window.SEZULABO_STORY.chapters[finishedStageId];
      if (chStory && chStory.clear && (firstClear || finishedStageId === "citadel")) {
        pendingClearStory = [...chStory.clear];
        if (unlockedSealNow && window.SEZULABO_STORY && window.SEZULABO_STORY.sealBrokenEvent) {
          pendingClearStory.push(...window.SEZULABO_STORY.sealBrokenEvent);
        }
      } else if (unlockedSealNow && window.SEZULABO_STORY && window.SEZULABO_STORY.sealBrokenEvent) {
        pendingClearStory = [...window.SEZULABO_STORY.sealBrokenEvent];
      }
      // ダンジョン最深部ボスを倒した後は、入口外のフィールドへ安全に帰還する
      if (currentDungeonReturn) {
        lastMapState = { ...currentDungeonReturn };
        currentDungeonReturn = null;
      }
    }
    checkTitles(false);
    persist();
    updateHudPills();
    updateVehicleButtons();

    let milestone = null;
    if (unlockedShipVehicleNow) {
      milestone = {
        img: "",
        html: `⛵ マイ帆船 <strong>『メロディ号』</strong> を入手＆新大陸 <strong>『エメラルド大樹大陸』</strong> 解禁！！<br>広大な海へ出航し、東大陸『クリスタルの森』へ冒険しよう！`,
      };
    } else if (unlockedAirshipVehicleNow) {
      milestone = {
        img: "",
        html: `🚀 伝説の飛空艇 <strong>『メロディ・ファルコン号』</strong> を入手！！<br>高い山脈を越えて雲の上の『天空の聖域』へ飛び立とう！`,
      };
    } else if (unlockedAirshipWingNow) {
      milestone = {
        img: "",
        html: `🪶 重要アイテム <strong>『白銀の翼パーツ』</strong>${wonRareEquip ? ` ＆ ${wonRareEquip.icon} <strong>『${wonRareEquip.name}』</strong>` : ""} を入手！！<br>『古代エンジンコア』とあわせて雲海峠の『🛠 飛空艇技師長』へ届けよう！`,
      };
    } else if (unlockedAirshipNow) {
      milestone = {
        img: newlyRecruited ? newlyRecruited.portrait : "",
        html: `⚙ 重要アイテム <strong>『古代エンジンコア』</strong> を入手！！<br>${newlyRecruited ? `🤝 <strong>${newlyRecruited.name}</strong> も仲間に！ ` : ""}次は『☁ 雲海の古代塔（67,86）』の『🪶 白銀の翼パーツ』も集めて『🛠 飛空艇技師長』へ届けよう！`,
      };
    } else if (unlockedShipTimberNow) {
      milestone = {
        img: "",
        html: `🪵 重要アイテム <strong>『伝説の船材』</strong>${wonRareEquip ? ` ＆ ${wonRareEquip.icon} <strong>『${wonRareEquip.name}』</strong>` : ""} を入手！！<br>『風車の風結晶』とあわせて港町の『🔨 造船所の親方』に届けよう！`,
      };
    } else if (unlockedWindCrystalNow) {
      milestone = {
        img: newlyRecruited ? newlyRecruited.portrait : "",
        html: `🍃 重要アイテム <strong>『風車の風結晶』</strong> を入手！！<br>${newlyRecruited ? `🤝 <strong>${newlyRecruited.name}</strong> も仲間に！ ` : ""}次は『🕳 風車の秘密洞窟』の『🪵 伝説の船材』も集めて『🔨 造船所の親方』へ届けよう！`,
      };
    } else if (unlockedSealNow) {
      milestone = {
        img: "",
        html: `🔓 <strong>クリスタル大聖堂の封印結界が解かれた！！</strong><br>ついに最終決戦の地・北東大陸の『クリスタル大聖堂』へ挑めるぞ！`,
      };
    } else if (unlockedContinentText) {
      milestone = {
        img: newlyRecruited ? newlyRecruited.portrait : "",
        html: `🗺 新大陸解禁！ <strong>${unlockedContinentText}</strong> への航路が開かれた！！${newlyRecruited ? `<br>🤝 <strong>${newlyRecruited.name}</strong> も 仲間に なった！！` : ""}`,
      };
    } else if (newlyRecruited) {
      milestone = {
        img: newlyRecruited.portrait,
        html: `🤝 <strong>${newlyRecruited.name}</strong> が 仲間に なった！！<br>役割：${newlyRecruited.role}`,
      };
    } else if (wonRareEquip) {
      milestone = {
        img: "",
        html: `${wonRareEquip.icon} レア装備 <strong>『${wonRareEquip.name}』</strong> を手に入れた！！<br>「⚔ 装備・お店」からすぐにそうびできるよ！`,
      };
    }

    const celebTitle = wasRare
      ? "✨ 金色レア魔物を 討伐！！"
      : (finishedStageId === "citadel" ? "🌟 響きの龍ハルモニアが 笑顔を取り戻した！！" : "🎉 バトルに しょうり！");

    battleEndTimer = setTimeout(() => {
      battleEndTimer = null;
      showCelebrationModal({
        kicker: wonRareEquip ? "DUNGEON CLEAR!" : (wasRare ? "RARE BONUS!" : "VICTORY!"),
        title: wonRareEquip ? `🏆 ${curStage.name} を 制覇！！` : celebTitle,
        expGain,
        goldGain,
        bondGain,
        oldLv,
        newLv: save.level,
        oldExp,
        newExp: save.exp,
        milestone,
        onClose: () => {
          battle = null;
          if (finishedStageId === "citadel") {
            $("ending-summary").textContent = `Lv.${save.level}（${save.grade}年生モード）で 響きの龍ハルモニアと仲直りし、世界を救いました！ おめでとう！`;
            const finalScript = pendingClearStory;
            pendingClearStory = null;
            if (finalScript && finalScript.length) {
              // まず感動フィナーレ会話劇を再生し、完了直後にエンディング画面へ遷移！
              showScreen("world");
              setTimeout(() => {
                if (mapEngine) {
                  mapEngine.openScript(finalScript, () => showScreen("ending"));
                } else {
                  showScreen("ending");
                }
              }, 160);
            } else {
              showScreen("ending");
            }
          } else {
            if (mapEngine) mapEngine.setEncounterGrace(wasSymbol ? 3.2 : 2.2);
            showScreen("world");
          }
        },
      });
    }, 550);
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
      clearBattleTimers();
      battle = null;
      showScreen("title");
    });

    $("btn-open-town").addEventListener("click", () => { window.gameAudio.sfxConfirm(); showScreen("town"); });
    $("btn-town-back").addEventListener("click", () => { window.gameAudio.sfxConfirm(); showScreen("world"); });

    // フィールド ↔ 港町 ワンタッチ切替（ダンジョン内では脱出リレミトとして機能！）
    $("btn-toggle-field-town").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      initMapEngine();
      if (!mapEngine) return;
      if (mapEngine.map && mapEngine.map.type === "dq_dungeon") {
        const ret = mapEngine.map.exitTo || currentDungeonReturn || { mapId: "field", x: 222, y: 214, dir: 0 };
        mapEngine.openDialog({
          speaker: "🚪 ダンジョン脱出（リレミト）",
          lines: ["迷路ダンジョンから脱出して フィールドへ もどりますか？"],
          confirmLabel: "外へ出る",
          confirmCb: () => {
            currentDungeonReturn = null;
            mapEngine.start(ret.mapId || ret.id || "field", ret.x, ret.y, ret.dir ?? 0);
          }
        });
        return;
      }
      if (mapEngine.currentMapId !== "field") mapEngine.start("field", 222, 214, 3);
      else mapEngine.start("town");
    });

    // 世界地図オーバーレイ
    $("btn-world-map").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      if (mapEngine) mapEngine.toggleFullMap();
    });

    // ダッシュ切替（FF6ダッシューズ風）
    $("btn-dash-toggle").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      if (!mapEngine) return;
      const on = mapEngine.toggleDash();
      $("btn-dash-toggle").textContent = on ? "🏃 ダッシュ:ON" : "🏃 ダッシュ:OFF";
    });

    // 帆船切替（自分で操作するマイ帆船）
    const shipBtn = $("btn-ship-toggle");
    if (shipBtn) {
      shipBtn.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        if (!mapEngine) return;
        mapEngine.toggleShip();
        updateVehicleButtons();
      });
    }

    // 飛空艇切替（第4章クリアで解放・山脈を越えて飛行）
    $("btn-airship-toggle").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      if (!mapEngine) return;
      mapEngine.toggleAirship();
      updateVehicleButtons();
    });

    // 定期連絡船モーダルを閉じる
    const closeFerryBtn = $("btn-close-ferry-modal");
    if (closeFerryBtn) {
      closeFerryBtn.addEventListener("click", () => {
        $("ferry-modal").classList.add("hidden");
      });
    }

    // クイック章選択メニュー
    $("btn-chapter-drawer").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      refreshWorldPins();
      $("chapter-drawer").classList.remove("hidden");
    });
    $("btn-close-chapter-drawer").addEventListener("click", () => {
      $("chapter-drawer").classList.add("hidden");
    });
    document.querySelectorAll(".chapter-card").forEach(card => {
      card.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        $("chapter-drawer").classList.add("hidden");
        if (card.dataset.stage) enterStageFlow(card.dataset.stage, { fromDrawer: true });
      });
    });

    // FF6風 十字キー＆しらべるボタン
    document.querySelectorAll(".dpad-btn").forEach(btn => {
      const dir = Number(btn.dataset.dir);
      const startMove = (e) => { e.preventDefault(); if (mapEngine) mapEngine.setPadDir(dir); };
      const stopMove = () => { if (mapEngine) mapEngine.setPadDir(null); };
      btn.addEventListener("pointerdown", startMove);
      btn.addEventListener("pointerup", stopMove);
      btn.addEventListener("pointerleave", stopMove);
      btn.addEventListener("pointercancel", stopMove);
    });
    $("btn-map-action").addEventListener("click", () => {
      if (mapEngine) mapEngine.interactFront();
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
      stayAtInnWithFade((res) => {
        if (res && res.ok === false) {
          if (!res.busy) {
            $("inn-msg").textContent = `🪙 ゴールドが たりません！（必要：${res.cost}G ／ 所持：${res.gold}G）`;
          }
          return;
        }
        $("inn-msg").textContent = `☀️ おはよう！ ${res.cost}G で ぜんいんの HP・MP が まんたんに なりました！`;
        renderTown();
      });
    });

    $("chk-auto-speak").addEventListener("change", (e) => {
      save.autoSpeak = e.target.checked;
      persist();
    });

    const resetBtn = $("btn-reset-save");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!confirm("セーブデータを初期化して、ゆっこ先生1人の旅から はじめから遊びますか？")) return;
        try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
        save = defaultSave();
        persist();
        lastMapState = { id: "field", x: 222, y: 214, dir: 0 };
        currentDungeonReturn = null;
        pendingClearStory = null;
        if (mapEngine) {
          mapEngine.ship = false;
          mapEngine.airship = false;
          mapEngine.shipPos = null;
          mapEngine.airshipPos = null;
          if (mapEngine.openedDungeonSwitches) mapEngine.openedDungeonSwitches.clear();
          if (mapEngine.defeatedDungeonMonsters) mapEngine.defeatedDungeonMonsters.clear();
          mapEngine.dungeonExplored = {};
        }
        updateHudPills();
        updateExploreHUD();
        updateVehicleButtons();
        refreshWorldPins();
        renderTown();
        showScreen("title");
      });
    }

    $("btn-start-review-battle").addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      startBattle("review", true);
    });

    $("btn-battle-escape").addEventListener("click", () => {
      clearBattleTimers();
      battle = null;
      if (mapEngine) mapEngine.setEncounterGrace(3.0);
      showScreen("world");
    });

    $("cmd-attack").addEventListener("click", doNormalAttack);
    $("cmd-skill").addEventListener("click", () => openQuiz("skill"));
    $("cmd-special").addEventListener("click", () => openQuiz("special"));
    const itemCmdBtn = $("cmd-item");
    if (itemCmdBtn) itemCmdBtn.addEventListener("click", openBattleItemModal);
    const closeItemModalBtn = $("btn-close-battle-item");
    if (closeItemModalBtn) closeItemModalBtn.addEventListener("click", () => $("battle-item-modal").classList.add("hidden"));
    const timeBtn = $("btn-time-toggle");
    if (timeBtn) timeBtn.addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      if (mapEngine && typeof mapEngine.cycleTimeOfDay === "function") mapEngine.cycleTimeOfDay();
    });
    const dailyBtn = $("btn-daily-challenge");
    if (dailyBtn) dailyBtn.addEventListener("click", startDailyChallenge);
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

    // なかま会話（パーティ会話）
    const partyChatBtn = $("btn-party-chat");
    if (partyChatBtn) partyChatBtn.addEventListener("click", openPartyChat);

    // メロディワープ＆冒険図鑑モーダル
    const warpBtn = $("btn-warp-modal");
    if (warpBtn) warpBtn.addEventListener("click", () => { window.gameAudio.sfxConfirm(); openAdventureModal("warp"); });
    const advBtn = $("btn-adventure-log");
    if (advBtn) advBtn.addEventListener("click", () => { window.gameAudio.sfxConfirm(); openAdventureModal("explore"); });
    const advClose = $("btn-close-adventure-modal");
    if (advClose) advClose.addEventListener("click", () => $("adventure-modal").classList.add("hidden"));
    document.querySelectorAll(".adv-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        openAdventureModal(btn.dataset.advtab);
      });
    });

    const celebOk = $("btn-celeb-ok");
    if (celebOk) {
      celebOk.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        closeCelebrationModal();
      });
    }
    window.addEventListener("keydown", (ev) => {
      const ov = $("celebration-overlay");
      if (ov && !ov.classList.contains("hidden") && (ev.key === "Enter" || ev.key === " ")) {
        ev.preventDefault();
        window.gameAudio.sfxConfirm();
        closeCelebrationModal();
      }
    });
  }

  // =========================================================
  // サブクエスト（全16本）＆ クエスト帳システム
  // =========================================================
  function getQuestById(qid) {
    return (window.SEZULABO_QUESTS || []).find(q => q.id === qid) || null;
  }

  function getQuestStatus(qid) {
    if ((save.completedQuests || []).includes(qid)) return "done";
    const q = getQuestById(qid);
    if (!q) return "new";
    const accepted = (save.acceptedQuests || []).includes(qid);
    if (q.type === "chest" && (save.openedChests || []).includes(q.targetChestId)) return "ready";
    if (q.type === "dungeon" && (save.cleared || []).includes(q.targetStageId)) return "ready";
    if (q.type === "review" && accepted && (save.missed || []).length === 0) return "ready";
    return accepted ? "active" : "new";
  }

  function acceptQuest(qid) {
    if (!save.acceptedQuests) save.acceptedQuests = [];
    if (!save.acceptedQuests.includes(qid)) {
      save.acceptedQuests.push(qid);
      persist();
    }
  }

  function completeQuest(q, showDialogNow = true) {
    if (!save.completedQuests) save.completedQuests = [];
    let questLvOld = save.level;
    let questExpOld = save.exp;
    let questExpGain = 0;
    if (!save.completedQuests.includes(q.id)) {
      save.completedQuests.push(q.id);
      const rw = q.reward || {};
      ensureEquipSave(save);
      if (rw.gold) save.gold += rw.gold;
      if (rw.equip && EQUIP_CATALOG[rw.equip] && !(save.inventory[rw.equip] > 0)) {
        addEquipToInventory(rw.equip, 1);
      }
      if (rw.bond) save.bond = Math.min(100, save.bond + rw.bond);
      if (rw.exp) {
        questExpGain = rw.exp;
        save.exp += rw.exp;
        while (save.exp >= 100) { save.exp -= 100; save.level++; }
      }
      if (rw.heal || save.level > questLvOld) {
        PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      }
      persist();
      updateHudPills();
    }
    if (showDialogNow && mapEngine) {
      window.gameAudio.sfxFanfare();
      mapEngine.openDialog({ speaker: q.giver, lines: [q.complete] });
      if (save.level > questLvOld) {
        showFieldLevelUp(questLvOld, questExpOld, questExpGain, `クエスト『${q.title}』達成`);
      }
    }
  }

  function handleQuestNpc(npc) {
    const q = getQuestById(npc.questId);
    if (!q) return;
    const st = getQuestStatus(q.id);
    if (st === "done") {
      mapEngine.openDialog({
        speaker: npc.name, portrait: npc.portrait,
        lines: [`『${q.title}』は もうクリア済みだよ！ ありがとう！`]
      });
      return;
    }
    if (q.type === "chest") {
      if ((save.openedChests || []).includes(q.targetChestId)) {
        acceptQuest(q.id);
        completeQuest(q, true);
      } else if (st === "active") {
        mapEngine.openDialog({ speaker: npc.name, portrait: npc.portrait, lines: [q.progress] });
      } else {
        mapEngine.openDialog({
          speaker: npc.name, portrait: npc.portrait,
          lines: [q.offer],
          confirmLabel: "引き受ける！",
          confirmCb: () => {
            acceptQuest(q.id);
            mapEngine.openDialog({ speaker: npc.name, portrait: npc.portrait, lines: [`クエスト『${q.title}』を受注した！ クエスト帳でいつでも確認できるよ。`] });
          }
        });
      }
      return;
    }
    if (q.type === "review") {
      if ((save.missed || []).length === 0) {
        acceptQuest(q.id);
        completeQuest(q, true);
      } else {
        acceptQuest(q.id);
        mapEngine.openDialog({ speaker: npc.name, portrait: npc.portrait, lines: [q.progress] });
      }
      return;
    }
    if (q.type === "defeat") {
      mapEngine.openDialog({
        speaker: npc.name, portrait: npc.portrait,
        lines: [q.offer],
        confirmLabel: "なかよしバトルへ！",
        confirmCb: () => {
          acceptQuest(q.id);
          startBattle(null, false, q);
        }
      });
      return;
    }
    if (q.type === "quiz") {
      mapEngine.openDialog({
        speaker: npc.name, portrait: npc.portrait,
        lines: [q.offer],
        confirmLabel: `クイズに挑戦（全${q.count}問）`,
        confirmCb: () => {
          acceptQuest(q.id);
          startQuestQuiz(q);
        }
      });
    }
  }

  async function startQuestQuiz(q) {
    if (questionsPool.length === 0) {
      questionsPool = await safeLoadQuestions(save.grade);
    }
    const subjPref = (q.subject === "math" || q.subject === "jp") ? q.subject : "mix";
    const picked = [];
    for (let i = 0; i < (q.count || 2); i++) {
      picked.push(pickQuestion(subjPref, { ignoreReview: true }));
    }
    questQuizState = { quest: q, list: picked, idx: 0, correct: 0, answered: false };
    renderQuestQuiz();
    $("quest-quiz-modal").classList.remove("hidden");
  }

  function renderQuestQuiz() {
    const st = questQuizState;
    if (!st) return;
    const item = st.list[st.idx];
    st.answered = false;
    const badge = $("qq-subject-badge");
    badge.textContent = item.subject === "math" ? "算数" : "国語";
    badge.className = `quiz-badge ${item.subject}`;
    $("qq-title").textContent = st.quest.title;
    $("qq-progress").textContent = `${st.idx + 1} / ${st.list.length}問`;
    $("qq-question").textContent = item.q;
    $("qq-hint-text").classList.add("hidden");
    $("qq-feedback").classList.add("hidden");

    const cWrap = $("qq-choices");
    cWrap.innerHTML = item.choices.map((txt, i) => `<button class="choice-btn" data-idx="${i}">${i + 1}. ${txt}</button>`).join("");
    cWrap.querySelectorAll(".choice-btn").forEach(btn => {
      btn.onclick = () => {
        if (st.answered) return;
        st.answered = true;
        const chosen = Number(btn.dataset.idx);
        const ok = chosen === item.ans;
        cWrap.querySelectorAll(".choice-btn").forEach(b => {
          const bi = Number(b.dataset.idx);
          b.disabled = true;
          if (bi === item.ans) b.classList.add("correct");
          else if (bi === chosen) b.classList.add("wrong");
        });
        if (ok) {
          st.correct++;
          window.gameAudio.sfxCorrect();
          $("qq-result-title").textContent = "⭕ せいかい！";
          $("qq-result-title").style.color = "#4ade80";
        } else {
          window.gameAudio.sfxWrong();
          $("qq-result-title").textContent = "✖ おしい！";
          $("qq-result-title").style.color = "#fb7185";
          if (!save.missed.some(m => m.id === item.id)) { save.missed.push(item); persist(); }
        }
        $("qq-explain").textContent = `こたえ：${item.choices[item.ans]} ／ ${item.explain}`;
        $("btn-qq-next").textContent = st.idx + 1 < st.list.length ? "つぎのもんだい ▶" : "けっかをみる！";
        $("qq-feedback").classList.remove("hidden");
      };
    });
    if (save.autoSpeak) window.gameAudio.speak(item.speak || item.q);
  }

  function renderQuestLog() {
    const list = window.SEZULABO_QUESTS || [];
    const doneCount = list.filter(q => getQuestStatus(q.id) === "done").length;
    $("quest-log-progress").textContent = `クリア：${doneCount} / ${list.length}`;
    $("quest-log-list").innerHTML = list.map(q => {
      const st = getQuestStatus(q.id);
      const label = st === "done" ? "✓ クリア済" : (st === "ready" ? "★ 報告OK!" : (st === "active" ? "進行中" : "未受注"));
      const canBoardAccept = q.type === "dungeon" && st === "new";
      const canBoardClaim = q.type === "dungeon" && st === "ready";
      return `
        <div class="quest-card ${st === "done" ? "completed" : (st === "ready" ? "ready" : "")}">
          <div class="quest-card-top">
            <span class="quest-town-tag">🏘 ${q.townName}（${q.giver}）</span>
            <span class="quest-status-badge ${st}">${label}</span>
          </div>
          <div class="quest-card-title">${q.title}</div>
          <div class="quest-card-desc">${q.summary}</div>
          <div class="quest-card-footer">
            <div class="quest-card-reward">🎁 報酬：${q.rewardLabel}</div>
            ${canBoardAccept ? `<button class="btn-small quest-board-accept" data-accept-qid="${q.id}">📋 掲示板で受注</button>` : ""}
            ${canBoardClaim ? `<button class="btn-small quest-board-claim" data-claim-qid="${q.id}" style="border-color:#4ade80;color:#bbf7d0;">🎁 報酬を受け取る</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
    $("quest-log-list").querySelectorAll("[data-accept-qid]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = getQuestById(btn.dataset.acceptQid);
        if (!q) return;
        acceptQuest(q.id);
        window.gameAudio.sfxConfirm();
        showMapToast(`📋 クエスト『${q.title}』を受注した！`);
        renderQuestLog();
      });
    });
    $("quest-log-list").querySelectorAll("[data-claim-qid]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = getQuestById(btn.dataset.claimQid);
        if (!q) return;
        completeQuest(q, false);
        window.gameAudio.sfxFanfare();
        showMapToast(`🎉 『${q.title}』達成！ ${q.rewardLabel}`);
        renderQuestLog();
      });
    });
  }

  function bindQuestEvents() {
    const qLogBtn = $("btn-quest-log");
    if (qLogBtn) {
      qLogBtn.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        renderQuestLog();
        $("quest-log-modal").classList.remove("hidden");
      });
    }
    const qClose = $("btn-close-quest-log");
    if (qClose) qClose.addEventListener("click", () => $("quest-log-modal").classList.add("hidden"));

    const qqSpeak = $("btn-qq-speak");
    if (qqSpeak) qqSpeak.addEventListener("click", () => {
      if (questQuizState) {
        const it = questQuizState.list[questQuizState.idx];
        window.gameAudio.speak(it.speak || it.q);
      }
    });
    const qqHint = $("btn-qq-hint");
    if (qqHint) qqHint.addEventListener("click", () => {
      if (questQuizState) {
        const it = questQuizState.list[questQuizState.idx];
        $("qq-hint-text").textContent = `👓 マッキー先生：「${it.hint}」`;
        $("qq-hint-text").classList.remove("hidden");
      }
    });
    const qqNext = $("btn-qq-next");
    if (qqNext) qqNext.addEventListener("click", () => {
      if (!questQuizState) return;
      if (questQuizState.idx + 1 < questQuizState.list.length) {
        questQuizState.idx++;
        renderQuestQuiz();
      } else {
        const st = questQuizState;
        const finishedQ = st.quest;
        const ok = st.correct >= Math.ceil(st.list.length / 2);
        questQuizState = null;
        $("quest-quiz-modal").classList.add("hidden");
        if (typeof st.onRiddleFinish === "function") {
          if (st.correct >= 1 && battle) {
            battle.nextWaveShieldBreak = 2;
            battle.harmonyBuff = (battle.harmonyBuff || 0) + 2;
            window.gameAudio.sfxFanfare();
            showBanner("🧩 なぞなぞ大成功！ 次の敵のシールド-2＆攻撃力UP×2！", 1800);
          } else {
            showBanner("🧩 なぞなぞの扉をくぐり抜けた！", 1100);
          }
          setTimeout(st.onRiddleFinish, 750);
          return;
        }
        if (st.vehicleTrial === "ship") {
          if (st.correct >= 2) {
            if (!save.flags) save.flags = {};
            save.flags.talkedShipwright = true;
            save.flags.windRestored = true;
            save.flags.shipTimberObtained = true;
            save.flags.shipTrialPassed = true;
            persist();
            refreshWorldPins();
            window.gameAudio.sfxFanfare();
            if (mapEngine) {
              mapEngine.openDialog({
                speaker: "🔨 造船所の親方",
                portrait: "villager:5",
                lines: [
                  `見事だ！！ 3問中 ${st.correct}問正解で 航海士テスト 堂々の合格だぜ！`,
                  "よし、いよいよ『メロディ号』を海へ――うわあっ！？ 港の入り江に大きな水柱が！！ 無音の霧で暴れた『🐙 入り江の大クラーケン』が航路をふさいじまった！",
                  "こいつを笑顔に戻して港の航路を開けば、いよいよ進水式だ！ これが最後の試練だぞ、準備はいいか！？"
                ],
                confirmLabel: "⚔ 入り江のボスに挑む！",
                confirmCb: () => startShipTrialBattle()
              });
            }
          } else if (mapEngine) {
            mapEngine.openDialog({
              speaker: "🔨 造船所の親方",
              portrait: "villager:5",
              lines: [`おしいっ！ ${st.correct}/3問正解だったぞ。2問以上正解で航海士テスト合格だ！ 何度でも挑戦できるから、もういちど話しかけてくれよな！`]
            });
          }
          return;
        }
        if (st.vehicleTrial === "airship") {
          if (st.correct >= 2) {
            if (!save.flags) save.flags = {};
            save.flags.talkedAirshipEng = true;
            save.flags.dockCoreObtained = true;
            save.flags.airshipQuizPassed = true;
            persist();
            refreshWorldPins();
            window.gameAudio.sfxFanfare();
            if (mapEngine) {
              mapEngine.openDialog({
                speaker: "🛠 飛空艇技師長",
                portrait: "villager:5",
                lines: [
                  `やったぞ！！ ${st.correct}/3問正解で 安全ロック解除！ 黄金の翼に光がともった！`,
                  "……おっと、古代の警備装置『ファルコン防衛機』が パイロットの腕試しを要求してきやがった！",
                  "こいつが最後の試験だ！ 勝利すればいよいよ『メロディ・ファルコン号』で大空へ飛び立てるぞ！ 準備はいいか？"
                ],
                confirmLabel: "⚔ 試運転バトルへ！",
                confirmCb: () => startAirshipTrialBattle()
              });
            }
          } else if (mapEngine) {
            mapEngine.openDialog({
              speaker: "🛠 飛空艇技師長",
              portrait: "villager:5",
              lines: [`うーん、起動パスワードが少しズレたようだ（${st.correct}/3問正解）。2問以上正解でロック解除だ！ 何度でも挑戦できるから、もういちど話しかけてくれ！`]
            });
          }
          return;
        }
        if (st.isDaily) {
          if (st.correct >= 2) {
            ensureEquipSave(save);
            const oldLv = save.level;
            const oldExp = save.exp;
            save.dailyDoneDate = getTodayKey();
            save.dailyStreak = (save.dailyStreak || 0) + 1;
            save.gold += 200;
            save.exp += 60;
            while (save.exp >= 100) { save.exp -= 100; save.level++; }
            if (save.level > oldLv) {
              PARTY_DEF.forEach((_, i) => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
            }
            const bonusId = pickRandomConsumableId();
            save.items[bonusId] = (save.items[bonusId] || 0) + 1;
            checkTitles(false);
            persist();
            updateHudPills();
            window.gameAudio.sfxFanfare();
            const msg = `🎉 今日のデイリーチャレンジ達成（${st.correct}/3問正解）！ +200G・+60EXP・『${ITEM_CATALOG[bonusId].name}』をゲット！（累計${save.dailyStreak}日）`;
            if (mapEngine && $("screen-world").classList.contains("active")) {
              mapEngine.openDialog({ speaker: "📅 デイリーチャレンジ達成！", lines: [msg] });
            } else {
              showMapToast(msg);
            }
            if (save.level > oldLv) showFieldLevelUp(oldLv, oldExp, 60, "今日のデイリーチャレンジ");
          } else {
            const retryMsg = `おしかったね（${st.correct}/3問正解）！ 2問以上正解でクリアだよ。もういちど挑戦してみよう！`;
            if (mapEngine && $("screen-world").classList.contains("active")) {
              mapEngine.openDialog({ speaker: "📅 今日のデイリーチャレンジ", lines: [retryMsg] });
            } else {
              showMapToast(retryMsg);
            }
          }
          return;
        }
        if (ok) {
          completeQuest(finishedQ, true);
        } else if (mapEngine) {
          mapEngine.openDialog({ speaker: finishedQ.giver, lines: ["おしかったね！ もういちど話しかけて チャレンジしてみてね！"] });
        }
      }
    });
  }

  // === 装備＆ぶき・ぼうぐ屋モーダル ===
  let currentEquipTab = "party";

  function formatEquipStats(it) {
    const parts = [];
    if (it.atk) parts.push(`攻+${it.atk}`);
    if (it.def) parts.push(`防+${it.def}`);
    if (it.hp) parts.push(`HP+${it.hp}`);
    if (it.mp) parts.push(`MP+${it.mp}`);
    if (it.spd) parts.push(`速+${Math.round(it.spd * 100)}%`);
    return parts.join(" / ");
  }

  function scoreEquipItem(it) {
    if (!it) return 0;
    return (it.atk || 0) * 3 + (it.def || 0) * 3 + (it.hp || 0) * 0.4 + (it.mp || 0) * 0.5 + (it.spd || 0) * 40;
  }

  function openEquipModal(tab = "party") {
    ensureEquipSave(save);
    currentEquipTab = tab;
    const modal = $("equip-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    renderEquipModal();
  }

  function closeEquipModal() {
    const modal = $("equip-modal");
    if (modal) modal.classList.add("hidden");
  }

  function getCurrentTownObj() {
    const mid = mapEngine ? mapEngine.currentMapId : null;
    return WARP_TOWNS.find(t => t.id === mid) || null;
  }

  function renderEquipModal() {
    ensureEquipSave(save);
    const goldPill = $("equip-gold-pill");
    if (goldPill) goldPill.textContent = `🪙 ${save.gold} G`;
    const curTown = getCurrentTownObj();
    const locSub = $("equip-location-sub");
    if (locSub) {
      locSub.textContent = curTown
        ? `現在地：🏘 ${curTown.name}（ご当地限定装備＆鍛冶屋が利用可能！）`
        : "武器・防具のそうび、どうぐ購入、鍛冶屋での強化（+1〜+3）ができます";
    }
    document.querySelectorAll(".equip-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.equipTab === currentEquipTab);
    });
    const partyPane = $("equip-tab-party");
    const shopPane = $("equip-tab-shop");
    const itemsPane = $("equip-tab-items");
    const forgePane = $("equip-tab-forge");
    if (partyPane) partyPane.classList.toggle("hidden", currentEquipTab !== "party");
    if (shopPane) shopPane.classList.toggle("hidden", currentEquipTab !== "shop");
    if (itemsPane) itemsPane.classList.toggle("hidden", currentEquipTab !== "items");
    if (forgePane) forgePane.classList.toggle("hidden", currentEquipTab !== "forge");
    if (currentEquipTab === "party") renderEquipParty();
    else if (currentEquipTab === "shop") renderEquipShop();
    else if (currentEquipTab === "items") renderEquipItems();
    else if (currentEquipTab === "forge") renderEquipForge();
  }

  function buildEquipOptions(heroId, slot, currentId) {
    const items = Object.values(EQUIP_CATALOG).filter(it => it.slot === slot && canHeroEquip(heroId, it));
    let html = `<option value="">（そうびなし）</option>`;
    items.forEach(it => {
      const owned = save.inventory[it.id] || 0;
      const used = getEquippedCount(it.id);
      const isCurrent = currentId === it.id;
      const freeCount = owned - used + (isCurrent ? 1 : 0);
      if (freeCount > 0 || isCurrent) {
        const scaled = getScaledEquipItem(it);
        const statTxt = formatEquipStats(scaled);
        const stockTxt = isCurrent ? "装備中" : `残り${freeCount}`;
        html += `<option value="${it.id}" ${isCurrent ? "selected" : ""}>${it.icon} ${getEquipDisplayName(it)}（${statTxt}）[${stockTxt}]</option>`;
      }
    });
    return html;
  }

  function renderEquipParty() {
    const list = $("equip-party-list");
    if (!list) return;
    const activeIndices = getActivePartyIndices();
    list.innerHTML = activeIndices.map(idx => {
      const p = PARTY_DEF[idx];
      const eq = save.equipped[p.id] || { weapon: null, armor: null };
      const mhp = getMaxHp(idx);
      const mmp = getMaxMp(idx);
      const atk = getAtk(idx);
      const def = getDef(idx);
      const spd = getSpd(idx);
      return `
        <div class="equip-hero-card">
          <div class="equip-hero-head">
            <img class="equip-hero-portrait" src="${p.portrait}" alt="${p.name}">
            <div>
              <div class="equip-hero-name">${p.name}</div>
              <div class="equip-hero-role">${p.role}</div>
            </div>
          </div>
          <div class="equip-stat-badges">
            <span class="equip-stat-badge">HP ${mhp}</span>
            <span class="equip-stat-badge">MP ${mmp}</span>
            <span class="equip-stat-badge atk">⚔ 攻 ${atk}</span>
            <span class="equip-stat-badge def">🛡 防 ${def}</span>
            <span class="equip-stat-badge spd">⚡ 速 ${spd.toFixed(2)}</span>
          </div>
          <div class="equip-slots-row">
            <div class="equip-slot-box">
              <label>⚔ 武器</label>
              <select class="equip-select" data-hero="${p.id}" data-slot="weapon">
                ${buildEquipOptions(p.id, "weapon", eq.weapon)}
              </select>
            </div>
            <div class="equip-slot-box">
              <label>🛡 防具</label>
              <select class="equip-select" data-hero="${p.id}" data-slot="armor">
                ${buildEquipOptions(p.id, "armor", eq.armor)}
              </select>
            </div>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll(".equip-select").forEach(sel => {
      sel.addEventListener("change", () => {
        const heroId = sel.dataset.hero;
        const slot = sel.dataset.slot;
        const val = sel.value || null;
        ensureEquipSave(save);
        save.equipped[heroId][slot] = val;
        const hIdx = PARTY_DEF.findIndex(p => p.id === heroId);
        if (hIdx >= 0) {
          save.hp[hIdx] = Math.min(getMaxHp(hIdx), save.hp[hIdx]);
          save.mp[hIdx] = Math.min(getMaxMp(hIdx), save.mp[hIdx]);
        }
        window.gameAudio.sfxConfirm();
        persist();
        renderEquipModal();
      });
    });
  }

  function autoEquipBest() {
    ensureEquipSave(save);
    const activeIndices = getActivePartyIndices();
    activeIndices.forEach(idx => {
      const p = PARTY_DEF[idx];
      save.equipped[p.id] = { weapon: null, armor: null };
    });
    ["weapon", "armor"].forEach(slot => {
      const pool = [];
      Object.values(EQUIP_CATALOG).forEach(it => {
        if (it.slot !== slot) return;
        const cnt = save.inventory[it.id] || 0;
        for (let k = 0; k < cnt; k++) pool.push(it);
      });
      pool.sort((a, b) => scoreEquipItem(getScaledEquipItem(b)) - scoreEquipItem(getScaledEquipItem(a)));
      activeIndices.forEach(idx => {
        const p = PARTY_DEF[idx];
        const pickIdx = pool.findIndex(it => canHeroEquip(p.id, it));
        if (pickIdx >= 0) {
          save.equipped[p.id][slot] = pool[pickIdx].id;
          pool.splice(pickIdx, 1);
        } else {
          save.equipped[p.id][slot] = null;
        }
        save.hp[idx] = Math.min(getMaxHp(idx), Math.max(save.hp[idx], getMaxHp(idx)));
        save.mp[idx] = Math.min(getMaxMp(idx), Math.max(save.mp[idx], getMaxMp(idx)));
      });
    });
    window.gameAudio.sfxFanfare();
    persist();
    renderEquipModal();
  }

  function renderEquipShop() {
    const grid = $("equip-shop-list");
    if (!grid) return;
    const curTown = getCurrentTownObj();
    const hintEl = $("equip-shop-hint");
    if (hintEl) {
      hintEl.textContent = curTown
        ? `🌟 今いる『${curTown.name}』のご当地限定装備が店頭に並んでいます！`
        : "💡 8つの街に入ると、それぞれの街限定『ご当地装備』が買えます！";
    }
    const allItems = Object.values(EQUIP_CATALOG);
    const localItems = allItems.filter(it => !!it.townOnly);
    const shopWeapons = allItems.filter(it => it.slot === "weapon" && it.price > 0 && !it.townOnly);
    const shopArmors = allItems.filter(it => it.slot === "armor" && it.price > 0 && !it.townOnly);
    const rareItems = allItems.filter(it => it.rare);

    const renderCard = (it) => {
      const owned = save.inventory[it.id] || 0;
      const lockedByTown = it.townOnly && (!curTown || curTown.id !== it.townOnly);
      const canBuy = !it.rare && !lockedByTown && save.gold >= it.price;
      return `
        <div class="shop-item-card ${it.rare ? "rare" : ""} ${it.townOnly && !lockedByTown ? "local-special" : ""}">
          <div>
            <div class="shop-item-top">
              <div class="shop-item-name">${it.icon} ${getEquipDisplayName(it)}</div>
              <span class="shop-item-owned">${it.rare ? (owned > 0 ? "入手済" : "未入手") : `所持 ${owned}`}</span>
            </div>
            <div class="shop-item-stats">${formatEquipStats(getScaledEquipItem(it))}</div>
            <div class="shop-item-desc" style="color:#93c5fd;font-weight:700;margin-bottom:2px;">👤 装備可：${formatEquipUsers(it)}</div>
            <div class="shop-item-desc">${it.desc}</div>
          </div>
          <div class="shop-item-footer">
            ${it.rare
              ? `<span class="shop-item-price" style="font-size:0.75rem;color:#c4b5fd;">🏆 ${it.source}</span>`
              : (lockedByTown
                ? `<span class="shop-item-price" style="font-size:0.74rem;color:#94a3b8;">📍 ${it.townName}限定</span>`
                : `<span class="shop-item-price">🪙 ${it.price} G</span>
                   <button class="shop-item-buy-btn" data-buy-id="${it.id}" ${canBuy ? "" : "disabled"}>買う</button>`)
            }
          </div>
        </div>
      `;
    };

    const sortedLocal = [...localItems].sort((a, b) => {
      const aHere = curTown && a.townOnly === curTown.id ? 0 : 1;
      const bHere = curTown && b.townOnly === curTown.id ? 0 : 1;
      return aHere - bHere;
    });

    grid.innerHTML =
      `<div class="equip-shop-section-title">🌟 ご当地限定装備（全8街×1種）</div>` +
      sortedLocal.map(renderCard).join("") +
      `<div class="equip-shop-section-title">⚔ ぶきコーナー</div>` +
      shopWeapons.map(renderCard).join("") +
      `<div class="equip-shop-section-title">🛡 ぼうぐコーナー</div>` +
      shopArmors.map(renderCard).join("") +
      `<div class="equip-shop-section-title">🏆 サブクエダンジョン限定・伝説のレア装備（全10種）</div>` +
      rareItems.map(renderCard).join("");

    grid.querySelectorAll(".shop-item-buy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.buyId;
        const it = EQUIP_CATALOG[id];
        if (!it || save.gold < it.price) return;
        save.gold -= it.price;
        addEquipToInventory(id, 1);
        window.gameAudio.sfxConfirm();
        persist();
        updateHudPills();
        renderEquipModal();
      });
    });
  }

  function renderEquipItems() {
    const grid = $("equip-items-list");
    if (!grid) return;
    ensureEquipSave(save);
    grid.innerHTML = Object.values(ITEM_CATALOG).map(it => {
      const cnt = save.items[it.id] || 0;
      const canBuy = !it.rareItem && save.gold >= it.price;
      return `
        <div class="shop-item-card ${it.rareItem ? "rare" : ""}">
          <div>
            <div class="shop-item-top">
              <div class="shop-item-name">${it.icon} ${it.name}</div>
              <span class="shop-item-owned">所持 ${cnt}</span>
            </div>
            <div class="shop-item-desc">${it.desc}</div>
          </div>
          <div class="shop-item-footer">
            ${it.rareItem
              ? `<span class="shop-item-price" style="font-size:0.75rem;color:#fde047;">💎 非売品（${it.source}）</span>`
              : `<span class="shop-item-price">🪙 ${it.price} G</span>
                 <button class="shop-item-buy-btn" data-buy-consumable="${it.id}" ${canBuy ? "" : "disabled"}>買う</button>`
            }
          </div>
        </div>
      `;
    }).join("");
    grid.querySelectorAll("[data-buy-consumable]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.buyConsumable;
        const it = ITEM_CATALOG[id];
        if (!it || it.rareItem || save.gold < it.price) return;
        save.gold -= it.price;
        save.items[id] = (save.items[id] || 0) + 1;
        window.gameAudio.sfxConfirm();
        persist();
        updateHudPills();
        renderEquipModal();
      });
    });
  }

  function renderEquipForge() {
    const grid = $("equip-forge-list");
    if (!grid) return;
    ensureEquipSave(save);
    const ownedItems = Object.values(EQUIP_CATALOG).filter(it => (save.inventory[it.id] || 0) > 0);
    if (ownedItems.length === 0) {
      grid.innerHTML = `<div style="color:#cbd5e1;font-size:0.86rem;">まだ強化できる装備を持っていません。お店で武器や防具を買ってみよう！</div>`;
      return;
    }
    grid.innerHTML = ownedItems.map(it => {
      const lv = getEquipForgeLv(it.id);
      const isMax = lv >= 3;
      const cost = isMax ? 0 : FORGE_COSTS[lv];
      const canForge = !isMax && save.gold >= cost;
      const curStats = formatEquipStats(getScaledEquipItem(it));
      return `
        <div class="shop-item-card ${lv >= 3 ? "rare" : ""}">
          <div>
            <div class="shop-item-top">
              <div class="shop-item-name">${it.icon} ${getEquipDisplayName(it)}</div>
              <span class="shop-item-owned">強化 +${lv}/3</span>
            </div>
            <div class="shop-item-stats">現在：${curStats}</div>
            <div class="shop-item-desc">${isMax ? "✨ 最大まで鍛え上げられた名品！" : `次の強化で全ステータスがさらに +20% アップ！`}</div>
          </div>
          <div class="shop-item-footer">
            ${isMax
              ? `<span class="shop-item-price" style="color:#fde047;">★ MAX強化済</span>`
              : `<span class="shop-item-price">🪙 ${cost} G</span>
                 <button class="shop-item-buy-btn" data-forge-id="${it.id}" ${canForge ? "" : "disabled"}>🔨 +${lv + 1}に鍛える</button>`
            }
          </div>
        </div>
      `;
    }).join("");
    grid.querySelectorAll("[data-forge-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.forgeId;
        const lv = getEquipForgeLv(id);
        if (lv >= 3) return;
        const cost = FORGE_COSTS[lv];
        if (save.gold < cost) return;
        save.gold -= cost;
        save.equipLevels[id] = lv + 1;
        window.gameAudio.sfxFanfare();
        checkTitles(false);
        persist();
        updateHudPills();
        renderEquipModal();
      });
    });
  }

  function bindEquipEvents() {
    const openBtn = $("btn-equip-modal");
    if (openBtn) openBtn.addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      openEquipModal("party");
    });
    const closeBtn = $("btn-close-equip-modal");
    if (closeBtn) closeBtn.addEventListener("click", () => {
      window.gameAudio.sfxConfirm();
      closeEquipModal();
    });
    const autoBtn = $("btn-auto-equip");
    if (autoBtn) autoBtn.addEventListener("click", () => autoEquipBest());
    document.querySelectorAll(".equip-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.gameAudio.sfxConfirm();
        currentEquipTab = btn.dataset.equipTab;
        renderEquipModal();
      });
    });
  }

  // =========================================================
  // FF6 ピクセルリマスター風 ステータス＆持ち物メニュー画面
  // =========================================================
  let ff6MenuMode = "party"; // party | item | special | equip | status | order | config
  let ff6SelectedHero = 0;
  let ff6SwapFirst = null;
  let ff6FeedbackMsg = "";
  let ff6PendingItem = null;

  function formatPlayTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  }

  function getCurrentLocationLabel() {
    if (mapEngine && mapEngine.map && mapEngine.map.name) return mapEngine.map.name;
    return "港町せづラボ";
  }

  function openFF6Menu(initialMode = "party") {
    const ov = $("ff6-menu-overlay");
    if (!ov) return;
    ensureEquipSave(save);
    const active = getActivePartyIndices();
    if (!active.includes(ff6SelectedHero)) ff6SelectedHero = active[0];
    ff6MenuMode = initialMode;
    ff6SwapFirst = null;
    ff6FeedbackMsg = "";
    ov.classList.remove("hidden");
    if (window.gameAudio) window.gameAudio.sfxConfirm();
    renderFF6Menu();
  }

  function closeFF6Menu() {
    const ov = $("ff6-menu-overlay");
    if (!ov || ov.classList.contains("hidden")) return;
    ov.classList.add("hidden");
    ff6SwapFirst = null;
    if (window.gameAudio) window.gameAudio.sfxConfirm();
  }

  function useMenuConsumable(itemId, targetIdx = null) {
    ensureEquipSave(save);
    const it = ITEM_CATALOG[itemId];
    if (!it || (save.items[itemId] || 0) <= 0) return;
    const active = getActivePartyIndices();
    if (it.battleOnly) {
      window.gameAudio.sfxWrong();
      ff6FeedbackMsg = `${it.icon} ${it.name}は バトル中のみ 使えます！`;
      renderFF6Menu();
      return;
    }
    if ((it.target === "single" || it.target === "single_ko") && targetIdx === null) {
      ff6PendingItem = itemId;
      ff6FeedbackMsg = `👉 ${it.icon} ${it.name} を 使うメンバーを選んでください`;
      window.gameAudio.sfxConfirm();
      renderFF6Menu();
      return;
    }
    ff6PendingItem = null;
    const tHero = targetIdx !== null ? PARTY_DEF[targetIdx] : null;
    if (itemId === "itm_potion") {
      save.items[itemId]--;
      if (save.hp[targetIdx] > 0) save.hp[targetIdx] = Math.min(getMaxHp(targetIdx), save.hp[targetIdx] + 80);
      window.gameAudio.sfxHeal();
      ff6FeedbackMsg = `${it.icon} ${tHero.name} の HP が +80 回復した！`;
    } else if (itemId === "itm_melon_pan") {
      save.items[itemId]--;
      if (save.hp[targetIdx] > 0) save.hp[targetIdx] = Math.min(getMaxHp(targetIdx), save.hp[targetIdx] + 180);
      window.gameAudio.sfxHeal();
      ff6FeedbackMsg = `${it.icon} ${tHero.name} の HP が +180 大回復した！`;
    } else if (itemId === "itm_ether") {
      save.items[itemId]--;
      save.mp[targetIdx] = Math.min(getMaxMp(targetIdx), save.mp[targetIdx] + 30);
      window.gameAudio.sfxHeal();
      ff6FeedbackMsg = `${it.icon} ${tHero.name} の MP が +30 回復した！`;
    } else if (itemId === "itm_melody_honey") {
      save.items[itemId]--;
      save.mp[targetIdx] = Math.min(getMaxMp(targetIdx), save.mp[targetIdx] + 70);
      window.gameAudio.sfxHeal();
      ff6FeedbackMsg = `${it.icon} ${tHero.name} の MP が +70 大回復した！`;
    } else if (itemId === "itm_revive_bell") {
      save.items[itemId]--;
      save.hp[targetIdx] = Math.max(1, Math.round(getMaxHp(targetIdx) * 0.5));
      window.gameAudio.sfxHeal();
      ff6FeedbackMsg = `${it.icon} ${tHero.name} が HP50% で復活した！`;
    } else if (itemId === "itm_bento") {
      save.items[itemId]--;
      active.forEach(i => { if (save.hp[i] > 0) save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      window.gameAudio.sfxFanfare();
      ff6FeedbackMsg = `${it.icon} ${it.name}をみんなで食べた！ 全員の HP・MP が まんたんになった！`;
    } else if (itemId === "itm_miracle_chorus") {
      save.items[itemId]--;
      active.forEach(i => { save.hp[i] = getMaxHp(i); save.mp[i] = getMaxMp(i); });
      window.gameAudio.sfxFanfare();
      ff6FeedbackMsg = `${it.icon} ${it.name}が鳴り響いた！ 全員が復活＆HP・MP完全回復！`;
    } else if (itemId === "itm_candy") {
      save.items[itemId]--;
      save.bond = Math.min(100, (save.bond || 0) + 35);
      window.gameAudio.sfxFanfare();
      ff6FeedbackMsg = `${it.icon} ${it.name}を使った！ きずなゲージ +35%！`;
    }
    persist();
    updateHudPills();
    renderFF6Menu();
  }

  function renderFF6Menu() {
    const panel = $("ff6-right-panel");
    if (!panel) return;
    ensureEquipSave(save);
    const active = getActivePartyIndices();
    const nextExp = Math.max(0, 100 - (save.exp || 0));

    // 左コマンドハイライト
    document.querySelectorAll("#ff6-cmd-list .ff6-cmd-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.ff6Cmd === ff6MenuMode);
    });

    // 左下情報ボックス（TIME / 歩数 / ゴールド）
    if ($("ff6-info-time")) $("ff6-info-time").textContent = formatPlayTime(save.playSeconds || 0);
    if ($("ff6-info-steps")) $("ff6-info-steps").textContent = String(save.steps || 0);
    if ($("ff6-info-gold")) $("ff6-info-gold").textContent = `${save.gold || 0} G`;
    if ($("ff6-location-name")) $("ff6-location-name").textContent = getCurrentLocationLabel();

    const helpEl = $("ff6-help-msg");

    if (ff6MenuMode === "party" || ff6MenuMode === "order") {
      const isOrder = ff6MenuMode === "order";
      if (helpEl) {
        helpEl.textContent = ff6FeedbackMsg || (isOrder
          ? (ff6SwapFirst === null ? "入れ替えたい 1人目のメンバーを選んでください" : `${PARTY_DEF[ff6SwapFirst].name} と入れ替える相手を選んでください`)
          : "メンバーをクリックすると詳細ステータスが見られます");
      }
      panel.innerHTML = `
        <div class="ff6-party-list">
          ${active.map(idx => {
            const p = PARTY_DEF[idx];
            const hp = Math.max(0, Math.min(getMaxHp(idx), save.hp[idx]));
            const mhp = getMaxHp(idx);
            const mp = Math.max(0, Math.min(getMaxMp(idx), save.mp[idx]));
            const mmp = getMaxMp(idx);
            const lowHp = hp / mhp < 0.25;
            const cls = ["ff6-party-row"];
            if (idx === ff6SelectedHero && !isOrder) cls.push("selected");
            if (isOrder && ff6SwapFirst === idx) cls.push("swap-picked");
            return `
              <div class="${cls.join(" ")}" data-ff6-hero="${idx}">
                <div class="ff6-portrait-wrap"><img src="${p.portrait}" alt="${p.name}"></div>
                <div class="ff6-hero-id">
                  <div class="ff6-hero-job">${p.trait}　${p.role.split("（")[0]}</div>
                  <div class="ff6-hero-name">${p.name}</div>
                </div>
                <div class="ff6-hero-vitals">
                  <div class="ff6-vital-line"><span class="ff6-cyan">HP</span><span class="ff6-vital-val ${lowHp ? "low" : ""}">${hp} / ${mhp}</span></div>
                  <div class="ff6-vital-line"><span class="ff6-cyan">MP</span><span class="ff6-vital-val">${mp} / ${mmp}</span></div>
                  <div class="ff6-vital-line"><span class="ff6-cyan">LV</span><span class="ff6-vital-val">${save.level}</span></div>
                </div>
                <div class="ff6-hero-next">
                  <span class="ff6-cyan">NEXT</span><span>${nextExp}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      panel.querySelectorAll(".ff6-party-row").forEach(row => {
        row.addEventListener("click", () => {
          const idx = Number(row.dataset.ff6Hero);
          window.gameAudio.sfxConfirm();
          if (ff6MenuMode === "order") {
            if (ff6SwapFirst === null) {
              ff6SwapFirst = idx;
              ff6FeedbackMsg = "";
              renderFF6Menu();
            } else if (ff6SwapFirst === idx) {
              ff6SwapFirst = null;
              renderFF6Menu();
            } else {
              const baseOrder = Array.isArray(save.partyOrder) && save.partyOrder.length === 5
                ? [...save.partyOrder]
                : [0, 1, 2, 4, 3];
              const p1 = baseOrder.indexOf(ff6SwapFirst);
              const p2 = baseOrder.indexOf(idx);
              if (p1 >= 0 && p2 >= 0) {
                [baseOrder[p1], baseOrder[p2]] = [baseOrder[p2], baseOrder[p1]];
                save.partyOrder = baseOrder;
                persist();
                ff6FeedbackMsg = `🔄 ${PARTY_DEF[ff6SwapFirst].name} と ${PARTY_DEF[idx].name} を入れ替えました！`;
              }
              ff6SwapFirst = null;
              renderFF6Menu();
            }
          } else {
            ff6SelectedHero = idx;
            ff6MenuMode = "status";
            ff6FeedbackMsg = "";
            renderFF6Menu();
          }
        });
      });
      return;
    }

    if (ff6MenuMode === "item") {
      if (helpEl) helpEl.textContent = ff6FeedbackMsg || "消費アイテムを使ったり、だいじなものを確認できます";
      const itemRows = Object.values(ITEM_CATALOG).map(it => {
        const cnt = (save.items && save.items[it.id]) || 0;
        const canUse = cnt > 0 && !it.battleOnly;
        return `
          <div class="ff6-item-row">
            <div>
              <div class="ff6-item-name">${it.icon} ${it.name}</div>
              <div class="ff6-item-desc">${it.desc}</div>
            </div>
            <div class="ff6-item-right">
              <span class="ff6-item-qty">×${cnt}</span>
              <button class="ff6-action-btn" data-use-item="${it.id}" ${canUse ? "" : "disabled"}>${it.battleOnly ? "バトル用" : "つかう"}</button>
            </div>
          </div>
        `;
      }).join("");

      const equipBag = Object.entries(save.inventory || {})
        .filter(([id, cnt]) => cnt > 0 && EQUIP_CATALOG[id])
        .map(([id, cnt]) => {
          const it = EQUIP_CATALOG[id];
          return `<span class="ff6-key-badge owned">${it.icon} ${getEquipDisplayName(it)} ×${cnt}</span>`;
        }).join("");

      let targetPickerHtml = "";
      if (ff6PendingItem && ITEM_CATALOG[ff6PendingItem]) {
        const pit = ITEM_CATALOG[ff6PendingItem];
        const needKo = pit.target === "single_ko";
        targetPickerHtml = `
          <div style="background:rgba(15,23,42,0.8);border:2px solid #fde047;border-radius:7px;padding:10px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:900;color:#fde047;">👉 ${pit.icon} ${pit.name} を だれにつかう？</span>
              <button class="ff6-back-btn" id="btn-ff6-cancel-pick">やめる</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${active.map(i => {
                const p = PARTY_DEF[i];
                const hp = save.hp[i], mhp = getMaxHp(i);
                const mp = save.mp[i], mmp = getMaxMp(i);
                const isKo = hp <= 0;
                const disabled = needKo ? !isKo : isKo;
                return `<button class="ff6-action-btn" data-pick-hero="${i}" ${disabled ? "disabled" : ""}>${p.name} (HP ${hp}/${mhp} MP ${mp}/${mmp})</button>`;
              }).join("")}
            </div>
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="ff6-sub-header">
          <span class="ff6-sub-title">🎒 もちもの（アイテム）</span>
          <button class="ff6-back-btn" data-ff6-back="party">◀ パーティ一覧</button>
        </div>
        ${targetPickerHtml}
        <div class="ff6-item-grid">${itemRows}</div>
        <div class="ff6-key-items">
          <div class="ff6-cyan" style="font-size:13px;">★ だいじなもの</div>
          <div class="ff6-key-badges">
            <span class="ff6-key-badge ${(save.flags?.windRestored || (save.cleared || []).includes("meadow")) ? "owned" : ""}">🍃 風車の風結晶：${(save.flags?.windRestored || (save.cleared || []).includes("meadow")) ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${(save.flags?.shipTimberObtained || (save.cleared || []).includes("sq_dng_wind")) ? "owned" : ""}">🪵 伝説の船材：${(save.flags?.shipTimberObtained || (save.cleared || []).includes("sq_dng_wind")) ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${isShipOwned() ? "owned" : ""}">⛵ 帆船『メロディ号』：${isShipOwned() ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${(save.flags?.dockCoreObtained || (save.cleared || []).includes("dock")) ? "owned" : ""}">⚙ 古代エンジンコア：${(save.flags?.dockCoreObtained || (save.cleared || []).includes("dock")) ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${(save.flags?.airshipWingObtained || (save.cleared || []).includes("sq_dng_cloud")) ? "owned" : ""}">🪶 白銀の翼パーツ：${(save.flags?.airshipWingObtained || (save.cleared || []).includes("sq_dng_cloud")) ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${isAirshipOwned() ? "owned" : ""}">🚀 飛空艇『ファルコン号』：${isAirshipOwned() ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge ${(save.flags?.scoreObtained || (save.cleared || []).includes("memory_vault")) ? "owned" : ""}">📜 記憶の楽譜：${(save.flags?.scoreObtained || (save.cleared || []).includes("memory_vault")) ? "所持" : "未入手"}</span>
            <span class="ff6-key-badge owned">🗺 解禁大陸：${countUnlockedContinents().unlocked}/${countUnlockedContinents().total}</span>
            <span class="ff6-key-badge owned">💎 クリア章：${(save.cleared || []).length}</span>
            <span class="ff6-key-badge owned">🤝 きずな：${save.bond || 0}%</span>
          </div>
          <div class="ff6-cyan" style="font-size:13px;margin-top:10px;">⚔ 所持している装備品</div>
          <div class="ff6-key-badges">${equipBag || '<span class="ff6-key-badge">なし</span>'}</div>
        </div>
      `;
      panel.querySelectorAll("[data-use-item]").forEach(btn => {
        btn.addEventListener("click", () => useMenuConsumable(btn.dataset.useItem));
      });
      panel.querySelectorAll("[data-pick-hero]:not(:disabled)").forEach(btn => {
        btn.addEventListener("click", () => useMenuConsumable(ff6PendingItem, Number(btn.dataset.pickHero)));
      });
      const cancelPick = $("btn-ff6-cancel-pick");
      if (cancelPick) cancelPick.addEventListener("click", () => { ff6PendingItem = null; ff6FeedbackMsg = ""; renderFF6Menu(); });
      const back = panel.querySelector("[data-ff6-back]");
      if (back) back.addEventListener("click", () => { ff6MenuMode = "party"; ff6FeedbackMsg = ""; renderFF6Menu(); });
      return;
    }

    if (ff6MenuMode === "special") {
      if (helpEl) helpEl.textContent = "各キャラクターの固有特性とスペシャル技の一覧です";
      panel.innerHTML = `
        <div class="ff6-sub-header">
          <span class="ff6-sub-title">🎵 とくしゅ（固有ワザ）</span>
          <button class="ff6-back-btn" data-ff6-back="party">◀ パーティ一覧</button>
        </div>
        <div class="ff6-item-grid">
          ${active.map(idx => {
            const p = PARTY_DEF[idx];
            return `
              <div class="ff6-item-row">
                <div>
                  <div class="ff6-item-name">${p.name}（${p.trait}）― <span style="color:#fde047;">🎵 ${p.specialName}</span>（消費MP 8）</div>
                  <div class="ff6-item-desc">【効果】${p.specialDesc}</div>
                  <div class="ff6-item-desc" style="color:#93c5fd;">【特性】${p.traitDesc}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      const back = panel.querySelector("[data-ff6-back]");
      if (back) back.addEventListener("click", () => { ff6MenuMode = "party"; renderFF6Menu(); });
      return;
    }

    if (ff6MenuMode === "equip") {
      if (helpEl) helpEl.textContent = ff6FeedbackMsg || "各メンバーの武器・防具をその場で付け替えできます";
      panel.innerHTML = `
        <div class="ff6-sub-header">
          <span class="ff6-sub-title">⚔ そうび</span>
          <div style="display:flex;gap:6px;">
            <button class="ff6-action-btn" id="btn-ff6-open-shop">🏪 お店・鍛冶へ</button>
            <button class="ff6-back-btn" data-ff6-back="party">◀ パーティ一覧</button>
          </div>
        </div>
        <div class="ff6-item-grid">
          ${active.map(idx => {
            const p = PARTY_DEF[idx];
            const eq = save.equipped[p.id] || { weapon: null, armor: null };
            const buildOpts = (slot, curId) => {
              const opts = [`<option value="">（はずす）</option>`];
              Object.values(EQUIP_CATALOG).filter(it => it.slot === slot && canHeroEquip(p.id, it)).forEach(it => {
                const owned = (save.inventory && save.inventory[it.id]) || 0;
                const used = getEquippedCount(it.id);
                const avail = owned - used + (curId === it.id ? 1 : 0);
                if (avail > 0) {
                  const sc = getScaledEquipItem(it);
                  const stats = [sc.atk ? `攻+${sc.atk}` : "", sc.def ? `防+${sc.def}` : "", sc.hp ? `HP+${sc.hp}` : "", sc.mp ? `MP+${sc.mp}` : ""].filter(Boolean).join("/");
                  opts.push(`<option value="${it.id}" ${curId === it.id ? "selected" : ""}>${it.icon} ${getEquipDisplayName(it)} (${stats})</option>`);
                }
              });
              return opts.join("");
            };
            return `
              <div class="ff6-item-row" style="flex-wrap:wrap;">
                <div style="min-width:120px;">
                  <div class="ff6-item-name">${p.name}</div>
                  <div class="ff6-item-desc">攻 ${getAtk(idx)} / 防 ${getDef(idx)} / 速 ${getSpd(idx)}</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                  <label style="font-size:12px;">武器：<select class="ff6-equip-select" data-eq-hero="${p.id}" data-eq-slot="weapon">${buildOpts("weapon", eq.weapon)}</select></label>
                  <label style="font-size:12px;">防具：<select class="ff6-equip-select" data-eq-hero="${p.id}" data-eq-slot="armor">${buildOpts("armor", eq.armor)}</select></label>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      panel.querySelectorAll(".ff6-equip-select").forEach(sel => {
        sel.addEventListener("change", () => {
          const hid = sel.dataset.eqHero;
          const slot = sel.dataset.eqSlot;
          save.equipped[hid][slot] = sel.value || null;
          PARTY_DEF.forEach((_, i) => {
            save.hp[i] = Math.min(getMaxHp(i), save.hp[i]);
            save.mp[i] = Math.min(getMaxMp(i), save.mp[i]);
          });
          persist();
          window.gameAudio.sfxConfirm();
          ff6FeedbackMsg = "⚔ 装備を変更しました！";
          renderFF6Menu();
        });
      });
      const shopBtn = $("btn-ff6-open-shop");
      if (shopBtn) shopBtn.addEventListener("click", () => { closeFF6Menu(); openEquipModal("shop"); });
      const back = panel.querySelector("[data-ff6-back]");
      if (back) back.addEventListener("click", () => { ff6MenuMode = "party"; ff6FeedbackMsg = ""; renderFF6Menu(); });
      return;
    }

    if (ff6MenuMode === "status") {
      if (!active.includes(ff6SelectedHero)) ff6SelectedHero = active[0];
      const idx = ff6SelectedHero;
      const p = PARTY_DEF[idx];
      const eq = save.equipped[p.id] || { weapon: null, armor: null };
      const wObj = eq.weapon && EQUIP_CATALOG[eq.weapon];
      const aObj = eq.armor && EQUIP_CATALOG[eq.armor];
      const buddy = getActiveBuddy();
      if (helpEl) helpEl.textContent = `${p.name} の詳細ステータスを表示しています`;
      panel.innerHTML = `
        <div class="ff6-sub-header">
          <span class="ff6-sub-title">📊 ステータス</span>
          <button class="ff6-back-btn" data-ff6-back="party">◀ パーティ一覧</button>
        </div>
        <div class="ff6-hero-tabs">
          ${active.map(i => `<button class="ff6-hero-tab ${i === idx ? "active" : ""}" data-st-hero="${i}">${PARTY_DEF[i].name}</button>`).join("")}
        </div>
        <div class="ff6-status-detail">
          <div class="ff6-status-portrait"><img src="${p.portrait}" alt="${p.name}"></div>
          <div>
            <div class="ff6-hero-job" style="font-size:13px;color:#cbd5e1;">${p.trait}　${p.role}</div>
            <div class="ff6-hero-name" style="font-size:22px;font-weight:900;margin:2px 0 6px;">${p.name}</div>
            <div class="ff6-stat-grid">
              <div class="ff6-stat-item"><span class="ff6-cyan">LV</span><span>${save.level}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">NEXT</span><span>${nextExp} EXP</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">HP</span><span>${save.hp[idx]} / ${getMaxHp(idx)}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">MP</span><span>${save.mp[idx]} / ${getMaxMp(idx)}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">こうげき</span><span>${getAtk(idx)}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">ぼうぎょ</span><span>${getDef(idx)}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">すばやさ</span><span>${getSpd(idx)}</span></div>
              <div class="ff6-stat-item"><span class="ff6-cyan">特技倍率</span><span>×${p.skillMult.toFixed(2)}</span></div>
            </div>
            <div class="ff6-key-items" style="margin-top:10px;">
              <div class="ff6-item-desc"><span class="ff6-cyan">ぶき：</span>${wObj ? `${wObj.icon} ${getEquipDisplayName(wObj)}` : "なし"}　／　<span class="ff6-cyan">ぼうぐ：</span>${aObj ? `${aObj.icon} ${getEquipDisplayName(aObj)}` : "なし"}</div>
              <div class="ff6-item-desc" style="margin-top:4px;"><span class="ff6-cyan">固有技：</span>🎵 ${p.specialName}（${p.specialDesc}）</div>
              <div class="ff6-item-desc" style="margin-top:4px;"><span class="ff6-cyan">バディ：</span>${buddy ? `🤝 ${buddy.name}（${buddy.buddy.label}）` : "未設定（図鑑から設定できます）"}</div>
            </div>
          </div>
        </div>
      `;
      panel.querySelectorAll("[data-st-hero]").forEach(btn => {
        btn.addEventListener("click", () => {
          window.gameAudio.sfxConfirm();
          ff6SelectedHero = Number(btn.dataset.stHero);
          renderFF6Menu();
        });
      });
      const back = panel.querySelector("[data-ff6-back]");
      if (back) back.addEventListener("click", () => { ff6MenuMode = "party"; renderFF6Menu(); });
      return;
    }

    if (ff6MenuMode === "config") {
      if (helpEl) helpEl.textContent = ff6FeedbackMsg || "音声や問題学年などの設定を変更できます";
      panel.innerHTML = `
        <div class="ff6-sub-header">
          <span class="ff6-sub-title">⚙ コンフィグ</span>
          <button class="ff6-back-btn" data-ff6-back="party">◀ パーティ一覧</button>
        </div>
        <div class="ff6-item-grid">
          <div class="ff6-item-row">
            <div><div class="ff6-item-name">🔊 サウンド（BGM・効果音）</div><div class="ff6-item-desc">音楽と効果音のON/OFFを切り替えます</div></div>
            <button class="ff6-action-btn" id="ff6-cfg-mute">${window.gameAudio.muted ? "🔇 ミュート中" : "🔊 ON"}</button>
          </div>
          <div class="ff6-item-row">
            <div><div class="ff6-item-name">🗣 問題よみあげ</div><div class="ff6-item-desc">バトル中のクイズ問題を自動で読み上げます</div></div>
            <button class="ff6-action-btn" id="ff6-cfg-speak">${save.autoSpeak ? "ON" : "OFF"}</button>
          </div>
          <div class="ff6-item-row" style="flex-wrap:wrap;">
            <div><div class="ff6-item-name">📚 出題学年（現在：${save.grade}年生）</div><div class="ff6-item-desc">いつでも1年〜6年の問題に切り替えられます</div></div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1, 2, 3, 4, 5, 6].map(g => `<button class="ff6-hero-tab ${save.grade === g ? "active" : ""}" data-cfg-grade="${g}">${g}年</button>`).join("")}
            </div>
          </div>
          <div class="ff6-item-row">
            <div><div class="ff6-item-name">あ ひらがな優先UI</div><div class="ff6-item-desc">1・2年生向けにボタンや見出しをやさしいひらがな表示にします</div></div>
            <button class="ff6-action-btn" id="ff6-cfg-hira">${save.hiraganaMode ? "ON" : "OFF"}</button>
          </div>
          <div class="ff6-item-row" style="flex-wrap:wrap;">
            <div><div class="ff6-item-name">🎓 学校向けツール</div><div class="ff6-item-desc">じゅもん引き継ぎ・先生用設定・A4認定証印刷</div></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="ff6-action-btn" id="ff6-cfg-jumon">🔑 じゅもん</button>
              <button class="ff6-action-btn" id="ff6-cfg-teacher">🎓 せんせい用</button>
              <button class="ff6-action-btn" id="ff6-cfg-cert">🏅 認定証</button>
            </div>
          </div>
        </div>
      `;
      const hBtn = $("ff6-cfg-hira");
      if (hBtn) hBtn.addEventListener("click", () => {
        save.hiraganaMode = !save.hiraganaMode;
        persist();
        window.SezulaboSchool?.applyHiraganaMode(save.hiraganaMode);
        window.gameAudio.sfxConfirm();
        renderFF6Menu();
      });
      $("ff6-cfg-jumon")?.addEventListener("click", () => { closeFF6Menu(); window.SezulaboSchool?.openJumonModal(); });
      $("ff6-cfg-teacher")?.addEventListener("click", () => { closeFF6Menu(); window.SezulaboSchool?.openTeacherModal("settings"); });
      $("ff6-cfg-cert")?.addEventListener("click", () => { closeFF6Menu(); window.SezulaboSchool?.openCertificateModal(); });
      const mBtn = $("ff6-cfg-mute");
      if (mBtn) mBtn.addEventListener("click", () => {
        const muted = window.gameAudio.toggleMute();
        if ($("btn-mute")) $("btn-mute").textContent = muted ? "🔇" : "🔊";
        renderFF6Menu();
      });
      const sBtn = $("ff6-cfg-speak");
      if (sBtn) sBtn.addEventListener("click", () => {
        save.autoSpeak = !save.autoSpeak;
        if ($("chk-auto-speak")) $("chk-auto-speak").checked = save.autoSpeak;
        persist();
        window.gameAudio.sfxConfirm();
        renderFF6Menu();
      });
      panel.querySelectorAll("[data-cfg-grade]").forEach(btn => {
        btn.addEventListener("click", () => {
          setGrade(Number(btn.dataset.cfgGrade));
          window.gameAudio.sfxConfirm();
          ff6FeedbackMsg = `📚 出題学年を ${save.grade}年生 に変更しました！`;
          renderFF6Menu();
        });
      });
      const back = panel.querySelector("[data-ff6-back]");
      if (back) back.addEventListener("click", () => { ff6MenuMode = "party"; ff6FeedbackMsg = ""; renderFF6Menu(); });
    }
  }

  function bindFF6MenuEvents() {
    const openBtn = $("btn-ff6-menu");
    if (openBtn) openBtn.addEventListener("click", () => openFF6Menu("party"));
    const closeBtn = $("btn-ff6-close");
    if (closeBtn) closeBtn.addEventListener("click", () => closeFF6Menu());
    const overlay = $("ff6-menu-overlay");
    if (overlay) {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeFF6Menu();
      });
    }
    document.querySelectorAll("#ff6-cmd-list .ff6-cmd-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const cmd = btn.dataset.ff6Cmd;
        if (cmd === "save") {
          persist();
          window.gameAudio.sfxFanfare();
          ff6FeedbackMsg = "💾 冒険のきろくを セーブしました！";
          renderFF6Menu();
          return;
        }
        window.gameAudio.sfxConfirm();
        ff6MenuMode = cmd;
        ff6SwapFirst = null;
        ff6FeedbackMsg = "";
        renderFF6Menu();
      });
    });
    // キーボードショートカット（M / Escape でマップ上から開閉）
    window.addEventListener("keydown", (e) => {
      const ov = $("ff6-menu-overlay");
      if (!ov) return;
      const isOpen = !ov.classList.contains("hidden");
      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closeFF6Menu();
        return;
      }
      if ((e.key === "m" || e.key === "M") && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        if (isOpen) {
          e.preventDefault();
          closeFF6Menu();
        } else {
          const worldScr = $("screen-world");
          if (worldScr && worldScr.classList.contains("active") && (!mapEngine || !mapEngine.dialogActive)) {
            e.preventDefault();
            openFF6Menu("party");
          }
        }
      }
    });
    // プレイ時間カウンター（1秒ごと）
    setInterval(() => {
      const titleScr = $("screen-title");
      if (titleScr && titleScr.classList.contains("active")) return;
      save.playSeconds = (save.playSeconds || 0) + 1;
      const ov = $("ff6-menu-overlay");
      if (ov && !ov.classList.contains("hidden") && $("ff6-info-time")) {
        $("ff6-info-time").textContent = formatPlayTime(save.playSeconds);
      }
    }, 1000);
  }

  // 学校向け機能モジュールとの連携ブリッジ
  window.SezulaboGameBridge = {
    getSave: () => save,
    persist,
    setGrade,
    refreshWorldPins,
    applyJumonData(data) {
      save.grade = data.grade;
      save.level = Math.max(1, data.level);
      save.cleared = Array.isArray(data.cleared) ? [...data.cleared] : [];
      save.hasShip = !!data.hasShip;
      save.hasAirship = !!data.hasAirship;
      if (!save.flags) save.flags = {};
      save.flags.shipFromJumon = !!data.hasShip;
      save.flags.talkedShipwright = !!data.hasShip;
      save.flags.shipTimberObtained = !!data.hasShip;
      save.flags.shipObtained = !!data.hasShip;
      save.flags.shipTrialPassed = !!data.hasShip;
      save.flags.shipBossDefeated = !!data.hasShip;
      save.flags.airshipFromJumon = !!data.hasAirship;
      save.flags.talkedAirshipEng = !!data.hasAirship;
      save.flags.airshipWingObtained = !!data.hasAirship;
      save.flags.airshipObtained = !!data.hasAirship;
      save.flags.airshipQuizPassed = !!data.hasAirship;
      save.flags.airshipTrialBattleWon = !!data.hasAirship;
      save.gold = Math.max(0, Number(data.gold) || 0);
      save.hiraganaMode = !!data.hiraganaMode;
      ensureEquipSave(save);
      save.studyStats.mathCorrect = Math.max(save.studyStats.mathCorrect || 0, Math.ceil((data.totalCorrect || 0) / 2));
      save.studyStats.jpCorrect = Math.max(save.studyStats.jpCorrect || 0, Math.floor((data.totalCorrect || 0) / 2));
      save.studyStats.mathTotal = Math.max(save.studyStats.mathTotal || 0, save.studyStats.mathCorrect);
      save.studyStats.jpTotal = Math.max(save.studyStats.jpTotal || 0, save.studyStats.jpCorrect);
      save.studyStats.maxCombo = Math.max(save.studyStats.maxCombo || 0, data.maxCombo || 0);
      syncRecruitedFromCleared(save);
      save.hp = PARTY_DEF.map((_, idx) => getMaxHp(idx));
      save.mp = PARTY_DEF.map((_, idx) => getMaxMp(idx));
      persist();
      updateHudPills();
      updateExploreHUD();
      updateVehicleButtons();
      refreshWorldPins();
      safeLoadQuestions(save.grade).then(qs => { questionsPool = qs; });
    },
  };

  // 初期化
  bindEvents();
  bindEquipEvents();
  bindQuestEvents();
  bindFF6MenuEvents();
  updateHudPills();
  updateExploreHUD();
  safeLoadQuestions(save.grade).then(qs => { questionsPool = qs; });
  showScreen("title");
})();
