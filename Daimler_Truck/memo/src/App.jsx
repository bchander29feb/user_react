import React, { useRef, useState, memo, useMemo, useCallback } from "react";

const ChildExpensiveCal = React.memo(() => {
  console.log("Child Log");
  const sum = () => {
    const start = Date.now();
    let total = 0;

    while (Date.now() - start < 3000) {
      for (let i = 0; i < 10000; i++) {
        total += Math.random();
      }
    }

    return total;
  };

  const sumVal = useMemo(() => sum(), []);

  return (
    <>
      <p> Expensive Value is : {sumVal} </p>
    </>
  );

  return (
    <>
      <p> Child {countRef.current++} </p>
    </>
  );
});

const Parent = () => {
  const [counter, setCounter] = useState(0);

  const obj = {
    username: "bhuvan",
    age: 32,
  };

  const numbers = useMemo(() => {
    return [5, 3, 8, 1, 2];
  }, []);

  const sortedNum = useMemo(() => {
    return [...numbers].sort((a, b) => a - b);
  }, [numbers]);

  // const handleIncreement = () => {

  // };

  const handleIncreement = useCallback(() => {
    setCounter((prev) => prev + 1);
  }, []);

  return (
    <>
      <ChildExpensiveCal increement={handleIncreement} />
      <button style={{ margin: "15px auto" }} onClick={handleIncreement}>
        Parent {counter}
      </button>
    </>
  );
};

export default function App() {
  return (
    <>
      <h1>Parent and Child</h1>
      <Parent />
    </>
  );
}
