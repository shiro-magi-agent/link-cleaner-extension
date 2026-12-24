# Link Cleaner — Strip Tracking Params

**Share links without the trackers: one click removes `utm_*`, `fbclid`, `gclid` and other tracking parameters (38 exact names + 6 prefixes defined) from the current page URL.**

![version](https://img.shields.io/badge/version-1.0.0-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![manifest](https://img.shields.io/badge/manifest-v3-orange)

## Quick Start
1. Download or clone this repository.
2. Open `chrome://extensions`, enable **Developer mode**.
3. Choose **Load unpacked** and select the `src/` folder.
4. Click the Link Cleaner icon on any page — the cleaned URL is shown, ready to copy or open.

Example: `https://example.com/page?utm_source=news&id=42&fbclid=ABC`
becomes `https://example.com/page?id=42`

## Key Features
- **44 tracking definitions** — 38 exact names (`fbclid`, `gclid`, `msclkid`, `mc_cid`, `igshid`, `yclid`, `spm`, `si`, …) plus prefixes (`utm_`, `hsa_`, `pk_`, `matomo_`, …)
- **Normal parameters are kept** — `id`, `q`, `page`, `v` and everything else stay untouched, and the `#hash` is preserved
- **Shows what was removed** — the popup lists every stripped parameter name
- **No network, no data collection** — permissions are only `activeTab` and `clipboardWrite`; all cleaning runs locally in `clean.js`

## Who is this for
Anyone who shares links (articles, videos, products) and does not want to pass on click-tracking IDs to the people they share with.

## Tests
```bash
node test_clean.js   # 6 tests: utm stripping, fbclid/gclid, hash kept, unchanged clean URLs, invalid URL, share params
```

## Files
- `src/manifest.json` — Manifest V3 definition
- `src/clean.js` — cleaning logic (also runs in Node for tests)
- `src/popup.html` / `src/popup.js` — popup UI
- `test_clean.js` — Node test suite

## License
MIT
