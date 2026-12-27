# The Little Book of You

* A little magic for someone who makes this world a little better.*

**Aenox Sprint #03: Wrapped in Code | Solo Project by Waz/Key**

[Explore the Live Experience](https://the-little-book-of-you.waznah-connect.workers.dev/)

---

## About the Project

The Little Book of You is an interactive, fairytale-inspired digital gift created for Aenox Sprint #03: Wrapped in Code.

Inspired by the feeling of receiving a handwritten letter or a thoughtfully prepared gift, the project transforms personal appreciation into an enchanted digital storybook.

Every recipient is affectionately addressed as **Little Star**, a gender-neutral alias that makes the experience inclusive and adaptable to different relationships.

Through personalized storytelling, interactive illustrations and celestial keepsakes, the experience offers a small but meaningful way to remind someone that their presence matters.

## The Concept

Digital gifts can carry emotional value. The Little Book of You explores how web technology can recreate the intimacy of opening a personal letter, turning the pages of a book and discovering something prepared especially for the recipient.

The experience adapts according to the relationship shared with the author and the length of time their stories have been intertwined.

Each journey offers a different expression of appreciation.

## The Experience

### 01. A Personalized Story

Recipients can choose between seven relationship paths:

- Close connection
- Family
- Friend
- Acquaintance
- Colleague
- Mentor
- A connection beyond labels

After choosing a relationship, pick one or more of four moments, or choose all four. Each unlocks a line in the letter and a matching wish. The time question is optional. Seven relationships × 15 sets of moments × five time settings give 525 letter combinations. Selected moments appear on the saved picture.

### 02. An Interactive Storybook

The experience recreates the physical movement of turning a book's pages through interactive 3D paper-turn animations.

Recipients can drag either folded corner, tap a corner or swipe on a touch screen.

Throughout the story, recipients can discover hidden constellation messages, wish bottles, a sealed letter and a lantern release.

### 03. A Celestial Keepsake

Each relationship path includes a procedurally generated celestial artwork that recipients can keep beyond the storybook experience.

Features include:

- Relationship-specific artwork
- Three color palettes per relationship path
- Randomized starfields
- Artwork preview and regeneration
- Downloadable 1080 × 1500 PNG

Each generated keepsake offers a personal digital memento.

### 04. A Guestbook for Little Star

Recipients may leave an optional message for the author through:

- A prefilled WhatsApp message
- A copy-note action
- An external [Tally guestbook](https://tally.so/r/e5E6ox) with an optional nickname

Participation is entirely voluntary.

### 05. An Accessible Atmosphere

The storybook includes optional synthesized ambient music, keyboard navigation and reduced-motion support.

Recipients can explore the experience at their own pace.

---

## Recipient Feedback, Consent & Privacy

As part of Aenox Sprint #03, I shared The Little Book of You with several people in my life and received positive reactions and encouraging feedback.

However, most recipients preferred to keep their reactions private and were not comfortable with having them shared publicly.

Out of respect for their consent and personal boundaries, I have chosen not to include a recipient reaction video in my submission.

The submitted project walkthrough demonstrates the actual website and its interactive features. It does not depict or claim to be a genuine recipient reaction.

No private messages, identifying details or reaction footage are published without explicit permission.

The positive feedback received offered personal encouragement that the project achieved its intended purpose of creating a meaningful digital gifting experience.

**A note from the creator:** The people receiving this gift were always its intended audience. Their comfort and privacy remain important throughout the submission process.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and accessible controls |
| CSS3 | Responsive styling and 3D paper-turn effects |
| Vanilla JavaScript | Story logic and interactive features |
| Canvas API | Procedural celestial artwork and PNG export |
| Pointer Events API | Drag and swipe interactions |
| Web Audio API | Optional synthesized ambient music |
| localStorage | On-device reading progress and preferences |
| Cloudflare Workers | Live website deployment |
| WhatsApp | Optional recipient-to-author communication |
| Tally | Optional external guestbook submissions |

The core experience is frontend-only and requires no server-side database, API keys or external AI API.

## Project Structure

| File | Description |
|---|---|
| `index.html` | Page structure and accessible controls |
| `style.css` | Storybook styling, responsive layouts and 3D effects |
| `story.js` | Story paths, illustrations, interactions and audio |
| `flip.js` | Pointer-driven page-turn animation and swipe handling |
| `keepsake.js` | Relationship-specific celestial art and PNG export |
| `guestbook.js` | WhatsApp message composition and personalized gift-link setup |
| `assets/forest.webp` | AI-generated enchanted forest background |

## Getting Started

No installation, accounts, API keys, build process or backend is required to run the core experience.

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

Alternatively, start a local static server from the project directory:

`python -m http.server 8000`

Then visit:

`http://localhost:8000`

A local server is recommended for browser features such as clipboard sharing, which may depend on security policies.

## Create a Personalized Gift Link

The storybook can be personalized for private sharing with a recipient.

1. Open the deployed website with `#prepare` appended to its URL.
2. Enter a WhatsApp number, including its international country code.
3. Generate and copy the personalized gift link.
4. Share the link privately with Little Star.

[Prepare a Gift](https://the-little-book-of-you.waznah-connect.workers.dev/#prepare)

The destination number is included in the URL fragment (`#wa=...`) and is visible to the recipient.

Personalized links containing phone numbers should never be published in public repositories or project showcases.

For public demonstrations, use the unpersonalized website URL. Without a destination number, the guestbook opens WhatsApp's contact selection.

---

## Privacy by Design

The core storybook operates locally within the recipient's browser.

Relationship selections, reading progress and guestbook drafts are stored on the recipient's device.

- No guestbook message is sent automatically.
- Recipients can review their WhatsApp message before sending.
- Tally submissions require an explicit submission action.
- Notes submitted through Tally are stored by Tally and accessible to the form owner.
- No personal phone number is embedded in the source code.
- Opening WhatsApp passes the draft to WhatsApp before you press Send. Tally opens separately without the draft. Anyone with the personalized link can see and change the number, so verify it first.
- Drafts remain in the browser after closing the book. Use Clear draft on a shared device or confirm a fresh start to remove your note.

WhatsApp and Tally are optional third-party services. Recipients can complete the storybook without using either service.

## Testing & Compatibility

| Feature | Testing status |
|---|---|
| Forward and backward page drags | Verified in desktop Chrome |
| Cancelled page turns | Verified in desktop Chrome |
| Corner taps and fallback navigation | Verified in desktop Chrome |
| Family keepsake preview | Verified in desktop Chrome |
| Keepsake regeneration | Verified in desktop Chrome |
| Personalized WhatsApp gift-link creation | Verified using a sample number |
| Mobile and tablet touch gestures | Implemented; physical-device testing pending |

No WhatsApp message was sent during testing.

## AI Assistance & Development Transparency

The Little Book of You was developed as a solo hackathon project with AI-assisted coding and artwork generation.

AI assistance supported the implementation of interactive features and visual assets. The project's creative direction, relationship-based storytelling and intended recipient experience were guided by the creator.

The deployed storybook does not rely on a live generative AI service.

---

## Aenox Sprint #03 Submission

| Detail | Information |
|---|---|
| Project | The Little Book of You |
| Challenge | Wrapped in Code |
| Creator | Waznah binti Haji Mohd Sallehin (Waz) |
| Country | Brunei Darussalam |
| Participation | Solo |
| Project type | Interactive digital gift |
| Live experience | [Open Storybook](https://the-little-book-of-you.waznah-connect.workers.dev/) |
| Recipient feedback | Positive feedback received privately |
| Recipient reaction video | Withheld to respect recipient consent |

## A Final Note

The Little Book of You was created for the people whose presence makes ordinary days feel a little more special.

Some feelings are difficult to put into words. This little storybook is one way of expressing them.

*Some stars shine without ever knowing how much light they bring.*

---
**Made with warmth, for Little Star.**


P.s:

<img width="897" height="266" alt="image" src="https://github.com/user-attachments/assets/acb5b8d4-58ce-4734-a53c-3c331f15f5fd" />

(one of many users is consent about sharing their responds)
