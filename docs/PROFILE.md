# Maintaining the GitHub journal

The complete [published README](https://shadownine.dev/github/README.md) comes from the [ShadowNine.dev generator](https://github.com/ShadowNineX/website/tree/main/scripts/profile). Edit the website source for permanent changes. The next sync replaces manual edits to this README.

## How updates work

1. A website build pulls the public GitHub account and repository pages. It reads the latest illustrated Astro note, the site's Shadow palette and recent Last.fm metadata. It builds self-contained wide and compact SVGs, a closing print and the corresponding accessible Markdown. No viewer needs a token.
2. The website refreshes project and music data at 05:35 UTC. Its presentation stays pinned to Shadow. The illustrated spreads and native links use one snapshot. Each print has a content hash in its filename. Each README commit includes the five corresponding files in `assets/journal/` so the website can serve them if a new container lacks that version.
3. At 06:23 UTC the existing **Refresh the workbench** Action downloads the complete README and checks every website print. The updater verifies the expected links and image types, then compares each image's bytes with its content version. A failed check leaves the previous README intact. Unchanged content creates no commit. The same check runs on relevant pushes and manual dispatch.
4. The weekly **Grow the contribution trail** Action owns the animated snake in the `output` branch. Its timing is independent of the daily project update.

## Project totals

The workbench lists the three most recently pushed public projects owned by the account. Forks, disabled or archived projects and this profile are excluded. The full index includes every eligible project. Push dates describe repository activity. The Chaos Ledger counts repositories by primary language, with the largest five groups displayed separately. The transcript includes every language. GitHub's total public repository count uses different criteria.

## Verify or refresh locally

Run from the profile checkout using Node.js 22 or newer.

```sh
node --test scripts/*.test.mjs
node scripts/update-workbench.mjs
git diff -- README.md
```

The updater uses public HTTP requests. It has no package installation step. The Action commits only the README and its verified prints. A conflicting push fails normally. After a successful site deployment, use **Actions → Refresh the workbench → Run workflow** to sync early.

The website takes the closing artwork from `assets/shadow-footer.png`. Keep that file in the profile repository. The uploaded Brothers replacement lives in the website at `src/assets/journal/brothers.png`. Legacy banners and flight logs are retained as historical artwork.

For source details see [GitHub profile pictures and Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github), [image caching](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-anonymized-urls#troubleshooting-issues-with-camo) and the [contribution snake](https://github.com/Platane/snk).
