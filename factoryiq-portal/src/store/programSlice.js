import { createSlice } from "@reduxjs/toolkit";

const programSlice = createSlice({
  name: "program",
  initialState: {
    projects: [
      { id: "PRG-101", name: "NPI Controller Board", health: "Green", stage: "Design Verification", owner: "R&D" },
      { id: "PRG-205", name: "Motor Drive Rev-B", health: "Yellow", stage: "Prototype Iteration", owner: "Program Mgmt" },
      { id: "PRG-310", name: "Sensor Pod Global", health: "Red", stage: "Tooling Readiness", owner: "Supply Chain" },
    ],
  },
  reducers: {
    setProjects(state, action) {
      state.projects = action.payload;
    },
  },
});

export const { setProjects } = programSlice.actions;
export default programSlice.reducer;
