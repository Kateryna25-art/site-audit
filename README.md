# Site Audit

A web app that checks any website with Google PageSpeed Insights and shows the results in a clear, simple format.

**Live demo:** https://site-audit-tawny.vercel.app

## Features

- Performance, SEO and Accessibility scores
- Real issues from the Lighthouse report, marked as critical or warning
- Quick checks: HTTPS, mobile-friendly viewport, page title
- Check history saved in localStorage, with delete and clear options
- URL validation, loading state and error messages from the API

## Tech stack

- React (useState, useEffect, props, components)
- Vite
- Google PageSpeed Insights API
- Deployed on Vercel

## Run locally

1. Clone the repository and install dependencies:

```

npm install
```

2. Create a `.env.local` file in the project root:

```

VITE_PAGESPEED_KEY=your_api_key
```

3. Start the dev server:

```

npm run dev
```