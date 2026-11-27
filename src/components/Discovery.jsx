export function Discovery({ filter, setFilter }) {
  return (
    <section className="discovery" aria-label="Property search">
      <div>
        <span>Looking for</span>
        <strong>{filter === "All" ? "All properties" : filter}</strong>
      </div>
      <div>
        <span>Primary area</span>
        <strong>Karachi</strong>
      </div>
      <div className="filter-controls" role="group" aria-label="Filter properties">
        {["All", "Apartments", "Commercial"].map((item) => (
          <button
            key={item}
            className={filter.toLowerCase() === item.toLowerCase() ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
}
