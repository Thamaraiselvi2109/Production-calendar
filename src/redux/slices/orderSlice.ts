import { createSlice, nanoid, createSelector, type PayloadAction } from "@reduxjs/toolkit";

import { differenceInCalendarDays, isWithinInterval, parseISO } from "date-fns";
import type { Order, Status } from "../../types/orderTypes";

interface OrdersState {
  items: Record<string, Order>;
  orderIds: string[];
}
const initialState: OrdersState = { items: {}, orderIds: [] };

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    createOrder: {
      reducer(state, { payload }: PayloadAction<Order>) {
        state.items[payload.id] = payload;
        state.orderIds.unshift(payload.id);
      },
      prepare(partial: Omit<Order, "id"|"shortCode">) {
        const id = nanoid(8); 
        const shortCode = `#${id.slice(0,2).toUpperCase()}`;
        return { payload: { id, shortCode, ...partial } };
      }
    },
    updateOrder(state, { payload }: PayloadAction<Partial<Order> & {id: string}>) {
      const cur = state.items[payload.id];
      if (cur) state.items[payload.id] = { ...cur, ...payload };
    },
    deleteOrder(state, { payload }: PayloadAction<string>) {
      delete state.items[payload];
      state.orderIds = state.orderIds.filter(id => id !== payload);
    },
    moveOrder(state, { payload }: PayloadAction<{id: string; newDateISO: string}>) {
      const o = state.items[payload.id]; if (!o) return;
      const span = differenceInCalendarDays(parseISO(o.end), parseISO(o.start));
      o.start = payload.newDateISO;
      const d = new Date(payload.newDateISO); d.setDate(d.getDate() + span);
      o.end = d.toISOString().slice(0,10);
    },
    setStatus(state, { payload }: PayloadAction<{id: string; status: Status}>) {
      const o = state.items[payload.id]; if (o) o.status = payload.status;
    }
  }
});

export const { createOrder, updateOrder, deleteOrder, moveOrder, setStatus } = ordersSlice.actions;
export default ordersSlice.reducer;


export const selectOrders = (s:any) => s.orders as OrdersState;
export const selectAllOrders = createSelector(selectOrders, os => os.orderIds.map(id => os.items[id]));
export const selectOrdersByDay = (dateISO: string) => createSelector(selectAllOrders, orders =>
  orders.filter(o => isWithinInterval(parseISO(dateISO), { start: parseISO(o.start), end: parseISO(o.end) }))
);
