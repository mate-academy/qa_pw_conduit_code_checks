import js from '@eslint/js';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';
import playwright from 'eslint-plugin-playwright';
import eslintConfigPrettier from 'eslint-config-prettier';

export default defineConfig([
  globalIgnores(['playwright-report/', 'test-results/']),
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: { globals: globals.node },
  },
  js.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.js'],
  },
  eslintConfigPrettier,
  {
    rules: {
      'no-unused-vars': 'error',
      'max-len': ['error', { code: 80, comments: 80 }],
    },
  },
]);