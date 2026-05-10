import { useEffect, useState } from "react";
import useDebonce from "../hooks/useDebounce";
const SearchInput = () => {
  const [searchText, setSearchText] = useState("");
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  const debounceVal = useDebonce(searchText, 500);

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        const data = await res.json();
        setUsers(data);
        setAllUsers(data);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("api cancelled by AbortController");
        }

        console.log(error.message || "api error");
      }
    };

    getData();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!debounceVal) {
      setUsers(allUsers);
      return;
    }

    const filteredData = allUsers.filter((item) => {
      return item.name.toLowerCase().includes(debounceVal.toLowerCase());
    });

    setUsers(filteredData);
  }, [debounceVal, allUsers]);

  return (
    <>
      <input
        type="text"
        name="searchInput"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ margin: "15px auto" }}
      />

      <ul>
        {users.map((userData) => {
          return <li key={userData.id}> {userData.name} </li>;
        })}
      </ul>
    </>
  );
};

export default SearchInput;
