# AIリマインダー（課題チェックリスト管理アプリ）

学習中の課題やタスクを一覧管理し、完了状況を可視化するシンプルなチェックリストアプリです。

## スクリーンショット

<!-- ここに画像を貼り付けてください -->

## 機能

- **タスク追加** — テキスト入力して Enter または「追加」ボタンで登録
- **完了チェック** — チェックボタンで完了／未完了を切り替え
- **タスク削除** — 行にホバーして表示される × ボタンで削除
- **未完了フィルター** — 「未完了」タブで未完了タスクのみ表示（件数バッジ付き）
- **localStorage 保存** — ページをリロードしてもタスクが消えない

## 技術スタック

| 技術 | バージョン |
|---|---|
| Next.js | 16.2.9 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Vercel | — |

## 使い方

### ローカルで起動

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

### その他のコマンド

```bash
npm run build   # 本番ビルド
npm run lint    # ESLint
```

## 公開 URL

https://task-checklist-five.vercel.app

## GitHub

https://github.com/nobunori47/task-checklist
