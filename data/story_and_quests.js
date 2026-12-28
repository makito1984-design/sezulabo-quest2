/* せづラボクエスト２ ～響け！ちえのメロディ～ ストーリー＆全16サブクエストデータ（前作の2ヶ月後） */
window.SEZULABO_STORY = {
  objectives: {
    start: {
      chapter: "序章『無音のエクリプス』",
      goal: "港町せづラボで準備を整え、北西の『風車の草原』で孤軍奮闘しているこっちゃんを助け出そう！"
    },
    after_meadow_need_ship: {
      chapter: "第1章クリア『風の音色』復活＆船づくり開始！",
      goal: "🍃 風結晶を手に入れた！ 港町の『🔨 造船所の親方』の依頼を受け、『🕳 風車の秘密洞窟（172,168）』で『🪵 伝説の船材』を集めて航海士テスト＆港ボス戦を突破しよう！"
    },
    after_ship: {
      chapter: "第1章完了『帆船メロディ号出航！』",
      goal: "⛵ 船（または定期船）で東の『エメラルド大樹大陸』へ渡り、第2章『クリスタルの森』でまーちゃんを探そう！"
    },
    after_forest: {
      chapter: "第2章クリア『森の音色』復活",
      goal: "船で南西の『星潮の南西大陸』へ渡り、第3章『星明かりの海辺』でことかっぱと合流しよう！"
    },
    after_sea: {
      chapter: "第3章クリア『海の音色』復活",
      goal: "船で北西の『雲海と翼の北西大陸』へ渡り、第4章『古代飛空艇ドック』にいるマッキー先生のもとへ向かおう！"
    },
    after_dock_need_airship: {
      chapter: "第4章クリア『5人集結＆エンジンコア入手！』",
      goal: "⚙ 古代エンジンコアを手に入れた！ 雲海峠の『🛠 飛空艇技師長』の依頼を受け、『☁ 雲海の古代塔（67,86）』の『🪶 白銀の翼パーツ』を集めて起動テスト＆試運転バトルを突破しよう！"
    },
    after_airship: {
      chapter: "第4章完了『大空へ！飛空艇ファルコン号発進』",
      goal: "🚀 飛空艇で高い山脈を越え、北西の雲の上にある第5章『天空の聖域』で鐘の音を取り戻そう！"
    },
    after_sky: {
      chapter: "第5章クリア『歌龍ハルモニアの涙』",
      goal: "北東の『白銀と聖堂の北東大陸』にある第6章『氷結と珊瑚の洞』へ進み、第5の音色を目覚めさせよう！"
    },
    after_ice_coral: {
      chapter: "第6章クリア『それぞれのメロディ』",
      goal: "西の秘境島『せづラボ旧村』の奥、第7章『記憶の地下書庫』で、わすれんぼう大王から記憶の楽譜を託されよう！"
    },
    after_memory_vault: {
      chapter: "第7章クリア『大聖堂の封印解除！グランドシンフォニー完成』",
      goal: "🔓 結界が解かれた！ 北東の果て『クリスタル大聖堂』でエクリプスドラゴンに真の歌を届けよう！"
    },
    post_game: {
      chapter: "エピローグ『世界ちえの音楽祭』",
      goal: "平和が戻った世界を自由に冒険しよう！ 港町の音楽祭や、離島の隠しダンジョン『忘れられた音叉島』『伝説の知恵道場』にも挑戦できるよ！"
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
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "港町せづラボの『🔨 造船所の親方』に船づくりを頼みましょう！ この『風車の風結晶』と、北西の『🕳 風車の秘密洞窟』にある『🪵 伝説の船材』を揃えて試験を突破すれば、マイ帆船『メロディ号』が完成しますよ！" },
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
      summary: "古代飛空艇ドックでマッキー先生と感動の再会を果たし、ついに5人全員が集結！ 警備ゴーレムの暗号を解き、飛空艇起動の要『古代エンジンコア』を手に入れた。",
      intro: [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "第4章『雲海を越える翼』――おおっ！ ゆっこ先生、こっちゃん、まーちゃん、ことかっぱ！ みんな無事で ほんとうによかった！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "マッキー先生！！ やっと 5人全員 そろったね！！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "よく聞いてくれ。この格納庫に眠る『古代エンジンコア』があれば、雲海峠の関所村で整備中の 伝説の飛空艇『メロディ・ファルコン号』が 目覚めるんだ！" },
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "その飛空艇があれば、高い山脈に囲まれた『天空の聖域』や『クリスタル大聖堂』へも 行けるんですね！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "その通り！ ただしコアを取り出すには、ドックを守る 警備ゴーレムの『知恵の暗号テスト』を 突破する必要がある。さあ、5人全員の力で 挑もう！" }
      ],
      clear: [
        { speaker: "ナレーション", portrait: "", text: "格納庫の奥で 黄金色に脈打つ『⚙ 古代エンジンコア』が 静かに光を放ち始めた――！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "やったぞ！！ 『古代エンジンコア』を手に入れた！ ここからは私も みんなと一緒に戦うぞ！" },
        { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "すっごーいっぱ！ ピカピカ光って まるで 音楽の心臓みたいだっぱ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "ついに 5人全員が そろいましたね！ どんなに高い山も 暗い雲も、5人なら 必ず越えられます！" },
        { speaker: "ナレーション", portrait: "", text: "🎉 マッキー先生（賢者・弱点無視ブレイカー）が 仲間に なった！ ＆ ⚙ 重要アイテム『古代エンジンコア』を入手した！" },
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "さあ、すぐ南の『雲海峠の関所村』にいる『🛠 飛空艇技師長』に相談しよう！ このコアと西の『☁ 雲海の古代塔』の『🪶 白銀の翼パーツ』を揃えて試験を突破すれば、伝説の飛空艇『メロディ・ファルコン号』がいよいよ大空へ飛び立つぞ！" }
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
    town: [
      { speaker: "ナレーション", portrait: "", text: "静けさに包まれた『港町せづラボ』――明日の『世界ちえの音楽祭』のために飾られた旗が、風に揺れている。" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "みんなが 散り散りになってしまいましたが、街の人たちは 無事のようですね。安心しました！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "南門の『🔨 造船所の親方』に話を聞いたり、宿屋やお店で準備を整えたら、北西の『風車の草原』へ こっちゃんを助けに行きましょう！" }
    ],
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
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "とっても温かい村ですね。広場のわすれんぼう大王さまや村の人たちにも、ごあいさつしましょう！" }
    ]
  },

  // 新しい大陸・離島へ初めて上陸した時の到着イベント（解禁フラグ達成後）
  continentArrivalEvents: {
    "エメラルド大樹大陸": [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ついに海を渡って 新大陸『エメラルド大樹大陸』へ 上陸したよ！！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "緑の香りが いっぱいですね！ まずは『木漏れ日の宿場町』で情報を集めて、第2章『クリスタルの森』へ向かいましょう！" }
    ],
    "星潮の南西大陸": [
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "森の音色で海流が静まり、新大陸『星潮の南西大陸』へ 到着しましたね！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "『星降る港町』で準備を整えて、南西の海岸にいる ことかっぱを 助けに行こう！" }
    ],
    "サンゴの楽園島": [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "わあーっ、海霧が晴れて『サンゴの楽園島』に 上陸できたよ！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "透き通った海に囲まれた素敵な島ですね。『サンゴの漁村』や海底神殿も探検してみましょう！" }
    ],
    "雲海と翼の北西大陸": [
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "渦潮を抜けて『雲海と翼の北西大陸』へ 上陸したっぱー！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "まずは『雲海峠の関所村』で『🛠 飛空艇技師長』さんに話を聞いて、マッキー先生のいる『古代飛空艇ドック』へ向かいましょう！" }
    ],
    "白銀と聖堂の北東大陸": [
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "天空の鐘の音で吹雪の結界が晴れ、ついに『白銀と聖堂の北東大陸』へ降り立てたぞ！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "雪景色がとても綺麗ですね。『白銀の温泉村』で温まってから、第6章『氷結と珊瑚の洞』へ進みましょう！" }
    ],
    "記憶の秘境島": [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "霧が晴れた……！ 前作のふるさと『記憶の秘境島（せづラボ旧村）』に 戻ってきたよ！" },
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "さあ、旧村の奥にある第7章『記憶の地下書庫』で、わすれんぼう大王から記憶の楽譜を託されよう！" }
    ],
    "忘れられた音叉島": [
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "結界が解かれた最南東の離島『忘れられた音叉島』に 降り立ちました！" },
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "古代の調律師が残した究極の迷宮が待っているぞ。気を引き締めて挑もう！" }
    ],
    "古の森島（飛空艇専用）": [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ここが飛空艇でしか来られない『古の森島』……！ いよいよ『伝説の知恵道場』だね！" },
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "真の『ちえのマスター』を目指す最後の試練だ！ 全力全開で行くぞ！" }
    ]
  },

  // 大聖堂の封印結界が解かれた瞬間のイベント（第5・6・7章達成）
  sealBrokenEvent: [
    { speaker: "ナレーション", portrait: "", text: "5つの音色と『記憶の楽譜』が ひとつの黄金の光となって空へ昇り――北東の空を覆っていた『クリスタル大聖堂』の封印結界が まばゆく砕け散った！！" },
    { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "結界が 解かれました……！ これで いよいよ『クリスタル大聖堂』へ 入れますね！" },
    { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "うむ！ おぬしら5人のメロディなら、きっとハルモニアの凍った心も とかせるはずじゃ！ わしも ここから応援しておるぞ！" },
    { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "よーし、最終決戦だ！ 飛空艇で 北東の果て『クリスタル大聖堂』へ いくぞーっ！！" }
  ],

  // クリア後に港町せづラボへ帰還した時の「世界ちえの音楽祭」祝賀＆隠しダンジョン解放イベント
  festivalEvent: [
    { speaker: "ナレーション", portrait: "", text: "港町せづラボの広場に、8つの街の人々、改心した魔物たち、そして空から優しい歌声を響かせる『響きの龍ハルモニア』が集まり――『世界ちえの音楽祭』が 盛大に幕を開けた！！" },
    { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "みなさん、本当にありがとうございました！ 算数も国語も音楽も、みんなの『わかった！』が 重なって、こんなに素晴らしいハーモニーが生まれました！" },
    { speaker: "わすれんぼう大王", portrait: "assets/octopath_2d/octopath_daiou.png", text: "わっはっは！ 最高の音楽祭じゃな！ ……おっと、そういえば 伝説の調律師たちから おぬしらへ 挑戦状が届いておったぞ！" },
    { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "おおっ！？ 最南東の離島『忘れられた音叉島』と、古の森島『伝説の知恵道場』の扉が 開かれたそうだ！" },
    { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "やったー！ まだまだ ぼくらの冒険は 終わらないね！ 隠しダンジョンも サブクエストも 全部クリアしちゃおう！" }
  ],

  partyChats: {
    start: [
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "まずは 北西の『風車の草原』へ 向かいましょう！ こっちゃんが きっと待っています。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "道の上を歩くと すいすい進めますよ。ピンチになったら 港町の宿屋で 休みましょうね！" }
      ],
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "私の指揮（スピード）なら ゲージがすぐ溜まります！ クイズに正解して『きずな』を どんどん貯めましょうね。" }
      ]
    ],
    after_meadow_need_ship: [
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "『風車の風結晶』を 手に入れたね！ まずは 港町せづラボ南門の『🔨 造船所の親方』に 会って、船づくりの相談をしようよ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "親方さんの依頼どおり『🕳 風車の秘密洞窟』の『🪵 伝説の船材』も集めて、航海士テストと港の試練を乗り越えれば、マイ帆船『メロディ号』で出航できますよ！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ぼく、ゲージはちょっと遅いけど 攻撃力なら だれにも負けないよ！ ゆっこ先生が 回復と応援をしてくれたら 最強コンビだね！" }
      ]
    ],
    after_ship: [
      [
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "マイ帆船『メロディ号』が 手に入りましたね！ さあ東の『エメラルド大樹大陸』へ渡って、『クリスタルの森』で まーちゃんを 見つけ出しましょう！" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "港町の定期船でも、自分の船でも どっちでも渡れるよ！ 寄り道してキラキラも 集めちゃおう！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "海の向こうに どんな街があるんだろう？ ワクワクするね！" }
      ]
    ],
    after_forest: [
      [
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "次は 船で南西の『星潮の南西大陸』ですね！ 『星明かりの海辺』で ことかっぱさんが 待っているはずです。" },
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "南西大陸へは 港の定期船でも、マイ帆船でも 行けるよ！ 途中で見つけたキラキラも 集めちゃおう！" }
      ],
      [
        { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "守護樹の石碑に書いてあった『歌龍ハルモニア』…… なんだか 悪者とは思えないんです。" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "私も そう感じます。各地の音色や ほこらの石碑をたどれば、きっと真実が 見えてきますよ。" }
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
    after_dock_need_airship: [
      [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ついに 5人全員集結＆『古代エンジンコア』を手に入れたぞ！ すぐ南の『雲海峠の関所村』にいる『🛠 飛空艇技師長』に相談しよう！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "技師長さんの依頼どおり『☁ 雲海の古代塔（67,86）』の『🪶 白銀の翼パーツ』も集めて、起動テストと試運転バトルを突破すれば大空へ飛び立てますね！" }
      ],
      [
        { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "5人そろった今なら どんな強敵も へっちゃらだよ！ 早く 飛空艇に 乗ってみたいなー！" }
      ]
    ],
    after_airship: [
      [
        { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "飛空艇『メロディ・ファルコン号』発進だ！ 『🚀 飛空艇』ボタンを押せば、高い山脈を ひとっ飛びできるぞ！" },
        { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "次の目的地は 雲の上にある 第5章『天空の聖域』です！ 浮遊都市アリアにも ぜひ立ち寄ってみましょう！" }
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

  // 4つのほこら固有の古代石碑イベント（初回訪問でハルモニアの伏線を回収）
  shrineLoreEvents: {
    shrine_east_bridge: [
      { speaker: "古代石碑①『最初の合奏』", portrait: "", text: "『むかし むかし、五つの大陸が まだ若かったころ。空に棲む歌龍ハルモニアは、子どもたちが学ぶ声に合わせて 黄金の歌を奏でていた。』" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "学びの声と 歌龍のメロディが 響き合っていた時代があったのですね……！ とても大切な手がかりです。" }
    ],
    shrine_sw_coast: [
      { speaker: "古代石碑②『五つの音色の約束』", portrait: "", text: "『風・森・海・天空・白銀――五つの音色が重なるとき、人と龍を結ぶ大聖堂の扉が開かれる。』" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "私たちが集めている 各地の音色は、もともと大聖堂の扉を開く鍵でもあったのですね！" }
    ],
    shrine_nw_pass: [
      { speaker: "古代石碑③『雲海を駆けた翼』", portrait: "", text: "『古代の技師たちは ハルモニアと空で肩を並べるため、音叉の力で飛ぶ船『メロディ・ファルコン号』を造り上げた。』" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "飛空艇は 戦うためではなく、歌龍と一緒に 空を歌いながら飛ぶための船だったのですね……！" }
    ],
    shrine_north_snow: [
      { speaker: "古代石碑④『失われた最後の一頁』", portrait: "", text: "『長い時が流れ、人々が歌を忘れかけたとき、ハルモニアは涙して大聖堂に籠もった。だが最後の楽譜の一頁は、西の小さな村に そっと託されたという。』" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "西の小さな村――『せづラボ旧村』のことですね！ わすれんぼう大王さまが 守っていた楽譜と つながりました！" }
    ]
  },

  shrineEvents: [
    { req: ["yukko"], lines: [
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "ほこらの焚き火、とっても温かいですね。さあ ひと休みしたら、また一歩ずつ 進みましょう！" }
    ]},
    { req: ["yukko", "kocchan"], lines: [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "焚き火、あったかいね〜！ 2ヶ月前に せづラボ村から旅立った日のこと、まだ昨日のことみたいだよ！" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "その時の4人の冒険があったから、今こうして もっと広い世界を 旅できているんですね。" }
    ]},
    { req: ["yukko", "machan", "kotokappa"], lines: [
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "かっぱ川の きゅうり祭り、またみんなで 行きたいっぱ！ ゆっこ先生にも 特製きゅうりを 食べてほしいっぱ！" },
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "音楽祭が無事に終わったら、みんなで せづラボ旧村にも 遊びに行こうね。" }
    ]},
    { req: ["yukko", "mackey"], lines: [
      { speaker: "マッキー先生", portrait: "assets/octopath_2d/octopath_mackey.png", text: "ほこらで ひと休みできたな。もし苦手な問題があっても『ふくしゅう図鑑』で 何度でも やり直せるから安心だよ。" },
      { speaker: "ゆっこ先生", portrait: "assets/octopath_2d/octopath_yukko.png", text: "まちがえた数だけ 強くなれる――それが『ちえのメロディ』の 秘密ですね！" }
    ]},
    { req: ["kocchan", "machan"], lines: [
      { speaker: "まーちゃん", portrait: "assets/octopath_2d/octopath_machan.png", text: "わすれんぼう大王さま、前作のあと すごく真面目に 漢字の練習を してるんですって！" },
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "えへへ、落ち着いたら 西の秘境島の『せづラボ旧村』で 会いに行ってみようよ！" }
    ]},
    { req: ["kocchan", "kotokappa"], lines: [
      { speaker: "こっちゃん", portrait: "assets/octopath_2d/octopath_kocchan.png", text: "ねえ、金色に光るレア魔物って もう会った？ すごいスピードで逃げるけど、倒すと経験値が3倍なんだって！" },
      { speaker: "ことかっぱ", portrait: "assets/octopath_2d/octopath_kotokappa.png", text: "ダッシュで 追いかけっこするっぱ！ 見つけたら ラッキーだっぱね！" }
    ]}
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
    summary: "はじまりの風大陸（172, 168）の『🕳 風車の秘密洞窟』を攻略し、船材＆秘剣を手に入れよう！",
    offer: "風車の草原の南に秘密の洞窟が見つかったぞ！ 最深部に眠る船づくりの要『🪵 伝説の船材』と『かぜのクリスタル剣』を手に入れてこい！",
    complete: "おおっ、見事『🪵 伝説の船材』と『かぜのクリスタル剣』を持ち帰ったな！ さすがだ！",
    reward: { exp: 70, gold: 180, equip: "wpn_wind_crystal" }, rewardLabel: "🪵伝説の船材・⚔かぜのクリスタル剣・180G・EXP+70"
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
    summary: "雲海と翼の北西大陸（67, 86）の『☁ 雲海の古代塔』を攻略し、飛空艇の翼パーツ＆秘宝を手に入れよう！",
    offer: "西の崖に立つ『雲海の古代塔』の頂上には、飛空艇復活の要『🪶 白銀の翼パーツ』と『雲海のタクト』が眠っている！ 制覇してきてくれ！",
    complete: "素晴らしい腕前だ！ 『🪶 白銀の翼パーツ』と塔の秘宝『雲海のタクト』は君たちにふさわしい！",
    reward: { exp: 110, gold: 340, equip: "wpn_cloud_baton" }, rewardLabel: "🪶白銀の翼パーツ・🪄雲海のタクト・340G・EXP+110"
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
