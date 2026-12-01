const base = require('./eslint.base.cjs');
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([...base, 
  globalIgnores(['dist/*', '.expo/*', 'coverage/*']),
  expoConfig,
  {
    files: ['tests/**/*.ts'],
    languageOptions: {
      globals: {
        describe: 'readonly',
        expect: 'readonly',
        it: 'readonly',
      },
    },
  },
]);
