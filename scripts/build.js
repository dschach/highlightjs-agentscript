// Builds the distributable files in dist/ from src/languages/agentscript.js.
//
// The two minified files have the same shapes as the files that the
// Highlight.js CDN build (`node tools/build.js -t cdn`) makes for
// third-party grammars:
//
//   dist/agentscript.min.js     Registers the grammar with the global `hljs`.
//   dist/agentscript.es.min.js  Exports the grammar function as the default.
//
// The build also makes dist/agentscript.cjs for CommonJS `require()`.

import { build } from 'esbuild';
import { mkdir, readFile } from 'node:fs/promises';

const LANGUAGE = 'agentscript';
const entryPoint = `src/languages/${LANGUAGE}.js`;

const hljsPackage = JSON.parse(
  await readFile(
    new URL('../node_modules/highlight.js/package.json', import.meta.url),
    'utf8'
  )
);
const banner = `/*! \`${LANGUAGE}\` grammar compiled for Highlight.js ${hljsPackage.version} */`;

await mkdir('dist', { recursive: true });

const common = {
  entryPoints: [entryPoint],
  bundle: true,
  target: 'es2018',
  legalComments: 'none',
  logLevel: 'info'
};

// Browser script: register the grammar with the global hljs object.
await build({
  ...common,
  outfile: `dist/${LANGUAGE}.min.js`,
  format: 'iife',
  globalName: 'hljsGrammar',
  minify: true,
  // The outer function keeps `hljsGrammar` out of the global scope.
  banner: { js: `${banner}\n(()=>{` },
  footer: {
    js: `hljs.registerLanguage(${JSON.stringify(LANGUAGE)},hljsGrammar.default)})();`
  }
});

// ES module: default export of the grammar function.
await build({
  ...common,
  outfile: `dist/${LANGUAGE}.es.min.js`,
  format: 'esm',
  minify: true,
  banner: { js: banner }
});

// CommonJS: `module.exports` is the grammar function.
await build({
  ...common,
  outfile: `dist/${LANGUAGE}.cjs`,
  format: 'cjs',
  minify: false,
  banner: { js: banner },
  footer: { js: 'module.exports = module.exports.default;' }
});
