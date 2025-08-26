import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type UIState = {
  showCreate: boolean;
  hoveredOrderId?: string;
  selectedOrderId?: string;
}
const ui = createSlice({
  name: "ui",
  initialState: { showCreate: false } as UIState,
  reducers: {
    openCreate(s){ s.showCreate = true; },
    closeCreate(s){ s.showCreate = false; },
    setHovered(s, a:PayloadAction<string|undefined>){ s.hoveredOrderId = a.payload; },
    setSelected(s, a:PayloadAction<string|undefined>){ s.selectedOrderId = a.payload; }
  }
});
export const { openCreate, closeCreate, setHovered, setSelected } = ui.actions;
export default ui.reducer;
