/* せづラボクエスト２ ～響け！ちえのメロディ～ ストーリー＆全16サブクエストデータ（前作の2ヶ月後） */
window.SEZULABO_STORY = {
  objectives: {
    start: {
      chapter: "序章『無音のエクリプス』",
      goal: "北西の『風車の草原』へ行き、孤軍奮闘しているこっちゃんを助け出そう！"
    },
    after_meadow: {
      chapter: "第1章クリア『風の音色』復活",
      goal: "港町せづラボの『🔨 造船所の親方』から帆船を受け取り、東の『エメラルド大樹大陸』の『クリスタルの森』でまーちゃんを探そう！"
    },
    after_forest: {
      chapter: "第2章クリア『森の音色』復活",
      goal: "船で南西の『星潮の南西大陸』へ渡り、『星明かりの海辺』でことかっぱと合流しよう！"
    },
    after_sea: {
      chapter: "第3章クリア『海の音色』復活",
      goal: "船で北西の『雲海と翼の北西大陸』へ渡り、『古代飛空艇ドック』にいるマッキー先生のもとへ向かおう！"
    },
    after_dock: {
      chapter: "第4章クリア『5人集結＆飛空艇入手！』",
      goal: "🚀 飛空艇で高い山脈を越え、『天空の聖域』に響く鐘の音を取り戻そう！"
    },
    after_sky: {
      chapter: "第5章クリア『歌龍の涙』",
      goal: "北東の『白銀と聖堂の北東大陸』にある『氷結と珊瑚の洞』へ進み、5人の絆を極めよう！"
    },
    after_ice_coral: {
      chapter: "第6章クリア『それぞれのメロディ』",
      goal: "西の秘境島『せづラボ旧村』の奥『記憶の地下書庫』で、わすれんぼう大王の試練を受けよう！"
    },
    after_memory_vault: {
      chapter: "第7章クリア『グランドシンフォニー完成』",
      goal: "ついに最終決戦！ 北東の果て『クリスタル大聖堂』でエクリプスドラゴンに真の歌を届けよう！"
    },
    post_game: {
      chapter: "エピローグ『世界ちえの音楽祭』",
      goal: "平和が戻った世界を自由に冒険しよう！ 離島の隠しダンジョン『忘れられた音叉島』『伝説の知恵道場』にも挑戦できるよ！"
    }
  },

  prologue: [
    { speaker: "ナレーション", portrait: "", text: "前作『せづラボクエスト』で わすれんぼう大王と 仲直りしてから 2ヶ月――。" },
    { speaker: "ナレーション", portrait: "", text: "せづラボ村の4人は、海の向こうに開かれた『港町せづラボ』で、音の指揮者・ゆっこ先生と『世界ちえの音楽祭』を準備していた。" },
    { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "いよいよ明日が 音楽祭ですね！ 算数も国語も音楽も、みんなの『わかった！』の笑顔が ひとつの大きなメロディになる日です！" },
    { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "へへっ、楽しみすぎて 眠れないよ！ いろんな大陸の子どもたちと 一緒に歌えるんだよね！" },
    { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "舞台の飾りも、歌の歌詞カードも ばっちり準備できましたよ。" },
    { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "特製きゅうり笛も ぴかぴかに 磨いたっぱ！ ……あれ？ なんだか 空が 変だっぱ？" },
    { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "……待って！ 北東の空に 巨大な黒い輪が 現れた！ あれは 古文書にあった『無音のエクリプス』！？" },
    { speaker: "謎の龍の声", portrait: "", text: "『……誰ももう、古い歌を 覚えていない…… 学びも 音色も いつか忘れ去られるなら…… 世界ごと 静寂に還そう……』" },
    { speaker: "ナレーション", portrait: "", text: "黒い霧が 大陸じゅうに広がり、各地の魔物たちが 戸惑って暴れ始めた！ 仲間たちは それぞれの地域の人々を守るため、散り散りになってしまった……！" },
    { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "あんなに悲しそうな声…… いったい 何が起きているのでしょう。でも今は まず みんなを助けに行かなくては！" },
    { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "北西の『風車の草原』に こっちゃんが 向かったはずです。私ひとりでも 出発して、散らばった仲間と『ちえのメロディ』を 必ず取り戻します！" }
  ],

  chapters: {
    meadow: {
      title: "第1章『風車と始まりの音色』",
      summary: "無音のエクリプスで離れ離れになった仲間を求め、ゆっこ先生は風車の草原へ。村人を守って戦っていたこっちゃんと再会し、算数の力で風の音色を取り戻した。",
      intro: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "第1章『風車と始まりの音色』――風が 止まってしまっています……！ あっ、風車のふもとに こっちゃんが！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "うわっ、モンスターたちが どんどん集まってきちゃった！ でも 村のみんなを守るため、ここは 一歩も引かないよ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "こっちゃん、お待たせしました！ ひとりじゃないですよ、私の指揮に合わせて！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ゆっこ先生！！ 来てくれたんだね！ よーし、算数のチカラと ぼくの剣で モンスターたちを 笑顔に戻そう！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "澄んだ風が一気に吹き抜け、止まっていた巨大な風車が カラカラと心地よいリズムで回り始めた――！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "やったー！ 風が 歌い出したよ！ ゆっこ先生、本当にありがとう！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "見てください、風の向こうから 第1の音色『風のメロディ』が 響いています！ こっちゃん、一緒に行ってくれますか？" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "もちろん！ 計算のパワーなら まかせてよ！ ……そうだ、まーちゃんは 東の大きな森へ 様子を見に行ったって言ってたよ！" },
        { speaker: "ナレーション", portrait: "", text: "🎉 こっちゃん（重撃剣士・算数アタッカー）が 仲間に なった！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "港町せづラボの『🔨 造船所の親方』に報告すれば、海を渡れるマイ帆船『メロディ号』を受け取れますよ！（港の『⚓ 定期船の船長』から定期連絡船で渡ることもできます）" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "船を手に入れたら、東の『エメラルド大樹大陸』にある 第2章『クリスタルの森』へ、まーちゃんを 探しに行こう！" }
      ]
    },

    forest: {
      title: "第2章『ざわめく大樹海』",
      summary: "言葉が乱れてしまったクリスタルの森で、まーちゃんと再会。国語の力で守護樹を癒やし、古い石碑から『忘れられた歌龍』の伝説を知る。",
      intro: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "第2章『ざわめく大樹海』――森の奥から ざわざわと 不思議な声が聞こえます。看板の文字まで 逆さまになってしまっていますね……。" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "あっ！ 守護樹の前で 魔導書を開いているのは…… まーちゃんだ！！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "ゆっこ先生、こっちゃん！ 無事だったんですね！ 森の『ことば』が バラバラにほどけてしまって、守護樹が 苦しんでいるんです……。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "ことばが ほどける……？ まるで だれかの寂しい気持ちが、森じゅうに 染み出しているみたいですね。" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "私たちが 正しい言葉と やさしい音色を届けたら、きっと森は 元気に戻ります！ 3人で 力を合わせましょう！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "黄金色の光が守護樹の枝いっぱいに広がり、森じゅうの小鳥たちが 一斉にさえずり始めた――！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "よかった……！ 森のことばが きれいに整って、第2の音色『森のメロディ』が 戻ってきました。" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "ねえ、さっき守護樹の根元の古い石碑を 読んだの。そこには『かつて人々と歌を奏でた 歌龍ハルモニア』のことが 書いてあったよ。" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "歌龍ハルモニア……？ さっき空から聞こえた 悲しい声と、なにか関係があるのかな？" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "きっと もっと深い理由があるはずです。まーちゃん、これからは 3人で 真実を探しに行きましょう！" },
        { speaker: "ナレーション", portrait: "", text: "🎉 まーちゃん（魔導ヒーラー・国語＆回復）が 仲間に なった！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "次は 船で南西の『星潮の南西大陸』へ渡って、第3章『星明かりの海辺』で ことかっぱと 合流しよう！" }
      ]
    },

    sea: {
      title: "第3章『潮風と失われた航路』",
      summary: "荒れ狂う星明かりの海辺で、船と街を体を張って守っていたことかっぱと合流。海のテンポを取り戻し、残るマッキー先生の待つ北西大陸へ。",
      intro: [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "第3章『潮風と失われた航路』――うわあ、波のリズムが バラバラで大荒れだよ！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "おーい！ みんな来てくれたっぱー！！ 沈没船メトロノームの奥で、海のリヴァイアサンが テンポを見失って 暴れてるっぱ！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "ことかっぱさん！ ずっとひとりで 港の船を守ってくれていたんですね……！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "へへっ、おいらの盾は ちょっとやそっとじゃ びくともしないっぱ！ さあ4人で 海のビートを 取り戻すっぱ！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "荒波が静まり、星明かりを映した水面から 透き通るような第3の音色『海のメロディ』が 響き渡った――！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "やったっぱ！！ リヴァイアサンも にっこり笑って 海の底へ帰っていったっぱ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "ことかっぱさんの勇気のおかげで、南西の航路が 守られましたね。本当に 心強いです！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "そういえば マッキー先生から 伝書カモメが届いてたっぱ！ 『北西大陸の古代ドックで すごい発見をした！』って書いてあったっぱよ！" },
        { speaker: "ナレーション", portrait: "", text: "🎉 ことかっぱ（鉄壁タンク・反撃の盾）が 仲間に なった！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "残るは マッキー先生だけですね！ 船で北西の『雲海と翼の北西大陸』へ渡り、第4章『古代飛空艇ドック』へ 向かいましょう！" }
      ]
    },

    dock: {
      title: "第4章『雲海を越える翼』",
      summary: "古代飛空艇ドックでマッキー先生と感動の再会を果たし、ついに5人全員が集結！ 警備ゴーレムの暗号を解き、伝説の飛空艇『メロディ・ファルコン号』が大空へ飛び立つ。",
      intro: [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "第4章『雲海を越える翼』――おおっ！ ゆっこ先生、こっちゃん、まーちゃん、ことかっぱ！ みんな無事で ほんとうによかった！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "マッキー先生！！ やっと 5人全員 そろったね！！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "よく聞いてくれ。この格納庫に眠る 古代飛空艇『メロディ・ファルコン号』は、かつて歌龍ハルモニアと 空を並走した伝説の船なんだ！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "その飛空艇があれば、高い山脈に囲まれた『天空の聖域』や『クリスタル大聖堂』へも 行けるんですね！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "その通り！ ただし起動するには、ドックを守る 警備ゴーレムの『知恵の暗号テスト』を 突破する必要がある。さあ、5人全員の力で 挑もう！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "格納庫の巨大な扉が 轟音とともに開き、黄金の翼を持つ飛空艇『メロディ・ファルコン号』が 眩しく輝き始めた――！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "やったぞ！！ 伝説の飛空艇『メロディ・ファルコン号』が 目覚めた！ さあ、ここからは私も みんなと一緒に戦うぞ！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "すっごーいっぱ！ 雲の上まで ひとっ飛びだっぱね！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "5人が そろえば、どんなに高い山も 暗い雲も 越えられます！ ……みんな、準備はいいですか？" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "いくよーっ！ メロディ・ファルコン号、発進だー！！" },
        { speaker: "ナレーション", portrait: "", text: "🎉 マッキー先生（賢者・弱点無視ブレイカー）が 仲間に なった！ ＆ 🚀 飛空艇『メロディ・ファルコン号』を入手した！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "これで高い山脈に囲まれた『天空の聖域』『クリスタル大聖堂』『伝説の知恵道場』へも 飛んで行けます！ まずは『🚀 飛空艇』で 第5章『天空の聖域』へ！" }
      ]
    },

    sky: {
      title: "第5章『天空の聖域と亀裂』",
      summary: "雲海の頂にそびえる天空の聖域で鐘の響きを取り戻す5人。そこにエクリプスドラゴンが姿を現し、世界から音を奪おうとする本当の悲しみが明らかになる。",
      intro: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "第5章『天空の聖域と亀裂』――雲の上の鐘楼に たどり着きました。空の裂け目から 冷たい嵐が 吹き込んでいます……。" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "この鐘楼は 昔、人々が 歌龍ハルモニアへ『ありがとう』の歌を 届けていた場所なんだ。" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "天空機械グリフォンが、鐘を守るために 暴走しているみたい……！ 国語の応用クイズで 鐘の響きを 取り戻しましょう！" }
      ],
      clear: [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "やったー！ 雲の上の鐘が 鳴り響いて、第4の音色『天空のメロディ』が 戻ってきたよ！" },
        { speaker: "ナレーション", portrait: "", text: "その瞬間――空の裂け目が大きく開き、漆黒の翼を広げた巨大な龍『エクリプスドラゴン』が 姿を現した！" },
        { speaker: "エクリプスドラゴン", portrait: "", text: "『……懐かしい鐘の音だ。だが遅すぎる。幾百年ものあいだ、誰もわしの歌を 思い出してはくれなかった……』" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "あなたが…… 歌龍ハルモニア！？ 怒っているのではなく、ずっと ひとりで寂しかったんですね……！" },
        { speaker: "エクリプスドラゴン", portrait: "", text: "『……もし本当に わしの歌を覚えていると言うなら、北東の果て『クリスタル大聖堂』へ来るがいい。偽りのメロディは すべて飲み込んでくれる……！』" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "行っちゃった……。でも 今の声、ほんの少しだけ 救いを求めているみたいに 聞こえました。" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "よし、あきらめないぞ！ 北東の『白銀の温泉村』と 第6章『氷結と珊瑚の洞』へ進み、5人のメロディを もっと強く響かせよう！" }
      ]
    },

    ice_coral: {
      title: "第6章『それぞれのメロディ』",
      summary: "氷と珊瑚が交わる神秘の洞窟で、5人はそれぞれの個性と学びの意味を確かめ合う。第5の音色『白銀のメロディ』が目覚め、伝説の楽譜を求めてふるさとへ。",
      intro: [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "第6章『それぞれのメロディ』――うわあ、透き通った氷と 虹色の珊瑚が いっしょに光ってる！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "なんだか ぼくら5人みたいだっぱ！ 速い人も、力持ちも、やさしい人も、考える人も、守る人も、バラバラだからこそ きれいなんだっぱ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "素敵な言葉ですね、ことかっぱさん。ここは 算数と国語の総力戦――5人それぞれの個性を ぶつけて突破しましょう！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "氷柱と珊瑚が 音叉のように共鳴し、透き通る第5の音色『白銀のメロディ』が 5人の胸に宿った――！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "5人の心が 完全にひとつに重なりました！ でも…… ハルモニアが本当に待っていた『いにしえの楽譜』が、あと1ページだけ 足りないようです。" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "……あっ！ ひょっとして あの人なら 持っているかもしれない！ 最終決戦の前に、西の秘境島にある 前作のふるさと『せづラボ旧村』へ寄ろう！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "えっ、旧村に いるってことは…… まさか『あの大王さま』！？ 飛空艇で さっそく会いに行こう！" }
      ]
    },

    memory_vault: {
      title: "第7章『かつての宿敵と共鳴』",
      summary: "せづラボ旧村の地下書庫で、前作の宿敵・わすれんぼう大王と再会！ 大王が密かに守り続けていた『ハルモニアの記憶の楽譜』を託され、真のグランドシンフォニーが完成する。",
      intro: [
        { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "第7章『かつての宿敵と共鳴』――わっはっは！ よく来たな、せづラボの勇者たちよ！ 2ヶ月ぶりの再会じゃな！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "わすれんぼう大王！ 元気そうじゃん！ しかも ちゃんと漢字ドリルも 続けてるんだね！" },
        { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "ふっ、おぬしらに『忘れないことの大切さ』を 教わったからのう。実は 昔わしが拾って 地下書庫にしまい込んでいた『古い龍の楽譜』が 見つかったのじゃ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "それが ハルモニアの失われた楽譜ですね！！ ぜひ 私たちに託してください！" },
        { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "もちろんだ！ だが 闇に飲まれた龍を救うには 生半可な覚悟では届かぬ。まずは わしの『記憶の地下書庫』の試練を 乗りこえてみせよ！" }
      ],
      clear: [
        { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "みごとじゃ！！ 前作のときより ずっと頼もしくなったのう！ さあ、この『記憶の楽譜』を すべて託そう！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "楽譜の表紙に……『どんなに時がたっても、学びと歌は みんなをつなぐ』って 書いてあります！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "大王さま、ありがとうっぱ！ これで 5つの音色と 記憶の楽譜が ぜんぶそろったっぱ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "真の合奏『グランドシンフォニー』が 完成しました！ いよいよ最終章――北東の果て『クリスタル大聖堂』へ、ハルモニアを 笑顔に戻しに行きましょう！" }
      ]
    },

    citadel: {
      title: "最終章『響け！ちえのメロディ』",
      summary: "クリスタル大聖堂での最終決戦。5人の知恵と絆、そして記憶の楽譜が共鳴し、エクリプスドラゴンは本来の姿『響きの龍・ハルモニア』へ還った。世界ちえの音楽祭が幕を開ける！",
      intro: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "最終章『響け！ちえのメロディ』――ついに エクリプスドラゴンの待つ クリスタル大聖堂へ たどり着きました！" },
        { speaker: "エクリプスドラゴン", portrait: "", text: "『……本当に 来たか、小さき学び人たちよ。その手に持つのは…… まさか、わしが昔 人々と作った楽譜……！？』" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "忘れた人ばかりじゃなかったんだ！ 風の草原も、大樹海も、港町も、旧村のわすれんぼう大王も――みんな あなたの歌を つなぎ続けていたんだよ！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "前作の仲間も、8つの街のみんなも 応援してくれてるよ！ さあ ぼくらの全力の『ちえのメロディ』を 受け取ってくれーっ！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "5人のグランドシンフォニーが 大聖堂いっぱいに響き渡ると、黒い日食が ぱぁっと光にほどけ、世界中に 虹色の音符が 降りそそいだ――！" },
        { speaker: "響きの龍ハルモニア", portrait: "", text: "『……ああ、なんて温かい音色だ……。そうか、歌は 忘れられてなど いなかったのだな。形を変え、みんなの『学び』の中で ずっと生きていたのだ……』" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "おかえりなさい、ハルモニアさん！ 明日の『世界ちえの音楽祭』、ぜひ 一番大きな声で 一緒に歌ってくださいね！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "やったっぱー！ みんなで きゅうり笛も 吹くっぱよー！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "8つの街に 笑顔が戻りましたね。ほんとうに 長くて素敵な旅でした……。" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "大勝利だ！ さあ『世界ちえの音楽祭』を 始めよう！（クリア後は離島の2つの隠しダンジョン『忘れられた音叉島』『伝説の知恵道場』にも 挑戦できるよ！）" }
      ]
    },

    hidden_fork: {
      title: "外伝1『忘れられた音叉島』",
      summary: "世界の果てに浮かぶ音叉の島で、古代の調律師が残した究極の知恵テストに挑み、見事制覇した。",
      intro: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "隠しダンジョン『忘れられた音叉島』――ここは 古代の調律師たちが 腕を磨いた秘密の島です。" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "静かで、澄んだ音が響いていますね……！ 私たちの学びの集大成を 見せましょう！" }
      ],
      clear: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "見事 音叉島の試練を 制覇しました！ 黄金の音叉が 美しく共鳴しています！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "やったね！ この調子で『伝説の知恵道場』も クリアしちゃおう！" }
      ]
    },

    hidden_dojo: {
      title: "外伝2『伝説の知恵道場』",
      summary: "飛空艇でのみ辿り着ける秘境の道場で、前作の裏ボス『レジェンド・マッキー』の幻影と真の指揮者との究極連戦を制し、真の『ちえのマスター』となった。",
      intro: [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "隠しダンジョン『伝説の知恵道場』――ついに 来たな！ ここには 前作の裏ボス『レジェンド・マッキー』の幻影と、真の指揮者が 待っている！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "マッキー先生の幻影と 戦えるなんて ワクワクするね！ 全力全開で いくぞー！" }
      ],
      clear: [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "伝説の知恵道場を 完全制覇！！ あなたは 文句なしに 真の『ちえのマスター』です！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ははは、私の幻影まで 越えてしまうとは！ 君たちの成長に 先生も 胸がいっぱいだよ！" }
      ]
    }
  },

  townEvents: {
    town_forest: [
      { speaker: "ナレーション", portrait: "", text: "木漏れ日がきらめく『木漏れ日の宿場町』に 到着した！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "わぁっ、木のいい匂い！ 街のみんなが 森の異変で ちょっと心配そうにしてるね。" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "宿屋で体力を回復したり、村の人から『クリスタルの森』の情報を 聞いてから進みましょう！" }
    ],
    town_sea: [
      { speaker: "ナレーション", portrait: "", text: "潮風と星空が美しい『星降る港町』に 到着した！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "港の灯りが 水面に映って 宝石みたいですね。ことかっぱさん、この先の海辺に いるのかな？" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "定期船の船長さんたちも 集まる大きな港です。準備を整えて『星明かりの海辺』へ 向かいましょう！" }
    ],
    town_mountain: [
      { speaker: "ナレーション", portrait: "", text: "雲海を見下ろす『雲海峠の関所村』に 到着した！" },
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "うわーっ、雲が すぐ足元にあるっぱ！ さすが 雲海と翼の北西大陸だっぱ！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "この先に マッキー先生がいる『古代飛空艇ドック』があるはずだよ！ もうすぐ5人そろっちゃうね！" }
    ],
    town_sky: [
      { speaker: "ナレーション", portrait: "", text: "白銀の翼が舞う天空の都『浮遊都市アリア』に 到着した！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "空の上に こんな美しい街が……！ かつて 歌龍ハルモニアと人々が 一緒に暮らしていた都ですね。" },
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ここの住民たちは 古い歴史をよく知っているはずだ。話を聞いてから『天空の聖域』へ 挑もう！" }
    ],
    town_snow: [
      { speaker: "ナレーション", portrait: "", text: "湯けむり立ちのぼる『白銀の温泉村』に 到着した！" },
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "わーい、あったかい温泉だっぱー！ お皿が ぽかぽかするっぱ！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "北東大陸は もう最終決戦のすぐそばですね。温泉でしっかり英気を養っていきましょう！" }
    ],
    town_coral: [
      { speaker: "ナレーション", portrait: "", text: "エメラルドの海に浮かぶ『サンゴの漁村』に 到着した！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "うわあ、海が 透き通って 底のサンゴまで 見えるよ！ なんてきれいな島なんだろう！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "南の楽園島にも 困っている村人や 隠し宝があるかもしれません。ゆっくり探索してみましょう！" }
    ],
    town_old_village: [
      { speaker: "ナレーション", portrait: "", text: "懐かしい風車と畑が広がる『せづラボ旧村』に 到着した！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ただいまーっ！！ 2ヶ月前に ぼくたちが冒険を始めた ふるさとだ！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "懐かしいですね……。ゆっこ先生、ここが 私たち4人の 始まりの場所なんですよ。" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "とっても温かい村ですね。さあ、奥の『記憶の地下書庫』で 待っている大王さまに 会いに行きましょう！" }
    ]
  },

  partyChats: {
    start: [
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "まずは 北西の『風車の草原』へ 向かいましょう！ こっちゃんが きっと待っています。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "フィールドを歩く魔物に ぶつかる前に、道の上を歩くと すいすい進めますよ。ピンチになったら 港町の宿屋で 休みましょうね！" }
      ],
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "私の指揮（スピード）なら ゲージがすぐ溜まります！ クイズに正解して『きずな』を どんどん貯めましょうね。" }
      ]
    ],
    after_meadow: [
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "港町せづラボの『🔨 造船所の親方』に 話しかけた？ 帆船『メロディ号』をもらえば、自分で海を 自由に走れるよ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "船に乗ったら 東の『エメラルド大樹大陸』へ！ 『クリスタルの森』で まーちゃんを 見つけ出しましょう！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ぼく、ゲージはちょっと遅いけど 攻撃力なら だれにも負けないよ！ ゆっこ先生が 回復と応援をしてくれたら 最強コンビだね！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "ふふっ、頼もしいです！ 二人で 息を合わせて 進みましょう！" }
      ]
    ],
    after_forest: [
      [
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "次は 船で南西の『星潮の南西大陸』ですね！ 『星明かりの海辺』で ことかっぱさんが 待っているはずです。" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "南西大陸へは 港の定期船でも、マイ帆船でも 行けるよ！ 途中で見つけたキラキラも 集めちゃおう！" }
      ],
      [
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "守護樹の石碑に書いてあった『歌龍ハルモニア』…… なんだか 悪者とは思えないんです。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "私も そう感じます。各地の音色を集めながら、きっと真実が 見えてきますよ。" }
      ]
    ],
    after_sea: [
      [
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "残るは マッキー先生だけだっぱ！ 船で北西の『雲海と翼の北西大陸』へ渡って、『古代飛空艇ドック』へ 急ぐっぱ！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "ことかっぱさんの『きゅうりガード』があると、強い敵の攻撃も 安心ですね！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ことかっぱ、海辺でずっと ひとりで船を守ってたんだね。かっこよかったよ！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "てれるっぱ〜！ お礼に おいしいきゅうり、あとで みんなに分けるっぱ！" }
      ]
    ],
    after_dock: [
      [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ついに 5人全員集結＆飛空艇入手だ！ 上の『🚀 飛空艇』ボタンを押せば、高い山脈を ひとっ飛びできるぞ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "次の目的地は 山脈の奥にある『天空の聖域』です！ 大空の旅を 楽しみながら向かいましょう！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "うわーっ、飛空艇から見ると 世界ってこんなに 広いんだね！ 地図の霧も どんどん晴れてくよ！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "山の上から 見たことない名所が 見つかるかもしれないっぱ！ 冒険図鑑も 埋めたいっぱね！" }
      ]
    ],
    after_sky: [
      [
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "エクリプスドラゴンは、ずっと 誰にも思い出されなくて 寂しかったんですね……。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "だからこそ、私たちの本当の歌を 届けましょう！ 北東の『氷結と珊瑚の洞』で 第5の音色を目覚めさせる番です！" }
      ],
      [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "北東大陸は 敵も手ごわくなるぞ。もしレベルが足りなければ、金色に光るレア魔物を探すか、『白銀の温泉村』で しっかり休もう！" }
      ]
    ],
    after_ice_coral: [
      [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "さあ、飛空艇で 西の秘境島にある『せづラボ旧村』へ 向かおう！ 地下書庫で わすれんぼう大王が 待っているはずだ。" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "わすれんぼう大王、どんな顔するかなー！ 早く 会いに行こうよ！" }
      ],
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "5人それぞれのメロディが ひとつになりました。どんな試練が待っていても、今の私たちなら きっと大丈夫です！" }
      ]
    ],
    after_memory_vault: [
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "すべての音色と 記憶の楽譜が そろいました！ 北東の果て『クリスタル大聖堂』で、ハルモニアに 私たちの歌を届けましょう！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "きずなゲージを ためて、5人の『グランドシンフォニー』を ぶちかますぞー！！" }
      ],
      [
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "ドキドキするけど、みんなと一緒なら ぜんぜん怖くないっぱ！ 最後の大勝負だっぱ！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "回復は 私にまかせてくださいね。ハルモニアさんを きっと笑顔に戻しましょう！" }
      ]
    ],
    post_game: [
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "世界に平和が戻り、『世界ちえの音楽祭』も 大成功でしたね！ でも 冒険はまだ 終わっていませんよ！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "離島の隠しダンジョン『忘れられた音叉島』『伝説の知恵道場』や、世界の名所12ヶ所・魔物図鑑のコンプリートに ぜひ挑戦してみてくれ！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ハルモニアも 毎日ごきげんで 空を歌いながら 飛んでるよ！ 最高のハッピーエンドだね！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "まだまだ いろんな街のサブクエストも 残ってるかもしれないっぱ！ 飛空艇で 世界じゅうを めぐるっぱ！" }
      ]
    ]
  },

  shrineEvents: [
    [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "焚き火、あったかいね〜！ 2ヶ月前に せづラボ村から旅立った日のこと、まだ昨日のことみたいだよ！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "その時の4人の冒険があったから、今こうして5人で もっと広い世界を 旅できているんですね。" }
    ],
    [
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "かっぱ川の きゅうり祭り、またみんなで 行きたいっぱ！ ゆっこ先生にも 特製きゅうりを 食べてほしいっぱ！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "音楽祭が無事に終わったら、みんなで せづラボ旧村にも 遊びに行こうね。" }
    ],
    [
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ほこらで ひと休みできたな。もし苦手な問題があっても『ふくしゅう図鑑』で 何度でも やり直せるから安心だよ。" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "まちがえた数だけ 強くなれる――それが『ちえのメロディ』の 秘密ですね！" }
    ],
    [
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "わすれんぼう大王さま、前作のあと すごく真面目に 漢字の練習を してるんですって！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "えへへ、西の秘境島の『せづラボ旧村』で 会いに行ってみようよ！" }
    ],
    [
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "星空の下で こうしてみんなで話していると、新しいメロディが どんどん浮かんできますね。" },
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "よし、明日も 一歩ずつ 前へ進もう。みんな、ゆっくり休むんだぞ！" }
    ],
    [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ねえ、金色に光るレア魔物って もう会った？ すごいスピードで逃げるけど、倒すと経験値が3倍なんだって！" },
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "ダッシュで 追いかけっこするっぱ！ 見つけたら ラッキーだっぱね！" }
    ]
  ]
};

