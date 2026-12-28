# Netto-zorg

Rekentool die per zorgverzekeraar de netto kosten voor 2027 laat zien: de jaarpremie min wat je bij je eigen gebruik terugkrijgt.

De uitkomsten zijn een indicatie en geen verzekeringsadvies. De gegevens zijn van 28 december 2026.

## Lokaal draaien

```bash
process-compose up   # of: npm start
```

Open daarna http://127.0.0.1:8000.

## Aanpassen

```bash
npm install
npm run build
```

| Bestand | Wat het doet |
|---|---|
| `src/lib/engine.js` | Premies, vergoedingen en de berekening |
| `src/App.tsx` | De interface (React met shadcn/ui) |
| `gen.mjs` | Maakt de HTML-pagina's, sitemap en robots.txt in `site/` |
| `site/` | De kant-en-klare website, klaar om te uploaden |

Pas teksten van pagina's aan in `gen.mjs`, niet in `site/`: `npm run build` overschrijft die HTML.

## GitHub Pages

1. Zet in GitHub bij Settings > Pages de bron op **GitHub Actions**.
2. Start bij Actions de workflow **Publiceer naar GitHub Pages**.

De workflow start nooit vanzelf. Let op: de gepubliceerde site is openbaar, ook als deze repo privé is.

## Voor publicatie

- Controleer de contactgegevens op de privacypagina (in `gen.mjs`).
- Vraag bij de AFM na of voor deze vergelijking een vergunning nodig is.
- Controleer het domein in `gen.mjs` (nu `https://wedodev-nl.github.io/netto-zorg`), of geef het mee als `SITE_URL`.
