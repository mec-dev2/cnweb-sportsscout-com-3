// assets/content-map.js
// Site content sections, keyword tags, and simple search filtering

const contentMap = {
  siteUrl: "https://cnweb-sportsscout.com",
  tags: ["球探体育", "足球", "篮球", "网球", "棒球", "电竞", "赛事分析"],
  sections: [
    { id: "home", label: "首页", keywords: ["首页", "最新", "推荐"] },
    { id: "news", label: "新闻", keywords: ["球探体育", "资讯", "报道", "转会"] },
    { id: "matches", label: "赛程", keywords: ["赛程", "比分", "直播", "球探体育"] },
    { id: "standings", label: "积分榜", keywords: ["排名", "积分", "联赛"] },
    { id: "players", label: "球员", keywords: ["球员", "数据", "统计"] },
    { id: "stats", label: "数据", keywords: ["统计", "分析", "趋势"] }
  ],
  articles: [
    { title: "球探体育深度分析：英超新赛季展望", section: "news", tags: ["球探体育", "足球", "赛事分析"] },
    { title: "NBA季后赛关键数据解读", section: "stats", tags: ["篮球", "统计"] },
    { title: "网球大满贯赛程更新", section: "matches", tags: ["网球", "赛程"] },
    { title: "电竞世界杯热门战队盘点", section: "news", tags: ["电竞", "球探体育"] }
  ]
};

// Simple search filter function
function searchContent(query, dataset = contentMap.articles) {
  if (!query || typeof query !== "string") {
    return [];
  }
  const lowerQuery = query.toLowerCase().trim();
  return dataset.filter(item => {
    const titleMatch = item.title.toLowerCase().includes(lowerQuery);
    const sectionMatch = item.section.toLowerCase().includes(lowerQuery);
    const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
    return titleMatch || sectionMatch || tagMatch;
  });
}

// Get all keywords for a given section
function getKeywordsForSection(sectionId) {
  const section = contentMap.sections.find(s => s.id === sectionId);
  return section ? section.keywords : [];
}

// Combine all unique tags from articles
function getAllUniqueTags() {
  const tagSet = new Set();
  contentMap.articles.forEach(article => {
    article.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet);
}

// Example usage demonstration (not executed)
// const results = searchContent("球探体育");
// console.log(results);
// console.log(getKeywordsForSection("news"));
// console.log(getAllUniqueTags());

// Export for potential module use (Node.js or bundler)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { contentMap, searchContent, getKeywordsForSection, getAllUniqueTags };
}