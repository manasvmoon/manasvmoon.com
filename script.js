/* ==========================================================================
   Manas Moon — Personal Website Scripts
   Plain Vanilla JavaScript (no frameworks, no localStorage, no inline JS)
   ========================================================================== */

(function applySessionTheme() {
  try {
    if (sessionStorage.getItem("theme") === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initIconLabels();
  initBookshelf();
});

/**
 * Theme Toggle
 * - New visit starts in Dark mode.
 * - Switching to Light mode persists only in sessionStorage for the current tab.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const root = document.documentElement;

  function syncButton(theme) {
    const isLight = theme === "light";
    toggleBtn.setAttribute("aria-pressed", String(isLight));
    toggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  }

  syncButton(root.getAttribute("data-theme") || "dark");

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    try {
      sessionStorage.setItem("theme", next);
    } catch {
      /* Ignore storage restriction */
    }
    syncButton(next);
  });
}

/**
 * Inline Icon Labels
 * - Keeps hover/focus labels inside the horizontal viewport bounds.
 * - On touch devices, tapping a past-venture icon reveals its name without navigating.
 * - Real external <a> links are never intercepted or altered on click.
 */
function initIconLabels() {
  const items = document.querySelectorAll(".icon-item");
  if (!items.length) return;

  function adjustLabelShift(item) {
    item.style.setProperty("--tip-shift", "0px");
    const rect = item.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const halfWidth = Math.max(48, (item.dataset.label || "").length * 3.8 + 14);
    const margin = 12;

    if (center - halfWidth < margin) {
      item.style.setProperty("--tip-shift", `${Math.round(margin - (center - halfWidth))}px`);
    } else if (center + halfWidth > window.innerWidth - margin) {
      item.style.setProperty("--tip-shift", `${Math.round(window.innerWidth - margin - (center + halfWidth))}px`);
    }
  }

  function closeStaticLabels(exceptItem = null) {
    document.querySelectorAll(".icon-item--static.is-label-open").forEach((openItem) => {
      if (openItem !== exceptItem) {
        openItem.classList.remove("is-label-open");
      }
    });
  }

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => adjustLabelShift(item));
    item.addEventListener("focus", () => adjustLabelShift(item));

    if (item.classList.contains("icon-item--static")) {
      item.addEventListener("click", (event) => {
        const isTouch =
          event.pointerType === "touch" ||
          window.matchMedia("(hover: none)").matches ||
          window.matchMedia("(pointer: coarse)").matches;

        if (!isTouch) return;

        event.stopPropagation();
        adjustLabelShift(item);
        const willOpen = !item.classList.contains("is-label-open");
        closeStaticLabels(willOpen ? item : null);
        item.classList.toggle("is-label-open", willOpen);
      });
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".icon-item--static")) {
      closeStaticLabels();
    }
  });
}

/**
 * 3D Bookshelf Interaction (recreated from eshaankansal.com)
 * - Works automatically for any number of .book buttons in index.html.
 * - Reads optional data-width, data-height, data-depth, data-spine-bg, data-spine-text
 *   with sensible defaults so adding new books is effortless.
 * - Click/tap a book to bring it forward and show its title/author underneath.
 * - Click/tap again (or press Escape) to return it to the shelf.
 */
