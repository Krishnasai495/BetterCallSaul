# BetterCallSaul.com — Fan Biography Site

> *"In legal trouble? Better Call Saul!"*

A multipage fan biography website chronicling the complete journey of **James Morgan "Jimmy" McGill** — from Slippin' Jimmy on the streets of Cicero to the fall of Saul Goodman and the quiet penance of Gene Takavic.

---

## 📁 Repository Structure

```
bettercallsaul/
├── index.html              ← Home page
├── pages/
│   ├── biography.html      ← Full biography (Early Life → Gene)
│   ├── timeline.html       ← Chronological timeline
│   ├── characters.html     ← Key characters
│   ├── gallery.html        ← Photo gallery
│   └── legacy.html         ← Cultural legacy & critical reception
├── css/
│   └── style.css           ← All styles (dark, cinematic theme)
├── js/
│   └── main.js             ← Scroll reveal, nav, lightbox
├── images/                 ← ← ← ADD YOUR IMAGES HERE
│   ├── BCS.jpg             ← Saul Goodman billboard advertisement
│   ├── BCS1.jpg            ← Dark illustrated fan poster
│   ├── BCS2.jpg            ← Jimmy double finger-guns (office hallway)
│   ├── BCS3.jpg            ← Police lineup / mugshot composite
│   ├── BCS4.jpg            ← Fan collage / vintage tee graphic
│   ├── BCS5.jpg            ← Albuquerque Times newspaper mock-up
│   └── BCS6.jpg            ← Official season poster (red suit)
└── README.md
```

---

## 🖼️ Adding Your Images

All 7 images are already wired into the HTML — they just need to be **uncommented** once you add the files:

1. **Copy** all 7 `BCS*.jpg` files into the `/images/` folder.
2. Open each HTML file and **find the commented `<img>` tags** (search for `UNCOMMENT BELOW`).
3. **Remove the comment markers** (`<!--` and `-->`) around each `<img>` tag.
4. **Delete** the corresponding `.gallery-placeholder` `<div>` above each img.
5. Commit and push.

### Where each image appears:

| File | Page(s) | Purpose |
|------|---------|---------|
| `BCS.jpg` | `index.html`, `biography.html` | Hero/feature image, billboard ad |
| `BCS1.jpg` | `biography.html` (Origins), `gallery.html` | Illustrated fan poster |
| `BCS2.jpg` | `gallery.html`, `characters.html` | Jimmy's charisma / office scene |
| `BCS3.jpg` | `gallery.html`, `timeline.html` | Arrest/lineup, trial section |
| `BCS4.jpg` | `gallery.html`, `legacy.html` | Fan collage, legacy page |
| `BCS5.jpg` | `gallery.html`, `biography.html` (Gene) | Newspaper, trial section |
| `BCS6.jpg` | `gallery.html`, `index.html` | Hero background option |

---

## 🚀 Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `bettercallsaul`)
2. Push this entire folder as the root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — BetterCallSaul.com"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/bettercallsaul.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repo
4. Under **Source**, select `main` branch, `/ (root)` folder
5. Click **Save** — your site will be live at:
   `https://YOUR_USERNAME.github.io/bettercallsaul/`

To use a custom domain (`bettercallsaul.com`):
- In Settings → Pages, add your custom domain
- At your DNS registrar, point the domain to GitHub Pages IPs:
  ```
  185.199.108.153
  185.199.109.153
  185.199.110.153
  185.199.111.153
  ```

---

## 🎨 Design

- **Palette**: Near-black background · Gold (#F5C518) · Crimson (#CC1616) · Warm cream
- **Fonts**: Special Elite (display) · Oswald (labels/nav) · Playfair Display (quotes) · Roboto Condensed (body)
- **Effects**: Grain overlay · scroll-reveal animations · parallax hero · gallery lightbox
- **Responsive**: Mobile nav hamburger · stacked timeline on small screens

---

## ⚠️ Disclaimer

This is a fan site created for educational and entertainment purposes.  
**Better Call Saul** © AMC Networks / Sony Pictures Television.  
Created by Vince Gilligan & Peter Gould.
