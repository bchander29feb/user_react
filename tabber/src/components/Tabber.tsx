import { useState } from "react";
import styles from "./tabbler.module.css";

const Tabber = () => {
  const [activeTab, setActiveTab] = useState<"left" | "right">("left");

  return (
    <div>
      {/* Tabs */}
      <div>
        <button
          className={`${styles.tabber} ${activeTab === "left" ? styles.green : styles.tabbler}`}
          onClick={() => setActiveTab("left")}
        >
          Left Tab
        </button>
        <button
          className={`${styles.tabber} ${activeTab === "right" ? styles.green : styles.tabbler}`}
          onClick={() => setActiveTab("right")}
        >
          Right Tab
        </button>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "left" && (
          <div>
            <h1>Left Section</h1>
          </div>
        )}
        {activeTab === "right" && (
          <div>
            <h1>Right Section</h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tabber;
