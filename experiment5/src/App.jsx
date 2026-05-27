import "./App.css";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h2 className="title">React Counter Application</h2>

      <div className="counter__value">{count}</div>

      <div className="counter__mid">
        <button onClick={() => setCount(count + 1)}>Increment (+)</button>
        <button onClick={() => setCount(count - 1)}>Decrement (-)</button>
      </div>

      <button className="reset" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}