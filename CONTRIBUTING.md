# Contributing Code

## Setup

To build highlightjs-agentscript, you'll need Node.js 22.22.1 or later, and npm. The CI jobs use the Node version in `.node-version`.
We recommend nvm to manage multiple active Node versions.

Start by cloning the source from GitHub:

    $ git clone https://github.com/dschach/highlightjs-agentscript.git

Next, install the dependencies using `npm`:

    $ cd highlightjs-agentscript
    $ npm i

## Test

To execute the tests, open a terminal and type:

    $ npm t

## Build the distribution

The files in `dist` are committed, and the CI jobs check that they match the source. After a change to the grammar, build them again and commit them.

To build the 3 readable files, `dist/agentscript.cjs`, `dist/agentscript.es.js`, and `dist/agentscript.js`, type:

    $ npm run build

To build the 2 minified files, `dist/agentscript.min.js` and `dist/agentscript.es.min.js`, type:

    $ npm run build:cdn

To build all 5 files with 1 command, type:

    $ npm run build:all

The minified files come from the [Highlight.js](https://github.com/highlightjs/highlight.js) CDN build. The first time, the script clones Highlight.js into `node_modules/.cache/highlight.js`, so you do not need to clone it yourself.
