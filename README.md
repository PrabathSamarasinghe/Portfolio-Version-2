# Prabhath Samarasinghe — Portfolio

A modern, responsive personal portfolio built with React, TypeScript, Vite and Tailwind CSS.
It showcases my experience, projects, research, education and leadership, and includes a live
GitHub activity section powered by a small Express API.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide icons
- **Backend:** Node.js / Express (GitHub GraphQL proxy)
- **Testing:** Jest + React Testing Library
- **CI/CD:** GitHub Actions, Docker, Terraform, Cloudflare Pages, Render

## Project Structure

```
apps/
  web/   # React + Vite frontend (portfolio UI, CV page in public/)
  api/   # Express API that fetches GitHub stats via GraphQL
terraform/ # Cloudflare Pages infrastructure
```

## Development

### Frontend

```bash
cd apps/web
npm install
npm run dev        # http://localhost:5173
```

Optional environment variable:

```bash
VITE_API_URL=http://localhost:5000
```

### Backend

```bash
cd apps/api
npm install
# create apps/api/.env with:
# PORT=5000
# GITHUB_TOKEN=your_github_token
# GITHUB_USERNAME=PrabathSamarasinghe
npm run dev
```

If the API is not configured or unavailable, the portfolio gracefully falls back to a
"View GitHub Profile" call-to-action.

## Scripts

| Location | Command | Description |
| --- | --- | --- |
| `apps/web` | `npm run build` | Production build |
| `apps/web` | `npm run typecheck` | TypeScript check |
| `apps/web` | `npm run lint` | ESLint |
| `apps/web` | `npm run test` | All frontend tests |
| `apps/api` | `npm test` | All backend tests |

## CV

The "View CV" button links to a print-ready CV at `/cv.html`, which can be printed or saved as a PDF
from the browser. Replace `apps/web/public/cv.html` with your generated PDF if you prefer.

## Deployment

Pushes to `development` deploy the frontend to Cloudflare Pages. Pushing a `v*` tag runs tests,
builds the Docker image, provisions infrastructure with Terraform and deploys both the frontend and
the backend.

## Contact

- Email: prabhaths2001@gmail.com
- GitHub: [PrabathSamarasinghe](https://github.com/PrabathSamarasinghe)
- LinkedIn: [prabathsamarasinghe](https://www.linkedin.com/in/prabathsamarasinghe/)
