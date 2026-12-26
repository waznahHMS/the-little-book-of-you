# The Little Book of You

*A little magic for someone who makes this world a little better.*

An interactive, fairytale-inspired digital gift by Waz for **Aenox Sprint #03: Wrapped in Code**. The recipient is called **Little Star**, a gender-neutral alias.

## Aenox Sprint #03 submission — recipient privacy

I shared this digital gift with people in my life, but most were not comfortable with having their reactions shared publicly. I respect their decision, so I have chosen not to include a recipient reaction video in my submission.

The project walkthrough demonstrates the actual website and its interactive features. It does not depict or claim to be a genuine recipient reaction. No private messages, identifying details or reaction footage are published without permission.

**Live demo:** [The Little Book of You](https://the-little-book-of-you.waznah-connect.workers.dev/)

## The experience

Open an enchanted book, choose the relationship you share with the author and select how long your stories have been intertwined. Your answers shape the chapter illustrations, appreciation messages and final letter.

- Seven relationship paths: close connection, family, friend, acquaintance, colleague, mentor and a connection beyond labels.
- Interactive 3D paper-turn animations: drag either folded corner, tap a corner or swipe on a touch screen.
- Hidden constellation messages, wish bottles, a sealed letter and a lantern release.
- A procedural celestial keepsake matched to each relationship, with three color palettes per path and randomized starfields. Preview, regenerate and save a 1080 × 1500 PNG.
- An optional guestbook with a prefilled WhatsApp message, a copy-note action and a published [Tally form](https://tally.so/r/e5E6ox) for anonymous or nicknamed submissions.
- Optional synthesized ambient music, keyboard navigation and reduced-motion support.

## Run locally

No installation, API keys, accounts, build step or backend is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser, or start a local static server:

   ```bash
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

The local server is recommended for features such as clipboard sharing, which may depend on browser security policies.

## Project structure

```
index.html          Page shell and accessible controls
style.css           Storybook styling, responsive layout and 3D effects
story.js            Story paths, illustrations, interactions and audio
flip.js             Pointer-driven page-turn animation and swipe handling
keepsake.js         Relationship-specific celestial art and PNG export
guestbook.js        WhatsApp message composition and author gift-link setup
assets/forest.webp  AI-generated enchanted forest background
```

## Technology

HTML5, CSS3, vanilla JavaScript, Canvas API, Pointer Events, Web Audio API and localStorage. Original artwork and code were developed with AI assistance. The experience does not use a server-side database or external AI API.

## Privacy

Relationship selections, reading progress and guestbook drafts are stored on the recipient's device. Notes are never sent automatically. The recipient can copy a note or open WhatsApp with the note prefilled, review it and press Send. They may instead open the external Tally form and explicitly submit a note, which is stored by Tally and visible to the form owner. Drafts are not transferred automatically. No phone number is embedded in the source code.

## Prepare a gift link

1. Open your deployed website with `#prepare` appended to its URL.
2. Enter your WhatsApp number with its international country code.
3. Create and copy the gift link. Send it privately to Little Star.

The destination number is included in the link's URL fragment (`#wa=...`), so the recipient can see it. Do not share your personalized link in a public GitHub repository or showcase. Use the unpersonalized site URL for public demos; without a destination number, the guestbook opens WhatsApp's contact selection.

The storybook itself is frontend-only. WhatsApp and Tally are optional external services; no API key or personal phone number is committed.

## Deployment

Deploy the repository root to any static hosting provider, such as GitHub Pages, Netlify or Vercel. No build command is needed.

For **GitHub Pages**, go to this repository's Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save. GitHub will show the generated public website URL once deployment is complete. Every change to `main` will flow into that hosted website.

## Testing

Forward and backward corner drags, cancelled turns, corner taps and fallback navigation were verified in desktop Chrome. The family keepsake preview and regeneration were verified in desktop Chrome, as was personalized WhatsApp gift-link creation using a sample number. No WhatsApp message was sent during testing. Touch gestures are implemented for mobile and tablet, but should be checked on physical devices before the final sprint submission.

Made with warmth, for Little Star.
