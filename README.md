# スクラム祭り ウェブサイト

[スクラム祭り](https://www.scrummatsuri.org)の公式ウェブサイトのソースコードです。  
**Astro v5** と **Tailwind CSS v4** を使用して構築されています。

## メンテナンス・コントリビューションについて

本リポジトリは、主に日本のアジャイルコミュニティメンバーによってメンテナンスされています。  
特に、生成 AI を用いた外部からの Pull Request やコミットにつきましては、メンテナの判断によりクローズさせていただく場合がありますので、あらかじめご了承ください。

## 技術スタック

- [Astro](https://astro.build/) v5 (`@astrojs/mdx`, `@astrojs/sitemap`, `astro-icon`, `astro-seo`, `astro-navbar`)
- [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`, `@tailwindcss/typography`)

## 開発環境のセットアップ

```bash
# パッケージのインストール
pnpm install

# 開発サーバーの起動
npm run dev

# 本番ビルド
npm run build

# ビルド結果のプレビュー
npm run preview
```

## ディレクトリ構成

```text
/
├── astro.config.mjs          # Astro・Tailwind CSS・サイトURL等の設定
├── public/                   # 静的ファイル（favicon, OGP画像など）
└── src/
    ├── assets/               # コンポーネントから参照する画像アセット
    │   └── sponsors/         # スポンサーロゴ画像
    ├── components/           # UIコンポーネント・各セクション・年度別アーカイブ
    ├── content/              # コンテンツデータ
    │   ├── blog/             # ブログ記事（Markdown）
    │   ├── team/             # 運営メンバー情報（Markdown）
    │   ├── communities.json  # 参加コミュニティ一覧
    │   └── config.ts         # Content Collections のスキーマ定義
    ├── layouts/              # ページレイアウト（SEO・OGP設定を含む）
    ├── pages/                # ルーティングに対応するページ（/, /2025, /2026, /blog 等）
    └── styles/
        └── global.css        # Tailwind CSS v4 のインポートおよびテーマ設定
```

## コンテンツの更新方法

### 1. トップページの基本情報（メインビジュアル・開催日時・リンク）
トップページ（`src/pages/index.astro`）の各セクションは、以下のコンポーネントで管理されています。
- **メインビジュアル・概要:** `src/components/main-visual.astro`
- **開催日時:** `src/components/schedule.astro`
- **参加登録・プロポーザル等のリンク:** `src/components/action-links.astro`

### 2. 参加コミュニティの変更
参加コミュニティのデータは JSON ファイルで管理されています。追加・変更・削除を行う場合は、以下のファイルを編集してください。
- **対象ファイル:** `src/content/communities.json`

### 3. Keynote スピーカーの変更
Keynote スピーカーの情報は、コンポーネント先頭の `keynotes` 配列で管理されています。
- **対象ファイル:** `src/components/keynote.astro`

### 4. スポンサーの変更
スポンサーのロゴ情報は、プラン（Platinum, Gold, Silver, Bronze, 個人）ごとにコンポーネント内で管理されています。追加・変更を行う場合は、以下の手順で作業と確認を行ってください。

1. **ロゴ画像の配置**: スポンサーのロゴ画像を `src/assets/sponsors/` に保存します。
2. **ファイルの編集**: `src/components/sponsors.astro` を開き、以下を編集します。
   - ファイル上部で、保存したロゴ画像を `import` します。
   - 先頭の `sponsors` 配列のうち、該当プランの `companies` に企業名（`name`）・ロゴ（`logo`）・リンク先（`url`）を追加します。
3. **表示の確認**: プルリクエストを作成した際に発行されるプレビュー用 URL にアクセスし、追加したロゴが正しいサイズと位置で表示されているかを必ず確認してください。

### 5. ブログ記事・運営メンバーの追加
Markdown ファイルとして Astro の Content Collections で管理されています。フロントマターの必須項目は `src/content/config.ts` を参照してください。
- **ブログ記事:** `src/content/blog/`
- **運営メンバー:** `src/content/team/`

### 6. 過去開催アーカイブの追加
過去年度のページは `src/pages/2025.astro`・`src/pages/2026.astro` のように年度ごとのルートとして管理されています。
- **ページファイル:** `src/pages/<年度>.astro`
- **ランディングコンポーネント:** `src/components/ScrumMatsuriLanding<年度>.astro`
- **ナビゲーションリンク:** `src/components/navbar/navbar.astro` の `menuitems` 配列

### 7. サイト基本情報（SEO・OGP）の変更
ページのタイトル、説明文、OGP 画像などのメタ情報はレイアウトファイルで管理されています。
- **対象ファイル:** `src/layouts/Layout.astro`
- **サイトURL設定:** `astro.config.mjs`

### 8. デザイン・配色のカスタマイズ
Tailwind CSS v4 を採用しているため、`tailwind.config.*` は使用していません。フォントやテーマカラー等のカスタマイズは CSS ファイル内の `@theme` ブロックで行います。
- **対象ファイル:** `src/styles/global.css`

## ライセンス・著作権に関する注意事項

- **ソースコード:** 本リポジトリのソースコードは [LICENSE](./LICENSE)（GNU General Public License v3.0）の下で公開されています。ベーステンプレートとして [Astroship](https://github.com/surjithctly/astroship) を利用しています。
- **画像アセットについて:** リポジトリ内に含まれる「企業ロゴ」や「スポンサーロゴ」等の画像アセットは、各企業に著作権および商標権が帰属します。これらの画像アセットに関する無断転用や二次利用は固くお断りいたします。
