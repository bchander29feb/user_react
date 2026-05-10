🔥 Real answer

🧠 1. BACKEND (Node.js + Express)

👉 yahan actual pagination + search logic hota hai

👉 Pagination aur search alag cheezein nahi hain — dono ek hi API system ka part hain

⚡ Real-world scenario

User kya karta hai?

1. search karta hai → "john"
2. results milte hain (100 items)
3. page change karta hai → page 2

👉 to request kya hogi?

?page=2&limit=10&search=john
////
import { useEffect, useState } from "react";

const PaginationSearch = () => {
const [users, setUsers] = useState([]);
const [page, setPage] = useState(1);
const [search, setSearch] = useState("");
const [totalPages, setTotalPages] = useState(1);
const [loading, setLoading] = useState(false);

const limit = 10;

useEffect(() => {
const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost:3000/users?page=${page}&limit=${limit}&search=${search}`,
          { signal: controller.signal }
        );

        const data = await res.json();

        setUsers(data.data);
        setTotalPages(data.totalPages);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => controller.abort();

}, [page, search]);

return (
<>
<input
placeholder="Search user..."
value={search}
onChange={(e) => {
setPage(1); // reset page on search
setSearch(e.target.value);
}}
/>

      {loading && <p>Loading...</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <div>
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </button>

        <span>
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </>

);
};

export default PaginationSearch;
