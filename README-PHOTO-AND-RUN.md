# Tanushree Shirke — Portfolio

## Add your portrait
1. Choose a clear, well-lit portrait photo of yourself.
2. Rename the image exactly to `tanushree.jpg`.
3. Copy it into `public/images/` (the final path must be `public/images/tanushree.jpg`).
4. Refresh the site. The portrait appears in the hero section.

The current portfolio already includes `public/images/tanushree.jpg`. Replace that file to use a different portrait. If you use another format, update the image path in `src/components/HeroSection.tsx`.

## Run locally
Open this folder in VS Code, open Terminal, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To check production build:

```bash
npm run build
```

## Animation notes
Framer Motion is used for the hero entrance, section reveals and navigation progress indicator. Reduced-motion preferences are respected.
