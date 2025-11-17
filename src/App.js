import './App.css';
import { useState } from "react";
import ThemeToggle from './ThemeToggle';
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from './components/TodoStats';

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div style={styles.container}>
      <h1>Saif's To-Do App</h1>
      <h2>🧱 Modular To-Do App</h2>
      <ThemeToggle/>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoStats todos={todos} />
      <p>Total Tasks: {todos.length}</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    width: "350px",
    margin: "40px auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};

export default App;

