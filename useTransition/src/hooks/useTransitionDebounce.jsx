import { useEffect, useState } from "react";

const useTransitionDebounce = (inputVal, delay) => {
  const [debounceVal, setDebounceVal] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceVal(inputVal);
    }, delay);

    return () => clearTimeout(timer);
  }, [inputVal, delay]);

  return debounceVal;
};

export default useTransitionDebounce;
