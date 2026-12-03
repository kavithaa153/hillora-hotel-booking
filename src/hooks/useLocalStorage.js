import { useState, useEffect } from "react";
import { getStorage, setStorage } from "../utils/storage";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() =>
    getStorage(key, initialValue)
  );

  useEffect(() => {
    setStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}