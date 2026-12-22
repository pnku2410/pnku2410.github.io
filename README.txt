EduRaya V18 • GitHub Pages
INSTALL / UPGRADE
1. Back up the existing repository (download ZIP or create a backup branch).
2. Extract this release ZIP. Upload ALL contents (including the mascot folder)
   together into the root of the existing GitHub Pages repository, replacing
   same-name files. Do not upload the ZIP itself or rename the JS files.
3. Commit and wait for GitHub Pages deployment to succeed. Open the website
   in a new tab; close older tabs before reloading. If an older service worker
   persists, use browser site settings to clear EduRaya site data or unregister
   its service worker. This also removes local preferences; export anything
   you need first.
4. Test in a temporary repository first when possible. Restore the previous
   backup if an upgrade fails. No build step or API keys required.
   Canonical URL: https://pnku2410.github.io/ .

NEW IN V18
- Print Master: vector PDF booklet, repeat and multiple pages per sheet;
  page range, orientation, paper size, binding, margins, optional guides,
  grayscale, front/back PDFs and printable two-sided calibration guide.
  Print at actual size (100%). Use calibration on scrap paper first: duplex
  feed and reinsertion vary by printer. Physical printer testing is required.
- AI Workspace: open official ChatGPT or Gemini, copy a prepared prompt,
  paste/review the answer, and apply it to compatible tools. It is a manual
  handoff, not direct third-party login or API integration. EduRaya never
  receives provider credentials. Do not send identifiable student data.
- Birthday Studio: 25 templates, 5 new signature themes, no-photo greeting
  art, 9:16 / square / landscape output (vertical composition fitted with
  side padding), PNG and device-dependent MP4/WebM, existing music and photo
  controls, bulk text-only PNG cards as ZIP from CSV or pasted spreadsheet.
  Use only authorized photos and names.
- Six lightweight illustrated tool cards. Existing RAYA remains intact.
- V17 Report Cards and all existing tools kept.

PRIVACY & COMPATIBILITY
Student data is processed in the browser by the report and print tools.
Existing optional third-party OCR and spreadsheet libraries may require
internet to load. AI websites are external; their own terms and privacy
settings apply. No new paid APIs, subscriptions or keys were introduced.
Offline tools work after they have been cached, where supported. Voice,
installation, sharing, OCR and video depend on device/browser capability.
Background removal remains best suited to plain backgrounds.
Use dummy data for testing. Do not share confidential records publicly.

SEO
After deployment, verify the canonical domain in Google Search Console,
submit sitemap.xml and inspect pages. Search rankings are not guaranteed.

See TEST-REPORT.txt for actual checks and remaining limitations.
