# Contributing to the WSA Next Website

Thank you for helping improve the WSA Next website. The site is a Next.js App Router application built with TypeScript, React, and Tailwind CSS.

## Before You Start

- Read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Search existing issues before opening a new one.
- For security-sensitive reports, follow [SECURITY.md](SECURITY.md), not a public issue.

## Local Development

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/WSA-Next/wsa-website.git
cd wsa-website
npm ci
npm run dev
```

Open `http://localhost:3000`. Before submitting changes, run `npm run lint` and `npm run build`.

## Website-Specific Guidance

- Keep branding, links, SEO metadata, manifest data, sitemap, and runtime configuration consistent with WSA Next.
- Do not change the deployed Vercel hostname unless a replacement domain has been configured and verified.
- Do not replace release download URLs or asset names unless the target asset exists in an official WSA Next release.
- Preserve accessible labels, responsive layouts, and existing design conventions.
- Do not commit credentials, private analytics data, or user information.

## Pull Requests

Create a focused branch from `master`, explain the user-visible change and affected routes/components, include screenshots for visual changes where practical, and state which validation commands passed. Keep unrelated formatting and generated-file changes out of the PR.

A contribution does not change this repository's licensing status or grant rights in third-party materials.