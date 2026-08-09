# Your Awakening

Everything here is the website. Nothing to install, nothing to build.

---

## Check it first, on your own computer

Double click **index.html**. It opens in your browser. Click through to the
journal, run a sit, save an entry. Everything works offline except the live
readings, which need the key in step 4.

If it looks right here, it will look right online.

---

## Put it online

**1.** Go to app.netlify.com and sign in.

**2.** Make sure the team name at the top left says **Your Awakening**, not
The Maitri Project.

**3.** Drag this whole folder, the one called `awakening`, onto the drop area.
Drag the folder itself, not the files inside it. Thirty seconds later you have a
live address like `curious-otter-1a2b3c.netlify.app`.

Open it. The site should load, and adding `/journal` to the end should open the
journal.

**4.** Give it your API key, which is what makes the readings live.

- Get one at console.anthropic.com under API keys. Add ten dollars of credit.
- In Netlify: **Project configuration**, then **Environment variables**, then
  **Add a variable**.
- Key: `ANTHROPIC_API_KEY`
- Value: your `sk-ant-...` key
- Then **Deploys**, **Trigger deploy**, **Deploy site**. The key is only read
  when the site deploys, so this step is not optional.

**5.** Point your domain.

- In Netlify: **Domain management**, **Add a domain**, type `awakeningdaily.com`.
- Netlify shows you two records. In GoDaddy, under DNS, delete the parked `@`
  record and the `www` record it created, then add exactly what Netlify showed.
- Wait. Usually under an hour. The certificate appears on its own.

Done.

---

## If something goes wrong

**The site shows "Page not found".** You dragged the parent folder, or the files
individually. Drag the folder that has `index.html` directly inside it.

**The upload says "Access Denied".** Log out and back in, or open Netlify in a
private window with extensions off. An ad blocker is the usual cause.

**The readings look the same every day.** The key is missing, or you did not
redeploy after adding it. Environment variables only take effect on a new deploy.

---

## Two things to know

**Entries are stored in the browser, not on a server.** If someone clears their
browser data, their practice is gone. Settings has a Save a copy button. Say so
in your onboarding.

**Every deploy costs credits.** The free plan gives about twenty production
deploys a month. Test by double clicking `index.html` first, and only upload when
you are happy.

---

## What each file is

| file | what it does |
|---|---|
| `index.html` | the website |
| `app.html` | the journal, also reachable at `/journal` |
| `404.html` | shown for a wrong address |
| `netlify.toml` | redirects, security headers, cache rules |
| `netlify/functions/chat.js` | holds your API key server side |
| `favicon.svg`, `icon.svg`, `icon-maskable.svg` | the chorten, as an icon |
| `manifest.webmanifest` | lets the journal install to a phone home screen |
| `robots.txt`, `sitemap.xml` | search engines |

Do not put your API key inside `app.html`. Anything in that file is readable by
every visitor. The function exists so it does not have to be.
