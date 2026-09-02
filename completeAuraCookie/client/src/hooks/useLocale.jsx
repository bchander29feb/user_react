import { useState } from "react";

const useLocale = (key, defaultValue) => {
  const [localStorageValue, setLocaleStorageValue] = useState(() => {
    const val = localStorage.getItem(key);
    if (val) {
      return JSON.parse(val);
    } else {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
  });

  const setLocalStorage = (valueOrFun) => {
    let newValue;
    if (typeof valueOrFun === "function") {
      newValue = valueOrFun(localStorageValue);
    } else {
      newValue = valueOrFun;
    }

    localStorage.setItem(key, JSON.stringify(newValue));
    setLocaleStorageValue(newValue);
  };

  return [localStorageValue, setLocalStorage];
};

export default useLocale;
