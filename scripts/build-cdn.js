// Makes dist/agentscript.min.js and dist/agentscript.es.min.js with the
// Highlight.js CDN build.
//
//   npm run build:cdn             Builds with the latest Highlight.js release, and
//                                 writes the 2 files to dist/.
//   npm run build:cdn -- --check  Writes nothing. Fails if the 2 files in dist/ do
//                                 not match src/. The CI and release jobs run this.
//
// The first line of each file names the Highlight.js version that made it. The
// check builds with that version, not with the latest one, so a new Highlight.js
// release cannot make the check fail.
//
// The CDN build is in the Highlight.js repository, not in the npm package. So
// this script gets the release in node_modules/.cache/highlight.js, copies src/
// into its extra/ folder, and runs `node tools/build.js -t cdn`.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

const LANGUAGE = 'agentscript';
const HLJS_URL = 'https://github.com/highlightjs/highlight.js.git';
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

/**
 * Gets the latest Highlight.js release from its version tags. Prereleases do not
 * count.
 *
 * @returns {string}
 */
function latestVersion() {
	const tags = execFileSync('git', ['ls-remote', '--tags', '--refs', HLJS_URL], { encoding: 'utf8' });
	const versions = [...tags.matchAll(/refs\/tags\/(\d+\.\d+\.\d+)$/gm)].map((match) => match[1]);
	if (versions.length === 0) throw new Error('Found no Highlight.js release.');
	return versions.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1);
}

/**
 * Gets the Highlight.js version that the first line of a file in dist/ names.
 *
 * @param {string} file
 * @returns {string}
 */
function committedVersion(file) {
	const version = /^\/\*!.* compiled for Highlight\.js (\d+\.\d+\.\d+) \*\/\n/.exec(readFileSync(`dist/${file}`, 'utf8'))?.[1];
	if (!version) throw new Error(`The first line of dist/${file} does not name a Highlight.js release.`);
	return version;
}

const check = process.argv.includes('--check');
const version = check ? committedVersion(FILES[0]) : latestVersion();
console.log(`Highlight.js ${version}`);

if (!existsSync(`${HLJS_DIR}/.git`)) {
	mkdirSync(HLJS_DIR, { recursive: true });
	run('git', ['init', '--quiet'], HLJS_DIR);
}
run('git', ['fetch', '--depth', '1', '--quiet', HLJS_URL, `refs/tags/${version}`], HLJS_DIR);
run('git', ['checkout', '--detach', '--force', '--quiet', 'FETCH_HEAD'], HLJS_DIR);
run('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel', 'error'], HLJS_DIR);

rmSync(EXTRA_DIR, { recursive: true, force: true });
mkdirSync(EXTRA_DIR, { recursive: true });
cpSync('src', `${EXTRA_DIR}/src`, { recursive: true });

run('node', ['tools/build.js', '-t', 'cdn'], HLJS_DIR);

if (check) {
	const old = FILES.filter((file) => !readFileSync(`${EXTRA_DIR}/dist/${file}`).equals(readFileSync(`dist/${file}`)));
	for (const file of old) {
		console.error(`dist/${file} does not match src/. Run "npm run build:cdn" and commit dist/.`);
	}
	if (old.length > 0) process.exit(1);
	console.log('The minified files match src/.');
} else {
	mkdirSync('dist', { recursive: true });
	for (const file of FILES) {
		cpSync(`${EXTRA_DIR}/dist/${file}`, `dist/${file}`);
		console.log(`Wrote dist/${file}`);
	}
}
