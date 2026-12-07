"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Lab6() {
  const [status, setStatus] = useState<unknown>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"" | "true" | "false">("");
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState<Todo | null>(null);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [users, setUsers] = useState<
    { _id: string; username: string; role: string }[]
  >([]);

  const loadTodos = async () =>
    setTodos(await client.fetchTodos(filter || undefined));
  const loadUsers = async () =>
    setUsers(
      await client.fetchUsers({
        role: role || undefined,
        name: name || undefined,
      }),
    );

  useEffect(() => {
    client
      .fetchStatus()
      .then(setStatus)
      .catch((e) => setStatus({ error: String(e) }));
  }, []);
  useEffect(() => {
    loadTodos();
  }, [filter]);
  useEffect(() => {
    loadUsers();
  }, [role, name]);

  const onCreate = async () => {
    if (!title.trim()) return;
    await client.createTodo({ title, completed: false });
    setTitle("");
    await loadTodos();
  };

  const onSave = async () => {
    if (!editing) return;
    await client.updateTodo(editing);
    setEditing(null);
    await loadTodos();
  };

  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <h3>Connection</h3>
      <pre id="wd-lab6-status">{JSON.stringify(status, null, 2)}</pre>
      <h3>Todos</h3>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as typeof filter)}
      >
        <option value="">All</option>
        <option value="true">Completed</option>
        <option value="false">Not completed</option>
      </select>{" "}
      <input
        value={title}
        placeholder="New todo"
        onChange={(e) => setTitle(e.target.value)}
      />{" "}
      <button type="button" onClick={onCreate}>
        Create
      </button>
      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            {editing?._id === t._id ? (
              <>
                <input
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                />{" "}
                <input
                  type="checkbox"
                  checked={editing.completed}
                  onChange={(e) =>
                    setEditing({ ...editing, completed: e.target.checked })
                  }
                />{" "}
                <button type="button" onClick={onSave}>
                  Save
                </button>{" "}
                <button type="button" onClick={() => setEditing(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                  }}
                >
                  {t.title}
                </span>{" "}
                <button type="button" onClick={() => setEditing(t)}>
                  Edit
                </button>{" "}
                <button
                  type="button"
                  onClick={async () => {
                    await client.deleteTodo(t._id);
                    await loadTodos();
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      <h3>Users</h3>
      <input
        value={role}
        placeholder="role"
        onChange={(e) => setRole(e.target.value)}
      />{" "}
      <input
        value={name}
        placeholder="name"
        onChange={(e) => setName(e.target.value)}
      />
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.username} ({u.role})
          </li>
        ))}
      </ul>
    </div>
  );
}
