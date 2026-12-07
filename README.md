# Glow & Grace Beauty Salon

Glow & Grace is a static salon website with a service catalogue, deals, vouchers, and a cart that prepares booking requests for WhatsApp. Version `0.1.0` is a development snapshot. The repository contains source code, not a deployed or production-ready service.

## What works

- Browse service collections, individual service details, deals, vouchers, and salon information.
- Choose a service option before adding a configurable service to the cart.
- Manage quantities in a cart drawer or full cart page; see original prices, promotional savings, and estimated totals.
- Prepare a WhatsApp booking draft for the selected items. The visitor must send it, and the salon must confirm availability and the final price.
- Use the responsive navigation and branded empty cart states. Cart contents and theme preference persist in browser storage.
- Open the salon's WhatsApp chat panel in either light or dark theme.

## Requirements and local preview

The site needs a modern browser with JavaScript enabled. It has no application package installation or build step.

Open `index.html` directly, or serve the repository root with Python 3:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000/`. Direct `.html` entry pages redirect into the `index.html` site shell.

The source repository does not distribute the photography referenced by the pages. For a complete local visual preview, place media you are authorized to use at the referenced paths under `images/web/` and `images/web-gallery/`, preserving file names. These directories are ignored by Git. See [photo credits](photo-credits.html) for the source site's attribution information. Without the media, image areas will be incomplete; code and cart flows still run.

## Configuration

There is no `.env` file or server configuration. The WhatsApp number, email, and month label are constants near the start of `app.js`; they are currently sample or unverified public content. Review these values, service prices and options in `RAW`, deals in `DEALS` and `MONTHLY`, vouchers in `VOUCH`, and homepage promotions in `home-sections.js` before launch.

## Checks

Node.js 24 is used by [CI](https://github.com/SudoRAG/glow-and-grace/actions/workflows/ci.yml). Run the source check from the repository root:

```powershell
node scripts/check-source.cjs
```

It checks JavaScript syntax, local HTML/CSS/JavaScript/SVG references in entry pages, and version metadata. Browser checks use Playwright and Chromium:

```powershell
npm ci
npx playwright install chromium
npm run test:browser
```

On a machine with Chrome installed, `CHROME_BIN` can point to its executable instead of installing Chromium. The browser tests exercise option selection, cart pricing, empty states, and WhatsApp draft generation without sending a message. They do not certify image appearance or a physical mobile device. There is no separate lint, type-check, backend, container, or production build command.

## Source layout

| Path | Purpose |
| --- | --- |
| `index.html` | Site shell, navigation, cart drawer, and dialogs |
| `app.js` | Routes, catalogue data, cart totals, and WhatsApp drafts |
| `*.html` | Direct entry pages that open routes in the site shell |
| `brand-loader.js`, `restored-navigation.js`, `restored-components.js` | Startup, navigation, and interactive components |
| `home-sections.js`, `gallery-data.js`, `page-links.js` | Homepage content, image references, and gallery views |
| `*.css` | Site styles and theme |
| `images/glow-grace-mark.svg` | Salon brand mark |
| `scripts/`, `tests/` | Source check and browser smoke tests |

## Deployment and limitations

The site can be served from a static host that preserves the relative file paths; no deployment is configured here. Verify contact details, prices, reviews, policies, and rights to all images before making it public. Checkout only opens a WhatsApp draft; there is no payment or appointment backend. Cart data is local to each browser and origin. Hosted fonts and WhatsApp need internet access. The month label is fixed until updated in the source.

If an image does not appear, check that its local file exists under the referenced `images/` path and that the file name matches exactly. If a direct page link fails on a static host, confirm that the host serves both its `.html` file and `index.html` from the same directory.

## Repository and version

This is the private [SudoRAG/glow-and-grace repository](https://github.com/SudoRAG/glow-and-grace). See the [v0.1.0 source tag](https://github.com/SudoRAG/glow-and-grace/tree/v0.1.0), [changelog](CHANGELOG.md), and [releases](https://github.com/SudoRAG/glow-and-grace/releases). No GitHub Release has been published.
