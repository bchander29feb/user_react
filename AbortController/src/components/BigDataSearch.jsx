import { useEffect, useState } from "react";
import useDebonce from "../hooks/useDebounce";

const BigDataSearch = () => {
  const [searchText, setSearchText] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const debounceVal = useDebonce(searchText, 500);

  // 1️⃣ DEFAULT DATA LOAD
  useEffect(() => {
    const controller = new AbortController();

    const fetchDefaultUsers = async () => {
      try {
        setLoading(true);

        const res = await fetch("https://your-api.com/users?page=1", {
          signal: controller.signal,
        });

        const data = await res.json();
        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDefaultUsers();

    return () => controller.abort();
  }, []);

  // 2️⃣ SEARCH API
  useEffect(() => {
    const controller = new AbortController();

    const fetchSearchUsers = async () => {
      // agar search empty hai → default data dikhao
      if (!debounceVal) {
        return;
      }

      try {
        setLoading(true);

        const res = await fetch(
          `https://your-api.com/users?search=${debounceVal}`,
          { signal: controller.signal },
        );

        const data = await res.json();
        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSearchUsers();

    return () => controller.abort();
  }, [debounceVal]);

  return (
    <>
      <input
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search users..."
      />

      {loading && <p>Loading...</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default SearchInput;
