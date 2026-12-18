# Scenario movies

The generated movies, captions and posters are installed here for local use and
release packaging. They are generated media, excluded from Git and the offline
application cache. Each small runtime binding records the exact media hashes,
source scenario and narrated chapter times.

The canonical production sources live in
[the scenario film project](../../../use-cases/workforce/shift-coverage/films/17-scenario-walkthroughs/README.md).
The app loads a movie only when its reader chooses to play it.

A fresh checkout includes all articles and playback metadata. All 16 movies
stream from CloudFront. To test the six staffing decisions and the independent
payment review locally, install their delivery package from the application root.

```sh
npm run videos:install -- --decisions-only --from /path/to/scenario-walkthroughs
npm run check:videos -- --decisions-only --from /path/to/scenario-walkthroughs
```

The directory needs the numbered 10–16 MP4, VTT, JPG, JSON and sources JSON
files. Omit `--decisions-only` for the complete 16-video delivery. Omit
`--from` to read the sibling film project's `output/scenario-walkthroughs`
directory. Rebuild before previewing a production bundle. A missing movie
leaves its matching article available.

[`../scenario-videos.config.json`](../scenario-videos.config.json) controls the
hosting location. To preview a complete local installation, temporarily set
`baseUrl` to `./scenario-videos/`. For a partial installation, override only
the installed video IDs under `scenarios`. Restore the CloudFront configuration
before building for production. The video page and written article are
separate choices. See [video hosting](../../docs/deployment/scenario-videos.md)
for runtime configuration, cross-origin headers and deployment details.
