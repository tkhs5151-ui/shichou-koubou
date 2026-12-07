## 守り（セキュリティ・認証・権限・個人情報）

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| API キー | API key | サービスを使う合言葉。ページに書くと誰でも見えて、自分のお金で使われる | キーを HTML に書いてよいか迷う | `API キー フロントエンド 危険 サーバー経由` | card-16 | 5 |
| アクセストークン | access token | 持っている人に権限を与える札（期限つきが多い） | 「401 Unauthorized」と出た | `access token 期限切れ 401` | card-16 | 4 |
| シークレット | secret | 人に見せてはいけない設定の値 | GitHub Actions でキーを使いたい | `GitHub Actions secrets 使い方` | card-16 | 4 |
| キーの取り替え | key rotation | 合言葉を定期的に新しいものに替えること | 同じキーを長く使い続けている | `API キー ローテーション 定期的` | card-16 | 5 |
| 中継サーバー／サーバーレス関数 | proxy server / serverless function | ブラウザの代わりに API を呼んでキーを隠す。中継にも合言葉か回数制限を付ける（呼べる相手を絞る） | キーを見られずに API を使いたい | `API キー 隠す サーバーレス関数`・`Cloudflare Workers API プロキシ 認証 制限` | card-04 | 5 |
| 認証 | authentication | 「あなたは誰か」を確かめること | ログインの仕組みを作りたい | `認証 認可 違い` | card-17 | 4 |
| 認可 | authorization | 「何をしてよいか」を決めること | 人によって見せる画面を変えたい | `認可 ロール 権限 設計` | card-17 | 4 |
| パスワードのハッシュ化 | password hashing | 元に戻せない形で保存する。自分で作らずログインの仕組みを借りる | パスワードをそのまま保存している | `パスワード 保存 bcrypt ハッシュ` | card-17 | 4 |
| 二段階認証 | two-factor authentication (2FA) | パスワードに加えもう1つ確かめる | 自分のアカウントを守りたい | `GitHub 二段階認証 設定` | card-16 | 1 |
| OAuth | OAuth | 他のサービスに、決めた範囲だけ使ってよいと許可を渡す仕組み（Google でログインは OAuth＋OpenID Connect） | 「Google でログイン」を付けたい | `OAuth とは わかりやすく` | card-17 | 5 |
| セッション | session | ログイン中を覚えておく仕組み | 再読み込みでログインが切れる | `ログイン 状態 保持 セッション cookie` | card-17 | 4 |
| 同一オリジンポリシー | same-origin policy | 別の場所のデータを勝手に読ませない | iframe の中身を触れない | `同一オリジンポリシー iframe アクセス できない` | card-18 | 2 |
| サンドボックス | sandbox | 外に影響しない囲いの中で動かす | iframe の中でアプリを動かしたい | `iframe sandbox 属性 使い方`・`sandbox allow-scripts allow-same-origin 危険` | card-18 | 2 |
| CSP | Content Security Policy | 読み込んでよい場所を決める決まり | 「Refused to load」と出た | `Content Security Policy Refused to load` | card-18 | 2 |
| エスケープ | escaping | 記号を「ただの文字」に変えること | `<` を入れると表示が崩れる | `HTML エスケープ JavaScript` | card-28 | 2 |
| SQL インジェクション | SQL injection | 入力でデータベースへの命令を乗っ取る | 検索欄の入力をそのまま DB に渡す | `SQL インジェクション 対策 プレースホルダ` | card-28 | 4 |
| CSRF | cross-site request forgery (CSRF) | ログイン中の本人のブラウザから、知らないうちに操作を送らせる攻撃 | フォームの送信を守りたい | `CSRF とは 対策` | card-28 | 4 |
| 最小権限 | principle of least privilege | 必要な分だけの権限を渡す考え方 | トークンにどこまで権限を付けるか | `fine-grained personal access token 権限` | card-16 | 5 |
| 仮名化 | pseudonymization | 名前を記号に置きかえる。対応表があれば戻せる＝まだ個人情報 | 試しのデータに本物の名前を使いたくない | `仮名化 匿名化 違い` | card-08 | 2 |
| 匿名化 | anonymization | 誰のことか、もう戻せない形にする。人数が少ないと誰か分かる | 集計した結果だけを人に見せたい | `匿名化 仮名化 違い 個人情報` | card-08 | 2 |
| 暗号化 | encryption | 鍵がないと読めない形にすること | 保存したデータを守りたい | `データ 暗号化 保存時 通信時 違い` | — | 3 |
| フィッシング | phishing | 本物そっくりの偽画面で盗む手口 | 「キーを確認して」とメールが来た | `フィッシング メール 見分け方` | card-16 | 1 |

