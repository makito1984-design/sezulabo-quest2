/* 外部JSON問題バンクローダー（ローカルfile://時のフォールバック内蔵） */
const FALLBACK_QUESTIONS = {
  1: [
    {id:"fb1_m1",subject:"math",type:"calc",q:"5 ＋ 4 は いくつ？",choices:["8","9","10","11"],ans:1,hint:"5から 4つ かぞえよう。",explain:"5＋4＝9 です。",speak:"ご たす よん は いくつ？"},
    {id:"fb1_j1",subject:"jp",type:"vocab",q:"「おおきい」の はんたいは？",choices:["ながい","ちいさい","たかい","あおい"],ans:1,hint:"サイズが ぎゃくの ことば。",explain:"「ちいさい」が はんたいです。",speak:"おおきい の はんたいは？"}
  ],
  2: [
    {id:"fb2_m1",subject:"math",type:"calc",q:"7 × 8 は いくつ？",choices:["48","54","56","64"],ans:2,hint":"7×7＝49 に 7をたそう。",explain:"7×8＝56 です。",speak:"しち は いくつ？"},
    {id:"fb2_j1",subject:"jp",type:"kanji",q:"「光」の よみかたは？",choices:["ひかり","かげ","そら","みず"],ans:0,hint":"たいようから でるよ。",explain:"「光＝ひかり」です。",speak:"光 の よみかたは？"}
  ],
  3: [
    {id:"fb3_m1",subject:"math",type:"calc",q":"48 ÷ 6 は いくつ？",choices:["6","7","8","9"],ans:2,hint":"6 × □ ＝ 48",explain:"48÷6＝8 です。",speak:"よんじゅうはち わる ろく は？"},
    {id:"fb3_j1",subject:"jp",type:"kanji",q":"「海・池・波」の 部首は？",choices:["きへん","さんずい","にんべん","くさかんむり"],ans:1,hint":"みずに関係する漢字。",explain:"さんずい です。",speak":"うみ いけ なみ の ぶしゅは？"}
  ],
  4: [
    {id:"fb4_m1",subject:"math",type:"calc",q":"8 ＋ 4 × 5 は いくつ？",choices:["28","40","48","60"],ans:0,hint":"かけ算が 先！",explain:"4×5＝20、8＋20＝28。",speak:"はち たす よん かける ご は？"},
    {id:"fb4_j1",subject:"jp",type:"vocab",q":"「耳を かたむける」の 意味は？",choices:["おどる","しっかり聞く","ねむる","怒る"],ans:1,hint":"話に集中すること。",explain:"注意して聞くという意味です。",speak":"みみを かたむける の いみは？"}
  ],
  5: [
    {id:"fb5_m1",subject:"math",type:"calc",q":"1/2 ＋ 1/3 は いくつ？",choices:["2/5","3/6","5/6","1/6"],ans:2,hint":"6に通分しよう。",explain:"3/6＋2/6＝5/6。",speak":"にぶんのいち たす さんぶんのいち は？"},
    {id:"fb5_j1",subject:"jp",type:"vocab",q":"「一石二鳥」の 意味は？",choices:["すぐやめる","1つの行動で2つの利益","とりを飼う","毎日走る"],ans:1,hint":"1つの石で2わ。",explain:"一度に2つの良い結果を得ること。",speak":"いっせきにちょう の いみは？"}
  ],
  6: [
    {id:"fb6_m1",subject:"math",type:"calc",q":"2/3 × 3/4 は いくつ？",choices:["1/2","2/4","5/7","6/7"],ans:0,hint":"ななめに約分！",explain:"約分して 1/2 です。",speak":"さんぶんのに かける よんぶんのさん は？"},
    {id:"fb6_j1",subject:"jp",type:"vocab",q":"「矛盾」の 意味は？",choices:["仲良し","言動の食い違い","強いこと","優しいこと"],ans:1,hint":"ほことたての故事。",explain:"話のつじつまが合わないこと。",speak":"むじゅん の いみは？"}
  ]
};

window.loadGradeQuestions = async function(grade) {
  try {
    const res = await fetch(`data/questions_g${grade}.json`);
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) return data;
  } catch (_) {}
  return FALLBACK_QUESTIONS[grade] || FALLBACK_QUESTIONS[1];
};
