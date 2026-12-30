import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { motion, MotionConfig, stagger } from "motion/react";
import DateTimePicker from "./components/DateTimePicker";
import DiscordPreview from "./components/DiscordPreview";
import FormatList from "./components/FormatList";
import { spring } from "./utils/motion";

const page = {
  shown: { transition: { delayChildren: stagger(0.09) } },
};

const rise = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { ...spring, visualDuration: 0.6 } },
};

const stampDown = {
  hidden: { opacity: 0, scale: 1.8, rotate: -20 },
  shown: { opacity: 1, scale: 1, rotate: 0, transition: { ...spring, bounce: 0.4 } },
};

const nextFullHour = () => {
  const date = new Date();
  date.setHours(date.getHours() + 1, 0, 0, 0);
  return date;
};

function App() {
  const [date, setDate] = useState(nextFullHour);
  const [style, setStyle] = useState("R");

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={page}
        initial="hidden"
        animate="shown"
        className="mx-auto flex min-h-dvh max-w-250 flex-col justify-center gap-4 p-4 sm:gap-5 sm:px-8"
      >
        <motion.header
          variants={rise}
          className="flex flex-col gap-x-6 gap-y-1 md:flex-row md:items-center md:justify-between"
        >
          <h1 className="flex items-center gap-3 text-[36px] leading-none sm:text-[44px]">
            <motion.img
              variants={stampDown}
              src="/timestamp.svg"
              alt=""
              className="pixel-art size-8 sm:size-12"
            />
            DiscordStamps
          </h1>
          <p className="text-[18px] text-muted sm:text-[22px]">
            Paste the code. Everyone sees their own time.
          </p>
        </motion.header>

        <main className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <motion.section
            variants={rise}
            aria-label="Date, time and format"
            className="pixel-panel z-10 flex flex-col p-3 sm:p-4"
          >
            <DateTimePicker date={date} onChange={setDate} />
            <FormatList date={date} selected={style} onSelect={setStyle} />
          </motion.section>

          <motion.section
            variants={rise}
            aria-label="Preview in Discord"
            className="pixel-panel [--panel-color:var(--chat)]"
          >
            <DiscordPreview date={date} style={style} />
          </motion.section>
        </main>
      </motion.div>
      <Analytics />
    </MotionConfig>
  );
}

export default App;
