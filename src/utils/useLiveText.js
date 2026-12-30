import { useSyncExternalStore } from "react";

const subscribe = (onTick) => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
};

export const useLiveText = (getText) =>
  useSyncExternalStore(subscribe, () => getText(new Date()));
