import "server-only";

import { cache } from "react";
import sanitizeHtml from "sanitize-html";

const allowedTags = [
  ...new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "img",
    "figure",
    "figcaption",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "iframe",
  ]),
];

const sanitizeOptions = {
  allowedTags,
  allowedIframeHostnames: [
    "youtube.com",
    "www.youtube.com",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel", "title"],
    h1: ["id"],
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
    h5: ["id"],
    h6: ["id"],
    img: [
      "src",
      "alt",
      "title",
      "width",
      "height",
      "loading",
      "referrerpolicy",
    ],
    iframe: [
      "src",
      "title",
      "width",
      "height",
      "allow",
      "allowfullscreen",
      "loading",
      "referrerpolicy",
    ],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  transformTags: {
    a: sanitizeHtml.simpleTransform(
      "a",
      { target: "_blank", rel: "noopener noreferrer" },
      true,
    ),
    img: (tagName, attributes) => ({
      tagName,
      attribs: {
        ...attributes,
        loading: "lazy",
        referrerpolicy: "no-referrer",
      },
    }),
  },
};

function getApiConfig() {
  const apiUrl = process.env.RANKONPILOT_API_URL?.trim();
  const endpoint = process.env.RANKONPILOT_BLOG_ENDPOINT?.trim();
  const apiKey = process.env.RANKONPILOT_API_KEY?.trim();
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL?.trim();

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error("RankOnPilot blog API environment variables are missing.");
  }

  let base;
  let website;
  let endpointUrl;
  try {
    base = new URL(apiUrl);
    website = new URL(websiteUrl);
    endpointUrl = new URL(endpoint, base);
  } catch {
    throw new Error("RankOnPilot blog API URLs are invalid.");
  }

  if (
    !["http:", "https:"].includes(base.protocol) ||
    !["http:", "https:"].includes(website.protocol) ||
    !["http:", "https:"].includes(endpointUrl.protocol)
  ) {
    throw new Error("RankOnPilot blog API URLs must use HTTP or HTTPS.");
  }

  endpointUrl.searchParams.set("websiteUrl", websiteUrl);
  // endpointUrl.searchParams.set("limit", "100");

  return {
    endpointUrl,
    apiKey,
    websiteOrigin: website.origin,
  };
}

function extractPosts(payload, depth = 0) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (!payload || typeof payload !== "object" || depth > 3) {
    return null;
  }

  for (const key of ["blogs", "posts", "articles", "items", "results"]) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  if (typeof payload.slug === "string" || typeof payload.path === "string") {
    return [payload];
  }

  return extractPosts(
    payload.data ?? payload.result ?? payload.article ?? payload.blog ?? payload.post,
    depth + 1,
  );
}

function firstString(...values) {
  return (
    values.find((value) => typeof value === "string" && value.trim())?.trim() ??
    ""
  );
}

function getImageDimension(value, fallback) {
  const dimension = Number(value);
  return Number.isFinite(dimension) && dimension > 0
    ? Math.max(1, Math.round(dimension))
    : fallback;
}

function getImageUrl(value) {
  let source = "";
  if (typeof value === "string") {
    source = value.trim();
  } else if (value && typeof value === "object") {
    source = firstString(
      value.url,
      value.src,
      value.secureUrl,
      value.secure_url,
      value.imageUrl,
      value.image_url,
      value.publicUrl,
      value.public_url,
    );
    if (!source) {
      return getImageUrl(value.image ?? value.asset ?? value.file);
    }
  }

  if (source.startsWith("//")) {
    source = `https:${source}`;
  }

  if (!source) {
    return "";
  }

  if (source.startsWith("/") && !source.startsWith("//")) {
    return source;
  }

  try {
    const url = new URL(source);
    if (url.protocol !== "https:" || url.username || url.password) {
      return "";
    }
    return url.toString();
  } catch {
    return "";
  }
}

function getDate(value) {
  if (!value) {
    return { date: "", dateTime: "" };
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return { date: "", dateTime: "" };
  }

  return {
    date: date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    dateTime: date.toISOString(),
  };
}

function getSections(sections) {
  if (!Array.isArray(sections)) {
    return [];
  }

  return sections
    .map((section) => {
      if (!section || typeof section !== "object") {
        return null;
      }

      const heading = firstString(section.heading, section.title, section.name);
      if (!heading) {
        return null;
      }

      const id =
        firstString(section.id, section.anchor) ||
        heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      return { id, heading };
    })
    .filter(Boolean);
}

