import { useState } from "react";
import "./App.css";
import Home from "./components/Home";

function App() {
  const obj = {
    name: "rahul",
    age: 22,
    isActive: true,
  };

  const arr = [1, 2, 3, "bhuvan", 5, true, false];

  const arryObj = [
    {
      department: "it",
      sal: "90000",
      name: "rahul",
      senior: true,
    },
    {
      department: "finance",
      sal: "90000",
      name: "kabir",
      senior: false,
    },
  ];

  const [customName, setCustomName] = useState("");

  const getName = (mynmae: string): void => {
    setCustomName(mynmae);
  };

  return (
    <>
      <Home
        age={25}
        arr={arr}
        obj={obj}
        myname="bhuvan Chander"
        getName={getName}
        arryObj={arryObj}
      />
      <p>{customName}</p>
    </>
  );
}

export default App;
