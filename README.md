# SIAHJO Nigeria Limited: website redesign

React + Vite + Tailwind CSS + React Router + Framer Motion + Lucide React.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist
npm run preview  # preview the build
```

`public/_redirects` (Netlify) and `vercel.json` (Vercel) provide the SPA fallback for client-side routes.

## Where to edit

- `src/data/site.js`: contact details, services, projects, testimonials, FAQs, social links.
- Photos: put files in `public/images/` and set the `image` field on a service or project in `site.js`
  (e.g. `image: '/images/projects/ige.jpg'`). Until then, labelled photo slots are shown.
  The hero and About/Intro slots are set in `src/pages/Home.jsx` and `src/pages/About.jsx` via `<ImageSlot src="..." />`.
- Testimonials are labelled samples. Replace them with verified client feedback and remove the notice in `Home.jsx`.
- Social links: add to `SITE.socials` and they appear in the footer.

## Contact form

The site has no backend. On submit, the form validates, then opens the visitor's email app with the enquiry
pre-filled to the company email, and offers the same message via WhatsApp. To receive submissions directly,
point `onSubmit` in `src/components/ContactForm.jsx` at a form service (Formspree, Web3Forms, etc.) or an API.
