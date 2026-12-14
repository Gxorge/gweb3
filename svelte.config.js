import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Every page is prerendered, so the build is plain files that nginx
		// serves (see Dockerfile). 404.html shows the +error page for unknown URLs.
		adapter: adapter({ fallback: '404.html' }),
		files: {
			lib: "src/lib",
			assets: "src/assets"
		}
	},

	preprocess: [vitePreprocess()]
};

export default config;
