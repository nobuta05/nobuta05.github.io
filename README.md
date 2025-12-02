# Astro Blog - Multilingual (EN/JA)

Astro v5で構築された多言語対応（日本語/英語）のブログサイト

## ✨ Features

- 🌍 **多言語対応**: 日本語と英語をサポート（Astro v5 i18n機能使用）
- ✅ Minimal styling (make it your own!)
- ✅ 100/100 Lighthouse performance
- ✅ SEO-friendly with canonical URLs and OpenGraph data
- ✅ Sitemap support
- ✅ RSS Feed support
- ✅ Markdown & MDX support
- 🚀 **GitHub Pages対応**: GitHub Actionsで自動デプロイ

## 🚀 Project Structure

```text
├── public/
├── src/
│   ├── assets/              # 画像などのアセット
│   ├── components/          # Astroコンポーネント
│   ├── content/
│   │   └── blog/
│   │       ├── en/          # 英語のブログ記事
│   │       └── ja/          # 日本語のブログ記事
│   ├── i18n/               # 国際化設定（翻訳辞書）
│   ├── layouts/            # レイアウトコンポーネント
│   └── pages/
│       ├── en/             # 英語ページ
│       └── ja/             # 日本語ページ
├── .github/workflows/      # GitHub Actionsワークフロー
├── astro.config.mjs        # Astro設定（i18n含む）
├── package.json
└── tsconfig.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`            | Installs dependencies                            |
| `pnpm dev`                | Starts local dev server at `localhost:4321`      |
| `pnpm build`              | Build your production site to `./dist/`          |
| `pnpm preview`            | Preview your build locally, before deploying     |
| `pnpm astro ...`          | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help`    | Get help using the Astro CLI                     |

## 🌐 Multilingual Support

このサイトは以下のURLで各言語にアクセスできます：

- 英語: `/en/`
- 日本語: `/ja/`
- ルート `/` は自動的に `/en/` にリダイレクト

### ブログ記事の追加

#### 英語記事

`src/content/blog/en/` に `.md` ファイルを作成:

```markdown
---
title: 'Article Title'
description: 'Article description'
pubDate: 'Jan 01 2024'
heroImage: '../../../assets/image.jpg'
---

Content here...
```

#### 日本語記事

`src/content/blog/ja/` に `.md` ファイルを作成:

```markdown
---
title: '記事タイトル'
description: '記事の説明'
pubDate: 'Jan 01 2024'
heroImage: '../../../assets/image.jpg'
---

ここに内容...
```

## 🚀 GitHub Pagesへのデプロイ

このプロジェクトはGitHub Actionsを使用してGitHub Pagesに自動デプロイされます。

### 初回セットアップ

1. **GitHubリポジトリを作成**

2. **`astro.config.mjs` の設定を更新**:

   ```js
   // ユーザー/組織ページの場合 (username.github.io)
   site: 'https://username.github.io'

   // リポジトリページの場合 (username.github.io/repository-name)
   site: 'https://username.github.io/repository-name'
   base: '/repository-name'  // この行も追加
   ```

3. **GitHubリポジトリの設定**:
   - Settings → Pages で **Source** を **GitHub Actions** に設定

4. **コードをpush**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/repository-name.git
   git push -u origin main
   ```

### 自動デプロイ

- `main` ブランチへのpushで自動的にビルド&デプロイが実行されます
- GitHub Actionsのワークフロー: `.github/workflows/deploy.yml`
- デプロイ状況は「Actions」タブで確認できます

### 手動デプロイ

GitHubリポジトリの「Actions」タブから「Deploy to GitHub Pages」ワークフローを手動実行できます。

## 👀 Want to learn more?

- [Astro Documentation](https://docs.astro.build)
- [Astro i18n Guide](https://docs.astro.build/ja/recipes/i18n/)
- [GitHub Pages Documentation](https://docs.github.com/ja/pages)

## 📝 Credit

This theme is based off of the lovely [Bear Blog](https://github.com/HermanMartinus/bearblog/).
