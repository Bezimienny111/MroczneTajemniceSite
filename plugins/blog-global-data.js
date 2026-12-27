/**
 * Plugin that reads blog/newsy markdown files and exposes their
 * metadata via globalData so the homepage can list latest posts.
 * Also parses plugin catalog data from posts tagged "Pluginy".
 */
const fs = require("fs");
const path = require("path");

function shortenDescription(text, limit) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  const end = clean.lastIndexOf(" ", limit - 1);
  if (end < 0) return clean.split(" ")[0];
  const preview = clean.slice(0, end);
  const sentence = preview.match(/^.*[.!?](?=\s|$)/)?.[0];
  if (sentence && sentence.length >= limit / 2) return sentence;
  return preview.replace(/\s+(?:a|i|o|w|z|od|do|na|oraz|ale|że)$/i, "")
    .replace(/[\s,.:;!?–—-]+$/, "") + "…";
}

function parseFrontMatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    // strip quotes
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    fm[key] = val;
  }
  return fm;
}

/**
 * Parse plugin sections from a blog post's raw content.
 * Each ## heading is treated as a separate plugin entry.
 */
function parsePluginSections(rawContent, permalink, postTitle, postDate) {
  // Normalize line endings (Windows \r\n → \n)
  const body = rawContent
    .replace(/^---[\s\S]*?---/, "")
    .replace(/\r\n/g, "\n")
    .trim();

  // Split on ## headings (level 2 only)
  const sectionRegex = /^## (.+)$/gm;
  const headings = [];
  let m;
  while ((m = sectionRegex.exec(body)) !== null) {
    headings.push({
      title: m[1].trim(),
      start: m.index,
      headEnd: m.index + m[0].length,
    });
  }

  const plugins = [];
  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    const sectionContent = body
      .slice(
        h.headEnd,
        i + 1 < headings.length ? headings[i + 1].start : undefined,
      )
      .trim();

    // Extract plugin name — strip leading number + dot (e.g. "1. zUtilities" → "zUtilities")
    const nameMatch = h.title.match(/^\d+\.\s*(.+)$/);
    const rawName = nameMatch ? nameMatch[1].trim() : h.title;
    // Also strip "Eksperymentalny plugin " prefix etc. — keep full name for display
    const name = rawName;

    // Skip non-plugin sections (e.g. table of contents, intros)
    // A plugin section should have at least some text content
    if (sectionContent.length < 20) continue;

    // Extract description — first paragraph(s) of plain text before first <div
    const descParts = sectionContent.split(/\n\n/);
    let description = "";
    for (const part of descParts) {
      const trimmed = part.trim();
      if (
        trimmed.startsWith("<div") ||
        trimmed.startsWith(":::") ||
        trimmed.startsWith("---")
      )
        break;
      if (!trimmed) continue;
      // Strip markdown/HTML tags for clean text
      const clean = trimmed
        .replace(/<[^>]+>/g, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[#`_]/g, "")
        .trim();
      if (clean) {
        description += (description ? " " : "") + clean;
      }
    }
    description = shortenDescription(description, 300);

    // Extract source URL (from blog-note with 📥)
    let sourceUrl = "";
    let sourceLabel = "";
    const sourceMatch = sectionContent.match(
      /📥 Źródło:.*?<a\s+href="([^"]+)"[^>]*>([^<]+)<\/a>/,
    );
    if (sourceMatch) {
      sourceUrl = sourceMatch[1];
      sourceLabel = sourceMatch[2].trim();
    }

    // Extract screenshots from screenshot-gallery
    const screenshots = [];
    const galleryMatch = sectionContent.match(
      /<div className="screenshot-gallery">([\s\S]*?)<\/div>/,
    );
    if (galleryMatch) {
      const imgRegex = /src="([^"]+)"/g;
      let imgMatch;
      while ((imgMatch = imgRegex.exec(galleryMatch[1])) !== null) {
        screenshots.push(imgMatch[1]);
      }
    }

    // Extract author quote if present
    let authorQuote = null;
    const quoteMatch = sectionContent.match(
      /<div className="interview-person">([^<]+)<\/div>\s*\n([\s\S]*?)\n<\/div>\s*\n<\/div>/,
    );
    if (quoteMatch) {
      const quoteAuthor = quoteMatch[1].trim();
      const quoteText = quoteMatch[2]
        .replace(/<[^>]+>/g, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\n- /g, "\n• ")
        .trim();
      if (quoteText.length > 0) {
        authorQuote = { author: quoteAuthor, text: quoteText.slice(0, 400) };
      }
    }

    plugins.push({
      name,
      description,
      sourceUrl,
      sourceLabel,
      screenshots,
      authorQuote,
      blogPostUrl: permalink,
      blogPostTitle: postTitle,
      blogPostDate: postDate,
    });
  }
  return plugins;
}

