# Storybook on Vercel

This folder only tells Vercel how to build and serve the app's Storybook. The stories
themselves live next to the parts in `app/src/components/`.

`app/vercel.json` already deploys the app, so Storybook gets this folder of its own: the
Vercel project `legal-brain-storybook` (team UnifyApps) uses `storybook/` as its root
directory, installs and builds in `../app`, and serves `storybook/dist/`.

- Every push to `main` updates the live Storybook. Every other branch gets a preview link.
- To try the build here: `cd app && npm run storybook:build`.
