import type { MetadataRoute } from "next";
import { guidePages, images, products, site } from "./lib/site-data";

// The home page (its sections are anchors, not separate URLs) plus the two
// guide pages, which list each other as language versions.
const guidesUpdated = "2026-12-21";

const guideLanguages = {
  "en-MY": new URL(guidePages.en, site.url).toString(),
  "ms-MY": new URL(guidePages.ms, site.url).toString(),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        images.heroProduct,
        images.aboutRolls,
        ...products.flatMap((product) => (product.image ? [product.image] : [])),
      ].map((path) => new URL(path, site.url).toString()),
    },
    ...[guidePages.en, guidePages.ms].map((path) => ({
      url: new URL(path, site.url).toString(),
      lastModified: guidesUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: guideLanguages },
      images: [new URL(images.aboutRolls, site.url).toString()],
    })),
  ];
}
