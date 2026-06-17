"use client";

import { useState, useEffect } from "react";
import type { Task, FilterMode } from "@/app/types";

const STORAGE_KEY = "task-checklist-tasks";

function loadFromStorage(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
}

export function useTasks() {
  const [allTasks, setAllTasks] = useState<Task[]>(loadFromStorage);
  const [filter, setFilter] = useState<FilterMode>("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks));
  }, [allTasks]);

  const tasks =
    filter === "incomplete"
      ? allTasks.filter((t) => !t.completed)
      : allTasks;

  function addTask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setAllTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
    ]);
  }

  function toggleTask(id: string) {
    setAllTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id: string) {
    setAllTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const incompleteCount = allTasks.filter((t) => !t.completed).length;

  return { tasks, filter, setFilter, addTask, toggleTask, deleteTask, incompleteCount };
}
