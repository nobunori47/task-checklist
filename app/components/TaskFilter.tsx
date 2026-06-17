import type { FilterMode } from "@/app/types";

type Props = {
  filter: FilterMode;
  incompleteCount: number;
  onFilterChange: (mode: FilterMode) => void;
};

export default function TaskFilter({ filter, incompleteCount, onFilterChange }: Props) {
  return (
    <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
      <button
        onClick={() => onFilterChange("all")}
        className={`px-4 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${
          filter === "all"
            ? "bg-white text-gray-900 shadow-sm font-medium"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        すべて
      </button>
      <button
        onClick={() => onFilterChange("incomplete")}
        className={`px-4 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${
          filter === "incomplete"
            ? "bg-white text-gray-900 shadow-sm font-medium"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        未完了{incompleteCount > 0 && ` (${incompleteCount})`}
      </button>
    </div>
  );
}
