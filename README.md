# The Katara Press
Use Node 22.12+ or Node 24. Extract the zip, open the folder containing package.json in VS Code and run in PowerShell

    npm.cmd ci
    npm.cmd run dev

Open the local URL printed by Vite. Save edits for live reload. Run npm.cmd run build for a type-checked production build, then npm.cmd run preview to test dist.

## Personalise
- src/content.ts holds the four sample concepts, services and GitHub URL. Keep the four entries in pairs for the featured slider.
- src/main.tsx holds the page, intro copy, menus and project reader. Replace concept labels when adding real projects.
- public/art0.webp through art5.webp contain generated illustrations. art2 and art3 contain Arun’s illustrated portrait and panoramic eye detail.
- Set VITE_CONTACT_EMAIL in a local .env file to a public email address and restart Vite or rebuild to switch the ticker from GitHub to email. This value is public.
- src/style.css controls colours and responsive layout. src/motion.ts controls opening spin, Lenis and ScrollTrigger. Motion defaults to On. The header switch saves the choice in local storage for this site. The opening spin plays on every load while enabled. Switching motion back on keeps the current reading position.
- Vite uses relative asset URLs. Serve dist via an HTTP server, including on a GitHub Pages project path.
