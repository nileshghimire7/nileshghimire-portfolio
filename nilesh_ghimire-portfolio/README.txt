Nilesh Ghimire portfolio: hosting package with admin panel

FOLDER
  index.html              the public page (built from the data below)
  data/site.json          all editable content and the admin login (hashed)
  data/template.txt       the page template the admin uses to rebuild index.html
  modify/admin/           the admin panel  ->  https://YOUR-DOMAIN/modify/admin/
  assets/                 minified styles and script, photos
  _headers, .htaccess     HTTPS and security headers (Netlify/Cloudflare, Apache/cPanel)
  robots.txt              search engines are told to skip /modify/
  embed-snippet.html      iframe code to show the portfolio inside another page

HOST IT
  Upload the whole folder (including the hidden .htaccess file) to Netlify,
  Cloudflare Pages, GitHub Pages or your own web host. Use HTTPS. The admin
  login needs HTTPS to work.

USE THE ADMIN
  1. Open https://YOUR-DOMAIN/modify/admin/ and log in with your email and password.
  2. Change anything: profile, photos, work, projects, services, blog, contact, social
     links, headings, colours, section visibility. Add, edit, reorder, duplicate, delete.
  3. Open Publish, then either:
       Method 1  Download updated files and upload index.html and site.json to the
                 same places on your host.
       Method 2  Publish to GitHub in one click, if the site is deployed from a GitHub
                 repository. Use a fine-grained token limited to that repository with
                 Contents: Read and write.
  4. Change your password in Login and password, then publish.

HOW SECURE IS IT
  The admin page is public, because it is a static file. Its login only decides who
  sees the editor. What really protects the site is the publishing step: nobody can
  change your live pages without upload access to your host or your GitHub token.
  The login stores only a salted hash. Pick a long, random password.
  Never share your GitHub token. Delete it from GitHub if you think it leaked.

EMAIL VERIFICATION CODE (OTP) FOR THE CONTACT FORM
  Off until you add EmailJS details to the script. Send them to me and I will
  rebuild the package with them.


LANGUAGE
  The site opens in Nepali. The button in the top bar switches to English and
  remembers the choice. Edit either language in the admin (Editing: नेपाली / English).

GREETING, WEATHER, LOCATION AND TIME
  The greeting follows the visitor's device clock. Location comes from the visitor's
  IP address (ipwho.is) and, if the visitor taps "Use my exact location" in the user
  menu and allows it, from the browser. Weather and temperature in degrees Celsius come
  from Open-Meteo. The flag comes from flagcdn.com. Clicking the weather opens AccuWeather
  searched for the same place. No account or key is needed for these services.
  Visitors' IP addresses are sent to ipwho.is, so mention it in your privacy notice.

NEWS (SHOWN ABOVE THE GAMES): SYNCED EVERY 4 HOURS
  Nepali shows headlines from ekantipur.com, English from thehimalayantimes.com, each linking to the
  original article, with the biggest story first. The package ships with today's headlines.
  To refresh them automatically every 4 hours (no server needed):
    1. Put this whole folder in a GitHub repository (site files at the top level).
    2. Keep .github/workflows/news.yml and scripts/fetch-news.mjs in the repository.
    3. Repository Settings, Actions, General: allow workflows to read and write.
    4. Actions tab, "Sync news every 4 hours", Run workflow once to test.
    5. Open /modify/admin/, News settings, and set "Live news endpoint" to
       https://raw.githubusercontent.com/YOUR-USER/YOUR-REPO/news-data/data/news.json
       then publish. Visitors get the latest list (GitHub caches it for about 5 minutes).
  The job saves the news on its own branch (news-data), so it never redeploys your site. That matters on
  Netlify's free plan, where every production deploy costs credits. On GitHub Pages or Cloudflare Pages you can
  set NEWS_BRANCH to main in the workflow and leave the endpoint empty; the site then reads data/news.json.
  If a newspaper changes its layout and too few headlines are found, the previous list is kept.
  Check each site's terms before heavy use.
  Alternative without GitHub: news-worker/worker.js (a Cloudflare Worker), then paste its address into
  News settings, Live news endpoint.

