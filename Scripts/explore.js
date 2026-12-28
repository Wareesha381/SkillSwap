document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const categoryButtons = document.querySelectorAll("#categoryButtons button");
  const cards = document.querySelectorAll(".list-card");
  const listingsContainer = document.getElementById("sampleListings");

  let activeCategory = "all";

  // ---- Filtering logic ----
  function applyFilters() {
    const query = (searchInput.value || "").trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const category = card.dataset.category || "";
      const matchesSearch = query === "" || text.includes(query);
      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const show = matchesSearch && matchesCategory;
      card.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });

    updateNoResults(visibleCount);
  }

  function updateNoResults(visibleCount) {
    let noResults = listingsContainer.querySelector(".no-results");

    if (visibleCount === 0) {
      if (!noResults) {
        noResults = document.createElement("div");
        noResults.className = "no-results";
        noResults.textContent =
          "No skills match your search. Try a different keyword or category.";
        listingsContainer.appendChild(noResults);
      }
    } else if (noResults) {
      noResults.remove();
    }
  }

  // ---- Search button ----
  if (searchButton) {
    searchButton.addEventListener("click", applyFilters);
  }

  // ---- Enter key in search input ----
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyFilters();
      }
    });

    // Live search as user types (debounced lightly)
    let debounceTimer;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(applyFilters, 200);
    });
  }

  // ---- Category buttons ----
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category || "all";
      applyFilters();
    });
  });

  // Set "All Skills" active by default
  const allBtn = document.querySelector(
    '#categoryButtons button[data-category="all"]'
  );
  if (allBtn) allBtn.classList.add("active");
});