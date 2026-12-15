# Search and image retrieval

Read when exact identity or image provenance is difficult to establish, or when a machine-readable proposal is requested. For concrete tools, search entry points and routes, see [tools and sources](tools-and-sources.md).

## Search ladder and evidence

- Identifier first: quoted exact code, code without separators, brand plus code, style/color combinations, and manufacturer reference (MPN). Keep retailer-specific SKUs and GTIN distinct from model-level references; inspect which level a code identifies.
- Text fingerprint: brand + category + rare visible detail + color; translate to the retailer's market vocabulary (e.g. overshirt / sobrecamisa, quarter zip / media cremallera). Try year/season only if supported. Use site/domain filters, alternate regional sites, outlet searches and archived catalog pages; inspect the content and capture dates for archives. Search image indexes for candidate pages, not proof.
- On actual product pages inspect selected color, variant-specific URLs, public structured data (JSON-LD Product, ProductGroup, hasVariant, sku, mpn, gtin, color, image), visible article references and gallery. ProductGroup identifies a family, not necessarily a particular color. OG image, search thumbnails and first gallery image can represent a default variant; compare actual pixels. Do not use snippets alone as evidence.
- Product codes are strongest when transcribed from the item and independently matched to reliable source content. Generic logos, common color and similar silhouette alone never establish an exact match. Duplicate catalog photos across shops may trace to the same supplier. Discontinued goods can have model confirmation but no clean image; report separately.
- Google Lens or equivalent may find visual matches, including similar rather than exact products. Use only a genuinely available image-input tool with authorized upload; otherwise use descriptive image queries and manual visual comparison. Never imply that a reverse-image search was performed when only text search was used.

## Recover the best permitted image

Inspect the gallery for front, back and detail views of the selected variant. Look for public original URLs in image links, src/srcset, product image metadata or accessible gallery controls. Follow the actual source URL rather than guessing query parameters or removing signatures. Prefer the largest confirmed useful rendition without unnecessary upscaling; prioritize complete garment, correct color, neutral background and no model. A legitimate catalog image with a model is an acceptable labeled fallback. Record the source page even if the asset lives on a CDN.

Where tools permit, open or fetch the direct URL, follow permitted redirects, confirm the response is an actual supported image (not an HTML error, placeholder or login page), inspect dimensions and visual content, and record the actual URL and date. A HEAD request or a filename alone cannot establish image content. If access expires, preserve the product page and say the link may expire. For local download use the application's normal image import; check current limits in docs/DATA_MODEL.md and implementation. Do not bypass anti-bot controls, download private media, strip watermarks, hotlink as permanent storage or publish copyrighted assets without permission. If no verified direct link is available, provide the product page and instructions to select the correct image manually.

## Optional JSON proposal

Return a single object per garment if requested; use null for unknowns and empty arrays for absent evidence. This is a review payload, not a migration or a database record. Example shape (all values illustrative, no real product implied):

```json
{
  "status": "probable",
  "owner_confirmation": "pending",
  "brand": null,
  "model": null,
  "style_code": null,
  "colorway": null,
  "color_code": null,
  "sku": null,
  "gtin": null,
  "size": null,
  "description": null,
  "image": {
    "origin": "unknown",
    "product_page_url": null,
    "direct_url": null,
    "verified": false,
    "width": null,
    "height": null,
    "retrieved_on": null
  },
  "evidence": [],
  "conflicts": [],
  "next_step": null
}
```

Allowed status: confirmed, probable, similar_only, not_found. Owner confirmation: not_required, pending, accepted, rejected; acceptance means the owner selected the candidate, not independently verified identity or authorized an import. Record the selected candidate/source and any unresolved identifiers; never invent missing fields. Origin: brand, retailer, resale, unknown. Evidence entries contain a source URL when external, the observed detail, and whether it supports or contradicts the match. Do not set verified true unless the direct image was actually inspected and depicts the candidate variant; identity confidence is a separate field. Dates use ISO YYYY-MM-DD. For similar_only do not label an image as a verified replacement for the user's item. Even if the owner accepts a lookalike for visual purposes, preserve its similar-only identity and separate explicit import approval. For confirmed without image use null direct_url and false verified.

## Method references

- [Google Search: Product variant structured data](https://developers.google.com/search/docs/appearance/structured-data/product-variants) — distinguish product family from variant identifiers and image metadata.
- [Google Search: Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) — available product image, identifier and color fields.
- [Google Search Help: Search with an image](https://support.google.com/websearch/answer/1325808) — visual search capabilities; not evidence of automatic agent access.
- [Google Search Help: Refine searches](https://support.google.com/websearch/answer/2466433) — exact terms and domain filters.
