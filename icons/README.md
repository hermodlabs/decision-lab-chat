# Decision Lab Chat identity

The [editable SVG](decision-lab-chat.svg) combines a conversation bubble with
connected decision points. It uses the application's dark green and mint palette.
The wordmark and Hermod Labs credit remain accessible HTML text.

The SVG is used in the app header and as its browser icon. PNG renditions support
the [web app manifest](../manifest.webmanifest) and Apple home-screen icon:

- [32 px](decision-lab-chat-32.png): browser fallback.
- [180 px](decision-lab-chat-180.png): Apple home screen.
- [192 px](decision-lab-chat-192.png): installable app icon.
- [512 px](decision-lab-chat-512.png): large installable app icon.

Regenerate a rendition from the app root with, for example:

```sh
rsvg-convert -w 192 -h 192 public/icons/decision-lab-chat.svg -o public/icons/decision-lab-chat-192.png
```

Product labels live in [brand.mjs](../../src/brand.mjs). Existing saved-case and
deployment identifiers retain their original names for compatibility.
