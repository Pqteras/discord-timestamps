import { memo, useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";
import { formatDate } from "../utils/timestamp";
import { drawStamp, HEIGHT, WIDTH } from "../utils/stampArt";

const DAY = 24 * 60;

function Stamp({ date }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef({ minutes: null, minuteTurn: null, tick: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const context = canvasRef.current.getContext("2d");
    const scene = sceneRef.current;
    const target = date.getHours() * 60 + date.getMinutes();
    const start = scene.minutes ?? target;
    const distance = ((target - start + DAY * 1.5) % DAY) - DAY / 2;

    const targetTurn = date.getMinutes() / 60;
    const startTurn = scene.minuteTurn ?? targetTurn;
    const turn = ((targetTurn - startTurn + 1.5) % 1) - 0.5;

    const paint = () => drawStamp(context, { date, ...scene });
    const moveTo = (progress) => {
      scene.minutes = (start + distance * progress + DAY) % DAY;
      scene.minuteTurn = (startTurn + turn * progress + 1) % 1;
      paint();
    };

    moveTo(reduceMotion ? 1 : 0);
    if (reduceMotion) return;

    const travel = animate(0, 1, { duration: 0.9, ease: [0.3, 0, 0.2, 1], onUpdate: moveTo });
    const drift = setInterval(() => {
      scene.tick += 1;
      paint();
    }, 700);

    return () => {
      travel.stop();
      clearInterval(drift);
    };
  }, [date, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      role="img"
      aria-label={`Stamp showing ${formatDate(date, { dateStyle: "full", timeStyle: "short" })}`}
      className="pixel-art block w-full"
    />
  );
}

export default memo(Stamp);
