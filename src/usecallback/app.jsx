import { useState, useCallback } from "react";
import Child from "./components/Child";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>

      <Child onClick={handleClick} />

      <button onClick={() => setCount(count + 1)}>Update</button>
    </div>
  );
}

export default App;