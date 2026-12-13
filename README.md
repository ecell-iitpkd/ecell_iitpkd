# E-Cell IIT Palakkad

The Entrepreneurship Cell website at IIT Palakkad. It hosts programme listings, event recaps, the team directory, and a contact form. The site uses React and Vite. An Express API delivers contact messages.

## Get started

Install [Git](https://git-scm.com/downloads) and [Node.js 24 LTS](https://nodejs.org/en/download), which includes npm.

To contribute, fork the [official repository](https://github.com/ecell-iitpkd/ecell_iitpkd) on GitHub. Replace `YOUR-USERNAME` with your GitHub username and run:

```bash
git clone https://github.com/YOUR-USERNAME/ecell_iitpkd.git
cd ecell_iitpkd
git remote add upstream https://github.com/ecell-iitpkd/ecell_iitpkd.git
git switch -c feature/your-change
npm run install:all
npm run dev
```

For a local copy without a fork, clone `https://github.com/ecell-iitpkd/ecell_iitpkd.git` and skip the `git remote add upstream` command.

Open the [website](http://localhost:5173) and check the [API health endpoint](http://localhost:3000/health). The pages work without email credentials. Run `npm run dev:frontend` to work on the site by itself.

## Set up the contact form

1. Copy [Backend/.env.example](Backend/.env.example) to `Backend/.env`. Keep `FRONTEND_URL=http://localhost:5173` for the default development server.
2. For Resend, set `RESEND_API_KEY` to a sending key, `CONTACT_FROM` to an address on your verified sending domain, and `CONTACT_TO` to the inbox that should receive form messages. See [Resend’s sending guide](https://resend.com/docs/send-with-nodejs).
3. For Gmail SMTP, leave the Resend values blank and set `EMAIL_USER` and `EMAIL_PASS` to the Gmail inbox and its [app password](https://support.google.com/accounts/answer/185833).
4. Restart the API after changing `Backend/.env`. If the API uses a different port, copy [frontend/.env.example](frontend/.env.example) to `frontend/.env`, update `VITE_API_URL`, and restart Vite.

Keep mail credentials in `Backend/.env` locally and in the backend host’s environment in production. Vite includes `VITE_*` values in the browser bundle, so use that prefix only for public settings.

## Make a change

| What to edit | Location |
| --- | --- |
| Page layout and copy | [frontend/src/pages](frontend/src/pages/) |
| Programme listings and scheduled editions | [events.js](frontend/src/data/events.js) |
| Past event recaps and galleries | [eventArchive.js](frontend/src/data/eventArchive.js) and [event images](frontend/src/assets/events/) |
| Team roster | [teamData26.js](frontend/src/data/teamData26.js) |
| Contact API and email delivery | [Backend](Backend/) |

Before opening a pull request, run `npm run lint` and `npm run build`, then review `git status` and `git diff`. Stage the files for your change and commit them. Push your branch with `git push -u origin feature/your-change` and open a pull request against the official repository’s `main` branch. To update your local `main` from upstream, run `git switch main`, `git fetch upstream`, then `git merge --ff-only upstream/main`. [GitHub’s guide to pull requests from forks](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork)

## Deploy

### API on Render

Create a **Blueprint** from the GitHub repository to use [render.yaml](render.yaml). For manual setup, create a Node web service with the settings below.

| Setting | Value |
| --- | --- |
| Root directory | `Backend` |
| Build command | `npm ci` |
| Start command | `npm start` |
| Health check path | `/health` |
| Environment | `NODE_ENV=production`, `NODE_VERSION=24.x`, `TRUST_PROXY_HOPS=1` |

Add `RESEND_API_KEY`, `CONTACT_FROM`, and `CONTACT_TO` in Render. Set `FRONTEND_URL` to the production Vercel origin, such as `https://your-project.vercel.app`. If the domain is assigned later, update this value after the frontend deploy. The contact form accepts requests from that one origin. Render’s free web services require an HTTPS email provider such as Resend. Gmail SMTP requires a paid Render instance with outbound SMTP enabled. [Render web services](https://render.com/docs/web-services) · [Render SMTP rules](https://render.com/articles/can-i-send-email-over-smtp-from-render)

### Site on Vercel

Import the same repository. Use **frontend** as the root directory, **Vite** as the preset, Node.js **24.x**, `npm run build` as the build command, and `dist` as the output directory. Set `VITE_API_URL` to the public HTTPS URL of the Render service, with no `/submit` suffix. Redeploy the frontend after changing this value. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Vercel environment variables](https://vercel.com/docs/environment-variables)

### Verify the deployment

- Open the Render service’s `/health` endpoint and check that it returns `"status": "ok"`.
- Open and refresh a direct link such as `/events/problem-discovery-and-market-need`.
- Send one test message from the production `/contact` page and confirm it reached the configured inbox. If the browser rejects the request, check that `FRONTEND_URL` matches the public site’s scheme and hostname. If the API returns a delivery error, check the Render and mail provider logs.
