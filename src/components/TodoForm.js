import { useState } from "react";

function TodoForm({ onAdd }) {
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (task.trim() === "") return;
    onAdd(task);
    setTask("");
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>Add</button>
    </form>
  );
}

const styles = {
  form: { display: "flex", justifyContent: "center", marginBottom: "15px" },
  input: { padding: "10px", width: "200px", borderRadius: "5px", border: "1px solid #ccc" },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default TodoForm;
