# OpenDataKerala

OpenDataKerala is an open community platform dedicated to collecting, curating, and freely publishing open data about Kerala—its geography, governance, ecology, and culture.

## Architecture

This project is a lightweight static website built with semantic HTML5, modern CSS, and a zero-dependency vanilla JS listing controller (`listing.js`):
- **Search & Filter**: Instant cross-page client-side search and multi-facet filtering across Events, Projects, and Blogs (`listing.js`).
- **Responsive Navigation**: Pure CSS mobile drawer (`:checked`) with keyboard focus support and backdrop click-to-close.
- **Unified Hero Impact Cards**: Single responsive DOM structure using CSS container queries (`cqw`) across desktop (`1024/424`) and mobile (`630/687`) layouts.
- **Horizontal Stories Carousel**: Pure CSS scroll-snap horizontal stories strip.
- **Typography & Icons**: Google Fonts (Montaga, Nanum Pen Script, Fragment Mono, Noto Sans Malayalam) paired with cdnjs Lato (`400`–`700`) and Phosphor Icons.

## File Structure

```text
├── index.html       # Homepage (Hero, Principles, Latest News/Events, Stories)
├── projects.html    # Projects directory (Page 1, first 8 items)
├── projects-2.html  # Projects directory (Page 2, remaining 4 items)
├── events.html      # Upcoming and previous events (Page 1, first 8 items)
├── events-2.html    # Previous events archive (Page 2, remaining 5 items)
├── blog.html        # Community blog listing (Page 1, first 8 items)
├── blog-2.html      # Community blog listing (Page 2, items 9–16)
├── blog-3.html      # Community blog listing (Page 3, items 17–21)
├── article.html     # Latest featured blog post
├── posts/           # Individual migrated blog post pages
├── style.css        # Unified stylesheet across all pages
├── listing.js       # Client-side search & filter for Events, Projects, and Blogs
├── favicon.png      # Website favicon
├── assets/          # SVG vectors and JPEG image assets
└── README.md        # Project documentation
```

## Running Locally

Serve the directory with any static web server:

```bash
python3 -m http.server 8000
```
