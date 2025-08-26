import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, addMonths, subMonths, formatISO } from "date-fns";

export const monthGrid = (isoFirstOfMonth: string) => {
  const first = new Date(isoFirstOfMonth);
  const from = startOfWeek(startOfMonth(first), { weekStartsOn: 0 });
  const to   = endOfWeek(endOfMonth(first),     { weekStartsOn: 0 });
  return eachDayOfInterval({ start: from, end: to }).map(d => formatISO(d, { representation: "date" }));
};

export const nextMonthISO = (isoFirst: string) => formatISO(addMonths(new Date(isoFirst),1), {representation:"date"}).slice(0,10);
export const prevMonthISO = (isoFirst: string) => formatISO(subMonths(new Date(isoFirst),1), {representation:"date"}).slice(0,10);
export const todayISO = () => formatISO(new Date(), { representation: "date" }).slice(0,10);
