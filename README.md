# Yoon Portfolio

Next.js App Router, TypeScript, React, and Tailwind CSS portfolio.
The home page links to 10 project case studies. Project content lives in
`content/portfolio-expanded.ts`, and detail pages use `app/projects/[slug]/page.tsx`.

## Runtime and installation

- Node.js **22.23.5** (see `.nvmrc`; Vercel uses Node.js 22.x).
- npm **10.9.9**. The project rejects unsupported Node.js/npm major versions.
- Commit `package-lock.json` and run `npm ci` for reproducible installation.

```sh
npm ci
npm run dev
```

Development and production builds regenerate four lossless PNGs from the tracked
`assets/elastic/*.rgb.zlib` streams and verify the original image pixel hashes.
The generated `public/images/elastic/*.png` files do not need to be committed.

```sh
npm run build
npm start
```

This uses native Next.js output (`.next`), not a static export.
No environment variables are referenced by the recovered application.
Some supporting images and reference links are hosted by external sites.

### Existing Windows checkout

A verified portable runtime is installed locally under `.tools/` and is ignored by Git.
For this checkout, activate it in the current PowerShell session before npm commands:

```powershell
$env:Path = "E:\PortfolioWeb\.tools\node-v22.23.5-win-x64;$env:Path"
node --version
npm --version
npm ci
npm run dev
```

For another checkout, install the official Node.js version from `.nvmrc` or use a
compatible version manager. The `.tools/` folder is not uploaded to GitHub or Vercel.

## Recovered source baseline

The initial Git commit preserves 33 files recovered from Vercel production deployment
`dpl_EYdvRfebhQsxLBBcZjN6jjEtBFat` (2026-12-04 19:52:29 KST).
Every recovered file matched its deployment SHA1 identifier. The baseline was
verified by a production build and HTTP checks for the home page, 10 project pages,
and four generated PNGs.

- Production: https://yoonpf.vercel.app
- Vercel project: `mok-portfolio`
- No Git repository was connected at recovery time.
- Original PDFs and internal diagrams are not included in the recovered source.
- Local recovery reports in `.recovery/` and generated build files are ignored by Git.

Later setup commits add runtime declarations, dependency locking, and local development
instructions. Source identity does not imply an identical historical dependency tree:
the recovered deployment did not contain a lock file.

## GitHub and Vercel synchronization

- Repository: https://github.com/alpha-maco/Portfolio (public)
- Production branch: `main`. Local work branch: `codex/initial-import` tracks `origin/main`.
- This repository is connected to the existing Vercel `mok-portfolio` project.
- Vercel installs dependencies with `npm ci` from `vercel.json`.
- Pushes to the production branch trigger production builds; use a separate branch
  for preview changes. Verify the deployed commit SHA before considering a release synchronized.
