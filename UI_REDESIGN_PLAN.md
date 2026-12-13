# E-Cell IIT Palakkad · Website redesign plan

Build a cool-white campus website with navy typography and a cobalt illustration inspired by the Palakkad Gap. Make Events the clearest way to get involved, let visitors meet the team, and give IIT Palakkad’s campus and event photography a clear place in the layout.

**Current scope.** Use the official repo logo, the team details in `frontend/src/data/`, and the existing event catalogue. Use clearly labelled placeholders for missing images. Introduce SURGE and its student support on the About page.

Reviewed on 11 December 2026. The initial audit covered the local production build and IIT Madras, IIT Bombay and IIT Hyderabad at desktop and mobile widths. The palette revision included a fresh desktop review of those sites and IIT Roorkee.

## 1. What the current site gets in the way of

| Area | Observed in the current site | Redesign decision |
| --- | --- | --- |
| First screen | At 1440 × 900, the blue WebGL hero is 810 px tall. At 390 × 844 it fills almost the whole first screen. The title identifies the organisation and the bouncing arrow scrolls to About. There is no direct hero action. | Use a shorter two-column hero with **Explore events** and **Meet the team** visible immediately. Put the motion inside a framed illustration that can scale independently of the copy. [Current hero](frontend/src/components/hero/HeroSection.jsx) |
| Navigation and story | Events and Contact are the only destinations in the header. About and Vision appear as separate blocks. The mobile menu toggle is a clickable `div` outside the tab order. | Give About and Team direct routes. Use a labelled menu button and a predictable tab order. [Navigation](frontend/src/components/layout/Navbar.jsx) · [Home](frontend/src/pages/home/Home.jsx) |
| Event discovery | The home carousel changes every 1.5 seconds. The separate upcoming section is empty for the review date and appears after the carousel. The Events route lists 12 long alternating cards, with the same Start Tank image used on seven entries. The first card measures about 540 px tall at 390 px wide, and its circular crop hides event context. | Replace the carousel with a static selection and build the Events index from reviewed event data. Use landscape photos, explicit dates where available, and one action per listing. [Events](frontend/src/pages/events/AllEvents.jsx) |
| Team and proof | The homepage gives all 13 members similar large portrait cards. The section alone is roughly 2,450 px tall in the desktop capture. Existing team photos and event photos give the site real material. | Put an introduction to the team on Home and move the full directory to Team. Group by responsibility, use consistent crops, and pair genuine event photos with useful captions. [Team data](frontend/src/data/teamData26.js) |
| Contact and visual hierarchy | The centred form uses accessible names but visible labels disappear when placeholders are replaced by input. The dark blue ground, gold headings, glass surfaces and glowing button recur across pages. Headings request `reckless`, with a serif fallback. | Use persistent labels and a visible contact route beside the form. Adopt explicit typography, cool-white surfaces, thin rules and a solid cobalt primary action. [Contact](frontend/src/pages/contact/Contacts.jsx) · [Global styles](frontend/src/index.css) |

## 2. What to take from the other IIT E-Cells

