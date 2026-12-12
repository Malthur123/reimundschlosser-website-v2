# reimundschlosser.com

Personal website of Reimund Schlosser. Built with Eleventy 3, edited with Decap CMS, hosted on Netlify.

## Run it locally

You need Node 22 or newer.

```
npm install
npm start
```

The site opens at http://localhost:8080. `npm run build` writes the finished site to `_site/`.

## How publishing works

- Every commit to `main` is built and published by Netlify automatically.
- Changes are made on a branch first. Netlify builds a **deploy preview** for each branch or pull request, so you can check it before anything goes live.

## CMS login ("Sign in with GitHub")

The blog editor at `/admin` signs in with your GitHub account. This replaces the old Netlify Identity + Git Gateway login (Git Gateway is deprecated by Netlify). It needs a one-time setup:

1. **Create a GitHub OAuth app.** On GitHub: Settings → Developer settings → OAuth Apps → New OAuth App (direct link: https://github.com/settings/developers).
   - Application name: `reimundschlosser.com CMS`
   - Homepage URL: `https://reimundschlosser.com`
   - Redirect URI (called "Authorization callback URL" on older versions of the form): `https://api.netlify.com/auth/done`
   - Leave "Allow wildcard matching" and "Enable Device Flow" unticked. Untick "Expire user access tokens": the CMS sign-in does not renew expiring tokens, so you would be logged out after 8 hours.
   - Click *Register application*, then *Generate a new client secret*. Keep the Client ID and the secret open.
2. **Add it to Netlify.** In the Netlify project: Project configuration → Security → OAuth (direct link: https://app.netlify.com/projects/reimundschlosserv2/configuration/security#oauth). Under *Authentication providers*, click *Install provider* → GitHub. Paste the Client ID and the secret, and save.
3. **Sign in.** Go to `https://reimundschlosser.com/admin/` and click *Login with GitHub*.

Once this works, Netlify Identity and Git Gateway can be switched off in the Netlify project settings.

## Keeping the stack up to date

- `npm outdated` shows what can be updated; `npm update` installs updates within the same major version.
- Fonts and the world map come from npm, so they update the same way.
- Decap CMS loads from unpkg as version 3.19 or newer within v3. A major version (v4) needs a deliberate change in `src/admin/index.html`.
