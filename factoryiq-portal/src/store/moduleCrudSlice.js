import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  program: [
    { id: "PRG-101", name: "NPI Controller Board", health: "Green", stage: "Design Verification", owner: "R&D" },
    {
      id: "PRG-205",
      name: "Motor Drive Rev-B",
      health: "Yellow",
      stage: "Prototype Iteration",
      owner: "Program Mgmt",
    },
  ],
  production: [
    { id: "PROD-001", site: "Chennai", oee: 82, wip: 410, yield: 97.2 },
    { id: "PROD-002", site: "Pune", oee: 76, wip: 285, yield: 95.8 },
  ],
  quality: [
    { id: "QLT-001", issueType: "NCR", title: "Solder void trend", status: "Open", owner: "Quality Eng", site: "Austin" },
    { id: "QLT-002", issueType: "CAPA", title: "Connector crack recurrence", status: "In Progress", owner: "Ops QE", site: "Chennai" },
  ],
  supplychain: [
    { id: "SC-001", poNumber: "PO-66314", supplier: "Delta Castings", status: "In Transit", eta: "2026-03-04", site: "Pune" },
    { id: "SC-002", poNumber: "PO-77820", supplier: "Apex Metals", status: "Delayed", eta: "2026-03-08", site: "Chennai" },
  ],
  service: [
    { id: "SVC-001", rma: "RMA-2201", serial: "SN-77812", status: "Diagnostics", tatDays: 5, owner: "Service Desk" },
    { id: "SVC-002", rma: "RMA-2202", serial: "SN-77833", status: "Repair", tatDays: 7, owner: "Repair Cell" },
  ],
  collaboration: [
    {
      id: "COL-001",
      thread: "NPI Controller Board - DV blockers",
      module: "program",
      owner: "Program Manager",
      status: "Open",
      attachments: 3,
    },
    {
      id: "COL-002",
      thread: "Supplier delay escalation - Casting lot 42",
      module: "supplychain",
      owner: "Supply Lead",
      status: "Open",
      attachments: 2,
    },
  ],
};

const moduleCrudSlice = createSlice({
  name: "moduleCrud",
  initialState,
  reducers: {
    createModuleItem(state, action) {
      const { module, item } = action.payload;
      if (!state[module]) return;
      state[module].unshift(item);
    },
    updateModuleItem(state, action) {
      const { module, id, changes } = action.payload;
      if (!state[module]) return;
      const index = state[module].findIndex((row) => row.id === id);
      if (index === -1) return;
      state[module][index] = { ...state[module][index], ...changes };
    },
    deleteModuleItem(state, action) {
      const { module, id } = action.payload;
      if (!state[module]) return;
      state[module] = state[module].filter((row) => row.id !== id);
    },
  },
});

export const { createModuleItem, updateModuleItem, deleteModuleItem } = moduleCrudSlice.actions;
export default moduleCrudSlice.reducer;
