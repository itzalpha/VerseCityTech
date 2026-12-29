# Verse Hub Blog — installation and maintenance

This is a standalone static blog for VerseCity Technology, intended for:

https://www.versecitytech.city/blog/hub/

## Install in your Windows project

1. Back up your existing blog/hub directory (especially the old index.html and original article files).
2. Extract the ZIP. Copy the **contents** of the extracted hub folder to:
   C:\Users\DELL\AndroidStartupProjects\0001 Vercel 0001\VerseCityWeb\blog\hub\
   Make sure index.html is directly inside blog/hub, not blog/hub/hub.
3. Open index.html in a browser to preview locally. No npm, backend, build command or external fonts are needed.
4. Deploy the updated project through your existing Vercel workflow. Do not replace the existing website root.
5. Check the live directory and all article URLs.

## Directory structure

    hub/
      index.html                   Main, searchable article directory
      sitemap.xml                  Blog-only sitemap (7 URLs)
      css/
        style.css                  Shared styling and responsive layout
        <article-slug>.css         Individual article styles
      html/
        <article-slug>.html        Full article content and SEO metadata
      assets/
        shared/                    Official app logos
        <article-slug>/
          cover.webp               Local article image
      js/
        main.js                    Search, category filters, menu, copy link
      templates/
        article-template.html.txt  Copyable article starter
        index-card.html.txt        Copyable directory card
      README.md
      ASSET-SOURCES.md

## Add a new article manually

1. Choose a meaningful lowercase slug with hyphens, e.g. coupon-marketing-for-restaurants.
2. Duplicate templates/article-template.html.txt into html/coupon-marketing-for-restaurants.html. Replace every REPLACE placeholder, including article title, descriptions, slug, structured data, image alt text and category. Use exactly one H1 and meaningful H2/H3 headings. Keep table-of-contents links and IDs in sync.
3. Create css/coupon-marketing-for-restaurants.css. Start by copying an existing article's individual CSS. Shared styling is already provided by style.css.
4. Create assets/coupon-marketing-for-restaurants/cover.webp. Recommended source dimensions are 1440 × 810 (16:9); compress the file and keep alt text descriptive. Update the image's width, height and SEO image dimensions if using a different size. Any other section images belong in the same asset folder.
5. Copy templates/index-card.html.txt into the post-grid container with id="posts" in index.html. Replace all placeholders. Keep the category exactly the same as the corresponding filter in the index. Add a new filter button only if you need a new category.
6. Update the ItemList in the index's JSON-LD with the new article URL and position and update the initial article count. Search and category filtering automatically include newly inserted cards; there is no JavaScript file to update.
7. Add the new absolute article URL to sitemap.xml:
   <url><loc>https://www.versecitytech.city/blog/hub/html/coupon-marketing-for-restaurants.html</loc></url>
8. Add meaningful internal links from relevant older posts to the new article and vice versa. Check all URLs, mobile layout and the canonical URL before publishing. If you use publication dates, include the real dates consistently in visible article content and JSON-LD (datePublished/dateModified). The starter articles omit dates until you actually publish them. Read times are estimates.
9. Repeat for additional posts.

## SEO launch checklist

- Each complete article has a unique title, meta description, H1, self-referencing canonical URL, Open Graph/Twitter metadata, BlogPosting and BreadcrumbList JSON-LD.
- The index contains real HTML links and an ItemList; the content is readable without JavaScript. Filters are a convenience, not a prerequisite for access.
- Verify the URLs on the live domain after deployment. If Vercel rewrites clean URLs, choose one canonical URL format and update the sitemap and internal links to match the actual live addresses.
- In the Google Search Console property for your site, submit https://www.versecitytech.city/blog/hub/sitemap.xml. A sitemap does not guarantee indexing or any search position.
- If you maintain a root /robots.txt or sitemap index, add the blog sitemap URL to the existing configuration without replacing site-wide rules. Ensure live article and asset URLs are crawlable.
- Use Google's Rich Results Test and PageSpeed Insights on the live pages. Check Search Console indexing and query performance.
- Publish the original article on your site first. For Medium, set the canonical URL to the published original if republishing. For LinkedIn and Nairaland, consider adapted excerpts with a relevant link back to the original article.
- Avoid fabricated statistics, keyword stuffing and unsupported product claims. Review all content and product details before publication, especially Cash Points eligibility and promotional conditions.

## Editorial and migration notes

The directory and sitemap currently publish only six completed articles: the successful coupon strategy, effective coupon offer methods, complete coupon marketing guide, sales-and-revenue guide, complete sales promotion guide, and cashback marketing guide. The six remaining editorial draft HTML pages, CSS and assets have been preserved for future editing, but these drafts are not listed in the index or sitemap, are excluded from related-article cards, and carry noindex,follow metadata. Do not remove the noindex restriction or add a draft to the directory and sitemap until it is complete. The sales-and-revenue article was reconstructed from the detailed prior draft outline, figures and sources; its exact prior wording was unavailable. The sales promotion guide is the latest featured pillar article; its cover reuses an existing illustrative photograph.

The attached older index listed nine different guides whose full article files were not supplied. This package does not delete them from your existing project, but the new index does not link to those missing pages. If you already have those files, preserve them. Only add cards for finished articles (then update metadata, article count and sitemap). If changing existing public URLs, preserve the old URL or configure a 301 redirect to the genuinely equivalent new article. Do not redirect unrelated articles.

Brand and application links use the supplied company information. The design uses the blue Verse Hub branding visible in the supplied index; cover photos are illustrative and not assumed to depict Nigeria. Exact source endpoints are documented in ASSET-SOURCES.md. Add your own locally relevant photography if available.

Reference documentation:
- https://developers.google.com/search/docs/crawling-indexing/canonicalization
- https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap


## Complete guide URL migration

The third article now uses html/coupon-marketing-in-nigeria-complete-guide.html. The old html/promo-coupon-marketing-meaning-types-benefits-and-examples.html forwards to the new page to preserve existing bookmarks. The sitemap and all directory cards use the new canonical URL. If the previous address was deployed publicly, you can configure a permanent 301 redirect in your existing Vercel project, without overwriting unrelated rules; the included forwarding page provides a static fallback.

## Cashback marketing guide

The sixth completed article uses html/cashback-marketing-in-nigeria.html, css/cashback-marketing-in-nigeria.css and assets/cashback-marketing-in-nigeria/cover.webp. It contains the full revised article, including OPay and Moniepoint examples and linked references. The homepage, ItemList, related cards and sitemap include it. The earlier sales promotion guide remains featured.
