# ARCHITIVE モック画面

建設会社向けAI業務アシスタント「ARCHITIVE」の画面モックです。
HTML・CSS・JavaScriptだけで作っていて、サーバーやビルドは要りません。

## 見方

`index.html`（ログイン画面）をブラウザで開いてください。
ボタンやメニューから各画面に移動できます。

## 画面一覧

| ファイル | 画面 | フェーズ |
|---|---|---|
| index.html | ログイン | 第1 |
| top.html | TOPメニュー | 第1 |
| chat.html | 相談チャット | 第1 |
| document.html | 書類作成 | 第1 |
| law.html | 法令の確認 | 第1 |
| library.html | 社内資料の図書館 | 第2 |
| import.html | 資料の取り込み・読み取り確認 | 第2 |
| estimate.html | 簡易な一次積算 | 第3 |
| knowledge.html | 学習（知識の承認） | 管理 |
| admin.html | 利用者管理 | 管理 |

## フォルダ構成

```
architive-mockup/
├─ index.html ほか各画面
├─ assets/
│  ├─ style.css   共通スタイル（色は先頭の :root で一括変更できます）
│  ├─ app.js      共通メニューと切り替えボタンの動き
│  └─ img/        ロゴ・アイコン・favicon
└─ README.md
```

- 左側のメニューは `assets/app.js` の `MENU` から全画面に表示しています。メニューを変えるときはここだけ直してください。
- 名前、工事名、法令の変更内容、金額などはすべて表示用の例です。
- 文字は Google Fonts の Noto Sans JP を使っています（ネットにつながっていないときは標準のフォントで表示されます）。
