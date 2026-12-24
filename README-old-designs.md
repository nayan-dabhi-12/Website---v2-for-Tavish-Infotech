# Tavish Infotech: all Figma designs in HTML/CSS/JS

## How to open
Open `index.html` (the hub) in a browser. It links to every design. Click the Tavish logo on any page to come back to the hub.
For a local server (optional): `python3 -m http.server` → http://localhost:8000

## Structure
| Folder | Figma version | Pages |
|---|---|---|
| `v1/` | V1 (1920 design) | Oracle Database **Service-1**, Oracle Fusion, Oracle APEX, Oracle Cloud |
| `v2/` | V2 | **Home-1** (`home.html`) with Services/Industries dropdowns |
| `v3/` | V3 | **Home-2** (`index.html`), Oracle Database **Service-2**, Contact, Case Study, mega menus |
| `v4/` | V4 "Tavish 2027" | **Home-3** (`index.html`): intro animation, Services mega menu, Hire Tech Talent dropdown, consultation modal (`#quote`) |
| `v5/` | V5 (new) | **Oracle Database Service-3**: a new design with the same content and colours, animations and full responsiveness |
| `hub/` | — | Thumbnails for the hub |

Each version has its own `css/`, `js/`, `images/` and `fonts/` folders, so you can use any version on its own.

## Responsive
- The layout scales with the screen up to a maximum width of 1440px, so it does not stretch across very wide screens.
- Tablet and mobile layouts switch at 1200px and 768px. At ≤1200px the header turns into the ☰ mobile menu.
- Tested at 390 / 768 / 1024 / 1366 / 1920px: no horizontal scroll and no JS errors.

## Fonts
- **Zodiak** loads from the Fontshare CDN (internet needed).
- **Lufga** (V1, V4) is a paid font. Add `Lufga-Regular.woff2`, `Lufga-Medium.woff2` and `Lufga-SemiBold.woff2` to `v1/fonts/` and `v4/fonts/`. Until then, Urbanist is used in its place.
- Manrope, Inter, Plus Jakarta Sans, Fraunces and Urbanist are bundled locally.

## Content placeholders
- Some content that was missing in Figma (other tabs, FAQ answers, approach steps) was filled with sample text. Replace it with real copy.
- Testimonials marked as placeholders in Figma stay placeholders.
- Forms only show the front end (validation → Sending… → success). Connecting a backend or email service is still to be done.
