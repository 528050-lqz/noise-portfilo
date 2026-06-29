// Helper: generate card array from folder + count
function buildCards(dir, count) {
  return Array.from({ length: count }, (_, i) => ({
    image: `/${dir}/${String(i + 1).padStart(2, "0")}.jpg`,
  }));
}

// DetailPage data configuration
export const DETAIL_PAGE_DATA = {
  // Follow Your Heart — 随心 → illustration (29)
  page01: {
    title: ["Follow", "Your Heart"],
    description: "",
    projectNumber: "02",
    totalProjects: "03",
    cards: buildCards("illustration", 29),
  },
  // To Be Mindful — 走心 → portfolio (45)
  page02: {
    title: ["To Be", "Mindful"],
    description: "",
    projectNumber: "01",
    totalProjects: "03",
    cards: buildCards("portfolio", 45),
  },
  // Fall For — 倾心 → photograph (74)
  page03: {
    title: ["Fall", "For"],
    description: "",
    projectNumber: "03",
    totalProjects: "03",
    cards: buildCards("photograph", 74),
  },
};

export const getDetailPageData = (pageId) => {
  return DETAIL_PAGE_DATA[pageId] || DETAIL_PAGE_DATA.page01;
};
