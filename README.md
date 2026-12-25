# BEE AI Automation Agency Website

The website for BEE AI Automation Agency, a remote-first AI automation agency based in Nairobi, Kenya, serving businesses locally and internationally.

Live site: https://bee-ai-website.vercel.app

## Features

- Five pages: Home, Services, About, Portfolio and Contact
- Animated homepage with reduced-motion support
- Scrolling strip and detailed cards for nine automation platforms
- Portfolio of demonstration projects with challenge, solution and outcome
- AI assistant powered by Google's Gemini API
- Enquiry form and assistant enquiries delivered by email through Formspree
- SEO: page-specific metadata, canonical links, social sharing tags, structured data, sitemap and robots file
- Lazy-loaded pages for faster first load

## Tech stack

- React and Vite
- Tailwind CSS (v4)
- React Router
- Lucide React icons
- react-helmet-async for page metadata
- Vercel for hosting and serverless functions
- Google Gemini API for the assistant
- Formspree for email delivery

## Project structure

```
api/                  Serverless functions (AI assistant and enquiries)
  chat.js             Sends visitor messages to Gemini
  enquiry.js          Forwards enquiries to Formspree
public/               Static files served at the site root
  bee.svg             Favicon and logo
  logos/              Tool logos
  robots.txt
  sitemap.xml
src/
  components/         Shared components (layout, navbar, footer, assistant, etc.)
  data/               Services, portfolio and tools content
  pages/              Route pages
  App.jsx             Routes
  main.jsx            App entry point
  index.css           Tailwind theme, brand colours and animations
index.html            Default metadata and structured data
vercel.json           Routing rules for single-page app and API routes
```

## Getting started

Requirements: Node.js 20.19 or newer (22.12 or newer recommended).

```bash
git clone https://github.com/Boniface-software-dev/bee-ai-website.git
cd bee-ai-website
npm install
npm run dev
```

The site runs at `http://127.0.0.1:5173/`.

The assistant and enquiry functions under `/api` only run on Vercel, or locally with `npx vercel dev`. The plain `npm run dev` server doesn't run them.

## Environment variables

Create a `.env.local` file for local settings. Never commit this file.

```
VITE_FORM_ENDPOINT=your-formspree-url
```

Set these in the Vercel project under **Settings → Environment Variables**, for Production (and Preview if needed):

| Name | Purpose |
|------|---------|
| `VITE_FORM_ENDPOINT` | Formspree URL for the contact form |
| `GEMINI_API_KEY` | Gemini API key, used only on the server |
| `GEMINI_MODEL` | Gemini model name, such as `gemini-3.5-flash-lite` |
| `ENQUIRY_ENDPOINT` | Formspree URL for enquiries from the assistant |

`VITE_` variables are included in the built site. Keep secret keys without the `VITE_` prefix so they stay on the server.

After changing an environment variable in Vercel, redeploy with **Use existing Build Cache** turned off.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## Deployment

The site deploys to Vercel from the `main` branch of this repository. Each push to `main` triggers a new deployment.

Vercel settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Content updates

- Services and their highlights: `src/data/services.js`
- Portfolio entries: `src/data/portfolio.js`
- Tools and logos: `src/data/tools.js` and `public/logos/`
- Assistant instructions: the `SYSTEM_PROMPT` in `api/chat.js`
- Brand colours and animations: `src/index.css`

When the domain changes, update the site address in `src/components/Seo.jsx`, `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Contact

BEE AI Automation Agency
Email: beeaiautomationagency@gmail.com
Remote-first, based in Nairobi, Kenya