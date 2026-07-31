# Plan: Create an Experiment Copy via Remix

## Goal
Create a standalone duplicate of the current Swarnadeep Dutta portfolio project so you can experiment freely while keeping today's version safe and untouched.

## Approach
Use Lovable's built-in **Remix** feature. This creates a new, independent project with the same codebase as the current one. Changes in the remix do not affect the original.

## Steps

1. Open the project menu in the top-left corner (click the project name).
2. Select **Settings**.
3. Click **"Remix this project"**.
4. Give the new project a clear name, e.g. `Swarnadeep Portfolio - Experiments`.
5. Wait for Lovable to create the copy, then open it.

## What gets copied
- All source code (`src/routes/index.tsx`, styles, components, hooks, etc.).
- Uploaded assets (profile picture, resume PDF) and their references.
- Project configuration (`package.json`, `vite.config.ts`, etc.).

## What does NOT get copied
- Conversation/chat history from the original project.
- Lovable Cloud database data (this project has no backend, so this is not a concern).
- Any custom domains or publish settings from the original.

## Post-remix notes
- The original project remains exactly as it is now.
- You can edit, break, and republish the remix without risk.
- If you want changes merged back later, you can manually copy files or recreate the best parts in the original.

## Alternative (if Remix is unavailable)
Connect the project to GitHub, then clone the repo locally or create a branch for experiments. This is only recommended if you specifically want Git-based version control.
