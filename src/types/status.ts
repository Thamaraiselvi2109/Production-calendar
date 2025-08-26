export const STATUS_META = {
  COMPLETED: { label: "Completed",  chip: "bg-green-500 text-white",  outline: "ring-0" },
  IN_PROGRESS: { label: "In Progress", chip: "bg-blue-600 text-white", outline: "ring-0" },
  CANCELLED: { label: "Cancelled", chip: "bg-gray-400 text-white", outline: "ring-0" },
  PLANNED: { label: "Planned", chip: "ring-2 ring-yellow-400 text-yellow-600 bg-transparent", outline: "ring-2" },
} as const;
