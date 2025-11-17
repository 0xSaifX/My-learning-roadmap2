function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{
        ...styles.item,
        textDecoration: todo.completed ? "line-through" : "none",
        color: todo.completed ? "gray" : "black",
      }}
    >
      <span onClick={() => onToggle(todo.id)} style={{ cursor: "pointer" }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} style={styles.deleteBtn}>
        ❌
      </button>
    </li>
  );
}

const styles = {
  item: {
    background: "#fff",
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default TodoItem;
