function Value({ children }) {
  return (
    <span key={children} className="value inline-block">
      {children}
    </span>
  );
}

export default Value;
