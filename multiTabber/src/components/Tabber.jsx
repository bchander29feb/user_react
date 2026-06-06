import { useState } from "react";
import styles from "./tabber.module.css";
const Tabber = () => {
  const [tab, setTab] = useState("first");

  const handleTabber = (tabName) => {
    setTab(tabName);
  };

  return (
    <>
      <div>
        <button
          className={`btn ${tab === "first" ? styles.active : styles.btn}`}
          onClick={() => handleTabber("first")}
        >
          Tab First
        </button>
        <button
          className={`btn ${tab === "second" ? styles.active : styles.btn}`}
          onClick={() => handleTabber("second")}
        >
          Second Tab
        </button>
        <button
          className={`btn ${tab === "third" ? styles.active : styles.btn}`}
          onClick={() => handleTabber("third")}
        >
          Third Tab
        </button>
      </div>

      {tab === "first" && (
        <div>
          <h1> First Tab Heading </h1>
          <p> Firt Tab content </p>
        </div>
      )}

      {tab === "second" && (
        <div>
          <h1> Second Tab Heading </h1>
          <p> Second Tab content </p>
        </div>
      )}

      {tab === "third" && (
        <div>
          <h1> Third Tab Heading </h1>
          <p> Third Tab content </p>
        </div>
      )}
    </>
  );
};

export default Tabber;
