// ゲーム状態
let gameState = {
    satisfaction: 50,
    sales: 100,
    popularity: 10,
    currentPersona: null,
    currentQuestionIndex: 0,
    correctAnswers: 0,
    soundEnabled: true
};

// 音声再生関数（iOS対応）
function playSound(text, rate = 1.0, pitch = 1.0) {
    if (!gameState.soundEnabled) return;
    
    // 既存の音声を停止
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;
    
    speechSynthesis.speak(utterance);
}

// 音声ON/OFF切り替え
function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    const btn = document.getElementById('sound-toggle-btn');
    btn.textContent = gameState.soundEnabled ? '🔊 ON' : '🔇 OFF';
    
    if (gameState.soundEnabled) {
        playSound('音声をオンにしました');
    } else {
        speechSynthesis.cancel();
    }
}

// ペルソナデータ（10人）
const personas = [
    {
        id: 'miho',
        name: 'ミホ',
        avatar: '👧',
        description: '20歳の女子大生。試験勉強でよく来店する。',
        questions: [
            {
                question: 'ねぇ、徹夜で勉強してるとさ、コーヒーってどのくらい効き目が続くの?',
                choices: ['約5時間', '約30分', '約1日中'],
                correctIndex: 0,
                correctResponse: 'えっ、そんなに長いんだ!知らなかった〜。じゃあ試験勉強にぴったりだね。',
                incorrectResponse: 'え、違うの?ちゃんと調べておけばよかった…'
            },
            {
                question: 'コーヒーって元々どこで見つかったの?歴史が気になる!',
                choices: ['エチオピア', 'ブラジル', 'インド'],
                correctIndex: 0,
                correctResponse: 'そうなんだ!カルディさんの山羊の話、聞いたことある。ロマンチックだね〜。',
                incorrectResponse: 'あれ、違うんだ。エチオピアらしいよ。調べておけば良かった。'
            },
            {
                question: 'デカフェってカフェインゼロなの?それともちょっとは残ってる?',
                choices: ['97%以上除去', '100%完全除去', '50%除去'],
                correctIndex: 0,
                correctResponse: 'なるほど!ほとんど入ってないけど、ちょっとは残ってるんだね。勉強になった!',
                incorrectResponse: 'そうなんだ...97%以上除去されてるらしい。知らなかった〜。'
            },
            {
                question: '浅煎りと深煎りって、どっちが酸味強いの?',
                choices: ['浅煎り', '深煎り', '同じ'],
                correctIndex: 0,
                correctResponse: 'へぇ〜!浅煎りは酸味、深煎りは苦味なんだ。今度試してみよう!',
                incorrectResponse: 'そうなんだ...浅煎りの方が酸味強いらしい。メモしとこ。'
            },
            {
                question: 'コーヒー飲むと眠気が覚めるのって、どうしてなの?',
                choices: ['アデノシン受容体をブロック', '糖分が多い', '香りの効果'],
                correctIndex: 0,
                correctResponse: 'すごい!科学的な理由があるんだね。勉強の合間に飲むのって理にかなってるんだ!',
                incorrectResponse: 'ふーん...アデノシン受容体っていうのをブロックするからなんだって。難しいな。'
            },
            {
                question: '世界で一番コーヒーを作ってる国ってどこ?',
                choices: ['ブラジル', 'コロンビア', 'エチオピア'],
                correctIndex: 0,
                correctResponse: 'やっぱりブラジルなんだ!広い土地で気候も良いんだろうね。',
                incorrectResponse: 'あ、ブラジルが正解だったんだ。世界の大部分を作ってるらしいよ。'
            },
            {
                question: '世界で一番コーヒーを飲んでる国ってどこだと思う?',
                choices: ['フィンランド', 'アメリカ', '日本'],
                correctIndex: 0,
                correctResponse: 'フィンランド!?意外〜!寒い国だから温かい飲み物が必需品なんだね。',
                incorrectResponse: 'え、フィンランドなんだ!意外すぎる...寒いから飲むのかな?'
            },
            {
                question: 'コーヒーにはポリフェノールが入ってるって聞いたけど、体にいいの?',
                choices: ['はい、抗酸化作用がある', 'いいえ、悪い', '関係ない'],
                correctIndex: 0,
                correctResponse: 'やった!健康にもいいんだ。罪悪感なく飲めるね!',
                incorrectResponse: 'そうなんだ...ポリフェノールで抗酸化作用があるらしい。体にいいんだね。'
            },
            {
                question: '妊婦さんはどのくらいまでカフェインを摂っていいの?',
                choices: ['200mg以下', '制限なし', '全く飲めない'],
                correctIndex: 0,
                correctResponse: 'なるほど、200mg以下なんだ。将来のために覚えておこう!',
                incorrectResponse: 'そうなんだ...200mg以下が推奨されてるんだって。勉強になった。'
            },
            {
                question: 'アイスコーヒーってどこの国で生まれたか知ってる?',
                choices: ['日本', 'アメリカ', 'イタリア'],
                correctIndex: 0,
                correctResponse: '日本発祥なんだ!すごい!誇らしいね〜。',
                incorrectResponse: 'え、日本なんだ!知らなかった...海外だと思ってた。'
            }
        ]
    },
    {
        id: 'tanaka',
        name: 'タナカ',
        avatar: '👨‍💼',
        description: '40代のサラリーマン。出勤前に立ち寄る常連客。',
        questions: [
            {
                question: '眠気覚ましには昔からコーヒーが定番らしいな。元々どこで見つかったか知ってる?',
                choices: ['エチオピア', 'ブラジル', 'インド'],
                correctIndex: 0,
                correctResponse: 'そうそう、カルディの山羊伝説だ。やっぱり眠気に効くのは昔から変わらないな。',
                incorrectResponse: 'いや、違うよ。エチオピアなんだ。覚えておくと豆の歴史がわかる。'
            },
            {
                question: 'ブラックで飲むと苦いけど、カフェインってどのくらい効果が続くんだ?',
                choices: ['約5時間', '約30分', '約1日中'],
                correctIndex: 0,
                correctResponse: '5時間か。午前中に飲めば昼過ぎまで持つわけだ。ありがとう。',
                incorrectResponse: 'え、そんなに短くないぞ。約5時間は続くんだ。'
            },
            {
                question: 'カフェインレスコーヒーって、本当にゼロなのか?',
                choices: ['97%以上除去', '100%完全除去', '50%除去'],
                correctIndex: 0,
                correctResponse: 'なるほど、完全にゼロじゃないんだな。でもほとんど入ってないなら安心だ。',
                incorrectResponse: 'いや、完全にゼロじゃないんだ。97%以上除去されてるだけだよ。'
            },
            {
                question: 'ブラジルってコーヒー生産で有名だけど、世界一なのか?',
                choices: ['はい、世界一', 'いいえ、2位', 'いいえ、3位'],
                correctIndex: 0,
                correctResponse: 'やっぱりな。ブラジル産のコーヒーは美味いもんな。',
                incorrectResponse: 'いやいや、ブラジルが世界一だよ。有名な話だ。'
            },
            {
                question: 'エスプレッソって、普通のコーヒーよりカフェイン多いのか?',
                choices: ['少ない', '多い', '同じ'],
                correctIndex: 0,
                correctResponse: 'へぇ、濃いから多いと思ってた。量が少ないから結果的に少ないんだな。',
                incorrectResponse: 'そうなんだ。濃いけど量が少ないから、カフェインは少ないらしいぞ。'
            },
            {
                question: '一日に何杯までコーヒーを飲んでいいんだ?健康のために知りたい。',
                choices: ['3〜4杯', '10杯以上', '制限なし'],
                correctIndex: 0,
                correctResponse: 'そうか、3〜4杯か。ちょうど今くらいの量で良さそうだな。',
                incorrectResponse: 'いや、3〜4杯が目安らしい。飲み過ぎは良くないぞ。'
            },
            {
                question: 'コーヒーって体にいいのか?それとも悪いのか?',
                choices: ['適量なら体に良い', '常に悪い', 'どちらでもない'],
                correctIndex: 0,
                correctResponse: '適量ならいいのか。安心した。毎日飲んでるからな。',
                incorrectResponse: 'そうか...適量なら抗酸化作用とかで体にいいらしいぞ。'
            },
            {
                question: 'フィルターコーヒーとフレンチプレス、どっちが健康的なんだ?',
                choices: ['フィルターコーヒー', 'フレンチプレス', '同じ'],
                correctIndex: 0,
                correctResponse: 'なるほど、フィルターで油分をカットするからか。勉強になった。',
                incorrectResponse: 'フィルターコーヒーの方が健康的らしい。油分が取り除かれるからな。'
            },
            {
                question: 'コーヒーの賞味期限ってどのくらいなんだ?豆のままだと。',
                choices: ['約1ヶ月', '約1年', '無期限'],
                correctIndex: 0,
                correctResponse: '1ヶ月か...もっと持つと思ってた。早めに使い切らないとな。',
                incorrectResponse: '1ヶ月くらいらしいぞ。豆でも酸化するから早めに飲むべきだ。'
            },
            {
                question: 'モーニングコーヒーって起きてすぐ飲む方がいいのか?',
                choices: ['起床後1時間後が良い', '起きてすぐが良い', 'いつでも同じ'],
                correctIndex: 0,
                correctResponse: 'へぇ、起きてすぐじゃないんだ。コルチゾールの関係か。覚えておくよ。',
                incorrectResponse: '起床後1時間くらいが良いらしい。コルチゾールと関係があるそうだ。'
            }
        ]
    },
    {
        id: 'sachiko',
        name: 'サチコ',
        avatar: '👵',
        description: '65歳の主婦。午後のティータイムに訪れる。',
        questions: [
            {
                question: 'あら、コーヒーって昔はどこで見つかったのかしら?',
                choices: ['エチオピア', 'ブラジル', 'インド'],
                correctIndex: 0,
                correctResponse: 'まあ、エチオピアなのね。山羊が元気になった話は素敵ね。',
                incorrectResponse: 'あら、エチオピアだったのね。知らなかったわ。'
            },
            {
                question: 'カフェインが少ないコーヒーって、完全にゼロなのかしら?',
                choices: ['97%以上除去', '100%完全除去', '50%除去'],
                correctIndex: 0,
                correctResponse: 'なるほど、ほとんど入ってないのね。安心したわ。',
                incorrectResponse: 'そうなの...ほとんど除去されてるだけなのね。'
            },
            {
                question: 'コーヒーってお砂糖入れると太るかしら?',
                choices: ['砂糖次第で太る', 'コーヒー自体は太らない', '必ず太る'],
                correctIndex: 1,
                correctResponse: 'まあ、コーヒー自体は大丈夫なのね。お砂糖を控えなきゃ。',
                incorrectResponse: 'そうなの。コーヒー自体は太らないのね。勉強になったわ。'
            },
            {
                question: 'コーヒーって血圧に影響あるのかしら?',
                choices: ['一時的に上がる', '下がる', '影響なし'],
                correctIndex: 0,
                correctResponse: 'そうなの。一時的なのね。気をつけなきゃ。',
                incorrectResponse: 'あら、一時的に上がるのね。覚えておくわ。'
            },
            {
                question: '骨粗しょう症が心配なんだけど、コーヒーって大丈夫かしら?',
                choices: ['適量なら問題なし', '絶対ダメ', '逆に良い'],
                correctIndex: 0,
                correctResponse: '適量なら大丈夫なのね。安心したわ。',
                incorrectResponse: 'そうなの...適量なら問題ないのね。良かったわ。'
            },
            {
                question: 'コーヒーって利尿作用があるって聞いたけど本当?',
                choices: ['はい、あります', 'いいえ、ありません', '場合による'],
                correctIndex: 0,
                correctResponse: 'やっぱりそうなのね。お出かけ前は控えめにしなきゃ。',
                incorrectResponse: 'あら、そうなのね。気をつけるわ。'
            },
            {
                question: 'コーヒーって認知症予防になるって本当かしら?',
                choices: ['研究で効果が示唆されている', '完全に予防できる', '関係ない'],
                correctIndex: 0,
                correctResponse: 'まあ、効果があるかもしれないのね。嬉しいわ。',
                incorrectResponse: 'そうなの。研究で効果が示されてるのね。'
            },
            {
                question: 'インスタントコーヒーとドリップコーヒー、栄養は違うの?',
                choices: ['ほぼ同じ', '全く違う', 'インスタントの方が良い'],
                correctIndex: 0,
                correctResponse: 'ほぼ同じなのね。インスタントでも良さそうね。',
                incorrectResponse: 'あら、ほぼ同じなのね。安心したわ。'
            },
            {
                question: 'コーヒーって睡眠に影響するのかしら?',
                choices: ['就寝4時間前は避けるべき', '影響なし', '就寝直前でも大丈夫'],
                correctIndex: 0,
                correctResponse: 'なるほど、夕方以降は控えた方がいいのね。',
                incorrectResponse: '就寝4時間前は避けた方がいいのね。覚えておくわ。'
            },
            {
                question: 'コーヒーって体を冷やすのかしら?',
                choices: ['温かくても体を冷やす作用がある', '温める', '関係ない'],
                correctIndex: 0,
                correctResponse: 'あら、そうなのね。冷え性だから気をつけなきゃ。',
                incorrectResponse: 'そうなの...体を冷やす作用があるのね。'
            }
        ]
    },
    {
        id: 'ken',
        name: 'ケン',
        avatar: '👦',
        description: '10歳の小学生。お母さんとよく来る。',
        questions: [
            {
                question: 'ねぇねぇ、コーヒーって子どもが飲んでもいいの?',
                choices: ['少量ならOK、でも推奨されない', '絶対ダメ', 'いくらでもOK'],
                correctIndex: 0,
                correctResponse: 'そっか、ちょっとならいいんだね。でも大人になってから飲むね!',
                incorrectResponse: 'えー、そうなんだ。大人になったら飲むね!'
            },
            {
                question: 'コーヒーの実って何色なの?',
                choices: ['赤色', '茶色', '黒色'],
                correctIndex: 0,
                correctResponse: 'へぇ〜!赤いんだ!チェリーみたいだね!',
                incorrectResponse: 'えっ、赤なんだ!知らなかった!'
            },
            {
                question: 'コーヒーの木って何メートルくらい育つの?',
                choices: ['約3〜4メートル', '約10メートル', '約1メートル'],
                correctIndex: 0,
                correctResponse: 'すごい!そんなに大きくなるんだ!',
                incorrectResponse: 'へぇ〜、3〜4メートルも大きくなるんだね。'
            },
            {
                question: 'コーヒー豆って本当は豆じゃないんだって?',
                choices: ['種です', '果物です', '野菜です'],
                correctIndex: 0,
                correctResponse: 'えー!種なんだ!びっくり!',
                incorrectResponse: 'そうなんだ!種なんだね。勉強になった!'
            },
            {
                question: 'カフェラテの「ラテ」ってどういう意味?',
                choices: ['ミルク', 'コーヒー', '泡'],
                correctIndex: 0,
                correctResponse: 'へぇ〜!ミルクって意味なんだ!イタリア語かな?',
                incorrectResponse: 'ミルクって意味なんだ!覚えておくね!'
            },
            {
                question: 'エスプレッソマシンって、どのくらいの圧力で作るの?',
                choices: ['約9気圧', '約1気圧', '約20気圧'],
                correctIndex: 0,
                correctResponse: 'すごい圧力だね!だから美味しいんだ!',
                incorrectResponse: '9気圧!めっちゃ強いね!'
            },
            {
                question: 'コーヒーカップに取っ手があるのはなぜ?',
                choices: ['熱いから', 'おしゃれだから', '持ちやすいから'],
                correctIndex: 0,
                correctResponse: 'そっか!熱くて持てないもんね!',
                incorrectResponse: 'あ、そうか。熱いから取っ手があるんだね。'
            },
            {
                question: 'コーヒーフィルターって何でできてるの?',
                choices: ['紙', 'プラスチック', '布'],
                correctIndex: 0,
                correctResponse: '紙なんだ!リサイクルできるかな?',
                incorrectResponse: '紙でできてるんだね。知らなかった!'
            },
            {
                question: 'アイスコーヒーってどこの国で生まれたの?',
                choices: ['日本', 'アメリカ', 'イタリア'],
                correctIndex: 0,
                correctResponse: 'やった!日本なんだ!すごいね!',
                incorrectResponse: 'え!日本で生まれたんだ!すごい!'
            },
            {
                question: 'コーヒーって何種類くらいあるの?',
                choices: ['約100種類以上', '約10種類', '約5種類'],
                correctIndex: 0,
                correctResponse: 'えー!そんなにあるの!?すごい!',
                incorrectResponse: '100種類以上!めっちゃ多いね!'
            }
        ]
    },
    {
        id: 'lisa',
        name: 'リサ',
        avatar: '👩',
        description: '28歳のOL。ランチ後に寄る常連。',
        questions: [
            {
                question: 'ねぇ、カフェラテとカプチーノの違いって何?',
                choices: ['ミルクの泡の量', '豆の種類', 'カフェインの量'],
                correctIndex: 0,
                correctResponse: 'なるほど!泡の量なんだ。カプチーノの方がふわふわなんだね。',
                incorrectResponse: 'へぇ、泡の量が違うんだ。知らなかった〜。'
            },
            {
                question: 'コーヒーってダイエット効果あるの?',
                choices: ['脂肪燃焼を促進する', '太る', '関係ない'],
                correctIndex: 0,
                correctResponse: 'やった!脂肪燃焼効果あるんだ。運動前に飲もう!',
                incorrectResponse: 'そうなんだ。脂肪燃焼を促進するんだね。ダイエットに活用しよう!'
            },
            {
                question: 'コーヒーって肌に良いの?悪いの?',
                choices: ['抗酸化作用で良い', '必ず悪い', 'どちらでもない'],
                correctIndex: 0,
                correctResponse: 'へぇ!抗酸化作用で肌にいいんだ。美容にも良さそう!',
                incorrectResponse: '抗酸化作用で肌にいいんだ。嬉しい!'
            },
            {
                question: 'カフェインって運動前に摂るといいって本当?',
                choices: ['はい、パフォーマンス向上', 'いいえ、逆効果', '関係ない'],
                correctIndex: 0,
                correctResponse: '本当なんだ!ジムの前に飲もう!',
                incorrectResponse: 'パフォーマンス向上するんだ。運動前に飲むね。'
            },
            {
                question: 'コーヒーって便秘に効くの?',
                choices: ['腸を刺激して効果あり', '逆に便秘になる', '関係ない'],
                correctIndex: 0,
                correctResponse: 'そうなんだ!朝のコーヒーは理にかなってるんだね。',
                incorrectResponse: '腸を刺激するんだ。朝に飲むといいね。'
            },
            {
                question: 'コールドブリューとアイスコーヒーの違いは?',
                choices: ['抽出方法が違う', '同じもの', '豆が違う'],
                correctIndex: 0,
                correctResponse: 'なるほど!コールドブリューは水出しなんだね。',
                incorrectResponse: '抽出方法が違うんだ。コールドブリューは水出しなんだね。'
            },
            {
                question: 'カフェインの効果が出るまでどのくらい?',
                choices: ['約15〜30分', '約3時間', 'すぐに効く'],
                correctIndex: 0,
                correctResponse: '15〜30分か。ちょうどいいタイミングで飲まなきゃ。',
                incorrectResponse: '15〜30分で効果が出るんだね。覚えておこう。'
            },
            {
                question: 'ブラックコーヒーって何カロリー?',
                choices: ['ほぼ0カロリー', '約50カロリー', '約100カロリー'],
                correctIndex: 0,
                correctResponse: 'やった!ほぼ0カロリーなんだ。ダイエット中も安心!',
                incorrectResponse: 'ほぼ0カロリーなんだ。ブラック最高!'
            },
            {
                question: 'コーヒーって生理痛に影響あるの?',
                choices: ['悪化させることがある', '和らげる', '関係ない'],
                correctIndex: 0,
                correctResponse: 'そうなんだ...その時期は控えめにしよう。',
                incorrectResponse: '悪化させることがあるんだ。気をつけよう。'
            },
            {
                question: 'コーヒーでむくみって取れるの?',
                choices: ['利尿作用でむくみ軽減', '逆にむくむ', '関係ない'],
                correctIndex: 0,
                correctResponse: 'やった!むくみ対策にもなるんだ。',
                incorrectResponse: '利尿作用でむくみが軽減するんだね。'
            }
        ]
    },
    {
        id: 'professor',
        name: 'タカハシ教授',
        avatar: '👨‍🏫',
        description: '55歳の大学教授。論文執筆中によく来る。',
        questions: [
            {
                question: 'コーヒーの学名は何かね?',
                choices: ['Coffea', 'Cafe', 'Caffeina'],
                correctIndex: 0,
                correctResponse: '正解だ。Coffeaだね。よく勉強しているね。',
                incorrectResponse: 'いや、Coffeaが正しい学名だよ。'
            },
            {
                question: 'アラビカ種とロブスタ種、世界で多く栽培されているのは?',
                choices: ['アラビカ種', 'ロブスタ種', '同じくらい'],
                correctIndex: 0,
                correctResponse: 'その通り。アラビカ種が約70%を占めているね。',
                incorrectResponse: 'アラビカ種の方が多いんだよ。約70%だね。'
            },
            {
                question: 'コーヒーベルトとは何を指すかね?',
                choices: ['赤道付近の栽培地域', 'コーヒーの品種', '焙煎方法'],
                correctIndex: 0,
                correctResponse: '正解だ。北緯25度から南緯25度の地域だね。',
                incorrectResponse: '赤道付近の栽培に適した地域を指すんだよ。'
            },
            {
                question: 'カフェインの化学式は?',
                choices: ['C8H10N4O2', 'C6H12O6', 'H2O'],
                correctIndex: 0,
                correctResponse: '素晴らしい。トリメチルキサンチンとも呼ばれるね。',
                incorrectResponse: 'C8H10N4O2が正しい化学式だよ。'
            },
            {
                question: 'コーヒーの焙煎で起こるメイラード反応とは?',
                choices: ['アミノ酸と糖の反応', '酸化反応', '発酵反応'],
                correctIndex: 0,
                correctResponse: 'その通り。これが香りと色を生み出すんだね。',
                incorrectResponse: 'アミノ酸と糖の反応がメイラード反応だよ。'
            },
            {
                question: 'コーヒーの抗酸化物質で最も多いのは?',
                choices: ['クロロゲン酸', 'ビタミンC', 'ビタミンE'],
                correctIndex: 0,
                correctResponse: '正解だ。クロロゲン酸はポリフェノールの一種だね。',
                incorrectResponse: 'クロロゲン酸が最も多いんだよ。'
            },
            {
                question: 'エスプレッソの標準的な抽出時間は?',
                choices: ['25〜30秒', '1〜2分', '5分以上'],
                correctIndex: 0,
                correctResponse: 'その通り。この時間が味を左右するね。',
                incorrectResponse: '25〜30秒が標準的な抽出時間だよ。'
            },
            {
                question: 'コーヒーの酸味の主成分は?',
                choices: ['クエン酸やリンゴ酸', '酢酸', '乳酸'],
                correctIndex: 0,
                correctResponse: '正解だ。浅煎りほど酸味が強く残るね。',
                incorrectResponse: 'クエン酸やリンゴ酸が主成分だよ。'
            },
            {
                question: 'カフェインの半減期は?',
                choices: ['約5時間', '約30分', '約24時間'],
                correctIndex: 0,
                correctResponse: 'その通り。だから夕方以降は控えた方がいいんだね。',
                incorrectResponse: '約5時間が半減期だよ。'
            },
            {
                question: 'コーヒー1杯に含まれるカフェイン量は?',
                choices: ['約80〜100mg', '約300mg', '約10mg'],
                correctIndex: 0,
                correctResponse: '正解だ。ドリップコーヒーの平均値だね。',
                incorrectResponse: '約80〜100mgが平均的な量だよ。'
            }
        ]
    },
    {
        id: 'maria',
        name: 'マリア',
        avatar: '👩‍🍳',
        description: '35歳のパティシエ。スイーツ作りの合間に訪れる。',
        questions: [
            {
                question: 'ティラミスに使うコーヒーは何がいいかな?',
                choices: ['エスプレッソ', 'アメリカン', 'カフェラテ'],
                correctIndex: 0,
                correctResponse: 'やっぱりエスプレッソよね!濃厚な味が必要だもの。',
                incorrectResponse: 'エスプレッソが定番よ。濃さが大事なの。'
            },
            {
                question: 'コーヒーゼリーにはどんな豆がいいかしら?',
                choices: ['深煎り', '浅煎り', '中煎り'],
                correctIndex: 0,
                correctResponse: 'そうよね!深煎りの苦味がゼリーに合うわ。',
                incorrectResponse: '深煎りがいいわよ。苦味と香りが強いから。'
            },
            {
                question: 'カフェモカの「モカ」って何のこと?',
                choices: ['チョコレート', '産地の名前', '豆の種類'],
                correctIndex: 0,
                correctResponse: 'チョコレートのことなのね!コーヒー×チョコは最高の組み合わせ!',
                incorrectResponse: 'チョコレートのことよ。カフェモカにはチョコシロップが入ってるの。'
            },
            {
                question: 'コーヒーとチョコレートって相性いいのはなぜ?',
                choices: ['カカオと共通成分がある', 'たまたま', '色が似てるから'],
                correctIndex: 0,
                correctResponse: 'なるほど!科学的に相性がいいのね。素敵!',
                incorrectResponse: 'カカオと共通の成分があるから相性がいいのよ。'
            },
            {
                question: 'アフォガートって何?',
                choices: ['アイスにエスプレッソをかけたもの', 'コーヒーケーキ', 'コーヒー味のキャンディ'],
                correctIndex: 0,
                correctResponse: 'そうそう!冷たいアイスと熱いエスプレッソの対比が最高よね!',
                incorrectResponse: 'アイスにエスプレッソをかけたデザートよ。イタリアの定番ね。'
            },
            {
                question: 'コーヒー風味のお菓子を作る時、インスタントコーヒーは使える?',
                choices: ['はい、便利で使いやすい', 'いいえ、絶対ダメ', '液体のみ使える'],
                correctIndex: 0,
                correctResponse: 'やっぱりね!パウダー状で混ぜやすいから便利よね。',
                incorrectResponse: 'インスタントコーヒーは製菓にとても便利よ。'
            },
            {
                question: 'エスプレッソパウダーって何?',
                choices: ['乾燥させたエスプレッソ', '粉砂糖', 'ココアパウダー'],
                correctIndex: 0,
                correctResponse: 'そうなの!お菓子作りに使うと本格的な味になるわね。',
                incorrectResponse: '乾燥させたエスプレッソよ。製菓用に使うの。'
            },
            {
                question: 'コーヒーとナッツって相性いいの?',
                choices: ['はい、とても良い', 'いいえ、合わない', '場合による'],
                correctIndex: 0,
                correctResponse: 'やっぱり!香ばしさが引き立て合うのよね。',
                incorrectResponse: 'とても相性がいいわよ。香ばしさが共通してるの。'
            },
            {
                question: 'コーヒーマカロンを作る時、何を入れる?',
                choices: ['インスタントコーヒーパウダー', 'ドリップコーヒー液', '砂糖のみ'],
                correctIndex: 0,
                correctResponse: 'そうそう!パウダーを生地に混ぜ込むのが正解ね。',
                incorrectResponse: 'インスタントコーヒーのパウダーを混ぜるのよ。'
            },
            {
                question: 'カフェオレとカフェラテの違いって?',
                choices: ['使うコーヒーの種類', '温度', 'カップの形'],
                correctIndex: 0,
                correctResponse: 'そうなの!カフェオレはドリップ、カフェラテはエスプレッソね。',
                incorrectResponse: 'カフェオレはドリップコーヒー、カフェラテはエスプレッソを使うの。'
            }
        ]
    },
    {
        id: 'daiki',
        name: 'ダイキ',
        avatar: '👨‍💻',
        description: '26歳のエンジニア。深夜までコーディングすることが多い。',
        questions: [
            {
                question: 'エナジードリンクとコーヒー、カフェイン量が多いのは?',
                choices: ['エナジードリンク', 'コーヒー', '同じ'],
                correctIndex: 0,
                correctResponse: 'やっぱりエナドリの方が多いのか。でもコーヒーの方が健康的かも。',
                incorrectResponse: 'エナドリの方が多いんだよ。でもコーヒーも結構あるぞ。'
            },
            {
                question: 'カフェイン耐性ってつくの?',
                choices: ['はい、つきます', 'いいえ、つかない', '個人差がある'],
                correctIndex: 0,
                correctResponse: 'やっぱりな。毎日飲んでるから効きにくくなってる気がする。',
                incorrectResponse: 'カフェイン耐性はつくんだよ。定期的に減らすといいぞ。'
            },
            {
                question: 'コーヒーを飲むと集中力が上がるのはなぜ?',
                choices: ['アデノシン受容体をブロック', '糖分の効果', '香りのリラックス効果'],
                correctIndex: 0,
                correctResponse: 'なるほど。脳の覚醒を促すメカニズムがあるんだな。',
                incorrectResponse: 'アデノシン受容体をブロックして覚醒させるんだ。'
            },
            {
                question: 'プログラミング中、コーヒーを飲む最適なタイミングは?',
                choices: ['作業30分前', '作業中', '作業後'],
                correctIndex: 0,
                correctResponse: 'そうか、効果が出るまで時間がかかるもんな。覚えとこう。',
                incorrectResponse: '効果が出るまで15〜30分かかるから、作業前がいいんだ。'
            },
            {
                question: 'ブルーライトとカフェイン、どちらが覚醒効果高い?',
                choices: ['カフェイン', 'ブルーライト', '同じ'],
                correctIndex: 0,
                correctResponse: 'カフェインの方が強いのか。画面見てるだけじゃダメなんだな。',
                incorrectResponse: 'カフェインの方が覚醒効果が高いよ。'
            },
            {
                question: 'コーヒーって目の疲れに効くの?',
                choices: ['間接的に効果あり', '直接効果がある', '効果なし'],
                correctIndex: 0,
                correctResponse: 'なるほど、血行促進で間接的に効くのか。',
                incorrectResponse: '血行を促進して間接的に効果があるんだ。'
            },
            {
                question: 'ブラックとミルク入り、どっちが眠気覚ましに効く?',
                choices: ['ブラック', 'ミルク入り', '同じ'],
                correctIndex: 0,
                correctResponse: 'ブラックの方が早く吸収されるのか。覚えとこう。',
                incorrectResponse: 'ブラックの方がカフェインの吸収が早いんだ。'
            },
            {
                question: 'コーヒーを飲んで頭痛がするのはなぜ?',
                choices: ['血管収縮作用', 'カフェイン過剰', 'アレルギー'],
                correctIndex: 0,
                correctResponse: 'なるほど、血管が収縮するからか。飲み過ぎ注意だな。',
                incorrectResponse: '血管収縮作用が原因だよ。適量を守ろう。'
            },
            {
                question: 'コード書く時、最適なコーヒーの量は?',
                choices: ['1日3〜4杯まで', '10杯以上', '制限なし'],
                correctIndex: 0,
                correctResponse: 'そうか、3〜4杯が限度なんだな。飲み過ぎてたかも。',
                incorrectResponse: '1日3〜4杯が健康的な範囲だよ。'
            },
            {
                question: 'コーヒーを飲むと手が震えるのはなぜ?',
                choices: ['カフェイン過剰', '低血糖', '寒さ'],
                correctIndex: 0,
                correctResponse: 'やっぱりカフェイン摂り過ぎか。ちょっと減らそう。',
                incorrectResponse: 'カフェインの過剰摂取が原因だよ。量を減らそう。'
            }
        ]
    },
    {
        id: 'yuki',
        name: 'ユキ',
        avatar: '👩‍🎨',
        description: '23歳のイラストレーター。創作活動の合間に訪れる。',
        questions: [
            {
                question: 'ラテアートって誰が始めたの?',
                choices: ['イタリアのバリスタ', '日本のバリスタ', 'アメリカのバリスタ'],
                correctIndex: 0,
                correctResponse: 'イタリア発祥なんだ!さすがエスプレッソの国だね。',
                incorrectResponse: 'イタリアのバリスタが始めたんだよ。芸術的だよね。'
            },
            {
                question: 'カフェの雰囲気って創作活動に影響あるの?',
                choices: ['はい、適度な雑音が集中力を高める', 'いいえ、邪魔になる', '個人差がある'],
                correctIndex: 0,
                correctResponse: 'やっぱり!適度な雑音が心地いいんだよね。',
                incorrectResponse: '適度な雑音が集中力を高めるらしいよ。'
            },
            {
                question: 'コーヒーの香りって創造性に影響する?',
                choices: ['はい、リラックス効果がある', 'いいえ、関係ない', '逆効果'],
                correctIndex: 0,
                correctResponse: 'そうなんだ!香りでリラックスできるんだね。',
                incorrectResponse: 'コーヒーの香りにはリラックス効果があるんだ。'
            },
            {
                question: 'カフェでスケッチする時、どんなコーヒーがおすすめ?',
                choices: ['冷めにくいラテ', 'アイスコーヒー', 'エスプレッソ'],
                correctIndex: 0,
                correctResponse: 'なるほど!ミルクで保温されるから長時間作業にいいんだ。',
                incorrectResponse: 'ラテはミルクで保温されるから長時間作業向きだよ。'
            },
            {
                question: 'カプチーノの泡で絵を描くのって難しい?',
                choices: ['技術が必要', '誰でも簡単', '不可能'],
                correctIndex: 0,
                correctResponse: 'やっぱり!バリスタさんってすごい技術なんだね。',
                incorrectResponse: 'ラテアートは技術と練習が必要なんだ。'
            },
            {
                question: 'コーヒーって色彩感覚に影響する?',
                choices: ['カフェインが知覚を鋭敏にする', '影響なし', '鈍くなる'],
                correctIndex: 0,
                correctResponse: 'へぇ!知覚が鋭敏になるんだ。絵を描く前に飲むといいかも。',
                incorrectResponse: 'カフェインが知覚を鋭敏にするんだ。'
            },
            {
                question: 'コーヒーステインって何?',
                choices: ['コーヒーのシミ', 'コーヒーの品種', 'コーヒーカップ'],
                correctIndex: 0,
                correctResponse: 'あ、シミのことなんだ。絵の具みたいに使えるかも!',
                incorrectResponse: 'コーヒーのシミのことだよ。'
            },
            {
                question: 'コーヒーで絵を描くアートって本当にあるの?',
                choices: ['はい、コーヒーアート', 'いいえ、ない', '最近できた'],
                correctIndex: 0,
                correctResponse: 'へぇ!コーヒーで絵を描くんだ。試してみたい!',
                incorrectResponse: 'コーヒーで絵を描くアートは実際にあるんだよ。'
            },
            {
                question: 'カフェでイラスト描いてる人って多いよね。なんで?',
                choices: ['雰囲気が創作意欲を刺激', 'Wi-Fiがあるから', 'ただの流行'],
                correctIndex: 0,
                correctResponse: 'そうそう!カフェの雰囲気って創作意欲湧くよね。',
                incorrectResponse: 'カフェの雰囲気が創作意欲を刺激するんだ。'
            },
            {
                question: 'コーヒーブレイクって創作に必要?',
                choices: ['はい、リフレッシュできる', 'いいえ、無駄', '人による'],
                correctIndex: 0,
                correctResponse: 'やっぱり!休憩って大事だよね。',
                incorrectResponse: '休憩は脳をリフレッシュさせるから大事だよ。'
            }
        ]
    },
    {
        id: 'takeshi',
        name: 'タケシ',
        avatar: '🧔',
        description: '50歳の自営業。朝の散歩後に立ち寄る。',
        questions: [
            {
                question: 'コーヒーって血圧に悪いって聞くけど本当か?',
                choices: ['一時的に上がるが適量なら問題なし', '必ず悪い', '血圧を下げる'],
                correctIndex: 0,
                correctResponse: 'なるほど、適量なら大丈夫なんだな。安心した。',
                incorrectResponse: '一時的に上がるだけで、適量なら問題ないんだよ。'
            },
            {
                question: '朝の散歩後にコーヒーを飲むのっていいのか?',
                choices: ['はい、運動後のコーヒーは良い', 'いいえ、良くない', 'どちらでもない'],
                correctIndex: 0,
                correctResponse: 'そうか!運動後は効果的なんだな。続けるよ。',
                incorrectResponse: '運動後のコーヒーは脂肪燃焼を促進するんだ。'
            },
            {
                question: 'コーヒーって糖尿病予防になるって本当か?',
                choices: ['研究で予防効果が示唆', '絶対に予防できる', '関係ない'],
                correctIndex: 0,
                correctResponse: 'へぇ、研究結果があるのか。毎日飲む理由が増えたな。',
                incorrectResponse: '研究で予防効果が示唆されてるんだよ。'
            },
            {
                question: 'コーヒーと緑茶、健康にいいのはどっち?',
                choices: ['どちらも良い', 'コーヒー', '緑茶'],
                correctIndex: 0,
                correctResponse: 'そうか、どちらもいいんだな。両方飲もう。',
                incorrectResponse: 'どちらも抗酸化作用があって健康にいいんだ。'
            },
            {
                question: 'コーヒーって肝臓にいいって聞いたけど本当?',
                choices: ['はい、肝機能を保護', 'いいえ、悪い', '関係ない'],
                correctIndex: 0,
                correctResponse: 'そうなのか!肝臓にもいいんだな。',
                incorrectResponse: '肝機能を保護する効果が研究で示されてるんだ。'
            },
            {
                question: 'コーヒーって脳の健康にもいいのか?',
                choices: ['認知機能の維持に効果的', '悪影響', '関係ない'],
                correctIndex: 0,
                correctResponse: 'なるほど、脳にもいいのか。年を取ると大事だな。',
                incorrectResponse: '認知機能の維持に効果的だと研究されてるんだ。'
            },
            {
                question: 'コーヒーと紅茶、カフェイン量が多いのは?',
                choices: ['コーヒー', '紅茶', '同じ'],
                correctIndex: 0,
                correctResponse: 'やっぱりコーヒーの方が多いんだな。',
                incorrectResponse: 'コーヒーの方がカフェイン量が多いんだよ。'
            },
            {
                question: 'コーヒーって痛風に悪いって聞くけど本当か?',
                choices: ['いいえ、逆に予防効果あり', 'はい、悪い', 'どちらでもない'],
                correctIndex: 0,
                correctResponse: 'へぇ!逆に予防効果があるのか。知らなかった。',
                incorrectResponse: '実は痛風の予防効果があるんだよ。'
            },
            {
                question: 'コーヒーって骨に悪いって聞くけど?',
                choices: ['適量なら問題なし', '必ず悪い', '骨を強くする'],
                correctIndex: 0,
                correctResponse: '適量なら大丈夫なんだな。安心した。',
                incorrectResponse: '適量で、カルシウムを摂れば問題ないんだ。'
            },
            {
                question: 'コーヒーって寿命に影響するのか?',
                choices: ['適度な摂取で長寿効果', '短くなる', '関係ない'],
                correctIndex: 0,
                correctResponse: 'へぇ!長寿効果があるのか。毎日飲む価値があるな。',
                incorrectResponse: '適度な摂取で長寿効果があるという研究結果があるんだよ。'
            }
        ]
    }
];

