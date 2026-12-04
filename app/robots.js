
import { allowIndexing, siteUrl } from "./deployment.mjs";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(allowIndexing ? { sitemap: new URL("/sitemap.xml", siteUrl).href } : {}),
  };
}
