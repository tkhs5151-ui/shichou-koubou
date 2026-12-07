## 基礎の仕組み

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| URL | URL | ページの住所 | 作ったページの場所を人に伝えたい | `URL とは 仕組み 初心者` | card-03 | 1 |
| リクエストとレスポンス | request / response | 頼みと返事のやりとり | 読み込みが終わらず何が起きたか知りたい | `HTTP リクエスト レスポンス とは` | card-03 | 2 |
| フロントエンド | frontend | ブラウザで動く、画面の側 | AI の答えに出てきて意味が分からない | `フロントエンド バックエンド 違い` | card-01 | 1 |
| バックエンド | backend | サーバーで動く、裏の側 | データを何人かで分け合いたい | `バックエンド とは 初心者` | card-01 | 4 |
| タグ | HTML tag | `<p>` のように中身を囲む印 | 閉じ忘れで表示が崩れた | `HTML タグ 閉じ忘れ 崩れる` | card-02 | 1 |
| 要素 | HTML element | タグで囲んだ画面の部品1つ | 特定の部品だけ色を変えたい | `HTML 要素 とは` | card-02 | 1 |
| 属性 | attribute | タグに付ける設定（id など） | 入力欄に薄い字で例を出したい | `HTML placeholder 属性` | card-02 | 1 |
| セレクタ | CSS selector | 見た目を当てる相手を選ぶ書き方 | CSS を書いたのに効かない | `CSS 効かない セレクタ 原因` | card-02 | 1 |
| class と id | class / id | 部品に付ける名札 | 同じ見た目を何か所にも使いたい | `CSS class id 違い 使い分け` | card-02 | 1 |
| flexbox | flexbox | 部品を横や縦に並べる仕組み | ボタンを横に並べて中央にそろえたい | `CSS flex 中央揃え` | card-02 | 1 |
| グリッド | CSS grid | 部品を表のように並べる仕組み | カードを何列かに並べたい | `CSS grid 列 並べる` | card-29 | 1 |
| メディアクエリ | media query | 画面の幅で CSS を切り替える | スマホのときだけ縦並びにしたい | `メディアクエリ スマホ 書き方` | card-29 | 1 |
| ビューポート | viewport meta tag | 画面の見えている範囲。スマホでは meta タグで幅を合わせる | スマホで文字がとても小さく出る | `viewport meta スマホ 小さい` | card-29 | 1 |
| DOM | DOM | ブラウザが持つ画面の部品の木 | JavaScript で文字を書き換えたい | `DOM 操作 textContent` | card-02 | 1 |
| イベント | event | クリック・入力などの出来事 | ボタンを押しても何も起きない | `addEventListener click 動かない` | card-02 | 1 |
| 変数 | variable | 値に名前を付けて入れておく箱 | let と const のどちらか迷う | `JavaScript let const 違い` | card-02 | 1 |
| 関数 | function | 手順にまとめて名前を付けたもの | 同じ計算を何度も書いている | `JavaScript 関数 作り方` | card-02 | 1 |
| 配列 | array | 値を順番に並べた入れ物 | 一覧の合計や平均を出したい | `JavaScript 配列 合計 reduce` | card-02 | 1 |
| オブジェクト | object | 名前と値の組をまとめた入れ物 | 1人分の情報をひとまとめにしたい | `JavaScript オブジェクト 使い方` | card-05 | 1 |
| フォーム | form | 入力欄と送信ボタンのまとまり | 送信すると画面が再読み込みされる | `form submit リロード 防ぐ` | card-02 | 1 |
| コンソール | console | エラーやメモが出る開発者ツールの欄 | 赤い文字の意味を知りたい | `Chrome コンソール エラー 見方` | card-19 | 1 |
| エラーメッセージ | error message | どこで何が失敗したかの知らせ | 「is not defined」と出た | `JavaScript is not defined 原因` | card-19 | 1 |
| 非同期処理 | asynchronous (async / await) | 時間のかかる処理を待たずに進め、終わったら続きをする仕組み | 結果が出る前に次へ進んでしまう | `JavaScript async await 使い方` | card-30 | 2 |
| fetch | fetch API | JavaScript からサーバーへ頼む命令 | 外のデータを画面に取り込みたい | `JavaScript fetch JSON 取得` | card-04 | 2 |
| ES モジュール | ES modules (import / export) | ファイルを分けて、import で読み合う仕組み | 「Cannot use import statement outside a module」と出た | `Cannot use import statement outside a module` | card-02 | 2 |
| file:// | file:// URL | ダブルクリックで開いた状態。fetch やモジュールが動かない | HTML をダブルクリックで開くと動かない | `file:// fetch CORS ローカル 動かない` | card-18 | 2 |
| iframe | iframe | ページの中に別のページをはめこむ枠 | 作ったアプリを別のページに埋め込みたい | `iframe 埋め込み 使い方` | card-18 | 2 |
| ブラウザのキャッシュ | browser cache | ブラウザが前の版を覚えておく所 | 直したのに画面が変わらない | `Chrome スーパーリロード キャッシュ 削除`・`キャッシュ 強制再読み込み Ctrl+F5` | — | 1 |
| XSS | cross-site scripting | 入力に仕込まれた命令が動く攻撃 | 入力した文字を画面にそのまま出したい | `innerHTML textContent XSS 違い` | card-28 | 2 |
| PWA | Progressive Web App | ホーム画面に置けるウェブアプリ | スマホでアプリのように開きたい | `PWA 作り方 ホーム画面に追加` | card-39 | 1 |
| アクセシビリティ | accessibility | 誰でも使えるようにする工夫 | 色だけで区別して見分けにくい | `ウェブ アクセシビリティ 色 コントラスト` | card-38 | 1 |

