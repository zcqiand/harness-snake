// 教学态——ch20 批量换皮模板（随书仓 lab 约定：不入冻结 tag，不写 src/）。
// 换皮参数只进配置、禁止硬编码进逻辑（口径对齐 src/config/skins.ts 头注释）。

/**
 * 换皮模板工厂：从参数规格生成一个与 src/config/skins.ts 的
 * SkinConfig 同形状的对象。逻辑代码只认这个形状，不认任何具体皮肤。
 *
 * @param {object} spec - skins-batch.json 中的一款皮肤规格
 *   { id, name, rules: { initialSpeedMs, minSpeedMs, accelPerFoodMs }, colors: { 八色 } }
 * @returns {object} SkinConfig 形状的对象
 */
export function makeSkin(spec) {
  return {
    id: spec.id,
    name: spec.name, // 中文显示名
    rules: {
      initialSpeedMs: spec.rules.initialSpeedMs, // 初始 tick 间隔
      minSpeedMs: spec.rules.minSpeedMs, // 加速下限
      accelPerFoodMs: spec.rules.accelPerFoodMs, // 每吃一食物加快的毫秒数
    },
    colors: {
      bg: spec.colors.bg,
      board: spec.colors.board,
      grid: spec.colors.grid,
      snake: spec.colors.snake,
      snakeHead: spec.colors.snakeHead,
      food: spec.colors.food,
      hudAccent: spec.colors.hudAccent,
      rec: spec.colors.rec,
    },
  };
}
