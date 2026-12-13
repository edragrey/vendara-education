import { models, walletAfter, questions } from "./course-lab-model.js";

const es =
  typeof document !== "undefined" && document.documentElement.lang === "es";
const t = (pair) => pair.split("|")[es ? 1 : 0] ?? pair;
function node(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function button(label, fn) {
  const b = node("button", "", t(label));
  b.type = "button";
  b.onclick = fn;
  return b;
}
function number(n, unit = "", places = 2) {
  const digits = unit === "$" ? 2 : 0;
  const str = Math.abs(n).toLocaleString(es ? "es-ES" : "en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: places,
  });
  const signed = n < 0 ? "−" : "";
  return (
    signed +
    (unit === "$" && !es ? "$" + str : str + (unit === "$" ? " $" : unit))
  );
}
function metric([label, n, unit, places], cls = "") {
  const item = node("div", cls);
  item.append(
    node("span", "", t(label)),
    node("b", n < 0 ? "lab-down" : "", number(n, unit, places)),
  );
  return item;
}
function row(items) {
  const el = node("div", "lab-metrics");
  el.append(...items.map((item) => metric(item)));
  return el;
}

// The chart is a visual copy of a native range control, with exact text values above it.
function plot(canvas, m, x) {
  const [lo, hi, step] = m.range;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const c = canvas.getContext("2d");
  if (!c) return;
  c.scale(scale, scale);
  const style = getComputedStyle(canvas);
  const color = (k) => style.getPropertyValue("--" + k).trim();
  const samples = Array.from(
    { length: Math.round((hi - lo) / step) + 1 },
    (_, i) => lo + i * step,
  );
  const lines = [m.value, m.compare].filter(Boolean);
  const points = lines.flatMap((f) => samples.map(f));
  const min = Math.min(...points),
    max = Math.max(...points);
  const fmt = (n) => number(n, m.unit).replace("−", "-");
  c.font = "11px ui-monospace, monospace";
  const left =
    Math.max(...[min, max].map((v) => c.measureText(fmt(v)).width)) + 11;
  const right = w - 9,
    bottom = h - 25;
  if (left >= right) return;
  canvas.plotBounds = { left, right };
  const X = (n) => left + ((right - left) * (n - lo)) / (hi - lo);
  const Y = (n) => bottom - ((bottom - 13) * (n - min)) / (max - min || 1);
  c.textBaseline = "middle";
  c.textAlign = "right";
  const middle =
    min < 0 && max > 0 && Math.min(-min, max) > (max - min) * 0.18
      ? 0
      : (min + max) / 2;
  for (const v of [min, middle, max]) {
    c.fillStyle = color("muted");
    c.fillText(fmt(v), left - 7, Y(v));
    c.strokeStyle = color("line");
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(left, Y(v));
    c.lineTo(right, Y(v));
    c.stroke();
  }
  c.fillStyle = color("muted");
  c.textAlign = "left";
  c.fillText(number(lo, m.inputUnit), left, h - 9);
  c.textAlign = "right";
  c.fillText(number(hi, m.inputUnit), right, h - 9);
  c.strokeStyle = color("muted");
  c.beginPath();
  c.moveTo(X(x), 9);
  c.lineTo(X(x), bottom);
  c.stroke();
  lines.forEach((f, i) => {
    const ink = color(i ? "muted" : "accent");
    c.beginPath();
    c.lineJoin = "round";
    c.setLineDash(i ? [5, 4] : []);
    samples.forEach((a, j) =>
      j ? c.lineTo(X(a), Y(f(a))) : c.moveTo(X(a), Y(f(a))),
    );
    c.strokeStyle = ink;
    c.lineWidth = 2;
    c.stroke();
    if (!i) {
      c.lineTo(right, bottom);
      c.lineTo(left, bottom);
      c.closePath();
      const g = c.createLinearGradient(0, 0, 0, bottom);
      g.addColorStop(0, ink);
      g.addColorStop(1, "transparent");
      c.globalAlpha = 0.18;
      c.fillStyle = g;
      c.fill();
      c.globalAlpha = 1;
    }
    c.setLineDash([]);
    c.fillStyle = ink;
    c.strokeStyle = color("surface");
    for (const a of samples.length <= 6 ? samples : [x]) {
      c.beginPath();
      c.arc(X(a), Y(f(a)), a === x ? 5 : 3, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
  });
}
const drawings = new Map();
function simulator(box, key) {
  const m = models[key];
  const out = node("div", "lab-results"),
    numbers = node("div");
  const canvas = node("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const label = node("label"),
    value = node("b"),
    slider = node("input");
  slider.type = "range";
  [slider.min, slider.max, slider.step, slider.value] = m.range;
  const caption = node("span", "lab-slider", t(m.input));
  caption.append(value);
  label.append(caption, slider);
  slider.setAttribute("aria-label", t(m.input));
  const live = node("div", "lab-announcement");
  live.setAttribute("role", "status");
  function update() {
    const x = slider.valueAsNumber;
    value.textContent = number(x, m.inputUnit);
    slider.setAttribute("aria-valuetext", value.textContent);
    out.replaceChildren(metric([m.result, m.value(x), m.unit], "lab-key"));
    if (m.compare)
      out.append(metric([m.second, m.compare(x), m.unit], "lab-key alt"));
    numbers.replaceChildren(row(m.details(x)));
    let result = Array.from(out.children)
      .map((n) => n.firstChild.textContent + " " + n.lastChild.textContent)
      .join(". ");
    if (key === "stress") {
      const pass = [m.value(x), m.compare(x)].filter((v) => v >= -25).length;
      const verdict = t(
        [
          "Neither passes|Ninguna cumple",
          "One passes|Una cumple",
          "Both pass|Ambas cumplen",
        ][pass],
      );
      numbers.append(node("strong", "lab-verdict", verdict));
      result += ". " + verdict;
    }
    live.textContent = result;
    plot(canvas, m, x);
  }
  slider.oninput = update;
  function pick(event) {
    if (!canvas.plotBounds) return;
    const { left, right } = canvas.plotBounds;
    const [min, max, step] = m.range;
    const offset = event.clientX - canvas.getBoundingClientRect().left;
    const fraction = Math.max(0, Math.min(1, (offset - left) / (right - left)));
    slider.value = String(
      min + step * Math.round((fraction * (max - min)) / step),
    );
    update();
  }
  canvas.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pick(event);
  };
  canvas.onpointermove = (event) => {
    if (canvas.hasPointerCapture(event.pointerId)) pick(event);
  };
  box.append(
    out,
    canvas,
    label,
    numbers,
    node("div", "lab-note", t(m.hint)),
    live,
  );
  update();
  const draw = () => plot(canvas, m, slider.valueAsNumber);
  const observer =
    typeof ResizeObserver === "function" ? new ResizeObserver(draw) : null;
  observer?.observe(canvas);
  drawings.set(box, draw);
  return () => {
    observer?.disconnect();
    drawings.delete(box);
  };
}
function wallet(box) {
  let limit = 0,
    swapped = false;
  const panel = node("div"),
    controls = node("div", "lab-options"),
    status = node("div", "lab-note");
  status.setAttribute("role", "status");

  const grant = (n) => {
    limit = n;
    swapped = false;
    render();
    exchange.focus();
  };
  const exchange = button(
    "Exchange 20 A for 10 B|Cambiar 20 A por 10 B",
    () => {
      swapped = true;
      render();
      again.focus();
    },
  );
  const again = button("Try the other limit|Probar el otro límite", () =>
    grant(limit === 20 ? 100 : 20),
  );
  function render() {
    const [a, b, left] = walletAfter(limit, swapped);
    panel.replaceChildren(
      row([
        ["Balance A|Saldo A", a, " A"],
        ["Balance B|Saldo B", b, " B"],
        ["Permission left|Permiso restante", left, " A"],
      ]),
    );
    const track = node("div", "lab-track");
    track.setAttribute("aria-hidden", "true");
    [
      "Choose limit|Elegir límite",
      "Permission|Permiso",
      "Exchange|Intercambio",
    ].forEach((step, i) => {
      const segment = node(
        "span",
        i <= (swapped ? 2 : limit ? 1 : 0) ? "on" : "",
        t(step),
      );
      track.append(segment);
    });
    panel.prepend(track);
    const meter = node("div", "lab-meter");
    const amount = node("div");
    amount.style.width = left + "%";
    meter.setAttribute("aria-hidden", "true");
    meter.append(amount);
    panel.querySelector(".lab-metrics > div:last-child").append(meter);
    controls.replaceChildren();
    if (!limit) {
      status.textContent = t(
        "Set a spending limit for the verified contract. This only changes the simulation.|Elige un límite para el contrato verificado. Solo cambia la simulación.",
      );
      controls.append(
        button("Allow 20 A|Autorizar 20 A", () => grant(20)),
        button("Allow 100 A|Autorizar 100 A", () => grant(100)),
      );
    } else if (!swapped) {
      status.textContent = t(
        "Permission granted. Both balances are unchanged. Try the exchange now.|Permiso concedido. Los dos saldos siguen iguales. Prueba el intercambio.",
      );
      controls.append(exchange);
    } else {
      status.textContent = t(
        left
          ? "The swap is complete. The contract still has permission to spend your other 80 A.|Intercambio completado. El contrato aún tiene permiso para gastar los otros 80 A."
          : "The swap used the full permission. No allowance remains for this contract.|Has agotado el permiso. Al contrato no le queda saldo autorizado.",
      );
      controls.append(again);
    }
  }
  box.append(panel, status, controls);
  render();
}
export function mountLab(el) {
  const key = el.dataset.lab;
  const [prompt, correct, ...answers] = questions[key];
  const header = node("div", "lab-top"),
    options = node("div", "lab-options");
  const question = node("div", "lab-question", t(prompt));
  const feedback = node("div", "lab-feedback");
  feedback.setAttribute("role", "status");
  const box = node("div", "lab-work");
  const retry = button("Reset|Reiniciar", reset);
  let dispose;
  header.append(
    node("span", "", t("Practice · simulation|Práctica · simulación")),
    retry,
  );
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", t(prompt));
  function reset() {
    dispose?.();
    dispose = null;
    feedback.textContent = "";
    box.replaceChildren();
    for (const b of options.children) b.setAttribute("aria-pressed", "false");
    options.firstChild.focus();
  }
  answers.forEach(([label, reason], i) => {
    const b = button(label, () => {
      for (const btn of options.children)
        btn.setAttribute("aria-pressed", String(btn === b));
      feedback.replaceChildren(
        node(
          "strong",
          i === correct ? "lab-good" : "",
          t(
            i === correct
              ? "Correct. |Correcto. "
              : "Look again. |Fíjate bien. ",
          ),
        ),
        document.createTextNode(t(reason)),
      );
      if (box.childElementCount) return;
      if (key === "wallet") wallet(box);
      else if (models[key]) dispose = simulator(box, key);
    });
    b.setAttribute("aria-pressed", "false");
    if (label.startsWith("−")) b.className = "lab-down";
    options.append(b);
  });
  el.replaceChildren(header, question, options, feedback, box);
}
if (typeof document !== "undefined") {
  document.querySelectorAll("[data-lab]").forEach(mountLab);
  const redraw = () => drawings.forEach((f) => f());
  new MutationObserver(redraw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"],
  });
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", redraw);
  window.addEventListener("resize", redraw);
}
