// Keep the original headings and anchors available without JavaScript.
(() => {
  const main = document.getElementById("main-content");
  const root = main.querySelector(":scope > :is(.lesson-code-style, .visual-lesson)") || main;
  const headings = [...root.querySelectorAll(":scope > h2")];
  if (!headings.length) return;

  function expand(selected) {
    for (const section of sections) {
      const open = section === selected;
      section.button.setAttribute("aria-expanded", String(open));
      section.panel.hidden = !open;
    }
  }

  const sections = headings.map((heading, index) => {
    const button = document.createElement("button");
    const label = document.createElement("span");
    const panel = document.createElement("div");
    panel.className = "article-panel";
    panel.id = "article-panel-" + index;
    while (heading.nextSibling && heading.nextSibling !== headings[index + 1]) {
      panel.append(heading.nextSibling);
    }
    heading.after(panel);
    heading.classList.add("article-heading");
    button.type = "button";
    button.className = "article-toggle";
    button.setAttribute("aria-controls", panel.id);
    label.append(...heading.childNodes);
    button.append(label);
    heading.append(button);

    const section = { heading, button, panel };
    button.addEventListener("click", () => {
      if (!panel.hidden) {
        expand(null);
        return;
      }
      expand(section);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      heading.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    });
    return section;
  });

  function revealTarget() {
    if (!location.hash) return;
    // Deferred scripts can run before the browser assigns :target.
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const section = sections.find(({ heading, panel }) =>
      heading.contains(target) || panel.contains(target));
    if (section) {
      expand(section);
      target.scrollIntoView();
    }
  }

  expand(sections[0]);
  revealTarget();
  window.addEventListener("hashchange", revealTarget);
  // Following the current fragment again does not trigger hashchange.
  main.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link && link.hash && link.href === location.href) revealTarget();
  });
})();