window.SEZULABO_QUESTS = [
  // 1. 港町せづラボ
  {
    id: "sq_port_1", townId: "town", townName: "港町せづラボ",
    title: "音楽祭のチラシなおし", giver: "まーちゃん", type: "quiz", subject: "jp", count: 2,
    summary: "国語クイズ2問にこたえて、かすれた音楽祭のチラシを修復しよう！",
    offer: "音楽祭のチラシの文字が かすれちゃったの。国語クイズ2問にこたえて 一緒に直してくれる？",
    complete: "わあ、ピカピカに直ったよ！ ありがとう！ お礼に 経験値+60 と きずな+30% を受け取ってね！",
    reward: { exp: 60, bond: 30 }, rewardLabel: "経験値+60・きずな+30%"
  },
  {
    id: "sq_port_2", townId: "town", townName: "港町せづラボ",
    title: "迷子のスライムを笑顔に", giver: "ことかっぱ", type: "defeat",
    enemy: { name: "おとずれスライム", sheet: "assets/monsters/monsters_field_hd.png", idx: 0, hp: 130, atk: 14, shield: 2, weak: ["math", "jp"] },
    summary: "ぷんぷんしている『おとずれスライム』をバトルで笑顔に戻そう！",
    offer: "草原の東で『おとずれスライム』が迷子でぷんぷんしてるっぱ！ いまから なかよしバトルで 笑顔に戻してあげるっぱ？",
    complete: "やったっぱ！ スライムがニコニコになって 帰っていったっぱ！",
    reward: { exp: 70, bond: 35 }, rewardLabel: "経験値+70・きずな+35%"
  },

  // 2. 木漏れ日の宿場町
  {
    id: "sq_forest_1", townId: "town_forest", townName: "木漏れ日の宿場町",
    title: "逆さま看板の漢字パズル", giver: "古本屋の看板娘", type: "quiz", subject: "jp", count: 3,
    summary: "国語クイズ3問に正解して、宿場町の逆さま看板を直そう！",
    offer: "森の異変で 看板の文字が逆さまになっちゃったの！ 国語クイズ3問で 直してくれる？",
    complete: "すごい！ 看板が元通りになったわ！ お礼に 経験値+80 と きずな+30% よ！",
    reward: { exp: 80, bond: 30 }, rewardLabel: "経験値+80・きずな+30%"
  },
  {
    id: "sq_forest_2", townId: "town_forest", townName: "木漏れ日の宿場町",
    title: "奪われた虹色のしおり・再び", giver: "森のしおり少年", type: "chest", targetChestId: "chest_400_east_woods",
    summary: "大樹海（座標 336, 184 付近）の宝箱を見つけて報告しよう！",
    offer: "大樹海（座標 336, 184 あたり）の宝箱に、まーちゃんの『虹色のしおり』があるらしいんだ！ 探してきてくれる？",
    progress: "大樹海の宝箱は フィールドの座標 (336, 184) 付近にあるよ！ 見つけたら また話しかけてね！",
    complete: "わあ、見つけてくれたんだね！ ありがとう！ お礼に 経験値+90 と きずな+35% だよ！",
    reward: { exp: 90, bond: 35 }, rewardLabel: "経験値+90・きずな+35%"
  },

  // 3. 星降る港町
  {
    id: "sq_sea_1", townId: "town_sea", townName: "星降る港町",
    title: "市場のおつり大計算", giver: "きゅうり市場のお姉さん", type: "quiz", subject: "math", count: 3,
    summary: "算数クイズ3問を手伝って、きゅうり市場のレジを復旧しよう！",
    offer: "無音の霧で おつりの計算が ぐちゃぐちゃなの！ 算数クイズ3問だけ 手伝ってくれる？",
    complete: "ピタッと合ったわ！ ありがとう！ お礼に 経験値+85 と きずな+30% をどうぞ！",
    reward: { exp: 85, bond: 30 }, rewardLabel: "経験値+85・きずな+30%"
  },
  {
    id: "sq_sea_2", townId: "town_sea", townName: "星降る港町",
    title: "灯台のレンズをとりもどせ", giver: "灯台守のおじいさん", type: "defeat",
    enemy: { name: "ピカピカクラブ", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 2, hp: 165, atk: 19, shield: 3, weak: ["math"] },
    summary: "灯台のレンズを持ち去った『ピカピカクラブ』を笑顔に戻そう！",
    offer: "南西の岬の『ピカピカクラブ』が 灯台のレンズで遊んでおるんじゃ！ わしと一緒に 取り戻しに行ってくれるかの？",
    complete: "おおっ、レンズが戻って 灯台がキラキラ光ったぞい！ ありがとう！",
    reward: { exp: 95, bond: 35 }, rewardLabel: "経験値+95・きずな+35%"
  },

  // 4. 雲海峠の関所村
  {
    id: "sq_mtn_1", townId: "town_mountain", townName: "雲海峠の関所村",
    title: "飛空艇の設計図をさがせ", giver: "飛空艇整備士", type: "chest", targetChestId: "chest_400_sky_west",
    summary: "雲海西端（座標 56, 64 付近）の宝箱を見つけて報告しよう！",
    offer: "雲海西端（座標 56, 64 付近）の宝箱に 飛空艇の古い設計図が眠ってるんだ！ 見つけたら教えてくれ！",
    progress: "雲海西端の宝箱は フィールドの座標 (56, 64) 付近だぞ！ 飛空艇や山道で探してくれ！",
    complete: "おおっ、これぞ伝説の設計図だ！ ありがとう！ お礼に 経験値+110 と きずな+40% だ！",
    reward: { exp: 110, bond: 40 }, rewardLabel: "経験値+110・きずな+40%"
  },
  {
    id: "sq_mtn_2", townId: "town_mountain", townName: "雲海峠の関所村",
    title: "関所のなぞなぞ通行手形", giver: "関所の門番", type: "quiz", subject: "mix", count: 3,
    summary: "算数＆国語ミックス3問に挑戦して、腕試しをクリアしよう！",
    offer: "ガハハ！ 関所を通るなら 算国ミックス3問の腕試しだ！ 挑戦していくか？",
    complete: "みごとだ！ 君たちなら 北西の天空も きっと乗り越えられるぞ！",
    reward: { exp: 100, bond: 35 }, rewardLabel: "経験値+100・きずな+35%"
  },

  // 5. 浮遊都市アリア
  {
    id: "sq_sky_1", townId: "town_sky", townName: "浮遊都市アリア",
    title: "消えたドレミの音叉", giver: "天空の音楽家", type: "chest", targetChestId: "chest_400_mid_flower",
    summary: "中央大陸の花畑（座標 144, 150 付近）にある『はじまりの音叉』の宝箱を探そう！",
    offer: "中央大陸の花畑（座標 144, 150 付近）に 落とした音叉の宝箱があるのです。探していただけますか？",
    progress: "花畑の宝箱は フィールドの座標 (144, 150) 付近です。よろしくお願いしますね。",
    complete: "ああ、美しい音色です！ 本当にありがとうございます！",
    reward: { exp: 110, bond: 45 }, rewardLabel: "経験値+110・きずな+45%"
  },
  {
    id: "sq_sky_2", townId: "town_sky", townName: "浮遊都市アリア",
    title: "そらのフクロウ読書会", giver: "物知りフクロウ博士", type: "quiz", subject: "jp", count: 3,
    summary: "フクロウ博士が出題する国語クイズ3問に全問チャレンジしよう！",
    offer: "ホーホー！ 天空の読書会へようこそ！ 国語クイズ3問に 挑戦してみるかね？",
    complete: "ホーホー！ 素晴らしい語彙力じゃ！ 褒美に 経験値+115 と きずな+40% を授けよう！",
    reward: { exp: 115, bond: 40 }, rewardLabel: "経験値+115・きずな+40%"
  },

  // 6. 白銀の温泉村
  {
    id: "sq_snow_1", townId: "town_snow", townName: "白銀の温泉村",
    title: "温泉の温度をちょうどよく！", giver: "温泉の番頭さん", type: "quiz", subject: "math", count: 3,
    summary: "算数クイズ3問で温泉の湯加減をピタッと調整しよう！",
    offer: "源泉の温度計算が 狂ってしまってのう！ 算数クイズ3問で ちょうどいい湯加減にしてくれんか？",
    complete: "おお〜っ、極上の湯加減になったわい！ お礼に 全員HP/MP回復＆経験値+120 じゃ！",
    reward: { exp: 120, bond: 40, heal: true }, rewardLabel: "全回復・経験値+120・きずな+40%"
  },
  {
    id: "sq_snow_2", townId: "town_snow", townName: "白銀の温泉村",
    title: "雪原の迷いペンギン救助", giver: "雪原の探検家", type: "defeat",
    enemy: { name: "ふぶきペンギン", sheet: "assets/monsters/monsters_dungeon_hd.png", idx: 1, hp: 195, atk: 22, shield: 3, weak: ["jp", "math"] },
    summary: "雪原で凍えてぷんぷんしている『ふぶきペンギン』を笑顔に戻そう！",
    offer: "北東雪原で『ふぶきペンギン』が迷子になってるんだ！ いまから 助けに行ってくれる？",
    complete: "やったー！ ペンギンが 温泉でぬくぬく笑顔になったよ！ ありがとう！",
    reward: { exp: 125, bond: 45 }, rewardLabel: "経験値+125・きずな+45%"
  },

  // 7. サンゴの漁村
  {
    id: "sq_coral_1", townId: "town_coral", townName: "サンゴの漁村",
    title: "南海の小島・お宝確認便", giver: "離島の郵便屋さん", type: "chest", targetChestId: "chest_400_south_sea",
    summary: "南海の小島（座標 180, 268 付近）の宝箱を見つけて報告しよう！",
    offer: "南海の小島（座標 180, 268 付近）にある宝箱が無事か 飛空艇などで 見に行ってきてくれない？",
    progress: "南海の小島の宝箱は 座標 (180, 268) 付近だよ！ よろしくね！",
    complete: "無事だったんだね！ 助かったよー！ お礼に きずな+50% と 経験値+120 だ！",
    reward: { exp: 120, bond: 50 }, rewardLabel: "経験値+120・きずな+50%"
  },
  {
    id: "sq_coral_2", townId: "town_coral", townName: "サンゴの漁村",
    title: "サンゴ大島の隠し秘宝", giver: "サンゴ鑑定士", type: "chest", targetChestId: "chest_400_coral_isle",
    summary: "サンゴ大島（座標 246, 252 付近）の宝箱『きらめく貝がら』を見つけて報告しよう！",
    offer: "すぐ近くのサンゴ大島（座標 246, 252 付近）に 伝説の『きらめく貝がら』の宝箱があるんだ！ 見つけたら見せてくれ！",
    progress: "サンゴ大島の宝箱は 座標 (246, 252) 付近だぞ！ すぐそばだから探してみてくれ！",
    complete: "おおっ、見事な輝きだ！ 鑑定のお礼に 経験値+130 と きずな+45% を受け取ってくれ！",
    reward: { exp: 130, bond: 45 }, rewardLabel: "経験値+130・きずな+45%"
  },

  // 8. せづラボ旧村（前作のふるさと）
  {
    id: "sq_old_1", townId: "town_old_village", townName: "せづラボ旧村",
    title: "わすれんぼう大王の宿題", giver: "わすれんぼう大王", type: "quiz", subject: "mix", count: 4,
    summary: "改心したわすれんぼう大王と一緒に 算国ミックス4問の復習をしよう！",
    offer: "わっはっは！ わしも毎日 勉強しておるぞ！ 算国ミックス4問の宿題を 一緒に解いてくれんか？",
    complete: "おおおっ！ 完璧じゃ！ やっぱり 学ぶことは楽しいのう！ 経験値+160 と きずな+60% を贈ろう！",
    reward: { exp: 160, bond: 60 }, rewardLabel: "経験値+160・きずな+60%"
  },
  {
    id: "sq_old_2", townId: "town_old_village", townName: "せづラボ旧村",
    title: "前作の思い出・図鑑コンプ", giver: "旧村の図書館長", type: "review",
    summary: "ふくしゅう図鑑のミス問題を 0問にする（または今の実力チェックをクリアする）！",
    offer: "前作から大切にしている『ふくしゅう図鑑』の まちがえた問題を ぜんぶ克服して 報告してくださいね！",
    progress: "まだ『ふくしゅう図鑑』に まちがえた問題が残っています。港町の図書館から リベンジバトルで克服しましょう！",
    complete: "素晴らしい！ ふくしゅう図鑑が 完璧に輝いています！ お礼に 経験値+180・きずな+100% です！",
    reward: { exp: 180, bond: 100 }, rewardLabel: "経験値+180・きずな満タン"
  }
,
  // === サブクエ専用ダンジョン攻略クエスト（全10本） ===
  {
    id: "sq_dng_q_wind", townId: "town", townName: "港町せづラボ",
    title: "【洞窟】風車の秘密洞窟を調査せよ", giver: "造船所の親方", type: "dungeon", targetStageId: "sq_dng_wind",
    summary: "はじまりの風大陸の『🕳 風車の秘密洞窟』を攻略しよう！",
    offer: "風車の草原の近くに秘密の洞窟が見つかったぞ！ 攻略して『かぜのクリスタル剣』を手に入れてこい！",
    complete: "おおっ、見事『かぜのクリスタル剣』を持ち帰ったな！ さすがだ！",
    reward: { exp: 70, gold: 180, equip: "wpn_wind_crystal" }, rewardLabel: "⚔かぜのクリスタル剣・180G・EXP+70"
  },
  {
    id: "sq_dng_q_forge", townId: "town", townName: "港町せづラボ",
    title: "【遺跡】炎の鍛冶場跡の秘宝", giver: "ベテラン鍛冶師", type: "dungeon", targetStageId: "sq_dng_forge",
    summary: "はじまりの風大陸・南西の『🌋 炎の鍛冶場跡』を攻略しよう！",
    offer: "昔の名工が眠らせた炎の剣が、南西の鍛冶場跡にあるらしい。魔物を鎮めて手に入れてくれ！",
    complete: "これぞ伝説の『フレイムブレイド』！ すごい熱気だ！",
    reward: { exp: 115, gold: 360, equip: "wpn_flame_blade" }, rewardLabel: "⚔フレイムブレイド・360G・EXP+115"
  },
  {
    id: "sq_dng_q_mush", townId: "town_forest", townName: "木漏れ日の宿場町",
    title: "【迷宮】光るキノコ迷宮の異変", giver: "森の薬草師", type: "dungeon", targetStageId: "sq_dng_mush",
    summary: "エメラルド大樹大陸の『🍄 光るキノコ迷宮』を攻略しよう！",
    offer: "森の北にあるキノコ迷宮が騒がしいの。奥に眠る『きのこの魔導書』を取り戻してくれる？",
    complete: "ありがとう！ これで森のキノコたちも元の穏やかな光に戻ったよ！",
    reward: { exp: 80, gold: 220, equip: "wpn_mush_tome" }, rewardLabel: "📖きのこの魔導書・220G・EXP+80"
  },
  {
    id: "sq_dng_q_star", townId: "town_forest", townName: "木漏れ日の宿場町",
    title: "【遺跡】星詠みの古代遺跡に挑め", giver: "星読みの老学者", type: "dungeon", targetStageId: "sq_dng_star",
    summary: "エメラルド大樹大陸・南東の『🌟 星詠みの古代遺跡』を攻略しよう！",
    offer: "南東の森の奥に眠る『星詠みの古代遺跡』――最強の防具『銀河のハーモニーマント』が眠っているぞ！",
    complete: "おおおっ！ 銀河のマントを手にするとは、まさに伝説の冒険者じゃ！",
    reward: { exp: 180, gold: 600, equip: "arm_galaxy_mantle" }, rewardLabel: "👗銀河のハーモニーマント・600G・EXP+180"
  },
  {
    id: "sq_dng_q_ship", townId: "town_sea", townName: "星降る港町",
    title: "【宝庫】難破船の宝物庫を解放せよ", giver: "港の老船長", type: "dungeon", targetStageId: "sq_dng_ship",
    summary: "星潮の南西大陸の『⚓ 難破船の宝物庫』を攻略しよう！",
    offer: "南の入り江にある難破船の宝物庫に『星潮のサンゴ盾』が眠っておる。挑んでみるか？",
    complete: "見事じゃ！ そのサンゴ盾があれば、どんな大波もへっちゃらだぞ！",
    reward: { exp: 90, gold: 260, equip: "arm_coral_shield" }, rewardLabel: "🛡星潮のサンゴ盾・260G・EXP+90"
  },
  {
    id: "sq_dng_q_coral", townId: "town_coral", townName: "サンゴの漁村",
    title: "【神殿】サンゴの海底神殿の試練", giver: "真珠採りの娘", type: "dungeon", targetStageId: "sq_dng_coral",
    summary: "サンゴの楽園島の『🐚 サンゴの海底神殿』を攻略しよう！",
    offer: "島の東にあるサンゴの海底神殿で、魔物たちが暴れているの。神殿を鎮めてくれる？",
    complete: "わあ、ありがとう！ お礼に『パールシェルローブ』を受け取ってね！",
    reward: { exp: 100, gold: 300, equip: "arm_pearl_robe" }, rewardLabel: "👗パールシェルローブ・300G・EXP+100"
  },
  {
    id: "sq_dng_q_cloud", townId: "town_mountain", townName: "雲海峠の関所村",
    title: "【古塔】雲海の古代塔を制覇せよ", giver: "関所の隊長", type: "dungeon", targetStageId: "sq_dng_cloud",
    summary: "雲海と翼の北西大陸の『☁ 雲海の古代塔』を攻略しよう！",
    offer: "西の崖に立つ『雲海の古代塔』から不穏な音が響いている。頂上まで制覇してきてくれ！",
    complete: "素晴らしい腕前だ！ 塔の秘宝『雲海のタクト』は君たちにふさわしい！",
    reward: { exp: 110, gold: 340, equip: "wpn_cloud_baton" }, rewardLabel: "🪄雲海のタクト・340G・EXP+110"
  },
  {
    id: "sq_dng_q_ice", townId: "town_snow", townName: "白銀の温泉村",
    title: "【宮殿】氷結晶の地下宮殿の浄化", giver: "温泉の女将", type: "dungeon", targetStageId: "sq_dng_ice",
    summary: "白銀と聖堂の北東大陸の『❄ 氷結晶の地下宮殿』を攻略しよう！",
    offer: "西の雪原にある『氷結晶の地下宮殿』が冷気を吹き出しているの。浄化してきてちょうだい！",
    complete: "まあ、すっかり穏やかになったわ！ 『白銀のクリスタル鎧』を大事に使ってね！",
    reward: { exp: 130, gold: 420, equip: "arm_silver_crystal" }, rewardLabel: "🛡白銀のクリスタル鎧・420G・EXP+130"
  },
  {
    id: "sq_dng_q_archive", townId: "town_old_village", townName: "せづラボ旧村",
    title: "【書庫】忘れられた書庫跡の秘杖", giver: "旧村の村長", type: "dungeon", targetStageId: "sq_dng_archive",
    summary: "記憶の秘境島の『📚 忘れられた書庫跡』を攻略しよう！",
    offer: "村の南にある古い書庫跡で、本の魔物たちが騒いでいるのじゃ。鎮めて『賢者の星杖』を受け取ってくれ！",
    complete: "さすがは せづラボの勇者たちじゃ！ その星杖がきっと力になるぞ！",
    reward: { exp: 140, gold: 460, equip: "wpn_sage_star_staff" }, rewardLabel: "🪄賢者の星杖・460G・EXP+140"
  },
  {
    id: "sq_dng_q_dragon", townId: "town_snow", townName: "白銀の温泉村",
    title: "【試練】竜の牙の試練洞・最強の剣", giver: "雪原の剣豪", type: "dungeon", targetStageId: "sq_dng_dragon",
    summary: "北東大陸の『⛰ 竜の牙の試練洞』を攻略しよう！",
    offer: "大聖堂の南東にある『竜の牙の試練洞』には最強の剣『ドラゴンスレイヤー』が眠る。挑む覚悟はあるか？",
    complete: "見事だ……！ 伝説の『ドラゴンスレイヤー』を極めし者よ、世界を頼んだぞ！",
    reward: { exp: 160, gold: 550, equip: "wpn_dragon_slayer" }, rewardLabel: "⚔ドラゴンスレイヤー・550G・EXP+160"
  }
];
