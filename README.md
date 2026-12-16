# pallet.lerimedt.com

Website and update feed for Pallet, served by GitHub Pages.

- `index.html`: the page, with the download, pricing and questions
- `screenshot-light.png`, `screenshot-dark.png`: the app, from the browser preview's demo files
- `updates/latest.json`: the signed update feed every copy of Pallet reads, written by
  `scripts/publish.sh` in the Pallet repo
- `updates/`: one `.app.tar.gz` per version, for the in-app updater
- `downloads/`: the disk images; `Pallet.dmg` is always the latest

Do not edit `updates/latest.json` by hand: its signatures come from the update key in the release
keychain.

The Buy button (`#buy` in `index.html`) waits for the store's checkout link.
