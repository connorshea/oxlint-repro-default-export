import { defineConfig } from "eslint/config";
import importPlugin from 'eslint-plugin-import';

export default defineConfig([
  {
    plugins: {
      import: importPlugin
    },
    rules: {
      'import/no-named-as-default': 'error',
    },
  },
]);
