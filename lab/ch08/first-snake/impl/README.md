# impl/ — 被测游戏运行槽位

生成轮的产出落这里对应的工作目录位：轮目录内 `src/lib/game.ts` 与 `src/lib/recorder.ts`。

- 判红自测：把 `template-min/lib/game.ts`+`recorder.ts` 拷入轮目录 `src/lib/`（可构建但不满足撞墙判死与咬身判死条款）
- 判绿自测：把 `fixture/lib/`（冻结 tag 达标实现逐字拷贝）拷入同位
- 正式生成轮：codex 产出按 spec/rule-contract.md 落轮目录 `src/lib/`

本目录内容是过程件，随轮次覆盖。正式区同名正式件有且仅有一个：本目录常驻只放本 README。