function readBlogDir(dir, routeBase) {
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
  const posts = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const fm = parseFrontMatter(raw);
    if (fm.draft === "true") continue;
    // Parse tags array from frontmatter
    const tagsMatch = fm.tags?.match(/\[(.*)\]/);
    const tags = tagsMatch ? tagsMatch[1].split(",").map((t) => t.trim()) : [];
    if (tags.includes("temp")) continue;
    const slug =
      fm.slug || file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.mdx?$/, "");
    const dateMatch = file.match(/^(\d{4}-\d{2}-\d{2})/);
    const dateStr = fm.date || (dateMatch ? dateMatch[1] : null);
    const d = dateStr ? new Date(dateStr) : new Date();
    const formattedDate = d.toLocaleDateString("pl-PL", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Extract description from content after front matter
    const body = raw.replace(/^---[\s\S]*?---/, "").trim();
    const truncIdx = body.indexOf("<!-- truncate -->");
    const descSource = truncIdx !== -1 ? body.slice(0, truncIdx) : body;
    const description = shortenDescription(
      fm.description ||
        descSource
          .replace(/<[^>]+>/g, " ")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .replace(/[#*_`\[\]]/g, ""),
      150,
    );

    posts.push({
      metadata: {
        title: fm.title || slug,
        permalink: `${routeBase}/${slug}`,
        formattedDate,
        description,
        date: d.toISOString(),
      },
    });
  }
  // Sort newest first
  posts.sort((a, b) => new Date(b.metadata.date) - new Date(a.metadata.date));
  return posts;
}

module.exports = function blogGlobalDataPlugin(context) {
  return {
    name: "blog-global-data",
    async contentLoaded({ actions }) {
      const { setGlobalData } = actions;
      const siteDir = context.siteDir;

      const defaultBlogPosts = readBlogDir(path.join(siteDir, "blog"), "/blog");
      const newsyBlogPosts = readBlogDir(path.join(siteDir, "newsy"), "/newsy");

      // Parse plugin catalog from posts tagged "Pluginy"
      const pluginCatalog = [];
      const newsyDir = path.join(siteDir, "newsy");
      const blogDir = path.join(siteDir, "blog");
      for (const dir of [newsyDir, blogDir]) {
        const routeBase = dir === newsyDir ? "/newsy" : "/blog";
        if (!fs.existsSync(dir)) continue;
        const files = fs
          .readdirSync(dir)
          .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
        for (const file of files) {
          const raw = fs.readFileSync(path.join(dir, file), "utf-8");
          const fm = parseFrontMatter(raw);
          if (fm.draft === "true") continue;
          const tagsMatch = fm.tags?.match(/\[(.*)\]/);
          const tags = tagsMatch
            ? tagsMatch[1].split(",").map((t) => t.trim())
            : [];
          if (!tags.includes("Pluginy")) continue;

          const slug =
            fm.slug ||
            file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.mdx?$/, "");
          const permalink = `${routeBase}/${slug}`;
          const dateMatch = file.match(/^(\d{4}-\d{2}-\d{2})/);
          const dateStr = fm.date || (dateMatch ? dateMatch[1] : null);
          const d = dateStr ? new Date(dateStr) : new Date();
          const formattedDate = d.toLocaleDateString("pl-PL", {
            year: "numeric",
            month: "long",
            day: "numeric",
          });

          const parsed = parsePluginSections(
            raw,
            permalink,
            fm.title || slug,
            formattedDate,
          );
          pluginCatalog.push(...parsed);
        }
      }

      setGlobalData({
        defaultBlogPosts,
        newsyBlogPosts,
        pluginCatalog,
      });
    },
  };
};
