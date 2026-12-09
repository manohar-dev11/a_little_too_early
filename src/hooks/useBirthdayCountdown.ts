import { useEffect, useMemo, useState } from "react";
import { getCountdown, getNextBirthday } from "../utils/countdown";

export function useBirthdayCountdown(birthday: string, timeZone: string) {
  const target = useMemo(() => getNextBirthday(birthday, timeZone), [birthday, timeZone]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return { ...getCountdown(target, now), target };
}
