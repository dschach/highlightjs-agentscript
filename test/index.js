require('should');
const promisify = require('util').promisify;
const path = require('path');
const hljs = require('highlight.js');
const fs = require('fs');
const hljsDefineAgentscript = require('../src/languages/agentscript');
hljs.registerLanguage('agentscript', hljsDefineAgentscript);

const readdir = promisify(fs.readdir);
const readFile = promisify(fs.readFile);

describe('Agentscript syntax highlighting', () => {
  async function itShouldPerformSyntaxHighlighting() {
    hljs.registerLanguage('agentscript', hljsDefineAgentscript);
    const files = (await readdir(path.join(__dirname, 'markup/agentscript')))
      .filter(f => !f.includes('.expect.'));
    const scenarios = files.map(f => f.replace(/\.txt$/, ''));
    scenarios.forEach(scenario => {
      it(`should perform syntax highlighting on ${scenario}`, async () => {
        const file = `${scenario}.txt`;
        const filePath = path.join(__dirname, 'markup/agentscript', file);
        const expectFilePath = filePath.replace('.txt', '.expect.txt');
        const code = await readFile(filePath, 'utf-8');
        const expected = await readFile(expectFilePath, 'utf-8');
        const result = hljs.highlight('agentscript', code);
        const actual = result.value;
        actual.trim().should.eql(expected.trim(), file);
      });
    })
  }

  itShouldPerformSyntaxHighlighting();

  // The following test is ignored because the language detected is java.
  // Since the Agentscript syntax can be confused with Java, I don't think we should use "highlightAuto" (as it will produce unexpected results)
  xit('should detect agentscript language', async () => {
    var code = await readFile(path.join(__dirname, 'detect/agentscript', 'agentscriptdetect.txt'), 'utf-8');
    var actual = hljs.highlightAuto(code).language;
    actual.should.eql('agentscript');
  });
});