// 画面切り替え
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ステータス更新
function updateStatus() {
    document.getElementById('satisfaction').textContent = gameState.satisfaction;
    document.getElementById('sales').textContent = gameState.sales;
    document.getElementById('popularity').textContent = gameState.popularity;
}

// ゲーム開始
function startGame() {
    playSound('ゲームスタート！お客さんを選んでください');
    showScreen('persona-screen');
    renderPersonaGrid();
}

// ペルソナグリッド表示
function renderPersonaGrid() {
    const grid = document.getElementById('persona-grid');
    grid.innerHTML = '';
    
    personas.forEach(persona => {
        const card = document.createElement('div');
        card.className = 'persona-card';
        card.innerHTML = `
            <div class="persona-avatar">${persona.avatar}</div>
            <h3>${persona.name}</h3>
            <p>${persona.description}</p>
        `;
        card.addEventListener('click', () => selectPersona(persona));
        grid.appendChild(card);
    });
}

// ペルソナ選択
function selectPersona(persona) {
    gameState.currentPersona = persona;
    gameState.currentQuestionIndex = 0;
    gameState.correctAnswers = 0;
    playSound(`${persona.name}を選びました。質問に答えてください`);
    showConversationScreen();
}

// 会話画面表示
function showConversationScreen() {
    showScreen('conversation-screen');
    
    const persona = gameState.currentPersona;
    document.getElementById('customer-avatar').textContent = persona.avatar;
    document.getElementById('customer-name').textContent = persona.name;
    document.getElementById('customer-description').textContent = persona.description;
    
    displayQuestion();
}

