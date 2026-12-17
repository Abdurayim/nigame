# niGame

Each language has its own page: Uzbek at `/`, Russian at `/ru/`, English at `/en/`. The language selector switches between them. Old `?lang=` links still work and redirect. Shared game links open in the selected language. Teacher-written content stays in its original language.

## Search engines

`ru/index.html`, `en/index.html`, `sitemap.xml`, `robots.txt` and the head tags in `index.html` are generated. After editing `index.html`, `locale.js` or `games.js`, run `node tools/build-pages.mjs` and commit the results. Edit page titles and descriptions inside that script.

Static HTML, CSS and JavaScript. No build step, API keys or backend. Keep the files together. All asset paths are relative.

## GitHub Pages

1. Unzip nigame.zip. In your GitHub repository, choose **Add file → Upload files**. Upload the extracted contents, with index.html directly at the repository root. Commit to main.
2. Open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then **main** and **/(root)**. Save.
3. Open the published site from Pages. Use the published address to generate classroom links and QR codes. Test one on a second device.

See [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Custom domain

Verify ownership in GitHub first. Set your custom domain under **Settings → Pages** before pointing DNS to GitHub. For a subdomain such as www, set its DNS CNAME to your account's YOURNAME.github.io hostname without a repository path. For an apex domain follow the current [GitHub DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Enable HTTPS when available. No source changes are needed.

Browser storage is separate for each origin and device. Before switching domains, export your own games via **Ulashish → O‘yin faylini yuklash**. Import via **O‘yinni ochish** and save copies on the new domain. Generate fresh links after moving.

## Classroom use

Open a game with its play button. Choose **Ulashish**. A custom game link contains a snapshot including answers. Send it privately. Share an updated link after editing. Long games may require a JSON file. Keep built-in game IDs stable when updating games.js.

Students complete a game, choose **Natijani ulashish**, use an alias, and send their result link to the teacher. Open each link and choose **Natijani saqlash**, or paste the result under **Natijalar**. Scores are self-reported, editable and unsuitable for verified exams. Anyone with a link can see its contents. No automatic classroom sync or account recovery. Clearing browser data removes local saves. Avoid personal data.

Use current browsers with Compression Streams support for compressed links. Local files support game exchange by JSON and result codes. QR generation for web addresses uses the bundled MIT-licensed QR Code Generator by Kazuhiko Arase.
