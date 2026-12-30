import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { quickSpring } from "../utils/motion";

function CopyButton({ code, onCopy }) {
  const [status, setStatus] = useState("Copy");

  useEffect(() => {
    if (status === "Copy") return;
    const timer = setTimeout(() => setStatus("Copy"), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
      onCopy();
    } catch {
      setStatus("Failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="pixel-corners pixel-button relative h-11 w-24 flex-none overflow-hidden bg-blurple pb-1 text-[24px] text-white"
    >
      <span role="status">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={status}
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={quickSpring}
          >
            {status}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

export default CopyButton;