## 品質（エラー・HTTP ステータス・テスト・デバッグ・ログ）

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| 構文エラー | syntax error | 書き方の間違い（かっこの閉じ忘れ等） | 「Unexpected token」と出た | `SyntaxError Unexpected token 原因` | card-19 | 1 |
| undefined | undefined | 値がまだ入っていないこと | 「Cannot read properties of undefined」 | `Cannot read properties of undefined 原因` | card-19 | 1 |
| スタックトレース | stack trace | エラーまでの呼び出しの道すじ | エラーの何行目を見ればよいか | `スタックトレース 読み方` | card-19 | 1 |
| デバッグ | debugging | 不具合の原因を探して直すこと | どこから手をつけるか分からない | `デバッグ やり方 初心者 JavaScript` | card-19 | 1 |
| ブレークポイント | breakpoint | 処理を途中で止めて中を見る印 | 途中で変数の中身を見たい | `DevTools ブレークポイント 使い方` | card-19 | 1 |
| 再現手順 | steps to reproduce | 不具合を同じように起こす手順 | AI や人に不具合を伝えたい | `バグ報告 書き方 再現手順` | card-19 | 1 |
| HTTP ステータスコード | HTTP status code | 返事の結果を表す3けたの数 | 「404」「500」などの数字が出た | `HTTP ステータスコード 一覧 意味` | card-03 | 2 |
| 400 Bad Request | 400 Bad Request | 送った中身がおかしい | API に送ったら 400 が返る | `API 400 Bad Request 原因 JSON` | card-03 | 5 |
| 401・403 | 401 Unauthorized / 403 Forbidden | 認証がない／権限がない | キーを入れたのに弾かれる | `401 403 違い` | card-17 | 5 |
| 404 Not Found | 404 Not Found | 指定の場所に何もない | 公開したページが 404 になる | `GitHub Pages 404 表示されない` | card-03 | 1 |
| 429 Too Many Requests | 429 Too Many Requests | 短い間に頼みすぎ | 続けて呼ぶと 429 が出る | `429 Too Many Requests 対処 リトライ` | card-24 | 5 |
| 529 Overloaded | 529 Overloaded | 相手が混んでいる。少し待ってやり直す | Claude API で 529 が返る | `Claude API 529 overloaded_error` | card-24 | 5 |
| 500 番台のエラー | 5xx server error | 相手側（サーバー）の不具合 | 500 や 503 が出る | `500 503 エラー 違い` | card-03 | 4 |
| タイムアウト | timeout | 待ちすぎて打ち切られること | 長い処理が途中で止まる | `fetch タイムアウト 設定` | card-30 | 5 |
| テスト | testing | 思ったとおり動くか確かめること | 直したら別の所が壊れた | `JavaScript テスト 初心者` | card-20 | 1 |
| 単体テスト | unit test | 小さな部品ごとの確かめ | 計算の関数が正しいか確かめたい | `単体テスト とは JavaScript` | card-20 | 1 |
| テストケース | test case | 入力と期待する結果の組 | 何を確かめればよいか決めたい | `テストケース 作り方 例` | card-20 | 1 |
| 境界値 | boundary value | ちょうど境目の値（0・空・最大） | 0 や空欄で動きがおかしい | `境界値分析 とは` | card-20 | 1 |
| デグレ | regression | 前は動いた所がまた壊れること | 前は動いていた機能が動かない | `デグレ 防ぐ 方法` | card-20 | 1 |
| ログ | log | 動いた記録。キー・名前は残さない | 何が起きたか後で知りたい | `ログ 出力 何を残す` | card-34 | 4 |
| 監視 | monitoring | 動いているかを見張ること | 止まっていても気づけない | `ウェブサイト 死活監視 とは` | card-34 | 4 |

