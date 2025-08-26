import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { setSelected } from "../../redux/slices/uiSlice";
import { selectAllOrders } from "../../redux/slices/orderSlice";
import StatusBadge from "../calendar/StatusBadge";
import ProgressRing from "../shared/ProgressRing";

export default function OrderListPanel(){
  // call selector with state param so TypeScript infers the return type
  const orders = useSelector((s: RootState) => selectAllOrders(s));
  const dispatch = useDispatch();

  return (
    <aside className="w-80 border-l p-3 overflow-y-auto">
      <div className="font-semibold mb-2">Plan/Order</div>
      <ul className="space-y-2">
        {orders.map(o=>(
          <li key={o.id} className="flex items-center justify-between gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
              onClick={()=>dispatch(setSelected(o.id))}>
            <div>
              <div className="text-sm font-medium">#{o.id.slice(0,6).toUpperCase()}</div>
              <StatusBadge status={o.status}/>
              <div className="text-xs text-gray-500 mt-1">
                Duration: {Math.max(1, (new Date(o.end).getTime()-new Date(o.start).getTime())/86400000+1)} days
              </div>
            </div>
            <ProgressRing value={o.progress}/>
          </li>
        ))}
      </ul>
    </aside>
  );
}
