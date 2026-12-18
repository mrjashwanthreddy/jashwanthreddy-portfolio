# Jashwanth Reddy Karumudi

Run `node serve.mjs` to preview both versions. The local server uses port 4173 by default and accepts a `PORT` override.

- [Home](http://127.0.0.1:4173/) and [V1](http://127.0.0.1:4173/v1) show Concept A, the primary portfolio.
- [V2](http://127.0.0.1:4173/v2) shows the original portfolio.

## Editing

- Edit `index.html` for both versions. Each layout has a template with its own styles. The templates share the work history, project summaries, contact details and theme schedule.
- The original résumé is available for download and includes a phone number. Check the PDF before public deployment. To replace it, use the same filename or update `links.js`.
- The Classic portrait is stored in `assets/portrait.webp`.
- The Hyderabad-inspired lake scene uses `assets/hyderabad-night.webp` and `assets/hyderabad-day.webp`.

## Controls

In V1, select JR to go home. In V2, hover over or tap the portrait to show shortcuts. Escape closes the current details or section. The scenery follows the visitor’s local clock. Sunrise starts at 5:30 am, daylight at 7 am, sunset at 5 pm and night at 7 pm.

## Static hosting

Publish `index.html` and the `assets` directory together. Use HTTPS for clipboard support. Serve the same HTML for the two version paths, including direct visits and refreshes. The browser selects the layout from the URL.

For NGINX, add this location inside the portfolio HTTPS server block alongside the existing locations. The rule matches only the two version paths.

```nginx
location ~* ^/v[12]/?$ {
    try_files /index.html =404;
}
```

Fonts are bundled from Fontsource with their licenses. The GitHub, Instagram and Discord icons come from Simple Icons.
