import { useRef } from "react";

export function Discovery({ filter, setFilter }) {
  const sectionRef = useRef(null);

  const handleSelectFilter = (item) => {
    setFilter(item);

    const el = sectionRef.current;
    if (!el) return;

    const nav = document.querySelector(".site-nav");
    const navOffset = nav ? nav.getBoundingClientRect().height + 12 : 96;
    const currentTop = el.getBoundingClientRect().top;

    if (Math.abs(currentTop - navOffset) > 24) {
      const targetTop = currentTop + window.scrollY - navOffset;
      if (window.lenis) {
        window.lenis.scrollTo(targetTop, { duration: 0.7 });
      } else {
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    }
  };

  return (
    <section ref={sectionRef} className="discovery" aria-label="Property search">
      <div>
        <span>Looking for</span>
        <strong>{filter === "All" ? "All properties" : filter}</strong>
      </div>
      <div>
        <span>Primary area</span>
        <strong>Karachi</strong>
      </div>
      <div className="filter-controls" role="group" aria-label="Filter properties">
        {["All", "Apartments", "Commercial"].map((item) => {
          const isActive = filter.toLowerCase() === item.toLowerCase();
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              className={isActive ? "active" : ""}
              onClick={() => handleSelectFilter(item)}
            >
              {item}
            </button>
          );
        })}
      </div>
    </section>
  );
}
