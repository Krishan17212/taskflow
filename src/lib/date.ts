const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const isToday = (date?: Date | null) =>
  !!date && sameDay(new Date(date), new Date());

export const isOverdue = (date?: Date | null) => {
  if (!date || isToday(date)) return false;
  return new Date(date).getTime() < Date.now();
};

export const formatDue = (date?: Date | null) => {
  if (!date) return "";
  if (isToday(date)) return "Today";
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (sameDay(new Date(date), tomorrow)) return "Tomorrow";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

// <input type="date"> works with yyyy-mm-dd in local time
export const toInputDate = (date?: Date | null) => {
  if (!date) return "";
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

// Noon so the day doesn't shift across timezones
export const fromInputDate = (value: string) =>
  value ? new Date(`${value}T12:00:00`) : null;

export const startOfWeek = () => {
  const d = new Date();
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
};