function getBodyHeadings(html, declaredSections) {
  const usedIds = new Set();
  const headings = [];
  const bodyHtml = html.replace(
    /<(h[2-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi,
    (match, tagName, attributes, contents) => {
      const heading = sanitizeHtml(contents, {
        allowedTags: [],
        allowedAttributes: {},
      }).trim();
      if (!heading) {
        return match;
      }

      const declared = declaredSections.find(
        (section) =>
          section.heading.toLowerCase() === heading.toLowerCase() ||
          section.id === attributes.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1],
      );
      const existingId = attributes.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1];
      const baseId =
        (declared?.id || existingId || heading)
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "-")
          .replace(/^-+|-+$/g, "") || `section-${headings.length + 1}`;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      headings.push({ id, heading });

      const cleanAttributes = attributes.replace(
        /\s+id\s*=\s*(["'])[^"']*\1/i,
        "",
      );
      return `<${tagName}${cleanAttributes} id="${id}">${contents}</${tagName}>`;
    },
  );

  return { bodyHtml, headings };
}

function getReadTime(value, html, excerpt) {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return `${Math.ceil(value)} min read`;
  }

  const text = sanitizeHtml(html || excerpt, {
    allowedTags: [],
    allowedAttributes: {},
  });
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 220))} min read`;
}

function getFaqs(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((faq) => {
      if (!faq || typeof faq !== "object") {
        return null;
      }

      const question = sanitizeHtml(firstString(faq.question), {
        allowedTags: [],
        allowedAttributes: {},
      });
      const answer = sanitizeHtml(firstString(faq.answer), {
        allowedTags: [],
        allowedAttributes: {},
      });

      return question && answer ? { question, answer } : null;
    })
    .filter(Boolean);
}

function normalizePost(record, websiteOrigin) {
  if (!record || typeof record !== "object") {
    return null;
  }

  const rawWebsiteUrl =
    record.websiteUrl ??
    record.website_url ??
    record.website?.url ??
    record.siteUrl ??
    record.site_url ??
    record.site?.url ??
    (typeof record.website === "string" ? record.website : "");

  if (rawWebsiteUrl) {
    try {
      if (new URL(rawWebsiteUrl).origin !== websiteOrigin) {
        return null;
      }
    } catch {
      return null;
    }
  }

  const status = firstString(record.status, record.state).toLowerCase();
  if (status && status !== "published") {
    return null;
  }
  if (record.published === false || record.isPublished === false) {
    return null;
  }

  const slug = firstString(record.slug, record.path).replace(/^\/+|\/+$/g, "");
  const title = firstString(record.title, record.name);
  if (!/^[a-z0-9][a-z0-9_-]{0,199}$/i.test(slug) || !title) {
    return null;
  }

  const rawHtml = firstString(
    record.bodyHtml,
    record.body_html,
    record.contentHtml,
    record.content_html,
    record.html,
    record.content,
    record.body,
  );
  const declaredSections = getSections(
    record.sections ?? record.tableOfContents,
  );
  const { bodyHtml: htmlWithHeadingIds, headings } = getBodyHeadings(
    rawHtml,
    declaredSections,
  );
  const bodyHtml = sanitizeHtml(htmlWithHeadingIds, sanitizeOptions);
  const rawExcerpt = firstString(
    record.excerpt,
    record.metaDescription,
    record.meta_description,
    record.description,
  );
  const excerpt =
    sanitizeHtml(rawExcerpt, { allowedTags: [], allowedAttributes: {} }) ||
    sanitizeHtml(rawHtml, { allowedTags: [], allowedAttributes: {} })
      .trim()
      .slice(0, 220);
  const publishedAt =
    record.dateTime ??
    record.publishedAt ??
    record.published_at ??
    record.createdAt ??
    record.created_at;
  const { date, dateTime } = getDate(publishedAt);
  const image = getImageUrl(
    record.image ??
      record.imageUrl ??
      record.image_url ??
      record.featuredImage ??
      record.featured_image ??
      record.featuredImageUrl ??
      record.featured_image_url ??
      record.coverImage ??
      record.cover_image ??
      record.coverImageUrl ??
      record.cover_image_url,
  );
  const rawCategory =
    record.category ?? record.categoryName ?? record.category_name;
  const category = Array.isArray(rawCategory)
    ? rawCategory.filter((item) => typeof item === "string").join(", ")
    : firstString(rawCategory) || "Leafio";

  return {
    id: firstString(record.id, record._id, slug),
    slug,
    title,
    excerpt,
    date,
    dateTime,
    readTime: getReadTime(
      record.readTime ?? record.read_time ?? record.readingTime,
      rawHtml,
      excerpt,
    ),
    category,
    image,
    imageAlt: firstString(record.imageAlt, record.image_alt, title),
    imageWidth: getImageDimension(
      record.imageWidth ?? record.image_width,
      1200,
    ),
    imageHeight: getImageDimension(
      record.imageHeight ?? record.image_height,
      800,
    ),
    sections: headings.length ? headings : declaredSections,
    faqs: getFaqs(record.faq),
    bodyHtml,
  };
}

export async function getBlogPosts() {
  const { endpointUrl, apiKey, websiteOrigin } =
    getApiConfig();

  const allRecords = [];
  const seenSlugs = new Set();

  const limit = 100;
  let page = 1;

  while (true) {
    const requestUrl = new URL(endpointUrl);

    requestUrl.searchParams.set("page", String(page));
    requestUrl.searchParams.set("limit", String(limit));

    const response = await fetch(requestUrl.toString(), {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "x-api-key": apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(
        `RankOnPilot API returned HTTP ${response.status} on page ${page}.`
      );
    }

    const payload = await response.json();

    const records = extractPosts(payload);

    if (!records) {
      throw new Error(
        "RankOnPilot API response did not contain an article list."
      );
    }

    if (records.length === 0) {
      break;
    }

    let newRecords = 0;

    for (const record of records) {
      if (!record || typeof record !== "object") {
        continue;
      }

      const uniqueKey = firstString(
        record.slug,
        record.path,
        record.id,
        record._id
      );

      if (!uniqueKey || seenSlugs.has(uniqueKey)) {
        continue;
      }

      seenSlugs.add(uniqueKey);
      allRecords.push(record);
      newRecords++;
    }

    // Prevent endless requests if API ignores page parameter
    if (newRecords === 0) {
      break;
    }

    const pagination =
      payload?.pagination ??
      payload?.data?.pagination ??
      payload?.meta ??
      payload?.data?.meta ??
      {};

    const totalPages = Number(
      pagination.totalPages ?? payload?.totalPages
    );

    const hasMore =
      pagination.hasMore ?? payload?.hasMore;

    if (
      Number.isFinite(totalPages) &&
      totalPages > 0 &&
      page >= totalPages
    ) {
      break;
    }

    if (hasMore === false) {
      break;
    }

    page++;
  }

  const posts = allRecords
    .map((record) => normalizePost(record, websiteOrigin))
    .filter(Boolean)
    .sort(
      (a, b) =>
        (Date.parse(b.dateTime) || 0) -
        (Date.parse(a.dateTime) || 0)
    );

  return posts;
}

export const getBlogPostBySlug = cache(async function getBlogPostBySlug(slug) {
  const { endpointUrl, apiKey, websiteOrigin } = getApiConfig();
  const requestUrl = new URL(endpointUrl);
  requestUrl.searchParams.set("slug", slug);

  const response = await fetch(requestUrl.toString(), {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "x-api-key": apiKey,
    },
  });

  if (!response.ok) {
    throw new Error(
      `RankOnPilot API returned HTTP ${response.status} for article ${slug}.`,
    );
  }

  const payload = await response.json();
  const records = extractPosts(payload);
  if (!records) {
    throw new Error(
      "RankOnPilot API response did not contain an article.",
    );
  }

  const record = records.find(
    (item) =>
      item &&
      typeof item === "object" &&
      firstString(item.slug, item.path).replace(/^\/+|\/+$/g, "") === slug,
  );

  return record ? normalizePost(record, websiteOrigin) : null;
});

export function getBlogPost(posts, slug) {
  return posts.find((post) => post.slug === slug);
}

export function getBlogPostSummary(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    dateTime: post.dateTime,
    readTime: post.readTime,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    imageWidth: post.imageWidth,
    imageHeight: post.imageHeight,
  };
}
