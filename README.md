# Hald Ege Gadeløb

Officiel webside for **Hald Ege Gadeløb** — tirsdag den 1. september 2026.

- 🏃 Børneløb kl. 18.00 (2 omgange · 50 kr.)
- 🏃 Voksenløb kl. 19.00 (4 omgange · 75 kr.)
- 📋 Tilmelding på pladsen fra kl. 17.00
- 🎟️ Præmielodtrækning blandt alle deltagere efter løbet

## Om siden

Det er en enkelt statisk HTML-side uden byggetrin. Alt hentes direkte i browseren:

- [Tailwind CSS v4](https://tailwindcss.com/) (via CDN)
- [Leaflet](https://leafletjs.com/) + [OpenStreetMap](https://www.openstreetmap.org/) til rutekortet
- Google Fonts: Baloo 2, Nunito Sans, Spline Sans Mono

## Se siden lokalt

Åbn blot `index.html` i en browser — dobbeltklik på filen, eller start en lille lokal server:

```bash
# Python 3
python -m http.server 8000
# → åbn http://localhost:8000
```

## Udgiv med GitHub Pages

1. Læg projektet op i et GitHub-repository.
2. Gå til **Settings → Pages**.
3. Under **Build and deployment** vælg **Deploy from a branch**.
4. Vælg branch `main` og mappe `/ (root)`, og tryk **Save**.
5. Efter et par minutter er siden live på `https://<brugernavn>.github.io/<repo-navn>/`.

## Mappestruktur

```
.
├── index.html      # forsiden
├── resultater.html # tider & resultater (udfyldes efter løbet)
├── 404.html        # fejlside (GitHub Pages viser den automatisk)
├── Image/          # sponsorlogoer m.m. (tilføj billeder her)
├── README.md
└── .gitignore
```

## Sponsorlogoer

I `index.html` (sektionen `#sponsorer`) er der tre pladsholdere. Læg logoet i
`Image/` og erstat en pladsholder med f.eks.:

```html
<img src="Image/sponsor1.png" alt="Firmanavn" class="max-h-16 mx-auto">
```
