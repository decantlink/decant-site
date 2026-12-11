# decant-site — static site for decant.link

Static site for `https://decant.link`: landing page, privacy policy and support page (English and pt-PT) and dated
copies of the policy. Public repo, MIT. Built with Astro, served by Cloudflare Workers static assets.

## Structure

- `src/content/privacy/<date>.<lang>.md` — one file per policy version and language (`en`, `pt`)
- `src/content/support/<lang>.md` — the support page text, one file per language
- `src/pages/` — routes: `/`, `/privacy`, `/privacy/<date>`, `/support`, and the same under `/pt/`
- `src/components/PolicyPage.astro` — renders one policy file; the draft notice and language switch
- `src/styles/tokens.css` — every colour, font and size; a restyle edits only this file
- `scripts/` — `check-output.mjs` (no scripts, comments or third-party loads in the build); `check-release.mjs` (the production guard)
- `wrangler.jsonc` — Workers static-assets config (logging off, no route; see README)

## Commands

- `npm ci`, then `npm run build` (build plus the no-tracking check); `npm run dev` to preview
- `npm run build:prod` — runs the guard, then `build`; the guard fails on `draft: true`, any `[bracketed]` text or any HTML comment in policy or support content

## Conventions

- No tracking: no analytics, cookies, scripts, embeds, third-party fonts. `check-output.mjs` enforces it.
- Policy text changes only with the owner's approval of the exact text. A published dated file is
  never edited; a change is a new dated file. README says how.
- Production builds use `build:prod`. Pre-release drafts must show their notice and placeholders; never fill a placeholder without the owner's text.
- Put no postal address or phone number in any file.
- Zero warnings from install and build. Pin dependency versions.

## Pointers

- Privacy policy source and open lawyer flags: the owner's private notes; ask the owner.
- Org and repo map: https://github.com/decantlink

<!-- Update this file when the routes, commands or the no-tracking checks change. -->
