# web Agent Guide

このファイルは `web/` 配下専用のルールを定義する。

## 1. 技術スタック前提

- Next.js（TypeScript、`strict` モード）
- レンダリング: `output: 'export'` による静的出力 → CSR（SPA）
- パッケージマネージャー: pnpm
- データ取得: React Query / TanStack Query（Query Key は feature 単位）
- 地図: react-leaflet（CSR 向け）
- Lint: ESLint v9 + `@typescript-eslint`
- Format: Biome（リポジトリルートの `biome.jsonc` で一元管理。linterは無効化しESLintと担当を分離）
- Test: Vitest

## 2. 実装ルール

- 画面固有処理は `features/` に集約する
- API 通信は `lib/api/` に集約し、コンポーネントから直接 `fetch` を乱立させない
- 共通型は `types/` または各 feature 内に置き、重複定義を避ける
- 共通 UI は `components/ui/`、業務 UI は `components/logs/` など用途別に分ける
- 認証判定は UI 側で一元管理し、未認証時は `/login` へ遷移する

## 3. コーディング規約

- `any` 禁止（必要時は理由コメント必須）
- すべての公開関数で戻り値型を明示する
- 型のみ import は `import type` を使う
- ネストは3階層以下（早期 return で浅くする）
- SSR 前提機能（`getServerSideProps` 相当）は使用しない

### useEffect の使用制限

- `src/` と `tests/` では `useEffect` の直接使用を ESLint で禁止する。
- 派生値はレンダー中に計算し、ユーザー操作はイベントハンドラー、データ取得は TanStack Query で扱う。
- 表示時の画面遷移は `ClientRedirect`、認証更新タイマーは `useAutoRefresh` に集約する。
- 新たに外部同期が必要な場合は用途を限定したフックかコンポーネントを作り、必要なファイルだけを `eslint.config.js` の例外に追加する。

## 4. チェックコマンド

- `pnpm lint`
- `pnpm build`
- `pnpm test`

## 5. 関連仕様

- 詳細仕様: `web/.claude/rules/instruction.md`
- コマンド辞書: [CLAUDE.md](../CLAUDE.md) の「コマンド」節
- タグ辞書: `.claude/rules/tags.md`
