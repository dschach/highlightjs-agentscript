import x2odPrettierConfig from '@x2od/prettier-config' with { type: 'json' };

/**
 * The shared x2od Prettier configuration, with tabs for Markdown too.
 *
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
	...x2odPrettierConfig,
	useTabs: true,
	overrides: [...x2odPrettierConfig.overrides]
};

export default config;
