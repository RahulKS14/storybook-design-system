# Prompts.md — Prompt Engineering Log (Sprint 12, Track A)

AI assistance (Claude) was used during this sprint only for ideas, suggestions, and technical guidance, as permitted by the assignment. The main development work, implementation, testing, debugging, and deployment were completed by me.

## Approach

1. I first read and understood the complete Sprint 12 assignment and identified all the P0, P1, and P2 requirements.
2. I used AI to get some initial ideas and suggestions about project structure, Storybook configuration, component design, and implementation approaches.
3. Based on these ideas, I created and configured the project myself using Next.js, Tailwind CSS, and Storybook.
4. I independently worked on the components, their stories, Controls, theme switching, and static build configuration.
5. I tested the project on my local machine, identified errors, and worked on fixing them. AI was used only when I needed suggestions or help understanding an issue.
6. I reviewed the complete project to understand how everything works so I could confidently explain it during the demo.

## Prompts and Iterations

### 1. Initial Project Ideas

**Prompt:** Asked AI for suggestions about how to approach the Sprint 12 Track A assignment, including Storybook setup, component structure, Args controls, Light/Dark mode, and deployment.

**Result:** AI suggested a possible project structure with Button, InputField, and ProductCard components, along with their Storybook stories.

**What I did:** I used these suggestions as a reference and worked on setting up the project, creating the components, configuring Storybook, and implementing the required features myself.

### 2. Dark Mode Implementation

**Problem:** While testing the project, I noticed that the Light/Dark theme toggle was not working as expected.

**AI Assistance:** I asked AI for possible reasons and suggestions for fixing the theme-switching issue.

**What I did:** I understood the suggested approach, checked my Storybook configuration, updated the necessary files, and tested the theme toggle until it worked correctly.

### 3. GitHub Push

**Problem:** My first `git remote add` command failed in PowerShell because I used a placeholder instead of my actual GitHub repository URL.

**What I did:** I identified the mistake, created my own GitHub repository, corrected the remote URL, and independently executed the Git commands to push my project.

### 4. Vercel Deployment

**Problem:** My first Vercel deployment failed because Vercel detected the project as a Next.js application instead of a static Storybook build.

**AI Assistance:** I used AI to understand the possible deployment configuration issue.

**What I did:** I investigated the deployment settings, selected the `Other` preset, configured the Build Command as `npm run build-storybook`, and set the Output Directory to `storybook-static`. I then redeployed and verified the deployment.

### 5. README Documentation

**AI Assistance:** I took suggestions from AI about the important sections that should be included in the README.

**What I did:** I prepared and reviewed the project documentation, including setup instructions, component details, and the live deployment link.

## What I Learned

- How to create and configure a Next.js project with Storybook.
- How to build reusable UI components such as Button, InputField, and ProductCard.
- How Storybook displays components independently in an isolated iframe.
- Why global CSS needs to be imported through `.storybook/preview.js`.
- How `argTypes` are used to create interactive controls in Storybook.
- How Tailwind CSS class-based dark mode works with `@storybook/addon-themes`.
- How to create a static Storybook build using `npm run build-storybook`.
- How to configure GitHub and push project code using Git commands.
- How to deploy a static Storybook project on Vercel.
- How to identify errors, understand their causes, and solve technical problems during development.

## Conclusion

AI was used as a supporting tool for brainstorming, understanding technical concepts, and getting suggestions when I faced difficulties. I made the implementation decisions, worked on the project, configured the tools, tested the components, fixed issues, and completed the deployment myself.

This sprint helped me improve my practical understanding of Storybook, component development, Tailwind CSS, GitHub, and Vercel deployment.
