
import { useDispatch } from "react-redux";
import { openCreate } from "./redux/slices/uiSlice";
import CalendarHeader from "./components/calendar/CalendarHeader";
import CalendarGrid from "./components/calendar/CalendarGrid";
import OrderListPanel from "./components/panel/OrderListPanel";
import CreateOrderModal from "./CreateOrderModal";

export default function App(){
  const dispatch = useDispatch();

  return (
    <div className="h-screen flex flex-col">
      <header className="px-6 py-3 border-b flex items-center justify-between">
        <div className="text-xl font-semibold">Production</div>
        <div className="flex items-center gap-2">
          <button className="border rounded px-2 py-1">Filters</button>
          <button className="bg-indigo-600 text-white rounded px-3 py-1" onClick={()=>dispatch(openCreate())}>
            Create Order
          </button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[1fr_20rem] gap-0">
        <div className="p-6">
          <CalendarHeader />
          <CalendarGrid />
        </div>
        <OrderListPanel />
      </main>

      <CreateOrderModal />
    </div>
  );
}
