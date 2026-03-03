const STRAPI_API_URL =
  import.meta.env.STRAPI_API_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = import.meta.env.STRAPI_API_TOKEN || "";

export interface StrapiPost {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  cover?: {
    url: string;
    alternativeText: string | null;
  };
}

interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export async function strapiGet<T>(path: string): Promise<T> {
  const url = `${STRAPI_API_URL}/api${path}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${STRAPI_API_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Strapi error ${res.status}: ${url}`);
  }

  return res.json() as Promise<T>;
}

export async function getAllPosts(): Promise<StrapiPost[]> {
  try {
    const response = await strapiGet<StrapiResponse<StrapiPost[]>>(
      "/articles?sort=publishedAt:desc&populate=cover",
    );
    return response.data;
  } catch {
    return [];
  }
}

export async function getPostBySlug(
  slug: string,
): Promise<StrapiPost | null> {
  try {
    const response = await strapiGet<StrapiResponse<StrapiPost[]>>(
      `/articles?filters[slug][$eq]=${slug}&populate=cover`,
    );
    return response.data[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const response = await strapiGet<StrapiResponse<StrapiPost[]>>(
      "/articles?fields[0]=slug",
    );
    return response.data.map((post) => post.slug);
  } catch {
    return [];
  }
}

export function getStrapiImageUrl(url: string | undefined): string {
  if (!url) return "/favicon.svg";
  if (url.startsWith("http")) return url;
  return `${STRAPI_API_URL}${url}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
