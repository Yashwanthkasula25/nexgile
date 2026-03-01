export const programApi = {
  async listPrograms(projects) {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return projects;
  },
};
