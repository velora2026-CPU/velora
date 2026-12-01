# Contributing to Velora

Thanks for your interest in improving Velora.

## Before you start

- For bugs, open an issue with the **Bug report** template.
- For new features, open a **Feature request** first so the idea can be discussed before you
  spend time on it.
- Security issues go through the [security policy](SECURITY.md), never a public issue.

## Local setup

Velora is plain HTML, CSS and JavaScript. There is nothing to install.

```bash
git clone https://github.com/velora2026-CPU/velora.git
cd velora
python -m http.server 5173
```

Open <http://localhost:5173> for the landing page and <http://localhost:5173/app.html> for the app.

## Guidelines

- **No build step and no dependencies.** Keep the site deployable as static files.
- **Match the existing style.** Dark ink background, chrome and gold accents, Newsreader / Inter /
  JetBrains Mono. No emoji in the interface.
- **Keep it responsive.** Check desktop, tablet and mobile widths.
- **Respect motion settings.** Anything animated should behave under `prefers-reduced-motion`.
- **Content lives in `content.js`.** Docs, articles and legal text do not belong in `app.js`.
- **Config lives in `config.js`.** Never hard-code social links or token details elsewhere.
- **Never add a contract address** while `token.launched` is `false`.

## Pull requests

1. Create a branch from `main`.
2. Keep each pull request focused on one change.
3. Fill in the pull request template, including screenshots for visual changes.
