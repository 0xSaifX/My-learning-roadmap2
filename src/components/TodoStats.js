import { motion, AnimatePresence } from "framer-motion";

function TodoStats({ todos }) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;

  return (
    <div style={styles.container}>
      <AnimatePresence mode="popLayout">
        {total === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            No tasks yet ✅
          </motion.p>
        ) : (
          <motion.div
            key="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              key={total}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.4 }}
            >
              Total Tasks: {total}
            </motion.p>
            <motion.p
              key={completed}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.4 }}
              style={{ color: completed === total ? "green" : "#333" }}
            >
              Completed Tasks: {completed}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "15px",
    fontWeight: "bold",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "250px",
    margin: "20px auto",
  },
};

export default TodoStats;
