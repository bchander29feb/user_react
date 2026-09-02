import useFetch from "../hooks/useFetch";

const UseFetch = () => {
  const data = useFetch("https://jsonplaceholder.typicode.com/posts");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Users</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((user) => {
            return (
              <div
                key={user.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h2 className="mb-2 text-lg font-semibold text-gray-800">
                  {user.title}
                </h2>

                <p className="text-sm text-gray-500">{user.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UseFetch;
