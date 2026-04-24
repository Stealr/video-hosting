// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';
import pluginQuery from '@tanstack/eslint-plugin-query';
import pluginReact from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config({
    ignores: ['dist', 'node_modules', 'build', '.DS_Store'],
}, js.configs.recommended, ...tseslint.configs.recommended, {
    ...pluginReact.configs.flat.recommended,
    files: ['**/*.{js,jsx,ts,tsx}'],
}, pluginQuery.configs['flat/recommended'], {
    files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
    plugins: {
        'react-hooks': reactHooks,
    },
    languageOptions: {
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        parserOptions: {
            ecmaFeatures: { jsx: true },
        },
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
    rules: {
        ...reactHooks.configs.recommended.rules,
        
        'react/react-in-jsx-scope': 'off',
        'react/prop-types': 'off',
    },
}, prettierConfig, storybook.configs["flat/recommended"]);