HOSTING ON NETLIFY
  Free plan: 300 credits a month; each production deploy costs 15 (about 20 deploys a month); deploy previews and
  branch deploys are free. Fine for a portfolio if you publish in batches.
  A. Drag and drop (easiest): unzip, open app.netlify.com/drop (or Add new project, Deploy manually) and drop the
     folder that contains index.html. Your site goes live at a *.netlify.app address.
     To update later: admin, Publish, Download update (zip), unzip over your folder, drag the folder in again
     (Deploys tab).
  B. Connected to GitHub (admin one-click publishing and automatic news): push the folder to a repository, then
     Add new project, Import an existing project, GitHub, pick the repository. Build command: leave empty.
     Publish directory: leave empty (the repository root). Deploy.
  The _headers file is applied by Netlify automatically (security headers and the content policy). .htaccess is
  ignored there. HTTPS is automatic. Add your own domain under Domain management.


SEARCH ENGINES (SEO)
  Built in: separate crawlable pages for Nepali (/) and English (/en/) with language links
  (hreflang), one clear heading per page, titles and descriptions containing both "Nilesh Ghimire"
  and "निलेश घिमिरे", the English name shown on the Nepali page and the Nepali name on the English
  page, descriptive image text, structured data (schema.org ProfilePage and Person with job title,
  location, skills and your social profiles), social-share tags, sitemap.xml and robots.txt,
  small fast files and HTTPS.
  Switch it on:
    1. Open /modify/admin/, Appearance and SEO, and enter your real Website address
       (https://your-domain/). Publish. This adds canonical links, the sitemap and share images.
    2. Google Search Console: add your site, paste the verification code into the admin field,
       publish, press Verify, then submit https://your-domain/sitemap.xml. Do the same in Bing
       Webmaster Tools.
    3. Put the same name and your website link in the profile or bio of LinkedIn, GitHub, Facebook,
       Instagram and TikTok. Ask your college, employers and communities to link to your site.
    4. Publish blog posts in English that include your name, and keep the site online.
  Honest note: no one can guarantee the number one position. "Nilesh Ghimire" is a common name and
  profiles such as LinkedIn already compete for it. A new domain usually climbs over weeks to months
  as search engines index and trust it. Searching "Nilesh Ghimire IT Nepal" will rank sooner.


PRIVATE GITHUB REPOSITORY + YOUR OWN DOMAIN
  A private repository hides the repository, not the website. Once deployed, every site file is public,
  including data/site.json (it holds the admin login hash), so keep a long random admin password.
  Where it works:
    Cloudflare Pages (free): connects to private GitHub repositories, supports custom domains and the
      _headers file. 500 builds a month on the free plan. Recommended.
    GitHub Pages: on a free GitHub account only public repositories can use Pages. Private repositories
      need a paid plan (Pro, Team or Enterprise Cloud). The published site is still public. GitHub Pages
      ignores _headers and .htaccess (the site still works). Keep .nojekyll in the repository.
    Netlify (free): supports private repositories, but each deploy costs credits (see the Netlify section).
  Cloudflare Pages steps:
    1. Workers and Pages, Create, Pages, Connect to Git, authorise GitHub and pick the private repository.
    2. Framework preset: None. Build command: empty. Build output directory: / (the repository root). Deploy.
    3. Custom domains tab, Set up a custom domain, enter your domain and follow the DNS prompt. It is
       easiest if the domain uses Cloudflare's free DNS. Otherwise add a CNAME at your registrar for www
       pointing to your-project.pages.dev.
    4. Open /modify/admin/, Appearance and SEO, enter the Website address (https://your-domain/), publish.
  News with a private repository: raw.githubusercontent.com cannot serve private files, so do not use the
  news-data endpoint. Edit .github/workflows/news.yml and change NEWS_BRANCH to main, leave "Live news
  endpoint" empty, and the site reads data/news.json. Each news update then redeploys the site (about 180
  deploys a month): fine on Cloudflare Pages (500 builds) and GitHub Pages, too many for Netlify's free plan.
