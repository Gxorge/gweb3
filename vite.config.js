import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	css: {
		preprocessorOptions: {
		scss: {
			api: 'modern-compiler',
			// Bulma 1.0.4 still uses Sass's old if() function, which Sass
			// deprecated in 1.95. Hide only that warning, so any other
			// deprecation still shows up.
			silenceDeprecations: ['if-function'],
		},
		},
	},
});