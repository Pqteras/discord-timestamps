import { createPen } from "./pixels";
import { sceneAt } from "./scene";

export const WIDTH = 125;
export const HEIGHT = 92;

const LEFT = 6;
const TOP = 6;
const RIGHT = WIDTH - 6;
const BOTTOM = HEIGHT - 6;

const CLOCK = { x: 95, y: 44 };

const STARS = [
  [56, 14], [64, 26], [72, 11], [76, 34], [112, 16], [115, 38], [60, 42], [48, 30], [106, 10],
];

const CLOUDS = [
  [58, 17, 13],
  [104, 24, 11],
];

const HOUSES = [
  { x: 52, y: 63, width: 11 },
  { x: 65, y: 59, width: 9 },
  { x: 74, y: 65, width: 9 },
  { x: 109, y: 61, width: 10 },
];

const MONTHS = "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ");

const drawPaper = (context, pen) => {
  pen.rect(0, 0, WIDTH, HEIGHT, "#fff");
  const punch = (x, y, width, height) => context.clearRect(x, y, width, height);
  for (let x = 3; x < WIDTH - 3; x += 6) {
    punch(x, 0, 3, 2);
    punch(x, HEIGHT - 2, 3, 2);
  }
  for (let y = 3; y < HEIGHT - 3; y += 6) {
    punch(0, y, 2, 3);
    punch(WIDTH - 2, y, 2, 3);
  }
};

const drawHill = (pen, fill, heightAt) => {
  for (let x = LEFT; x < RIGHT; x++) {
    const y = Math.round(heightAt(x));
    pen.rect(x, y, 1, BOTTOM - y, fill);
  }
};

const drawHouse = (pen, colors, { x, y, width }) => {
  pen.rect(x, y, width, BOTTOM - y, colors.mid);
  const peak = Math.floor(width / 2);
  for (let row = 0; row <= peak; row++) {
    pen.rect(x + peak - row, y - peak + row, width - (peak - row) * 2, 1, colors.near);
  }
  pen.rect(x + 2, y + 4, 2, 3, colors.windows);
  pen.rect(x + width - 4, y + 4, 2, 3, colors.windows);
};

const drawTower = (pen, { colors, hourTurn, minuteTurn }) => {
  const { x, y } = CLOCK;

  pen.rect(x, 9, 1, 5, colors.roof);
  for (let row = 0; row < 16; row++) {
    const half = Math.floor(row * 0.85);
    pen.rect(x - half, 13 + row, half * 2 + 1, 1, colors.roof);
    pen.rect(x + Math.ceil(half * 0.4), 13 + row, Math.floor(half * 0.6) + 1, 1, colors.roofShade);
  }

  pen.rect(x - 13, 31, 27, BOTTOM - 31, colors.stone);
  pen.rect(x + 8, 31, 6, BOTTOM - 31, colors.shade);
  for (const ledge of [29, 58]) {
    pen.rect(x - 15, ledge, 31, 2, colors.stone);
    pen.rect(x + 8, ledge, 8, 2, colors.shade);
    pen.rect(x - 13, ledge + 2, 27, 1, colors.shade);
  }

  pen.disc(x, y, 11, colors.roofShade);
  pen.disc(x, y, 10, "#fffdf6");
  for (const [dx, dy] of [[0, -9], [9, 0], [0, 9], [-9, 0]]) {
    pen.rect(x + dx, y + dy, 1, 1, "#1b2350");
  }
  const hand = (turn, length, fill) =>
    pen.line(
      x,
      y,
      x + Math.round(Math.sin(turn * Math.PI * 2) * length),
      y - Math.round(Math.cos(turn * Math.PI * 2) * length),
      fill,
    );
  hand(minuteTurn, 8, "#1b2350");
  hand(hourTurn, 5, "#d8432b");
  pen.rect(x, y, 1, 1, "#1b2350");

  for (const left of [x - 8, x + 1]) {
    pen.rect(left + 1, 64, 3, 1, colors.windows);
    pen.rect(left, 65, 5, 8, colors.windows);
  }
};

const drawDate = (pen, date) => {
  const month = MONTHS[date.getMonth()];
  const lines = [
    [String(date.getDate()), 11, 11, 4],
    [`${month} ${date.getFullYear()}`, 11, 35, 1],
  ];
  for (const [value, x, y, size] of lines) {
    pen.text(value, x, y + 1, "rgb(11 19 56 / 0.45)", size);
    pen.text(value, x, y, "#fff", size);
  }
};

export const drawStamp = (context, { date, minutes, minuteTurn, tick }) => {
  const pen = createPen(context);
  const scene = sceneAt(minutes);
  const { colors, orb } = scene;
  colors.roofShade = colors.roof.map((channel) => channel * 0.76);

  context.clearRect(0, 0, WIDTH, HEIGHT);
  drawPaper(context, pen);

  context.save();
  context.beginPath();
  context.rect(LEFT, TOP, RIGHT - LEFT, BOTTOM - TOP);
  context.clip();

  pen.bands(LEFT, TOP, RIGHT - LEFT, BOTTOM - TOP - 12, colors.skyTop, colors.skyBottom, 7);
  if (scene.stars) {
    STARS.forEach(([x, y], i) => {
      const isDim = (i * 4 + tick) % 9 === 0;
      pen.rect(x, y, 1, 1, isDim ? "rgb(255 255 255 / 0.3)" : "#fff");
    });
  }

  pen.disc(orb.x, orb.y, scene.isDay ? 7 : 5, colors.orb);
  if (!scene.stars) {
    const sky = RIGHT - LEFT + 20;
    for (const [start, y, width] of CLOUDS) {
      const x = LEFT - 15 + ((start - LEFT + 15 + tick) % sky);
      pen.rect(x + 3, y - 2, width - 7, 2, "rgb(255 255 255 / 0.85)");
      pen.rect(x, y, width, 2, "rgb(255 255 255 / 0.85)");
    }
  }

  drawHill(pen, colors.far, (x) => 64 - Math.sin((x - 4) / 15) * 5);
  HOUSES.forEach((house) => drawHouse(pen, colors, house));
  drawTower(pen, { ...scene, minuteTurn });
  drawHill(pen, colors.near, (x) => 73 - Math.cos((x - 14) / 26) * 6);
  drawDate(pen, date);
  context.restore();
};