// 質問表示
function displayQuestion() {
    const persona = gameState.currentPersona;
    const questionIndex = gameState.currentQuestionIndex;
    const questionData = persona.questions[questionIndex];
    
    document.getElementById('question-counter').textContent = `質問 ${questionIndex + 1}/10`;
    document.getElementById('customer-message').textContent = questionData.question;
    
    // 音声で質問を読み上げ
    playSound(questionData.question, 1.0, 1.1);
    
    const choicesContainer = document.getElementById('choices-container');
    choicesContainer.innerHTML = '';
    
    questionData.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.textContent = choice;
        button.addEventListener('click', () => selectAnswer(index));
        choicesContainer.appendChild(button);
    });
}

// 答え選択
function selectAnswer(selectedIndex) {
    const persona = gameState.currentPersona;
    const questionData = persona.questions[gameState.currentQuestionIndex];
    const isCorrect = selectedIndex === questionData.correctIndex;
    
    // ボタンの色変更
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === questionData.correctIndex) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    // フィードバック表示
    const feedbackMessage = isCorrect ? questionData.correctResponse : questionData.incorrectResponse;
    const feedbackIcon = isCorrect ? '✓' : '✗';
    
    if (isCorrect) {
        gameState.correctAnswers++;
        gameState.satisfaction += 5;
        gameState.sales += 20;
        gameState.popularity += 2;
        playSound('正解です！' + feedbackMessage, 1.1, 1.2);
    } else {
        gameState.satisfaction -= 3;
        gameState.sales -= 10;
        gameState.popularity -= 1;
        playSound('不正解です。' + feedbackMessage, 0.9, 0.9);
    }
    
    updateStatus();
    showFeedback(feedbackIcon, feedbackMessage, isCorrect);
    
    // 次の質問へ
    setTimeout(() => {
        gameState.currentQuestionIndex++;
        if (gameState.currentQuestionIndex < persona.questions.length) {
            displayQuestion();
        } else {
            showResult();
        }
    }, 3000);
}

