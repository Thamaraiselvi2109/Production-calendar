import type { Status } from "../../types/orderTypes";
import { STATUS_META } from "../../types/status";

export default function StatusBadge({ status }: { status: Status }){
  const m = STATUS_META[status];
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${m.chip}`}>{m.label}</span>;
}