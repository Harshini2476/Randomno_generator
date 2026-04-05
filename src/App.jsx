import { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState(null);
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [animate, setAnimate] = useState(false);

  const generate = () => {
    const rand = Math.floor(Math.random() * (max - min + 1)) + Number(min);
    setAnimate(false);
    setTimeout(() => {
      setNumber(rand);
      setAnimate(true);
    }, 10);
  };

  const getColor = () => {
    if (number === null) return '#333';
    if (number <= 33) return '#e74c3c';
    if (number <= 66) return '#f39c12';
    return '#27ae60';
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Random Number Generator</h1>

        <div className="range-inputs">
          <label>
            Min
            <input type="number" value={min} onChange={e => setMin(e.target.value)} />
          </label>
          <label>
            Max
            <input type="number" value={max} onChange={e => setMax(e.target.value)} />
          </label>
        </div>

        <div className={`number-display ${animate ? 'pop' : ''}`} style={{ color: getColor() }}>
          {number === null ? 'No number generated yet' : number}
        </div>

        <button onClick={generate}>Generate Random Number</button>
      </div>
    </div>
  );
}

export default App;
