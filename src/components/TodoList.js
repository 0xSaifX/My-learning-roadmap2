import { motion, AnimatePresence } from "framer-motion";

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <div style={styles.container}>
      <AnimatePresence>
        {todos.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            No tasks yet ✅
          </motion.p>
        ) : (
          todos.map((todo) => (
            <motion.div
              key={todo.id}
              layout
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
              style={{
                ...styles.item,
                textDecoration: todo.completed ? "line-through" : "none",
                opacity: todo.completed ? 0.6 : 1,
              }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              <span style={styles.text}>{todo.text}</span>
              <button onClick={() => onDelete(todo.id)} style={styles.deleteBtn}>
                ❌
              </button>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  item: {
    backgroundColor: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },
  text: {
    flexGrow: 1,
    marginLeft: "10px",
    textAlign: "left",
  },
  deleteBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },
};

export default TodoList;
