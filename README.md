# Pagani Zonda - Luxury Car Showcase

A stunning 3D car showcase website built with Next.js, featuring GSAP animations, Three.js 3D rendering, and immersive scroll experiences.

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# The static site will be in the `out/` folder
```

## 🌐 Deploy to GitHub Pages

### Automatic Deployment (Recommended)

This project includes a GitHub Actions workflow that automatically deploys to GitHub Pages on every push.

**Setup Steps:**

1. Push this repository to GitHub
2. Go to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The site will automatically deploy on every push to `master` or `main`

**Your site URL:** `https://<your-username>.github.io/<repo-name>/`

### Manual Deployment

If you prefer manual deployment:

```bash
# Build the project
npm run build

# The static files will be in the `out/` folder
# Upload the contents of `out/` to your hosting provider
```

## 📁 Project Structure

```
pagani-zonda/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── public/                     # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles & Tailwind config
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Main page
│   ├── components/
│   │   ├── CarViewer.tsx       # 3D car model viewer
│   │   ├── CustomCursor.tsx    # Custom cursor effect
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Gallery.tsx         # Image gallery
│   │   ├── GSAPScroller.tsx    # Scroll animations
│   │   ├── Heritage.tsx        # Heritage section
│   │   ├── Hero.tsx            # Hero section
│   │   ├── MagneticButton.tsx  # Magnetic button effect
│   │   ├── Models.tsx          # Car models section
│   │   ├── ReadingProgress.tsx # Reading progress bar
│   │   ├── SoundExperience.tsx # Sound effects
│   │   ├── Specs.tsx           # Specifications section
│   │   └── TiltCard.tsx        # Tilt card effect
│   └── hooks/
│       └── useMousePosition.ts # Mouse position hook
├── .gitignore
├── next.config.ts              # Next.js config (static export)
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## 🛠 Tech Stack

- **Framework:** Next.js 16
- **Styling:** Tailwind CSS 4
- **Animations:** GSAP + Framer Motion
- **3D Rendering:** Three.js + React Three Fiber
- **3D Models:** Spline

## 📝 License

This project is for demonstration purposes.
