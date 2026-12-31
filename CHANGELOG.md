# Changelog

## [1.68.2](https://github.com/dschach/highlightjs-agentscript/compare/v1.68.1...v1.68.2) (2026-12-31)


### 🐛 Bug Fixes

* **grammar:** color the arrow and the pipe as operators ([9a34266](https://github.com/dschach/highlightjs-agentscript/commit/9a34266d5316ca08aec09bf990aba58f1cf35d43))
* **grammar:** highlight 6 more top-level blocks and workflow steps ([d6c33b4](https://github.com/dschach/highlightjs-agentscript/commit/d6c33b4105bcc4ff45ee794542010903c5999759))
* **grammar:** highlight dates, date and time values, and .5 as numbers ([#54](https://github.com/dschach/highlightjs-agentscript/issues/54)) ([9a34266](https://github.com/dschach/highlightjs-agentscript/commit/9a34266d5316ca08aec09bf990aba58f1cf35d43))
* **grammar:** highlight render and show_and_return as keywords ([d6c33b4](https://github.com/dschach/highlightjs-agentscript/commit/d6c33b4105bcc4ff45ee794542010903c5999759))
* **grammar:** highlight the last dot of a number ([#55](https://github.com/dschach/highlightjs-agentscript/issues/55)) ([a0ae69c](https://github.com/dschach/highlightjs-agentscript/commit/a0ae69c50254474b9a3d8df9f39cc6c52eaccbf9))
* **grammar:** highlight the say and end_session statements ([#52](https://github.com/dschach/highlightjs-agentscript/issues/52)) ([d6c33b4](https://github.com/dschach/highlightjs-agentscript/commit/d6c33b4105bcc4ff45ee794542010903c5999759))
* **grammar:** highlight the value empty and the type list ([d6c33b4](https://github.com/dschach/highlightjs-agentscript/commit/d6c33b4105bcc4ff45ee794542010903c5999759))

## [1.68.1](https://github.com/dschach/highlightjs-agentscript/compare/v1.68.0...v1.68.1) (2026-12-30)


### 🔧 Miscellaneous Chores

* **developer:** remove the copies of the Apex themes ([#50](https://github.com/dschach/highlightjs-agentscript/issues/50)) ([d126bcf](https://github.com/dschach/highlightjs-agentscript/commit/d126bcfb0ece8092da4a2be262925d16070c0f7b))


### 🐛 Bug Fixes

* **grammar:** highlight orchestrator, workflow, and trigger blocks ([b50601f](https://github.com/dschach/highlightjs-agentscript/commit/b50601faffa5c66fdeb0743b24d6efc820d9933d))
* **grammar:** highlight the * and / operators ([#51](https://github.com/dschach/highlightjs-agentscript/issues/51)) ([b50601f](https://github.com/dschach/highlightjs-agentscript/commit/b50601faffa5c66fdeb0743b24d6efc820d9933d))

## [1.68.0](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.1...v1.68.0) (2026-12-29)


### ✨ Features

* **dist:** add readable browser and ES module files to the package ([#32](https://github.com/dschach/highlightjs-agentscript/issues/32)) ([641f14d](https://github.com/dschach/highlightjs-agentscript/commit/641f14d4c2604d541087e828e04c62503dcb5bff))


### 🔧 Miscellaneous Chores

* **commit-lint:** check the style of titles and trailers ([#45](https://github.com/dschach/highlightjs-agentscript/issues/45)) ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **developer:** list all themes and remove auto-detection from the developer page ([#42](https://github.com/dschach/highlightjs-agentscript/issues/42)) ([58d8f12](https://github.com/dschach/highlightjs-agentscript/commit/58d8f12ca9b5abd9f6790cf674074b92e91b3f28))
* **developer:** show an error that stops the grammar from loading ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **husky:** stop a commit when the npm packages are missing ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **node:** update dependency node from v24.24.0 to v26.15.1 ([#34](https://github.com/dschach/highlightjs-agentscript/issues/34)) ([15ff44d](https://github.com/dschach/highlightjs-agentscript/commit/15ff44d59940375d71589bf38e5d7adb61e29983))
* **npm:** remove a settings file that has only a comment ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **package:** remove settings that have no effect ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **prettier:** remove settings that repeat the shared config ([#47](https://github.com/dschach/highlightjs-agentscript/issues/47)) ([dfc633e](https://github.com/dschach/highlightjs-agentscript/commit/dfc633e5b13fcf590b3e0d8455979f407db8b96b))
* **release-please:** exit prerelease status ([b198cc2](https://github.com/dschach/highlightjs-agentscript/commit/b198cc2e01408d7c596e8ef833f458d6c6d59d30))
* **release:** release as 1.68.0 ([#46](https://github.com/dschach/highlightjs-agentscript/issues/46)) ([b198cc2](https://github.com/dschach/highlightjs-agentscript/commit/b198cc2e01408d7c596e8ef833f458d6c6d59d30))
* **vscode:** format JavaScript files when they are saved ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))


### 🐛 Bug Fixes

* **cdn-assets:** accept version 11.11.1 of the Highlight.js assets ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **grammar:** stop detecting Python and TypeScript decorators as Agent Script ([#35](https://github.com/dschach/highlightjs-agentscript/issues/35)) ([28afe74](https://github.com/dschach/highlightjs-agentscript/commit/28afe744f0ce752328f038034913494a1c1cadc4))
* **package:** let users load the files in src by path ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **package:** load the built ES module with import ([#44](https://github.com/dschach/highlightjs-agentscript/issues/44)) ([af38cce](https://github.com/dschach/highlightjs-agentscript/commit/af38cce99ae4a2a0f64b46582b4aab42e8ed2ddc))


### 🏗️ Build System

* **@x2od/prettier-config:** update devDependency @x2od/prettier-config from 0.7.0 to 0.9.1 ([#36](https://github.com/dschach/highlightjs-agentscript/issues/36)) ([b6770c8](https://github.com/dschach/highlightjs-agentscript/commit/b6770c85e08a5b40f59716a1f5a8a197d14eb3d2))
* **cdn-assets:** replace the highlight.js peer dependency with the CDN assets package ([#39](https://github.com/dschach/highlightjs-agentscript/issues/39)) ([50c373f](https://github.com/dschach/highlightjs-agentscript/commit/50c373f4c769d25e1061a5c32f0c278e91844510))
* **highlight.js:** make the minified files with the 11-stable branch ([#38](https://github.com/dschach/highlightjs-agentscript/issues/38)) ([d866ce2](https://github.com/dschach/highlightjs-agentscript/commit/d866ce2b42d1fd3cfc07d1c8e8a1f85dc113d51e))
* **rollup:** build all 5 files with Rollup and terser ([#40](https://github.com/dschach/highlightjs-agentscript/issues/40)) ([5d4eeb7](https://github.com/dschach/highlightjs-agentscript/commit/5d4eeb7f9b1e45c46e09b8366d8d45f1f2bd83e2))


### 👷 Continuous Integration

* **dist:** accept a beta version of Highlight.js in the dist check ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))
* **github-actions:** run the tests for a fork with a release branch name ([28afe74](https://github.com/dschach/highlightjs-agentscript/commit/28afe744f0ce752328f038034913494a1c1cadc4))
* **release-please:** remove the Highlight.js build from the release checks ([#41](https://github.com/dschach/highlightjs-agentscript/issues/41)) ([c7c4f86](https://github.com/dschach/highlightjs-agentscript/commit/c7c4f866cb3397d3a66c44fcc622fdc14165a7ef))
* **renovate:** enable GitHub Actions updates without auto-approval ([#37](https://github.com/dschach/highlightjs-agentscript/issues/37)) ([1a54631](https://github.com/dschach/highlightjs-agentscript/commit/1a54631326f7902d66128d26f0546e33f0fecdb9))
* **renovate:** keep the lowest version of the Highlight.js assets ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))


### 📝 Documentation

* **readme:** put the work instructions in the README ([#43](https://github.com/dschach/highlightjs-agentscript/issues/43)) ([93e54d4](https://github.com/dschach/highlightjs-agentscript/commit/93e54d4b963d0e2e80e994cb9e5a9f0015b0b766))
* **readme:** say how to prepare for Highlight.js 12 ([54cd35d](https://github.com/dschach/highlightjs-agentscript/commit/54cd35da4f3a559bf833a8ee36ff1aa1129301bd))

## [0.1.1](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.0...v0.1.1) (2026-12-25)


### 🐛 Bug Fixes

* **grammar:** add the language aliases agent-script and aiforce ([#29](https://github.com/dschach/highlightjs-agentscript/issues/29)) ([c1ebace](https://github.com/dschach/highlightjs-agentscript/commit/c1ebace5f38aa8d2b7a944da35740478002af85d))

## [0.1.0](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.0-beta.4...v0.1.0) (2026-12-25)


### ✨ Features

* **dist:** provide browser, ES module, and CommonJS builds ([611d4fd](https://github.com/dschach/highlightjs-agentscript/commit/611d4fdcfd683b9bd553429dae99e9fd325f869f))
* **grammar:** detect Agent Script code automatically ([611d4fd](https://github.com/dschach/highlightjs-agentscript/commit/611d4fdcfd683b9bd553429dae99e9fd325f869f))
* **grammar:** highlight Agent Script, the language of .agent files ([611d4fd](https://github.com/dschach/highlightjs-agentscript/commit/611d4fdcfd683b9bd553429dae99e9fd325f869f))
* **grammar:** improve scopes for resources, commands, and arguments ([#27](https://github.com/dschach/highlightjs-agentscript/issues/27)) ([77aff56](https://github.com/dschach/highlightjs-agentscript/commit/77aff56e4634ca7506d650f8ce1bc731c2b05a28))


### 🐛 Bug Fixes

* **grammar:** highlight the opening pipe of a prompt as punctuation ([#28](https://github.com/dschach/highlightjs-agentscript/issues/28)) ([627c4d3](https://github.com/dschach/highlightjs-agentscript/commit/627c4d3692abe31b1dab2aff6438c20d51c767b5))


### ⚡ Performance Improvements

* **grammar:** read long runs of spaces in comments in linear time ([77aff56](https://github.com/dschach/highlightjs-agentscript/commit/77aff56e4634ca7506d650f8ce1bc731c2b05a28))


### 👷 Continuous Integration

* **release-please:** make the next release stable ([#25](https://github.com/dschach/highlightjs-agentscript/issues/25)) ([611d4fd](https://github.com/dschach/highlightjs-agentscript/commit/611d4fdcfd683b9bd553429dae99e9fd325f869f))

## [0.1.0-beta.4](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.0-beta.3...v0.1.0-beta.4) (2026-12-23)


### ✨ Features

* **grammar:** highlight more blocks, types, and input names ([#22](https://github.com/dschach/highlightjs-agentscript/issues/22)) ([b053d3a](https://github.com/dschach/highlightjs-agentscript/commit/b053d3a873c3c68b98bec16b6312b3fd7f715b2b))


### 🐛 Bug Fixes

* **developer:** show the correct build command ([b053d3a](https://github.com/dschach/highlightjs-agentscript/commit/b053d3a873c3c68b98bec16b6312b3fd7f715b2b))


### 👷 Continuous Integration

* **release:** check the minified files before a release ([b053d3a](https://github.com/dschach/highlightjs-agentscript/commit/b053d3a873c3c68b98bec16b6312b3fd7f715b2b))

## [0.1.0-beta.3](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.0-beta.2...v0.1.0-beta.3) (2026-12-23)


### ✨ Features

* **grammar:** highlight target and model URIs ([#19](https://github.com/dschach/highlightjs-agentscript/issues/19)) ([e62c511](https://github.com/dschach/highlightjs-agentscript/commit/e62c5112a3925310ec164850000d404ce4b0a960))
* **grammar:** improve language detection and speed ([#21](https://github.com/dschach/highlightjs-agentscript/issues/21)) ([b17c0f1](https://github.com/dschach/highlightjs-agentscript/commit/b17c0f115dfd7f699c5a4b38dd0df473249747c9))


### 🐛 Bug Fixes

* **grammar:** highlight and, or, not, and is as keywords ([b17c0f1](https://github.com/dschach/highlightjs-agentscript/commit/b17c0f115dfd7f699c5a4b38dd0df473249747c9))
* **grammar:** show # in prompt text as text ([b17c0f1](https://github.com/dschach/highlightjs-agentscript/commit/b17c0f115dfd7f699c5a4b38dd0df473249747c9))

## [0.1.0-beta.2](https://github.com/dschach/highlightjs-agentscript/compare/v0.1.0-beta.1...v0.1.0-beta.2) (2026-12-23)


### 🔧 Miscellaneous Chores

* **package:** add a keyword and sort the npm keywords ([#18](https://github.com/dschach/highlightjs-agentscript/issues/18)) ([a295269](https://github.com/dschach/highlightjs-agentscript/commit/a2952692e06debc29ab9804f41700df73948ed28))


### 🐛 Bug Fixes

* **developer:** load the Agent Script recipes as the sample ([#16](https://github.com/dschach/highlightjs-agentscript/issues/16)) ([f4370db](https://github.com/dschach/highlightjs-agentscript/commit/f4370dbc51a6b2bac0d61ee14a50dae19dc369fd))

## 0.1.0-beta.1 (2026-12-23)


### ✨ Features

* **grammar:** add punctuation, function calls, and more Agent Script syntax ([1dbaffe](https://github.com/dschach/highlightjs-agentscript/commit/1dbaffe53666b6b16860b6681fa40f9550c6532d))
* **grammar:** add the Agent Script language definition for Highlight.js ([d419e0a](https://github.com/dschach/highlightjs-agentscript/commit/d419e0a3a2b2acc23ae2d2877a64b67db6cdb7ec))
* **grammar:** highlight resource namespaces as variable.constant ([da33a5a](https://github.com/dschach/highlightjs-agentscript/commit/da33a5a577e30b7c0ef5c0b9c6364c7ec0ecadec))
* **grammar:** highlight the word operators as operators ([f8f0c24](https://github.com/dschach/highlightjs-agentscript/commit/f8f0c24fe4c7dc8f0476ce7d8dea92a7fce74e05))
* **grammar:** match syntax placeholders and index brackets ([0b6a6a5](https://github.com/dschach/highlightjs-agentscript/commit/0b6a6a56e536041e1af7d441faa34c266e273b4f))
* **tools:** add a developer page to test the grammar ([b25567a](https://github.com/dschach/highlightjs-agentscript/commit/b25567a5abc08e8853ccfb1bf42186ee5f2ce1bb))


### 🔧 Miscellaneous Chores

* **demo:** load the current Highlight.js in the demo and developer pages ([d13afb5](https://github.com/dschach/highlightjs-agentscript/commit/d13afb57c16482e228ee66cf5eeacf526905c031))
* **dist:** remove the README from the build folder ([527e7e8](https://github.com/dschach/highlightjs-agentscript/commit/527e7e8f90fc76c5b39c074e4b3891468b569294))
* **package:** update the package URLs and the published files ([64f8fc6](https://github.com/dschach/highlightjs-agentscript/commit/64f8fc6a98671917b644f7b35577bf8361c02089))
* **release-please:** show more commit types in the changelog ([#12](https://github.com/dschach/highlightjs-agentscript/issues/12)) ([64f8fc6](https://github.com/dschach/highlightjs-agentscript/commit/64f8fc6a98671917b644f7b35577bf8361c02089))
* **repo:** bring over the docs, assets, and settings from the archive branch ([#6](https://github.com/dschach/highlightjs-agentscript/issues/6)) ([658aeef](https://github.com/dschach/highlightjs-agentscript/commit/658aeef59f293da90a724eb673eff274f31abf32))


### 🐛 Bug Fixes

* **grammar:** highlight the input name after with as attr ([d037f39](https://github.com/dschach/highlightjs-agentscript/commit/d037f39287b942148df205c6ff78add5447785ad))


### 🎨 Styles

* **repo:** adopt the shared x2od Prettier configuration ([2492dcb](https://github.com/dschach/highlightjs-agentscript/commit/2492dcbc8aea911cd7a26deb66c8611d69588b8d))


### 🏗️ Build System

* **dist:** rebuild with Highlight.js 11.13.0 ([#13](https://github.com/dschach/highlightjs-agentscript/issues/13)) ([5ebae2d](https://github.com/dschach/highlightjs-agentscript/commit/5ebae2d78f72366857bafd9714a8791879d22db5))
* **highlight.js:** update devDependency highlight.js from 11.12.0 to 11.13.0 ([#10](https://github.com/dschach/highlightjs-agentscript/issues/10)) ([c2b22a3](https://github.com/dschach/highlightjs-agentscript/commit/c2b22a3788cc5f0ea0bec0d2725958f6ba1d1ea8))
* **lint-staged:** update devDependency lint-staged from 17.6.3 to 17.7.1 ([#8](https://github.com/dschach/highlightjs-agentscript/issues/8)) ([38bb22b](https://github.com/dschach/highlightjs-agentscript/commit/38bb22b98e04a3c0ce545826f859cc60a477e789))
* **prettier:** update devDependency prettier from 3.10.2 to 3.10.3 ([#9](https://github.com/dschach/highlightjs-agentscript/issues/9)) ([f11bbdd](https://github.com/dschach/highlightjs-agentscript/commit/f11bbdd50995fab78da5aa6963cee8d0c62048f2))
* **repo:** add git hooks, Release Please, and the GitHub workflows ([2173c92](https://github.com/dschach/highlightjs-agentscript/commit/2173c922c89b5979df232b1a18211afd95926f92))


### 👷 Continuous Integration

* **github-actions:** pin actions to commit SHAs ([#14](https://github.com/dschach/highlightjs-agentscript/issues/14)) ([1a0edf3](https://github.com/dschach/highlightjs-agentscript/commit/1a0edf3ffb1642c562de5be1078e149b4b359299))
* **release-please:** make the first release a beta ([#15](https://github.com/dschach/highlightjs-agentscript/issues/15)) ([636668f](https://github.com/dschach/highlightjs-agentscript/commit/636668fdf716c54ee484d8313aef33c3e2948d7c))
* **release-please:** test each release and stage it on npm ([64f8fc6](https://github.com/dschach/highlightjs-agentscript/commit/64f8fc6a98671917b644f7b35577bf8361c02089))


### 📝 Documentation

* **contributing:** replace the manual build steps with the npm scripts ([b2f4bd3](https://github.com/dschach/highlightjs-agentscript/commit/b2f4bd34c7b92825d005d7ddc56d5f50e7af2c7b))
* **readme:** add the Agent Script summary and update the links ([64f8fc6](https://github.com/dschach/highlightjs-agentscript/commit/64f8fc6a98671917b644f7b35577bf8361c02089))
* **readme:** correct the requirements, release steps, and scope table ([b8058de](https://github.com/dschach/highlightjs-agentscript/commit/b8058de2224efd48dacae57fc6a8ad4a671e2231))
