import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const incrementAfterDelay = () => {
    setTimeout(() => {
      setCount((prevCount) => prevCount + 1);
    }, 2000);
  };

  const incrementTwice = () => {
    // This demonstrates React batching and snapshot behavior
    setCount(count + 1);
    setCount(count + 1);
  };

  const correctIncrementTwice = () => {
    // This correctly increments by 2
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
  };

  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>Counter Component</h1>
      <p className="count-display">Current Count: {count}</p>

      <div className="button-group">
        <button onClick={increment}>Increment</button>
        <button onClick={incrementAfterDelay}>Increment After Delay</button>
        <button onClick={incrementTwice}>Increment Twice</button>
        <button onClick={correctIncrementTwice}>Correct Increment Twice</button>
        <button onClick={resetCounter}>Reset</button>
      </div>

      <div className="notes">
        <h2>What this demonstrates</h2>
        <ul>
          <li><strong>Increment:</strong> adds 1 immediately.</li>
          <li><strong>Increment After Delay:</strong> adds 1 after 2 seconds.</li>
          <li><strong>Increment Twice:</strong> may only add 1 because React batches updates.</li>
          <li><strong>Correct Increment Twice:</strong> adds 2 using updater functions.</li>
        </ul>
      </div>
    </div>
  );
}

export default Counter;