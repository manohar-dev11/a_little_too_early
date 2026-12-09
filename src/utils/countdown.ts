function dateParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    year: Number(value("year")),
    month: Number(value("month")),
    day: Number(value("day")),
    hour: Number(value("hour")),
    minute: Number(value("minute")),
    second: Number(value("second")),
  };
}

function zonedMidnight(year: number, month: number, day: number, timeZone: string) {
  const target = Date.UTC(year, month - 1, day);
  let timestamp = target;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const observed = dateParts(new Date(timestamp), timeZone);
    const observedAsUtc = Date.UTC(observed.year, observed.month - 1, observed.day, observed.hour, observed.minute, observed.second);
    timestamp += target - observedAsUtc;
  }
  return timestamp;
}

export function getNextBirthday(birthdayDate: string, timeZone: string, now = new Date()) {
  const [month, day] = birthdayDate.split("-").slice(1).map(Number);
  const today = dateParts(now, timeZone);
  const currentYearBirthday = zonedMidnight(today.year, month, day, timeZone);
  const isBirthdayToday = today.month === month && today.day === day;
  const targetYear = isBirthdayToday || now.getTime() < currentYearBirthday ? today.year : today.year + 1;
  return zonedMidnight(targetYear, month, day, timeZone);
}

export function getCountdown(target: number, now = Date.now()) {
  const remaining = Math.max(0, target - now);
  const seconds = Math.floor(remaining / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    complete: remaining === 0,
  };
}
