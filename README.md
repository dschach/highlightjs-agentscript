![](./assets/salesforce_platform.png)

# Agentscript - a language grammar for the [Salesforce Platform](https://developer.salesforce.com)

[![NPM](https://nodei.co/npm/highlightjs-agentscript.png)](https://www.npmjs.com/package/highlightjs-agentscript)

![Salesforce Version](https://img.shields.io/badge/Summer_'25-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20Release)
![Salesforce API](https://img.shields.io/badge/63.0-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20API)
[![npm version](https://img.shields.io/npm/v/highlightjs-agentscript)](https://www.npmjs.com/package/highlightjs-agentscript)
[![npm downloads](https://img.shields.io/npm/dt/highlightjs-agentscript)](https://www.npmjs.com/package/highlightjs-agentscript)
![install size](https://badgen.net/packagephobia/install/highlightjs-agentscript)
[![License](https://img.shields.io/github/license/highlightjs/highlightjs-agentscript)](https://github.com/highlightjs/highlightjs-agentscript/blob/main/LICENSE.md)
[![CDN download](https://badgen.net/badge/jsDelivr/download/blue?icon=jsdelivr)](https://cdn.jsdelivr.net/npm/highlightjs-agentscript/dist/agentscript.min.js)

<!-- [![jsDelivr CDN downloads](https://badgen.net/jsdelivr/hits/gh/highlightjs/highlightjs-agentscript?label=jsDelivr+CDN&color=purple)](https://www.jsdelivr.com/package/gh/highlightjs/highlightjs-agentscript) -->

[![open issues](https://badgen.net/github/open-issues/highlightjs/highlightjs-agentscript?label=issues)](https://github.com/highlightjs/highlightjs-agentscript/issues)

## Demo

The screenshot was captured from a webpage using `agentscript.min.js` from the `dist` folder and the main `highlight.min.js` library.
(Code is from [Agent Script Recipes](https://developer.salesforce.com/sample-apps/agent-script-recipes))
![Demo](assets/AgentscriptHighlighting.png)
Feel free to use any css library you'd like!

## Agentscript code requirements

This library will highlight Agentscript as used to define Salesforce Agentforce agents.

## Usage

Simply include the Highlight.js library in your webpage or Node app, then load this module. For more complex usage, see [highlight.js usage](https://github.com/highlightjs/highlight.js#basic-usage).

### Static website or simple usage

Simply load this module after loading [highlight.js](https://highlightjs.org). You'll use the minified version found in the `dist` directory of the [highlight.js repository](https://github.com/highlightjs/highlight.js). This module is just a CDN build of the language, so it will register itself as the Javascript is loaded.

For more details see [Highlight.js main page](https://github.com/highlightjs/highlight.js#highlightjs).

```html
<script type="text/javascript" src="/path/to/highlight.min.js"></script>
<script type="text/javascript" src="/path/to/agentscript.min.js"></script>
<!-- <link rel="stylesheet" href="https://unpkg.com/highlightjs/styles/vs.css" /> -->
<!-- Use any stylesheet you'd like - though Agentscript developers may want to use the custom theme based on MavensMate's Monokai -->
<link
	rel="stylesheet"
	href="https://cdn.jsdelivr.net/npm/highlightjs-agentscript/src/styles/monokai-agentscript.css" />

<script type="text/javascript">
	hljs.highlightAll();
</script>
```

This will find and highlight code inside of `<pre><code>` tags; it tries to detect the language automatically. If automatic detection doesn’t work for you, you can specify the language in the `class` attribute:

```html
<pre>
    <code class="language-agentscript">
    ...
    </code>
</pre>
```

#### Ignoring a Code Block

To skip highlighting of a code block completely, use the `nohighlight` class:

```html
<pre><code class="nohighlight">...</code></pre>
```

### Using directly from jsDelivr

```html
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release/build/highlight.min.js"></script>
<script
	type="text/javascript"
	src="https://cdn.jsdelivr.net/npm/highlightjs-agentscript/dist/agentscript.min.js"></script>
```

- More info: <https://www.jsdelivr.com/>

### Using directly from the unpkg CDN

```html
<script src="https://unpkg.com/@highlightjs/cdn-assets@11.9.0/highlight.min.js"></script>
<script
	type="text/javascript"
	src="https://unpkg.com/highlightjs-agentscript/dist/agentscript.min.js"></script>
```

- More info: <https://unpkg.com/>

### With Node or another build system

If you're using Node / Webpack / Rollup / Browserify, etc, simply require the language module, then register it with Highlight.js.

```javascript
var hljs = require('highlightjs');
var hljsAgentscript = require('highlightjs-agentscript');

hljs.registerLanguage('agentscript', hljsAgentscript);
hljs.highlightAll();
```

### Styles

There are many styles to choose from at [https://highlightjs.org/demo](https://highlightjs.org/demo). They can be downloaded from [the GitHub repository](https://github.com/highlightjs/highlight.js/tree/main/src/styles) and referenced from unpkg.com (see sample html above).
A great stylesheet for Agentscript is in this repo in the [styles folder](https://github.com/highlightjs/highlightjs-agentscript/tree/main/src/styles).

## License

Highlight.js is released under the BSD 3-Clause License. See [LICENSE](https://github.com/highlightjs/highlight.js/blob/main/LICENSE) file for details.
Highlightjs-agentscript is released under the MIT License. See [LICENSE](/LICENSE.md) file for details.

## Author

David Schach [https://github.com/dschach](https://github.com/dschach)

## Contribution

Feel free to create issues or (even better) pull requests.

## Links

- The official site for the Highlight.js library is <https://highlightjs.org/>.
- The Highlight.js GitHub project: <https://github.com/highlightjs/highlight.js>
- Learn more about Agentscript: <https://developer.salesforce.com/docs/atlas.en-us.agentscriptcode.meta/agentscriptcode/agentscript_intro_what_is_agentscript.htm>
