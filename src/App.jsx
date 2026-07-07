import { useState } from 'react';

function App() {
  const [newTask, setNewTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addtask = () => {
    if (newTask.trim() === "") return;
    setTodos([...todos, newTask]);
    setNewTask("");
  };

  return (
    <div>
      <h1>Todos</h1>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addtask}>Add task</button>
      <ul>
        {todos.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;