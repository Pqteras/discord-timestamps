import { motion, useAnimate } from "motion/react";
import { spring } from "../utils/motion";
import { formatDate, formatTimestamp, toCode } from "../utils/timestamp";
import { useLiveText } from "../utils/useLiveText";
import CopyButton from "./CopyButton";
import Stamp from "./Stamp";
import Value from "./Value";

function DiscordPreview({ date, style }) {
  const [stampRef, animate] = useAnimate();
  const code = toCode(date, style);
  const text = useLiveText((now) => formatTimestamp(date, style, now));
  const sentAt = useLiveText((now) => formatDate(now, { timeStyle: "short" }));

  const pressStamp = () =>
    animate(
      stampRef.current,
      { scale: [1, 0.93, 1.02, 1], rotate: [0, -2, 0.5, 0] },
      { duration: 0.5, times: [0, 0.3, 0.7, 1], ease: "easeOut" },
    );

  return (
    <>
      <p className="flex h-10 items-center md:h-11 gap-2 border-b-4 border-ground px-4 text-[24px]">
        <span className="text-muted" aria-hidden="true">
          #
        </span>
        events
      </p>

      <div className="flex gap-3 p-3 sm:p-4">
        <span className="pixel-corners hidden size-11 flex-none place-items-center bg-control sm:grid">
          <img src="/timestamp.svg" alt="" className="pixel-art size-8" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline gap-2">
            <span className="text-[22px]">DiscordStamps</span>
            <span className="text-[18px] text-muted">
              Today at {sentAt}
            </span>
          </p>
          <p className="mt-0.5 mb-3 flex min-h-7 flex-wrap items-center gap-x-1.5 text-[18px] sm:text-[20px]">
            <span>Starts</span>
            <span className="relative isolate inline-block px-1.5 py-0.5">
              <motion.span
                layout
                layoutDependency={text}
                transition={spring}
                className="absolute inset-0 -z-10 bg-control"
              />
              <Value>{text}</Value>
            </span>
          </p>
          <div ref={stampRef} className="max-w-[250px] md:max-w-[375px]">
            <Stamp date={date} />
          </div>
        </div>
      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="pixel-corners flex items-center gap-2 bg-control p-1.5 pl-4">
          <p className="min-w-0 flex-1 truncate text-[20px] select-all sm:text-[22px]">
            <Value>{code}</Value>
          </p>
          <CopyButton code={code} onCopy={pressStamp} />
        </div>
      </div>
    </>
  );
}

export default DiscordPreview;
