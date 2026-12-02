import js from '@eslint/js';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import eslintPluginToml from 'eslint-plugin-toml';

export default defineConfig([
	globalIgnores([
		'_site/',
		// Third-party script, kept as published
		'_assets/public/tools/200ok-css-naked-day-javascript.js',
	]),

	{
		files: ['**/*.{js,mjs,cjs}'],
		plugins: {
			js,
			'@stylistic': stylistic
		},
		extends: ['js/recommended'],
		languageOptions: {
			globals: globals.browser
		},
		rules: {
			'@stylistic/indent': ['error', 'tab'],
			'@stylistic/quotes': ['error', 'single'],
		}
	},

	...eslintPluginToml.configs['flat/standard'],
	{
		rules: {
			'toml/indent': ['error', 'tab'],
			'toml/key-spacing': 'warn',
		}
	},
]);
