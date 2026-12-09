import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllPublishedLocationPaths } from "@/lib/locations";
import { getAllPublishedModelPaths } from "@/lib/models";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/how-it-works`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...[
      "/sell-my-jaguar-xe-ingenium-timing-chain",
      "/sell-my-jaguar-f-pace-timing-chain",
    ].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const locationRoutes: MetadataRoute.Sitemap =
    getAllPublishedLocationPaths().map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: path.split("/").filter(Boolean).length === 1 ? 0.85 : 0.7,
    }));

  const modelRoutes: MetadataRoute.Sitemap = getAllPublishedModelPaths().map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...locationRoutes, ...modelRoutes, ...blogRoutes];
}
