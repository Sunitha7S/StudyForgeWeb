// Filters the course cards on courses.html by title as the visitor types.
// Cards that do not match are hidden; clearing the box shows everything again.
(function () {
  function matches(title, query) {
    return title.toLowerCase().includes(query.trim().toLowerCase());
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { matches };
  }

  if (typeof document === "undefined") return;

  const input = document.querySelector("#course-search");
  const cards = document.querySelectorAll(".course");
  const empty = document.querySelector("#course-search-empty");
  if (!input || cards.length === 0) return;

  input.addEventListener("input", () => {
    let visible = 0;
    cards.forEach((card) => {
      const title = card.querySelector("h4, h5")?.textContent ?? "";
      const show = matches(title, input.value);
      card.style.display = show ? "" : "none";
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  });
})();
