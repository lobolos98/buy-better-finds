const COLLECTION_URL = 'https://www.ouferbodyjewelry.com/collections/best-sellers/products.json?limit=100';

function toNumber(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function makeAffiliateUrl(handle) {
  const productUrl = `https://www.ouferbodyjewelry.com/products/${encodeURIComponent(handle)}`;
  const trackingUrl = new URL('https://www.awin1.com/cread.php');
  trackingUrl.searchParams.set('awinmid', '91941');
  trackingUrl.searchParams.set('awinaffid', '3119041');
  trackingUrl.searchParams.set('ued', productUrl);
  trackingUrl.searchParams.set('platform', 'ma');
  return trackingUrl.toString();
}

export async function onRequestGet() {
  try {
    const response = await fetch(COLLECTION_URL, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'BuyBetterFinds-OUFER-Store/1.0'
      }
    });

    if (!response.ok) {
      return Response.json({ error: 'OUFER product collection is temporarily unavailable.' }, {
        status: 502,
        headers: { 'Cache-Control': 'public, max-age=60' }
      });
    }

    const payload = await response.json();
    const products = (Array.isArray(payload.products) ? payload.products : [])
      .filter((product) => product && product.handle && product.available !== false)
      .map((product) => {
        const variants = Array.isArray(product.variants) ? product.variants : [];
        const variantPrices = variants.map((variant) => toNumber(variant.price)).filter((price) => price !== null);
        const priceMin = toNumber(product.price_min) ?? (variantPrices.length ? Math.min(...variantPrices) : toNumber(variants[0]?.price));
        const priceMax = toNumber(product.price_max) ?? (variantPrices.length ? Math.max(...variantPrices) : priceMin);
        const compareAt = toNumber(product.compare_at_price_max) ?? toNumber(variants[0]?.compare_at_price);
        const rawImage = product.featured_image || product.image?.src || product.images?.[0]?.src || product.images?.[0];
        const image = typeof rawImage === 'string' ? rawImage : rawImage?.src;

        if (!image) return null;

        return {
          id: String(product.id),
          title: String(product.title || 'OUFER Body Jewelry'),
          image: image.startsWith('//') ? `https:${image}` : image,
          priceMin,
          priceMax,
          compareAt,
          affiliateUrl: makeAffiliateUrl(product.handle)
        };
      })
      .filter(Boolean)
      .slice(0, 24);

    return Response.json({ products, updatedAt: new Date().toISOString() }, {
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=1800, stale-while-revalidate=86400'
      }
    });
  } catch {
    return Response.json({ error: 'Unable to load OUFER best sellers right now.' }, {
      status: 503,
      headers: { 'Cache-Control': 'public, max-age=60' }
    });
  }
}
