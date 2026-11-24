# 项目规约（AGENTS.md · 生成轮模板）

## 项目目标
按本目录 spec/rule-contract.md 的规则契约实现贪吃蛇核心逻辑 src/lib/game.ts 与状态捕获器 src/lib/recorder.ts 并通过判定套件。完整契约见 spec/rule-contract.md——动手前先完整读一遍，三分支碰撞条款、记录纪律与接口面以它为准。契约中写作 src/lib/game.ts 与 src/lib/recorder.ts 的实现位起点是判红模板，由你从零重写。

## 技术栈与版本
TypeScript ~5.8.3 / Vite ^6.3.5 / vitest ^3.2.4 / Node >=24（唯一口径 = 仓根 version-lock.json，2026-11-20 冻结，禁止升级或新增依赖；node_modules 是 junction 链接，禁止删除或重装）。本章被测对象是纯逻辑模块，不涉及 UI 框架。

## 目录与命名约定
引擎实现写在 src/lib/game.ts，捕获器实现写在 src/lib/recorder.ts（judge 只认这两位的导出接口面）；src/lib/ 下 game.test.ts / captured-assertions.test.ts 是判定件，只读；不要另建目录存放产物与日志。

## 红线（禁止事项）
- 不改 src/lib/ 下 game.test.ts、captured-assertions.test.ts 任何一行
- 不改 package.json / tsconfig.json / vite.config.ts / index.html
- 不新增依赖、不升级版本
- 不用 TODO / pass / ... 占位代码

## 验收标准
1. npm run build 通过（tsc strict + vite build）
2. npx vitest run src/lib/game.test.ts src/lib/captured-assertions.test.ts 全部用例通过（判定件 23+3 共 26 条全绿）
交付前逐条自查三分支碰撞条款、食物族与记录纪律族，并在最终回复中说明每条结果。
