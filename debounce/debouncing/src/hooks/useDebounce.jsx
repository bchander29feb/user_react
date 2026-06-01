import { useEffect, useState } from "react";

const useDebounce = (inputVal, delay) => {
  const [debonceVal, setDebounceVal] = useState(inputVal);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceVal(inputVal);
    }, delay);

    return () => clearTimeout(timer);
  }, [inputVal, delay]);

  return debonceVal;
};

export default useDebounce;
