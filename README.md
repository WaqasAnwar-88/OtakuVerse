# OtakuVerse

**Your anime, manga, manhwa, manhua, and novel universe.**

OtakuVerse is an open-source, local-first Progressive Web App (PWA) for keeping a personal entertainment library in one place. It is a lightweight starter project designed to run as a static website.

## What works now

- Track anime, manga, manhwa, manhua, light novels, and web novels.
- Add titles and record status, episode/chapter progress, totals, and an optional link.
- Search titles and filter by format or status.
- View a personal progress summary.
- Open locally selected image pages or TXT files in the basic reader.
- Keep the collection in the current browser using `localStorage`.
- Install the app as a PWA where the browser supports installation.
- Use the app shell offline after it has been loaded and cached.

## Protect your library

Your collection is stored in the browser on the device you use. It is **not** automatically synchronized to another browser, computer, or phone. Clearing browser/site data can remove it.

Use **My Library → Export backup** regularly to save a JSON backup somewhere safe. Use **Import backup** to restore a previously exported OtakuVerse backup. Import replaces the current browser collection, so export your current data first if you may need it.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. For full PWA/service-worker behavior, serve the folder from localhost or publish it over HTTPS.

## Publish free with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for GitHub Pages to publish the site.

When published, open the Pages URL in Chrome on Android and use **⋮ → Install app** or **Add to Home screen**, when offered.

## Current limitations

This is an early MVP, not a finished streaming or commercial reading service.

- No user accounts, server database, or cloud sync.
- Mihon-inspired Extensions page with JSON extension-repository indexes, install/uninstall controls, and locally saved source choices. The official repository is `extensions/index.json`.
- Online Catalog searches through installed built-in providers: Jikan (anime), MangaDex (manga), and Open Library (books). Availability, fields, and rate limits depend on those independent services.
- Catalog results are metadata and outbound detail links; OtakuVerse does not host episodes, chapters, or book files.
- MangaDex search currently does not fetch cover-art relationships; book cover availability depends on Open Library.
- The extension system currently supports declarative metadata connectors using an allow-listed provider runtime. It does not load or execute arbitrary remote JavaScript; third-party repositories must use supported provider types (`jikan`, `mangadex`, `openlibrary`).
- No EPUB/CBZ/CBR reader yet; the current reader handles local images and TXT files.
- Open Library is a general book catalog, not a dedicated web-novel database; web-novel coverage is incomplete.
- No social feed, comments, ratings, or moderation.
- No payment, subscription, or advertising system.
- The sample library is starter/demo data on a fresh browser; users can replace it by managing their own entries.

## Extension repositories\n\nOpen **Extensions** in the app to browse the official repository or add another HTTPS URL pointing to a compatible `index.json`. A repository index contains an `extensions` array with unique IDs, names, versions, categories (`anime`, `manga`, `novel`), and a supported provider. Installing a source enables its matching Online Catalog search. Source choices and repository URLs are stored locally in that browser.\n\nThis is a safe first step toward a Mihon-like extension ecosystem, not full Mihon compatibility. Arbitrary extension code, scraping scripts, APKs, and unrestricted site adapters are deliberately not executed by the web app. New providers require reviewed app code and must respect the source site's terms, access controls, copyright, and applicable law.\n\n## Copyright and responsible use

OtakuVerse is intended for personal cataloging and opening files you own or are authorized to use. It does not provide copyrighted chapters or episodes. Do not upload, link to, or redistribute scans, translations, books, episodes, or other copyrighted material without permission. Check the terms and licenses of any metadata, cover-art, or content provider before integrating it.

## Contributing

Suggestions, bug reports, and pull requests are welcome. Please describe the problem, steps to reproduce it, and the browser/device involved. Keep changes focused and test the app on desktop and mobile before submitting.

## License

MIT. See [LICENSE](LICENSE).
