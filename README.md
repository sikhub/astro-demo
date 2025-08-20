# Astro Demo

Minimalni **Astro** projekt z layoutom, React komponento, MDX blog zapisom in GitHub Pages deployem.

## Hitri začetek
```bash
npm i
npm run dev
```
Odpri: http://localhost:4321

Za produkcijo:
```bash
npm run build
npm run preview
```
Izhod je v **dist/**.

## Deploy na GitHub
```bash
git init
git add -A
git commit -m "Init Astro demo"
git branch -M main
git remote add origin https://github.com/<tvoj-username>/astro-demo.git
git push -u origin main
```

**GitHub Pages**: v Settings → Pages → Source: GitHub Actions.
