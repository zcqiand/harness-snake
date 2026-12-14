import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // lab/ 是书稿判题夹具（judge 测试由 run_closedloop.py 现场组装 impl 才可跑），
    // 不属于本仓测试面；默认排除（node_modules 等）保留。
    exclude: [...configDefaults.exclude, "lab/**"],
  },
});
