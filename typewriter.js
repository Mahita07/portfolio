// Turns the intro into typing steps and plays them.
function buildSteps(lines) {
  const steps = [];
  const type = (text) => [...text].forEach((char) => steps.push({ op: "type", char }));
  lines.forEach((parts, i) => {
    if (i > 0) steps.push({ op: "newline" });
    for (const part of parts) {
      if (typeof part === "string") type(part);
      else {
        type(part.typo);
        [...part.typo].forEach(() => steps.push({ op: "delete" }));
      }
    }
  });
  return steps;
}

function applySteps(steps) {
  const lines = [""];
  for (const step of steps) {
    const last = lines.length - 1;
    if (step.op === "newline") lines.push("");
    else if (step.op === "delete") lines[last] = lines[last].slice(0, -1);
    else lines[last] += step.char;
  }
  return lines;
}

function playIntro(element, lines, { reducedMotion, onDone } = {}) {
  const steps = buildSteps(lines);
  const finalLines = applySteps(steps);
  const cursor = document.createElement("span");
  cursor.className = "cursor";

  const render = (texts) => {
    element.replaceChildren(
      ...texts.map((text) => {
        const line = document.createElement("span");
        line.className = "line";
        line.setAttribute("aria-hidden", "true");
        line.textContent = text;
        return line;
      })
    );
    element.lastChild.append(cursor);
  };

  element.setAttribute("aria-label", finalLines.join(" "));
  render(finalLines);
  if (reducedMotion) {
    cursor.remove();
    if (onDone) onDone();
    return;
  }

  // Hold the finished height so the page does not jump while typing.
  element.style.minHeight = `${element.offsetHeight}px`;

  let next = 0;
  let timer;
  const finish = () => {
    clearTimeout(timer);
    document.removeEventListener("click", finish);
    document.removeEventListener("keydown", finish);
    element.style.minHeight = "";
    render(finalLines);
    if (onDone) onDone();
  };
  const tick = () => {
    render(applySteps(steps.slice(0, ++next)));
    if (next === steps.length) return finish();
    const { op } = steps[next];
    let delay = 45;
    if (op === "newline") delay = 400;
    else if (op === "delete") delay = steps[next - 1].op === "delete" ? 25 : 400;
    timer = setTimeout(tick, delay);
  };
  document.addEventListener("click", finish);
  document.addEventListener("keydown", finish);
  render([""]);
  timer = setTimeout(tick, 400);
}

if (typeof module !== "undefined") module.exports = { buildSteps, applySteps, playIntro };
