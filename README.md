# mattdodge.codes

The source code for my personal website, https://mattdodge.codes

The site is a Jekyll powered site, hosted on GitHub pages, with custom domain and SSL termination run through CloudFlare.

Pull requests for suggestions, typos, or inaccuracies welcome!


## Running

This is a Jekyll site, run locally and watch for changes like so:

```bash
bundle exec jekyll serve
```

For CSS changes
```bash
npm run watch
```

## Christmas Eve Games

The standalone tournament archive lives at `/games/`. To add a year, prepend a
record to `_data/christmas_games.yml` and add its photos to `games/media/`. Include
each image's file name and dimensions; add the results and game notes in
Markdown. The year links, gallery, and all-time stats are built from these records.
The roster is in `_data/christmas_players.yml`. To use a photo avatar, add a square
portrait to `games/avatars/` and set the player's avatar filename in the roster.
The Gestalt component templates, stylesheet, and illustrated avatars are committed
so GitHub Pages can build with Jekyll alone. To regenerate them after editing
`_tools/games/build.cjs` or its `avatars.svg` artwork, run
`npm ci --prefix _tools/games && npm run build --prefix _tools/games`.
