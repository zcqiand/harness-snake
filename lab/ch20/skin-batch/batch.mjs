// 教学态——ch20 批量换皮产线 runner（随书仓 lab 约定：不入冻结 tag，不碰 src/）。
// 用法：从仓根执行 `node lab/ch20/skin-batch/batch.mjs`。零第三方依赖。
// 判定口径对齐第 6 章：只看红绿，逐行 [PASS]/[FAIL]，末尾统计行。

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { makeSkin } from "./skin-template.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..", "..");

// ---------- 通用工具 ----------

/** 简单亮度：Rec.601 加权（0-255）。教学态用最朴素的可读性代理指标。 */
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 0xff;
  const g = (n >> 8) & 0xff;
  const b = n & 0xff;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const COLOR_KEYS = ["bg", "board", "grid", "snake", "snakeHead", "food", "hudAccent", "rec"];
const CONTRAST_MIN = 60; // 亮度差阈值：snake/snakeHead/food 对 board 必须拉开

/**
 * tick 间隔复算——与 src/config/skins.ts 的 tickIntervalMs 同式
 * （tickIntervalMs = max(minSpeedMs, initialSpeedMs − foods × accelPerFoodMs)，foods = score / FOOD_POINTS，
 * FOOD_POINTS = 10，取自 src/lib/game.ts），教学态独立复算，不 import src。
 */
function tickIntervalMsRaw(rules, score) {
  const foods = score / 10; // FOOD_POINTS = 10
  return rules.initialSpeedMs - foods * rules.accelPerFoodMs;
}

// ---------- 三道检查 ----------

function checkSpec(skin) {
  const r = skin.rules;
  const inRange = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
  if (!inRange(r.initialSpeedMs, 140, 200)) return `initialSpeedMs=${r.initialSpeedMs} 越界 [140,200]`;
  if (!inRange(r.minSpeedMs, 50, 100)) return `minSpeedMs=${r.minSpeedMs} 越界 [50,100]`;
  if (!inRange(r.accelPerFoodMs, 1, 5)) return `accelPerFoodMs=${r.accelPerFoodMs} 越界 [1,5]`;
  if (r.initialSpeedMs <= r.minSpeedMs) return "initialSpeedMs 未大于 minSpeedMs";
  if (r.accelPerFoodMs <= 0) return "accelPerFoodMs 非正";
  return null;
}

function checkColors(skin) {
  const c = skin.colors;
  const missing = COLOR_KEYS.filter((k) => !(k in c));
  if (missing.length > 0) return `八色缺 ${missing.join(",")}`;
  const badHex = COLOR_KEYS.filter((k) => !HEX_RE.test(c[k]));
  if (badHex.length > 0) return `hex 格式非法 ${badHex.join(",")}`;
  const boardL = luminance(c.board);
  const low = COLOR_KEYS.filter((k) => k === "snake" || k === "snakeHead" || k === "food")
    .filter((k) => Math.abs(luminance(c[k]) - boardL) < CONTRAST_MIN);
  if (low.length > 0) return `对 board 亮度差 <${CONTRAST_MIN} ${low.join(",")}`;
  return null;
}

function checkSpeedCurve(skin) {
  const r = skin.rules;
  const points = [0, 100, 300].map((score) => ({ score, raw: tickIntervalMsRaw(r, score) }));
  for (let i = 1; i < points.length; i++) {
    if (points[i].raw > points[i - 1].raw) return `曲线在 score=${points[i].score} 处回升（不单调不增）`;
  }
  const pierced = points.filter((p) => p.raw < r.minSpeedMs);
  if (pierced.length > 0) {
    return `抽查段穿底 score=${pierced.map((p) => `${p.score}(raw=${p.raw})`).join(",")} min=${r.minSpeedMs}`;
  }
  return null;
}

// ---------- 主流程 ----------

const t0 = performance.now();
const batchPath = path.join(here, "skins-batch.json");
const batch = JSON.parse(readFileSync(batchPath, "utf8"));
const specs = batch.skins;
console.log(`[batch] load ok skins=${specs.length} from ${path.relative(repoRoot, batchPath)}`);

const generated = [];
let passCount = 0;

for (const spec of specs) {
  const tSkin = performance.now();
  const skin = makeSkin(spec);
  const r1 = checkSpec(skin);
  const r2 = checkColors(skin);
  const r3 = checkSpeedCurve(skin);
  console.log(`[skin ${skin.id} ${skin.name}]`);
  console.log(`  [${r1 ? "FAIL" : "PASS"}] 参数规约: ${r1 ?? `三值在界 initial=${skin.rules.initialSpeedMs} min=${skin.rules.minSpeedMs} accel=${skin.rules.accelPerFoodMs}`}`);
  console.log(`  [${r2 ? "FAIL" : "PASS"}] 颜色面: ${r2 ?? "八色齐全 hex 合法 snake/snakeHead/food 对 board 亮度差≥" + CONTRAST_MIN}`);
  console.log(`  [${r3 ? "FAIL" : "PASS"}] 速度曲线抽查: ${r3 ?? [0, 100, 300].map((s) => `${s}→${Math.max(skin.rules.minSpeedMs, tickIntervalMsRaw(skin.rules, s))}ms`).join(" / ")}`);
  const ok = !r1 && !r2 && !r3;
  if (ok) passCount++;
  const elapsed = performance.now() - tSkin;
  console.log(`  [time] ${skin.id} ${elapsed.toFixed(1)}ms ${ok ? "ok" : "rejected"}`);
  if (ok) generated.push(skin);
}

console.log(`batch summary: skins=${specs.length} pass=${passCount} fail=${specs.length - passCount} elapsed=${Math.round(performance.now() - t0)}ms`);

// ---------- 教学预览生成（只落 lab，不进 src） ----------

const previewPath = path.join(here, "generated-skins.preview.ts");
const header = `// 教学态预览，未写入 src/config/skins.ts。由 lab/ch20/skin-batch/batch.mjs 生成，仅供阅读对照。
`;
const body = generated
  .map((s) => `// ${s.name}（${s.id}）\n${JSON.stringify(s, null, 2).replace(/"([^"]+)":/g, "$1:")}`)
  .join("\n\n");
writeFileSync(previewPath, header + "export const BATCH_PREVIEW = [\n" + body.split("\n").map((l) => (l ? "  " + l : l)).join("\n") + "\n];\n", "utf8");
console.log(`[batch] preview written ${path.relative(repoRoot, previewPath)} skins=${generated.length}`);

// ---------- 共同闸门：仓回归（src 零改动） ----------
// 沿 ch18/ch19 判例：收集限定 src（npm run test -- src），裸跑会卷入 lab 过程区残件。

const tReg = performance.now();
const reg = spawnSync("npm", ["run", "test", "--", "src"], {
  cwd: repoRoot,
  encoding: "utf8",
  shell: true,
});
const out = ((reg.stdout ?? "") + (reg.stderr ?? "")).replace(
  // eslint-disable-next-line no-control-regex
  /[\u001b\u009b][[0-9;]*[a-zA-Z]/g,
  "",
);
const statLines = out
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => /^(Test Files|Tests)\s/.test(l));
for (const l of statLines) console.log(`[regression] ${l}`);
console.log(`[regression] exit=${reg.status} ${Math.round(performance.now() - tReg)}ms`);
const allGreen = reg.status === 0;
console.log(`regression: all_green=${allGreen}`);

process.exit(allGreen ? 0 : 1);
