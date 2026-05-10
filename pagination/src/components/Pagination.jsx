import { useEffect, useState } from "react";

const Pagination = () => {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const limit = 3;

  const totalPage = Math.ceil(10 / limit);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`,
        );
        const resData = await res.json();
        setUsers(resData);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, [page, limit]);

  return (
    <>
      <ul>
        {users.map((allUsers) => {
          return <li key={allUsers.id}> {allUsers.name} </li>;
        })}
      </ul>

      <div>
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Previous
        </button>
        <button
          disabled={page === totalPage}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Pagination;
