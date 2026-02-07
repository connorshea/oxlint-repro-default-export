/*
 * This is what the @testing-library/user-event package exports:
 * ```js
 * export { userEvent as default } from './setup';
 * export { userEvent } from './setup';
 * ```
 * 
 * It should not error when we import the default export as `userEvent`.
 * See https://github.com/import-js/eslint-plugin-import/pull/3032 for reference.
 */
import userEvent from '@testing-library/user-event';

// With oxlint 1.43.0 and earlier, it currently gets reported as a violation. The original ESLint rule does not report this.
