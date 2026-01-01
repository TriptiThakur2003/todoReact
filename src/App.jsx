import { useState } from "react";
import Header from "./components/Header";
import ToDoList from './components/ToDoList'

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  return (
    <>
      <Header />

      <div style={styles.container}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />

        <button onClick={addTodo} style={styles.button}>
          Add Todo
        </button>

        {/* Todo list will be rendered here later */}
        <ToDoList todos={todos} />
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
  input: {
    padding: "10px 20px", 
    width: "250px",
    marginRight: "10px",
    borderRadius: "10px",
    outline:'none',
    background: '#242424',
    border: '2px solid #242424'
  },
  button: {
    padding: "10px 16px",
    cursor: "pointer",
    borderRadius: "10px",
    border: '2px solid #242424'
  },
};

export default App;
