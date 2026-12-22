# The Little Book of You

*A little magic for someone who makes this world a little better.*

An interactive, fairytale-inspired digital gift by Waz for **Aenox Sprint #03: Wrapped in Code**. The recipient is called **Little Star**, a gender-neutral alias.

## The experience

Open an enchanted book, choose the relationship you share with the author and select how long your stories have been intertwined. Your answers shape the chapter illustrations, appreciation messages and final letter.

- Seven relationship paths: close connection, family, friend, acquaintance, colleague, mentor and a connection beyond labels.
- Interactive 3D paper-turn animations: drag either folded corner, tap a corner or swipe on a touch screen.
- Hidden constellation messages, wish bottles, a sealed letter and a lantern release.
- An illustrated PNG keepsake and an optional guestbook.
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
assets/forest.webp  AI-generated enchanted forest background
```

## Technology

HTML5, CSS3, vanilla JavaScript, Canvas API, Pointer Events, Web Audio API and localStorage. Original artwork and code were developed with AI assistance. The experience does not use a server-side database or external AI API.

## Privacy

Relationship selections, reading progress and guestbook notes are stored on the recipient's device. Notes are not automatically transmitted to the author. Recipients can manually copy or share a message if they choose.

## Deployment

Deploy the repository root to any static hosting provider, such as GitHub Pages, Netlify or Vercel. No build command is needed.

## Testing

Forward and backward corner drags, cancelled turns, corner taps and fallback navigation were verified in desktop Chrome. Touch gestures are implemented for mobile and tablet, but should be checked on physical devices before the final sprint submission.

Made with warmth, for Little Star.
