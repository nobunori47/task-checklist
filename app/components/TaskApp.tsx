"use client";

import { useTasks } from "@/app/hooks/useTasks";
import TaskInput from "./TaskInput";
import TaskFilter from "./TaskFilter";
import TaskList from "./TaskList";

export default function TaskApp() {
  const { tasks, filter, setFilter, addTask, toggleTask, deleteTask, incompleteCount } =
    useTasks();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          課題チェックリスト
        </h1>
        <TaskInput onAdd={addTask} />
        <TaskFilter
          filter={filter}
          incompleteCount={incompleteCount}
          onFilterChange={setFilter}
        />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
    </div>
  );
}
