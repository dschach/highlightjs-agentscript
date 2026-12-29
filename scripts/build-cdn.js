// Makes dist/agentscript.min.js and dist/agentscript.es.min.js with the
// Highlight.js CDN build, the same build that the `extra-build` job in
// .github/workflows/ci.yml runs.
//
// The CDN build is in the Highlight.js repository, not in the npm package. So
// this script clones Highlight.js into node_modules/.cache/highlight.js (the
// first time only), copies src/ into its extra/ folder, runs
// `node tools/build.js -t cdn`, and copies the 2 files back into dist/.
//
// It uses the branch 11-stable, because the main branch of Highlight.js removed
// tools/build.js and the extra/ folder.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const LANGUAGE = 'agentscript';
const HLJS_BRANCH = '11-stable';
const HLJS_DIR = 'node_modules/.cache/highlight.js';
const EXTRA_DIR = `${HLJS_DIR}/extra/highlightjs-${LANGUAGE}`;
const FILES = [`${LANGUAGE}.min.js`, `${LANGUAGE}.es.min.js`];

/**
 * Runs a command and shows its output.
 *
 * @param {string} command
 * @param {string[]} args
 * @param {string} [cwd]
 */
function run(command, args, cwd) {
	console.log(`> ${command} ${args.join(' ')}`);
	execFileSync(command, args, { cwd, stdio: 'inherit' });
}

if (existsSync(HLJS_DIR)) {
	// Use the latest commit of the branch, as the CI job does. An older clone can be
	// on another branch, so get this branch by name.
	run('git', ['fetch', '--depth', '1', '--quiet', 'origin', HLJS_BRANCH], HLJS_DIR);
	run('git', ['checkout', '--force', '--quiet', 'FETCH_HEAD'], HLJS_DIR);
} else {
	run('git', ['clone', '--depth', '1', '--branch', HLJS_BRANCH, '--quiet', 'https://github.com/highlightjs/highlight.js.git', HLJS_DIR]);
}
run('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel', 'error'], HLJS_DIR);

rmSync(EXTRA_DIR, { recursive: true, force: true });
mkdirSync(EXTRA_DIR, { recursive: true });
cpSync('src', `${EXTRA_DIR}/src`, { recursive: true });

run('node', ['tools/build.js', '-t', 'cdn'], HLJS_DIR);

mkdirSync('dist', { recursive: true });
for (const file of FILES) {
	cpSync(`${EXTRA_DIR}/dist/${file}`, `dist/${file}`);
	console.log(`Wrote dist/${file}`);
}
