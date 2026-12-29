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

To build the 5 files, type:

    $ npm run build

The build uses only the npm dependencies. You do not need a copy of the [Highlight.js](https://github.com/highlightjs/highlight.js) repository.
