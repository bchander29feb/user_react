import React, { useEffect, useState } from "react";

const Blog = () => {
  const [page, setpage] = useState(1);
  const [data, setData] = useState([]);
  const limit = 3;
  const totalPage = Math.ceil(100 / limit);

  const getData = async () => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
      );
      const resData = await res.json();
      setData(resData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, [page]);

  return (
    <>
      <div className="space-y-4">
        {data?.map((post) => {
          return (
            <div key={post.id} className="rounded-lg border p-4 shadow-sm">
              <h2 className="mb-2 text-xl font-bold capitalize">
                {post.title}
              </h2>

              <p className="text-gray-600">{post.body}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => setpage((prev) => prev - 1)}
          disabled={page === 1}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Prev
        </button>

        <span className="flex items-center">
          Page {page} of {totalPage}
        </span>

        <button
          onClick={() => setpage((prev) => prev + 1)}
          disabled={page === totalPage}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Blog;
