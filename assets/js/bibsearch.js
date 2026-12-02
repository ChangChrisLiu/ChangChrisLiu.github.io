const index = document.querySelector(".archive-index");

if (index) {
  const controls = index.querySelector(".archive-controls");
  const input = index.querySelector("#bibsearch");
  const status = index.querySelector("#bibsearch-status");
  const empty = index.querySelector(".archive-empty");
  const buttons = [...controls.querySelectorAll("[data-kind]")];
  const lists = [...index.querySelectorAll("ol.bibliography")];
  const records = [...index.querySelectorAll(".paper-record")].map((paper) => ({
    paper,
    row: paper.closest("li"),
    text: paper.dataset.search.toLowerCase(),
  }));
  let kind = "all";

  function filter() {
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const { paper, row, text } of records) {
      const shown = (kind === "all" || paper.dataset.publicationType === kind) && terms.every((term) => text.includes(term));
      row.hidden = !shown;
      if (shown) count++;
    }
    for (const list of lists) {
      list.hidden = !list.querySelector("li:not([hidden])");
      list.previousElementSibling.hidden = list.hidden;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.kind === kind));
    empty.hidden = count > 0;
    status.textContent = count + (count === 1 ? " publication" : " publications");
  }

  function readHash() {
    let hash = "";
    try {
      hash = decodeURIComponent(location.hash.slice(1));
    } catch {
      // A malformed fragment leaves the complete index available.
    }
    const target = hash && document.getElementById(hash);
    input.value = target ? "" : hash;
    kind = "all";
    filter();
    if (target && target.matches(".paper-record")) target.scrollIntoView();
  }

  function filterFromControls() {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    filter();
  }

  controls.querySelector(".archive-count").textContent = records.length;
  controls.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      kind = button.dataset.kind;
      filterFromControls();
    });
  }
  input.addEventListener("input", filterFromControls);
  window.addEventListener("hashchange", readHash);
  readHash();
}
