const GLYPHS = {
  0: ["###", "#.#", "#.#", "#.#", "###"],
  1: [".#.", "##.", ".#.", ".#.", "###"],
  2: ["###", "..#", "###", "#..", "###"],
  3: ["###", "..#", ".##", "..#", "###"],
  4: ["#.#", "#.#", "###", "..#", "..#"],
  5: ["###", "#..", "###", "..#", "###"],
  6: ["###", "#..", "###", "#.#", "###"],
  7: ["###", "..#", "..#", "..#", "..#"],
  8: ["###", "#.#", "###", "#.#", "###"],
  9: ["###", "#.#", "###", "..#", "###"],
  A: [".#.", "#.#", "###", "#.#", "#.#"],
  B: ["##.", "#.#", "##.", "#.#", "##."],
  C: [".##", "#..", "#..", "#..", ".##"],
  D: ["##.", "#.#", "#.#", "#.#", "##."],
  E: ["###", "#..", "##.", "#..", "###"],
  F: ["###", "#..", "##.", "#..", "#.."],
  G: [".##", "#..", "#.#", "#.#", ".##"],
  J: ["..#", "..#", "..#", "#.#", ".#."],
  L: ["#..", "#..", "#..", "#..", "###"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  O: [".#.", "#.#", "#.#", "#.#", ".#."],
  P: ["##.", "#.#", "##.", "#..", "#.."],
  R: ["##.", "#.#", "##.", "#.#", "#.#"],
  S: [".##", "#..", ".#.", "..#", "##."],
  T: ["###", ".#.", ".#.", ".#.", ".#."],
  U: ["#.#", "#.#", "#.#", "#.#", "###"],
  V: ["#.#", "#.#", "#.#", "#.#", ".#."],
  Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
  " ": ["..", "..", "..", "..", ".."],
};

export const createPen = (context) => {
  const color = (value) => {
    context.fillStyle = Array.isArray(value)
      ? `rgb(${value.map(Math.round).join(",")})`
      : value;
  };

  const rect = (x, y, width, height, fill) => {
    color(fill);
    context.fillRect(x, y, width, height);
  };

  const line = (x0, y0, x1, y1, fill) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      rect(
        Math.round(x0 + ((x1 - x0) * i) / steps),
        Math.round(y0 + ((y1 - y0) * i) / steps),
        1,
        1,
        fill,
      );
    }
  };

  const disc = (cx, cy, radius, fill) => {
    for (let y = -radius; y <= radius; y++) {
      const half = Math.floor(Math.sqrt((radius + 0.4) ** 2 - y ** 2));
      rect(cx - half, cy + y, half * 2 + 1, 1, fill);
    }
  };

  const bands = (x, y, width, height, from, to, count) => {
    const size = Math.ceil(height / count);
    for (let i = 0; i < count; i++) {
      const amount = i / (count - 1);
      rect(
        x,
        y + i * size,
        width,
        size,
        from.map((channel, j) => channel + (to[j] - channel) * amount),
      );
    }
  };

  const text = (value, x, y, fill, size = 1) => {
    let left = x;
    for (const character of value) {
      const glyph = GLYPHS[character];
      if (!glyph) continue;
      glyph.forEach((row, rowIndex) =>
        [...row].forEach((cell, column) => {
          if (cell === "#") {
            rect(left + column * size, y + rowIndex * size, size, size, fill);
          }
        }),
      );
      left += (glyph[0].length + 1) * size;
    }
  };

  return { rect, line, disc, bands, text };
};
