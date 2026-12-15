# manishter.com.np

Manish Ter's portfolio: case studies, projects and vlogs. Built with [Eleventy](https://www.11ty.dev/), hosted free on GitHub Pages, and edited from a form with [Pages CMS](https://pagescms.org/) (free plan).

## 1. Put it on GitHub (one time)

1. Upload everything in this folder to your website repository on GitHub. Keep the hidden `.github` folder and the `.pages.yml` file.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Still on that page, set **Custom domain** to `manishter.com.np`. Your Cloudflare DNS records stay as they are.
4. Open the **Actions** tab. "Build and deploy site" runs on every change and publishes in about a minute.

The workflow listens to the `main` branch. If your repository uses `master`, change `main` to `master` in `.github/workflows/deploy.yml`.

## 2. Add a vlog or project (no code)

1. Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub and open this repository.
2. Choose **Vlogs**, **Projects**, **Case studies** or **Profile and contact** in the sidebar.
3. Fill in the form and press **Save**. The site updates itself a minute later.

**Vlogs:** paste the video link. YouTube videos play right on the site and get their thumbnail automatically. For Instagram, Facebook or TikTok, upload a thumbnail; the page shows it with a "Watch on …" button. Tick **Draft** to hide a vlog while you work on it.

**Projects:** turn on **Show on the home page** to feature a project. Each project gets its own page at `/projects/<name>/`.

**Screenshots and proof:** in any case study or project, add items under **Proof screenshots**. Hide client budgets and private details first, and check the company is happy for you to share them. Keep estimates labelled, for example `~40%` with the label `est.`

## 3. SEO checklist

Already built in: page titles and descriptions, a social share image, Google structured data (your profile, every vlog as a video, every project), `sitemap.xml`, `robots.txt`, fast pages, and YouTube videos that load only when played.

Do once after the site is live:

1. Add `manishter.com.np` to [Google Search Console](https://search.google.com/search-console) (verify with a TXT record in Cloudflare) and submit `https://manishter.com.np/sitemap.xml`.
2. Import the site into [Bing Webmaster Tools](https://www.bing.com/webmasters) from Search Console.
3. Put `manishter.com.np` in your LinkedIn Contact info and Featured section, and in your Instagram and Facebook bios.
4. Give every vlog a clear title and a real one-to-two-sentence description; that text is what Google shows.

## 4. Edit or preview on your computer (optional)

Needs Node.js 20 or newer.

```bash
npm install
npm start        # preview at http://localhost:8080
npm run build    # writes the site to _site/
```

## Where things live

| What | Where |
|---|---|
| Vlogs | `src/content/vlogs/` |
| Projects | `src/content/projects/` |
| Case studies | `src/content/case-studies/` |
| Name, intro, email, social links | `src/_data/profile.json` |
| Site address | `src/_data/site.json` |
| Home page sections (services, process, skills) | `src/index.njk` |
| Uploaded images | `src/assets/uploads/` |
| Styles and animation | `src/assets/css/main.css`, `src/assets/js/main.js` |
