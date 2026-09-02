import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const res = await fetch(url, {
          signal: controller.signal,
        });
        const resData = await res.json();
        setData(resData);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("request cancelled");
        } else {
          console.log(error);
        }
      }
    };

    getData();

    return () => controller.abort();
  }, [url]);

  return data;
};

export default useFetch;
