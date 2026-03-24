import { useEffect, useState } from "react";
import "./App.css";
import styles from "./App.module.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const BASE_URL = "http://localhost:4000/todos";

const App = () => {
  const [todos, setTodos] = useState([]);

  useEffect(function () {
    const fetchData = async () => {
      const res = await fetch(BASE_URL);
      const data = await res.json();

      setTodos(data);
    };

    fetchData();
  }, []);

  // todo add
  const handleAdd = async (title) => {
    const date = new Date();

    await fetch(BASE_URL, {
      method: "POST",
      body: JSON.stringify({
        title,
        completed: false,
        createdAt: date,
      }),
    });

    setTodos((prev) => {
      const newItem = {
        id: new Date(),
        title,
        completed: false,
        createdAt: date,
      };
      return [...prev, newItem];
    });
  };

  // todo completed
  const handleToggle = async (todo) => {
    await fetch(`${BASE_URL}/${todo.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        completed: !todo.completed,
      }),
    });

    setTodos((prev) => {
      return prev.map((todo2) => {
        if (todo.id === todo2.id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        } else {
          return todo2;
        }
      });
    });
  };

  // todo delete
  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });

    setTodos((prev) => {
      return prev.filter((todo) => {
        return id === todo.id ? false : true;
      });
    });
  };

  return (
    <div className={styles.container}>
      <h1>Todo List</h1>
      <TodoForm onAdd={handleAdd} />
      <h2>할 일 목록</h2>
      <TodoList
        todos={todos.filter((todo) => !todo.completed)}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
      <h2>완료 목록</h2>
      <TodoList
        todos={todos.filter((todo) => todo.completed)}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default App;