// フィードバック表示
function showFeedback(icon, message, isCorrect) {
    const overlay = document.getElementById('feedback-overlay');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackMessage = document.getElementById('feedback-message');
    
    feedbackIcon.textContent = icon;
    feedbackMessage.textContent = message;
    
    const feedbackBox = document.getElementById('feedback-box');
    feedbackBox.style.background = isCorrect ? '#c8e6c9' : '#ffcdd2';
    
    overlay.classList.add('show');
    
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 2500);
}

// 結果表示
function showResult() {
    showScreen('result-screen');
    
    const correctCount = gameState.correctAnswers;
    const totalQuestions = gameState.currentPersona.questions.length;
    
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('final-satisfaction').textContent = gameState.satisfaction;
    document.getElementById('final-sales').textContent = gameState.sales;
    document.getElementById('final-popularity').textContent = gameState.popularity;
    
    let resultText = '';
    if (correctCount >= 8) {
        resultText = 'すごい!完璧だね!お店は大人気になりました!';
        playSound('すごい！完璧です！お店は大人気になりました！', 1.2, 1.3);
    } else if (correctCount >= 5) {
        resultText = 'よくできました!お客さんは満足してくれたよ!';
        playSound('よくできました！お客さんは満足してくれましたよ！', 1.1, 1.2);
    } else {
        resultText = 'もう少し頑張ろう!コーヒーの勉強をしてまた挑戦してね!';
        playSound('もう少し頑張りましょう！コーヒーの勉強をしてまた挑戦してくださいね！', 1.0, 1.0);
    }
    
    document.getElementById('result-text').textContent = resultText;
}

