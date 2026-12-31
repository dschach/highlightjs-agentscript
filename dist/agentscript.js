/*! `agentscript` grammar compiled for Highlight.js 11.13.0 */
"use strict";
var hljsAgentscript = (function () {

	/*
	Language: Agent Script
	Description: Agent Script is the Salesforce language for building Agentforce agents (.agent files).
	Author: David Schach (https://github.com/dschach)
	Website: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html
	Category: config, enterprise
	*/

	/** @type LanguageFn */
	function agentscript(hljs) {
		const regex = hljs.regex;
		const IDENT_RE = /[A-Za-z_]\w*/;

		// Text before a key, a block, or a prompt marker: the line indentation,
		// and an optional YAML-style list bullet ("- grapheme: ...").
		const LINE_START = /(?=[A-Za-z_])(?<=^[ \t]*(?:-[ \t]+)?)/;

		// Blocks with a name that are only in Agent Script, as in `subagent Orders:`
		const AGENT_BLOCKS = ['start_agent', 'subagent', 'connected_subagent', 'modality'];

		// Blocks that open with a keyword, a name, and a colon.
		// `topic` is the deprecated name of `subagent`.
		// `orchestrator`, `workflow`, and `trigger` are in the official parser
		// (https://github.com/salesforce/agentscript), but not yet in the reference.
		const NAMED_BLOCKS = [...AGENT_BLOCKS, 'topic', 'connection', 'orchestrator', 'workflow', 'trigger'];

		// Top-level blocks that have no name. These names can also be nested
		// properties (for example `system:` in a subagent, or `language:` in
		// `modality voice:`), so they are block keywords only in column 0.
		// `connection` is also in NAMED_BLOCKS, as in `connection messaging:`.
		const TOP_LEVEL_BLOCKS = [
			'system',
			'config',
			'access',
			'context',
			'variables',
			'connection',
			'knowledge',
			'language',
			'model_config',
			'processors',
			'mcp_servers',
			'live',
			'skill_definitions'
		];

		// These blocks can have a name, as in `workflow Refund:`, or no name, as in
		// `trigger:`. CI files in YAML also start with `trigger:` or `workflow:`, so
		// the form with no name adds no relevance.
		const OPTIONAL_NAME_BLOCKS = ['orchestrator', 'workflow', 'trigger'];

		// Top-level blocks with names that are also common in YAML files, so they add
		// no relevance. `actions:` is a nested key in a subagent, so it is a block
		// keyword only in column 0.
		const COMMON_NAME_BLOCKS = ['actions', 'workflows', 'bundles'];

		// Variable, input, and output types.
		const TYPES = ['string', 'number', 'boolean', 'object', 'date', 'datetime', 'time', 'timestamp', 'currency', 'integer', 'long', 'id'];

		// Property keys that are only in Agent Script
		const AGENT_KEYS = [
			'before_reasoning',
			'after_reasoning',
			'developer_name',
			'agent_label',
			'agent_type',
			'default_agent_user',
			'require_user_confirmation',
			'is_displayable',
			'is_used_by_planner',
			'filter_from_agent',
			'include_in_progress_indicator',
			'progress_indicator_message',
			'adaptive_response_allowed',
			'additional_locales'
		];

		// Resource namespaces that are only in Agent Script, as in `@subagent.`
		const AGENT_NAMESPACES = ['subagent', 'start_agent', 'connected_subagent', 'system_variables', 'MessagingSession', 'MessagingEndUser', 'VoiceCall'];

		// Resource namespaces that other languages also use after `@`
		const SHARED_NAMESPACES = ['variables', 'outputs', 'utils', 'actions', 'inputs', 'topic', 'knowledge'];

		// Words that can come before `(` and are not function names
		const NOT_FUNCTIONS = ['and', 'or', 'not', 'is', 'if', 'else', 'elif', 'when', 'to', 'with', 'run', 'set'];

		const KEYWORDS = {
			$pattern: /\b[A-Za-z_]+\b/,
			// The last 4 are the word operators from the Agent Script operator
			// reference. IS_NOT matches `is not` as 1 keyword.
			// Agent Script does not support `elif` now. It is here in case Salesforce
			// adds it, with no relevance, because it is a Python keyword.
			keyword: ['if', 'else', 'elif|0', 'run', 'set', 'with', 'transition', 'to', 'available', 'when', 'mutable', 'linked', 'escalate', 'end_session', 'and', 'or', 'not', 'is'],
			literal: ['True', 'False', 'None']
		};

		// The inner rule consumes a run of spaces in 1 step, apart from the last space.
		// Without it, the rules in `hljs.COMMENT` read the run again from each space,
		// so a long run takes quadratic time.
		const COMMENT = hljs.COMMENT(/#/, /$/, { contains: [{ match: / +(?= )/, relevance: 0 }], relevance: 0 });

		// `12`, `1.5`, `5.`, and `.5`. A `.` after a name, `)`, `]`, or `}` is not the
		// start of a number. A `.` after the digits is part of the number, but not
		// before a name or another `.`.
		const NUMBER = {
			scope: 'number',
			match: /\b\d+(?:\.\d+\b|\.(?![\w.])|\b)|(?<![\w\])}.])\.\d+\b/,
			relevance: 0
		};

		// `2025-09-04`, `2025-09-04T12:01:59.123Z`, and `2025-09-04T12:01+10:00`: a
		// date or a date and time is 1 value, so it has the same scope as a number.
		// The official parser accepts `Z`, but not yet an offset such as `+10:00`.
		const DATETIME = {
			scope: 'number',
			match: /\b\d{4}-\d{2}-\d{2}(?:T\d{1,2}(?::\d{2}){0,2}(?:\.\d+)?(?:Z|[-+]\d{2}:\d{2})?)?\b/,
			relevance: 0
		};

		// `@variables.order_id`, `@actions.get_order`, `@MessagingSession.Id`
		const RESOURCE_NAMESPACE = {
			scope: 'built_in',
			match: regex.concat(/@/, IDENT_RE),
			// Decorators, annotations, and mentions in other languages look the same.
			relevance: 0
		};

		// Namespaces of Agent Script. `@variables.`, `@outputs.`, `@utils.`,
		// `@actions.`, `@inputs.`, `@topic.`, and `@knowledge.` are also instance
		// variables in Ruby and CoffeeScript, and decorators in Python and
		// TypeScript, so they count only in a position that Agent Script uses.
		const KNOWN_NAMESPACE = {
			scope: 'built_in',
			match: regex.either(
				regex.concat(/@/, regex.either(...AGENT_NAMESPACES), /(?=\.)/),
				regex.concat(/(?=@)(?<=\brun |\{!|\bto |: ?|= ?)@/, regex.either(...SHARED_NAMESPACES), /(?=\.)/)
			),
			relevance: 10
		};

		// `transition` in `@utils.transition`, and `setVariables` in
		// `@utils.setVariables`: Agent Script defines these commands, so each name is
		// a keyword, as in the statement `transition to`.
		const UTILITY = {
			match: [/(?<=@utils)\./, IDENT_RE],
			scope: { 2: 'keyword' }
		};

		// `.user_input` in `@system_variables.user_input`: the system variables
		// are built in, so the `.` and the name are `built_in`.
		const SYSTEM_VARIABLE = {
			scope: 'built_in',
			match: regex.concat(/(?<=@system_variables)\./, IDENT_RE),
			relevance: 0
		};

		// `.order_id` in `@variables.order_id`, and `.data.Name` after `[3]`
		const PROPERTY = {
			scope: 'variable',
			match: regex.concat(/\./, IDENT_RE),
			relevance: 0
		};

		// `concat(...)`, `len(...)`, `json_path(...)`: a name right before `(`.
		// Keywords and word operators, as in `not (...)`, are not functions.
		const FUNCTION_CALL = {
			scope: 'title.function.invoke',
			match: regex.concat(/\b/, `(?!${regex.either(...NOT_FUNCTIONS)}\\b)`, IDENT_RE, /(?=\()/),
			relevance: 0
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
			match: /(?=->)(?<=:[ \t]*)->/,
			relevance: 2
		};

		// The `|` that starts a prompt or a multiline string
		const PIPE = {
			scope: 'operator',
			match: regex.concat(/(?=\|)(?<=^[ \t]*|:[ \t]*)/, /\|/)
		};

		// The symbol operators: comparison (`==`, `!=`, `<`, `<=`, `>`, `>=`) and
		// arithmetic (`+`, `-`, `*`, `/`). The Agent Script operator reference does
		// not list `*` and `/`, but the official parser accepts them.
		// `=` assigns a value in `set` and `with`.
		const OPERATOR = {
			scope: 'operator',
			match: /==|!=|<=|>=|[<>=+\-*/]/,
			relevance: 0
		};

		// `is not` is 1 operator with 2 words. Like `and`, `or`, `not`, and `is`, it
		// is a keyword.
		const IS_NOT = {
			scope: 'keyword',
			match: /\bis[ \t]+not\b/,
			relevance: 0
		};

		// `ask for @variables.patient_city` collects one value from the customer.
		// `for` is a keyword only after `ask`.
		const ASK_FOR = {
			scope: 'keyword',
			match: /\bask[ \t]+for\b/
		};

		// `say "Goodbye"` sends a fixed message. `say` is a keyword only before a
		// string. Perl and Ruby have the same statement, so it adds no relevance.
		const SAY = {
			scope: 'keyword',
			match: /\bsay(?=[ \t]*")/,
			relevance: 0
		};

		// `with order_id = ...`: the name is an action input. It is the same name
		// as the key under the action's `inputs:`, so it gets the same scope as a
		// key.
		const WITH_PARAM = {
			match: [/\bwith/, /[ \t]+/, IDENT_RE],
			scope: { 1: 'keyword', 3: 'attr' }
		};

		// An input of a prompt template has a name in quotes, because of its `:`.
		// It is a name, not a value, so it has the same scope as other input names.
		const QUOTED_NAME_RE = /"[^"\n]*"/;

		// `with "Input:email" = ...`
		const WITH_QUOTED_PARAM = {
			match: [/\bwith/, /[ \t]+/, QUOTED_NAME_RE, /(?=[ \t]*=(?!=))/],
			scope: { 1: 'keyword', 3: 'attr' },
			relevance: 0
		};

		// `b` in `with a=1, b=2`: each input name after the first one. This rule is only
		// at the top level, where a comma is not inside `( )`. Inside `( )`, a name
		// after a comma is a NAMED_ARGUMENT.
		const NEXT_WITH_PARAM = {
			scope: 'attr',
			match: regex.concat(/(?=[A-Za-z_"])(?<=,[ \t]*)/, regex.either(IDENT_RE, QUOTED_NAME_RE), /(?=[ \t]*=(?!=))/),
			relevance: 0
		};

		// `<value1>` and `<separator>`: a placeholder in a syntax sample, as in
		// `concat(<value1>, <value2>, ..., sep="<separator>")`. It is 1 match, so
		// `<` and `>` are not operators. Each of the 3 parts has its own scope.
		const PLACEHOLDER = {
			match: [/</, IDENT_RE, />/],
			scope: { 1: 'variable', 2: 'variable', 3: 'variable' },
			relevance: 0
		};

		// The `:` after a key or a block name, and the `[`, `:`, and `]` of an
		// index or a slice, as in `[3]` and `[0:5]`. For now the rule only consumes
		// them, with no scope.
		const PUNCTUATION = {
			//scope: 'punctuation',
			match: /[:[\]]/,
			relevance: 0
		};

		// `sep="-"` in `concat(..., sep="-")`: a named argument of a function
		const NAMED_ARGUMENT = {
			scope: 'attr',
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
			DATETIME,
			NUMBER,
			IS_NOT,
			OPERATOR,
			PUNCTUATION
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

		// `"flow://Get_Order"` after `target:`, and `"model://..."` after `model:`.
		// The key and the `://` give the context, so there is no list of schemes:
		// Salesforce adds schemes, and its documentation does not name them all.
		// The quotes stay `string`. A value with no `://` is a STRING.
		const URI_STRING = {
			scope: 'string',
			begin: regex.concat(/(?=")(?<=^[ \t]*(?:-[ \t]+)?(?:target|model)[ \t]*:[ \t]*)/, /"/, /(?=[A-Za-z]\w*:\/\/)/),
			end: /"/,
			illegal: /\n/,
			contains: [
				{
					// `https://example.com`: a web address, not a Salesforce scheme.
					// This rule must be first, because the scheme rule also matches it.
					scope: 'link',
					match: /(?<=")https?:\/\/[^"\n]*/,
					relevance: 0
				},
				{
					// `flow://`
					scope: 'built_in',
					match: /(?<=")[A-Za-z]\w*:\/\//,
					relevance: 0
				},
				{
					// `Get_Order`, `Namespace__Get_Order`, or `Server/tool`
					scope: 'title.class',
					match: /(?<=:\/\/)[^"\n]+/,
					relevance: 0
				}
			],
			relevance: 0
		};

		// `( )` that group a condition are the grouping operator:
		// `(@variables.x or @variables.y) and @variables.z`.
		const GROUP = {
			begin: /(?<![\w\])])\(/,
			end: /\)/,
			beginScope: 'operator',
			endScope: 'operator',
			keywords: KEYWORDS,
			contains: [], // filled in below
			relevance: 0
		};

		// The `( )` of a function call, as in `len(...)`, are punctuation, not
		// operators. This mode keeps the pairs balanced, so that `)` in
		// `(len(x) > 1)` does not end the group.
		const CALL_ARGUMENTS = {
			begin: /(?<=\w)\(/,
			end: /\)/,
			beginScope: 'punctuation',
			endScope: 'punctuation',
			keywords: KEYWORDS,
			contains: [], // filled in below
			relevance: 0
		};

		EXPRESSION.push(GROUP, CALL_ARGUMENTS);
		GROUP.contains = [STRING, ...EXPRESSION];
		CALL_ARGUMENTS.contains = [STRING, ...EXPRESSION];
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

		/**
		 * Gets the position of the first character after a `#` line that is not in a
		 * blank line or another `#` line. Returns -1 if there is none.
		 *
		 * @param {string} text
		 * @param {number} index
		 * @returns {number}
		 */
		function nextContent(text, index) {
			const line = /[^\n]*(?:\n[ \t\r]*|$)/y;
			line.lastIndex = index;
			while (line.lastIndex < text.length) {
				line.test(text);
				const char = text[line.lastIndex];
				if (char !== '#' && char !== '\n' && char !== undefined) return line.lastIndex;
			}
			return -1;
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
		//
		// A `#` in the text is text, also at the start of a line. The official parser
		// (https://github.com/salesforce/agentscript) sends it to the LLM. A `#` line
		// that is not deeper than the `|` line is a comment only when the prompt does
		// not continue after it.
		//
		// The mode has no scope, so that `|` has only the scope of the PIPE rule.
		// The text inside it is 1 `string`, from its first character to its last line.
		const PROMPT = {
			begin: PIPE.match,
			beginScope: PIPE.scope,
			// A newline and the indentation of the next non-blank line, or the
			// last newline of the input. The end must not be zero width: a
			// zero-width end that is ignored stops the scan from moving forward.
			end: /\n[ \t]*(?=\S)|\n[ \t]*(?![\s\S])/,
			returnEnd: true,
			'on:begin': (match, response) => {
				response.data._indent = indentAt(match.input, match.index);
				response.data._textUntil = 0;
			},
			'on:end': (match, response) => {
				const { data } = response;
				const nextLine = match.index + match[0].length;
				if (nextLine === match.input.length) return;
				// match[0] is the newline plus the indentation of the next line.
				let continues = match[0].length - 1 > data._indent || nextLine <= data._textUntil;
				if (!continues && match.input[nextLine] === '#') {
					// Find the next line that is not blank and does not start with `#`.
					// Keep its position, so that a run of `#` lines is read only 1 time.
					const content = nextContent(match.input, nextLine);
					continues = content !== -1 && indentAt(match.input, content) > data._indent;
					if (continues) data._textUntil = content;
				}
				if (continues) response.ignoreMatch();
			},
			contains: [
				{
					scope: 'string',
					begin: /(?=\S)/,
					endsWithParent: true,
					returnEnd: true,
					contains: [INTERPOLATION],
					relevance: 0
				}
			],
			relevance: 0
		};

		// Prompt text on the same line as `->`, with no `|`:
		//
		//     instructions: -> Ask the user for their full name.
		//
		// The text runs to the end of the line.
		const ARROW_PROMPT = {
			scope: 'string',
			begin: /(?=[^\s#|])(?<=:[ \t]*->[ \t]+)/,
			end: /$/,
			contains: [INTERPOLATION],
			relevance: 0
		};

		// `subagent Order_Management:`, `modality voice:`
		const NAMED_BLOCK = {
			match: [LINE_START, regex.either(...NAMED_BLOCKS), /[ \t]+/, IDENT_RE, /(?=[ \t]*:)/],
			scope: { 2: 'keyword', 4: 'title' },
			relevance: 5
		};

		// `start_agent agent_router:`: these block names are only in Agent Script.
		const AGENT_BLOCK = {
			...NAMED_BLOCK,
			match: [LINE_START, regex.either(...AGENT_BLOCKS), /[ \t]+/, IDENT_RE, /(?=[ \t]*:)/],
			relevance: 10
		};

		// `system:`, `config:`, and the other top-level blocks
		const TOP_LEVEL_BLOCK = {
			scope: 'keyword',
			match: regex.concat(/^/, regex.either(...TOP_LEVEL_BLOCKS), /(?=[ \t]*:)/),
			relevance: 2
		};

		// `orchestrator:`, `workflow:`, and `trigger:`, with no name, and `actions:`,
		// `workflows:`, and `bundles:`
		const NO_RELEVANCE_BLOCK = {
			scope: 'keyword',
			match: regex.concat(/^/, regex.either(...OPTIONAL_NAME_BLOCKS, ...COMMON_NAME_BLOCKS), /(?=[ \t]*:)/),
			relevance: 0
		};

		// `step greet: ->` in a workflow
		const STEP = {
			...NAMED_BLOCK,
			match: [LINE_START, /step/, /[ \t]+/, IDENT_RE, /(?=[ \t]*:)/],
			relevance: 0
		};

		// `render: @response_formats.order_card` and `show_and_return: True` are
		// statements in the official parser. An action can have the name `render`, as
		// in `render: @actions.render`, so the rule reads the namespace after it.
		const RENDER_RULE = {
			scope: 'keyword',
			match: regex.concat(LINE_START, /(?:render(?=[ \t]*:[ \t]*@(?:response_formats|connection)\.)|show_and_return(?=[ \t]*:))/),
			relevance: 0
		};

		// `description:`, `go_to_order:`, `order_id:`
		// `if` and `else` are not keys: `else:` ends with a colon too.
		const KEY = {
			scope: 'attr',
			match: regex.concat(LINE_START, /(?!(?:if|else)\b)/, IDENT_RE, /(?=[ \t]*:)/),
			relevance: 0
		};

		// `"Input:email": string` under `inputs:`
		const QUOTED_KEY = {
			scope: 'attr',
			match: regex.concat(/(?=")(?<=^[ \t]*)/, QUOTED_NAME_RE, /(?=[ \t]*:)/),
			relevance: 0
		};

		// The keys in AGENT_KEYS
		const AGENT_KEY = {
			scope: 'attr',
			match: regex.concat(LINE_START, regex.either(...AGENT_KEYS), /(?=[ \t]*:)/),
			relevance: 10
		};

		// `mutable string` and `linked string` after a key, and `available when`
		const DECLARATION = {
			scope: 'keyword',
			match: /(?=[ml])(?<=:[ \t]*)(?:mutable|linked)(?=[ \t]+[a-z])|\bavailable(?=[ \t]+when\b)/,
			relevance: 10
		};

		const LIST_BULLET = {
			scope: 'bullet',
			match: /(?=-)(?<=^[ \t]*)-(?=[ \t])/,
			relevance: 0
		};

		// `empty` is a value or the body of a block: `inputs: empty`. It is the only
		// text after the colon, or the only text on its line.
		const EMPTY = {
			scope: 'literal',
			match: /(?=e)(?<=(?:^|:)[ \t]*)empty(?=[ \t]*(?:#|$))/,
			relevance: 0
		};

		// `mutable list[string]`, `linked string`, `query: string`, and `type: list`
		// A type name is a type only right after a key and its colon, so that
		// keys such as `id:`, `type:`, and `date:` stay keys.
		const TYPE = {
			scope: 'type',
			match: regex.concat(
				/(?=[a-z])(?<=:[ \t]*(?:(?:mutable|linked)[ \t]+)?)/,
				regex.either(regex.concat(/list\[/, regex.either(...TYPES), /\]/), /list\b(?!\[)/, regex.concat(regex.either(...TYPES), /\b/))
			),
			relevance: 0
		};

		return {
			name: 'Agent Script',
			aliases: ['agentscript', 'agent-script', 'agent', 'aiforce'],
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
				NO_RELEVANCE_BLOCK,
				STEP,
				RENDER_RULE,
				LIST_BULLET,
				AGENT_KEY,
				KEY,
				DECLARATION,
				EMPTY,
				TYPE,
				LOGIC_ARROW,
				ASK_FOR,
				SAY,
				WITH_PARAM,
				WITH_QUOTED_PARAM,
				...EXPRESSION
			]
		};
	}

	return agentscript;

})();
hljs.registerLanguage('agentscript', hljsAgentscript);
