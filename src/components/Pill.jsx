function Pill({ index, columns = 1, rows }) {
  const column = index % columns;
  const row = Math.floor(index / columns);

  return (
    <span
      aria-hidden="true"
      className="pill pixel-corners absolute top-0 left-0 bg-blurple"
      style={{
        width: `${100 / columns}%`,
        height: `${100 / rows}%`,
        transform: `translate(${column * 100}%, ${row * 100}%)`,
      }}
    />
  );
}

export default Pill;
