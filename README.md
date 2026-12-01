# ABC dreaming website

The website for **ABC dreaming**: STEM kits that explain why things work.
It's a plain HTML/CSS site with no build step, hosted free on GitHub Pages at **www.abcdreaming.com**.

| File | What it is |
|---|---|
| `index.html` | All page content (text, sections, missions) |
| `config.js` | **Edit this one** for links, price, ages and contact details |
| `styles.css` | Colors, fonts and layout |
| `main.js` | Small script that reads `config.js` (you don't need to edit it) |
| `assets/` | Logo, "always be creating" lettering, bunny |
| `CNAME` | Tells GitHub Pages to use the custom domain |

To preview, open `index.html` in a browser.

---

## 1. Waitlist with Google Forms

1. Create a form at forms.google.com with fields such as **Name**, **Email**, **Child's age** and **Zip code**.
2. Click **Send → link icon**, copy the link (it looks like `https://forms.gle/...`).
3. In `config.js`, paste it into `waitlistUrl: "https://forms.gle/..."`.

Until it's set, waitlist buttons open an email to contact@abcdreaming.com.

## 2. Paid pre-orders

Google Forms can't take payments, so use a payment link instead. The easiest is a
**Stripe Payment Link** (stripe.com → Payment Links → create a product with your price and turn on
shipping address collection). Square and Shopify have similar links.

Paste the link into `preorderUrl` in `config.js`, and fill in `price`, `ages` and `shipDate`.
Until `preorderUrl` is set, all "Pre-order" buttons say "Join the waitlist" instead.

## 3. Adding your videos

1. Put the video in `assets/` as `launch.mp4` (keep it under ~25 MB; GitHub rejects files over 100 MB)
   and a still frame as `assets/launch-poster.jpg`.
2. In `index.html`, find the `VIDEO:` comment in the "How it works" section and remove the
   `<!--` and `-->` around the `<div class="video">` block.

For long or many videos, upload them to YouTube (unlisted is fine) and ask to swap in an embed instead.

---

## 4. Going live on abcdreaming.com

### Step A: Turn on GitHub Pages
1. Merge this branch into `main`.
2. On GitHub, open the repo → **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, then **Save**.
4. Under **Custom domain**, type `www.abcdreaming.com` and **Save**.

### Step B: Point the domain (at your domain registrar: GoDaddy, Namecheap, Squarespace, etc.)
Open the DNS settings for `abcdreaming.com`, remove any existing `A`/`CNAME` records for `@` and `www`
(for example "parked" page records), then add:

| Type | Host / Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `thaisclxt.github.io` |

Optional, for IPv6: `AAAA` records for `@` with `2606:50c0:8000::153`, `2606:50c0:8001::153`,
`2606:50c0:8002::153`, `2606:50c0:8003::153`.

**Do not touch `MX` or `TXT` records.** Those keep contact@abcdreaming.com email working.

### Step C: Finish up
1. DNS can take from a few minutes to 24 hours. When GitHub's Pages settings show a green "DNS check successful",
   tick **Enforce HTTPS**.
2. Both `abcdreaming.com` and `www.abcdreaming.com` will then open the site.
3. Recommended: verify the domain under your GitHub profile **Settings → Pages → Add a domain**
   so nobody else can claim it on GitHub.
