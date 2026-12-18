(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const phases = [
    {until: 330, name: "night", color: "#06195b"},
    {until: 420, name: "sunrise", color: "#ffdbb6"},
    {until: 1020, name: "day", color: "#9bd9ff"},
    {until: 1140, name: "sunset", color: "#593c70"},
    {until: 1770, name: "night", color: "#06195b"}
  ];
  let timer;

  function syncTheme() {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const phase = phases.find(({until}) => minutes < until);
    root.dataset.phase = phase.name;
    root.classList.toggle("day", phase.name === "day" || phase.name === "sunrise");
    themeColor.content = phase.color;

    // Use local calendar time when scheduling across midnight or a clock change.
    const next = new Date(now);
    next.setHours(0, phase.until, 0, 0);
    clearTimeout(timer);
    timer = setTimeout(syncTheme, next - now);
  }

  syncTheme();
  window.addEventListener("pageshow", syncTheme);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncTheme();
  });
})();
