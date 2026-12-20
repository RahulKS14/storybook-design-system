# Design System — Storybook (Sprint 12, Track A: Frontend)

Component library built in isolation with **Storybook 11**, **Next.js 15** and **Tailwind CSS**.

## Components
| Component | Stories | Controls (Args) |
|-----------|---------|-----------------|
| Button | Primary, Secondary, Outline, Danger, Disabled, Large | variant, size, disabled, fullWidth, label |
| InputField | Default, WithHelperText, Password, WithError, Disabled | type, label, placeholder, helperText, error, disabled |
| ProductCard | Default, OnSale, OutOfStock, Watch | title, description, price, rating, badge, inStock, image |

## Features
- **Phase 1:** Storybook inside a Next.js project, 3 components, each with a sibling `.stories.jsx` file.
- **Phase 2:** Args and Controls panel for state variants; **Light / Dark** toggle in the toolbar (`.storybook/preview.js`).
- **Phase 3:** Static build with `npm run build-storybook`, ready for Vercel or Chromatic.

## Run locally
```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # output in storybook-static/
```

## Deploy to Vercel (static Storybook)
1. Push this repo to GitHub.
2. Vercel → **Add New Project** → import the repo.
3. Framework Preset: **Other**.
4. Build Command: `npm run build-storybook`
5. Output Directory: `storybook-static`
6. Deploy, then submit the live URL.

Alternative: `npx chromatic --project-token=<token>` (token from chromatic.com).

## Demo video checklist (max 3 min)
1. Open the deployed Storybook URL.
2. Show the sidebar with Button, InputField and ProductCard.
3. In the Controls panel, change `variant`, `size`, and toggle `disabled`.
4. Switch the toolbar Theme between Light and Dark.
5. Show the Docs tab (autodocs).

## Structure
```
.storybook/main.js      Storybook config (stories glob, addons, Next.js framework)
.storybook/preview.js   Global CSS import + theme toolbar + decorator
components/            Button, InputField, ProductCard (+ *.stories.jsx)
app/                    Minimal Next.js app (Storybook runs separately from it)
Prompts.md              AI prompt log (required)
```
