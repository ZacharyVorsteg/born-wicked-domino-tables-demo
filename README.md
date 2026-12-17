# Born Wicked Dominos

Static rebuild of bornwickeddominos.com for bornwickeddominotables.com.
Copy, photos, and contact details come from the Internet Archive.
The phone is (561) 596-1565 and the email is Bornwicked2@gmail.com.

The demo keeps his Raleway wordmark and recovered photos, and replaces
the 2018 neon header (#00e1ff, #81d742, #189dbf, #31c8a2) with a South
Florida palette: navy #0B1F3A, sand #F8F6F1, teal #167C96, ink #2B3440,
and a warm gold accent. The color logo sits on the navy header and footer.

## Deploy on Cloudflare Pages

The new domain's DNS is already on Cloudflare. This folder is the site.
There is no build step.

### Dashboard

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Upload assets, or connect a Git repository.
2. Build command: leave empty.
3. Build output directory: `/` (the repository root).
4. Custom domains → set up `bornwickeddominotables.com` and `www.bornwickeddominotables.com`.

### Wrangler

```bash
npx wrangler pages deploy . --project-name born-wicked-domino-tables
```

`wrangler.toml` names the output directory as the project root.

The contact form opens the visitor's email app addressed to Bornwicked2@gmail.com.
It does not post to a server.

Page and asset links are relative, so the same folder also deploys under a GitHub Pages
subpath. Every page sends `noindex, nofollow`.

## Local preview

```bash
python3 -m http.server 8765
```

Open http://127.0.0.1:8765/
