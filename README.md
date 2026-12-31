![](https://raw.githubusercontent.com/dschach/highlightjs-agentscript/main/assets/salesforce_platform.png)

# Agent Script for Highlight.js

[![NPM](https://nodei.co/npm/highlightjs-agentscript.png)](https://www.npmjs.com/package/highlightjs-agentscript)

![Salesforce Version](https://img.shields.io/badge/Winter_27-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20Release)
![Salesforce API](https://img.shields.io/badge/68.0-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20API)
[![npm version](https://img.shields.io/npm/v/highlightjs-agentscript)](https://www.npmjs.com/package/highlightjs-agentscript)
[![npm downloads](https://img.shields.io/npm/dt/highlightjs-agentscript)](https://www.npmjs.com/package/highlightjs-agentscript)
![install size](https://badgen.net/packagephobia/install/highlightjs-agentscript)
[![License](https://img.shields.io/github/license/dschach/highlightjs-agentscript)](https://github.com/dschach/highlightjs-agentscript/blob/main/LICENSE)
[![CDN download](https://badgen.net/badge/jsDelivr/download/blue?icon=jsdelivr)](https://cdn.jsdelivr.net/npm/highlightjs-agentscript/dist/agentscript.min.js)

<!-- [![jsDelivr CDN downloads](https://badgen.net/jsdelivr/hits/gh/dschach/highlightjs-agentscript?label=jsDelivr+CDN&color=purple)](https://www.jsdelivr.com/package/gh/dschach/highlightjs-agentscript) -->

[![open issues](https://badgen.net/github/open-issues/dschach/highlightjs-agentscript?label=issues)](https://github.com/dschach/highlightjs-agentscript/issues)

A [Highlight.js](https://highlightjs.org/) language definition for [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html), the Salesforce language for building Agentforce agents (`.agent` files).

## What's Agent Script?

Agent Script is the language for building agents in Agentforce Builder. Script combines the flexibility of natural language instructions for handling conversational tasks with the reliability of programmatic expressions for handling business rules. [[What's Agent Script?](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html#whats-agent-script)]

The grammar follows the Agent Script documentation from Salesforce. It highlights:

- Top-level blocks (`system`, `config`, `variables`, `knowledge`, `language`, and others) and named blocks (`start_agent`, `subagent`, its old name `topic`, `connected_subagent`, `connection`, `modality`, `orchestrator`, `workflow`, its `step`, and `trigger`). `connection`, `orchestrator`, `workflow`, and `trigger` can also have no name.
- Property keys, strings, numbers, `True`, `False`, `None`, `empty`, and `#` comments. A `#` in prompt text is text, not a comment, because Agent Script sends it to the LLM.
- Variable declarations with `mutable`, `linked`, and types such as `string`, `number`, `list`, and `list[object]`.
- Logic instructions after `->`: `if`, `else if`, `else`, `run`, `with`, `set`, `transition to`, `available when`, `when`, `ask for`, `say`, `escalate`, `end_session`, `render`, `show_and_return`, and the comparison, logical, and arithmetic operators.
- Resource references such as `@variables.order_id`, `@actions.get_order`, `@utils.transition`, and `@system_variables.user_input`.
- Prompt instructions and multiline strings that start with `|`, with `{!...}` expressions inside them.
- The slot-fill token `...` and the built-in functions `len`, `max`, `min`, `to_json`, `json_path`, and `concat`.

The language name is `agentscript`. The aliases are `agent-script`, `agent`, and `aiforce`. The alias `agent` matches the file extension.

## Demo

The screenshot was captured from a webpage using `agentscript.min.js` from the `dist` folder and the main `highlight.min.js` library.
(Code is from [Agent Script Recipes](https://developer.salesforce.com/sample-apps/agent-script-recipes))
![Demo](https://raw.githubusercontent.com/dschach/highlightjs-agentscript/main/assets/AgentscriptHighlighting.png)

## Requirements

- Highlight.js 11, from version 11.3.0. See [Highlight.js compatibility](#highlightjs-compatibility).
- A JavaScript engine with regular expression lookbehind. The grammar uses lookbehind to find keys, types, and prompt markers at the start of a line. Safari supports lookbehind from version 16.4.

## Highlight.js compatibility

| `highlightjs-agentscript` | Highlight.js |
| ------------------------- | ------------ |
| Versions 0 and 1          | Version 11   |

Version 2 of `highlightjs-agentscript` will be compatible with version 12 of Highlight.js, when version 12 is released.

### Prepare for Highlight.js 12

Highlight.js 12 will remove language auto-detection. `highlightAuto` will no longer exist, and `highlightAll` will not highlight a block that has no language. You can make these changes now, because they also work with version 11:

- Add the language to each code block: `<pre><code class="language-agentscript">`.
- Replace `hljs.highlightAuto(code)` with `hljs.highlight(code, { language: "agentscript" })`.

If every block without a language on your page is Agent Script, set the language before you highlight:

```js
document.querySelectorAll("pre:not([class]) > code:not([class])").forEach((block) => block.classList.add("language-agentscript"));
hljs.highlightAll();
```

## Installation

```bash
npm install highlight.js highlightjs-agentscript
```

## Usage

### In a web page

Load this grammar after Highlight.js. The file in `dist` registers itself when it loads.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11/styles/github.min.css" />
<script src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11/highlight.min.js"></script>
<script src="/path/to/agentscript.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

Mark each code block with the language:

```html
<pre><code class="language-agentscript">start_agent agent_router:
    description: "Route the user."
</code></pre>
```

### From the UNPKG CDN

A web page can also load the browser build from [UNPKG](https://unpkg.com):

```html
<script src="https://unpkg.com/highlightjs-agentscript/dist/agentscript.min.js"></script>
```

### With an ES module

```js
import hljs from "highlight.js/lib/core";
import agentscript from "highlightjs-agentscript";

hljs.registerLanguage("agentscript", agentscript);
const html = hljs.highlight("set @variables.count = 1", {
  language: "agentscript"
}).value;
```

The prebuilt module `dist/agentscript.es.min.js` has the same default export.

### With CommonJS

```js
const hljs = require("highlight.js/lib/core");
const agentscript = require("highlightjs-agentscript");

hljs.registerLanguage("agentscript", agentscript);
```

## Highlight scopes

The grammar uses only standard Highlight.js scopes, so Highlight.js themes style it without changes. The demo page lets you compare six themes.

| Agent Script                                                                                                            | Scope                   |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Block keywords, logic keywords, `mutable`, `linked`, `escalate`, `end_session`, `say`, `and`, `or`, `not`, and `is`     | `keyword`               |
| Block names, such as `Order_Management` in `subagent Order_Management:`                                                 | `title`                 |
| Property keys, and input names after `with`, also in quotes, such as `"Input:email"`                                    | `attr`                  |
| Types                                                                                                                   | `type`                  |
| `@variables`, `@actions`, and other resource namespaces                                                                 | `built_in`              |
| `.order_id` and other names after a dot, and placeholders such as `<value1>`                                            | `variable`              |
| Named arguments in a function call, such as `sep`                                                                       | `attr`                  |
| Strings, prompt instructions, and multiline strings                                                                     | `string`                |
| `{!...}` expressions                                                                                                    | `subst`                 |
| Symbol operators, such as `==`, `=`, and `+`, `->`, the `\|` that starts a prompt, and the `( )` that group a condition | `operator`              |
| The `( )` of a function call                                                                                            | `punctuation`           |
| `True`, `False`, `None`, and `empty`                                                                                    | `literal`               |
| Numbers, dates, and date and time values                                                                                | `number`                |
| `#` comments                                                                                                            | `comment`               |
| `...`                                                                                                                   | `symbol`                |
| Function names before `(`, such as `concat`, `len`, and `json_path`                                                     | `title.function.invoke` |
| The name after `@utils.`, such as `setVariables`                                                                        | `keyword`               |
| The name after `@system_variables.`, such as `.user_input`                                                              | `built_in`              |
| `-` at the start of a list item                                                                                         | `bullet`                |
| The scheme in a `target:` or `model:` value, such as `flow://`                                                          | `built_in`              |
| The name after that scheme, such as `Get_Order` in `"flow://Get_Order"`                                                 | `title.class`           |
| A web address in one of these values, such as `https://example.com`                                                     | `link`                  |

## Work on this repository

### Set up

You need Node.js 22.22.1 or later, because lint-staged 17 needs that version, and Python 3 for the preview. The CI jobs use the version in `.node-version`. We recommend nvm to manage more than one Node.js version.

```bash
git clone https://github.com/dschach/highlightjs-agentscript.git
cd highlightjs-agentscript
npm install
```

The build and the tests use only the npm dependencies. You do not need a copy of the [Highlight.js](https://github.com/highlightjs/highlight.js) repository.

### Build

```bash
npm run build
```

This uses Rollup and terser (`rollup.config.mjs`) to make the 5 files in `dist` from `src/languages/agentscript.js`. The first line of each file names the Highlight.js version that it was built with. The files are committed, and CI checks that they match the source. After a change to the grammar, build them again and commit them.

The 2 minified files, `dist/agentscript.min.js` and `dist/agentscript.es.min.js`, are the same as the files that the Highlight.js CDN build makes. The `extra-build` job in `.github/workflows/ci.yml` checks this.

### Test

```bash
npm test
```

The command builds `dist` first. The tests compare the highlighted output of each file in `test/markup/agentscript` with its `.expect.txt` file. They run against the source file and against each file in `dist`. They also check that:

- The first line of each file in `dist` names the Highlight.js version, and strict mode is on.
- Highlight.js detects the samples in `test/detect/agentscript` and each script in `tools/agent-script-recipes-all.agent` as Agent Script.
- Highlight.js does not detect some samples of other languages as Agent Script.
- Long runs of spaces do not make the grammar slow.

### Preview

To see the grammar in a browser, start a web server in this folder:

```bash
npm run preview
```

The command prints the address of the developer page, <http://localhost:8080/tools/developer.html>. Paste code into the page to see:

- The highlighted code, and the time it took.
- The HTML markup that Highlight.js made.
- The scope of each span, when you click "Show/hide structure".
- Any grammar error, because the page runs Highlight.js in debug mode.

You can select a theme and the grammar: the source file, the built file, or the published version. Use the published version to compare the colors before and after a change. The source file is the default, so you do not need to build after each change. The themes come from `tools/custom-themes` and the installed `@highlightjs/cdn-assets` package. The page always uses the language in the Language list, and does not detect the language. It keeps your code, language, theme, and grammar in the browser's local storage.

The demo page is at <http://localhost:8080/demo/>. It loads `dist/agentscript.min.js`.

### Format

CI runs the first command. The second command fixes the format.

```bash
npm run prettier:verify
npm run prettier
```

### Commits

`npm install` sets up the Husky git hooks:

- The `commit-msg` hook runs `scripts/lint-commit-msg.cjs`. Each commit title must be a Conventional Commit with a scope, such as `fix(grammar): end a prompt at a comment line`.
- The `pre-commit` hook runs lint-staged, which formats the staged files with Prettier.

### Files

| Path                                   | Contents                                                   |
| -------------------------------------- | ---------------------------------------------------------- |
| `src/languages/agentscript.js`         | The language definition (ES module)                        |
| `dist/agentscript.min.js`              | Browser build that registers itself with the global `hljs` |
| `dist/agentscript.js`                  | Browser build, not minified                                |
| `dist/agentscript.es.min.js`           | ES module build                                            |
| `dist/agentscript.es.js`               | ES module build, which `import` loads                      |
| `dist/agentscript.cjs`                 | CommonJS build, which `require` loads                      |
| `test/markup/agentscript`              | Markup tests                                               |
| `test/detect/agentscript`              | Language detection tests                                   |
| `rollup.config.mjs`                    | Build settings                                             |
| `demo/index.html`                      | Demo page                                                  |
| `tools/developer.html`                 | Developer page                                             |
| `tools/custom-themes`                  | Your own themes for the developer page                     |
| `tools/agent-script-recipes-all.agent` | Sample for the developer page and the detection tests      |

## License

[MIT](LICENSE)

`tools/agent-script-recipes-all.agent` is not under the MIT license. It has the `.agent` files from [trailheadapps/agent-script-recipes](https://github.com/trailheadapps/agent-script-recipes), under the [Apache License 2.0](tools/agent-script-recipes-LICENSE.txt).
