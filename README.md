# दुरा भाषाको व्याकरण — डिजिटल पुस्तकालय

A searchable, page-by-page digital reading experience for **दुरा भाषाको व्याकरण** (Language Commission, २०७९).

## Features
- Extracted text from the supplied 178-page source PDF, organized into compact JSON page bundles.
- Full-text search across available page text.
- Chapter navigation, page jump, previous/next controls and keyboard navigation.
- Responsive reading layout, adjustable text size and dark mode.
- Original PDF page references retained for cross-checking.

## Run locally
No build step or dependencies are required. Serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Source and editorial note
Source: *दुरा भाषाको व्याकरण*, भाषा आयोग, शङ्खमूल, काठमाडौं, प्रकाशन २०७९ असार.

Text is extracted from the supplied PDF. PDF extraction can misread glyphs and complex tables; page layout, diagrams and some tabular relationships may not be represented perfectly in extracted text. Use the original publication as the authority for exact orthography, IPA symbols, tables and figures. The site preserves available extracted page text rather than silently rewriting linguistic data.

## Deployment
GitHub Pages can publish directly from the repository root (Settings → Pages → Deploy from a branch → main → /(root)).