## AI と作る（プロンプト・コンテキスト・トークン・キャッシュ・モデル・ハルシネーション 等）

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| プロンプト | prompt | AI への頼みごとの文 | 思ったとおりのものが出てこない | `プロンプト 書き方 コツ` | card-22 | 1 |
| システムプロンプト | system prompt | 会話全体に効く前提の指示 | 毎回同じ決まりを守らせたい | `Claude system prompt 書き方` | card-22 | 5 |
| 例を見せる頼み方 | few-shot prompting | 答え方の見本を添えて頼む | 出てくる形が毎回そろわない | `few-shot プロンプト 例` | card-22 | 1 |
| CLAUDE.md | CLAUDE.md | Claude Code が毎回読む決まり書き | 毎回同じ注意を言うのが面倒 | `CLAUDE.md 書き方` | card-22 | 1 |
| コンテキスト | context | AI がいま見ている材料の全部 | 長い会話で前の話を忘れられる | `LLM コンテキスト とは` | card-22 | 1 |
| コンテキストウィンドウ | context window | AI が一度に読める量の上限 | 長いファイルを渡すと扱いきれない | `context window とは トークン` | card-24 | 1 |
| トークン（AI） | token | AI が文を数える単位 | 料金がどう決まるか知りたい | `Claude トークン 数え方 日本語` | card-24 | 5 |
| プロンプトキャッシュ | prompt caching | 同じ前置きを使い回し安く速く | 毎回同じ長い説明を送っている | `Claude prompt caching 使い方` | card-24 | 5 |
| モデル | model | AI の種類（賢さ・速さ・値段が違う） | どの AI を選べばよいか | `Claude モデル 違い 選び方` | card-24 | 5 |
| 最大出力トークン | max tokens | 一度に返す長さの上限の設定 | 答えが途中で切れる | `Claude max_tokens 途中で切れる` | card-24 | 5 |
| 温度 | temperature | 答えのばらつき具合のつまみ | 毎回答えが変わって困る | `LLM temperature 意味` | — | 5 |
| ハルシネーション | hallucination | AI がもっともらしい嘘を言うこと | 存在しない関数を使っている | `ハルシネーション 対策` | card-23 | 1 |
| AI の成果の確かめ | verifying AI output / code review | 出来たものを別の目で確かめる | AI の「できました」が本当か | `AI 生成コード レビュー 確認 ポイント` | card-23 | 1 |
| エージェント | agent | 自分で手順を進める AI | 何段もの作業を AI に任せたい | `AI エージェント とは` | card-23 | 5 |
| Messages API | Messages API | Claude と会話するための窓口 | アプリから Claude を呼びたい | `Anthropic Messages API 使い方` | card-04 | 5 |
| ブラウザから Claude API を直接呼ぶ | direct browser access | キーが見える。自分だけの試しに限り、上限を付ける。公開するページ（Pages など）では使わない | 自分の PC だけで試したい | `Claude API キー ブラウザ 危険 プロキシ` | card-16 | 5 |
| SDK | SDK | API を楽に使うための部品 | 通信の書き方が分からない | `Anthropic SDK JavaScript` | card-35 | 5 |
| ストリーミング | streaming | 答えを少しずつ届ける方式 | 返事が全部そろうまで何も表示されない | `Claude API streaming JavaScript` | card-30 | 5 |
| 構造化出力 | structured output (JSON) | 決まった形（JSON）で答えさせる | 答えをアプリで読み取りたい | `Claude JSON で出力させる` | card-05 | 5 |
| ツール使用 | tool use | AI に道具（関数）を使わせる仕組み | AI に計算や検索をさせたい | `Claude tool use とは` | card-04 | 5 |
| 使用量の上限 | spend limit | 使いすぎを止める設定 | 料金が膨らむのが心配 | `Anthropic Console 使用量 上限 設定` | card-24 | 5 |
| レート制限 | rate limit | 決まった時間に頼める回数や量の上限 | 1日・1分に何回呼べるか先に知りたい | `Claude API rate limits 確認` | card-24 | 5 |

