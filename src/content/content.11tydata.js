// Shared settings for everything in src/content/.
// Vlogs get /vlogs/<slug>/, projects get /projects/<slug>/, case studies only appear on the home page.
// Anything marked draft: true is not published.

const typeOf = (path = "") =>
  path.includes("/vlogs/") ? "vlog" : path.includes("/projects/") ? "project" : "case";

export default {
  layout: "layouts/entry.njk",
  eleventyComputed: {
    entryType: (data) => typeOf(data.page.inputPath),
    permalink: (data) => {
      if (data.draft) return false;
      const type = typeOf(data.page.inputPath);
      if (type === "vlog") return `/vlogs/${data.page.fileSlug}/`;
      if (type === "project") return `/projects/${data.page.fileSlug}/`;
      return false;
    }
  }
};
