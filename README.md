# ML Arc Agency Portfolio

ML Arc is an elite, high-performance web engineering and machine learning growth agency portfolio. The application presents an immersive, custom scrollytelling interface tailored for modern developers, prospective clients, and search engines. It utilizes a sophisticated corporate Dark Steel Blue brand identity, minimal aesthetics, and rich micro-interactions to demonstrate technical prowess.

## Key Features

* **3D Flippable Service Showcases**: Hardware-accelerated cards with distinct front-face visual previews and back-face detailed terms, feature checklists, and pricing matrices.
* **GSAP Scrollytelling Canvas**: Interactive particle and vector line simulation running on an HTML5 canvas backdrop with scroll-bound physics and interactive mouse attraction fields.
* **Brutalist Video Showcase Gallery**: Responsive, horizontally inertia-scrolled product recordings that seamlessly demonstrate past engineering work.
* **High-Conversion Lead Capture Form**: Multi-step interactive contact portal featuring fully animated input transitions, client-side validation, and instant programmatic feedback.
* **Comprehensive SEO and GEO Layout**: Synthesized schema structures utilizing semantic JSON-LD structures to maximize ranking capability in generative search engines (GEO) like Perplexity, Gemini, and OpenAI Search.
* **Global Aesthetic Continuity**: An enterprise-grade design theme centered around Dark Steel Blue (#28384A) with smooth transitions, custom focus outlines, and high contrast typography.

## Tech Stack

* **Core Framework**: Next.js 14.2.35 (App Router architecture)
* **Runtime & Library**: React 18 with TypeScript 5
* **Styling**: Tailwind CSS 3.4.1 and PostCSS 8
* **Animations**: GSAP 3.15.0 with `@gsap/react` and Framer Motion 12.38.0
* **Typography & Icons**: Lucide React 1.16.0
* **Components**: React Fast Marquee 1.6.5

## Prerequisites

Ensure you have the following installed on your local machine:
* Node.js 18.17.0 or higher
* npm (v9 or higher), yarn, or pnpm
* A modern browser with support for hardware-accelerated 3D CSS transforms

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository
```bash
git clone https://github.com/Sani-varda/portfolio.git
cd portfolio
```

### 2. Install Dependencies
Install all required Node.js modules:
```bash
npm install
```

### 3. Configure the Environment
Ensure your configurations are set correctly. Copy the example file if available:
```bash
cp .env.example .env
```
*(Currently, the application runs fully static with form submissions integrating directly via local client mail handles).*

### 4. Start the Development Server
Execute the development command:
```bash
npm run dev
```
Open your browser and navigate to http://localhost:3000/ to view the live interface.

### 5. Validate the Build
To compile the production-ready optimized bundle, run:
```bash
npm run build
```
To serve the built assets locally, execute:
```bash
npm run start
```

## Directory Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Global HTML layout and metadata wrappers
│   │   ├── page.tsx           # Entry page mounting core sections
│   │   └── globals.css        # Core design tokens and custom animations
│   ├── components/
│   │   ├── ui/                # Base design primitives
│   │   ├── AboutUs.tsx        # High-impact agency copy and metrics
│   │   ├── FAQ.tsx            # Frequently Asked Questions accordion block
│   │   ├── FeaturedMarquee.tsx# High-performance react-fast-marquee banner
│   │   ├── Footer.tsx         # Premium dark blue foot navigation and inline socials
│   │   ├── JsonLd.tsx         # Structured JSON-LD SEO schema integration
│   │   ├── LeadForm.tsx       # Intelligent multistep conversion form
│   │   ├── Navbar.tsx         # Minimal scroll-aware header bar
│   │   ├── ScrollyCanvas.tsx  # Dynamic GSAP scroll and cursor particle canvas
│   │   ├── Services.tsx       # 3D Flippable card grid system
│   │   └── WhyUs.tsx          # Key selling propositions and core benefits
│   └── lib/                   # Utility helpers and layout merging tools
├── public/                    # Static image and video assets
├── tailwind.config.ts         # Custom Steel Blue palette configurations
└── package.json               # Package configurations and commands
```

## Core Animation & Interaction Architecture

### 3D Matrix Flipping
The service cards use absolute 3D position matrices where the active card face matches standard document interaction flows:
* Front and Back faces use explicit CSS `backface-visibility: hidden` declarations.
* Webkit engines are forced into hardware-acceleration using `-webkit-transform-style: preserve-3d`.
* Stacking depths dynamically transition between `z-20` (active) and `z-10` (inactive) on flip toggles to resolve mouse pointer intercept failures.

### Interactive Particle Canvas
The `ScrollyCanvas.tsx` component mounts a canvas viewport rendering thousands of vector objects:
* Core mechanics are driven by frame loops tracking page scroll ticks using GSAP `ScrollTrigger` bindings.
* Local mouse movements dynamically attract particles, creating an organic physical reaction.

## Available Scripts

The following npm commands are defined inside the configuration:

| Command | Action |
|---|---|
| `npm run dev` | Spins up the local development hot-reload server at port 3000 |
| `npm run build` | Builds an optimized production distribution inside the .next directory |
| `npm run start` | Boots the compiled production server locally |
| `npm run lint` | Runs ESLint and performs type validation checking across TSX files |

## Deployment

The application is fully optimized for single-command deployments to Vercel or other cloud container providers.

### Deploying to Vercel
1. Install the Vercel CLI or link your repository directly to Vercel.
2. Ensure your build configuration is set to:
   * **Build Command**: `npm run build`
   * **Output Directory**: `.next`
   * **Install Command**: `npm install`
3. Hit deploy. The App Router routes will be statically generated and optimized.

## Troubleshooting

### 3D Flip Card click conflicts
* **Issue**: Flipping the card is successful, but clicking the "Go Back" button doesn't trigger, or clicking anywhere instantly flips it back.
* **Resolution**: Ensure your browser supports 3D transforms. The codebase solves this by actively changing the `z-index` stack hierarchy and using `e.stopPropagation()` on the button click handlers.

### Canvas Performance Issues
* **Issue**: CPU usage rises when scrolling quickly through the page.
* **Resolution**: The particle count has been balanced for optimal framerates. Make sure hardware acceleration is enabled in your browser settings.
