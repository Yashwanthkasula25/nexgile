import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import programReducer from "./programSlice";
import portalReducer from "./portalSlice";
import moduleCrudReducer from "./moduleCrudSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    program: programReducer,
    portal: portalReducer,
    moduleCrud: moduleCrudReducer,
  },
});
