import { useState } from "react";
import "./App.css";
import { fetchMessage } from "./api.js";

function App() {
  const [count, setCount] = useState(0);
  const [backendMessage, setBackendMessage] = useState("");

  const getMessage = async () => {
    try {
      const data = await fetchMessage();
      setBackendMessage(data.message);
    } catch {
      setBackendMessage("❌ Error connecting to backend");
    }
  };

  return (
    <div className="app">
      <h1>Hello React 👋</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>

      <hr />

      <h2>Backend Call</h2>
      <button onClick={getMessage}>Fetch from Backend</button>
      <p>{backendMessage}</p>
    </div>
  );
}

export default App;
