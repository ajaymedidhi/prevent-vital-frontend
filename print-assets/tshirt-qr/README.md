# T-shirt QR code

**Destination (permanent, do not change):** `https://preventvital.com/download?src=tshirt`

The QR code points at our own `/download` page, never at an app store, so store links can change
without reprinting shirts. `?src=tshirt` lets analytics tell QR scans from other visits; the page
turns it into `utm_source=tshirt`, `utm_medium=qr`, `utm_campaign=preventvital_app_launch`
(`src/features/download/campaign.ts`).

| File | Use |
|---|---|
| `preventvital-download-qr.svg` | Send this to the printer. Vector, filled squares (no strokes), scales to any size. |
| `preventvital-download-qr-2048.png` | Raster fallback, 2048 × 2048 px (≈ 17 cm at 300 dpi). |

Spec: QR version 5 (37 × 37 modules), error correction **H** (~30 % damage tolerance), 4-module
white quiet zone included, black on pure white, no logo.

## Printing notes
- **Size:** at least 8 cm wide on the shirt back; 10–12 cm is better. At 10 cm each module is ~2.2 mm.
- **Keep the white border.** The white square, quiet zone included, is part of the code. On a
  dark shirt, print the white background too: don't let the shirt colour show through as "white".
  Don't invert it (white modules on black): some scanners can't read inverted codes.
- **Placement:** flat area of the upper back, away from seams and folds.
- **Don't** add a logo, recolour the modules, round the corners or crop the quiet zone.
- **Proof before the full run:** print one sample at final size, put it on a shirt, and scan it with
  the stock camera app on one Android phone and one iPhone, from about 30–60 cm away. It should
  open `preventvital.com/download`.

## Why `?src=tshirt` rather than full UTM tags
Full UTM parameters make a 102-character URL (QR version 10, 57 × 57 modules): smaller modules
that scan worse on fabric. In a simulated degraded-photo test the short URL decoded as reliably
as the bare `/download` URL, and the full-UTM version failed every time.

## Regenerating (only for a new placement, never to change this one)
Add the new short code to `SHORT_SOURCES` in `src/features/download/campaign.ts` first, then:

```sh
npx qrcode -e H -q 4 -w 2048 -o qr.png "https://preventvital.com/download?src=<code>"
npx qrcode -e H -q 4 -t svg  -o qr.svg "https://preventvital.com/download?src=<code>"
```
