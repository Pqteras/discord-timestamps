import { useEffect, useRef, useState } from "react";
import { usesHour12 } from "../utils/calendar";
import Pill from "./Pill";

const pad = (value) => String(value).padStart(2, "0");

const HOURS = usesHour12
  ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  : Array.from({ length: 24 }, (_, hour) => hour);
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

function NumberField({ label, value, min, max, hasFocus, onChange }) {
  const [draft, setDraft] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (hasFocus) inputRef.current.focus();
  }, [hasFocus]);

  const handleChange = (event) => {
    const text = event.target.value.replace(/\D/g, "").slice(-2);
    setDraft(text);
    if (text && Number(text) >= min && Number(text) <= max) onChange(Number(text));
  };

  const handleKeyDown = (event) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setDraft(null);
    const count = max - min + 1;
    onChange(((value - min + step + count) % count) + min);
  };

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label={label}
      value={draft ?? pad(value)}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onFocus={(event) => event.target.select()}
      onBlur={() => setDraft(null)}
      className="pixel-corners h-14 w-full min-w-0 bg-control text-center text-[36px]"
    />
  );
}

function Options({ label, options, selected, format, onSelect, columns = 6, className = "h-10" }) {
  const index = options.indexOf(selected);

  return (
    <div
      role="group"
      aria-label={label}
      className="relative grid"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {index !== -1 && (
        <Pill index={index} columns={columns} rows={Math.ceil(options.length / columns)} />
      )}
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
          className={`pixel-corners text-[22px] ${className} ${
            option === selected ? "text-white" : "hover:bg-hover"
          }`}
        >
          {format(option)}
        </button>
      ))}
    </div>
  );
}

function Clock({ date, onChange }) {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const isAfternoon = hours >= 12;
  const shownHour = usesHour12 ? hours % 12 || 12 : hours;

  const change = (nextHours, nextMinutes) => {
    const next = new Date(date);
    next.setHours(nextHours, nextMinutes, 0, 0);
    onChange(next);
  };

  const changeHour = (hour) =>
    change(usesHour12 ? (hour % 12) + (isAfternoon ? 12 : 0) : hour, minutes);

  return (
    <>
      <div className="flex items-center gap-2">
        <NumberField
          label="Hour"
          value={shownHour}
          min={HOURS[0]}
          max={HOURS.at(-1)}
          hasFocus
          onChange={changeHour}
        />
        <span className="text-[36px]" aria-hidden="true">
          :
        </span>
        <NumberField
          label="Minute"
          value={minutes}
          min={0}
          max={59}
          onChange={(minute) => change(hours, minute)}
        />
        {usesHour12 && (
          <div className="w-26 flex-none">
            <Options
              label="AM or PM"
              options={["AM", "PM"]}
              columns={2}
              className="h-14"
              selected={isAfternoon ? "PM" : "AM"}
              format={String}
              onSelect={(period) => change((hours % 12) + (period === "PM" ? 12 : 0), minutes)}
            />
          </div>
        )}
      </div>
      <p className="mt-3 mb-1 px-1 text-[18px] text-muted">Hour</p>
      <Options label="Hour" options={HOURS} selected={shownHour} format={String} onSelect={changeHour} />
      <p className="mt-2 mb-1 px-1 text-[18px] text-muted">Minute</p>
      <Options
        label="Minute"
        options={MINUTES}
        selected={minutes}
        format={pad}
        onSelect={(minute) => change(hours, minute)}
      />
    </>
  );
}

export default Clock;
