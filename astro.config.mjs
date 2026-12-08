import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://P-Jonas.github.io',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  integrations: [
    mdx(),
    sitemap(),
    {
      name: 'dev-style-guide',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') {
            injectRoute({
              pattern: '/style-guide',
              entrypoint: './src/dev/style-guide.astro',
            });
          }
        },
      },
    },
  ],
  trailingSlash: 'always',
});
