# ch8 闭环工程（first-snake）

书 xr-know-022 第 8 章《贪吃蛇游戏》的实测工程：读者亲手跑通 规则契约→生成→按捕获数据断言→证据 全闭环。被测对象 = 贪吃蛇核心纯逻辑 `src/lib/game.ts` + 状态捕获器 `src/lib/recorder.ts`（纯逻辑双模块，非 UI 页面，无给定 lib 件——game.ts 自含、recorder 仅依赖 ./game；版本以本仓 `version-lock.json` 为唯一口径，仓侧冻结 tag `v0.1.1-20261120`）。

## 目录

```
first-snake/
├── README.md                    本文件
├── run_closedloop.py            闭环生成轮 runner（沿第 7/6 章同一条链，语义零新增）
├── spec/rule-contract.md        规则契约（三分支碰撞+记录纪律条款正文；生成与断言共同引用）
├── spec/AGENTS.round.md         生成轮 AGENTS.md 模板（五节骨架与第 5/6/7 章一致）
├── judge/game.test.ts           判定件一 = 三分支边界断言集 23 例（冻结 tag 逐字拷贝，不得修改）
├── judge/captured-assertions.test.ts 判定件二 = 三局脚本化模拟捕获断言 3 例（同上）
├── fixture/lib/game.ts+recorder.ts   手写达标实现（= 冻结 tag 逐字拷贝，判绿自测专用，不冒充 codex 生成物）
├── template-min/lib/game.ts     判红自测模板（可构建；两处带注释改坏点=撞墙判死移除+咬身判死移除）
├── template-min/lib/recorder.ts 冻结 tag 逐字拷贝（判红向只坏 game.ts，隔离变量）
├── impl/                        被测游戏运行槽位（生成轮产出落这里）
├── evidence/                    生成轮回执（run-rN.json）
└── _work/selftest/              判红绿两向自测回执
```

## judge 冻结契约

`judge/` 两件是冻结 tag `v0.1.1-20261120` 的 `src/lib/game.test.ts`（23 例）与 `src/lib/captured-assertions.test.ts`（3 局）**逐字拷贝**，实验冻结件，被测方不得修改。生成轮工作目录把它们拷到 `src/lib/` 同名位，相对导入 `./game`/`./recorder` 即指向轮实现位。

## 三级判定映射（ch8 与 ch7 的判定差异仅判定的范围，口径同源）

三级与第 7 章同口径，判定件从一件扩为两件（26 例）：

1. ①构建/渲染：`npm run build` 通过 且 断言套件可收集（无 collection error）
2. ②接口/结构：断言套件可收集（模块导入与导出面成立——缺导出会在收集期红）
3. ③行为断言：26 条用例全绿；轮次通过 = ③全绿

classify 口径与第 6/7 章同源：③全绿=通过；收集失败=②接口/结构不匹配；构建失败=①；其余=③未全绿。

## 清单8-7 回归跑法（src 范围）

本章工程开在仓的 lab/ch08/ 下：仓根裸跑测试器不加范围限定会把 lab/ 过程件扫进来（本工程 judge 主本 `./game` 在 lab 位不可解析 → 收集期失败假象）。回归一律以 src 范围为准：`npx vitest run src`（或单件 `npx vitest run src/lib/captured-assertions.test.ts`）；构建检查 `npm run build`。

## 先红后绿两向自测（dry-run，零 codex，回执在 _work/selftest/）

```
# 判红向：template-min（撞墙判死+咬身判死被移除的判红模板）入槽 → build 过、按条款逐条转红
python run_closedloop.py -n 1 --dry-run
# 判绿向：fixture（冻结达标实现）入槽 → build 过、26/26 全绿
# （绿向由 _work/selftest/ 内自测脚本组装独立轮目录实测，不走 runner 起点模板位）
```
