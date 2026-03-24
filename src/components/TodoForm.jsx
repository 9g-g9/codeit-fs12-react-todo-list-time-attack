import React, { useState } from "react";

const TodoForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title === "" || title === null || title === undefined) return;

    onAdd(title);

    setTitle("");
  };

  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e);
      }}
    >
      <input
        type="text"
        value={title}
        placeholder={"할 일 입력"}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
      <button type="submit">추가</button>
    </form>
  );
};

export default TodoForm;
