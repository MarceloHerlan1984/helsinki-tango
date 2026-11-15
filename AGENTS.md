# Project rules
- The sitemap generator queries published Sanity content without CDN caching and filters dynamic entries by their end dates, matching the public listings; this prevents expired or stale events returning on subsequent builds.
- Rental hourly rates are shared from the English rental data module by both languages, FAQs and structured data to prevent price drift.