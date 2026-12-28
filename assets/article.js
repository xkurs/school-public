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

// Interactive models for the introductory systems lesson.
(() => {
  const byte = document.getElementById('byte-lab');
  const cpu = document.getElementById('cpu-lab');
  if (!byte || !cpu) return;
  byte.className = cpu.className = 'systems-lab';
  byte.innerHTML = `<div class="lab-row"><strong>Один байт</strong><button>Сбросить</button></div>
    <div class="bit-row"></div><output aria-live="polite"></output>`;
  let value = 0;
  const bits = Array.from({length: 8}, (_, i) => {
    const weight = 128 >> i;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Бит с весом ' + weight);
    button.innerHTML = '<small>' + weight + '</small><b></b>';
    button.onclick = () => { value ^= weight; renderByte(); };
    byte.querySelector('.bit-row').append(button);
    return button;
  });
  function renderByte() {
    bits.forEach((button, i) => {
      const on = Boolean(value & (128 >> i));
      button.setAttribute('aria-pressed', String(on));
      button.querySelector('b').textContent = on ? '1' : '0';
    });
    byte.querySelector('output').textContent = value + '  =  0x' +
      value.toString(16).toUpperCase().padStart(2, '0') + '  =  ' + value.toString(2).padStart(8, '0') + '₂';
  }
  byte.querySelector('button').onclick = () => { value = 0; renderByte(); };
  renderByte();

  cpu.innerHTML = `<div class="lab-row"><strong>Учебный процессор</strong><button id="restart-cpu">Сначала</button></div>
    <label>Первое число <select><option>32</option><option>254</option></select></label>
    <ol><li></li><li>ADD A, 5</li><li>STORE [5], A</li></ol>
    <output aria-live="polite"></output><button id="step-cpu">Выполнить шаг</button>`;
  const commands = cpu.querySelectorAll('li');
  const step = cpu.querySelector('#step-cpu');
  const number = cpu.querySelector('select');
  let pc, a, memory;
  function renderCPU() {
    commands[0].textContent = 'MOV A, ' + number.value;
    commands.forEach((line, i) => {
      if (i === pc) line.setAttribute('aria-current', 'step');
      else line.removeAttribute('aria-current');
    });
    cpu.querySelector('output').textContent = 'A = ' + a + '   ·   RAM[5] = ' + memory;
    step.disabled = pc === 3;
    step.textContent = pc === 3 ? 'Готово · 3 из 3' : 'Выполнить шаг ' + (pc + 1);
  }
  function reset() {
    pc = a = memory = 0;
    renderCPU();
  }
  number.onchange = cpu.querySelector('#restart-cpu').onclick = reset;
  step.onclick = () => {
    if (pc === 0) a = Number(number.value);
    if (pc === 1) a = (a + 5) % 256;
    if (pc === 2) memory = a;
    pc++;
    renderCPU();
  };
  reset();
})();
