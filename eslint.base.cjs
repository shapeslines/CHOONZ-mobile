// grom-linter — shared ESLint flat preset (JS/TS), v0.1 DRAFT
// Adoption: in your repo root eslint.config.js —
//   import base from "./eslint.config.base.mjs";  (or the published package path once grom-linter ships)
//   module.exports = [...base];
// Form follows the fleet's proven practice: all 9 linted repos use flat config.
module.exports = [
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
      "no-var": "error",
      "prefer-const": "warn",
      eqeqeq: ["error", "always"],
    },
  },
  {
    ignores: ["dist/**", "build/**", "node_modules/**", ".next/**", "coverage/**"],
  },
];
