# gweb v3.10
my website aesthetic

gweb is a package that sites install, so styling updates reach every site through a version bump instead of copying files by hand. This repo is also a demo site (`npm run dev`) for previewing changes.

![Screenshot of boilerplate gweb3.8 in 'George' theme](img/threepointeightgeorge.png)
![Screenshot of boilerplate gweb3.8 in 'Hotten' theme](img/threepointeighthotten.png)
![Screenshot of boilerplate gweb3.8 in 'Aston' theme](img/threepointeightaston.png)

## What's in the package

| Export | What it is |
| --- | --- |
| `@gxorge/gweb/styles` | Global styles: Bulma plus the gweb layout, headings, links, footer and dark mode |
| `HeroTitle` | Page header. Props: `title`, `subtitle`, `colour`, `text_colour` |
| `@gxorge/gweb/HeroTitle.scss` | The header styles on their own, for pages that write their own `<header class="hero">` markup |
| `BackBreadcrum` | "< home" / "< back" link. Props: `sections`, `linkClass` |
| `Footer` | Footer with the colour strip. Prop: `copyright`; links go in the slot |

Everything lives in `src/lib`. Anything outside it (routes, `app.html`, configs) is only for the demo site and isn't shipped.

## Using it in a site

Install it from a tagged release:

```json
"dependencies": {
	"@gxorge/gweb": "github:gxorge/gweb3#3.10.0"
}
```

npm runs the `prepare` script on install, which builds the package into `dist/`. The site needs `sass` in its devDependencies.

The components work with SvelteKit 2.12+ and SvelteKit 3. Building the package needs Node 22.17 or newer, so the site's machine and Dockerfile need it too.

Bulma 1.0.4 still uses Sass's deprecated `if()` function, so Sass 1.95 and later print a page of `[if-function]` warnings on every build. Hide just that one in the site's `vite.config.js`:

```js
css: {
	preprocessorOptions: {
		scss: {
			api: 'modern-compiler',
			silenceDeprecations: ['if-function'],
		},
	},
},
```

Choose the theme colour in a stylesheet in the site, e.g. `src/theme.scss`:

```scss
@use "@gxorge/gweb/styles" with ($theme: #821a1b);
```

Then import that file once and use the components in `src/routes/+layout.svelte`:

```svelte
<script>
    import '../theme.scss';
    import { Footer } from '@gxorge/gweb';
</script>

<main class="gweb-container">
    <slot />
</main>

<Footer copyright="© 2026 George Hotten">
    <a href="https://github.com/gxorge/">github</a> &middot;
    <a href="https://hottentechnology.com">hottentechnology.com</a>
</Footer>
```

Import the global styles only in the layout, never inside a component. A second import would compile another copy of Bulma with the default theme.

Pages use the components the same way:

```svelte
<script>
    import { HeroTitle, BackBreadcrum } from '@gxorge/gweb';
</script>

<HeroTitle title="Projects"/>
<BackBreadcrum sections={["/projects", "/fire"]} linkClass="gweb-link-black"/>
```

`app.html` stays in each site. Keep `<body class="gweb-site">` and set your own `theme-color` meta tag.

## Deploying

Every page is prerendered, so sites build to plain files with `@sveltejs/adapter-static` and are served by nginx in a Docker image. No Node server runs in production. This repo's demo site deploys the same way, and each site needs the same setup:

- `vite.config.js` (SvelteKit 3) or `svelte.config.js` (SvelteKit 2): `adapter: adapter({ fallback: '404.html' })` from `@sveltejs/adapter-static`
- `src/routes/+layout.ts`: `export const prerender = true;`
- Copy `Dockerfile`, `nginx.conf` and `.dockerignore` from this repo

The Dockerfile builds the site with Node, then copies `build/` into an `nginx:alpine` image that listens on port 80. In Coolify, set the build pack to **Dockerfile** and the exposed port to **80**.

To try the image locally:

```
docker build -t mysite .
docker run --rm -p 8080:80 mysite
```

Then open http://localhost:8080.

## Releasing an update

1. Make the change and check it with `npm run dev`.
2. Bump `version` in `package.json`, commit, then tag it: `git tag 3.11.0 && git push --tags`.
3. In each site, change the tag in its dependency and run `npm install`.

To try unreleased changes in a real site, run `npm link` here and then `npm link @gxorge/gweb` in the site.
