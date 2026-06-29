# Deploying Lumen to Vercel (step-by-step)

## 1. Kaun si files GitHub par upload karni hain?

**Sab files upload karo SIVAY in folders ke** (jo `.gitignore` automatically chhod dega):

- ❌ `node_modules/` — NA karo (bahut bhaari; Vercel khud `npm install` chala lega)
- ❌ `.next/` — NA karo (build output; Vercel khud banayega)
- ❌ `.env*` / `.vercel/` — NA karo (secrets/local)

✅ **Yeh sab upload hone chahiye** (poora `site/` folder ka content):

```
site/
├── public/              ← saari images (work-1..4.jpg, og.svg, favicon.svg)
├── src/                 ← saara code (app/, components/, lib/)
├── .gitignore           ← (zaroori — yeh node_modules etc. ko ignore karta hai)
├── .nvmrc               ← Node version (20)
├── next.config.ts
├── package.json         ← (zaroori — dependencies ki list)
├── package-lock.json    ← (zaroori — exact versions, reliable build)
├── postcss.config.mjs
├── tsconfig.json
├── vercel.json          ← (optional, par caching ke liye accha)
└── README.md / DEPLOY.md
```

> Short version: **poora `site/` folder push karo**. `.gitignore` pehle se theek hai, woh khud hi `node_modules` aur `.next` ko skip kar dega. Manually kuch delete karne ki zaroorat nahi.

---

## 2. GitHub par push karna

Terminal mein `site/` folder ke andar:

```bash
cd site
git init
git add .
git commit -m "Lumen studio site"
git branch -M main
# GitHub par ek naya empty repo banao (README/gitignore add NA karo wahan),
# phir uska URL yahan lagao:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Tip: pehle `git status` chala kar dekh lo ke `node_modules/` list mein NA ho (agar `.gitignore` sahi jagah hai to nahi hoga).

---

## 3. Vercel par deploy karna (2 tareeke)

### Tareeka A — Dashboard se (sabse aasaan, recommended)

1. https://vercel.com par jao, GitHub se sign in karo.
2. **"Add New…" → "Project"** click karo.
3. Apna repo import karo.
4. Vercel khud **Next.js** detect kar lega. Settings default chhod do:
   - Framework Preset: **Next.js**
   - Build Command: `next build` (auto)
   - Output: auto
   - Install Command: `npm install` (auto)
5. **"Deploy"** dabao. ~1–2 min mein live URL mil jayega (jaise `your-project.vercel.app`).

> Koi environment variable iss site mein zaroori nahi (sab static/placeholder hai), to woh step skip kar sakte ho.

### Tareeka B — Vercel CLI se

```bash
npm i -g vercel
cd site
vercel            # pehli baar: questions ke jawab do (scope, project name)
vercel --prod     # production deploy
```

---

## 4. Baad mein updates

GitHub ke `main` branch par jab bhi `git push` karoge, Vercel **automatically** naya deploy kar dega. Pull requests par preview URLs bhi bante hain.

---

## 5. Local par test karna (deploy se pehle)

```bash
cd site
npm install
npm run dev        # http://localhost:3000
# ya production jaisa:
npm run build && npm run start
```

Mobile par test: phone ko same Wi-Fi par rakho, `npm run dev` ke "Network" URL ko phone browser mein kholo — touch color-flow aur cursor effects wahan dikhenge.
