import { useState } from "react";
import "./App.css";
import Home from "./components/Home";

function App() {
  const namevar = "bhuvan";
  const array = [1, 2, 3, "rss paul", true];
  const obj = {
    name: "kabir",
    age: 32,
    isActive: true,
  };

  const arrayObj = [
    {
      name: "rss",
      age: 32,
      active: true,
    },
    {
      name: "paul",
      age: 32,
      active: false,
    },
  ];

  return (
    <>
      <Home namevar={namevar} array={array} obj={obj} arrayObj={arrayObj} />
    </>
  );
}

export default App;
