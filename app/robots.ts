import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/mail";

// bots that copy websites to train AI models: they crawl thousands of pages and bring no visitors
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "Amazonbot",
  "Google-Extended",
  "Applebot-Extended",
  "cohere-ai",
  "Diffbot",
  "omgili",
  "ImagesiftBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: TRAINING_BOTS, disallow: "/" },
      {
        userAgent: "*",
        allow: "/",
        // search filters and page numbers create endless variants of the same lists
        disallow: ["/api/", "/unsubscribe", "/*?", "/meps/*/votes/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
