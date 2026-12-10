/**
 * Editorial copy for the server-rendered hubs (intro, how-to steps, FAQs).
 * Keyed by "<kind>/<slug>". Filled in Phase 5.
 */
export const hubContent = {};

export function getHubContent(kind, slug) {
  return hubContent[`${kind}/${slug}`] || {};
}
