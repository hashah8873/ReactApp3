import { useState, useEffect } from "react";

// Type definition for a focus session
type Session = {
  task: string;
  duration: number;
};

function App() {
  // State to store task name entered by user
  const [task, setTask] = useState<string>("");

  // State to track elapsed time in seconds
  const [seconds, setSeconds] = useState<number>(0);

  // Boolean to check if timer is running
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Array to store completed sessions
  const [sessions, setSessions] = useState<Session[]>([]);

  // Effect hook to handle timer logic
  useEffect(() => {
    let interval: number;

    // If timer is running, increase seconds every 1 second
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup function to stop interval
    return () => clearInterval(interval);
  }, [isRunning]);

  // Function to start a focus session
  const startSession = () => {
    // Prevent starting if task is empty
    if (task.trim() === "") {
      alert("Enter a task first");
      return;
    }

    setSeconds(0);
    setIsRunning(true);
  };

  // Function to stop session and save it
  const stopSession = () => {
    setIsRunning(false);

    // Create new session object
    const newSession: Session = {
      task,
      duration: seconds,
    };

    // Add session to sessions list
    setSessions((prev) => [...prev, newSession]);

    // Reset input and timer
    setTask("");
    setSeconds(0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Focus Tracker</h1>

      {/* Input field for task name */}
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <br /><br />

      {/* Start and Stop buttons */}
      <button onClick={startSession}>Start</button>
      <button onClick={stopSession}>Stop</button>

      {/* Display timer */}
      <h2>Timer: {seconds} seconds</h2>

      {/* Display completed sessions */}
      <h3>Completed Sessions</h3>
      <ul>
        {sessions.map((session, index) => (
          <li key={index}>
            {session.task} - {session.duration} seconds
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;