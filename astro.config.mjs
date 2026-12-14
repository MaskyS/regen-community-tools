// @ts-check
import { defineConfig } from 'astro/config';

// A fully static site. `astro build` writes plain HTML into dist/,
// one folder per page (dist/ledger/index.html), so /ledger/ keeps working.
export default defineConfig({
  site: 'https://regencommunity.tools',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
