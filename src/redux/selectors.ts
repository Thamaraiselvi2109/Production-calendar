import { createSelector } from "@reduxjs/toolkit";
import { isWithinInterval, parseISO } from "date-fns";
import type { Order } from "../types/orderTypes";
import type { RootState } from "./store";

export const selectConflicts = (candidate: Omit<Order,"id"|"shortCode">) =>
  createSelector([(s:RootState)=>s.orders], (os) => {
    const cand = { start: parseISO(candidate.start), end: parseISO(candidate.end) };
    return Object.values(os.items).filter(o=>{
      if (o.area !== candidate.area) return false;
      const a = { start: parseISO(o.start), end: parseISO(o.end) };
      return isWithinInterval(a.start, cand) || isWithinInterval(a.end, cand)
        || isWithinInterval(cand.start, a) || isWithinInterval(cand.end, a);
    });
  });