## データ

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| JSON | JSON | データを文字で書く決まった形 | 保存したデータの形を AI と話したい | `JSON とは 書き方` | card-05 | 2 |
| JSON.parse / stringify | JSON.parse / JSON.stringify | 文字とデータを行き来させる命令 | 保存した一覧が [object Object] になる | `localStorage 配列 保存 JSON.stringify` | card-05 | 2 |
| sessionStorage | sessionStorage | タブを閉じると消える一時の保存場所 | タブを閉じたら入力が消えた | `sessionStorage localStorage 違い` | card-06 | 2 |
| IndexedDB | IndexedDB | ブラウザの中の大きめの保存場所 | 写真や大量の記録を残したい | `IndexedDB 使い方 初心者` | card-06 | 2 |
| Cookie | cookie | サイトがブラウザに置く小さな札 | ログインが続く仕組みを知りたい | `Cookie とは 仕組み` | card-17 | 4 |
| ブラウザのデータ削除 | clear browsing data | 履歴やサイトのデータを消す操作 | 保存した記録がある日全部消えた | `localStorage 消える 原因`・`Safari localStorage 7日 消える` | card-06 | 2 |
| バックアップ | backup | 別の場所にとっておく写し | 消えたら困る記録を守りたい | `ウェブアプリ データ バックアップ 方法` | card-21 | 2 |
| エクスポートとインポート | export to file / import from file | データをファイルで外へ出す・取り込む | 記録を別の PC に移したい | `JavaScript JSON ファイル 書き出し 読み込み` | card-21 | 2 |
| CSV | CSV | カンマで区切った表のファイル | Excel の表をアプリで読みたい | `JavaScript CSV 読み込み` | card-09 | 3 |
| 文字コード | character encoding / UTF-8 | 文字を数に置きかえる決まり | ファイルの日本語がおかしい | `UTF-8 Shift_JIS 違い` | card-09 | 3 |
| 文字化け | mojibake / garbled text (encoding) | 文字コードの食い違いで崩れた文字 | CSV を Excel で開くと文字化けする | `CSV Excel 文字化け UTF-8 BOM` | card-09 | 3 |
| ファイルの読み込み | File API / FileReader | 選んだファイルをブラウザで読む | 手元のファイルを選んで処理したい | `JavaScript input file 読み込み FileReader` | card-09 | 3 |
| ファイルの書き出し | Blob download | 作ったデータをファイルで保存させる | 結果をファイルでダウンロードさせたい | `JavaScript ファイル ダウンロード Blob` | card-09 | 3 |
| Excel ファイル | xlsx | Excel の表のファイル | xlsx をそのままアプリで読みたい | `JavaScript xlsx 読み込み ライブラリ`・`SheetJS 公式 CDN インストール` | card-09 | 3 |
| 正規表現 | regular expression (regex) | 文字の並びの型で探す・置きかえる書き方 | 電話番号や日付の形か確かめたい | `JavaScript 正規表現 入門` | card-09 | 3 |
| 文字と数の違い | string vs number (type coercion) | "1" と 1 は別物 | 足し算が「11」になる | `JavaScript 足し算 文字列になる Number` | — | 1 |
| データベース | database | データを整理してしまう専用の倉庫 | 何人かで同じデータを使いたい | `データベース とは 初心者` | card-07 | 4 |
| SQL | SQL | データベースに頼む言葉 | 条件に合う行だけ取り出したい | `SQL SELECT WHERE 使い方` | card-07 | 4 |
| テーブル | table | データベースの中の表1枚 | 何を表に分けるか決めたい | `データベース テーブル設計 初心者` | card-37 | 4 |
| 主キー | primary key | 行を1つに決める、重なりのない値（ID など） | 同じ名前の人を見分けたい | `主キー とは ID` | card-37 | 4 |
| スキーマ | schema | データの形の設計図 | 項目を後から足して困っている | `データベース スキーマ とは` | card-37 | 4 |
| Firebase | Firebase | 保存やログインを貸すサービス。公開の前にルール（Firebase のセキュリティルール）を必ず設定 | サーバーを作らずデータを共有したい | `Firebase Firestore 使い方 初心者`・`Firestore セキュリティルール テストモード 危険` | card-07 | 4 |
| Supabase | Supabase | データベースとログインを貸すサービス。公開の前に RLS（行ごとの守り）を必ず設定 | 表の形でデータを共有したい | `Supabase 使い方 初心者`・`Supabase RLS 有効化` | card-07 | 4 |
| 日付の書き方 | ISO 8601 | 2026-01-31 のような世界共通の形 | 日付の並べ替えがおかしい | `ISO 8601 日付 形式 JavaScript` | card-31 | 1 |
| Date | JavaScript Date | JavaScript で日付を扱う道具 | 月が1つずれて出る | `JavaScript getMonth 1 ずれる` | card-31 | 1 |
| 個人情報 | personal information | 人を特定できる情報 | 生徒の名前をアプリに入れてよいか迷う | `個人情報 ウェブアプリ 保存 注意点` | card-08 | 2 |

