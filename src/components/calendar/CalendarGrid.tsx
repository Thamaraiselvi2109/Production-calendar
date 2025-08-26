import { moveOrder } from "../../redux/slices/orderSlice";
import { monthGrid } from "../../utils/date";
import DayCell from "./DayCell";
import { DndContext, useDraggable, type DragEndEvent } from "@dnd-kit/core";
import { useDispatch, useSelector } from "react-redux";

function DraggableOrder({ id, children }:{id:string; children:React.ReactNode}) {
  const {setNodeRef, attributes, listeners} = useDraggable({ id });
  return <div ref={setNodeRef} {...listeners} {...attributes}>{children}</div>;
}

export default function CalendarGrid(){
  const month = useSelector((s:any)=>s.filters.monthCursor);
  const days = monthGrid(month);
  const dispatch = useDispatch();

  const onDragEnd = (e: DragEndEvent) => {
    const over = e.over?.id as string|undefined;   
    const id   = e.active.id as string|undefined;  
    if (over && id?.startsWith("order:")) {
      const dateISO = over.replace("day:","");
      const orderId = id.replace("order:","");
      dispatch(moveOrder({ id: orderId, newDateISO: dateISO }));
    }
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-7 gap-0 rounded border overflow-hidden">
        {days.map(d => <DayCell key={d} dateISO={d}/>)}
      </div>
    </DndContext>
  );
}