| Reference | What the site does | What Palakkad should take from it |
| --- | --- | --- |
| **IIT Madras** | The captured hero is white with a black wordmark. Programme and proof sections switch to charcoal, sampled at `#121212` and `#0B0B0B`. Its team page groups people by responsibility. A background video element was present, but playback was unconfirmed in the audit. | Use light surfaces for reading, strong dark type, and a darker section for emphasis. Give distinct activities clear names and organise the team directory around the existing roles. [Homepage](https://ecell.iitm.ac.in/home) · [Team](https://ecell.iitm.ac.in/team) |
| **IIT Bombay** | The hero uses a real campus-event photo with a dark overlay, a muted brass CTA sampled at `#BD9F67`, and left-aligned copy. Lighter sections below distinguish programmes and show evidence. | Use one accent consistently for primary actions. Give each event an easily recognised title, image and purpose. [Homepage](https://www.ecell.in/) |
| **IIT Hyderabad** | A monochrome moving terrain sits below a large headline. The page uses black `#000000` and near-black `#080808`, so programme photographs carry most of the colour. Event information includes date or duration, and detail pages clarify the format and participation. The homepage also separates speakers and partners. | Give the moving artwork a clearly bounded area, keep both hero actions visible, and make event metadata visible on every card. Add speakers or partner marks only when Palakkad has verified material. [Homepage](https://ecell.iith.ac.in/) · [Event detail](https://ecell.iith.ac.in/events/emerge/) |
| **IIT Roorkee** | Its white site shell, deep-blue primary action and section heading sampled at `#011A7F` establish a blue-and-white hierarchy. | Use it as the main colour reference. Pair cool-white surfaces with navy text that suits Palakkad’s crest, then use a brighter solid cobalt for the hero artwork and key actions. [Homepage](https://ecelliitr.in/) |

The recommended palette takes its blue-and-white foundation from Roorkee, its crisp light hierarchy from Madras and its restraint around photography from Hyderabad. Two banks of contour lines with open space between them evoke Palakkad’s mountain pass. Draw original linework informed by the landscape and use Palakkad’s own images for documentary content. [Palakkad District Panchayat geography](https://palakkaddp.lsgkerala.gov.in/en/page/geography)

## 3. Colour, type and layout

### Cobalt, navy and cool white

Keep the header and most page surfaces cool white, with deep navy for headlines and body copy. Use a solid cobalt block for the contour artwork and cobalt for primary actions. Set event placeholders and quieter content areas in pale slate blue, and close each page with a navy footer. Use flat fills and fine rules across the site. Event photos supply their own colour.

| Token | Value | Role |
| --- | --- | --- |
| Cool white | `#F7F9FC` | Page canvas and header |
| White | `#FFFFFF` | Fields, detail panels and text on cobalt buttons |
| Deep navy | `#14243A` | Headlines, body text and footer ground |
| Slate text | `#4D5E74` | Dates, captions and supporting text |
| Cobalt | `#2448C7` | Hero art ground, primary actions, light-surface links and active indicators |
| Deep cobalt | `#19359A` | Primary hover and pressed state |
| Pale slate blue | `#EAF0FA` | Photo placeholders and secondary section backgrounds |
| Contour stroke | `#8CAAF6` | Decorative linework on the cobalt panel |
| Ice blue | `#E7F0FF` | The animated trace and focus on dark surfaces |
| Rule | `#D7E0ED` | Decorative section dividers |
| Control border | `#758498` | Fields and outlined controls on light surfaces |
| Inverse muted | `#D0DDF0` | Secondary text on the navy footer |
| Success / error | `#206449` / `#A5263C` | Status text with an explicit label or icon on light surfaces |

Deep navy on cool white measures **14.82:1**, slate text on cool white **6.28:1**, white on cobalt **7.43:1**, and cobalt on pale slate blue **6.49:1**. Ice blue on cobalt measures **6.48:1**. Control borders on white measure **3.81:1**. Use cobalt focus rings on light surfaces and ice blue on navy, with a contrasting gap when a ring touches the fill. Test real states and photography overlays against the accessibility target. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Typography and spacing

- **Display type.** Use Source Serif 4 at 600 for major headings. Set the hero to `clamp(2.625rem, 5.3vw, 5.25rem)` at about 1.02 line-height. Use 32–48 px for section titles and keep headings in sentence case.
- **Interface and body type.** Use IBM Plex Sans at 400 and 600. Use 16–18 px body copy with 1.55 line-height, 15–16 px for navigation and controls, and 13–14 px for dates and captions. Keep reading blocks around 60–68 characters wide. Use tabular figures for date columns.
- **Grid and spacing.** Cap the content width at 1,248 px and use 12 columns on desktop, eight on tablet and four on phones. Use 24 px desktop gutters and 16 px narrow gutters, with fluid outer margins of 20–64 px. Use an 8 px spacing base and 48–88 px between sections.
- **Shape.** Use 6 px corners on controls and up to 8 px on photo frames. Keep captions aligned to image edges. Use rules to separate content and a shallow shadow for floating UI such as the open menu.

## 4. Home and the animated hero

### First screen

```text
Desktop · 1440 px
┌─────────────────────────────────────────────────────────────────────┐
│ E-Cell / IIT Palakkad              About    Events   Team   Contact │
├─────────────────────────────────────────────────────────────────────┤
│ Build, pitch and           ┌────────────────────────────────────┐  │
│ meet founders.             │  Cobalt panel                      │  │
│                            │  Two contour banks and a passage   │  │
│ One line about events      │  One ice-blue trace across the gap   │  │
│ [Explore events]           └────────────────────────────────────┘  │
│  Meet the team →                                                    │
├─────────────────────────────────────────────────────────────────────┤
│ Events and programmes                           View all events →  │
└─────────────────────────────────────────────────────────────────────┘
```

Use five columns for copy and seven for the illustration. Aim for a content-led 520–620 px hero on a wide screen. On a 390 px phone, stack the heading, supporting copy and both actions above a roughly 210–240 px illustration. At 320 px, let the two actions stack. Keep the wordmark and the primary action readable at 200% zoom. For the supporting line, use “Explore IIT Palakkad’s hackathons, pitch competitions, workshops and startup showcases.”

### Hero illustration and motion

Use a flat cobalt background for the illustration. Draw two uneven banks of muted blue contour lines with a clear diagonal opening between them. A single ice-blue trace crosses that opening. The asymmetry keeps the artwork recognisable at small sizes, and the adjacent cool-white column gives the copy a clear place to sit.

| Time | What happens |
| --- | --- |
| First paint | Show the heading, actions and a complete static illustration immediately. Reserve its full aspect ratio. |
| 0.2–1.4 s | The two contour groups settle 6–10 px into place. Use small transform and opacity changes on the illustration layers. |
| 0.7–3.0 s | Reveal the short ice-blue trace once, from the lower edge through the opening. Use one masked or stroke-based reveal. |
| By 3.6 s | The artwork is still. Leaving the viewport or hiding the tab ends the sequence in its final state. |

Use a small authored linework asset and CSS for the sequence. Finish on the same composition as the static fallback. On phones, use a shorter trace-only treatment, capped at 1.2 seconds, when motion is enabled. Render the final frame immediately for reduced-motion preferences and as the save-data fallback when detectable. Keep artwork out of the accessibility tree and pointer path.

Give the rest of the site motion as interaction feedback. Use a 120–180 ms colour transition for button hover and press, a 180–220 ms menu panel transition, and a short active indicator transition when changing event views. Update the actual listings immediately. Keep portraits and other cards still, and show copy as soon as it renders. Reduce these transitions to immediate state changes for reduced-motion preferences.

### Below the first screen

1. **Events and programmes.** Start with a static grid for Start Tank, Technical Hackathon and Startup Expo. Each gets one **Explore programme** link. A confirmed upcoming edition can take the first position once one exists.
2. **About E-Cell.** Give visitors one short account of E-Cell’s mission at IIT Palakkad. Use an approved campus photo or the labelled campus placeholder beside the copy. Link to the About page.
3. **Meet the team.** Preview the faculty advisor, head and both deputy heads from the roster. Link to the full directory, then close with the shared footer.

## 5. Routes and components

| Destination | Proposed design and behaviour |
| --- | --- |
| **Shared header and footer** | Set the official mark at 36–40 px beside the “E-Cell IIT Palakkad” wordmark. Use an opaque cool-white header with a single divider, about 72 px tall on desktop and 64 px on mobile. The wordmark links home. Use About, Events, Team and Contact in both layouts. On mobile, keep them in a labelled, keyboard-operated panel. Close it on selection or Escape and return focus to its toggle on dismissal. Use deep navy for the footer around the institute identity, public inbox and named links. |
| **About** `/about` | Introduce E-Cell and SURGE beside the campus photo, with links to Events and Contact. Give the four areas of support and the E-Cell vision their own sections. |
| **Events** `/events` | Open on **Programmes** with the 12 entries already in the catalogue. Use three columns desktop, two tablet and one phone. Give each listing a 16:10 photo or labelled placeholder, a title and a short description. As dated editions are confirmed, show date, venue and status in **Upcoming** or **Past** views. Use shareable view URLs such as `/events?view=past` and a path back to Programmes when a view is empty. Continue to resolve existing `/#/allevents` links to this page. |
| **Event detail** `/events/:slug` | Use a heading, summary, media with caption, and a facts area for date in IST, venue, eligibility and format when verified. Give the registration button the organiser’s actual link and show a deadline if confirmed. Closed and past editions show their status and any approved recap, photos or results. Always provide **Back to events**. |
| **Team** `/team` | Use `frontend/src/data/teamData26.js` for the roster. Start the Core Team grid with the Mentor, Logistics Head & Media Mentor, and Tech Mentor in that order. Continue the same grid with the remaining members and list their team memberships on their cards. Crop existing portraits at 4:5. |
| **Contact** `/contact` | Pair the form with the campus address and public mailbox on desktop, and stack on mobile. Use visible labels for Name, Email, Subject and Message, with optional fields labelled as such. Use the existing submission contract, announce success, preserve entered values on failure and keep a direct email link available. |
| **Unknown routes and missing media** | Provide a short recovery page with links to Home and Events. Reserve media space before loading. Use a labelled placeholder when an image is unavailable. |

Standardise buttons, links, photo frames and form fields once. Each interactive component needs default, hover, focus and pressed states. Disabled or closed actions need a readable status, and event state must be distinguishable without colour. Keep touch controls at least 44 × 44 px as a project target.

## 6. Existing assets and placeholder labels

| Use | Source |
| --- | --- |
| Official E-Cell mark for the header, footer and favicon | [ecell-logo.png](frontend/src/assets/branding/ecell-logo.png) |
| Team names, roles, portraits and listed links | [Team data](frontend/src/data/teamData26.js) · [Team portraits](frontend/src/assets/team/2026/) |
| The 12 event formats for the programme catalogue | [Programme data](frontend/src/data/events.js) |
| Candidate event photography | [Current event images](frontend/src/assets/events/) |

### Photo slots

Set placeholders on pale slate blue with a visible **Photo placeholder** label and a description of the intended shot. They should occupy the same frame, aspect ratio and caption area as the future photo. Use a 16:9 frame for wide campus or team photos, a 16:10 frame for event images and a 4:5 frame for a replacement team portrait.

| Slot | Placeholder description |
| --- | --- |
| About E-Cell | Wide daylight view of IIT Palakkad campus and the surrounding hills |
| Team introduction | Current E-Cell IIT Palakkad team group photo on campus |
| Missing team portrait | Portrait of `[member name]` |
| Start Tank | Student team pitching on stage with the audience or jury visible |
| Startup Expo | Founder demonstrating a product at a Startup Expo booth |
| Technical Hackathon | Student team building a prototype during the hackathon |
| IdeaThon | Team sketching or presenting its idea during IdeaThon |
| TechXpo | Students demonstrating a technical project at their booth |
| Business Plan Competition | A team presenting its business plan to the jury |
| Product Launch Challenge | A team demonstrating its product or presenting its launch pitch |
| Networking Dinners & Industry Meetups | Students, founders and mentors in conversation at a meetup |
| Technical and Entrepreneurial Workshops | A facilitator guiding students through hands-on work |
| MUN | Student delegates in a moderated committee session |
| Live Trading Simulation | Participants reviewing a simulated market or discussing a trade |
| Investment Game | Student teams discussing investment decisions around a table |

Reuse a repo photo when it matches the programme. The Hackathon image already shows students working together. The image currently assigned to Start Tank shows a computer lab, and the file named Startup Expo shows an Industry Academia Conclave badge. Use the named placeholders for those two slots until the photos can be attributed to the right events. A finished photo can replace its placeholder without changing the page layout.

### Programme and edition data

Populate the redesign with the 12 existing programme titles and descriptions. Publish edition-specific dates, registration actions and results only once they are confirmed. The three old feed entries are unverified and can stay out of the public archive. If a layout needs an extra example during design review, use **Sample event · placeholder** with descriptive field labels and an inactive action. The current catalogue already supplies enough entries to test the grid.

## 7. Implementation order

| Order | Work | Output |
| --- | --- | --- |
| 1. Map existing content | Use the official logo, existing roster and 12 programme descriptions. Map the current images to their slots and mark missing images with the labels above. | A filled content sheet, placeholder list and confirmed links for the first design pass. |
| 2. Establish the system | Prepare desktop and mobile frames for Home, About, Events, an event detail, Team and Contact. Create tokens, type scales and shared layout. Check the group-photo placeholder, a programme image and one long title early. | Six page layouts, a hero still frame and a motion storyboard. |
| 3. Build routes and data | Use the current React and Vite structure. Unify cards, programme formats and dated editions around one data source. Separate evergreen programme information from edition metadata. Derive upcoming, ongoing and past from documented start/end times, and registration availability from the official link and deadline. Use clean paths and upgrade legacy bookmarks to those paths. | A complete static experience with accessible routes, correct event states and the existing contact flow. |
| 4. Add art and motion | Produce the original contour illustration and export approved event images in responsive sizes. Favour candid photos of students working, pitching or exhibiting, with enough room to crop around faces and prototypes. Use image credits, consistent portrait ratios and useful alt text. Build the static hero first, then add motion and shorten it for phones. | Finished visual identity with predictable rendering on small screens and low-power devices. |
| 5. Verify and prepare handover | Check all routes, form states, asset rights and accessibility. Document how to publish an edition, replace a portrait, and archive an event. | A verified preview and a maintenance note for the next E-Cell team. |

Set initial design budgets of **130 kB gzip JavaScript** for the home route, **80 kB total for initially loaded fonts** and **50 kB compressed for the hero artwork**. The current built JS entry is about 436 kB raw, or 143 kB gzip. Split heavier code by route, self-host the needed font weights or subsets, lazy-load off-screen photos and specify image dimensions. Make the first render use a stable system font fallback. Use fresh mobile measurements in the preview, then evaluate field data when available against LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile. [Current build configuration](frontend/vite.config.js) · [Core Web Vitals](https://web.dev/articles/vitals)

## 8. Acceptance checks

- **First screen.** At 390 × 844, both actions appear before the artwork and are usable immediately. At 1440 × 900, the first post-hero section is visible, and the left copy and right artwork read as one composition.
- **Responsive layout.** Check 320, 390, 768, 1024 and 1440 px. Test long headings, a long member name, a missing event image, a one-event list and an empty calendar. All content fits horizontally.
- **Access.** Meet WCAG 2.2 AA as the implementation target. Check keyboard order, skip link, visible focus, menu dismissal, navigation on direct links, heading structure, persistent form labels, status announcements and 200% zoom. Manually spot-check with a screen reader. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Motion.** With reduced motion enabled, the hero starts and ends on the static image. With motion enabled, all actions remain usable during the sequence and the art stops within 3.6 seconds. Mobile gets the shorter sequence. Leaving the tab cancels playback.
- **Data and actions.** Existing Home, Events and Contact URLs work on reload and through Back/Forward. The first preview uses the official logo, the current team data and the 12 programme entries. Every missing photo identifies its intended subject. When dated editions are added, dates display in IST and registrations link to the correct edition. Contact success, failure and retry behave correctly with the real submission contract.
- **Maintainer test.** An E-Cell member can swap a photo placeholder for an image or add a dated edition by updating one shared record. A visitor can reach Events or Team from the hero and find Contact from the shared navigation.
