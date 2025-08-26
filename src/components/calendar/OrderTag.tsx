import { useDispatch, useSelector } from "react-redux";
import clsx from "clsx";
import { setHovered, setSelected } from "../../redux/slices/uiSlice";
import type { Order } from "../../types/orderTypes";

export default function OrderTag({ order }: { order: Order }) {
  const dispatch = useDispatch();
  const hovered = useSelector((s:any)=>s.ui.hoveredOrderId);
  const faded = hovered && hovered !== order.id;

  return (
    <div
      className={clsx(
        "flex items-center gap-2 rounded px-2 py-1 text-xs cursor-pointer border",
        order.status==="PLANNED" ? "border-yellow-400 text-yellow-700 bg-yellow-50" : "border-transparent text-white",
        order.status==="COMPLETED" && "bg-green-500",
        order.status==="IN_PROGRESS" && "bg-blue-600",
        order.status==="CANCELLED" && "bg-gray-400",
        faded && "opacity-30"
      )}
      onMouseEnter={()=>dispatch(setHovered(order.id))}
      onMouseLeave={()=>dispatch(setHovered(undefined))}
      onClick={()=>dispatch(setSelected(order.id))}
      title={`${order.shortCode} • ${order.status} • ${order.start} → ${order.end}`}
    >
      <span className="font-semibold">{order.shortCode}</span>
    </div>
  );
}
