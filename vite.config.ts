import adapter from '@sveltejs/adapter-netlify';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      // default options are shown
      adapter: adapter({
        // if true, will create a Netlify Edge Function rather
        // than using standard Node-based functions
        edge: false,

        // if true, will split your app into multiple functions
        // instead of creating a single one for the entire app.
        // if `edge` is true, this option cannot be used
        split: false
      })
    })
  ]
});
