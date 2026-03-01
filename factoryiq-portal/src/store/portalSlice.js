import { createSlice } from "@reduxjs/toolkit";

const now = Date.now();

const initialState = {
  eventCounter: 1008,
  liveFeedPaused: false,
  records: [
    {
      id: "DOC-1001",
      type: "Document",
      module: "program",
      title: "DV Plan Rev-C",
      project: "PRG-101",
      site: "Chennai",
      status: "Approved",
      tags: ["design", "verification"],
      updatedAt: now - 1000 * 60 * 80,
    },
    {
      id: "ISS-2231",
      type: "Issue",
      module: "quality",
      title: "Solder void above threshold",
      project: "PRG-205",
      site: "Austin",
      status: "Open",
      tags: ["NCR", "5-Why"],
      updatedAt: now - 1000 * 60 * 30,
    },
    {
      id: "SHP-7830",
      type: "Shipment",
      module: "supplychain",
      title: "PO-66314 in transit",
      project: "PRG-310",
      site: "Pune",
      status: "Exception",
      tags: ["customs", "ETA risk"],
      updatedAt: now - 1000 * 60 * 12,
    },
    {
      id: "PRT-4420",
      type: "Part",
      module: "service",
      title: "Bearing kit BK-19 spare stock",
      project: "PRG-101",
      site: "Chennai",
      status: "Low",
      tags: ["spares", "RMA"],
      updatedAt: now - 1000 * 60 * 16,
    },
    {
      id: "TST-9018",
      type: "Test Result",
      module: "quality",
      title: "CPK trend station-12",
      project: "PRG-205",
      site: "Austin",
      status: "Watch",
      tags: ["SPC", "yield"],
      updatedAt: now - 1000 * 60 * 6,
    },
  ],
  timeline: [
    {
      id: "EVT-1001",
      kind: "Delay",
      severity: "high",
      module: "program",
      project: "PRG-205",
      site: "Austin",
      message: "Milestone M4 moved by +2 days due to tooling rework",
      at: now - 1000 * 60 * 70,
    },
    {
      id: "EVT-1002",
      kind: "Quality",
      severity: "high",
      module: "quality",
      project: "PRG-205",
      site: "Austin",
      message: "NCR opened for solder voids on Line B",
      at: now - 1000 * 60 * 40,
    },
    {
      id: "EVT-1003",
      kind: "Shipment Exception",
      severity: "medium",
      module: "supplychain",
      project: "PRG-310",
      site: "Pune",
      message: "Shipment SHP-7830 held at customs checkpoint",
      at: now - 1000 * 60 * 20,
    },
    {
      id: "EVT-1004",
      kind: "ECO Change",
      severity: "medium",
      module: "program",
      project: "PRG-101",
      site: "Chennai",
      message: "ECO-44 approved and released to production plan",
      at: now - 1000 * 60 * 10,
    },
  ],
  notifications: [
    {
      id: "NOT-1001",
      sourceEventId: "EVT-1001",
      kind: "Delay",
      severity: "high",
      message: "Milestone delay detected for PRG-205",
      project: "PRG-205",
      site: "Austin",
      at: now - 1000 * 60 * 70,
      read: false,
    },
    {
      id: "NOT-1002",
      sourceEventId: "EVT-1002",
      kind: "Quality",
      severity: "high",
      message: "Quality issue opened: solder void trend",
      project: "PRG-205",
      site: "Austin",
      at: now - 1000 * 60 * 40,
      read: false,
    },
    {
      id: "NOT-1003",
      sourceEventId: "EVT-1003",
      kind: "Shipment Exception",
      severity: "medium",
      message: "Shipment exception raised for SHP-7830",
      project: "PRG-310",
      site: "Pune",
      at: now - 1000 * 60 * 20,
      read: true,
    },
  ],
  savedViews: [
    {
      id: "VW-1001",
      name: "Open Quality - Austin",
      query: "quality",
      filters: { type: "Issue", module: "quality", status: "Open", site: "Austin" },
      createdAt: now - 1000 * 60 * 120,
    },
  ],
  downloadPackages: [
    {
      id: "PKG-1001",
      name: "Audit/Compliance Bundle",
      packageType: "audit",
      artifactTypes: ["Document", "Test Result", "Issue"],
      description: "Certification packs, NCR/CAPA evidence, and SPC references.",
    },
    {
      id: "PKG-1002",
      name: "Project Evidence Pack",
      packageType: "evidence",
      artifactTypes: ["Document", "Test Result", "Shipment", "Issue", "Part"],
      description: "Program milestones, reviews, quality and shipment evidence.",
    },
    {
      id: "PKG-1003",
      name: "Release-Ready Document Set",
      packageType: "release",
      artifactTypes: ["Document", "Test Result"],
      description: "Approved drawings/specs, release checklist, and validation results.",
    },
  ],
};

const portalSlice = createSlice({
  name: "portal",
  initialState,
  reducers: {
    ingestEvent(state, action) {
      const event = action.payload;
      state.timeline.unshift(event);
      state.timeline = state.timeline.slice(0, 40);
      state.eventCounter += 1;

      const eventKindsToNotify = ["Delay", "Quality", "Cert Expiry", "Shipment Exception", "ECO Change"];
      if (eventKindsToNotify.includes(event.kind)) {
        state.notifications.unshift({
          id: `NOT-${state.eventCounter}`,
          sourceEventId: event.id,
          kind: event.kind,
          severity: event.severity,
          message: event.message,
          project: event.project,
          site: event.site,
          at: event.at,
          read: false,
        });
        state.notifications = state.notifications.slice(0, 30);
      }
    },
    markNotificationRead(state, action) {
      const item = state.notifications.find((n) => n.id === action.payload);
      if (item) item.read = true;
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },
    saveSearchView(state, action) {
      const payload = action.payload;
      const existing = state.savedViews.find((v) => v.name.toLowerCase() === payload.name.toLowerCase());
      if (existing) {
        existing.query = payload.query;
        existing.filters = payload.filters;
        existing.createdAt = Date.now();
        return;
      }
      state.eventCounter += 1;
      state.savedViews.unshift({
        id: `VW-${state.eventCounter}`,
        name: payload.name,
        query: payload.query,
        filters: payload.filters,
        createdAt: Date.now(),
      });
      state.savedViews = state.savedViews.slice(0, 12);
    },
    setLiveFeedPaused(state, action) {
      state.liveFeedPaused = action.payload;
    },
    createOperationsItem(state, action) {
      const { entity, item } = action.payload;
      if (!state[entity] || !Array.isArray(state[entity])) return;
      state[entity].unshift(item);
    },
    updateOperationsItem(state, action) {
      const { entity, id, changes } = action.payload;
      if (!state[entity] || !Array.isArray(state[entity])) return;
      const index = state[entity].findIndex((row) => row.id === id);
      if (index === -1) return;
      state[entity][index] = { ...state[entity][index], ...changes };
    },
    deleteOperationsItem(state, action) {
      const { entity, id } = action.payload;
      if (!state[entity] || !Array.isArray(state[entity])) return;
      state[entity] = state[entity].filter((row) => row.id !== id);
    },
  },
});

export const {
  ingestEvent,
  markNotificationRead,
  markAllNotificationsRead,
  saveSearchView,
  setLiveFeedPaused,
  createOperationsItem,
  updateOperationsItem,
  deleteOperationsItem,
} = portalSlice.actions;
export default portalSlice.reducer;
