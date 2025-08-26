import { useDispatch, useSelector } from "react-redux";
import { v4 as uuid } from "uuid";
import { useMemo, useState } from "react";
import { selectConflicts } from "./redux/selectors";
import { closeCreate } from "./redux/slices/uiSlice";
import { createOrder } from "./redux/slices/orderSlice";
import type { AppDispatch, RootState } from "./redux/store";

const ASSIGNEES = [
  { id:"u1", name:"Aarav" }, { id:"u2", name:"Diya" }, { id:"u3", name:"Ravi" }
];

export default function CreateOrderModal(){
  const open = useSelector<RootState>((s:any)=>s.ui.showCreate);
  const dispatch = useDispatch<AppDispatch>();
  const [form, set] = useState({
    status: "PLANNED" as const,
    start: new Date().toISOString().slice(0,10),
    end: new Date().toISOString().slice(0,10),
    area: "A1" as const,
    assigneeId: "u1",
    color: "#BDA5815",
    progress: 0
  });

  const conflictsSelector = useMemo(()=>selectConflicts(form), [form]);
  const conflicts = useSelector(conflictsSelector);

  if (!open) return null;

  const onSubmit = (e:React.FormEvent) => {
    e.preventDefault();
    if (conflicts.length) { alert("Collision: overlapping order in same area."); return; }
    dispatch(createOrder(form));
    dispatch(closeCreate());
  };

  return (
    <div className="fixed inset-0 bg-black/30 grid place-items-center">
      <form onSubmit={onSubmit} className="bg-white rounded-2xl shadow p-4 w-[560px] space-y-3">
        <div className="text-lg font-semibold">Create Order</div>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col text-sm">Status
            <select value={form.status} onChange={e=>set({...form, status: e.target.value as any})}
              className="border rounded px-2 py-1">
              <option value="PLANNED">Planned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </label>

          <label className="flex flex-col text-sm">Area
            <select value={form.area} onChange={e=>set({...form, area: e.target.value as any})}
              className="border rounded px-2 py-1">
              <option>A1</option><option>A2</option><option>A3</option><option>A4</option><option>B1</option><option>B2</option>
            </select>
          </label>

          <label className="flex flex-col text-sm">Start Date
            <input type="date" value={form.start} onChange={e=>set({...form, start: e.target.value})}
              className="border rounded px-2 py-1"/>
          </label>

          <label className="flex flex-col text-sm">End Date
            <input type="date" value={form.end} onChange={e=>set({...form, end: e.target.value})}
              className="border rounded px-2 py-1"/>
          </label>

          <label className="flex flex-col text-sm col-span-2">Assignee
            <input list="assignees" value={ASSIGNEES.find(a=>a.id===form.assigneeId)?.name}
              onChange={e=>{
                const match = ASSIGNEES.find(a=>a.name.toLowerCase()===e.target.value.toLowerCase());
                if (match) set({...form, assigneeId: match.id});
              }} className="border rounded px-2 py-1"/>
            <datalist id="assignees">{ASSIGNEES.map(a=><option key={a.id} value={a.name}/>)}</datalist>
          </label>

          <label className="flex flex-col text-sm col-span-2">Color
            <input type="text" value={form.color} onChange={e=>set({...form, color: e.target.value})}
              className="border rounded px-2 py-1" placeholder="#BDA5815"/>
          </label>
        </div>

        {conflicts.length > 0 && (
          <div className="text-sm text-red-600">
            Conflict with {conflicts.length} existing order(s) in area {form.area}.
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" className="px-3 py-1 rounded border" onClick={()=>dispatch(closeCreate())}>Cancel</button>
          <button className="px-3 py-1 rounded bg-indigo-600 text-white">Save</button>
        </div>
      </form>
    </div>
  );
}
