# GitHub Pages HTTPS公開用ファイル

このZIPは、既存の中国語読解PWAプロジェクトを GitHub Pages でHTTPS公開するための追加・置換ファイルです。

## 入っているファイル

```text
vite.config.ts
src/app/App.tsx
.github/workflows/deploy.yml
README_GITHUB_PAGES.md
```

## 使い方

1. 既存プロジェクトのルートに、このZIPの中身を上書きコピーします。
2. GitHubでリポジトリを作成します。
3. プロジェクト全体をGitHubへpushします。
4. GitHubリポジトリで `Settings > Pages` を開きます。
5. `Build and deployment > Source` を `GitHub Actions` にします。
6. Actionsが成功したら、以下のURLで公開されます。

```text
https://<your-github-username>.github.io/<repository-name>/
```

## コマンド例

```bash
git init
git add .
git commit -m "deploy chinese reader pwa"
git branch -M main
git remote add origin https://github.com/<your-github-username>/<repository-name>.git
git push -u origin main
```

## 注意

- この構成では React Router を `createHashRouter` にしています。
- URLは `https://.../<repo>/#/analysis/xxx` のように `#/` が入ります。
- IndexedDB保存なので、カード・履歴・ユーザー辞書は端末内に保存されます。
