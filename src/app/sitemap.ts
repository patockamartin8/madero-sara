import type { MetadataRoute } from "next";
import { maderotherapyPath, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return ["", maderotherapyPath].map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }));
}