## 進め方（要件・設計・UX・アクセシビリティ・運用）

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| 要件 | requirements | 何ができればよいかの決めごと | 何を作るか話がぶれる | `要件定義 とは 簡単` | card-25 | 1 |
| 完了条件 | definition of done | 「できた」と言える条件 | いつ終わりにしてよいか分からない | `Definition of Done 完了の定義` | card-25 | 1 |
| スコープ | scope | 作る範囲（作らないものも決める） | やりたいことが増え続ける | `スコープクリープ 防ぐ` | card-25 | 1 |
| 優先順位 | prioritization (MoSCoW) | どれから作るかの順番 | 全部やりたくて決められない | `MoSCoW 優先順位 付け方` | card-25 | 1 |
| ユーザーストーリー | user story | 誰が・何のために・何をしたいか | 誰のための機能か整理したい | `ユーザーストーリー 書き方 例` | card-25 | 1 |
| MVP | minimum viable product (MVP) | 使える最小の形 | 機能を盛りすぎて終わらない | `MVP とは 作り方` | card-26 | 1 |
| プロトタイプ | prototype | 触って試せる試作品 | 人に触ってもらって確かめたい | `プロトタイプ 目的 作り方` | card-26 | 1 |
| イテレーション | iteration | 作る・試す・直すを小さく回す | 一気に作って失敗した | `イテレーション 開発 小さく回す` | card-26 | 1 |
| 設計 | software design | 作る前に全体の形を決めること | 機能を足すたびに壊れる | `小さな アプリ 設計 考え方` | card-37 | 1 |
| ワイヤーフレーム | wireframe | 画面の配置だけ描いた下書き | 作る前に画面の形を決めたい | `ワイヤーフレーム 書き方 手書き` | card-38 | 1 |
| モックアップ | mockup | 見た目まで作った画面の見本 | 色や文字の雰囲気を見せたい | `モックアップ ワイヤーフレーム 違い` | card-38 | 1 |
| UI | user interface (UI) | 画面のボタンや表示そのもの | ボタンの置き場所に迷う | `UI デザイン 基本 原則` | card-38 | 1 |
| UX | user experience (UX) | 使ったときの体験の全体 | 使いにくいと言われた | `UX UI 違い` | card-38 | 1 |
| ユーザビリティテスト | usability testing | 人に使ってもらい迷う所を見る | 自分では使いにくさに気づけない | `ユーザビリティテスト やり方 少人数` | card-38 | 1 |
| 代替テキスト | alt text | 画像の中身を文で添えたもの | 画像に説明を付けたい | `img alt 書き方` | card-38 | 1 |
| コントラスト | color contrast | 文字と背景の色の差 | 文字が薄くて読みにくい | `コントラスト比 チェック ツール` | card-38 | 1 |
| キーボード操作 | keyboard navigation | マウスなしでも使えること | Tab キーで入力欄を移れない | `Tab キー フォーカス 順番 HTML` | card-38 | 1 |
| 運用 | operations | 作った後に動かし続ける仕事 | 公開後に誰が直すか決めていない | `ウェブアプリ 運用 保守 とは` | card-27 | 4 |
| 技術的負債 | technical debt | 急いだ作りのツケが後で効くこと | 直すたびに時間が増えていく | `技術的負債 とは` | card-27 | 4 |

