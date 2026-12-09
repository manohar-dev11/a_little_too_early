# A Little Too Early ♡

A tiny, handmade birthday storybook for someone special. It is a static React site: no account, backend, tracking, paid service, or external image host is involved.

## Personalize the story

Start with [`src/config/birthday.ts`](./src/config/birthday.ts). Update the sample name, nickname, sender, birthday, wish, letter, unlock message, and scene text overrides there. Scene text has friendly defaults; remove or change individual override values as desired. The personal letter supports `{{name}}`, `{{nickname}}`, and `{{sender}}` placeholders. The countdown uses the configured IANA timezone (`Asia/Kolkata` in the sample) and unlocks at midnight on the birthday in that timezone. Use a birthday in `YYYY-MM-DD` format.

### Add personal photographs

Add or replace photos in `public/images/memories/`. Update the `photos` list in the config with each path relative to `public/`, a short caption, and descriptive alt text. Pass the path to `publicAsset()` without a leading slash so Vite can add the site's base path.

```ts
{
  src: publicAsset("images/memories/beach-day.jpg"),
  caption: "Our windy beach day",
  alt: "The two of us laughing on the beach",
}
```

The deployed site serves these photos as static files. Review any personal photos and messages before publishing them.

### Optional music

Put a royalty-free or personally owned audio file at `public/audio/your-song.mp3`, or set `musicPath` to `publicAsset("audio/my-song.mp3")` for a different filename. Playback starts when the visitor presses the music button. If the file is absent, the music button shows a setup hint. Music is optional.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

To check the production build:

```sh
npm run build
npm run preview
```

Open `http://localhost:4173/a_little_too_early/` with the default preview port. Use the URL printed by Vite if the port differs.

The story is mobile-first. Use the scene dots or back/next controls to move between pages, tap a scrapbook photo to enlarge it, tap the gift and letter to open them, and tap the cake candles to make a wish. Scene progress is stored locally in the current browser. The final-page replay button starts the story again.

## Free deployment

### GitHub Pages

1. Create or choose a GitHub repository with `main` as its default branch. If this project is a standalone folder, initialize the repository on GitHub with a README, clone it, and copy the project source into the clone, including `.gitignore` and `.github/`. The default local build uses `/a_little_too_early/` in [`vite.config.ts`](./vite.config.ts) to match the GitHub repository name. [Repository setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site#creating-a-repository-for-your-site)
2. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)
3. Once you approve publishing, commit the source files, `package-lock.json`, and [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) to `main` and push. The workflow reads the site's base path from GitHub Pages, installs dependencies, and publishes the generated `dist/` artifact. Keep `dist/` and `node_modules/` ignored in Git.
4. In **Actions**, open **Deploy birthday storybook to GitHub Pages** and wait for the deployment job to succeed. Open the URL from the **github-pages** deployment or **Settings → Pages**. The default Pages URL for this repository is `https://manohar-dev11.github.io/a_little_too_early/`.
5. Check the published scrapbook, countdown, and story controls. Future pushes to `main` rebuild and publish the site. To retry a deployment manually, open the workflow in **Actions**, select **Run workflow**, and choose `main`.

If the GitHub repository has a different name, the workflow still picks up its path automatically. To preview a different path locally, pass the same option to both commands, such as `npm run build -- --base=/another-repo/` and `npm run preview -- --base=/another-repo/`.

If the live page is blank and its HTML references `/src/main.tsx`, Pages is serving the project source. Set the Pages source to **GitHub Actions** and use `deploy.yml` as the only workflow that publishes to the `github-pages` environment. This workflow uploads the bundled JavaScript, CSS, and media from `dist/`.

### Vercel

Import the project into Vercel, select the **Vite** framework preset, and set the build command to `npm run build -- --base=/`. The output directory is `dist`.

## Project map

- `src/config/birthday.ts` — names, birthday, timezone, letter, photos, music path, and messages
- `src/scenes/Scenes.tsx` — the seven illustrated interactive story scenes
- `src/components/Illustrations.tsx` — original inline pastel SVG artwork
- `src/hooks/useBirthdayCountdown.ts` and `src/utils/countdown.ts` — live timezone-aware birthday countdown
- `public/images/memories/` — scrapbook photos
- `public/audio/` — optional local audio
- `vite.config.ts` and `.github/workflows/deploy.yml` — hosting configuration. For story changes, edit the birthday configuration and media files above.

The design uses locally authored SVG illustrations and CSS. Motion respects reduced-motion preferences, and the main story controls are keyboard accessible.
