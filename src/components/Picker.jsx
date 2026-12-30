import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { quickSpring } from "../utils/motion";
import Value from "./Value";

function Picker({ label, value, open, onOpenChange, popoverClass, children }) {
  const isOpen = open === label;
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  const close = useCallback(
    () => onOpenChange((current) => (current === label ? null : current)),
    [label, onOpenChange],
  );

  useEffect(() => {
    if (!isOpen) return;
    const root = rootRef.current;
    const trigger = triggerRef.current;
    const handlePointerDown = (event) => {
      if (!root.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      const { activeElement } = document;
      if (activeElement === document.body || root.contains(activeElement)) trigger.focus();
    };
  }, [isOpen, close]);

  return (
    <div
      ref={rootRef}
      className="min-w-0"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !rootRef.current.contains(relatedTarget)) close();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}, ${value}`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => onOpenChange(isOpen ? null : label)}
        className="pixel-corners pixel-button h-12 w-full truncate bg-control px-2 pb-1 text-[22px] sm:text-[24px] md:text-[21px] lg:text-[24px]"
      >
        <Value>{value}</Value>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={label}
            initial={{ opacity: 0, scale: 0.9, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={quickSpring}
            className={`pixel-popover top-full z-10 mt-3 will-change-transform p-3 ${popoverClass}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Picker;
