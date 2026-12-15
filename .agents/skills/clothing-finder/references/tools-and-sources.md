# Search tools and source selection

Reference checked 2026-12-15 against public provider documentation. These are optional web workflows, not installed integrations or claims of runtime access. Prefer tools already available in the agent or user browser; do not install extensions, add paid APIs, create accounts or bypass provider restrictions. Do not repeat every search on every service.

## Choose a route by the available evidence

| Input or obstacle | First route | Escalation |
| --- | --- | --- |
| Readable article/style code | Exact text query + official brand catalog, verify color suffix | Country-specific catalogs, retailers, archives |
| EAN/UPC/GTIN on label or box | Verified by GS1 + quoted barcode search | Manufacturer or retailer matching variant; GS1 may only identify the code owner |
| Personal photo, brand, no code | Extract rare features; text/image search + Google Lens if authorized and available | Bing Visual Search; Yandex as a different index; ask for label or back view |
| Known model, missing color or picture | Inspect variant page, gallery and public product metadata | Retailer, regional store, historical catalog; trace a public candidate photo with TinEye |
| Delisted product | Exact references + outlet and resale listings | Wayback Machine with known URLs, old catalogs, image indexes |
| No useful matches | Try the most informative alternative crop, terminology or code | Present distinct candidates or ask for one decisive detail; stop rather than invent |

Search in Spanish and English, adding the original market language when useful. Treat provider rankings as discovery only, not confidence scores. Multiple engines may index the same catalog; compare underlying sources, not result count.

## Visual search: use the appropriate mechanism

