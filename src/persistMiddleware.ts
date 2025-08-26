import type { Middleware } from "@reduxjs/toolkit";

const KEY = "pcal_state_v1";
export const persistMiddleware: Middleware = store => next => action => {
  const res = next(action);
  const state = store.getState();
  localStorage.setItem(KEY, JSON.stringify(state));
  return res;
};

export const preloadedState = (() => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch { return undefined }
})();
