module.exports = {
	plugins: ['prettier-plugin-tailwindcss'],
	arrowParens: 'always',
	bracketSpacing: true,
	quoteProps: 'as-needed',
	semi: false,
	singleQuote: true,
	tabWidth: 2,
	trailingComma: 'es5',
	useTabs: true,
	printWidth: 120,
	overrides: [
		{
			files: '*.html',
			options: {
				parser: 'angular',
			},
		},
	],
}
