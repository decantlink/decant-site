# decant-site

The static site for [decant.link](https://decant.link): a placeholder landing page and the Decant
privacy policy in English and Portuguese (pt-PT), a support page, with a dated copy of every published policy version.

No analytics, cookies, scripts, embeds or third-party fonts. `npm run build` fails if the output
contains any. Cloudflare serves the files and, like any host, sees the request (see "What Cloudflare records").

## Routes

| Path | What |
|---|---|
| `/` | Landing placeholder: name, one line, links |
| `/privacy`, `/pt/privacy` | Current policy (newest `version` per language) |
| `/privacy/<date>`, `/pt/privacy/<date>` | That exact version, kept after later changes |
| `/support`, `/pt/support` | Mailboxes, reply time, links to the public issue trackers |

## Develop

```sh
npm ci
npm run dev        # local preview
npm run build      # build into dist/ and run the no-tracking check
npm run build:prod # runs the release guard (below), then the same build
```

Node 22 or newer. All look-and-feel values are in `src/styles/tokens.css`.

## Policy files and dated copies

A policy version is one file per language in `src/content/privacy/`, named `<YYYY-MM-DD>.<en|pt>.md`,
with front matter `lang`, `version` (the same date) and `draft` (`true` until approved).

Policy files hold no review comments: remove `<!-- ... -->` notes when text is copied in.

To publish a policy (the first dated copy, or a change), make a dated copy from the current text:

1. Copy the newest pair to the new date, for example `cp 2026-12-01.en.md 2027-03-01.en.md`, and the same for `pt`. The very first publication uses the existing files, set to its release date. Never edit a file that has been published.
2. Edit the new files; set `version` to the new date, and replace every `[bracketed]` placeholder, including the `Version` and `In force from` line, with the approved text. Keep `draft: true` until the owner approves the exact text.
3. Set `draft: false` in the approved files, then run `npm run build:prod`.
4. Merge to `main`. `/privacy` now shows the new version and the old one stays at `/privacy/<old date>`.

If only one language changes, add only that file; the other language keeps its older version, and the
language switch on a dated page appears only where the same version exists in both.

## Release guard

`npm run build:prod` first runs `scripts/check-release.mjs`. It reads every file in `src/content/privacy/`
and `src/content/support/` and exits 1, listing `file:line`, if it finds:

- `draft: true` in the front matter
- any `[bracketed]` text (placeholders and "to be confirmed" notes); a Markdown link `[text](url)` is fine,
  and a literal bracket can be written `\[` to pass
- an HTML comment `<!--`

Run it before a deploy: `npm run build:prod`. A clean run prints nothing and builds. Preview builds use
`npm run build` and skip the guard, so drafts still show their notice and placeholders there.
The Cloudflare production build command is `npm run build:prod`, so a deploy with placeholders fails.
`npm run build` also rejects any HTML comment in the built pages.

## What Cloudflare records

Cloudflare's own analytics for a zone are built from its edge logs, with no script on the page, and include
the source IP and status code per request; raw log export is an Enterprise feature
([zone analytics](https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/)).
Two settings must stay off for this site, and the deploy checklist below verifies them:
Workers Logs (on by default for new Workers; `wrangler.jsonc` turns it off) and Web Analytics automatic
setup (injects a script into proxied pages; leave the site un-added or disabled).

## Deploy (maintainers)

The Worker has no route and no `workers.dev` address in `wrangler.jsonc`, so a deploy exposes nothing until
a Custom Domain is added by hand. Previews are enabled.

1. Create the public GitHub repo `decantlink/decant-site` and push `main`.
2. Cloudflare dashboard, Workers & Pages, Create, Import a repository, choose `decantlink/decant-site`.
   Worker name `decant-site`. Build command `npm run build:prod`. Deploy command `npx wrangler deploy`.
   Non-production branch deploy command `npx wrangler versions upload`; its build command stays `npm run build`
   so draft previews work.
3. Before the first production deploy: run `npm run build:prod` locally. It must pass, which means no `draft: true`, no `[placeholder]` and no comment in the policy or support files. The owner must have approved the exact text.
4. Record the current state of the report endpoint: `curl -sI https://report.decant.link/ | head -1`.
5. Check the apex has no DNS record yet: `dig +short decant.link`, and in the dashboard under DNS.
6. Worker, Settings, Domains & Routes, Add, Custom Domain, `decant.link`.
7. Verify, read-only:
   ```sh
   curl -sI https://decant.link/privacy | head -1                   # 200
   curl -sI https://decant.link/support | head -1                   # 200
   curl -s  https://decant.link/privacy | grep -c '<script'         # 0
   curl -s  https://decant.link/privacy/<date> | grep -c 'Draft:'   # 0
   curl -sI https://report.decant.link/ | head -1                   # same as step 4
   ```
   In the dashboard confirm: Workers Logs off for `decant-site`, Web Analytics not enabled for the zone.

## License

MIT, see [LICENSE](LICENSE).
