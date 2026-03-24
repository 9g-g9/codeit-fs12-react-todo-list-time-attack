import React from "react";
import TodoItem from "./TodoItem";

const TodoList = (props) => {
  const { todos, onToggle, onDelete } = props;

  return (
    <ul>
      {todos.map((todo) => {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        );
      })}
    </ul>
  );
};

export default TodoList;
