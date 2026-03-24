import React from "react";
import styles from "../App.module.css";

const TodoItem = (props) => {
  const { todo, onToggle, onDelete } = props;

  const date = new Date(todo.createdAt).toLocaleString();

  return (
    <li className={todo.completed ? styles.completed : ""}>
      <div>
        <p>{todo.title}</p>
        <p>{date}</p>
        <button
          onClick={function () {
            onToggle(todo);
          }}
        >
          {todo.completed ? "완료" : "취소"}
        </button>
        <button
          onClick={function () {
            onDelete(todo.id);
          }}
        >
          삭제
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
