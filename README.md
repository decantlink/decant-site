# decant-site

The static site for [decant.link](https://decant.link): a placeholder landing page and the Decant
privacy policy in English and Portuguese (pt-PT), with a dated copy of every published version.

No analytics, cookies, scripts, embeds or third-party fonts. `npm run build` fails if the output
contains any. Cloudflare serves the files and, like any host, sees the request (see "What Cloudflare records").

## Routes

| Path | What |
|---|---|
| `/` | Landing placeholder: name, one line, links |
| `/privacy`, `/pt/privacy` | Current policy (newest `version` per language) |
| `/privacy/<date>`, `/pt/privacy/<date>` | That exact version, kept after later changes |

## Develop

```sh
npm ci
npm run dev        # local preview
npm run build      # build into dist/ and run the no-tracking check
npm run build:prod # same, but fails while any policy file is marked draft
```

Node 22 or newer. All look-and-feel values are in `src/styles/tokens.css`.

## Policy files and dated copies

A policy version is one file per language in `src/content/privacy/`, named `<YYYY-MM-DD>.<en|pt>.md`,
with front matter `lang`, `version` (the same date) and `draft` (`true` until approved).

To publish a changed policy:

1. Copy the newest pair to a new date: `2027-03-01.en.md` and `2027-03-01.pt.md`. Never edit a file that has been published.
2. Edit the new files; set `version` to the new date. Keep `draft: true` until the owner approves the exact text.
3. Set `draft: false` in the approved files, then run `npm run build:prod`.
4. Merge to `main`. `/privacy` now shows the new version and the old one stays at `/privacy/<old date>`.

If only one language changes, add only that file; the other language keeps its older version, and the
language switch on a dated page appears only where the same version exists in both.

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
3. Before the first production deploy: policy files must have `draft: false` and the owner must have approved the exact text.
4. Record the current state of the report endpoint: `curl -sI https://report.decant.link/ | head -1`.
5. Check the apex has no DNS record yet: `dig +short decant.link`, and in the dashboard under DNS.
6. Worker, Settings, Domains & Routes, Add, Custom Domain, `decant.link`.
7. Verify, read-only:
   ```sh
   curl -sI https://decant.link/privacy | head -1                   # 200
   curl -s  https://decant.link/privacy | grep -c '<script'         # 0
   curl -s  https://decant.link/privacy/<date> | grep -c 'Draft:'   # 0
   curl -sI https://report.decant.link/ | head -1                   # same as step 4
   ```
   In the dashboard confirm: Workers Logs off for `decant-site`, Web Analytics not enabled for the zone.

## License

MIT, see [LICENSE](LICENSE).
