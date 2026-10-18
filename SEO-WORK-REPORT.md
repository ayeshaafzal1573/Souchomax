# SEO Work Report: sochmaxkreative.com

Prepared for Sochmax Kreative · October 2026

This report follows the SEO audit and action plan you shared. For each item it says what was done on the website, how you can check it yourself (no technical knowledge needed), and what is still left for you.

> **Before you check:** these changes appear on the live site only after the new version is published. If something below doesn't show yet, wait for the update to go live, then check again. Google takes a few days to a few weeks to notice changes.

---

## 1. Summary

| Area | Status |
|---|---|
| Page titles, descriptions and headings | ✅ Done |
| Homepage intro text, FAQ and service area | ✅ Done (service-area cities need your list) |
| Category page text | ✅ Done |
| Product page details for Google (price, availability) | ✅ Done |
| New "Trade Show Banners Toronto" page | ✅ Done |
| One phone number everywhere on the website | ✅ Done: (647) 241-6156 |
| Business details for Google (LocalBusiness schema) | ✅ Done |
| Page content visible to Google and other search engines | ✅ Done |
| Content jumping while the page loads (layout shift) | ✅ Fixed |
| Page speed: image sizes | 🟡 Partly done (see section 6) |
| Hidden pages (cart, checkout, account) kept out of Google | ✅ Done |
| www / non-www address | ✅ Done |
| Sitemap and robots file | ✅ Done |
| Google Business Profile, reviews, directories | ⏳ Your action needed |
| Blog articles, case studies, product descriptions | ⏳ Your content needed |

---

## 2. Page titles, descriptions and headings

**What was done:** The titles and descriptions from section 5 of the audit were added to the homepage, Shop, every category page, Branding & Design, Web & Marketing, Portfolio, Contact and the other main pages. Product pages follow the pattern *{Product} Toronto | Sochmax Kreative*.

The homepage's main heading is now **"Custom Printing, Apparel & Promotional Products in Toronto"**, with "Print It. Brand It. Grow It." kept as the small line above it.

**How to check:**
1. Open the homepage. The browser tab should read **"Custom Printing & Apparel in Toronto | Sochmax Kreative"**.
2. Open Shop and a few category pages. Each tab should show a different title.
3. On the homepage, the large heading should be the new one, with the tagline above it.
4. In a few weeks, search **sochmax kreative** on Google. The description under your site should be the new one instead of the footer text. Google decides when to update this, so it may take time.

---

## 3. Homepage improvements

**What was done:**
- An introduction of about 300 words under the main banner, explaining what you sell, who you serve and where.
- A **Frequently Asked Questions** section (pricing, minimum quantities, artwork files, turnaround, delivery, design help). It is also marked up so Google can show it in search results.
- A "Service area" line.

**How to check:** Scroll down the homepage. You should see the intro text and the FAQ section. Click a question to open its answer.

**What's needed from you:**
- **Read the FAQ answers carefully.** Change anything that doesn't match how you really work (minimums, turnaround times, delivery).
- **Send the list of GTA cities you really serve** (for example Mississauga, Brampton, Markham). Until then, the service-area line says "Toronto and the GTA".

---

## 4. Category, product and new pages

**What was done:**
- Each main category (Apparel, Embroidery, Business Printing, Signs & Banners, Promotional Products) has its own unique introduction text.
- Pages show a breadcrumb trail (Home › Shop › Category › Product) and tell Google about it.
- Product pages now give Google the price in CAD and whether the product is available.
- Product images have descriptive text for Google and screen readers.
- New page: **sochmaxkreative.com/trade-show-banners-toronto**.

**How to check:**
1. Open each category from the Shop menu. Each one should start with a paragraph of its own.
2. Open the new trade show page using the address above.
3. **Google's checker:** go to **search.google.com/test/rich-results**, paste a product page address and click *Test URL*. It should find a **Product** and **Breadcrumbs**. Try the homepage too: it should find **FAQ** and **Local business**.

---

## 5. Google can now read every page fully

**The problem from the audit:** The website built its pages in the visitor's browser after loading. Search engines first saw an almost empty page, and visitors saw a blank screen, then "Loading", with the footer jumping around.

**What was done:** Every main page (76 in total: homepage, shop, categories, products and service pages) is now prepared in advance as a finished page. Google and visitors receive the full content immediately. The page no longer shows a blank screen, a "Loading" message or jumping content.

**How to check:**
1. Open the homepage in Chrome, right-click an empty area and choose **View Page Source**.
2. Press **Ctrl+F** (or **Cmd+F** on Mac) and search for **Custom Printing, Apparel**.
3. If it's found, Google can read the content directly. ✅ (Before, this search found nothing.)
4. Repeat on a product page, searching for the product's name.
5. Reload a page a few times. It should appear complete straight away, without a blank screen or a "Loading" step.