## スマホ・お金・決まりごと（PWA・ストア・無料枠・利用規約・ライセンス・著作権）

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| ホーム画面に追加 | add to home screen | ウェブページをアイコンで置く | iPhone でアイコンにしたい | `Safari ホーム画面に追加 ウェブアプリ` | card-39 | 1 |
| マニフェスト | web app manifest | PWA の名前やアイコンの設定 | アイコンや名前を変えたい | `manifest.json 書き方 PWA` | card-39 | 1 |
| Service Worker | service worker | 裏で動いて通信をさばく仕組み | 電波がなくても開きたい・直しても古い画面が出る | `Service Worker オフライン 対応` | card-39 | 2 |
| オフライン | offline | ネットにつながっていない状態 | 電波がないと開けない・保存が失敗する | `PWA オフライン 対応`・`navigator.onLine` | card-39 | 2 |
| タップ領域 | touch target size | 指で押せる大きさ | ボタンが小さくて押し間違える | `タップ領域 サイズ ボタン スマホ` | card-29 | 1 |
| ネイティブアプリ | native app | 端末専用に作るアプリ | ストアに出すべきか迷う | `ネイティブアプリ ウェブアプリ 違い` | card-39 | 5 |
| アプリストア | App Store / Google Play | スマホアプリの配る場所 | ストアに出すには何が要るか | `App Store 公開 手順 個人` | card-39 | 5 |
| 審査 | app review | ストアに出す前の確認 | ストアの審査で落とされた | `App Store 審査 リジェクト 理由` | card-39 | 5 |
| 無料枠 | free tier | 決まった量まで無料で使える範囲 | 無料でどこまで使えるか知りたい | `無料枠 超えたら どうなる` | card-15 | 4 |
| 従量課金 | pay-as-you-go | 使った分だけ払う料金の形 | 請求が月ごとに違う | `従量課金 とは API` | card-24 | 5 |
| 商用利用 | commercial use | 仕事・事業での使い方（お金を取らなくても当たることが多い） | 仕事で使ってよいプランか | `無料プラン 商用利用 確認` | card-15 | 4 |
| 利用規約 | terms of service | サービスを使うときの約束ごと | このサービスで何をしてよいか | `利用規約 禁止事項 確認 ポイント` | card-36 | 4 |
| プライバシーポリシー | privacy policy | 集めた情報の扱いを示す文書 | 人に使ってもらう前に何を書くか | `プライバシーポリシー 書くこと アプリ` | card-36 | 4 |
| 著作権 | copyright | 作った人が持つ権利 | 拾った画像を使ってよいか | `画像 著作権 使ってよい 確認` | card-36 | 1 |
| ライセンス | license | 使ってよい条件の決まり | 他人のコードを使ってよいか | `オープンソース ライセンス 種類 違い` | card-36 | 1 |
| MIT ライセンス | MIT License | 表示を残せば広く使える決まり | MIT のコードを使うとき何をするか | `MIT ライセンス 表記 方法` | card-36 | 1 |
| クリエイティブ・コモンズ | Creative Commons | 作者が先に出しておく使い方の許可（ライセンス） | 「CC BY」の素材を使いたい | `CC BY 表記 方法` | card-36 | 1 |
| オープンソース | open source | 使う・直す・配ることをライセンスで許した部品 | 無料の部品を探したい | `オープンソース とは 注意点` | card-35 | 1 |
| フリー素材 | free stock images (royalty-free) | 無料でも条件がある素材（クレジット・商用） | アイコンや画像を探したい | `フリー素材 アイコン 商用利用 クレジット` | card-36 | 1 |
