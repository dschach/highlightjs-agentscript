/*
Language: Agent Script
Description: Agent Script is the Salesforce language for building Agentforce agents (.agent files).
Author: David Schach (https://github.com/dschach)
Website: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html
Category: config, enterprise
*/

/** @type LanguageFn */
export default function agentscript(hljs) {
  const regex = hljs.regex;
  const IDENT_RE = /[A-Za-z_]\w*/;

  // Text before a key, a block, or a prompt marker: the line indentation,
  // and an optional YAML-style list bullet ("- grapheme: ...").
  const LINE_START = /(?<=^[ \t]*(?:-[ \t]+)?)/;

  // Blocks that open with a keyword, a name, and a colon.
  // `topic` is the deprecated name of `subagent`.
  const NAMED_BLOCKS = [
    'start_agent',
    'subagent',
    'topic',
    'connected_subagent',
    'connection',
    'modality'
  ];

  // Top-level blocks that have no name. These names can also be nested
  // properties (for example `system:` in a subagent, or `language:` in
  // `modality voice:`), so they are block keywords only in column 0.
  const TOP_LEVEL_BLOCKS = [
    'system',
    'config',
    'access',
    'context',
    'variables',
    'language',
    'model_config',
    'processors'
  ];

  // Variable, input, and output types.
  const TYPES = [
    'string',
    'number',
    'boolean',
    'object',
    'date',
    'datetime',
    'time',
    'currency',
    'integer',
    'long',
    'id'
  ];

  const BUILT_IN_FUNCTIONS = [
    'len',
    'max',
    'min',
    'to_json',
    'json_path',
    'concat'
  ];

  const KEYWORDS = {
    $pattern: /\b[A-Za-z_]+\b/,
    keyword: [
      'if',
      'else',
      'run',
      'set',
      'with',
      'transition',
      'to',
      'available',
      'when',
      'and',
      'or',
      'not',
      'is',
      'mutable',
      'linked'
    ],
    literal: ['True', 'False', 'None']
  };

  const COMMENT = hljs.COMMENT(/#/, /$/, { relevance: 0 });

  const NUMBER = {
    scope: 'number',
    match: /\b\d+(?:\.\d+)?\b/,
    relevance: 0
  };

  // `@variables.order_id`, `@actions.get_order`, `@MessagingSession.Id`
  const RESOURCE_NAMESPACE = {
    scope: 'variable.language',
    match: regex.concat(/@/, IDENT_RE),
    relevance: 2
  };

  // `.order_id` in `@variables.order_id`, and `.data.Name` after `[3]`
  const PROPERTY = {
    scope: 'property',
    match: regex.concat(/\./, IDENT_RE),
    relevance: 0
  };

  const BUILT_IN = {
    scope: 'built_in',
    match: regex.concat(/\b/, regex.either(...BUILT_IN_FUNCTIONS), /(?=\s*\()/)
  };

  // `...` tells the LLM to fill in the value (slot filling).
  const SLOT_FILL = {
    scope: 'symbol',
    match: /\.\.\./
  };

  // `instructions: ->` starts logic instructions. The arrow follows a key
  // and its colon. Without that context, other languages that use `->`
  // (Erlang, for example) would be detected as Agent Script.
  const LOGIC_ARROW = {
    scope: 'operator',
    match: /(?<=:[ \t]*)->/,
    relevance: 5
  };

  const OPERATOR = {
    scope: 'operator',
    match: /==|!=|<=|>=|<|>|=|\+|-/,
    relevance: 0
  };

  // `with order_id = ...`: the name is the action input that gets the value.
  const WITH_PARAM = {
    match: [/\bwith/, /[ \t]+/, IDENT_RE],
    scope: { 1: 'keyword', 3: 'params' }
  };

  const EXPRESSION = [
    SLOT_FILL,
    RESOURCE_NAMESPACE,
    PROPERTY,
    BUILT_IN,
    NUMBER,
    OPERATOR
  ];

  // `{!@variables.name}` in prompt text and in strings
  const INTERPOLATION = {
    scope: 'subst',
    begin: /\{!/,
    end: /\}/,
    keywords: KEYWORDS,
    contains: [] // filled in below, after STRING exists
  };

  const STRING = {
    scope: 'string',
    begin: /"/,
    end: /"/,
    illegal: /\n/,
    contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
    relevance: 0
  };

  INTERPOLATION.contains = [STRING, ...EXPRESSION];

  /**
   * Gets the indentation of the line that contains a position.
   *
   * @param {string} text
   * @param {number} index
   * @returns {number}
   */
  function indentAt(text, index) {
    const lineStart = text.lastIndexOf('\n', index - 1) + 1;
    return /^[ \t]*/.exec(text.slice(lineStart))[0].length;
  }

  // Prompt instructions and multiline strings start with `|`:
  //
  //     | Greet the user.            (a prompt line)
  //       This line continues it.
  //     description: |              (a multiline string)
  //         Text on the next lines.
  //
  // The text continues on each line that is indented deeper than the line
  // with the `|`. It stops at the first non-blank line that is not.
  const PROMPT = {
    scope: 'string',
    begin: regex.concat(/(?<=^[ \t]*|:[ \t]*)/, /\|/),
    beginScope: 'operator',
    // A newline and the indentation of the next non-blank line, or the
    // last newline of the input. The end must not be zero width: a
    // zero-width end that is ignored stops the scan from moving forward.
    end: /\n[ \t]*(?=\S)|\n[ \t]*(?![\s\S])/,
    returnEnd: true,
    'on:begin': (match, response) => {
      response.data._indent = indentAt(match.input, match.index);
    },
    'on:end': (match, response) => {
      const atEndOfInput = match.index + match[0].length === match.input.length;
      // match[0] is the newline plus the indentation of the next line.
      if (!atEndOfInput && match[0].length - 1 > response.data._indent) {
        response.ignoreMatch();
      }
    },
    contains: [INTERPOLATION],
    relevance: 2
  };

  // `subagent Order_Management:`, `modality voice:`
  const NAMED_BLOCK = {
    match: [
      LINE_START,
      regex.either(...NAMED_BLOCKS),
      /[ \t]+/,
      IDENT_RE,
      /(?=[ \t]*:)/
    ],
    scope: { 2: 'keyword', 4: 'title' },
    relevance: 5
  };

  // `system:`, `config:`, and the other top-level blocks
  const TOP_LEVEL_BLOCK = {
    scope: 'keyword',
    match: regex.concat(/^/, regex.either(...TOP_LEVEL_BLOCKS), /(?=[ \t]*:)/),
    relevance: 2
  };

  // `description:`, `go_to_order:`, `order_id:`
  // `if` and `else` are not keys: `else:` ends with a colon too.
  const KEY = {
    scope: 'attr',
    match: regex.concat(
      LINE_START,
      /(?!(?:if|else)\b)/,
      IDENT_RE,
      /(?=[ \t]*:)/
    ),
    relevance: 0
  };

  const LIST_BULLET = {
    scope: 'bullet',
    match: /(?<=^[ \t]*)-(?=[ \t])/,
    relevance: 0
  };

  // `mutable list[string]`, `linked string`, `query: string`
  // A type name is a type only right after a key and its colon, so that
  // keys such as `id:`, `type:`, and `date:` stay keys.
  const TYPE = {
    scope: 'type',
    match: regex.concat(
      /(?<=:[ \t]*(?:(?:mutable|linked)[ \t]+)?)/,
      regex.either(
        regex.concat(/list\[/, regex.either(...TYPES), /\]/),
        regex.concat(regex.either(...TYPES), /\b/)
      )
    ),
    relevance: 0
  };

  return {
    name: 'Agent Script',
    aliases: ['agentscript', 'agent'],
    case_insensitive: false,
    keywords: KEYWORDS,
    contains: [
      COMMENT,
      STRING,
      PROMPT,
      // One documentation sample writes prompt text right after `->`.
      INTERPOLATION,
      NAMED_BLOCK,
      TOP_LEVEL_BLOCK,
      LIST_BULLET,
      KEY,
      TYPE,
      LOGIC_ARROW,
      WITH_PARAM,
      ...EXPRESSION
    ]
  };
}
