const { locale, hour12 } = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
}).resolvedOptions();

export const usesHour12 = hour12;

const weekInfo = (() => {
  const info = new Intl.Locale(locale);
  return info.getWeekInfo?.() ?? info.weekInfo ?? { firstDay: 1 };
})();

// Sunday is 7 in Intl, 0 in Date
export const firstWeekday = weekInfo.firstDay % 7;

export const addDays = (date, amount) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);

export const addMonths = (date, amount) => {
  const month = date.getMonth() + amount;
  const lastDay = new Date(date.getFullYear(), month + 1, 0).getDate();
  return new Date(date.getFullYear(), month, Math.min(date.getDate(), lastDay));
};

export const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
