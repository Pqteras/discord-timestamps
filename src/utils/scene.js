const NIGHT = {
  skyTop: "#0b1338",
  skyBottom: "#33479a",
  far: "#28397f",
  mid: "#1b2963",
  near: "#111b47",
  stone: "#6374b5",
  shade: "#4a5a98",
  roof: "#2f3d7c",
  orb: "#f4f1dc",
  windows: "#ffd76a",
};

const DAWN = {
  skyTop: "#3f57b5",
  skyBottom: "#ffb793",
  far: "#c98f9f",
  mid: "#7f6a9b",
  near: "#484880",
  stone: "#ffe3d1",
  shade: "#dcaea6",
  roof: "#9a4c5c",
  orb: "#fff0c4",
  windows: "#ffd76a",
};

const DAY = {
  skyTop: "#1b63e0",
  skyBottom: "#97d5ff",
  far: "#74aeea",
  mid: "#3f80d2",
  near: "#1d53a6",
  stone: "#fff8ee",
  shade: "#d2daec",
  roof: "#e5563c",
  orb: "#ffe27a",
  windows: "#2b67b8",
};

const DUSK = {
  skyTop: "#2a3a94",
  skyBottom: "#ff9063",
  far: "#bd647b",
  mid: "#6f4781",
  near: "#3a2f68",
  stone: "#ffd3b6",
  shade: "#cf9190",
  roof: "#84364f",
  orb: "#ffd08a",
  windows: "#ffd76a",
};

const KEYFRAMES = [
  [0, NIGHT],
  [4.5, NIGHT],
  [6.5, DAWN],
  [9, DAY],
  [16.5, DAY],
  [19.5, DUSK],
  [21.5, NIGHT],
  [24, NIGHT],
];

const SUNRISE = 6;
const SUNSET = 20;

const channels = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

const mix = (from, to, amount) => {
  const end = channels(to);
  return channels(from).map((channel, i) => channel + (end[i] - channel) * amount);
};

export const sceneAt = (minutes) => {
  const hour = minutes / 60;
  const next = KEYFRAMES.findIndex(([at]) => at > hour);
  const [startHour, start] = KEYFRAMES[next - 1];
  const [endHour, end] = KEYFRAMES[next];
  const amount = (hour - startHour) / (endHour - startHour);

  const colors = Object.fromEntries(
    Object.keys(start).map((key) => [key, mix(start[key], end[key], amount)]),
  );

  const isDay = hour >= SUNRISE && hour < SUNSET;
  const progress = isDay
    ? (hour - SUNRISE) / (SUNSET - SUNRISE)
    : ((hour - SUNSET + 24) % 24) / (24 - SUNSET + SUNRISE);

  return {
    colors,
    isDay,
    orb: {
      x: Math.round(48 + progress * 32),
      y: Math.round(66 - Math.sin(progress * Math.PI) * 46),
    },
    stars: hour >= 21 || hour < 5,
    hourTurn: (hour % 12) / 12,
  };
};
