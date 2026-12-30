import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { addDays, addMonths, firstWeekday, isSameDay } from "../utils/calendar";
import { quickSpring, spring } from "../utils/motion";
import { formatDate } from "../utils/timestamp";
import Pill from "./Pill";

const KEY_MOVES = {
  ArrowLeft: (day) => addDays(day, -1),
  ArrowRight: (day) => addDays(day, 1),
  ArrowUp: (day) => addDays(day, -7),
  ArrowDown: (day) => addDays(day, 7),
  PageUp: (day) => addMonths(day, -1),
  PageDown: (day) => addMonths(day, 1),
};

const pageVariants = {
  enter: (direction) => ({ x: `${direction * 100}%` }),
  center: { x: 0 },
  exit: (direction) => ({ x: `${direction * -100}%` }),
};

const range = (length) => Array.from({ length }, (_, i) => i);

function NavButton({ label, direction, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="pixel-corners grid size-10 place-items-center hover:bg-hover"
    >
      <svg viewBox="0 0 8 8" className="size-4" shapeRendering="crispEdges" aria-hidden="true">
        <path
          d="M4 1h1v1H4zM3 2h1v1H3zM2 3h1v2H2zM3 5h1v1H3zM4 6h1v1H4z"
          fill="currentColor"
          transform={direction > 0 ? "matrix(-1 0 0 1 8 0)" : undefined}
        />
      </svg>
    </button>
  );
}

function Calendar({ date, onSelect }) {
  const [{ cursor, direction }, setView] = useState({ cursor: date, direction: 0 });
  const [isPickingMonth, setIsPickingMonth] = useState(false);
  const pagesRef = useRef(null);
  const hasMounted = useRef(false);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const page = `${year}-${month}`;

  const moveTo = (next) => {
    const months = (next.getFullYear() - year) * 12 + next.getMonth() - month;
    setView({ cursor: next, direction: Math.sign(months) });
  };

  useEffect(() => {
    const pages = pagesRef.current;
    if (!hasMounted.current || pages?.contains(document.activeElement)) {
      pages?.querySelector(`[data-page="${page}"] [tabindex="0"]`)?.focus();
    }
    hasMounted.current = true;
  }, [cursor, page]);

  const monthStart = new Date(year, month, 1);
  const gridStart = addDays(monthStart, -((monthStart.getDay() - firstWeekday + 7) % 7));
  const dateIndex = Math.round((new Date(date).setHours(12) - gridStart) / 86400000 - 0.5);
  const today = new Date();
  const step = isPickingMonth ? 12 : 1;
  const unit = isPickingMonth ? "year" : "month";

  const handleKeyDown = (event) => {
    const move = KEY_MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    moveTo(move(cursor));
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <NavButton
          label={`Previous ${unit}`}
          direction={-1}
          onClick={() => moveTo(addMonths(cursor, -step))}
        />
        <button
          type="button"
          aria-label={isPickingMonth ? "Back to days" : "Choose month and year"}
          onClick={() => setIsPickingMonth(!isPickingMonth)}
          className="pixel-corners h-10 px-3 text-[24px] hover:bg-hover"
        >
          <span aria-live="polite">
            {isPickingMonth ? year : formatDate(cursor, { month: "long", year: "numeric" })}
          </span>
        </button>
        <NavButton
          label={`Next ${unit}`}
          direction={1}
          onClick={() => moveTo(addMonths(cursor, step))}
        />
      </div>

      <div className="relative h-69 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          {isPickingMonth ? (
            <motion.div
              key="months"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={quickSpring}
              className="relative grid h-full w-full grid-cols-3 grid-rows-4"
            >
              <Pill index={month} columns={3} rows={4} />
              {range(12).map((index) => (
                <button
                  key={index}
                  type="button"
                  aria-pressed={index === month}
                  onClick={() => {
                    moveTo(addMonths(cursor, index - month));
                    setIsPickingMonth(false);
                  }}
                  className={`pixel-corners text-[22px] ${
                    index === month ? "text-white" : "hover:bg-hover"
                  }`}
                >
                  {formatDate(new Date(year, index, 1), { month: "short" })}
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="days"
              ref={pagesRef}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={quickSpring}
              onKeyDown={handleKeyDown}
              className="w-full"
            >
              <div className="grid grid-cols-7 text-center text-[18px] text-muted" aria-hidden="true">
                {range(7).map((index) => (
                  <span key={index} className="py-1.5">
                    {formatDate(addDays(gridStart, index), { weekday: "short" })}
                  </span>
                ))}
              </div>
              <div className="relative">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={page}
                    data-page={page}
                    custom={direction}
                    variants={pageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={spring}
                    className="relative grid w-full grid-cols-7"
                  >
                    {dateIndex >= 0 && dateIndex < 42 && (
                      <Pill index={dateIndex} columns={7} rows={6} />
                    )}
                    {range(42).map((index) => {
                      const day = addDays(gridStart, index);
                      const isSelected = isSameDay(day, date);
                      const isToday = isSameDay(day, today);
                      return (
                        <button
                          key={index}
                          type="button"
                          tabIndex={isSameDay(day, cursor) ? 0 : -1}
                          aria-label={formatDate(day, { dateStyle: "full" })}
                          aria-pressed={isSelected}
                          aria-current={isToday ? "date" : undefined}
                          onClick={() => onSelect(day)}
                          className={`pixel-corners h-10 text-[22px] ${
                            isSelected ? "text-white" : "hover:bg-hover"
                          } ${!isSelected && isToday ? "bg-control" : ""} ${
                            !isSelected && day.getMonth() !== month ? "text-muted opacity-50" : ""
                          }`}
                        >
                          {day.getDate()}
                        </button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default Calendar;
