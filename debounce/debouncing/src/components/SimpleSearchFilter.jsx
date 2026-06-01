import { useState, useEffect } from "react";
import { data } from "../data/data";
const SimpleSearchFilter = () => {
  const [search, setSearch] = useState("");
  const [dataList, setDataList] = useState(data);

  // useEffect(() => {
  //   if (!search) {
  //     return;
  //   }

  //   const filterData = data.filter((item) =>
  //     item.name.toLowerCase().includes(search.trim().toLowerCase())
  //   );

  //   setDataList(filterData);
  // }, [search, data]);

  const filterData = data.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      <input
        type="text"
        name="sarch"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ margin: "0 auto" }}
      />

      <ul>
        {search.trim() === "" ? (
          <li> start typeing to see results... </li>
        ) : filterData.length > 0 ? (
          filterData.map((item) => {
            return <li key={item.id}> {item.name} </li>;
          })
        ) : (
          <li> No data found </li>
        )}
      </ul>
    </>
  );
};

export default SimpleSearchFilter;
