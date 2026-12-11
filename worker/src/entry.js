// The Worker's entry module (wrangler.jsonc "main"). workerd takes every named export of the
// entry module for an entrypoint and accepts only a function or a handler object there: index.js
// also exports its constants for the tests (ARTICLE_TIMEOUT_MS = 8000, ...), and with them the
// local runtime did not start ("Incorrect type for map entry 'ARTICLE_TIMEOUT_MS'"). So the entry
// passes on the default handler alone; the tests keep importing index.js.
export { default } from './index.js';
