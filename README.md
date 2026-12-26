# Srikanth's 21st birthday 🩷🩵

Reveal: 27 December 2026, 12:30 AM IST.

## Run locally (Node 18+)
    npm install
    npm run dev                      # http://localhost:5173
    npm run dev -- --host            # open the "Network" URL on your phone
Test the reveal: http://localhost:5173/?test=10 (works only in dev; the real target never changes).

    npm run build && npm run preview

## Your own music
Put `night.mp3`, `celebrate.mp3`, `letter.mp3`, `finale.mp3` in `public/audio/`.

## GitHub
Create an empty repository on github.com (Private is fine), then in this folder:

    git init
    git add .
    git commit -m "Birthday website"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/srikanth-birthday-website.git
    git push -u origin main

## Vercel
1. Sign in at vercel.com with GitHub.
2. Add New > Project, then Import the repository.
3. Framework: Vite. Build: `npm run build`. Output: `dist`. No environment variables.
4. Press Deploy.
5. Open the project dashboard and copy the address under **Domains** (like `https://your-project.vercel.app`). Share that one, not a per-deployment preview link.
6. Open it in a private window to check that it loads without a login.
