# Halflight — project handover

Fictional yoga studio concept by Compass Digital. Static site: `index.html`, `style.css`, `script.js`, images in `assets/img`. No build step, no framework, no backend.

## Brand

- **Name:** Halflight — "a yoga house". Creative line: *The quiet movement*.
- **Palette:** Earth Linen `#E9E2D6`, Warm Chalk `#F6F3EC`, Deep Umber `#302B26`, Clay `#B8795D` (text-safe `#8E5640`), Muted Olive `#858B70`, Mist `#D5DAD1`, Soft Black `#1C1C19`.
- **Type:** Ibarra Real Nova (headlines), Commissioner (body), Fragment Mono (labels).
- **Signature:** the hero image framed as a studio window (mullion lines, slow drifting light shaft) and a breathing scroll cue (10-second inhale/exhale).

## Sections

Hero · Philosophy · Classes (editorial index with live preview) · The practice (five-stage sticky sequence) · Teachers (fictional) · Studio space · Sample week · Why practise here · Notes on practice (principles, not testimonials) · FAQ · Final CTA · Footer.

## Booking request flow

Opened by any `[data-book]` button. Eight steps: class → session type → teacher → date → time → details → review → send.

- Calendar: Monday-first, real month lengths, past dates disabled, weekends shaded, today marked, up to 12 months ahead, arrow/Home/End/PageUp/PageDown keys.
- Times are example options only. Times less than an hour away are disabled when today is chosen.
- "Book" in the sample week pre-fills class, time and group type, and outlines matching weekdays.
- Nothing is stored or sent by the site. The visitor is never told a booking is confirmed.

## Before going live for a real studio

1. Fill `CONFIG` at the top of `script.js`:
   ```js
   whatsappNumber: "447700900123", // digits, international format
   contactEmail: "hello@studio.com"
   ```
   While these are empty, the WhatsApp and email buttons explain they are not connected and only "Copy summary" works.
2. Replace the classes, times, durations, teachers and sample week with the studio's real ones (`CLASSES`, `TIMES`, `TEACHERS`, `SCHEDULE` in `script.js`, plus the matching HTML in `index.html`).
3. Replace the stock photography with the studio's own (stock licences carry no model or property release).
4. Rewrite the FAQ answers to match the studio's actual policies.
5. Bump `?v=` on `style.css` and `script.js` in `index.html` after edits.

## Deploy

Vercel project `compass-yoga` (team `nuvira2`), no Git connection: `vercel deploy --prod --yes --scope nuvira2` from this folder.
