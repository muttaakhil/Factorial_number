import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function FactorialCalculator() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  // Function to calculate factorial
  const calculateFactorial = (num) => {
    if (num < 0) return "Factorial not defined for negative numbers";
    if (num === 0 || num === 1) return 1;

    let fact = 1;
    for (let i = 2; i <= num; i++) {
      fact *= i;
    }
    return fact;
  };

  const handleCalculate = () => {
    const num = parseInt(number, 10);
    if (isNaN(num)) {
      setResult("Please enter a valid number");
    } else {
      setResult(calculateFactorial(num));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Factorial Calculator</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      <button onClick={handleCalculate} style={{ marginLeft: "10px" }}>
        Calculate
      </button>
      {result !== null && (
        <h3>
          Factorial: <span style={{ color: "blue" }}>{result}</span>
        </h3>
      )}
    </div>
  );
}

export default FactorialCalculator;





















