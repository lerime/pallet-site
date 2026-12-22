# pallet.lerimedt.com

Website and update feed for Pallet, served by GitHub Pages.

- `index.html`: the page, with the download, pricing and questions
- `site.css`: the styles both pages share
- `visits.js`: counts visits with GoatCounter (no cookies) and shows the total in both footers
  once it is past 100; the GoatCounter code and that limit are set here
- `count.js`: GoatCounter's counting script (count.v5.js, ISC license), served from this site
  rather than gc.zgo.at
- `releases.html`: "What's new", every release's notes, written by
  `scripts/release-notes-page.mjs` in the Pallet repo (`scripts/publish.sh` runs it); don't edit it
  by hand
- `screenshot-*.png`, `spotlight-*.png`, `theme-*.png`: the app, light and dark, from the browser
  preview's demo files
- `updates/latest.json`: the signed update feed every copy of Pallet reads, written by
  `scripts/publish.sh` in the Pallet repo
- `updates/`: one `.app.tar.gz` per version, for the in-app updater
- `downloads/`: the disk images; `Pallet.dmg` is always the latest

Do not edit `updates/latest.json` by hand: its signatures come from the update key in the release
keychain.

The Buy button (`#buy` in `index.html`) waits for the store's checkout link.
