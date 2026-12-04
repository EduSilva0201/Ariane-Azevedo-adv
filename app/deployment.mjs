
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const allowIndexing =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  siteUrl?.protocol === "https:";

export const sharingImage = "/retratos/ariane-hero-editorial.jpg";
