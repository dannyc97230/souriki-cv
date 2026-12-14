const CATEGORY_SLUGS = {
  "随笔": "essays",
  "技术": "tech",
  "生活": "life",
};

function categorySlug(name) {
  return CATEGORY_SLUGS[name] || encodeURIComponent(name);
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // 所有文章（src/posts/*.md），按日期倒序
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => b.date - a.date)
  );

  // 分类：[{ name, slug, posts }]，文章按日期倒序
  eleventyConfig.addCollection("categories", (collectionApi) => {
    const posts = collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => b.date - a.date);
    const map = new Map();
    for (const post of posts) {
      const name = post.data.category || "未分类";
      if (!map.has(name)) map.set(name, []);
      map.get(name).push(post);
    }
    return [...map.entries()]
      .map(([name, items]) => ({ name, slug: categorySlug(name), posts: items }))
      .sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
  });

  // 标签：[{ name, posts }]
  eleventyConfig.addCollection("tagList", (collectionApi) => {
    const posts = collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => b.date - a.date);
    const map = new Map();
    for (const post of posts) {
      for (const tag of post.data.tags || []) {
        if (!map.has(tag)) map.set(tag, []);
        map.get(tag).push(post);
      }
    }
    return [...map.entries()]
      .map(([name, items]) => ({ name, posts: items }))
      .sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
  });

  eleventyConfig.addFilter("categorySlug", categorySlug);

  eleventyConfig.addFilter("readableDate", (date) => {
    const d = new Date(date);
    return `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
  });

  eleventyConfig.addFilter("isoDate", (date) =>
    new Date(date).toISOString().slice(0, 10)
  );

  eleventyConfig.addFilter("rfc822Date", (date) =>
    new Date(date).toUTCString()
  );

  eleventyConfig.addFilter("year", (date) => new Date(date).getUTCFullYear());

  // 阅读时长（按中文约 400 字/分钟估算）
  eleventyConfig.addFilter("readingTime", (content) => {
    const text = String(content || "").replace(/<[^>]+>/g, "");
    return Math.max(1, Math.round(text.length / 400));
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
