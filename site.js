(() => {
  const root = document.documentElement;

  document.addEventListener("keydown", (event) => {
    const key = typeof event.key === "string" ? event.key.toLowerCase() : "";
    if (key === "s" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
    }
  }, { capture: true });

  const themeOptions = [...document.querySelectorAll(".theme-option")];
  const storageKey = "theme";
  const pageTitle = "Tech Stack Tools";
  const awayTitles = [
    "🥺 please come back, I miss you",
    "💔 this tab feels empty without you",
    "🕯️ waiting here in the quiet",
    "🍂 come back when you can",
    "🐈 i'll keep your spot warm",
    "😔 it's lonely without you",
    "👀 still there? i miss you"
  ];
  let awayQueue = [];
  let lastAwayTitle = -1;

  const getSavedTheme = () => {
    try {
      const value = localStorage.getItem(storageKey);
      return value === "dark" || value === "light" ? value : "system";
    } catch (_) {
      return "system";
    }
  };

  const setTheme = (value, persist = true) => {
    if (value === "light" || value === "dark") {
      root.dataset.theme = value;
    } else {
      root.removeAttribute("data-theme");
    }

    if (persist) {
      try {
        if (value === "system") localStorage.removeItem(storageKey);
        else localStorage.setItem(storageKey, value);
      } catch (_) {}
    }

    for (const option of themeOptions) {
      option.setAttribute("aria-pressed", String(option.dataset.themeValue === value));
    }
  };

  setTheme(getSavedTheme(), false);
  for (const option of themeOptions) {
    option.addEventListener("click", () => setTheme(option.dataset.themeValue));
  }

  const refillAwayQueue = () => {
    const indexes = awayTitles.map((_, index) => index);
    for (let i = indexes.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
    }
    if (indexes.length > 1 && indexes[indexes.length - 1] === lastAwayTitle) {
      [indexes[0], indexes[indexes.length - 1]] = [indexes[indexes.length - 1], indexes[0]];
    }
    awayQueue = indexes;
  };

  const getAwayTitle = () => {
    if (awayQueue.length === 0) refillAwayQueue();
    lastAwayTitle = awayQueue.pop();
    return awayTitles[lastAwayTitle];
  };

  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? getAwayTitle() : pageTitle;
  });

  window.addEventListener("pageshow", () => {
    if (!document.hidden) document.title = pageTitle;
  });

  const markMissing = (image) => {
    const icon = image.closest(".tool-mark");
    if (icon) icon.classList.add("is-missing");
  };

  for (const image of document.querySelectorAll(".tool-icon")) {
    image.addEventListener("error", () => markMissing(image), { once: true });
    if (image.complete && image.naturalWidth === 0) markMissing(image);
  }
})();