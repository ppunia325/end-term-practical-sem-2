import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <main className="app">
      <div className="counter-card">
        <h1>Counter App</h1>
        <p className="count-display">{count}</p>
        <div className="button-row">
          <button className="counter-button" onClick={decrement}>
            Decrement
          </button>
          <button className="counter-button" onClick={reset}>
            Reset
          </button>
          <button className="counter-button" onClick={increment}>
            Increment
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;
