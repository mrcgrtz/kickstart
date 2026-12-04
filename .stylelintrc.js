/**
 * @see https://stylelint.io/user-guide/configure
 * @type {import('stylelint').Config}
 */
const config = {
	extends: ['stylelint-config-standard', 'stylelint-prettier/recommended'],
	languageOptions: {
		syntax: {
			properties: {
				'background-image': '[ <bg-image> | <--custom-functions> ]#',
			},
			types: {
				// eslint-disable-next-line prettier/prettier
				'--custom-functions':
					'resolve( <string> ) | inline( <string> )',
			},
		},
	},
	rules: {
		'color-named': 'never',
		'function-url-quotes': ['always', {except: ['empty']}],
		'no-descending-specificity': null,
		'property-layout-mappings': 'flow-relative',
		'unit-layout-mappings': 'flow-relative',
		'value-keyword-layout-mappings': [
			'flow-relative',
			{ignoreProperties: ['float']},
		],
	},
};

export default config;