| Service and entry point | Best use | Procedure and limits |
| --- | --- | --- |
| [Google Lens](https://lens.google.com/) | Product discovery from a different photo of the same item | Upload an authorized cropped garment photo or use a public image URL, isolate the garment and add brand/category/code terms where supported. Inspect exact and related results; a close result can still be a different variant. [Official desktop guide](https://support.google.com/websearch/answer/1325808/?co=GENIE.Platform%3DDesktop) |
| [Google Images](https://images.google.com/) | Text-based visual discovery | Search brand + code + color or unusual detail; inspect source pages. Use quotes, region and site filters where supported. [Search refinement](https://support.google.com/websearch/answer/2466433) |
| [Bing Visual Search](https://www.bing.com/visualsearch) | Alternate product and visually similar image index | Submit an authorized crop or public image URL where supported, then inspect pages and product results. [Microsoft guide](https://support.microsoft.com/en-us/bing/using-bing-visual-search) |
| [Yandex Images](https://yandex.com/images/) | Secondary visual discovery when primary indexes fail | Search an authorized image or text; inspect source page and variant. [Yandex image search documentation](https://yandex.ru/support/browser/en/search-and-browse/search-image) |
| [TinEye](https://tineye.com/) | Trace a candidate catalog photograph to other copies, source sites or larger versions | Use the public candidate image URL, compare exact/altered copies, sort by size or oldest where available. Different photos of the same shirt are generally not its target; earliest indexed copy is not necessarily the original copyright owner. [FAQ](https://tineye.com/faq/) and [how to use](https://tineye.com/how) |
| [Pinterest Lens](https://help.pinterest.com/en/article/pinterest-lens) | Low-priority leads for visually distinctive but unresolved items | Use only if available, without creating an account; follow pins back to actual product pages. Inspiration pins and AI restyles do not prove identity or original photography. |

### Actual access and privacy

- With ordinary web/image-search tools, run text-derived queries; do not claim a visual upload or reverse-image search happened. With a browser that supports file upload, use a selected service only with authorized access and personal-image transfer permission. If the agent cannot do that, give the owner the direct tool entry point and ask for the relevant result URL or screenshot only when it would help.
- Use one garment-only crop without faces, rooms, receipts, addresses, QR codes unrelated to the item or GPS metadata. Avoid publishing personal photos at public URLs merely to enable URL-based search. Prefer searching public catalog image URLs when tracing copies. Check provider privacy settings: [Google visual search media/history](https://support.google.com/websearch/answer/17028154?hl=en). Local preparation does not imply the external search itself is local.
- Do not use unofficial Lens endpoints, scraped sessions, hidden APIs or automation to evade access controls. Google Cloud [Vision Web Detection](https://docs.cloud.google.com/vision/docs/internet-detection) is a documented API for matching pages/images and web entities, not the consumer Lens UI; it has [usage pricing](https://cloud.google.com/vision/pricing) and requires a separately approved integration and credentials. It is not a dependency or default fallback. Local visual embeddings can rerank already retrieved candidates but cannot search the entire web without an external index; no need to build such infrastructure for this skill.

## Product and historical sources

1. Official manufacturer sites: search their own catalogs first, including regional versions, official outlet pages, and brand-operated resale/repair catalogs. E.g. [Patagonia Worn Wear](https://www.patagonia.com/worn-wear/) can expose historical lines, but old product links may now redirect to the homepage; treat a redirect or search snippet as unverified. Use item/article references and selected variant, not just model name. Regional names can differ.
2. Established retailers/distributors (e.g. Zalando, El Corte Inglés, retailer-specific sports/fashion stores relevant to the brand) and authorized outlets: verify whether they are selling directly or hosting third-party listings; do not assume authorization. Trace the photo's provenance independently from the retailer's identity.
3. [Verified by GS1](https://www.gs1.org/services/verified-by-gs1/): look up a legible GTIN/UPC/EAN, preserve leading zeros and verify that it is the product identifier, not a logistics/care code. The result can establish the code issuer even when product attributes are unavailable. [Available attributes](https://support.gs1.org/support/solutions/articles/43000734119-what-information-is-available-in-verified-by-gs1-) may include brand, description and image URL; verify those against the item. [GS1 validity guide](https://support.gs1.org/support/solutions/articles/43000734070/).
4. Resale platforms (e.g. Vinted, eBay, Wallapop): use visible tags and seller photos as leads for old collections. Listings may mislabel model, year or color; cross-check references. A seller photo is not a supplier photo. Do not sign in or contact sellers merely to research a garment.
5. [Wayback Machine](https://web.archive.org/): start with an actual previously found product or image URL, or brand catalog URL if known. Inspect a capture close to the purchase period and verify the captured selected variant; embedded images may be absent, from another date or redirected to live pages. Do not infer a missing image from the archived text. [Internet Archive guide](https://archivesupport.zendesk.com/hc/en-us/articles/360004651732-Using-The-Wayback-Machine).

## Extract genuine catalog images

- Inspect the selected variant's visible gallery and public structured data. [Google ProductGroup/Product variants](https://developers.google.com/search/docs/appearance/structured-data/product-variants) explains group versus variant IDs, variant links and properties. [Merchant listing data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) documents SKU, GTIN, image URLs and color. [MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) explains public srcset/picture renditions. Metadata is a lead, not proof: confirm the actual image is the requested colorway. Check explicit alias lists and selected variant on opened pages, not IDs inferred from URLs; older product links can resolve to a newer reference.
- If the page provides product-only and worn images, choose the clean front product-only view unless it obscures identity; keep actual source links. Follow advertised image URLs rather than guessing larger CDN URLs. Check content and dimensions when supported. When direct access fails, search by exact code in an image index, inspect a preview and open its actual source page; clearly label the original asset as unverified, and give the source page. Try another permitted retailer if the first is inaccessible.
- Prefer brand provenance, exact variant and clean photo over higher resolution. A copy on a retailer site may be authentic supplier imagery but cannot be attributed to the manufacturer without evidence.

## Practical query patterns (illustrative, not actual product claims)

- `"ARTICLE-CODE" brand`, `"ARTICLE-CODE" "COLOR-CODE"`, `"ARTICLE-CODE" site:brand-domain`.
- `brand category color distinctive-feature` and translated equivalents; add a year only if it is known or explicitly approximate.
- For a delisted model: `"ARTICLE-CODE" outlet`, `"ARTICLE-CODE" site:vinted.com`, known product URLs in the Wayback Machine, and reverse-search a public candidate image with TinEye.
- For uncertainty, show actual candidate images and source links with the few differences that matter (e.g. zip vs buttons, embroidered vs printed logo). Ask the owner which is theirs; preserve the distinction between owner confirmation and independently verified product identity.
