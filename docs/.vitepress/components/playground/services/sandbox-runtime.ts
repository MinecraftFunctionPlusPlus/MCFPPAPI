// 限定懒加载入口的导出，避免将 SDK 的 Vue 视口组件和 Three.js 一并带入文本运行器。
import { PlaygroundSessionController } from "@datapack-sandbox/vitepress-playground";

export function createSandboxSession(options: ConstructorParameters<typeof PlaygroundSessionController>[0]) {
  return new PlaygroundSessionController(options);
}
