export const FORMATS = [
  { style: "R", name: "Relative" },
  { style: "t", name: "Short time", options: { timeStyle: "short" } },
  { style: "T", name: "Long time", options: { timeStyle: "medium" } },
  {
    style: "d",
    name: "Short date",
    options: { day: "2-digit", month: "2-digit", year: "numeric" },
  },
  { style: "D", name: "Long date", options: { dateStyle: "long" } },
  {
    style: "f",
    name: "Date and time",
    options: { dateStyle: "long", timeStyle: "short" },
  },
  {
    style: "F",
    name: "Weekday, date and time",
    options: { dateStyle: "full", timeStyle: "short" },
  },
];

const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1],
];

const relativeFormat = new Intl.RelativeTimeFormat(undefined, {
  numeric: "always",
});

export const formatRelative = (date, now) => {
  const seconds = Math.round((date - now) / 1000);
  let index = UNITS.findIndex(([, size]) => Math.abs(seconds) >= size);
  if (index === -1) index = UNITS.length - 1;
  if (index > 0) {
    const rounded = Math.round(Math.abs(seconds) / UNITS[index][1]);
    if (rounded * UNITS[index][1] >= UNITS[index - 1][1]) index -= 1;
  }
  const [unit, size] = UNITS[index];
  return relativeFormat.format(Math.round(seconds / size), unit);
};

const dateFormats = new Map();

export const formatDate = (date, options) => {
  const key = JSON.stringify(options);
  if (!dateFormats.has(key)) dateFormats.set(key, new Intl.DateTimeFormat(undefined, options));
  return dateFormats.get(key).format(date);
};

export const toCode = (date, style) =>
  `<t:${Math.floor(date.getTime() / 1000)}:${style}>`;

export const formatTimestamp = (date, style, now) => {
  const { options } = FORMATS.find((format) => format.style === style);
  return options ? formatDate(date, options) : formatRelative(date, now);
};
