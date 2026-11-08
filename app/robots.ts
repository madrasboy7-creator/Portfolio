import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const portfolioUrl = process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://yourdomain.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/dashboard", "/api/"],
      },
    ],
    sitemap: `${portfolioUrl}/sitemap.xml`,
  };
}

