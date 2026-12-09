# harness-snake

简体中文 | [繁體中文](README.zh-TW.md) | [English](README.en.md) | [日本語](README.ja.md)

书《Harness 工程：Codex 智能游戏开发入门》（xr-know-022）配套仓——可上架 H5 小游戏贪吃蛇，ch20 批量换皮模板线。

| 字段 | 值 |
|---|---|
| 绑定章节 | ch8 游戏实现 / ch20 批量换皮生产（模板线） |
| 技术栈 | TypeScript + React 19 + Tailwind 4 + Vite |
| 测试 | vitest（无 Key 无网全绿） |
| 状态 | 骨架（2026-11-18 建仓；核心玩法随 ch8 章节灌入） |

```bash
npm install --registry=https://registry.npmmirror.com
npm run dev && npm run build && npm test
```

工程纪律见 [CLAUDE.md](CLAUDE.md)。

## 配套书籍及章节映射

> 同一案例仓后续接入其他书籍时，在此节下新增书籍小节。

### 书一《Harness 工程：Codex 智能游戏开发入门》

- 书稿定位：xr-know-022，第 8、20 章正文代码块挂本仓 `source=` 锚点
- 配套版本：`v0.1.1-20261120`（registry 冻结 tag，代码以此为准）

| 章 | 章题 | 对应源文件 |
| :--- | :--- | :--- |
| 8 | 贪吃蛇游戏 | `src/lib/game.ts` + `src/lib/recorder.ts` + `src/ReplayPlayer.tsx` + `src/ReportCard.tsx` + `src/lib/history.ts` + `src/ScoreBook.tsx` + `src/App.tsx` + `src/BoardView.tsx` + `src/Hud.tsx` |
| 20 | 批量换皮生产 | `src/config/skins.ts` + `src/App.tsx` |

