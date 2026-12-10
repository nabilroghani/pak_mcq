/** Shared Next.js metadata builder with canonical URL and social tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  ogType = "website",
  robots,
}) {
  // A title that already names the brand is used as-is, so "| PakLearners" is never added twice.
  const hasBrand = /PakLearners/i.test(title);
  const fullTitle = hasBrand ? title : `${title} | PakLearners`;
  const metadata = {
    title: hasBrand ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };

  if (robots) {
    metadata.robots = robots;
  }

  return metadata;
}

/** Metadata for exam-style pillar pages (/mcqs/:slug, /past-papers/:slug, etc.). */
export function buildExamPillarMetadata(exam, basePath, titleLabel, titleOverride) {
  return buildPageMetadata({
    title: titleOverride ?? exam.seoTitle ?? `${exam.name} ${titleLabel}`,
    description: exam.metaDescription ?? exam.description,
    path: `${basePath}/${exam.slug}`,
  });
}


/** Metadata for map-based topic pillars (/current-affairs/:slug, etc.). */
export function buildTopicPillarMetadata(item, basePath) {
  return buildPageMetadata({
    title: item.seoTitle ?? item.headline,
    description: item.metaDescription ?? item.description,
    path: `${basePath}/${item.slug}`,
  });
}