## 作る道具

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| コードエディタ | code editor | プログラムを書くためのメモ帳 | どのソフトで書けばよいか迷う | `コードエディタ 初心者 おすすめ` | — | 1 |
| VS Code | Visual Studio Code | よく使われる無料のエディタ | 日本語の画面にしたい | `VS Code 日本語化` | — | 1 |
| 拡張機能 | extension | エディタに機能を足す部品 | 保存したらすぐ画面に出したい | `VS Code Live Server 使い方` | — | 1 |
| コメント・コメントアウト | comment / comment out | コードに書くメモ。行を止めておくのにも使う | ある行を消さずに一時だけ止めたい | `VS Code コメントアウト ショートカット` | — | 1 |
| Markdown | Markdown | # や - で見出しや箇条書きを書く簡単な書き方 | README や AI の答えの記号の意味が分からない | `Markdown 書き方 基本` | — | 1 |
| ターミナル | terminal | 文字で PC に命令する窓 | 「コマンドを打って」と言われた | `ターミナル 使い方 初心者 Windows` | card-10 | 3 |
| PowerShell | PowerShell | Windows の命令の窓 | 「スクリプトの実行が無効」と出た | `RemoteSigned -Scope CurrentUser npm` | card-10 | 3 |
| パス | file path | ファイルの場所を書いた文字列 | 画像やファイルが読み込まれない | `HTML 相対パス 絶対パス 違い` | — | 1 |
| 拡張子 | file extension | .html などファイルの種類の印 | 拡張子が見えず種類が分からない | `Windows 拡張子 表示 設定` | — | 1 |
| Node.js | Node.js | ブラウザの外で JavaScript を動かす | 手順に「Node を入れる」とある | `Node.js インストール Windows` | card-10 | 4 |
| npm | npm | 部品を取ってきて入れる道具 | 「npm install」と言われた | `npm install とは` | card-10 | 4 |
| package.json | package.json | 使う部品と命令を書いた表 | どの部品を使っているか知りたい | `package.json とは scripts` | card-10 | 4 |
| node_modules | node_modules | 入れた部品がしまわれるフォルダ | フォルダが重くて GitHub に上げられない | `node_modules gitignore` | card-10 | 4 |
| npx | npx | 部品を入れずに1回動かす命令 | 「npx create-...」と書いてある | `npx とは npm 違い` | card-10 | 4 |
| 開発サーバー | dev server | 手元で画面を試すための仮のサーバー | 「npm run dev」の後に何を開くか | `npm run dev 開き方 localhost` | card-10 | 4 |
| localhost | localhost | 自分の PC を指す名前 | 「localhost:5173 を開いて」と言われた | `localhost とは` | card-10 | 4 |
| ビルド | build | 公開用の形にまとめ直す作業 | 手元では動くのに公開すると動かない | `npm run build とは dist` | card-10 | 4 |
| Vite | Vite | 開発サーバーとビルドの道具 | 新しく React の作業場を作りたい | `Vite React プロジェクト 作成` | card-10 | 4 |
| ライブラリ | library | 他の人が作った便利な部品 | グラフを自分で描かずに出したい | `JavaScript グラフ ライブラリ` | card-35 | 1 |
| CDN | CDN (content delivery network) | 部品やファイルを近くの置き場から配る仕組み | 部品を script タグ1行で読み込みたい | `CDN script タグ 読み込み ライブラリ` | card-35 | 1 |
| バージョン | version (semantic versioning) | 部品や道具の版の番号（1.2.3 など） | 手順と画面が違う・前は動いたのに動かない | `npm バージョン 確認`・`セマンティックバージョニング とは` | card-35 | 1 |
| フレームワーク | framework | アプリの骨組みを決める大きな部品 | React と Next.js の違いが分からない | `フレームワーク ライブラリ 違い` | card-35 | 4 |
| 脆弱性 | vulnerability | 部品に見つかった守りの穴（--force は最後の手段） | 「vulnerabilities」と警告が出た | `npm audit vulnerabilities 対処` | card-35 | 4 |
| React | React | 画面を部品に分けて作る道具 | 画面が大きくなり手で直すのが大変 | `React とは 初心者` | card-11 | 4 |
| コンポーネント | component | 画面の部品1つ | 同じカードの見た目を使い回したい | `React コンポーネント 作り方` | card-11 | 4 |
| state | state | 画面が覚えている今の値 | 値を変えても画面が変わらない | `React useState 画面 更新されない` | card-11 | 4 |
| JSX | JSX | HTML に似た書き方で画面を書く形 | class が className になる理由 | `JSX className なぜ` | card-11 | 4 |
| Next.js | Next.js | React で大きめのアプリを作る道具 | ページを何枚も持つアプリにしたい | `Next.js とは React 違い` | card-12 | 4 |
| ルーティング | routing | URL と画面を結びつける仕組み | 別のページに切り替えたい | `Next.js ページ 追加 ルーティング` | card-12 | 4 |
| TypeScript | TypeScript | 型を書けるようにした JavaScript | ファイル名が .ts や .tsx になっている | `TypeScript とは JavaScript 違い` | card-13 | 4 |
| 型エラー | type error | 値の種類が合わないという知らせ | 「型 'string' を型 'number' に割り当てることはできません」と出た | `TypeScript 型 割り当てることはできません` | card-13 | 4 |
| 環境変数 | environment variable | コードの外に置く設定。サーバーで動くときだけ隠せる（ブラウザで動くアプリに入れたキーは見える） | キーをコードに直接書きたくない | `.env 環境変数 使い方`・`Vite VITE_ 環境変数 公開される` | card-32 | 4 |
| Python | Python | 何にでも使える言葉。ファイルや表のまとめ作業によく使う | 何百個のファイルをまとめて直したい | `Python Excel まとめて 処理` | card-09 | 3 |
| Google Apps Script | Google Apps Script | Google のサービスを自動で動かす言葉 | スプレッドシートの作業を自動にしたい | `GAS スプレッドシート 自動化 入門` | card-09 | 5 |

