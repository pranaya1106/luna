# Pranaya Sri - Portfolio

A cinematic, premium portfolio experience built with Next.js, React, Tailwind CSS, and Framer Motion.

## Features

- **Cinematic Loading Sequence**: Elegant fullscreen loader with staggered letter animations
- **Premium Hero Section**: Minimal, high-end design with smooth reveal animations
- **Performance Optimized**: 60 FPS animations, font preloading, zero layout shifts
- **Accessible**: Full support for `prefers-reduced-motion`
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Design Philosophy

This portfolio embodies:
- **Luxury**: Every pixel carefully crafted
- **Minimalism**: Generous whitespace and restraint
- **Cinematic**: Slow, confident animations inspired by award-winning sites
- **Premium**: Apple-level polish and attention to detail

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Playfair Display (serif) & Inter (sans-serif)

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with font configuration
│   ├── page.tsx         # Main page with loading orchestration
│   └── globals.css      # Global styles and reset
├── components/
│   ├── Loader.tsx       # Cinematic loading animation
│   └── Hero.tsx         # Premium hero section
└── ...config files
```

## Customization

- **Colors**: Edit the color values in components
- **Typography**: Modify font imports in `app/layout.tsx`
- **Animation Timing**: Adjust durations in component animation variants
- **Content**: Update text in components to match your personal brand

## Performance

- Fonts are preloaded before animations start
- Animations respect `prefers-reduced-motion`
- Optimized for 60 FPS with GPU-accelerated transforms
- No unnecessary re-renders

## License

Personal portfolio project.
