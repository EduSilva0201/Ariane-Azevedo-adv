
import { allowIndexing, siteUrl } from "./deployment.mjs";

export const dynamic = "force-static";

export default function sitemap() {
  if (!allowIndexing) return [];
  return ["/", "/privacidade/"].map((path) => ({ url: new URL(path, siteUrl).href }));
}
