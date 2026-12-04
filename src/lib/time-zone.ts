import { TZDate } from "@date-fns/tz";

/** A date whose getHours(), getDate() etc. read in `timeZone` (default: the device's own). */
export function inZone(value: string | number | Date, timeZone?: string): Date {
  const d = new Date(value);
  return timeZone ? new TZDate(d.getTime(), timeZone) : d;
}

/** UTC timestamp for a YYYY-MM-DD date and HH:mm time read as `timeZone`. */
export function zonedTimeToIso(date: string, time: string, timeZone?: string): string {
  if (!timeZone) return new Date(`${date}T${time}:00`).toISOString();
  const [y, m, d] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  // Via a plain Date: TZDate.toISOString() keeps the offset, and stored dates are compared as UTC text
  return new Date(
    new TZDate(y, m - 1, d, hours, minutes, timeZone).getTime(),
  ).toISOString();
}

export function isTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}
