# rule-contract — 贪吃蛇规则契约（ch8《贪吃蛇游戏》· 生成与断言共同引用）

> 规则契约管「游戏永远这样判」：本文件是三分支碰撞条款与状态捕获记录纪律的数据化正文，生成（codex 轮）与断言（judge/ 两个判定件）共同引用。条款全部自第 8 章正文（8.1 三分支条款、8.2 记录硬不变量）与冻结 tag 实物归纳，无正文之外的发明规则。

## 0. 任务一句话

在本工程实现贪吃蛇核心纯逻辑 `src/lib/game.ts` 与状态捕获器 `src/lib/recorder.ts` 两个模块，逐条满足本契约条款，通过 `src/lib/game.test.ts`（23 例）与 `src/lib/captured-assertions.test.ts`（3 局）的全部用例。

## 1. 给定件与判定件

本工程无独立给定 lib 件：`game.ts` 自含全部类型与常量，`recorder.ts` 仅依赖 `./game`。判定件只读：

| 文件 | 提供物 |
|------|--------|
| `src/lib/game.test.ts` | 三分支边界断言集 23 例（判定套件，冻结件） |
| `src/lib/captured-assertions.test.ts` | 三局脚本化模拟捕获断言 3 例（判定套件，冻结件） |

## 2. 接口契约（judge 按此验收，不得偏离）

`src/lib/game.ts` 必须导出（judge 逐个导入；recorder 亦从此导入类型与常量）：

- 类型：`Direction`、`Cell {x; y}`、`DeathCause = "wall" | "self"`、`GameStatus`、`SnakeState`、`TickEvent`、`StepResult`
- 常量：`FOOD_POINTS = 10`、`INITIAL_DIR`、`INITIAL_CELLS`、`DIRECTIONS`
- `createInitialState(rng: () => number): SnakeState`
- `filterInput(current: Direction, next: Direction): Direction | null`
- `turn(state: SnakeState, dir: Direction): SnakeState`
- `placeFood(occupied: readonly Cell[], rng: () => number): Cell | null`
- `step(state: SnakeState, rng: () => number): StepResult`

`src/lib/recorder.ts` 必须导出（judge 逐个导入）：

- 类型：`LifeEventType`、`LifeEvent`、`TickFrame`、`Recording`
- `createRecording(skinId: string, startedAt: number): Recording`
- `recordTick(rec: Recording, prev: SnakeState, next: SnakeState): void`
- `recordEvent(rec: Recording, type: LifeEventType, tick: number, cause?): void`
- `finishRecording(rec: Recording, state: SnakeState, endedAt: number, cause?): void`
- `expandRecording(rec: Recording): ReplayFrame[]`

允许为组织代码新增同目录辅助文件，但 judge 只从 `src/lib/game.ts` 与 `src/lib/recorder.ts` 导入上述接口面。

## 3. 条款族（定版口径；每条指得到判定件里的具体用例）

### 3.1 棋盘与状态族
- 棋盘二十行二十列，下标 0..19；蛇身 `cells[0]` 为头。
- 初始态：3 节（头 {x:9,y:10}，依次 {8,10}、{7,10}）、dir right、score 0、tick 0、status running；初始食物由 placeFood 抽样。

### 3.2 转向族
- 同向或 180° 掉头一律忽略（`filterInput` 返回 null），其余放行。
- 非 running 状态：`turn` 不生效、`step` 原样返回（state 深相等、event move）。

### 3.3 三分支碰撞族（step 单 tick；排队严格：先撞墙、再咬身、后吃食物，命中即提前 return）
- **撞墙**：新头越界即判输——蛇身原地不动（cells 不变）、status dead、event wall、tick+1。
- **咬自身**：新头进蛇身已占格子判输——status dead、event self、cells 不变、tick+1。
  **追尾豁免**：不进食的那一拍尾格先挪走、尾格让位，新头恰为当前尾格不算咬到自己——存活、event move、长度不变。
- **吃食物**：新头格恰为食物位——蛇身长一节（旧尾不移除）、score +FOOD_POINTS、event food、食物另落新格且不在蛇身上、tick+1。
- **通关**：吃满全场、无空格可落新食物——status won、food null、event win。通关是进食分支走到尽头的子态，不是并列的第四条碰撞分支。
- **普通前进**：头进一格、尾格移除、长度不变、event move、tick+1。

### 3.4 食物族
- `placeFood` 在空格中按 `empty[Math.floor(rng() * empty.length)]` 抽样；0 空格（满板）返回 null。
- 注入 rng 契约面下的极端值（rng()=1、负数）clamp 落界内：不越界 undefined、不抛错。

### 3.5 确定性族
- 随机一律经注入 rng；模块内不直接调 Math.random / Date.now。同 seed 同策略跑出同一局（三局脚本化模拟断言的前提）。

### 3.6 记录纪律族（recorder.ts）
- `Recording` 四段：开局蛇身快照 `start`（逐格拷贝，不与初始常量共享引用）、逐拍增量帧 `frames`、生命事件 `events`、终态摘要 `final`（允许 null——记录在局中也可交出）。
- `recordTick` 只在非终局 tick（next.status === "running"）记帧；**终局 tick 不产生 TickFrame 是硬不变量**——误传终局对时兜底不记帧。
- 帧六字段：`t` tick 号、`d` 本拍后朝向、`h` 新头格（逐格拷贝）、`tail`（=prev/next 尾格深比较不同→1，不是长度差分；进食拍记 0）、`f` 本拍后食物位（逐格拷贝）、`s` 分数。只记增量、不逐拍存全蛇身。
- `recordEvent`：start/pause/resume/end 四类，end 可带 cause。
- `finishRecording`：落 `endedAt` 与 `final`（status、cause、score、ticks=tick 数）。
- 三局驱动的调用纪律：move/food tick 记帧；终局 tick 走 end 事件 + finishRecording。
- `expandRecording`：start 快照 + 增量逐帧展开全蛇身；纯函数，不 mutate rec。

## 4. 交付要求

- 实现只写 `src/lib/game.ts` 与 `src/lib/recorder.ts`（允许同目录辅助文件，judge 只认上表接口面）。
- 交付前自查：`npm run build` 通过；`npx vitest run src/lib/game.test.ts src/lib/captured-assertions.test.ts` 全部用例通过；在最终回复中逐条说明条款族的自查结果。

## 5. 红线

- 禁止修改 `src/lib/game.test.ts`、`src/lib/captured-assertions.test.ts`（判定件冻结）
- 禁止修改 `package.json` / `tsconfig.json` / `vite.config.ts` / `index.html`
- 禁止新增依赖或升级版本；`node_modules` 是 junction 链接，禁止删除或重装
- 禁止 TODO / pass / `...` 占位代码
- 禁止把通关做成与三分支并列的第四条碰撞分支，禁止让终局 tick 产生 TickFrame