**Good to know:** Changes you make in the admin panel appear on the website immediately for visitors. Google sees them after the next website update is published, so let us know after big changes (new products, new prices).

---

## 6. Page speed

**What was done:**
- **Layout shift (the most important fix):** content no longer jumps while the page loads.
- **Main image loads first:** the large banner image is now requested before anything else.
- **Lower images load later:** images further down the page load only as you scroll.
- **Images resized:** website images were reduced from 64 MB to 43 MB in total. The large banner photos are much smaller now.
- **Browser caching:** returning visitors no longer download the same images and files again.

**How to check:**
1. Go to **pagespeed.web.dev**, enter **https://www.sochmaxkreative.com** and click *Analyze*.
2. Compare with the October 15 results:

| Measure | Before (mobile) | Target |
|---|---|---|
| Cumulative Layout Shift | 0.557 ❌ | under 0.1 |
| Largest Contentful Paint | 2.3 s | under 2.5 s |
| Performance score | 75 | 90 or higher |

Scores change a little each time, so run the test two or three times.

**Still to do:** The product photos (caps, t-shirts, hoodies, "Summer Vibes" designs) are still about 1.5 MB each. The next step is converting them to a lighter format (WebP) and updating them in the admin panel. This should improve the Performance score further.

---

## 7. Technical settings

| Item from the audit | What was done | How to check |
|---|---|---|
| Use one website address (www) | Visitors to *sochmaxkreative.com* are sent to *www.sochmaxkreative.com* | Type **sochmaxkreative.com** in the browser. The address bar should change to **www.sochmaxkreative.com** |
| Keep private pages out of Google | Cart, checkout, account, login and admin pages are hidden from Google | Nothing to check. Google drops them over time |
| Sitemap | A list of all your pages is created automatically every time the site is updated | Open **www.sochmaxkreative.com/sitemap.xml**. You should see a list of page addresses |
| Robots file | Tells search engines which areas to skip | Open **www.sochmaxkreative.com/robots.txt** |
| Missing pages | Pages that don't exist show a proper "not found" page | Open **www.sochmaxkreative.com/test-123**. You should see a "page not found" message |
| One phone number | **(647) 241-6156** is used across the website and in the business details given to Google | Check the footer and the Contact page |

**Please do (5 minutes):** In **Google Search Console**, open *Sitemaps*, enter **sitemap.xml** and click *Submit*.

---

## 8. One item to decide: the "lemonade tee" address

The audit noticed a strange product address ending in **faith-turns-lemons-into-lemonade-tee**. That address actually belongs to your **Custom Embroidered Polo Shirt**: the product was renamed, but its web address kept the old name.

**Recommendation:** Change its address to **custom-embroidered-polo-shirt**, and set up the old address to send visitors to the new one. Confirm and we'll make the change.

---

## 9. What's left for you

These items need your accounts, real information or real photos, so they can't be done on the website alone. The order follows the audit's priorities.

**This week**
1. **Claim and verify your Google Business Profile.** Search your business name on Google and click *Own this business?*
2. **Use one phone number everywhere.** Google currently shows **437-249-6890**, but the website uses **(647) 241-6156**. Update Google, Facebook, Instagram and directories.
3. **Change the main category on Google** from *Marketing agency* to *Custom t-shirt store* or *Print shop*.
4. **Decide on the address.** If customers don't visit in person, hide the address and set up a service area.
5. **Align the Instagram and Facebook bios** with the website.
6. **Submit the sitemap** in Search Console (see section 7).

**Content we need from you**
- **Your list of GTA cities served** (for the homepage).
- **Real product details:** materials, sizes, minimums, turnaround. We'll write a unique description for each product from these.
- **Two or three finished projects** with photos and client permission, for the Portfolio.
- **Real customer reviews** (with permission) to replace the sample reviews on the homepage.

**Ongoing (from the audit)**
- Ask every customer for a Google review after delivery.
- Post on your Google Business Profile weekly.
- Submit your business to directories: Bing Places, Apple Business Connect, Yelp, Yellow Pages and others.
- Publish the 12 blog articles (two per month).

**Also to check:** the contrast of gold text on white and cream backgrounds, for readability.

---

## 10. When to expect results

Following the audit's guidance:
- **Within days:** page speed and page source checks (sections 5 and 6) show the changes.
- **2 to 6 weeks:** Google updates titles and descriptions in search results.
- **3 to 6 months:** first ranking improvements, starting with specific searches such as *"bulk embroidered polos Toronto"*.

Check monthly in Google Search Console (clicks, impressions, average position) and in your Google Business Profile insights (calls, website clicks).
