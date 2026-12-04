# Tech Stack Tools

A minimal, curated collection of tools for design engineers, developers, and creators.
Built as a clone of the original [designengineer.tools](https://designengineer.tools), with
a Writer section featuring [Calmly Writer](https://www.calmlywriter.com/online/),
[ZenPen](https://zenpen.io/), and [JustWrite](https://www.justwrite.page/).

## Run locally

```bash
npm run dev
```

Open <http://localhost:4173>, or the port configured in `.env`.

To use another port, copy `.env.example` to `.env` and change `PORT`:

```bash
PORT=4321
```

The server loads this file at startup. An existing `PORT` environment variable
takes precedence. No build step or dependencies are required. The site is plain
HTML and CSS plus a small site script. You can also serve the folder with any
static file server.

## Details

- 168 tools across 25 categories
- Dark, Light, and System themes; the choice persists between visits
- Theme-aware favicons and logos, with local image assets
- Several rotating messages in the tab title when the tab is hidden
- Favicon fallback to a letter mark when an icon cannot load
- Minimal custom scrollbar that follows the active theme
- Responsive single-column layout on small screens
- External tool links open in a new tab with accessible labels
- Save shortcuts are blocked, and local file copies redirect to the live site
- 1200 by 630 social preview card with Open Graph and Twitter metadata

## Deploy on Dokploy

The repository includes a production `Dockerfile`, a `compose.yaml`, and a
GitHub Actions workflow for continuous integration.

1. Publish this folder to a GitHub repository.

   ```bash
   git remote add origin https://github.com/<your-username>/tech-stack-tools.git
   git push -u origin main
   ```

2. In Dokploy, create an Application and connect that repository.
3. Set the build type to **Dockerfile**, the Dockerfile path to `Dockerfile`,
   and the container port to `3000`.
4. Add your domain in Dokploy and deploy. The canonical, Open Graph, and
   Twitter metadata currently use `https://stack.rahulxdevv.com`. Update those
   URLs if you use a different domain.

Dokploy's GitHub integration can deploy automatically after each push. If you
prefer to trigger deployments from GitHub Actions, add the Dokploy webhook URL
as the repository secret `DOKPLOY_WEBHOOK_URL`. The workflow skips the deploy
step when the secret is not set.

The container reads `PORT` and defaults to `3000` in production. Health checks
are available at `/healthz`.

## Files

- `index.html`: page content and tool directory
- `styles.css`: the complete visual system, including dark mode
- `site.js`: theme selection, dynamic tab title, and favicon fallback
- `icons/`: local favicons and logos
- `favicon.svg`: the site icon
- `og-image.png`: 1200 by 630 social sharing preview
- `.env.example`: template for the local port setting
- `server.js`: zero-dependency static server
- `Dockerfile`, `compose.yaml`: Dokploy deployment