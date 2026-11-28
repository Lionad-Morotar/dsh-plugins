/**
 * Compile `.scss` imports to text modules carrying plain CSS.
 *
 * The plugin exists because of where the stylesheet has to end up: inside
 * `lib/client.js`, which a profile install serves without a build step and
 * without a sibling `.css` file. esbuild can bundle CSS, but it emits a separate
 * output file and rewrites class names; the console wants one readable
 * stylesheet string that `styles.ts` installs once per document.
 *
 * Both `build.mjs` and `preview.mjs` bundle a tree that imports SCSS, so the
 * plugin lives in one place instead of being spelled twice.
 *
 * The compile is deliberately the modern Sass API with `style: "compressed"`:
 * the source keeps its comments and nesting, the shipped string does not.
 */
import * as sass from "sass";
import { dirname, isAbsolute, resolve } from "node:path";

/**
 * An esbuild plugin that resolves `.scss` to its compiled CSS as a default
 * export.
 * @returns the esbuild plugin object.
 */
export function scssTextPlugin() {
  return {
    name: "scss-text",
    setup(build) {
      build.onResolve({ filter: /\.scss$/ }, args => {
        const base = args.resolveDir === "" ? dirname(args.importer) : args.resolveDir;
        return {
          path: isAbsolute(args.path) ? args.path : resolve(base, args.path),
          namespace: "scss-text",
        };
      });
      build.onLoad({ filter: /.*/, namespace: "scss-text" }, args => {
        const result = sass.compile(args.path, {
          style: "compressed",
          sourceMap: false,
          // `@use` wins in this package, but vendored partials may still load a
          // legacy `@import`; the deprecation is noise here, not a defect.
          silenceDeprecations: ["import"],
        });
        return {
          contents: `export default ${JSON.stringify(result.css)};`,
          loader: "js",
        };
      });
    },
  };
}
