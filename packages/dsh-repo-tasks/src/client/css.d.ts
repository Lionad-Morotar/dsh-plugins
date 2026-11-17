/**
 * Stylesheets are imported as text.
 *
 * `scripts/css-plugin.mjs` resolves `.css` imports to a module whose default
 * export is the minified stylesheet string, so the declaration has to say so;
 * without it the import is a module-not-found error for the checker.
 */
declare module "*.css" {
  const css: string;
  export default css;
}
