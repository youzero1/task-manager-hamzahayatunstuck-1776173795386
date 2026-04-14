'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Todo, FilterType } from '@/types';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import TodoFilter from '@/components/TodoFilter';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('todos');
      if (stored) {
        const parsed = JSON.parse(stored) as Todo[];
        setTodos(parsed);
      }
    } catch (_e) {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, hydrated]);

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const editTodo = useCallback((id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  const filteredTodos =
    filter === 'active'
      ? activeTodos
      : filter === 'completed'
        ? completedTodos
        : todos;

  const counts = {
    all: todos.length,
    active: activeTodos.length,
    completed: completedTodos.length,
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-xl px-4 py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          <span className="text-blue-600">✓</span> Todo App
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Stay organized, get things done.
        </p>
      </div>

      {/* Input */}
      <div className="mb-6">
        <TodoInput onAdd={addTodo} />
      </div>

      {/* Filter */}
      {todos.length > 0 && (
        <div className="mb-4">
          <TodoFilter current={filter} onChange={setFilter} counts={counts} />
        </div>
      )}

      {/* Todo List */}
      {filteredTodos.length > 0 ? (
        <ul className="space-y-2">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">
            {filter === 'all'
              ? 'No todos yet. Add one above!'
              : filter === 'active'
                ? 'No active todos. Great job!'
                : 'No completed todos yet.'}
          </p>
        </div>
      )}

      {/* Footer */}
      {todos.length > 0 && (
        <div className="mt-6 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3 text-xs text-gray-500">
          <span>
            {activeTodos.length} item{activeTodos.length !== 1 ? 's' : ''} left
          </span>
          {completedTodos.length > 0 && (
            <button
              onClick={clearCompleted}
              className="rounded px-2 py-1 text-xs text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            >
              Clear completed
            </button>
          )}
        </div>
      )}
    </div>
  );
}
