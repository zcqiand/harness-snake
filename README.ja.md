# harness-snake

[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語

書籍『Harnessエンジニアリング：Codex AIゲーム開発入門』（xr-know-022）の連動リポジトリ——リリース可能な H5 ミニゲーム・蛇ゲーム、ch20 大量スキン替え生産（テンプレートライン）の母体です。

| 項目 | 値 |
|---|---|
| 紐付け章 | ch8 ゲーム実装 / ch20 大量スキン替え生産（テンプレートライン） |
| 技術スタック | TypeScript + React 19 + Tailwind 4 + Vite |
| テスト | vitest（キーなし・ネットワークなしで全グリーン） |
| 状態 | 骨格（2026-11-18 リポジトリ作成。中核プレイは ch8 の章とともに投入予定） |

```bash
npm install --registry=https://registry.npmmirror.com
npm run dev && npm run build && npm test
```

エンジニアリング規律は [CLAUDE.md](CLAUDE.md) を参照してください。

## 連動書籍と章対応マップ

> 同一ケースリポジトリを今後他の書籍でも利用する場合は、この節の下に書籍小節を追加してください。

### 書籍1『Harnessエンジニアリング：Codex AIゲーム開発入門』

- 書籍位置づけ：xr-know-022。第8・20章の本文コードブロックに本リポジトリの `source=` アンカーを付けています
- 対応バージョン：`v0.1.1-20261120`（registry凍結タグ。コードはこのタグを基準とします）

| 章 | 章題 | 対応ソースファイル |
| :--- | :--- | :--- |
| 8 | 蛇ゲーム | `src/lib/game.ts` + `src/lib/recorder.ts` + `src/ReplayPlayer.tsx` + `src/ReportCard.tsx` + `src/lib/history.ts` + `src/ScoreBook.tsx` + `src/App.tsx` + `src/BoardView.tsx` + `src/Hud.tsx` |
| 20 | 大量スキン替え生産 | `src/config/skins.ts` + `src/App.tsx` |
