// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  expoConfig,
  // Keep ESLint out of formatting: Prettier owns it.
  prettierConfig,
  {
    ignores: ['dist/*'],
  },
]);
