# Glow & Grace Beauty Salon

Version `0.1.0` is the first development snapshot of the Glow & Grace salon website. The site presents a service catalogue, deals, and vouchers. Visitors can choose service options, add items to a cart, and prepare a booking message for the salon in WhatsApp.

## Requirements

- A modern browser with JavaScript enabled.
- Python 3 to serve a local HTTP preview, if preferred.
- Node.js for the JavaScript syntax check.

## Setup and run

1. Open `index.html` in a browser for a local preview.
2. To use a local server, run this command from the repository root.

   ```powershell
   python -m http.server 8000 --bind 127.0.0.1
   ```

3. For the server preview, open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

The repository includes the brand mark. To preview the complete artwork, copy authorized media from the full site into `images/web/` and `images/web-gallery/`. Keep the original file names. Git ignores both folders. [Photography credits](photo-credits.html)

## Build and tests

The site serves HTML, CSS, and JavaScript directly. It requires no dependency installation or build step. Check the JavaScript syntax from the repository root.

```powershell
Get-ChildItem -File -Filter '*.js' | ForEach-Object {
    node --check $_.FullName
    if ($LASTEXITCODE -ne 0) { throw "Syntax check failed for $($_.Name)" }
}
```

For a browser smoke test, open the catalogue and select a service option. Add the service to the cart, change its quantity, and compare the drawer and full cart totals. Remove the last item and check both empty states. Open the WhatsApp draft without sending it. Repeat the cart flow at a narrow viewport and check that reloading preserves the cart.

## Repository structure

| Path | Purpose |
| --- | --- |
| `index.html` | Site shell, navigation, cart drawer, and dialogs |
| `app.js` | Routes, catalogue data, cart totals, and WhatsApp drafts |
| `*-*.html`, `cart.html`, `services.html` | Direct entry pages that open routes in the site shell |
| `brand-loader.js`, `restored-navigation.js`, `restored-components.js` | Startup, navigation, and interactive components |
| `home-sections.js`, `gallery-data.js`, `page-links.js` | Homepage content, image references, and gallery views |
| `style.css`, `restored-brand.css`, `restored-components.css`, `gallery.css` | Site styles and theme |
| `images/glow-grace-mark.svg` | Salon brand mark |

Update service prices and options in `RAW` in `app.js`. Update deals and vouchers in `DEALS`, `MONTHLY`, and `VOUCH`. Review homepage promotions in `home-sections.js` when an offer changes.

## Known limitations

- The cart and preferences use browser storage. They are specific to the current browser and origin.
- Checkout prepares a WhatsApp draft. The salon confirms pricing and availability. The site has no payment processing or appointment backend.
- Contact details, public prices, reviews, and third-party image permissions need verification before a live launch.
- The monthly deals label uses a fixed month. Update the label and offers together.
- The complete photography preview requires local media. Hosted fonts and WhatsApp require internet access.
- Browser test scripts used during development are local workspace tools. The repository has no automated browser test dependency.
