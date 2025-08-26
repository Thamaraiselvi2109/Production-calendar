import { useDroppable } from "@dnd-kit/core";
import { useSelector } from "react-redux";
import OrderTag from "./OrderTag";
import { selectOrdersByDay } from "../../redux/slices/orderSlice";

export default function DayCell({ dateISO }: { dateISO: string }) {
  const { setNodeRef } = useDroppable({ id: `day:${dateISO}` });
  const orders = useSelector(selectOrdersByDay(dateISO));

  return (
    <div ref={setNodeRef} className="border h-32 p-1 flex flex-col gap-1 overflow-hidden">
      <div className="text-[11px] text-gray-500">{new Date(dateISO).getDate()}</div>
      <div className="flex flex-col gap-1">
        {orders.map(o => <OrderTag key={o.id} order={o} />)}
      </div>
    </div>
  );
}
