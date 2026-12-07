/* Plain /sitemap route — serves the same sitemap XML as /sitemap.xml,
   so both URLs return 200. */

const SITE_URL = "https://kyekye-logistics-dave-da3c.vercel.app";

const XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${SITE_URL}/admin</loc><changefreq>monthly</changefreq><priority>0.3</priority></url>
  <url><loc>${SITE_URL}/customer</loc><changefreq>monthly</changefreq><priority>0.3</priority></url>
</urlset>`;

export function GET() {
  return new Response(XML, { headers: { "Content-Type": "application/xml" } });
}
