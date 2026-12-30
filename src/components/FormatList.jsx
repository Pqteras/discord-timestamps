import { memo } from "react";
import { FORMATS, formatTimestamp } from "../utils/timestamp";
import { useLiveText } from "../utils/useLiveText";
import Pill from "./Pill";
import Value from "./Value";

const FormatRow = memo(function FormatRow({ date, style, name, isSelected, onSelect }) {
  const text = useLiveText((now) => formatTimestamp(date, style, now));

  return (
    <button
      type="button"
      title={name}
      aria-pressed={isSelected}
      onClick={() => onSelect(style)}
      className={`pixel-corners min-h-9 px-3 text-left text-[18px] min-[400px]:text-[21px] md:min-h-11 md:text-[19px] lg:text-[23px] ${
        isSelected ? "text-white" : "text-muted hover:text-text"
      }`}
    >
      <Value>{text}</Value>
    </button>
  );
});

function FormatList({ date, selected, onSelect }) {
  return (
    <div
      role="group"
      aria-label="Format"
      className="relative mt-3 grid flex-1 auto-rows-fr"
    >
      <Pill
        index={FORMATS.findIndex(({ style }) => style === selected)}
        rows={FORMATS.length}
      />
      {FORMATS.map(({ style, name }) => (
        <FormatRow
          key={style}
          date={date}
          style={style}
          name={name}
          isSelected={style === selected}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default FormatList;
