import { useState } from "react";

function ToDoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleSave = () => {
    if (editedText.trim() === "") return;
    editTodo(todo.id, editedText);
    setIsEditing(false);
  };

  return (
    <div className="item">
      <div className="itemContent">
        <i
          className={`tickIcon bi ${
            todo.completed ? "bi-check2-circle saveBtn" : "bi-circle"
          } statusIcon`}
          onClick={() => toggleTodo(todo.id)}
        ></i>
        {isEditing ? (
          <input
            className="inputTaskAdded"
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            id="inputTaskEdit"
          />
        ) : (
          <p
            className="text"
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.text}
          </p>
        )}
      </div>
      <div className="itemContent">
        {isEditing ? (
          <button onClick={handleSave} className="saveBtn">
            <i className="bi bi-check-circle"></i>
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="editBtn">
            <i className="bi bi-pencil-square"></i>
          </button>
        )}

        <button onClick={() => deleteTodo(todo.id)} className="deleteBtn">
          <i className="bi bi-x-circle"></i>
        </button>
      </div>
    </div>
  );
}

export default ToDoItem;