## 置く・公開

| 語 | 英語 | ひとこと | こんなときに調べる | 検索ワードの例 | カード | 段 |
|---|---|---|---|---|---|---|
| git | git | ファイルの変更の履歴をとる道具 | 前の版に戻せるようにしたい | `git とは 初心者` | card-14 | 1 |
| GitHub | GitHub | git の履歴を預けて見せる場所 | 作ったものをネットに置きたい | `GitHub 使い方 初心者` | card-14 | 1 |
| コミット | commit | 変更を1つの区切りとして記録する | 今の状態に印を付けておきたい | `git commit とは` | card-14 | 1 |
| プッシュ | push | 手元の記録を GitHub へ送る | 直したのに GitHub に出ていない | `git push 反映されない` | card-14 | 1 |
| プル | pull | GitHub の新しい記録を手元へ取る | 別の PC で直した分を持ってきたい | `git pull とは` | card-14 | 1 |
| クローン | clone | リポジトリを手元に丸ごと写す | 人のリポジトリを手元で動かしたい | `git clone 使い方` | card-14 | 1 |
| ブランチ | branch | 本筋から分けた試しの枝 | 本番を壊さずに試したい | `git ブランチ とは 使い方` | card-14 | 4 |
| マージ | merge | 枝の変更を本筋に合わせる | 試した変更を本番に入れたい | `git merge とは` | card-40 | 4 |
| コンフリクト | merge conflict | 同じ所の変更がぶつかった状態 | 「CONFLICT」と出て止まった | `git コンフリクト 解消 方法` | card-40 | 4 |
| プルリクエスト | pull request | 変更を見てから入れてと頼む窓 | 人に変更を見てもらってから入れたい | `GitHub プルリクエスト 作り方` | card-40 | 4 |
| Issue | GitHub Issues | 困りごとや要望を書く票。公開リポジトリでは誰でも読める＝個人情報を書かない | 使う人から要望を受け取りたい | `GitHub Issue 使い方` | card-40 | 4 |
| .gitignore | .gitignore | git に入れないものを書く表 | キーのファイルを上げたくない | `gitignore 書き方 .env`・`gitignore 効かない 既にコミット` | card-16 | 1 |
| 公開と非公開 | public / private (visibility) | 誰が見られるかの設定（リポジトリ・アプリ） | 中身を人に見られたくない・自分だけに見せたい | `GitHub private public 変更` | card-14 | 1 |
| README | README | リポジトリを開くと最初に出る説明書き | 作ったものの使い方を書いておきたい | `README 書き方 例` | card-14 | 1 |
| 漏れたキーの取り消し | revoke API key | ファイルを消すだけでは履歴に残る。先にキーを無効にする | キーを GitHub に上げてしまった・漏れたかもしれない | `API キー 漏洩 GitHub 対処`・`API キー 漏洩 無効化 再発行` | card-16 | 1 |
| ホスティング | hosting | 作ったものを置いてもらう場所 | どこに置けば公開できるか迷う | `静的サイト ホスティング 比較` | card-15 | 1 |
| 静的サイト | static site | ファイルを置くだけで見られるサイト | HTML だけのアプリを公開したい | `静的サイト 動的サイト 違い` | card-15 | 1 |
| GitHub Pages | GitHub Pages | GitHub から公開する仕組み。リポジトリが非公開でも、Pages は公開になる | リポジトリをそのまま公開したい | `GitHub Pages 公開 手順` | card-15 | 1 |
| 相対 URL と base path | relative URL / base path | 置き場所からの道のり。Pages ではリポジトリ名の分だけ住所がずれる | 公開すると画像や CSS が読み込まれない | `GitHub Pages CSS 読み込まれない 相対パス`・`Vite base GitHub Pages` | card-15 | 1 |
| Cloudflare Pages | Cloudflare Pages | Cloudflare の公開の仕組み | GitHub 以外の置き場所も知りたい | `Cloudflare Pages 使い方`・`Cloudflare Workers 静的サイト` | card-15 | 1 |
| Vercel | Vercel | Next.js などを公開するサービス | Next.js のアプリを公開したい | `Vercel デプロイ Next.js` | card-15 | 4 |
| デプロイ | deploy | 作ったものを公開の場所に出す | 公開の手順を一言で調べたい | `デプロイ とは 初心者` | card-15 | 1 |
| ドメイン | domain name | ネット上の名前（example.com） | 自分の名前の住所で公開したい | `独自ドメイン GitHub Pages 設定` | card-15 | 4 |
| DNS | DNS | 名前を住所の数に置きかえる仕組み | ドメインを設定したのにつながらない | `DNS 反映されない 確認` | card-15 | 4 |
| HTTPS | HTTPS | 通信を暗号にして守る仕組み | 「保護されていない通信」と出る | `保護されていない通信 HTTPS 対処` | card-15 | 1 |
| CI/CD | CI/CD | 確かめて出す流れを自動にする | push するたび自動で公開したい | `CI/CD とは 初心者` | card-33 | 4 |
| GitHub Actions | GitHub Actions | GitHub で自動の作業を動かす仕組み | 公開の作業が赤い×で失敗した | `GitHub Actions 失敗 ログ 見方` | card-33 | 4 |
