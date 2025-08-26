import { useDispatch, useSelector } from "react-redux";
import { setMonthCursor, setView } from "../../redux/slices/filterSlice";
import { nextMonthISO, prevMonthISO, todayISO } from "../../utils/date";
import type { AppDispatch, RootState } from "../../redux/store";

export default function CalendarHeader() {
  const dispatch = useDispatch<AppDispatch>();
  const month = useSelector<RootState, string>(s => s.filters.monthCursor);
  const view = useSelector<RootState, "MONTH" | "WEEK">(s => s.filters.view);
  const d = new Date(month);

  const monthName = d.toLocaleString(undefined, { month: "long" });
  const year = d.getFullYear();

  return (
    <div className="flex items-center justify-between mb-4">
      <div className="text-xl font-semibold">{monthName} {year}</div>
      <div className="flex gap-2">
        <button className="btn" onClick={() => dispatch(setMonthCursor(prevMonthISO(month)))}>◀</button>
        <button className="btn" onClick={() => dispatch(setMonthCursor(nextMonthISO(month)))}>▶</button>
        <button className="btn" onClick={() => dispatch(setMonthCursor(todayISO().slice(0, 7) + "-01"))}>This Month</button>
        <select
          value={view}
          onChange={e => dispatch(setView(e.target.value as any))}
          className="border rounded px-2 py-1"
        >
          <option value="MONTH">Monthly</option>
          <option value="WEEK">Weekly</option>
        </select>
      </div>
    </div>
  );
}
