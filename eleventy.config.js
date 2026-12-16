// Eleventy config for manishter.com.np
// Content lives in src/content/* (edited by hand or with Pages CMS) and is built into _site/.

const PLATFORMS = [
  ["youtube.com", "YouTube"], ["youtu.be", "YouTube"],
  ["instagram.com", "Instagram"], ["facebook.com", "Facebook"], ["fb.watch", "Facebook"],
  ["tiktok.com", "TikTok"]
];

const youtubeId = (url = "") => {
  const m = String(url).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : "";
};

const platformOf = (url = "", given = "") => {
  if (given) return given;
  const hit = PLATFORMS.find(([host]) => String(url).includes(host));
  return hit ? hit[1] : "Video";
};

const byOrder = (a, b) =>
  (a.data.order ?? 99) - (b.data.order ?? 99) || String(a.data.title).localeCompare(String(b.data.title));

import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.addWatchTarget("src/assets/");

  const live = (p) => !p.data.draft;
  eleventyConfig.addCollection("caseStudies", (api) =>
    api.getFilteredByGlob("src/content/case-studies/*.md").filter(live).sort(byOrder));
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").filter(live).sort(byOrder));
  eleventyConfig.addCollection("featuredProjects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").filter((p) => live(p) && p.data.featured).sort(byOrder));
  eleventyConfig.addCollection("vlogs", (api) =>
    api.getFilteredByGlob("src/content/vlogs/*.md").filter(live).sort((a, b) => b.date - a.date));

  eleventyConfig.addFilter("youtubeId", youtubeId);
  eleventyConfig.addFilter("platformOf", platformOf);
  eleventyConfig.addFilter("vlogThumb", (d = {}) => {
    if (d.thumbnail) return d.thumbnail;
    const id = youtubeId(d.video_url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
  });
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("absUrl", function (path = "") {
    const base = this.ctx?.site?.url || "";
    return /^https?:\/\//.test(path) ? path : base + (String(path).startsWith("/") ? "" : "/") + path;
  });
  eleventyConfig.addFilter("jsonld", (obj) =>
    JSON.stringify(obj).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026"));
  eleventyConfig.addFilter("head", (arr = [], n = 3) => (Array.isArray(arr) ? arr.slice(0, n) : []));
  eleventyConfig.addFilter("excludeUrl", (arr = [], url = "") => arr.filter((p) => p.url !== url));
  eleventyConfig.addFilter("initials", (s = "") =>
    String(s).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(""));
  eleventyConfig.addFilter("handle", (url = "", kind = "") => {
    const seg = String(url).replace(/\/+$/, "").split("/").pop();
    return kind === "linkedin" ? `in/${seg}` : kind === "instagram" ? `@${seg}` : `/${seg}`;
  });
  eleventyConfig.addFilter("platforms", (vlogs = []) =>
    [...new Set(vlogs.map((v) => platformOf(v.data.video_url, v.data.platform)))]);

  return {
    // On manishter.github.io/portfolio/ the workflow sets PATH_PREFIX=/portfolio/ so every
    // root link (/assets/..., /projects/...) is rewritten to work there. With the custom
    // domain (manishter.com.np) it is empty and links stay at the root.
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false
  };
}
