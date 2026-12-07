import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6 = `${HTTP_SERVER}/lab6`;

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  due?: string;
};

export const fetchStatus = async () => (await axios.get(`${LAB6}/status`)).data;

export const fetchTodos = async (completed?: "true" | "false") =>
  (await axios.get(`${LAB6}/todos`, { params: completed ? { completed } : {} }))
    .data as Todo[];

export const createTodo = async (todo: Partial<Todo>) =>
  (await axios.post(`${LAB6}/todos`, todo)).data as Todo;

export const updateTodo = async (todo: Todo) =>
  (await axios.put(`${LAB6}/todos/${todo._id}`, todo)).data as Todo;

export const deleteTodo = async (id: string) =>
  (await axios.delete(`${LAB6}/todos/${id}`)).data;

export const fetchUsers = async (params: { role?: string; name?: string }) =>
  (await axios.get(`${HTTP_SERVER}/api/users`, { params })).data;
