/*! `agentscript` grammar compiled for Highlight.js 11.13.0 */
var hljsAgentscript = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/languages/agentscript.js
  var agentscript_exports = {};
  __export(agentscript_exports, {
    default: () => agentscript
  });
  function agentscript(hljs) {
    const regex = hljs.regex;
    const IDENT_RE = /[A-Za-z_]\w*/;
    const LINE_START = /(?=[A-Za-z_])(?<=^[ \t]*(?:-[ \t]+)?)/;
    const NAMED_BLOCKS = ["start_agent", "subagent", "topic", "connected_subagent", "connection", "modality"];
    const TOP_LEVEL_BLOCKS = ["system", "config", "access", "context", "variables", "connection", "knowledge", "language", "model_config", "processors"];
    const TYPES = ["string", "number", "boolean", "object", "date", "datetime", "time", "timestamp", "currency", "integer", "long", "id"];
    const KEYWORDS = {
      $pattern: /\b[A-Za-z_]+\b/,
      // The last 4 are the word operators from the Agent Script operator
      // reference. IS_NOT matches `is not` as 1 keyword.
      keyword: ["if", "else", "run", "set", "with", "transition", "to", "available", "when", "mutable", "linked", "escalate", "and", "or", "not", "is"],
      literal: ["True", "False", "None"]
    };
    const COMMENT = hljs.COMMENT(/#/, /$/, { contains: [{ match: / +(?= )/, relevance: 0 }], relevance: 0 });
    const NUMBER = {
      scope: "number",
      match: /\b\d+(?:\.\d+)?\b/,
      relevance: 0
    };
    const RESOURCE_NAMESPACE = {
      scope: "built_in",
      match: regex.concat(/@/, IDENT_RE),
      // Decorators, annotations, and mentions in other languages look the same.
      relevance: 0
    };
    const KNOWN_NAMESPACE = {
      scope: "built_in",
      match: /@(?:variables|outputs|utils|subagent|start_agent|connected_subagent|system_variables|MessagingSession|MessagingEndUser|VoiceCall)(?=\.)|(?=@)(?<=\brun |\{!|\bto |: ?|= ?)@(?:actions|inputs|topic|knowledge)(?=\.)/,
      relevance: 10
    };
    const UTILITY = {
      match: [/(?<=@utils)\./, IDENT_RE],
      scope: { 2: "keyword" }
    };
    const SYSTEM_VARIABLE = {
      scope: "built_in",
      match: regex.concat(/(?<=@system_variables)\./, IDENT_RE),
      relevance: 0
    };
    const PROPERTY = {
      scope: "variable",
      match: regex.concat(/\./, IDENT_RE),
      relevance: 0
    };
    const FUNCTION_CALL = {
      scope: "title.function.invoke",
      match: regex.concat(/\b(?!(?:and|or|not|is|if|else|when|to|with|run|set)\b)/, IDENT_RE, /(?=\()/),
      relevance: 0
    };
    const SLOT_FILL = {
      scope: "symbol",
      match: /\.\.\./
    };
    const LOGIC_ARROW = {
      scope: "punctuation",
      match: /(?=->)(?<=:[ \t]*)->/,
      relevance: 2
    };
    const OPERATOR = {
      scope: "operator",
      match: /==|!=|<=|>=|<|>|=|\+|-/,
      relevance: 0
    };
    const IS_NOT = {
      scope: "keyword",
      match: /\bis[ \t]+not\b/,
      relevance: 0
    };
    const ASK_FOR = {
      scope: "keyword",
      match: /\bask[ \t]+for\b/
    };
    const WITH_PARAM = {
      match: [/\bwith/, /[ \t]+/, IDENT_RE],
      scope: { 1: "keyword", 3: "attr" }
    };
    const QUOTED_NAME_RE = /"[^"\n]*"/;
    const WITH_QUOTED_PARAM = {
      match: [/\bwith/, /[ \t]+/, QUOTED_NAME_RE, /(?=[ \t]*=(?!=))/],
      scope: { 1: "keyword", 3: "attr" },
      relevance: 0
    };
    const NEXT_WITH_PARAM = {
      scope: "attr",
      match: regex.concat(/(?=[A-Za-z_"])(?<=,[ \t]*)/, regex.either(IDENT_RE, QUOTED_NAME_RE), /(?=[ \t]*=(?!=))/),
      relevance: 0
    };
    const PLACEHOLDER = {
      match: [/</, IDENT_RE, />/],
      scope: { 1: "variable", 2: "variable", 3: "variable" },
      relevance: 0
    };
    const PUNCTUATION = {
      //scope: 'punctuation',
      match: /[:[\]]/,
      relevance: 0
    };
    const NAMED_ARGUMENT = {
      scope: "attr",
      match: regex.concat(/(?=[A-Za-z_])(?<=[(,][ \t]*)/, IDENT_RE, /(?=[ \t]*=(?!=))/),
      relevance: 0
    };
    const EXPRESSION = [
      PLACEHOLDER,
      SLOT_FILL,
      KNOWN_NAMESPACE,
      RESOURCE_NAMESPACE,
      UTILITY,
      SYSTEM_VARIABLE,
      PROPERTY,
      FUNCTION_CALL,
      NAMED_ARGUMENT,
      NUMBER,
      IS_NOT,
      OPERATOR,
      PUNCTUATION
    ];
    const INTERPOLATION = {
      scope: "subst",
      begin: /\{!/,
      end: /\}/,
      keywords: KEYWORDS,
      contains: []
      // filled in below, after STRING exists
    };
    const STRING = {
      scope: "string",
      begin: /"/,
      end: /"/,
      illegal: /\n/,
      contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
      relevance: 0
    };
    const URI_STRING = {
      scope: "string",
      begin: regex.concat(/(?=")(?<=^[ \t]*(?:-[ \t]+)?(?:target|model)[ \t]*:[ \t]*)/, /"/, /(?=[A-Za-z]\w*:\/\/)/),
      end: /"/,
      illegal: /\n/,
      contains: [
        {
          // `https://example.com`: a web address, not a Salesforce scheme.
          // This rule must be first, because the scheme rule also matches it.
          scope: "link",
          match: /(?<=")https?:\/\/[^"\n]*/,
          relevance: 0
        },
        {
          // `flow://`
          scope: "built_in",
          match: /(?<=")[A-Za-z]\w*:\/\//,
          relevance: 0
        },
        {
          // `Get_Order`, `Namespace__Get_Order`, or `Server/tool`
          scope: "title.class",
          match: /(?<=:\/\/)[^"\n]+/,
          relevance: 0
        }
      ],
      relevance: 0
    };
    const GROUP = {
      begin: /(?<![\w\])])\(/,
      end: /\)/,
      beginScope: "operator",
      endScope: "operator",
      keywords: KEYWORDS,
      contains: [],
      // filled in below
      relevance: 0
    };
    const CALL_ARGUMENTS = {
      begin: /(?<=\w)\(/,
      end: /\)/,
      beginScope: "punctuation",
      endScope: "punctuation",
      keywords: KEYWORDS,
      contains: [],
      // filled in below
      relevance: 0
    };
    EXPRESSION.push(GROUP, CALL_ARGUMENTS);
    GROUP.contains = [STRING, ...EXPRESSION];
    CALL_ARGUMENTS.contains = [STRING, ...EXPRESSION];
    INTERPOLATION.contains = [STRING, ...EXPRESSION];
    function indentAt(text, index) {
      const lineStart = text.lastIndexOf("\n", index - 1) + 1;
      return /^[ \t]*/.exec(text.slice(lineStart))[0].length;
    }
    function nextContent(text, index) {
      const line = /[^\n]*(?:\n[ \t\r]*|$)/y;
      line.lastIndex = index;
      while (line.lastIndex < text.length) {
        line.test(text);
        const char = text[line.lastIndex];
        if (char !== "#" && char !== "\n" && char !== void 0) return line.lastIndex;
      }
      return -1;
    }
    const PROMPT = {
      begin: regex.concat(/(?=\|)(?<=^[ \t]*|:[ \t]*)/, /\|/),
      beginScope: "punctuation",
      // A newline and the indentation of the next non-blank line, or the
      // last newline of the input. The end must not be zero width: a
      // zero-width end that is ignored stops the scan from moving forward.
      end: /\n[ \t]*(?=\S)|\n[ \t]*(?![\s\S])/,
      returnEnd: true,
      "on:begin": (match, response) => {
        response.data._indent = indentAt(match.input, match.index);
        response.data._textUntil = 0;
      },
      "on:end": (match, response) => {
        const { data } = response;
        const nextLine = match.index + match[0].length;
        if (nextLine === match.input.length) return;
        let continues = match[0].length - 1 > data._indent || nextLine <= data._textUntil;
        if (!continues && match.input[nextLine] === "#") {
          const content = nextContent(match.input, nextLine);
          continues = content !== -1 && indentAt(match.input, content) > data._indent;
          if (continues) data._textUntil = content;
        }
        if (continues) response.ignoreMatch();
      },
      contains: [
        {
          scope: "string",
          begin: /(?=\S)/,
          endsWithParent: true,
          returnEnd: true,
          contains: [INTERPOLATION],
          relevance: 0
        }
      ],
      relevance: 0
    };
    const ARROW_PROMPT = {
      scope: "string",
      begin: /(?=[^\s#|])(?<=:[ \t]*->[ \t]+)/,
      end: /$/,
      contains: [INTERPOLATION],
      relevance: 0
    };
    const NAMED_BLOCK = {
      match: [LINE_START, regex.either(...NAMED_BLOCKS), /[ \t]+/, IDENT_RE, /(?=[ \t]*:)/],
      scope: { 2: "keyword", 4: "title" },
      relevance: 5
    };
    const AGENT_BLOCK = {
      ...NAMED_BLOCK,
      match: [LINE_START, /start_agent|(?:connected_)?subagent|modality/, /[ \t]+/, IDENT_RE, /(?=[ \t]*:)/],
      relevance: 10
    };
    const TOP_LEVEL_BLOCK = {
      scope: "keyword",
      match: regex.concat(/^/, regex.either(...TOP_LEVEL_BLOCKS), /(?=[ \t]*:)/),
      relevance: 2
    };
    const KEY = {
      scope: "attr",
      match: regex.concat(LINE_START, /(?!(?:if|else)\b)/, IDENT_RE, /(?=[ \t]*:)/),
      relevance: 0
    };
    const QUOTED_KEY = {
      scope: "attr",
      match: regex.concat(/(?=")(?<=^[ \t]*)/, QUOTED_NAME_RE, /(?=[ \t]*:)/),
      relevance: 0
    };
    const AGENT_KEY = {
      scope: "attr",
      match: regex.concat(
        LINE_START,
        /(?:before_reasoning|after_reasoning|developer_name|agent_label|agent_type|default_agent_user|require_user_confirmation|is_displayable|is_used_by_planner|filter_from_agent|include_in_progress_indicator|progress_indicator_message|adaptive_response_allowed|additional_locales)(?=[ \t]*:)/
      ),
      relevance: 10
    };
    const DECLARATION = {
      scope: "keyword",
      match: /(?=[ml])(?<=:[ \t]*)(?:mutable|linked)(?=[ \t]+[a-z])|\bavailable(?=[ \t]+when\b)/,
      relevance: 10
    };
    const LIST_BULLET = {
      scope: "bullet",
      match: /(?=-)(?<=^[ \t]*)-(?=[ \t])/,
      relevance: 0
    };
    const TYPE = {
      scope: "type",
      match: regex.concat(
        /(?=[a-z])(?<=:[ \t]*(?:(?:mutable|linked)[ \t]+)?)/,
        regex.either(regex.concat(/list\[/, regex.either(...TYPES), /\]/), regex.concat(regex.either(...TYPES), /\b/))
      ),
      relevance: 0
    };
    return {
      name: "Agent Script",
      aliases: ["agentscript", "agent-script", "agent", "aiforce"],
      case_insensitive: false,
      keywords: KEYWORDS,
      contains: [
        COMMENT,
        URI_STRING,
        // These 2 rules must be before STRING, because they can start with `"`.
        QUOTED_KEY,
        NEXT_WITH_PARAM,
        STRING,
        PROMPT,
        ARROW_PROMPT,
        AGENT_BLOCK,
        NAMED_BLOCK,
        TOP_LEVEL_BLOCK,
        LIST_BULLET,
        AGENT_KEY,
        KEY,
        DECLARATION,
        TYPE,
        LOGIC_ARROW,
        ASK_FOR,
        WITH_PARAM,
        WITH_QUOTED_PARAM,
        ...EXPRESSION
      ]
    };
  }
  return __toCommonJS(agentscript_exports);
})();
hljsAgentscript = hljsAgentscript.default;
hljs.registerLanguage('agentscript', hljsAgentscript);
