
import { readFile } from "node:fs/promises";
import path from "node:path";
import defaults from "./site-defaults.json" with { type: "json" };
import { defenseArticles } from "./defense-articles.mjs";

export const adminEnabled = process.env.SITE_ADMIN_ENABLED === "1";
export const dataDir = path.resolve(process.env.SITE_DATA_DIR || ".site-data");
export const mediaDir = path.join(dataDir, "images");
export const contentFile = path.join(dataDir, "published.json");
export const imageKeys = Object.keys(defaults.images);

export async function getPublishedContent() {
  if (adminEnabled) {
    try {
      const published = JSON.parse(await readFile(contentFile, "utf8"));
      const { text, faq } = published.content;
      if (!text["area-militar"]) {
        const criminal = text["area-criminal"];
        const updatedCriminal = defaults.text["area-criminal"];
        criminal["h3-1"] = updatedCriminal["h3-1"];
        criminal["p-1"] = updatedCriminal["p-1"];
        delete criminal["h4-2"];
        delete criminal["li-5"];
        text["area-militar"] = defaults.text["area-militar"];
      }
      if (faq.length < defaults.faq.length) {
        published.content.faq = [...faq, ...defaults.faq.slice(faq.length)];
      }
      published.content.articles ??= defenseArticles;
      return published;
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  return { revision: "initial", publishedAt: null, content: { ...defaults, articles: defenseArticles } };
}
