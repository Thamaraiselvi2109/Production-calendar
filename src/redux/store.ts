import { configureStore, combineReducers } from "@reduxjs/toolkit";
import orders from "../redux/slices/orderSlice";
import ui from "../redux/slices/uiSlice";
import filters from "../redux/slices/filterSlice";
import { persistMiddleware, preloadedState } from "../persistMiddleware";

const rootReducer = combineReducers({
  orders,
  ui,
  filters,
});

export const store = configureStore({
  reducer: rootReducer,
  preloadedState,
  middleware: (gDM) => gDM().concat(persistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
