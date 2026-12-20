# Prompts.md — Prompt Engineering Log (Sprint 12, Track A)

AI assistance (Claude) was used for this sprint, as permitted. This file documents the strategy.

## Strategy
1. Give the AI the full assignment text, so it knows every P0/P1/P2 requirement.
2. Ask for the work in small phases (setup, components, stories, theming, build) and verify each one before moving on.
3. Always run the real commands (`npm run storybook`, `npm run build-storybook`) and fix errors from actual output.
4. Review every generated file myself and make sure I can explain it in the demo.

## Prompts used

### Prompt 1 — Project build
> Sprint 12 Track A assignment attached. Build the whole project: Storybook inside a Next.js repo, 3+ components with stories, Args controls, Light/Dark toggle, static build and deployment steps.

Result: Next.js 15 + Tailwind + Storybook scaffold, with Button, InputField and ProductCard.

### Prompt 2 — Args / variants (Phase 2)
> Make each component configurable through Storybook Args: variant (primary/secondary/outline/danger), size, disabled, error, inStock etc., using argTypes so the Controls panel can toggle them.

### Prompt 3 — Theming (Phase 2)
> Add a Light/Dark toggle in the Storybook toolbar using globalTypes and a decorator that toggles the Tailwind `dark` class.

### Prompt 4 — Build (Phase 3)
> Run `npm run build-storybook` and fix any errors so the static output can be deployed to Vercel.

## What I learned
- Storybook runs components in an isolated iframe, so global CSS must be imported in `.storybook/preview.js`.
- `argTypes` decide which control (select, boolean, text, range) appears in the Controls panel.
- Tailwind `darkMode: "class"` plus a decorator gives a reliable theme toggle.
- `@storybook/nextjs` handles `next/image` inside stories.
