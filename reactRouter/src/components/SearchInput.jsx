import { useState } from "react";

export const SearchInput = ({ getUserText }) => {
  const [searh, setSearch] = useState("");

  const handleChange = (e) => {
    let inputVal = e.target.value;
    setSearch(inputVal);
    getUserText(inputVal);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          margin: "10px 0",
        }}
      >
        <input type="text" name="searh" value={searh} onChange={handleChange} />
      </div>
    </>
  );
};
