# PaperBloom official website

A static Next.js App Router website for PaperBloom and BloomConnect, built with TypeScript, Tailwind CSS, Framer Motion and Lucide React. Customers start a purchase enquiry on WhatsApp. The site requires no account, API key or database.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Development uses `.next-dev/`, so a production build can run while the preview is open.

```bash
npm run build
```

The static website is generated in `out/`. Serve that directory over HTTP to preview the export.

## Update software, pricing and content

| Setting | File |
| --- | --- |
| Product names, features, screenshots, videos and trial settings | `src/config/products.ts` |
| Original and current prices, license length, bundle, payment links and optional Device ID field | `src/config/pricing.ts` |
| Announcement, featured promotion, seasonal labels, bonuses and dates | `src/config/offers.ts` |
| Website origin, WhatsApp, phone, email, social links, bank details and genuine reviews | `src/config/site.ts` |

Enable a plan and set its positive LKR price to show its pricing card and purchase page. Add an original price only for a genuine discount. The website calculates savings and the displayed discount percentage. Enable the complete bundle and enter its real price before pointing the promotion at `bundle`.

To schedule an announcement or promotion, use ISO 8601 dates with explicit offsets, for example `2027-01-05T09:00:00+05:30`. Set `countdown: true` on the announcement and provide a real end date to display the remaining time. The date window controls banner visibility. Update plan pricing separately when the commercial price changes. A promotion can use configured artwork and bonus items, or it can display the product screenshots.

Configure each trial as `online`, `installer`, or `enquiry`, with `days` when the duration is known. Remove the `trial` property to hide trial actions for that product. Online demo credentials are public website copy. Use a demo-only account intended for visitors.

Put screenshots in `public/images/paperbloom/` or `public/images/bloomconnect/`. Use `caption` and `category` for gallery filters, and add `beforeSrc` for a genuine before-and-after pair. Existing screenshots use responsive WebP copies. The original PNGs remain available for future exports. Use `public/images/brand/` for branding, `public/images/offers/` for promotion art and `public/images/product-examples/` for finished work. The homepage uses supplied PaperBloom marketing artwork for the template and bundle sections. Replace the bundle poster if the printed price changes.

For installer releases, update `downloadUrl`, `version`, `releaseDate`, `fileSize`, `checksum` and the changelog in `products.ts`. Use a direct public HTTPS `.exe` URL on GitHub Releases or a public R2 endpoint. Test the URL before setting `verifiedDownload: true`. A missing, invalid or unverified URL disables the download. Keep EXEs and license signing material outside this website.

Purchase form details are used to compose a WhatsApp message in the visitor's browser. The payment URL and bank details are optional public configuration. Set `bankTransfer: null` to omit bank details. Confirm the accuracy of your payment instructions, demo account, privacy policy and terms before sharing the site with customers.

## Deploy to Cloudflare Pages

1. Push this website project to a Git repository and import it in Cloudflare **Workers & Pages → Pages**.
2. Select **Next.js (Static HTML Export)**. Set the build command to `npm run build` and the output directory to `out`.
3. In the Pages build environment, set `NEXT_PUBLIC_SITE_URL` to your actual HTTPS origin, for example your assigned `https://<project>.pages.dev` address. Deploy or rebuild to emit absolute social preview and sitemap URLs.
4. Open the deployed homepage, Downloads page and both Buy Now pages. Confirm that downloads still resolve to your release assets and purchase messages open the correct WhatsApp chat.

Cloudflare also supports [direct upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) of an existing `out/` build. See the [Next.js static export guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) for the supported Pages setup.
