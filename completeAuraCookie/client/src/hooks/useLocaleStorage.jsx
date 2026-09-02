import { useState } from "react";

const useLocaleStorage = (key, defaultValue) => {
  const [localeStoreageVal, setLocaleStorageVal] = useState(() => {
    const val = localStorage.getItem(key);
    if (val) {
      return JSON.parse(val);
    } else {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
  });

  const setLocaleStorage = (valueOrFun) => {
    let newvalue;

    if (typeof valueOrFun === "function") {
      newvalue = valueOrFun(localeStoreageVal);
    } else {
      newvalue = valueOrFun;
    }

    localStorage.setItem(key, JSON.stringify(newvalue));
    setLocaleStorageVal(newvalue);
  };

  return [localeStoreageVal, setLocaleStorage];
};

export default useLocaleStorage;
