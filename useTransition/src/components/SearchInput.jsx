import { useEffect, useState, useTransition } from "react";
import useDebounce from "../hooks/useDebounce";

const SearchInput = () => {
  const [searchText, setSearchText] = useState("");
  const debounceValue = useDebounce(searchText, 500);

  const [users, setUsers] = useState([]);
  const [allusers, setAllUsers] = useState([]);

  const [isPending, startTransition] = useTransition();

  // 🔥 Fetch once
  useEffect(() => {
    const controller = new AbortController();

    const getData = async () => {
      try {
        const res = await fetch("https://dummyjson.com/users?limit=5000", {
          signal: controller.signal,
        });
        const resData = await res.json();

        console.log(resData);

        const data = resData.users;

        setUsers(data);
        setAllUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      }
    };

    getData();

    return () => controller.abort();
  }, []);

  // 🔥 Filter with transition
  useEffect(() => {
    if (!debounceValue) {
      setUsers(allusers);
      return;
    }

    startTransition(() => {
      const filteredData = allusers.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

        return fullName.includes(debounceValue.toLowerCase());
      });

      setUsers(filteredData); // ✅ missing था
    });
  }, [debounceValue, allusers]);

  return (
    <>
      <input
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {isPending && <p>Searching...</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName} {/* ✅ fix */}
          </li>
        ))}
      </ul>
    </>
  );
};

export default SearchInput;
