import { useEffect, useState, useTransition } from "react";
import useDebounce from "../hooks/useDebounce";

const SearchInput = () => {
  const [isPending, startTransition] = useTransition();
  const [searchText, setSearchText] = useState("");
  const debounceVal = useDebounce(searchText, 500);
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const bigData = [];

    for (let i = 0; i < 50000; i++) {
      bigData.push({
        name: `Rahul-${i}`,
        id: i,
      });
    }

    setUsers(bigData);
    setAllUsers(bigData);
  }, []);

  //   useEffect(() => {
  //     const controller = new AbortController();
  //     const getData = async () => {
  //       try {
  //         const res = await fetch("https://dummyjson.com/products?limit=100000", {
  //           signal: controller.signal,
  //         });
  //         const resData = await res.json();
  //         setUsers(resData.products);
  //         setAllUsers(resData.products);
  //       } catch (erro) {
  //         if (erro.name !== "AbortError") {
  //           console.log(erro);
  //         }
  //       }
  //     };

  //     getData();

  //     return () => controller.abort();
  //   }, []);

  useEffect(() => {
    startTransition(() => {
      if (!debounceVal) {
        setUsers(allUsers);
        return;
      }

      const filteredData = allUsers.filter((item) =>
        item.name.toLowerCase().includes(debounceVal.toLowerCase()),
      );
      setUsers(filteredData);
    });
  }, [debounceVal, allUsers]);

  return (
    <>
      <input
        type="text"
        name="searchText"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ margin: "0 auto" }}
      />

      {isPending && <p> Data Loading ... </p>}

      <ul>
        {users.map((user) => {
          return <li key={user.id}> {user.name} </li>;
        })}
      </ul>
    </>
  );
};

export default SearchInput;
