# Morning Limit Reset

Source of https://morninglimitreset.com, a daily AI news podcast for builders (Opus and Astra, AI-generated voices, explicit audio).

Plain static HTML/CSS/JS served by GitHub Pages. The pages, `feed.xml` and `sitemap.xml` are generated nightly by
`build_public.py` from `episodes.json` + `site.json` (kept in the private working folder `ai-daily/podcast/`). Episode audio and chapter slides are release
assets of this repo (tag `ep-YYYY-MM-DD`). Set the Apple/Spotify buttons by filling `apple_url` / `spotify_url` in `site.json`.

Feed: https://morninglimitreset.com/feed.xml
