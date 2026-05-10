import React, { useMemo, useState } from "react";

const ExpensiveChild = React.memo(({ data }) => {
  console.log("Child rendered");

  return (
    <div>
      {data.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
});

function Parent() {
  const [count, setCount] = useState(0);

  const numbers = [5, 3, 8, 1, 2];

  // ✅ Memoized sorting (only runs when dependency changes)
  const sortedNumbers = useMemo(() => {
    console.log("Sorting...");
    return [...numbers].sort((a, b) => a - b);
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment {count}</button>

      <ExpensiveChild data={sortedNumbers} />
    </div>
  );
}

export default Parent;
