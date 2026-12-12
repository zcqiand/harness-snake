# harness-snake

[English](README.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [日本語](README.ja.md)

書《Harness 工程：Codex 智慧遊戲開發入門》（xr-know-022）配套倉——可上架 H5 小遊戲貪吃蛇，ch20 批次換皮模板線。

| 欄位 | 值 |
|---|---|
| 繫結章節 | ch8 遊戲實現 / ch20 批次換皮生產（模板線） |
| 技術棧 | TypeScript + React 19 + Tailwind 4 + Vite |
| 測試 | vitest（無 Key 無網全綠） |
| 狀態 | 骨架（2026-11-18 建倉；核心玩法隨 ch8 章節灌入） |

```bash
npm install --registry=https://registry.npmmirror.com
npm run dev && npm run build && npm test
```

工程紀律見 [CLAUDE.md](CLAUDE.md)。

## 配套書籍及章節對映

> 同一案例倉後續接入其他書籍時，在此節下新增書籍小節。

### 書一《Harness 工程：Codex 智慧遊戲開發入門》

- 書稿定位：xr-know-022，第 8、20 章正文程式碼塊掛本倉 `source=` 錨點
- 配套版本：`v0.1.1-20261120`（registry 凍結 tag，程式碼以此為準）

| 章 | 章題 | 對應原始檔 |
| :--- | :--- | :--- |
| 8 | 貪吃蛇遊戲 | `src/lib/game.ts` + `src/lib/recorder.ts` + `src/ReplayPlayer.tsx` + `src/ReportCard.tsx` + `src/lib/history.ts` + `src/ScoreBook.tsx` + `src/App.tsx` + `src/BoardView.tsx` + `src/Hud.tsx` |
| 20 | 批次換皮生產 | `src/config/skins.ts` + `src/App.tsx` |

