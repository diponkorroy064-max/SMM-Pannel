# SSM Panel Landing Page

A modern, high-performance landing page section built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**. It features interactive UI elements, smooth scroll animations, a dynamic numerical counter, and a custom central orbit animation with continuous clockwise rotating indicators.

## 🔗 Live Demo

**Live Site**: https://ssm-pannel.vercel.app

## Features

-   Responsive design for desktop, laptop, tablet, and mobile
-   Next.js App Router
-   React JSX (no TypeScript)
-   Tailwind CSS v4
-   Reusable shared `Button` component
-   Separate `Navbar`, `Hero`, and `Advantages` components
-   Responsive mobile navigation
-   Hover states and subtle micro-interactions
-   Next.js `Image` component for optimized images
-   Figma-ready asset structure

## Tech Stack

-   **Next.js:** 16.3.4
-   **React:** 19.2.8
-   **Tailwind CSS:** 4
-   **@tailwindcss/postcss:** 4
-   **ESLint:** 9

## Project Structure

``` text
ssm-pannel/
├── app/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   └── Advantages.jsx
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── public/
│   └── images/
│       ├── hero.png
│       ├── facebook.png
│       ├── instagram.png
│       ├── linkedin.png
│       ├── spotify.png
│       ├── telegram.png
│       ├── tiktok.png
│       └── advantages/
│           ├── password.png
│           ├── real-users.png
│           ├── growth.png
│           └── trophy.png
├── postcss.config.mjs
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

-   Node.js 18.18 or later
-   npm

Check your versions:

``` bash
node -v
npm -v
```

### Installation

Clone the repository:

``` bash
git clone https://github.com/diponkorroy064-max/SMM-Pannel
```

Enter the project:

``` bash
cd ssm-pannel
```

Install dependencies:

``` bash
npm install
```

### Run the Development Server

``` bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

### Development

``` bash
npm run dev
```

Starts the Next.js development server.

### Production Build

``` bash
npm run build
```

Creates an optimized production build.

### Production Server

``` bash
npm start
```

Runs the production build.

### Lint

``` bash
npm run lint
```

## Tailwind CSS

This project uses **Tailwind CSS v4**.

Tailwind is imported in `app/globals.css`:

``` css
@import "tailwindcss";
```

PostCSS is configured in `postcss.config.mjs`:

``` js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

Component styling is written directly in JSX using Tailwind utility
classes. No component-specific CSS files are required.

## Components

### Button.jsx

Reusable button component with `primary` and `secondary` variants.

``` jsx
<Button variant="primary">
  Create an Account
</Button>

<Button variant="secondary">
  View Services
</Button>
```

It can also render links:

``` jsx
<Button href="#signup" variant="primary">
  Sign Up
</Button>
```

### Navbar.jsx

Contains the logo, desktop navigation, authentication buttons, and
responsive mobile navigation.

### Hero.jsx

Contains the main hero section:

-   Rating
-   Main heading
-   Description
-   CTA buttons
-   Hero artwork
-   Social media icons

### Advantages.jsx

Contains the advantages section:

-   Section label
-   Heading and supporting text
-   Four reusable advantage cards
-   Decorative background shapes
-   Responsive card grid

## Assets

Place static assets inside:

``` text
public/images/
```

For example:

``` text
public/images/hero.png
```

Use them in Next.js with:

``` jsx
<Image
  src="/images/hero.png"
  alt="SMM Panel"
  width={530}
  height={430}
/>
```

For a pixel-accurate Figma recreation, use the assets exported directly
from the Figma design.

## Responsive Design

The layout adapts across screen sizes.

### Desktop

-   Two-column hero
-   Desktop navigation
-   Two-column advantages grid

### Tablet

-   Responsive typography and spacing
-   Adaptive hero layout
-   Collapsing navigation when necessary

### Mobile

-   Mobile navigation menu
-   Single-column hero
-   Stacked CTA buttons
-   Single-column advantages cards
-   Scaled artwork and typography

Responsive behavior is implemented primarily with Tailwind responsive
utilities.

## Design Approach

``` text
Figma layout
    ↓
Tailwind utility classes

Figma assets
    ↓
/public/images

Repeated UI
    ↓
Reusable React components

Interactions
    ↓
React + Tailwind transitions

Responsive behavior
    ↓
Tailwind responsive utilities
```

The goal is to keep the implementation clean, reusable, and as close as
possible to the supplied Figma design.

## Production Build

Before deployment:

``` bash
npm run lint
npm run build
```

If both commands complete successfully, the project is ready for
deployment.

## Deployment

The project can be deployed to:

-   Vercel
-   Netlify
-   Other Node.js-compatible hosting platforms

For Vercel, connect the GitHub repository to your Vercel account. Vercel
should automatically detect the Next.js project.

## Environment Variables

The current landing page does not require environment variables.

If backend APIs or other services are added later, create:

``` text
.env.local
```

Keep secrets out of GitHub and never commit `.env.local`.

## Git Workflow

``` bash
git add .
git commit -m "Build landing page components"
git push origin main
```

## Future Improvements

-   Add the complete services section
-   Add pricing/service cards
-   Add testimonials
-   Add FAQ section
-   Add footer
-   Connect authentication
-   Connect SMM panel APIs
-   Add dashboard functionality
-   Improve SEO metadata
-   Add Open Graph/social preview images
-   Add analytics

## 👤 Author

| | Details |
| :--- | :--- |
| **Name** | Diponkor Roy |
| **Role** | 💻 Full-Stack Web Developer |
| **GitHub** | 🐙 [https://github.com/diponkorroy064-max](https://github.com/diponkorroy064-max) |
| **LinkedIn** | 💼 [Diponkor Roy](https://www.linkedin.com/in/diponkorroy21010504) |

## License

This project is intended for the associated project/task and can be
adapted as needed.
