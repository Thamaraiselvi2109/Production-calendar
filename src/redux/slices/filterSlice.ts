import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Status } from "../../types/orderTypes";

type ViewMode = "MONTH" | "WEEK";
interface FiltersState {
  monthCursor: string; 
  view: ViewMode;
  status: Status | "ALL";
}
const today = new Date(); today.setDate(1);
const initial: FiltersState = { monthCursor: today.toISOString().slice(0,10), view: "MONTH", status: "ALL" };

const slice = createSlice({
  name: "filters",
  initialState: initial,
  reducers: {
    setMonthCursor(s, a: PayloadAction<string>) { s.monthCursor = a.payload; },
    setView(s, a: PayloadAction<FiltersState["view"]>) { s.view = a.payload },
    setStatusFilter(s, a: PayloadAction<FiltersState["status"]>) { s.status = a.payload },
  }
});
export const { setMonthCursor, setView, setStatusFilter } = slice.actions;
export default slice.reducer;
