import { memo, useState } from "react";
import { formatDate } from "../utils/timestamp";
import Calendar from "./Calendar";
import Clock from "./Clock";
import Picker from "./Picker";

function DateTimePicker({ date, onChange }) {
  const [open, setOpen] = useState(null);

  const selectDay = (day) => {
    const next = new Date(day);
    next.setHours(date.getHours(), date.getMinutes(), 0, 0);
    onChange(next);
    setOpen(null);
  };

  const selectNow = () => {
    const now = new Date();
    now.setSeconds(0, 0);
    onChange(now);
  };

  return (
    <div className="relative z-10 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] gap-2">
      <Picker
        label="Date"
        value={formatDate(date, { dateStyle: "medium" })}
        open={open}
        onOpenChange={setOpen}
        popoverClass="left-0 w-full max-w-80 origin-top-left"
      >
        <Calendar date={date} onSelect={selectDay} />
      </Picker>
      <Picker
        label="Time"
        value={formatDate(date, { timeStyle: "short" })}
        open={open}
        onOpenChange={setOpen}
        popoverClass="right-0 w-full max-w-80 origin-top"
      >
        <Clock date={date} onChange={onChange} />
      </Picker>
      <button
        type="button"
        onClick={selectNow}
        className="pixel-corners pixel-button h-12 bg-control px-4 pb-1 text-[22px] sm:text-[24px]"
      >
        Now
      </button>
    </div>
  );
}

export default memo(DateTimePicker);
