/*
Language: Agentscript
Author: David Schach <dschach@x2od.com>
Category: Salesforce, Force.com, Salesforce Platform, Einstein 1 Platform, Agentforce Platform
Website: https://developer.salesforce.com/
*/

/** @type LanguageFn */
export default function (hljs) {
  const regex = hljs.regex;
  const AGENTSCRIPT_IDENT_RE = '[a-zA-Z][a-zA-Z_0-9]*';
  const AGENTSCRIPT_OPT_RE = '[a-zA-Z_0-9]*';
  const AGENTSCRIPT_IDENT_WORD_RE = '\\b' + AGENTSCRIPT_IDENT_RE + '\\b';
  const ANNOTATION_RE = '@' + AGENTSCRIPT_IDENT_RE;
  const SPACEPARENS_LOOKAHEAD = /(?=\s*\()/;
  //const PARENS_LOOKAHEAD = /(?=\()/;
  const SPACE = /\s+/;
  const OPENCURLY = /\{/;
  const CLOSECURLY = /\s*\}/;
  const OPENPARENS = /\(/;
  const CLOSEPARENS = /\)/;
  const CURLYORNEWLINE = '\s*(?=\}|\n|$)';
  const COMMENT_LEADER = {
    match: /^\s+\*\s+/,
    scope: 'comment',
    relevance: 0
  };
  const URL_RE =
    /(https?):\/\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]/;

  const ACCESSOR = /(?<!\?)\./;
  const NULLSAFE = /\?\./;
  const DOT_NOTATION = [
    { match: ACCESSOR, scope: 'punctuation', relevance: 0 },
    { match: NULLSAFE, scope: 'operator', relevance: 0 }
  ];
  const MM_DD_YYYY = /\d{1,2}\/\d{1,2}\/\d{4}/;
  const YYYY_MM_DD = /\d{4}-\d{1,2}-\d{1,2}/;
  const SALESFORCE_ID = { match: /(?<!\.)\bId\b/, scope: 'type', relevance: 8 };

  /**
   * @param {...(RegExp | string) } args
   * @returns {string}
   */
  function noneOf(...list) {
    return regex.concat('(?!', list.join('|'), ')');
  }

  /* LISTS */

  const NUMBERS = {
    scope: 'number',
    match: regex.either(
      /\b(\d{4}\-\d{2}\-\d{2}T\d{2}\:\d{2}\:\d{2}(\.\d{1,3})?(\-|\+)\d{2}\:\d{2})\b/, //datetime
      /\b(\d{4}\-\d{2}\-\d{2}T\d{2}\:\d{2}\:\d{2}(\.\d{1,3})?(Z)?)\b/, //datetime
      /\b(\d{4}\-\d{2}\-\d{2})\b/, //date
      /\b0(x|X)[0-9a-fA-F_]+(U|u|L|l|UL|Ul|uL|ul|LU|Lu|lU|lu)?\b/, //hex
      /\b0(b|B)[01_]+(U|u|L|l|UL|Ul|uL|ul|LU|Lu|lU|lu)?\b/, //binary
      /\b([0-9]+)?\.[0-9]+((e|E)[0-9]+)?(F|f|D|d|M|m)?\b/, //decimal
      /(-?)\b[0-9]+(e|E)[0-9]+(F|f|D|d|M|m)?\b/, //decimal
      /(-?)\b[0-9]+(F|f|D|d|M|m)\b/, //decimal
      /(-?)\b[0-9]+(U|u|L|l|UL|Ul|uL|ul|LU|Lu|lU|lu)?\b/, //decimal
      /(-?)(\b0[0-9]+|(\b\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?)/ // C_NUMBER_MODE
    ),
    relevance: 0
  };

  // keyword
  const KEYWORD_LIST = [
   
  ];

  const LANGUAGE_VAR_LIST = ['instanceof', 'super', 'this'];

  // keyword
  const ACCESS_MODIFIER_LIST = [
    
  ];

  const TYPES = [
    'anytype|0',
    'blob|0',
    'boolean|0',
    'byte|0',
    'currency|0',
    'date|0',
    'datetime|0',
    'decimal|0',
    'double|0',
    'enum|0',
    'float|0',
    'integer|0',
    'long|0',
    'object|0',
    'pagereference|8',
    'selectoption|8',
    'short|0',
    'sobject|10',
    'string|0',
    'time|0',
    'void|0',
    'float|0'
  ];



  const NAMESPACE_LIST = [
   
  ];

  const SYSTEM_CLASSES = [
   
  ];

  const SYSTEM_ENUMS = [
   
  ];

  const LITERALS = ['false', 'true', 'null'];

  const PUNCTUATION_LIST = [
    ',',
    /;/,
    /(?<=\w)\>/,
    /\<(?=\w)/,
    /\{|\}/,
    /\(|\)/,
    /\{|\}/
  ];

  const PUNCTUATION_COMMA = { match: /,/, scope: 'punctuation', relevance: 0 };

  const OPERATORS_LIST = [
    /--/, // decrement
    /\+\+/, // increment
    /\&\&|\|\|/, // logical
    /\*\=|\/\=|\%\=|\+\=|-\=/, // assignment.compound
    /\&\=|\^\=|<<\=|>>\=|>>>\=|\|\=/, // assignment.compound.bitwise
    /\&|~|\^|\|/, // bitwise
    /<<|>>/, // bitwise.shift
    /<\=|>\=|\s(<|>)\s/, // relational
    /\=\=|!\=/, // comparison
    /\=>/, // map assign
    /!(?=\w)/, // negator
    /(?<=\s)(\?|:)(?=\s)/, // standalone ? or : (ternary operator?)
    NULLSAFE, // null-safe operator
    /(?<=\s)(\?\?)(?=\s)/, // null coalescing operator
    /(?<!\?)\?(?!\?|\.|\[)/, // ternary operator or CONDITIONAL_OPERATOR
    /%[^%]|(?<!\n\s+)\*[^\/]|\/[^\/\*]|(?<!\-)\-(?!\-)|(?<!\+)\+(?!\+)/, // arithmetic
    /(?<!\=|!)\=(?!\=|>)/ // assignment
  ];

  const BUILT_INS = NAMESPACE_LIST.concat(...SYSTEM_CLASSES);

  const KEYWORDS = {
    $pattern: regex.concat(/(?<!\.)/, AGENTSCRIPT_IDENT_WORD_RE), // /(?!\s*\()/),
    keyword: [...KEYWORD_LIST, ...ACCESS_MODIFIER_LIST],
    // 'variable.language': LANGUAGE_VAR_LIST,
    // built_in: BUILT_INS, // handled in NAMESPACES array
    type: TYPES,
    literal: LITERALS
  };

  const RESERVED_WORDS = [
    ...LITERALS,
    ...KEYWORD_LIST,
    ...ACCESS_MODIFIER_LIST,
    ...NAMESPACE_LIST,
    ...SYSTEM_CLASSES,
    ...SYSTEM_ENUMS,
    ...LANGUAGE_VAR_LIST
  ];

  const LANGUAGE_VARS_RE = {
    match: regex.concat(/\b/, regex.either(...LANGUAGE_VAR_LIST), /\b/),
    scope: 'variable.language',
    relevance: 0
  };

  const NAMESPACES = [
   
  ];
  // use this to include comma
  // use comma only for situations where parens will break things
  const PUNCTUATION = [
    {
      match: regex.either(...PUNCTUATION_LIST),
      scope: 'punctuation',
      relevance: 0
    },
    PUNCTUATION_COMMA
  ];

  const STRINGS = hljs.inherit(hljs.APOS_STRING_MODE, {
    scope: 'string',
    relevance: 0,
    contains: [{ match: /\\'/, scope: 'literal', relevance: 0 }]
  });

  const COMMENT_STRINGS = [
    { begin: '`', end: '`', scope: 'string' },
    { begin: /'/, end: /'/, scope: 'string' },
    { begin: /"/, end: /"/, scope: 'string' }
  ];

  const COMMENT_LINE = hljs.COMMENT('//', /[$\n]/, { relevance: 0 });

  const COMMENT_BLOCK = hljs.COMMENT('/\\*', '\\*/', {
    relevance: 0,
   
  });

  const COMMENTS = [COMMENT_BLOCK, COMMENT_LINE,COMMENT_LEADER];

  const OPERATORS = {
    match: regex.either(...OPERATORS_LIST),
    scope: 'operator',
    relevance: 0
  };

  const COLLECTIONS = [
    {
      //scope: 'clause: collection',
      begin: /\b(list|set|map)(?=\s*<)/,
      beginScope: 'type',
      end: /\>+/,
      endScope: 'punctuation',
      contains: [
        { match: /\<|\,/, scope: 'punctuation' },
        { match: AGENTSCRIPT_IDENT_WORD_RE, scope: 'type' }
      ],
      relevance: 8
    },
    {
      // array reference (only has integer in array)
      match: [
        regex.optional(AGENTSCRIPT_IDENT_WORD_RE),
        /\[/,
        regex.optional(/\d+/),
        /\]/
      ],
      scope: { 1: 'variable', 2: 'punctuation', 3: 'number', 4: 'punctuation' }
    },
    {
      // type[] var = new type[]{values}
      match: [AGENTSCRIPT_IDENT_RE, /\[\]/], // array notation
      scope: { 1: 'type', 2: 'punctuation' },
      relevance: 0
    }
  ];


  const VAR_ASSIGN = [
    {
      // mynum =
      // could also be a collection variable
      match: [/(?<!\.)/, AGENTSCRIPT_IDENT_WORD_RE, /\s*(?=\=[^\>])/],
      scope: { 2: 'variable' },
      relevance: 0
    },
    {
      // MyType mynum =
      match: [AGENTSCRIPT_IDENT_WORD_RE, '(?=\\s+' + AGENTSCRIPT_IDENT_RE + /\s*\=/ + ')'],
      scope: { 1: 'type' },
      relevance: 0
    },
    {
      match: [AGENTSCRIPT_IDENT_WORD_RE, SPACE, AGENTSCRIPT_IDENT_WORD_RE, /\s*(?=\=[^\>])/],
      scope: { 1: 'type', 3: 'variable' },
      relevance: 0
    }
  ];
  const CASTING = {
    // Casting
    match: [/(?<=\=\s*\()/, AGENTSCRIPT_IDENT_RE, '(?=\\)\\s*' + AGENTSCRIPT_IDENT_RE + ')'],
    scope: { 2: 'type' },
    relevance: 0
  };
  const INSTANTIATE_TYPE = {
    // Account a = new Account(Name = 'test account);
    match: [/\bnew\s+/, AGENTSCRIPT_IDENT_RE, SPACEPARENS_LOOKAHEAD],
    scope: { 2: 'type' },
    relevance: 0
  };

  let PARAMS_CALL = {
    begin: OPENPARENS,
    beginScope: 'punctuation',
    end: CLOSEPARENS,
    endScope: 'punctuation',
    relevance: 0,
    keywords: KEYWORDS,
    contains: []
  };

  const METHOD_CALL = [
    {
      match: [/(?<=\.)/, AGENTSCRIPT_IDENT_RE, SPACEPARENS_LOOKAHEAD],
      scope: { 2: 'title.function.invoke' },
      relevance: 1,
      contains: [...DOT_NOTATION],
      starts: PARAMS_CALL
    },
    {
      match: [
        /^\s*/,
        noneOf(...KEYWORD_LIST),
        AGENTSCRIPT_IDENT_RE,
        SPACEPARENS_LOOKAHEAD
      ],
      scope: { 3: 'title.function.invoke' },
      relevance: 1,
      starts: PARAMS_CALL
    }
  ];

  PARAMS_CALL.contains = [
    STRINGS,
    INSTANTIATE_TYPE,
    COMMENTS,
    OPERATORS,
    COLLECTIONS,
    NAMESPACES,
    NUMBERS,
    SALESFORCE_ID,
    METHOD_CALL,
    {
      keywords: { KEYWORDS },
      // mymethod(var1, var2); comma-separated list
      // must be followed by comma or paren
      match: regex.concat(
        /(?<=\s|\(|\,)/,
        noneOf(...LITERALS),
        AGENTSCRIPT_IDENT_RE,
        /\b/,
        /(?!\.)/
      ),
      scope: 'variable',
      relevance: 0
    },
    { match: /\(|\,|\./, scope: 'punctuation', relevance: 0 },
    { match: AGENTSCRIPT_IDENT_RE, scope: 'variable' }
  ];

  const PARAMS_DECLARATION = {
    scope: 'params', // NOTE: declaration
    // no begin because only started from method declaration
    end: CLOSEPARENS,
    endScope: 'punctuation',
    relevance: 1,
    keywords: KEYWORDS,
    contains: [
      NUMBERS,
      STRINGS,
      COMMENTS,
      COLLECTIONS,
      ...NAMESPACES,
      { match: /\,|\(/, scope: 'punctuation' },
      SALESFORCE_ID,
      {
        match: [/(?<=\(|\,)\s*/, AGENTSCRIPT_IDENT_RE, /(?=\s)/],
        scope: { 2: 'type' }
      },
      {
        // mymethod(Date myDate, Date yourDate); highlights second part of each parameter
        // must be followed by comma or paren
        match: [SPACE, AGENTSCRIPT_IDENT_RE, /\s*(?=[,)])/],

        scope: { 2: 'variable' }
      }
    ]
  };


  const SWITCH_STATEMENT = {
    match: [/\bswitch\s+on\s+/, AGENTSCRIPT_IDENT_RE],
    scope: { 1: 'keyword', 2: 'variable' }
  };




  const FOR_LOOP = {
    match: [
      /\bfor\b\s*/,
      OPENPARENS,
      AGENTSCRIPT_IDENT_RE,
      SPACE,
      AGENTSCRIPT_IDENT_RE,
      /\s*/,
      /:/
    ],
    scope: { 3: 'type', 5: 'variable', 7: 'operator' }
  };

  const THIS = {
    match: regex.concat('(?<=this.)', AGENTSCRIPT_IDENT_RE, '(?!\\()'),
    scope: 'variable'
  };

  const PROPERTY = {
    match: [
      regex.concat(/\b/, noneOf(...RESERVED_WORDS)),
      AGENTSCRIPT_IDENT_RE,
      /(?=\s*\{)/
    ],
    scope: { 2: 'property' },
    relevance: 0
  };

  const ILLEGALS = [
  ];

  const AGENTSCRIPT_PARTS = [
    COMMENTS,
    STRINGS,
    NUMBERS,
    CASTING,
    COLLECTIONS,
    FOR_LOOP,
    METHOD_CALL,
    INSTANTIATE_TYPE,
    LANGUAGE_VARS_RE,
    NAMESPACES,
    SALESFORCE_ID,
    SWITCH_STATEMENT,
    VAR_ASSIGN,
    OPERATORS, // includes null-safe
    PUNCTUATION, // includes comma
    DOT_NOTATION,
    THIS,
    PROPERTY
    // the last coloring to do is to eat the unclaimed variables
    /* {
        match: [regex.concat(/\b/, noneOf(...RESERVED_WORDS).concat([/\./]),/\b/),  AGENTSCRIPT_IDENT_WORD_RE, ';'],
        scope: {2: 'variable', 3: 'punctuation'},
        keywords: KEYWORDS
      } */
  ];

  return {
    name: 'Agentscript',
    aliases: ['agentscript', 'agentforce'],
    case_insensitive: true, // language is case-insensitive
    disableAutodetect: false,
    ignoreIllegals: false,
    keywords: KEYWORDS,
    beginKeywords: 'Id', //TODO: Check this
    illegal: ILLEGALS,
    contains: [...AGENTSCRIPT_PARTS]
  };

}
