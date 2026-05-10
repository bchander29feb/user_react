import { useState, useEffect } from "react";

const useDebounce = (inputVal, dealy) => {
  const [debounceVal, setDebounceVal] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceVal(inputVal);
    }, dealy);

    return () => clearTimeout(timer);
  }, [inputVal, dealy]);

  return debounceVal;
};

export default useDebounce;