function initBookshelf() {
  const scrollContainer = document.getElementById("bookshelf-scroll");
  const shelf = document.getElementById("bookshelf");
  const fade = document.getElementById("bookshelf-fade");
  const nextBtn = document.getElementById("bookshelf-next");
  const placeholder = document.getElementById("book-caption-placeholder");
  const selectedLine = document.getElementById("book-caption-selected");
  const captionTitle = document.getElementById("book-caption-title");
  const captionSep = selectedLine ? selectedLine.querySelector(".book-caption-sep") : null;
  const captionAuthor = document.getElementById("book-caption-author");

  if (!scrollContainer || !shelf || !placeholder || !selectedLine || !captionTitle || !captionAuthor) {
    return;
  }

  const books = Array.from(shelf.querySelectorAll(".book"));
  if (!books.length) return;

  books.forEach((book, index) => {
    const img = book.querySelector("img");
    if (!img) return;

    const width = Number(book.dataset.width) || 120;
    const height = Number(book.dataset.height) || 174;
    const depth = Number(book.dataset.depth) || 18;
    const spineBg = book.dataset.spineBg || "#f5f2eb";
    const spineText = book.dataset.spineText || "dark";

    book.style.setProperty("--book-w", `${width}px`);
    book.style.setProperty("--book-h", `${height}px`);
    book.style.setProperty("--depth", `${depth}px`);
    book.style.setProperty("--half-depth", `${depth / 2}px`);
    book.style.setProperty("--spine-bg", spineBg);
    book.style.zIndex = String(index);

    // Front cover face
    const front = document.createElement("span");
    front.className = "book-front";
    front.appendChild(img);

    const frontShade = document.createElement("span");
    frontShade.className = "book-front-shade";
    frontShade.setAttribute("aria-hidden", "true");
    front.appendChild(frontShade);

    // 3D spine face
    const spine = document.createElement("span");
    spine.className = "book-spine";
    spine.setAttribute("data-spine-text", spineText);

    const spineInner = document.createElement("span");
    spineInner.className = "book-spine-inner";
    const spineLabel = document.createElement("span");
    spineLabel.className = "book-spine-label";

    const author = (book.dataset.author || "").trim();
    const title = (book.dataset.title || "").trim();
    const authorParts = author.split(/\s+/).filter(Boolean);
    spineLabel.textContent = authorParts.length ? authorParts[authorParts.length - 1] : title;

    spineInner.appendChild(spineLabel);
    spine.appendChild(spineInner);

    const spineShade = document.createElement("span");
    spineShade.className = "book-spine-shade";
    spineShade.setAttribute("aria-hidden", "true");
    spine.appendChild(spineShade);

    // Top paper edge face
    const topEdge = document.createElement("span");
    topEdge.className = "book-top";
    topEdge.setAttribute("aria-hidden", "true");

    book.appendChild(front);
    book.appendChild(spine);
    book.appendChild(topEdge);
  });

  let activeBook = null;

  function syncScrollIndicators() {
    if (!fade || !nextBtn) return;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    const atEnd = maxScroll <= 4 || scrollContainer.scrollLeft >= maxScroll - 4;
    fade.classList.toggle("is-hidden", atEnd);
    nextBtn.classList.toggle("is-hidden", atEnd);
  }

  function clearSelection() {
    if (!activeBook) return;
    const prevIndex = books.indexOf(activeBook);
    activeBook.classList.remove("is-selected");
    activeBook.setAttribute("aria-pressed", "false");
    activeBook.style.zIndex = String(prevIndex);
    activeBook = null;

    placeholder.hidden = false;
    selectedLine.hidden = true;
  }

  function selectBook(book) {
    if (activeBook === book) {
      clearSelection();
      return;
    }

    if (activeBook) {
      const prevIndex = books.indexOf(activeBook);
      activeBook.classList.remove("is-selected");
      activeBook.setAttribute("aria-pressed", "false");
      activeBook.style.zIndex = String(prevIndex);
    }

    activeBook = book;
    book.classList.add("is-selected");
    book.setAttribute("aria-pressed", "true");
    book.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });

    const title = book.dataset.title || "";
    const author = book.dataset.author || "";

    captionTitle.textContent = title;
    captionAuthor.textContent = author;
    if (captionSep) {
      captionSep.style.display = author ? "inline" : "none";
    }
    captionAuthor.style.display = author ? "inline" : "none";

    placeholder.hidden = true;
    selectedLine.hidden = false;
  }

  books.forEach((book) => {
    book.addEventListener("click", (event) => {
      event.stopPropagation();
      selectBook(book);
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({ left: 260, behavior: "smooth" });
    });
  }

  scrollContainer.addEventListener("scroll", syncScrollIndicators, { passive: true });
  window.addEventListener("resize", syncScrollIndicators);
  syncScrollIndicators();

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeBook) {
      const prev = activeBook;
      clearSelection();
      prev.focus();
    }
  });
}
