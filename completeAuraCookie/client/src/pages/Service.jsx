import { lazy, Suspense, useEffect, useState, useTransition } from "react";
import Input from "../components/ui/Input";

const Tab1 = lazy(() => import("../components/tabs/Tab1"));
const Tab2 = lazy(() => import("../components/tabs/Tab2"));
const Tab3 = lazy(() => import("../components/tabs/Tab3"));
const Tab4 = lazy(() => import("../components/tabs/Tab4"));

const Service = () => {
  const [activeTab, setActiveTab] = useState("Tab1");
  const tabs = ["Tab1", "Tab2", "Tab3", "Tab4"];

  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
          signal: controller.signal,
        });
        const resData = await res.json();
        setData(resData);
        setAllData(resData);
      } catch (error) {
        console.log(error);
      }
    };
    getData();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!searchValue.trim()) {
      setData(allData);
      return;
    }

    startTransition(() => {
      const filterdData = allData.filter((user) => {
        return user.title.toLowerCase().includes(searchValue.toLowerCase());
      });
      setData(filterdData);
    });
  }, [searchValue]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        {/* Tabs */}
        <Input
          value={searchValue}
          name="searchValue"
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <div className="mb-6 flex justify-center gap-3 border-b pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-5 py-2 font-medium transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <Suspense
          fallback={
            <div className="py-10 text-center text-gray-500">Loading...</div>
          }
        >
          {activeTab === "Tab1" && <Tab1 />}
          {activeTab === "Tab2" && <Tab2 />}
          {activeTab === "Tab3" && <Tab3 />}
          {activeTab === "Tab4" && <Tab4 />}
        </Suspense>

        {data?.map((user) => {
          return (
            <div
              key={user.id}
              className="mb-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <h2 className="mb-2 text-xl font-semibold capitalize text-gray-800">
                {user.title}
              </h2>

              <p className="text-sm leading-6 text-gray-600">{user.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Service;
