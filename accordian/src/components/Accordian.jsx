import { accordian } from "../data/accordian";
import { useState } from "react";

const Accordian = () => {
  const [activeId, setActiveId] = useState(null);

  const handleClose = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {accordian.map((data) => {
        return (
          <div>
            <div>
              <h2> {data.title} </h2>
              {activeId === data.id && <p> {data.content} </p>}
            </div>
            <div>
              <button onClick={() => handleClose(data.id)}>
                {activeId === data.id ? "Close" : "Open"}
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Accordian;
