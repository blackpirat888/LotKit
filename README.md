# LotKit — Offline Batch Photo, Video & Direct Deal Studio (iPhone & Android)

Official public documentation, dual-store download router, FAQ, and legal repository for **LotKit** (`app.lotkit.lotkit`, v1.0.0) by **Colibri Labs**.

* **Website, FAQ & Legal (EN / RU):** https://blackpirat888.github.io/LotKit/
* **Dual-Store Bio Link (`/get/`):** https://blackpirat888.github.io/LotKit/get/
* **Google Play:** https://play.google.com/store/apps/details?id=app.lotkit.lotkit

## What LotKit Does (and Does Not Do)

LotKit is an offline-first batch media and order-card studio built for resellers, vintage shops, and marketplace sellers:

1. **Batch Studio & Marketplace Presets** — Prepare multi-item product batches with exact aspect ratios and photo/video byte budgets for **eBay, Amazon, Poshmark, Vinted (native background), Depop, Mercari, Kaspi, Avito, WB/Ozon, OLX, Instagram, Stories, Temu, Alibaba, and Pinduoduo**, plus **Custom Presets** (`1:1`, `4:5`, `3:4`, `9:16`, `4:3`, `16:9`, `2:3`) and gap-free sequential filenames (`01_cover.jpg`, `02_view.jpg`).
2. **On-Device Neural Cutout, Touch-Up & Video Compression** — Clean white-background segmentation runs 100% locally on your phone (**Apple Vision** on iOS; **Google ML Kit Subject Segmentation** + bundled **MediaPipe Interactive Segmenter** on Android). Includes an interactive **Touch-Up** canvas (zoom-adaptive eraser & edge restore brush, separate **Flaw Loupe** close-up crop, item **Measurements** in `cm`/`in`) and smart byte-budget MP4 compression (**AVFoundation** / **AndroidX Media3**) with optional audio mute.
3. **Direct Deal Sheet (`Order Card` PDF)** — Generate a clean 1-page PDF Order Card with product photo grids, specs/condition notes, buyer, price (`$`, `€`, `₸`, `₽`, `¥`, `₹`), and reusable shipping templates to share or print via the OS Share Sheet.

LotKit is **NOT** a cloud AI background generator, cross-listing automation bot, multi-user inventory ERP, or payment/escrow service.

## Honest Platform Pricing (One-Time Pro, Zero Recurring Fees)

| Platform | Free First Batch | Always Free | One-Time LotKit Pro (`lotkit_lifetime`) |
| :--- | :--- | :--- | :--- |
| **iPhone (iOS)** | 1st complete batch free (up to 12 items, zero watermarks, no timer, full PDF & Gallery export) | Viewing saved batches, editing measurements, re-exporting your free batch | **$10.99 USD** base (Apple StoreKit 2 Non-Consumable — unlimited batches, up to 50 items/batch) |
| **Android** | 1st complete batch free (up to 12 items, zero watermarks, no timer, full PDF & Gallery export) | Viewing saved batches, editing measurements, re-exporting your free batch | **$11.11 USD** base (Google Play Billing Non-Consumable — unlimited batches, up to 50 items/batch) |

## Security, Privacy & Legal Links

* **100% local storage & processing:** Private device storage (`lotkit.sqlite`, `allowBackup="false"` on Android, excluded from iCloud backup on iOS). Zero user accounts, zero cloud servers, zero ad SDKs, and zero analytics trackers.
* **Automatic GPS removal:** LotKit never requests location permissions and strips EXIF/GPS coordinates from all exported JPEG photos and MP4 videos.
* **Privacy Policy (EN / RU):** https://blackpirat888.github.io/LotKit/#privacy
* **Terms of Use (EN / RU):** https://blackpirat888.github.io/LotKit/#terms
* **Publisher & Support:** Colibri Labs (Dmitriy Popov, Uralsk, Republic of Kazakhstan) — blackpirat888@gmail.com
