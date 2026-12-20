# दुरा भाषाको व्याकरण — डिजिटल पुस्तकालय

A responsive, searchable, page-by-page digital reading experience for **दुरा भाषाको व्याकरण** (Language Commission, २०७९).

## Features
- Search across the extracted page text.
- Nine chapter links, with chapter starts aligned to the book's table of contents.
- Jump to a printed PDF page; missing extracted pages advance to the next available page.
- Previous/next navigation, keyboard arrows, and a `/` shortcut to focus search.
- Adjustable reading text size, dark mode, responsive layout, visible focus states, and screen-reader status messages.
- Retry control and a clear error message if a data file cannot be loaded.
- Original PDF page numbers retained.

## Content coverage
The source PDF has 178 pages. The current extracted dataset contains **169 page records**. The following PDF pages do not currently have extracted text records: **6, 7, 9, 49, 50, 174, 175 and 178**. These gaps are not silently represented as complete content. The book page count and the number of available text pages are therefore shown separately.

PDF text extraction can misread Devanagari glyphs, punctuation, IPA symbols and complex tables. Figures, page layout and some tabular relationships are not represented faithfully in plain text. Use the original publication as the authority for exact orthography, phonetic symbols, tables and figures. The website preserves extracted text rather than silently rewriting linguistic data.

## Run locally
No build step or dependencies are required. Serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Source
*दुरा भाषाको व्याकरण*, भाषा आयोग, शङ्खमूल, काठमाडौं, प्रकाशन २०७९ असार.

## GitHub Pages
Publish from the repository root (Settings → Pages → Deploy from a branch → select the deployment branch → /(root)). The static data files are served from `public/data/`; the reader fetches them using relative URLs so the project works under a GitHub Pages repository path.
