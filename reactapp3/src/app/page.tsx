"use client";

import { useState } from "react";

// Define the structure of a task
type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  // State to store all tasks
  const [tasks, setTasks] = useState<Task[]>([]);

  // State for input field
  const [input, setInput] = useState("");

  // Function to add a new task
  const addTask = () => {
    // Prevent adding empty tasks
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(), // unique id based on time
      title: input.trim(),
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput(""); // clear input
  };

  // Function to delete a task
  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Function to toggle task completion
  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      {/* App Title */}
      <h1 className="text-3xl font-bold mb-6">Task Logger</h1>

      {/* Input + Add Button */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask(); // allow Enter key
          }}
          className="border border-gray-500 bg-black p-2 w-64"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 px-4 py-2 text-white"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="w-full max-w-md">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex justify-between items-center border-b border-gray-600 p-2"
          >
            {/* Task title (click to toggle complete) */}
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </span>

            {/* Delete button */}
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}

        {/* Message when no tasks */}
        {tasks.length === 0 && (
          <p className="text-gray-400 text-center mt-4">
            No tasks yet
          </p>
        )}
      </div>
    </div>
  );
}