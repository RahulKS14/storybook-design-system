# Design System — Storybook Component Library

> Sprint 12 · Track A (Frontend Specialists) · Component Driven Development & Design Systems

A reusable UI component library built **in isolation** with Storybook, on top of Next.js 15 and Tailwind CSS. Components are developed, tested and documented in the Storybook dashboard, completely decoupled from the main Next.js application.

## Live Demo

**Storybook (deployed on Vercel):** https://storybook-design-system-rho.vercel.app

**GitHub repository:** https://github.com/RahulKS14/storybook-design-system

## Features

- **3 core components**, each with its own stories file: `Button`, `InputField`, `ProductCard`
- **Interactive Controls (Args):** change variant, size, disabled state, error text, price, rating, stock and more from the Controls panel
- **Light / Dark mode:** toggle the theme from the Storybook toolbar and preview every component in both modes
- **Auto-generated documentation:** each component has a Docs tab (`autodocs`)
- **Static build + CDN deployment:** `npm run build-storybook` output is hosted on Vercel

## Components

| Component | Stories | Controls |
|-----------|---------|----------|
| **Button** | Primary, Secondary, Outline, Danger, Disabled, Large | `variant`, `size`, `disabled`, `fullWidth`, `label` |
| **InputField** | Default, WithHelperText, Password, WithError, Disabled | `type`, `label`, `placeholder`, `helperText`, `error`, `disabled` |
| **ProductCard** | Default, OnSale, OutOfStock, Watch | `title`, `description`, `price`, `rating`, `badge`, `inStock`, `image` |

## Tech Stack

- [Storybook 11](https://storybook.js.org/) with `@storybook/nextjs`, `@storybook/addon-docs`, `@storybook/addon-themes`
- [Next.js 15](https://nextjs.org/) and React 19
- [Tailwind CSS 3](https://tailwindcss.com/) (class-based dark mode)
- Deployment: [Vercel](https://vercel.com/)

## Getting Started

**Prerequisites:** Node.js 18 or newer.

# 1. Clone the repository
git clone https://github.com/RahulKS14/storybook-design-system.git
cd storybook-design-system

# 2. Install dependencies
npm install

# 3. Start Storybook
npm run storybook


Storybook opens at **http://localhost:6006**.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run storybook` | Start the Storybook dev server on port 6006 |
| `npm run build-storybook` | Build the static Storybook into `storybook-static/` |
| `npm run dev` | Run the minimal Next.js app |
| `npm run build` | Build the Next.js app |

## Project Structure

.
├── .storybook/
│   ├── main.js          # Stories glob, addons, Next.js framework
│   └── preview.js       # Global CSS import and Light/Dark theme decorator
├── app/                 # Minimal Next.js app (layout, page, global styles)
├── components/
│   ├── Button.jsx
│   ├── Button.stories.jsx
│   ├── InputField.jsx
│   ├── InputField.stories.jsx
│   ├── ProductCard.jsx
│   └── ProductCard.stories.jsx
├── Prompts.md           # AI prompt engineering log
├── tailwind.config.js
├── postcss.config.js
└── package.json


## How Theming Works

Tailwind runs with `darkMode: "class"`. In `.storybook/preview.js`, the `withThemeByClassName` decorator from `@storybook/addon-themes` adds or removes the `dark` class on `<html>` when you switch the theme in the toolbar. Every component uses Tailwind `dark:` variants, so it re-renders in the chosen theme.

## Deployment (Vercel)

| Setting | Value |
|---------|-------|
| Application Preset | `Other` |
| Build Command | `npm run build-storybook` |
| Output Directory | `storybook-static` |
| Install Command | default |

## Adding a New Component

1. Create `components/MyComponent.jsx`.
2. Create a sibling `components/MyComponent.stories.jsx` with a default export (`title`, `component`, `argTypes`) and one or more named story exports.
3. Run `npm run storybook` and the new component appears in the sidebar.

## AI Usage

AI assistance was used for this sprint. The prompt strategy is documented in [`Prompts.md`](./Prompts.md).