// ゲームリセット
function resetGame() {
    gameState.satisfaction = 50;
    gameState.sales = 100;
    gameState.popularity = 10;
    gameState.currentPersona = null;
    gameState.currentQuestionIndex = 0;
    gameState.correctAnswers = 0;
    updateStatus();
}

// iOS対応: ユーザー操作で音声APIを初期化
function initializeSpeech() {
    if ('speechSynthesis' in window) {
        // iOS Safariでは最初のユーザー操作で音声合成を初期化する必要がある
        const utterance = new SpeechSynthesisUtterance('');
        speechSynthesis.speak(utterance);
    }
}

// イベントリスナー
document.getElementById('start-game-btn').addEventListener('click', () => {
    initializeSpeech(); // iOS対応
    startGame();
});

document.getElementById('back-to-persona-btn').addEventListener('click', () => {
    playSound('お客さん選択に戻ります');
    showScreen('persona-screen');
});

document.getElementById('play-again-btn').addEventListener('click', () => {
    resetGame();
    playSound('もう一度挑戦します');
    selectPersona(gameState.currentPersona || personas[0]);
});

document.getElementById('change-customer-btn').addEventListener('click', () => {
    resetGame();
    playSound('別のお客さんを選びます');
    showScreen('persona-screen');
});

document.getElementById('sound-toggle-btn').addEventListener('click', toggleSound);

// 初期化
updateStatus();
                