# RENATA iGEM Investor Website

A static investor-facing landing page for RENATA iGEM.

## 1) Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Open:

- `http://localhost:8000`
- `http://localhost:8000/index.html`

## 2) Deploy to `renata-igem.com`

Because this site is static (`index.html`, `styles.css`, `script.js`), you can deploy it on any static host.

---

## Option A: Netlify (simple + popular)

### A1. Upload site
1. Go to [https://app.netlify.com](https://app.netlify.com).
2. Click **Add new site** → **Deploy manually**.
3. Drag and drop this folder (or upload `index.html`, `styles.css`, and `script.js`).
4. Confirm the generated `.netlify.app` URL loads.

### A2. Connect custom domain
1. In Netlify: **Site settings** → **Domain management** → **Add custom domain**.
2. Enter `renata-igem.com`.
3. Netlify will show DNS records you must set at your domain registrar.

### A3. Update DNS at registrar
Use either Netlify nameservers (recommended) or records.

If using records, set:
- `A` record for root (`@`) to Netlify load balancer IP(s) shown in Netlify UI.
- `CNAME` for `www` to your Netlify site hostname.

### A4. SSL + redirect
1. In Netlify domain settings, enable HTTPS certificate.
2. Set primary domain (usually `www.renata-igem.com` or apex) and enable redirects.

---

## Option B: Cloudflare Pages

### B1. Create Pages project
1. Go to Cloudflare Dashboard → **Pages** → **Create project**.
2. Connect repo or upload files directly.
3. Framework preset: **None**.
4. Build command: *(leave empty)*.
5. Output directory: `/` (root).

### B2. Add custom domain
1. In Pages project: **Custom domains** → add `renata-igem.com`.
2. Follow suggested DNS record creation.

---

## Option C: Vercel

### C1. New project
1. Go to [https://vercel.com/new](https://vercel.com/new).
2. Import the repo/folder.
3. Framework: **Other**.
4. Build command: *(none)*.
5. Output directory: *(none / root)*.

### C2. Add domain
1. Project → **Settings** → **Domains** → add `renata-igem.com`.
2. Add DNS records at registrar exactly as shown.

---

## 3) DNS checklist

- `A`/`CNAME` records are exactly as host instructs.
- Remove conflicting old records for the same hostnames.
- Wait for propagation (usually a few minutes, up to 24 hours).
- Verify HTTPS certificate status in hosting dashboard.

## 4) Common issues

- **Blank styles/scripts**: ensure `styles.css` and `script.js` are deployed in same directory as `index.html`.
- **Chart not loading**: check outbound CDN access to `https://cdn.jsdelivr.net/npm/chart.js`.
- **Domain not resolving**: use `dig renata-igem.com` and confirm DNS values match provider requirements.
