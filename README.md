# E-Cell IIT Palakkad

The official website of the Entrepreneurship Cell at IIT Palakkad. Students can explore E-Cell programmes, meet the team and get in touch.

| Page | Path | What you’ll find |
| --- | --- | --- |
| Home | `/` | Animated hero, event highlights, and an introduction to E-Cell |
| About | `/about` | E-Cell’s mission at IIT Palakkad |
| Events | `/events` | Programme listings, upcoming events, and past recaps with photo galleries |
| Team | `/team` | The leadership and core team directory |
| Contact | `/contact` | A form for sending a message to the E-Cell team |

Old bookmarks such as `/#/allevents` and `/#/#about` open the corresponding clean URL.

## Run locally

Use Node.js 22 or newer and npm. Install dependencies and start the development servers from the repository root.

```bash
npm run install:all
npm run dev
```

By default, Vite serves the [site](http://localhost:5173) on port `5173` and Express uses port `3000`. Open the API’s [health endpoint](http://localhost:3000/health) to check that Express is running. It should return JSON with `status` set to `ok`.

For page and styling changes, you can run `npm run dev:frontend` by itself. Email delivery requires the setup below.

## Configure the contact form

To test delivery locally, create `Backend/.env` with a Gmail address and its app password. The backend sends messages to the inbox configured in `EMAIL_USER`.

```dotenv
EMAIL_USER=your-test-inbox@gmail.com
EMAIL_PASS=your-gmail-app-password
```

The local frontend and backend already use the addresses below. Add overrides when you change ports or connect to a deployed service. Restart the dev servers after changing a local `.env` file. See the [environment template](.env.example) for the full set of example values.

| Variable | Local file | Default or purpose |
| --- | --- | --- |
| `VITE_API_URL` | `frontend/.env` | `http://localhost:3000`. Use the API base URL, without `/submit`. |
| `FRONTEND_URL` | `Backend/.env` | `http://localhost:5173`. Use the exact origin shown in the browser, including its scheme and port. |
| `PORT` | `Backend/.env` | `3000`. The port Express listens on. |
| `EMAIL_USER` | `Backend/.env` | Gmail inbox used to send and receive contact messages. |
| `EMAIL_PASS` | `Backend/.env` | Gmail app password. Store it in the backend environment or the hosting service’s secret settings. |

The contact page sends a JSON request to `POST /submit`. It requires a name and message. An email address is optional and lets the team reply directly. If you can load `/health` but can’t submit the form, check the browser’s network response and the backend terminal. An origin error usually means `FRONTEND_URL` differs from the site URL. A `500` response from `/submit` indicates that email delivery failed.

## Where to make changes

The [frontend](frontend/) uses React 19, Vite, React Router, and CSS. The homepage uses original linework and a short CSS animation. The [Express server](Backend/server.js) handles health checks and sends contact emails through Nodemailer.

Each route has its own folder under `frontend/src/pages/`. Shared components are grouped under `frontend/src/components/`. Images and icons are grouped by purpose in [frontend/src/assets](frontend/src/assets/).

| To update | Start here |
| --- | --- |
| Home page copy and sections | [Home.jsx](frontend/src/pages/home/Home.jsx) |
| Programme listings and scheduled editions | [events.js](frontend/src/data/events.js) |
| Past event recaps, lecture details, and gallery photos | [eventArchive.js](frontend/src/data/eventArchive.js) and [event images](frontend/src/assets/events/) |
| Events list and detail layout | [Events pages](frontend/src/pages/events/) |
| Palette, typography, and hero motion | [index.css](frontend/src/index.css) and [hero components](frontend/src/components/hero/) |
| Team names, roles, contacts, and photos | [teamData26.js](frontend/src/data/teamData26.js) and [team photos](frontend/src/assets/team/2026/). Match the image filename exactly, including case. |
| Navigation, routes, and footer links | [Navbar.jsx](frontend/src/components/layout/Navbar.jsx), [App.jsx](frontend/src/App.jsx), and [Footer.jsx](frontend/src/components/layout/Footer.jsx) |
| Contact form or email delivery | [Contacts.jsx](frontend/src/pages/contact/Contacts.jsx) and [server.js](Backend/server.js) |

### Publish an event edition

In `events.js`, add an `editions` entry to the relevant programme once the details are confirmed. Give it a unique `slug` within that programme and set `startsAt` to a full date and time with an explicit offset such as `+05:30` for IST. Use `endsAt` for a multi-hour or multi-day event. A confirmed `registrationUrl` can be paired with a `registrationDeadline`. The site lists future and current editions under Upcoming and moves finished editions to Past. Add a `recap` to show an outcome on the detail page.

### Publish a past event recap

Add an entry to `eventArchive.js` with a unique `slug`, a title, and a short description of what happened. Include dates and venue when confirmed. Store photos in `frontend/src/assets/events/<event-slug>/` and import them into the entry’s `gallery`, with descriptive `alt` text and a caption for each. The first photo is the card cover. For a lecture recap, use the existing `lecture` entry as a guide for the speaker profile, poster and session topics.

## Common commands

Run these from the repository root.

| Command | What it does |
| --- | --- |
| `npm run install:all` | Installs dependencies for the root, frontend, and backend |
| `npm run dev` | Starts both development servers |
| `npm run dev:frontend` | Starts Vite only |
| `npm run dev:backend` | Starts Express in watch mode |
| `npm run lint` | Checks the frontend with ESLint |
| `npm run build` | Builds the production frontend into `frontend/dist/` |
| `npm run start:frontend` | Previews the built frontend locally after `npm run build` |

## Deployment

| Service | Project directory | Configuration |
| --- | --- | --- |
| Vercel | `frontend` | Set `VITE_API_URL` to the Render service URL. [The frontend Vercel config](frontend/vercel.json) serves the app for direct page links. |
| Render | `Backend` | Set `FRONTEND_URL` to the public site origin and configure the Gmail credentials. Render starts Express with `npm start`. |

After deployment, check `/health` on the Render service and submit a test message through the public contact page. Follow the [deployment guide](DEPLOYMENT.md) for the setup steps.

## License

MIT
