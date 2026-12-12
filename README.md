# harness-snake

English | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md)

Companion repo for the book *Harness Engineering: Getting Started with Codex AI Game Development* (xr-know-022) — a publishable H5 mini-game Snake, the template line for the ch20 batch-reskinning pipeline.

| Field | Value |
|---|---|
| Bound chapters | ch8 Game implementation / ch20 Batch reskin production (template line) |
| Tech stack | TypeScript + React 19 + Tailwind 4 + Vite |
| Tests | vitest (all green with no API keys and no network) |
| Status | Skeleton (repo created 2026-11-18; core gameplay to be poured in with the ch8 chapter) |

```bash
npm install --registry=https://registry.npmmirror.com
npm run dev && npm run build && npm test
```

See [CLAUDE.md](CLAUDE.md) for engineering discipline.

## Companion Books and Chapter Mapping

> When this case repo is later adopted by other books, add a new book subsection under this section.

### Book 1: *Harness Engineering: Getting Started with Codex AI Game Development*

- Book: xr-know-022; code blocks in the body text of chapters 8 and 20 carry `source=` anchors bound to this repo
- Companion version: `v0.1.1-20261120` (frozen tag in the registry; the code follows this tag)

| Ch | Chapter title | Source files |
| :--- | :--- | :--- |
| 8 | Snake game | `src/lib/game.ts` + `src/lib/recorder.ts` + `src/ReplayPlayer.tsx` + `src/ReportCard.tsx` + `src/lib/history.ts` + `src/ScoreBook.tsx` + `src/App.tsx` + `src/BoardView.tsx` + `src/Hud.tsx` |
| 20 | Batch reskin production | `src/config/skins.ts` + `src/App.tsx` |
