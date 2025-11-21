function Btn({ name, children }) {
  return (
    <div>
      <button className="btn">
        {name}
        {children}
      </button>
    </div>
  );
}

export default Btn;
