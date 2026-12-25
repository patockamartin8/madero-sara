import type { MetadataRoute } from "next";
import { servicePages, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = ["", ...Object.values(servicePages).map((page) => page.path)];
    return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }));
}
