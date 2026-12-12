# teyru.dev

Teyru’s landing page is a static Next.js export. React components live in `src/app/`, with Tailwind CSS, local Geist fonts, Radix UI menus and accordions, and build-time Shiki highlighting. There is no handwritten HTML entry point or production Node server.

## Development

Use Node 22.14 or newer. Run `npm ci` and `npm run dev`. `npm run check` checks TypeScript. `npm run build` generates `dist/` for Cloudflare Pages.

`src/i18n.ts` contains the feature descriptions and language detection. `src/app/home.tsx` contains the localized navigation, quick start and interactive feature explorer. The site remembers language and theme under `teyru:lang` and `teyru:theme`. Without overrides it uses browser languages and the system color scheme.

## Verification and deployment

Run `npx playwright install chromium` once, then `npm test`. The tests exercise the static production build on desktop and mobile viewports. Check both themes, localized documentation links, copy controls and all feature groups on a phone before release.

Deploy from an authenticated machine after the build:

```sh
npx wrangler pages deploy dist --project-name=teyru --branch=main
```

Cloudflare Pages serves `teyru.dev`. A Git push alone does not publish it.

## License

See `LICENSE` and `LICENSE-CLASSPATH-EXCEPTION-2.0`.
