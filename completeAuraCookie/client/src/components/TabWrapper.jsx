import { lazy, useState } from "react";
import Tab1 from "../components/tabs/Tab1";

const Tab2 = lazy(() => import("../components/tabs/Tab1"));
const Tab3 = lazy(() => import("../components/tabs/Tab3"));
const Tab4 = lazy(() => import("../components/tabs/Tab4"));

const TabWrapper = () => {
  const [activeTab, setActiveTab] = useState("Tab1");

  return (
    <>
      <button onClick={() => setActiveTab("Tab1")}> Tab 1 </button>
      <button onClick={() => setActiveTab("Tab2")}> Tab 2 </button>
      <button onClick={() => setActiveTab("Tab3")}> Tab 3 </button>
      <button onClick={() => setActiveTab("Tab4")}> Tab 4 </button>

      {activeTab === "Tab1" && <Tab1 />}
      {activeTab === "Tab2" && <Tab2 />}
      {activeTab === "Tab3" && <Tab3 />}
      {activeTab === "Tab4" && <Tab4 />}
    </>
  );
};

export default TabWrapper;
