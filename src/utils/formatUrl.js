export function formatUrl(url, type) {
  if (!url?.trim()) return "";

  const trimmed = url.trim();

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (type === "github") {
    const username = trimmed.replace(/^@/, "").replace(/^github\.com\//i, "");
    return `https://github.com/${username}`;
  }

  if (type === "linkedin") {
    if (/linkedin\.com/i.test(trimmed)) {
      return `https://${trimmed.replace(/^https?:\/\//i, "")}`;
    }
    const slug = trimmed.replace(/^@/, "").replace(/^in\//i, "");
    return `https://linkedin.com/in/${slug}`;
  }

  return `https://${trimmed}`;
}

export function getLinkLabel(url, type) {
  if (!url?.trim()) return "";

  const formatted = formatUrl(url, type);

  if (type === "github") {
    const match = formatted.match(/github\.com\/([^/?#]+)/i);
    return match ? `github.com/${match[1]}` : formatted;
  }

  if (type === "linkedin") {
    const match = formatted.match(/linkedin\.com\/in\/([^/?#]+)/i);
    return match ? `linkedin.com/in/${match[1]}` : formatted;
  }

  return formatted;
}
