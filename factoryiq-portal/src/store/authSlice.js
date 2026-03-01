import { createSlice } from "@reduxjs/toolkit";

const initialUsers = {
  customer: {
    id: 1,
    name: "Customer Engineering",
    role: "customer",
    permissions: ["dashboard", "program", "quality", "supplychain", "service", "collaboration", "operations", "analytics"],
    allowedProjects: ["PRG-101", "PRG-205"],
    allowedSites: ["Chennai", "Austin"],
    allowedArtifactTypes: ["Document", "Test Result", "Shipment", "Issue", "Part"],
  },
  admin: {
    id: 2,
    name: "Admin Team",
    role: "admin",
    permissions: [
      "dashboard",
      "program",
      "production",
      "quality",
      "supplychain",
      "service",
      "collaboration",
      "operations",
      "analytics",
    ],
    allowedProjects: [],
    allowedSites: [],
    allowedArtifactTypes: [],
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    users: initialUsers,
  },
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
