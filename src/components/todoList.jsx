import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo, updateTodo } from "../features/todos/todoSlice";
import { RiDeleteBin2Fill } from "react-icons/ri";
import { IoMdAddCircle } from "react-icons/io";
import { TbUserEdit } from "react-icons/tb";

function TodoList() {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  const handleUpdate = (id) => {
    if (!editText.trim()) return;
    dispatch(updateTodo({ id, newText: editText }));
    setEditId(null);
    setEditText("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2 style={{ justify: "center", aytim: "center", color: "blue" }}>Todo List  </h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yangi vazifa..."
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid gray",
            width: "200px",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            marginLeft: "8px",
            padding: "8px 12px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          <IoMdAddCircle /> 
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              margin: "10px auto",
              background: "white",
              padding: "10px",
              borderRadius: "10px",
              width: "260px",
            }}
          >
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{
                    padding: "5px",
                    borderRadius: "6px",
                    border: "1px solid gray",
                    width: "80%",
                  }}
                />
                <button
                  onClick={() => handleUpdate(todo.id)}
                  style={{
                    marginLeft: "5px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    cursor: "pointer",
                  }}
                >
                <TbUserEdit />
                  
                </button>
              </>
            ) : (
              <>
                <span
                  onClick={() => dispatch(toggleTodo(todo.id))}
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "pointer",
                    display: "inline-block",
                    width: "70%",
                    textAlign: "left",
                  }}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                  style={{
                    background: "orange",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    marginRight: "4px",
                    cursor: "pointer",
                  }}
                >
                  
                </button>
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    cursor: "pointer",
                  }}
                >
                  <RiDeleteBin2Fill />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
