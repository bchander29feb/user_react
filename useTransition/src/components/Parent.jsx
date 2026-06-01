import React, { useState } from "react";
import Button from "./Button";

const Parent = () => {
  const [counter, setCounter] = useState(0);

  const increement = () => {
    setCounter((prev) => prev + 1);
    console.log("parent increement");
  };

  const decreement = () => {
    setCounter((prev) => prev - 1);
    console.log("parent decreement");
  };

  return (
    <div>
      <Button onClick={increement}> Increement </Button>
      <Button onClick={decreement}> Decreenent </Button>
    </div>
  );
};

export default Parent;
