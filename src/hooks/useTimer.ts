import { useState, useEffect } from "react";

export function useTimer(start: boolean) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!start) return;
    const id = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [start]);

  return time;
}
