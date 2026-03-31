import { useState, useMemo } from "react";

function App() {
  const [num, setNum] = useState(5);
  const [count, setCount] = useState(0);

  function heavySum(n) {
    console.log("Calculating...");
    let sum = 0;
    for (let i = 1; i <= n * 100000000; i++) {
      sum += i;
    }
    return sum;
  }

  const result = useMemo(() => heavySum(num), [num]);

  return (
    <div>
      <h1>Sum: {result}</h1>

      <button onClick={() => setNum(num + 1)}>Change Number</button>
      <button onClick={() => setCount(count + 1)}>Re-render</button>
    </div>
  );
}

export default App;