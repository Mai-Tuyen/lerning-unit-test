import { useState } from "react";
export const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState(initialValue);
  return {
    count,
    increment: () => setCount((value) => value + 1),
    decrement: () => setCount((value) => Math.max(0, value - 1)),
    reset: () => setCount(initialValue),
  };
};
