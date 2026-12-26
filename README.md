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

- Top-level blocks (`system`, `config`, `variables`, `knowledge`, `language`, and others) and named blocks (`start_agent`, `subagent`, its old name `topic`, `connected_subagent`, `connection`, and `modality`). `connection` can also have no name.
- Property keys, strings, numbers, `True`, `False`, `None`, and `#` comments. A `#` in prompt text is text, not a comment, because Agent Script sends it to the LLM.
- Variable declarations with `mutable`, `linked`, and types such as `string`, `number`, and `list[object]`.
- Logic instructions after `->`: `if`, `else if`, `else`, `run`, `with`, `set`, `transition to`, `available when`, `when`, `ask for`, and the comparison, logical, and arithmetic operators.
- Resource references such as `@variables.order_id`, `@actions.get_order`, `@utils.transition`, and `@system_variables.user_input`.
- Prompt instructions and multiline strings that start with `|`, with `{!...}` expressions inside them.
- The slot-fill token `...` and the built-in functions `len`, `max`, `min`, `to_json`, `json_path`, and `concat`.

The language name is `agentscript`. The aliases are `agent-script`, `agent`, and `aiforce`. The alias `agent` matches the file extension.

## Demo

The screenshot was captured from a webpage using `agentscript.min.js` from the `dist` folder and the main `highlight.min.js` library.
(Code is from [Agent Script Recipes](https://developer.salesforce.com/sample-apps/agent-script-recipes))
![Demo](https://raw.githubusercontent.com/dschach/highlightjs-agentscript/main/assets/AgentscriptHighlighting.png)

## Requirements

- Highlight.js 11.3.0 or later.
- A JavaScript engine with regular expression lookbehind. The grammar uses lookbehind to find keys, types, and prompt markers at the start of a line. Safari supports lookbehind from version 16.4.

## Installation

```bash
npm install highlight.js highlightjs-agentscript
```

## Usage

### In a web page

Load this grammar after Highlight.js. The file in `dist` registers itself when it loads.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.13.0/styles/github.min.css" />
<script src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.13.0/highlight.min.js"></script>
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

| Agent Script                                                                                  | Scope                   |
| --------------------------------------------------------------------------------------------- | ----------------------- |
| Block keywords, logic keywords, `mutable`, `linked`, `escalate`, `and`, `or`, `not`, and `is` | `keyword`               |
| Block names, such as `Order_Management` in `subagent Order_Management:`                       | `title`                 |
| Property keys, and input names after `with`, also in quotes, such as `"Input:email"`          | `attr`                  |
| Types                                                                                         | `type`                  |
| `@variables`, `@actions`, and other resource namespaces                                       | `built_in`              |
| `.order_id` and other names after a dot, and placeholders such as `<value1>`                  | `variable`              |
| Named arguments in a function call, such as `sep`                                             | `attr`                  |
| Strings, prompt instructions, and multiline strings                                           | `string`                |
| `{!...}` expressions                                                                          | `subst`                 |
| Symbol operators, such as `==`, `=`, and `+`, and the `( )` that group a condition            | `operator`              |
| `->`, `\|`, and the `( )` of a function call                                                  | `punctuation`           |
| `True`, `False`, and `None`                                                                   | `literal`               |
| Numbers                                                                                       | `number`                |
| `#` comments                                                                                  | `comment`               |
| `...`                                                                                         | `symbol`                |
| Function names before `(`, such as `concat`, `len`, and `json_path`                           | `title.function.invoke` |
| The name after `@utils.`, such as `setVariables`                                              | `keyword`               |
| The name after `@system_variables.`, such as `.user_input`                                    | `built_in`              |
| `-` at the start of a list item                                                               | `bullet`                |
| The scheme in a `target:` or `model:` value, such as `flow://`                                | `built_in`              |
| The name after that scheme, such as `Get_Order` in `"flow://Get_Order"`                       | `title.class`           |
| A web address in one of these values, such as `https://example.com`                           | `link`                  |

## Development

Development needs Node.js 22.22.1 or later, because lint-staged 17 needs that version. The CI jobs use the version in `.node-version`.

```bash
npm install
```

```bash
npm test
```

`npm test` builds the 3 readable files in `dist` and then runs the tests. The tests compare the highlighted output of each file in `test/markup/agentscript` with its `.expect.txt` file. They run against the source file and against each file in `dist`. They also check that Highlight.js detects the samples in `test/detect/agentscript` and each script in `tools/agent-script-recipes-all.agent` as Agent Script, that it does not detect some samples of other languages as Agent Script, and that long runs of spaces do not make the grammar slow.

### Build the minified files

The 2 minified files, `dist/agentscript.min.js` and `dist/agentscript.es.min.js`, come from the Highlight.js CDN build, as in the [Highlight.js grammar template](https://github.com/highlightjs/highlightjs-grammar-template). `npm run build` does not make them. After a change to the grammar, make them again and commit them:

```bash
npm run build:cdn
```

To make all 5 files in `dist` with 1 command, run `npm run build:all`.

The CDN build is in the Highlight.js repository, not in the npm package. The first time, the script clones Highlight.js into `node_modules/.cache/highlight.js`. Then it runs the CDN build on `src/` and copies the 2 files into `dist`. The `extra-build` job in `.github/workflows/ci.yml` runs the same build and fails if the committed files differ from it.

To run the Highlight.js markup tests for this grammar, clone this repository into the `extra` folder of a Highlight.js checkout:

```bash
git clone https://github.com/highlightjs/highlight.js.git
cd highlight.js
```

```bash
git clone https://github.com/dschach/highlightjs-agentscript.git extra/highlightjs-agentscript
npm install
npm run build
ONLY_EXTRA=true npm run test-markup
```

### Commits and releases

`npm install` sets up the Husky git hooks:

- The `commit-msg` hook runs `scripts/lint-commit-msg.cjs`. Each commit title must be a Conventional Commit with a scope, such as `fix(grammar): end a prompt at a comment line`.
- The `pre-commit` hook runs lint-staged, which formats the staged files with Prettier.

After a push to `main`, Release Please opens or updates a release pull request with the next version and the new `CHANGELOG.md` entries. When that pull request merges, Release Please tags the version and publishes a GitHub release. The same workflow then tests the released commit and stages the package on npm. A maintainer approves the staged version on npm before it is public. Renovate opens version updates, and Dependabot opens security updates only.

### Demo and developer pages

To see the grammar in a browser, serve the repository folder and open `demo/index.html`. The demo page loads `dist/agentscript.min.js`:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/demo/>.

The developer page is at <http://localhost:8080/tools/developer.html>. It works like the `tools/developer.html` page in the Highlight.js repository. Paste code into it to see:

- The highlighted code, the time it took, and the relevance of the best and second-best languages.
- The HTML markup that Highlight.js made.
- The scope of each span, when you click "Show/hide structure".
- Any grammar error, because the page runs Highlight.js in debug mode.

The page loads the grammar from `src/languages/agentscript.js` by default, so you do not need to build after each change. Select `dist/agentscript.min.js` in the Grammar list to test the build. The page keeps your code, language, theme, and grammar in the browser's local storage.

### Files

| Path                                   | Contents                                                   |
| -------------------------------------- | ---------------------------------------------------------- |
| `src/languages/agentscript.js`         | The language definition (ES module)                        |
| `dist/agentscript.min.js`              | Browser build that registers itself with the global `hljs` |
| `dist/agentscript.js`                  | Browser build, not minified                                |
| `dist/agentscript.es.min.js`           | ES module build                                            |
| `dist/agentscript.es.js`               | ES module build, not minified                              |
| `dist/agentscript.cjs`                 | CommonJS build                                             |
| `test/markup/agentscript`              | Markup tests                                               |
| `test/detect/agentscript`              | Language detection tests                                   |
| `demo/index.html`                      | Demo page                                                  |
| `tools/developer.html`                 | Developer page                                             |
| `tools/agent-script-recipes-all.agent` | Sample for the developer page and the detection tests      |

## License

[MIT](LICENSE)

`tools/agent-script-recipes-all.agent` is not under the MIT license. It has the `.agent` files from [trailheadapps/agent-script-recipes](https://github.com/trailheadapps/agent-script-recipes), under the [Apache License 2.0](tools/agent-script-recipes-LICENSE.txt).
