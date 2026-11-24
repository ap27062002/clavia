# Storybook on Vercel

This folder only tells Vercel how to build and serve the app's Storybook. The stories
themselves live next to the parts in `app/src/components/`.

`app/vercel.json` already deploys the app, so Storybook gets this folder of its own: the
Vercel project `legal-brain-storybook` (team UnifyApps) uses `storybook/` as its root
directory, installs and builds in `../app`, and serves `storybook/dist/`.

- Every push to `main` that changes `app/` or this folder updates the live Storybook, through
  `.github/workflows/storybook-deploy.yml` (org secret `VERCEL_TOKEN`). It can also be run by
  hand from the Actions tab.
- To try the build here: `cd app && npm run storybook:build`.
