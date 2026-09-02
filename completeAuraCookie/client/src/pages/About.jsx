import { useEffect, useState, useTransition } from "react";
import useDebounce from "../hooks/useDebounce";
import Modal from "../components/Modal";
import Button from "../components/ui/Button";

const About = () => {
  const [searchValue, setSearchValue] = useState("");
  const [users, setUsers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const debonceValue = useDebounce(searchValue, 400);

  useEffect(() => {
    const url = debonceValue
      ? `https://jsonplaceholder.typicode.com/photos?title=${debonceValue}`
      : "https://jsonplaceholder.typicode.com/photos";
    const controller = new AbortController();

    const getData = async () => {
      try {
        const res = await fetch(url, {
          signal: controller.signal,
        });
        const resData = await res.json();
        setUsers(resData);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("request aborted", debonceValue);
        } else {
          console.log(error);
        }
      }
    };

    getData();

    return () => controller.abort();
  }, [debonceValue]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <Button
          variant="primary"
          onClick={() =>
            setIsOpen(() => {
              console.log("modal open");
              return true;
            })
          }
        >
          Opne Modal
        </Button>
        <Modal isOpen={isOpen} isClose={() => setIsOpen(false)} />

        <input
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          name="searchValue"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          type="text"
          placeholder="Search users..."
        />

        <ul className="mt-6 space-y-3">
          {users.map((user) => {
            return (
              <li
                className="rounded-lg bg-white px-5 py-4 font-medium text-gray-700 shadow-sm transition hover:shadow-md"
                key={user.id}
              >
                <h3>{user.title}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default About;
