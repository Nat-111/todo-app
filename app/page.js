"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Search, Edit, Trash2, Plus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useState([
    { id: 1, text: "NOTE #1", completed: false },
    { id: 2, text: "NOTE #2", completed: true },
    { id: 3, text: "NOTE #3", completed: false },
  ]);

  const [open, setOpen] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("ALL");

  // Toggle completion
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Add or Edit Todo
  const addTodo = () => {
    if (newNote.trim() === "") return;

    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: newNote } : todo
        )
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: newNote,
        completed: false,
      };
      setTodos([...todos, newTodo]);
    }

    setNewNote("");
    setOpen(false);
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Edit Todo
  const editTodo = (id) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    setNewNote(todoToEdit.text);
    setEditId(id);
    setOpen(true);
  };

  // Filter & Search Logic
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "ALL"
        ? true
        : filter === "Active"
        ? !todo.completed
        : todo.completed;

    return matchesSearch && matchesFilter;
  });

  return (
    <div
      className={`min-h-screen flex flex-col items-center p-6 transition-colors duration-300 ${
        darkMode ? "bg-neutral-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h1 className="text-2xl font-bold mb-6">TODO LIST</h1>

      <div className="flex items-center gap-3 w-full max-w-md mb-10">
       
        <div className="flex items-center w-full border rounded-lg px-2">
          <Search className="w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search note..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border-none focus-visible:ring-0"
          />
        </div>

       
        <select
          className="px-3 py-2 rounded-lg bg-violet-500 text-white font-medium focus:outline-none"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>ALL</option>
          <option>Active</option>
          <option>Completed</option>
        </select>

        <Button
          size="icon"
          variant="ghost"
          className="text-white bg-violet-500"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun /> : <Moon />}
        </Button>
      </div>

      <div className="w-full max-w-md space-y-3">
        {filteredTodos.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20">
            <Image
              src="/Detective-check-footprint 1.jpg"
              alt="No todos"
              width={200}
              height={200}
              className="opacity-80"
            />
            <p className="mt-3 text-gray-400">No notes found</p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between border-b py-2 px-2 rounded-md ${
                todo.completed ? "opacity-70" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 accent-violet-500 cursor-pointer"
                />
                <span
                  className={`font-semibold ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <div className="flex items-center gap-2 text-violet-500">
                <Edit
                  className="w-4 h-4 cursor-pointer"
                  onClick={() => editTodo(todo.id)}
                />
                <Trash2
                  className="w-4 h-4 cursor-pointer"
                  onClick={() => deleteTodo(todo.id)}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-10 right-10 bg-violet-500 text-white p-4 rounded-full shadow-lg hover:bg-violet-600 transition"
      >
        <Plus className="w-5 h-5" />
      </button>

      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={`sm:max-w-md transition-colors duration-300 ${
            darkMode ? "bg-neutral-900 text-white" : "bg-white text-gray-900"
          }`}
        >
          <DialogHeader>
            <DialogTitle>{editId ? "EDIT NOTE" : "NEW NOTE"}</DialogTitle>
          </DialogHeader>

          <div className="py-4">
            <Input
              placeholder="Input your note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className={`transition-colors duration-300 ${
                darkMode
                  ? "bg-neutral-800 border-neutral-700 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              }`}
            />
          </div>

          <DialogFooter>
            <Button
              onClick={() => setOpen(false)}
              className={`transition-colors duration-300 border border-violet-500 text-violet-500 ${
                darkMode
                  ? "bg-black hover:bg-neutral-950"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              CANCEL
            </Button>

            <Button
              className={`transition-colors duration-300 ${
                darkMode
                  ? "bg-violet-700 hover:bg-violet-800 text-white"
                  : "bg-violet-500 hover:bg-violet-600 text-white"
              }`}
              onClick={addTodo}
            >
              {editId ? "UPDATE" : "APPLY"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
