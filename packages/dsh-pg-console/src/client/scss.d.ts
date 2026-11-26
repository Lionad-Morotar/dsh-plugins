/**
 * The build compiles `.scss` imports to a text module carrying compiled CSS
 * (see `scripts/scss-plugin.mjs`). TypeScript needs the same declaration so
 * `import css from "./styles/index.scss"` stays typed as a string.
 */
declare module "*.scss" {
  const css: string;
  export default css;
}
