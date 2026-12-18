import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin-access", "/control-panel-zymore", "/api/"],
      },
    ],
    sitemap: "https://www.zymore.tech/sitemap.xml",
    host: "https://www.zymore.tech",
  };
}
