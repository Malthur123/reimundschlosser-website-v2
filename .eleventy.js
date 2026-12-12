// Eleventy 3 config. Kept in CommonJS on purpose: Eleventy 3 supports it fully,
// and it keeps the setup simple. Requires Node 18+ (Netlify builds on Node 24, see netlify.toml).

// Self-hosted third-party files, copied from node_modules so the site loads nothing from
// outside CDNs (faster, no third-party tracking, nothing breaks if a CDN goes away).
// Update them with `npm update`.
const vendor = {
  // Fonts: Geist (variable), Geist Mono (variable), Instrument Serif — latin + latin-ext only
  "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2": "fonts/geist-latin.woff2",
  "node_modules/@fontsource-variable/geist/files/geist-latin-ext-wght-normal.woff2": "fonts/geist-latin-ext.woff2",
  "node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2": "fonts/geist-mono-latin.woff2",
  "node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-ext-wght-normal.woff2": "fonts/geist-mono-latin-ext.woff2",
  "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2": "fonts/instrument-serif-latin-italic.woff2",
  "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-ext-400-italic.woff2": "fonts/instrument-serif-latin-ext-italic.woff2",
  "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2": "fonts/instrument-serif-latin.woff2",
  // World map (homepage)
  "node_modules/jsvectormap/dist/jsvectormap.min.js": "vendor/jsvectormap/jsvectormap.min.js",
  "node_modules/jsvectormap/dist/jsvectormap.min.css": "vendor/jsvectormap/jsvectormap.min.css",
  "node_modules/jsvectormap/dist/maps/world.js": "vendor/jsvectormap/world.js",
};

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/favicon-32x32.png");
  eleventyConfig.addPassthroughCopy("src/favicon-16x16.png");
  eleventyConfig.addPassthroughCopy("src/apple-touch-icon.png");
  eleventyConfig.addPassthroughCopy(vendor);

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  });
  eleventyConfig.addCollection("portfolio", (api) => {
    return api.getFilteredByGlob("src/portfolio/*.njk").sort((a, b) => a.data.order - b.data.order);
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
