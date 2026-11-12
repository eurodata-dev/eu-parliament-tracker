// links that come from third-party data: only plain https, nothing like javascript:
export function safeUrl(url: string | null | undefined) {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

// JSON for <script type="application/ld+json">: escape "<" so data can't close the tag
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
