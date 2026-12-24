# Tavish Infotech website

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser.

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `services.html` | All 9 technologies and 32 services |
| `oracle-*.html`, `sap-*.html`, `odoo-*.html`, ... | One page per service |
| `case-studies.html`, `case-study-disaster-recovery.html` | Case studies |
| `contact.html` | Contact page |
| `js/menu-data.js` | Mega menu content: Technology > Services > Service line, and the Hire Tech Talent menu |
| `js/layout.js` | Header, footer and consultation form, shared by every page |
| `js/main.js` | Tabs, hover logic, forms and animations |
| `css/style.css` | Header, menu, footer, home page |
| `css/pages.css` | Service, case study and contact pages |

## Common edits
- **Menu:** edit `js/menu-data.js`. Each service line `id` must match a card `id` on that service page.
- **Phone, email, footer:** the header and footer are in `js/layout.js`. The project form on each page also shows the phone and email.
- **Forms:** they only show a thank-you message for now. Search for `TODO` in `js/main.js` to connect a backend or form service.
- **Fonts:** Zodiak loads from Fontshare. Lufga is a paid font: put `Lufga-Regular.woff2`, `Lufga-Medium.woff2` and `Lufga-SemiBold.woff2` in `fonts/`. Until then Urbanist is used.

Interface icons: Lucide (ISC licence). Technology logos: Devicon, SVG Logos and Simple Icons; the logos belong to their owners.
