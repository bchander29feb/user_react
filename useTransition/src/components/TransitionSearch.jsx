import { useEffect, useState, useTransition } from "react";
import useTransitionDebounce from "../hooks/useTransitionDebounce";
const TransitionSearch = () => {
  const [searchText, setSearchText] = useState("");
  const [dataUsers, setDataUsers] = useState([]);
  const [allUsers, setAllUser] = useState([]);

  const debounceValue = useTransitionDebounce(searchText, 500);
  const [isPending, startTransition] = useTransition();

  console.log("child re-rendered");

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const res = await fetch("https://dummyjson.com/users?limit=5000", {
          signal: controller.signal,
        });
        const resData = await res.json();
        setAllUser(resData.users);
        setDataUsers(resData.users);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      }
    };

    getData();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!debounceValue) {
      setDataUsers(allUsers);
      return;
    }

    startTransition(() => {
      const filteredData = allUsers.filter((userItem) => {
        return userItem.firstName
          .trim()
          .toLowerCase()
          .includes(debounceValue.trim().toLowerCase());
      });

      setDataUsers(filteredData);
    });
  }, [debounceValue, allUsers]);

  return (
    <>
      <input
        type="text"
        name="searchText"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ margin: "15px auto" }}
      />

      {isPending && <p> Data Loading... </p>}

      <ul>
        {dataUsers.map((userItem) => {
          return <li key={userItem.id}> {userItem.firstName} </li>;
        })}
      </ul>
    </>
  );
};

export default TransitionSearch;
