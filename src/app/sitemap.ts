import type { MetadataRoute } from "next";

import { getPublicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", getPublicEnv().NEXT_PUBLIC_SITE_URL).href }];
}
