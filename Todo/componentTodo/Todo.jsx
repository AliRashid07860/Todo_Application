import { useState, useEffect } from "react";
import "./style.css";

const Todo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const [time, setTime] = useState(new Date());

  const [temp, setTemp] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=28.6&longitude=77.2&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => {
        setTemp(data.current_weather.temperature);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);

    setTask("");
  };
  const handleDelete = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  const handleToggle = (indexToToggle) => {
    const updatedTasks = tasks.map((t, index) => {
      if (index === indexToToggle) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    setTasks(updatedTasks);
  };

  return (
    <div className="App">
      <h1>Todo App</h1>

      <h2>{time.toLocaleTimeString()}</h2>

      <h3> 🌤 Delhi Weather: {temp ? `${temp}°C` : "Loading..."}</h3>

      <input
        placeholder="Type anything"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <br />

      <button
        onClick={handleAddTask}
        style={{ margin: "10px", color: "black", background: "#954fa1" }}
      >
        Add Task
      </button>

      <ul>
        <ul>
          {tasks.map((t, index) => (
            <li key={index}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggle(index)}
              />

              <span
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  marginLeft: "8px",
                }}
              >
                {t.text}
              </span>

              <button
                onClick={() => handleDelete(index)}
                style={{ marginLeft: "10px" }}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </ul>
    </div>
  );
};
export default Todo;
