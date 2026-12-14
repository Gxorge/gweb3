import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// SvelteKit 3 takes its config here; svelte.config.js is no longer used.
		// svelte-package reads these options too.
		sveltekit({
			// Every page is prerendered, so the build is plain files that nginx
			// serves (see Dockerfile). 404.html shows the +error page for unknown URLs.
			adapter: adapter({ fallback: '404.html' }),
			files: {
				assets: 'src/assets'
			},
			// Needed for <style lang="scss"> in components
			preprocess: [vitePreprocess()]
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				// Bulma 1.0.4 still uses Sass's old if() function, which Sass
				// deprecated in 1.95. Hide only that warning, so any other
				// deprecation still shows up.
				silenceDeprecations: ['if-function']
			}
		}
	}
});
