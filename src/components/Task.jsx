import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/taskSlice";

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleSave = () => {
    const text = newDescription.trim();
    if (!text) return;
    dispatch(editTask({ id: task.id, description: text }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNewDescription(task.description);
    setIsEditing(false);
  };

  return (
    <li className={`task ${task.isDone ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {isEditing ? (
        <>
          <input
            className="edit-input"
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            autoFocus
          />
          <button onClick={handleSave}>Enregistrer</button>
          <button className="secondary" onClick={handleCancel}>
            Annuler
          </button>
        </>
      ) : (
        <>
          <span className="description">{task.description}</span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
          <button
            className="danger"
            onClick={() => dispatch(deleteTask(task.id))}
          >
            Supprimer
          </button>
        </>
      )}
    </li>
  );
}

export default Task;
