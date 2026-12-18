# Mahmoud Saad portfolio

Static GitHub Pages site in English and Egyptian Arabic. Open index.html in a browser. No build step or runtime dependencies are required. Manrope and IBM Plex Sans Arabic are served locally. Font licenses are included in fonts/.

## Editing the portfolio

- Edit portfolio.js to update client logos and campaign concepts. Keep each project id stable for shared links like #project-coffee. Use a unique id, an image, a category (ads, video or brand) and matching en and ar entries with title, brief, approach and measure.
- The current gallery contains illustrative concepts. Before publishing commissioned work, separate it from the concepts and update the section title and explanation in both languages. Include the approved client name, role, dates, assets, attribution and evidence. Use the optional result field in each language for documented outcomes only.
- Set showreel to { "src": "reel.mp4", "poster": "poster.webp" } or add a video path to a project to enable native playback. Use captioned, web-optimized MP4 files and upload the referenced media alongside the site. Keep raw analytics and private client data out of Git.
- Edit index.html for page copy, contact options and social metadata. Update the WhatsApp destination in both index.html and script.js if the number changes. Bump asset query versions after changes.
- The inquiry opens a WhatsApp draft. A visitor sends it in WhatsApp. No form backend is required.

## Verification

Check both languages and themes at 320, 390, 860, 1024 and 1366 px. Test menu, filters, project deep links, Escape, keyboard navigation, accordions, and WhatsApp drafts with punctuation. Verify the Pages build after publishing main.

The local dataLayer queue exposes project_view, video_start, media_kit_request, whatsapp_intent and contact_click. No analytics destination is installed. These events measure actions on this page and cannot confirm delivery or sales.

The first four campaign concepts use AI-generated reference images for fictional brands. Each has a localized headline (line), proposed deliverables, brand, background (bg) and text color (ink). The gallery shows four items initially and keeps the remaining projects accessible via filters, expansion and direct links.
