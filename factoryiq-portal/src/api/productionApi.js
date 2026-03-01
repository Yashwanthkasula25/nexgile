export const productionApi = {
  async getSiteKpis() {
    return [
      { site: "Chennai", oee: 82, wip: 410, yield: 97.2 },
      { site: "Pune", oee: 76, wip: 285, yield: 95.8 },
      { site: "Austin", oee: 88, wip: 190, yield: 98.1 },
    ];
  },
};
