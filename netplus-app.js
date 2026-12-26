// Network+ section. Its progress is separate from the main Daily Scrub Up deck.
const DAILY_GOAL = 30; // a target, not a limit
const GAPS = [0, 1, 3, 7, 14, 30, 60]; // days until a card returns, by level
const MASTERED = 3; // the level a card reaches after three right answers on different days
const KEY = "netplus-v1", EXAM_KEY = "netplus-exam";
const EXAMS = { full: { name: "Full mock", questions: 90, minutes: 90 }, short: { name: "Quick mock", questions: 30, minutes: 30 } };
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids); return n;
};

const builtIn = Object.entries(NP_CARDS).flatMap(([obj, text]) =>
  text.trim().split("\n").map(l => l.split("|").map(x => x.trim()))
    .map(([q, a, w1, w2, w3, why]) => ({ obj, q, a, wrong: [w1, w2, w3], why })))
  .concat(NP_COMMANDS.map(([obj, q, tpl, accept, hint]) => ({ obj, q, tpl, accept, hint, typed: true })));
const objectives = Object.keys(NP_NOTES);
const domainOf = c => c.obj[0];
const COURSE = "course"; // the objective name used for cards the user pasted in
const topicOf = c => c.obj === COURSE ? "My course cards" : `${c.obj} ${NP_NOTES[c.obj][0]}`;

// ---- Checking typed answers ----
const strictCase = c => /^(Linux|Nmap)/.test(c.q);
const fill = (c, a) => c.tpl ? c.tpl.replace("____", () => a) : a;
const blanked = c => c.tpl && fill(c, c.accept[0].replace(/\S/g, "_"));
const solution = c => fill(c, c.accept[0]);
// Phones swap in curly quotes and long dashes, so undo that.
const tidy = t => t.replace(/[\u2018\u2019\u201C\u201D"]/g, "'").replace(/\u2014/g, "--").replace(/\u2013/g, "-")
  .replace(/\s+/g, " ").trim().replace(/^sudo /, "");
const matches = (c, typed, fold) => c.accept.some(a => [a, fill(c, a)].some(x =>
  fold ? tidy(x).toLowerCase() === tidy(typed).toLowerCase() : tidy(x) === tidy(typed)));
const check = (c, typed) => matches(c, typed, !strictCase(c));
const mask = a => a.replace(/[A-Za-z0-9]+/g, w => w.length < 2 ? "_" : w[0] + "_".repeat(w.length - 1));

// ---- Progress ----
const day = (offset = 0) => {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};
const blank = { seen: {}, read: {}, exams: [], streak: 0, last: null, today: null, count: 0, best: {}, examDate: "", examDateAt: 0, course: [], courseAt: 0 };
let state = { ...blank };
try { state = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
// Saves from before modules could be ticked off only noted them as read, so count those as done.
const withDone = s => ({ ...s, done: s.done ?? { ...s.read } });
state = withDone(state);
// Built-in cards plus the pasted ones. Pasted cards live only in the saved progress, never in this public repo.
let cards = [];
function loadCards() {
  const taken = new Set(builtIn.map(c => c.q));
  cards = builtIn.concat(state.course.map(([t, d]) => ({ obj: COURSE, q: taken.has(t) ? t + " (course)" : t, a: d, flip: true })));
}
loadCards();
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const save = () => { store(); gh.schedule(); };

// Joins two copies. The newest answer for each card wins, and every mock exam is kept.
function mergeProgress(local, remote) {
  if (!remote) return { data: local };
  remote = withDone({ ...blank, ...remote }); local = withDone(local);
  const seen = { ...remote.seen }, read = { ...remote.read }, done = { ...remote.done };
  for (const [q, v] of Object.entries(local.seen)) if (!seen[q] || (v.at || 0) >= (seen[q].at || 0)) seen[q] = v;
  for (const [o, at] of Object.entries(local.read)) read[o] = Math.max(at, read[o] || 0);
  for (const [o, at] of Object.entries(local.done)) done[o] = Math.max(at, done[o] || 0);
  const newer = key => (local[key] || "") >= (remote[key] || "") ? local : remote;
  const course = local.courseAt >= remote.courseAt ? local : remote;
  const dated = local.examDateAt >= remote.examDateAt ? local : remote;
  return { data: { seen, read, done,
    exams: [...new Map([...remote.exams, ...local.exams].map(x => [x.at, x])).values()].sort((a, b) => a.at - b.at),
    streak: local.last === remote.last ? Math.max(local.streak, remote.streak) : newer("last").streak,
    last: newer("last").last, today: newer("today").today,
    count: local.today === remote.today ? Math.max(local.count, remote.count) : newer("today").count,
    best: Games.mergeBest(local.best, remote.best),
    examDate: dated.examDate, examDateAt: dated.examDateAt,
    course: course.course, courseAt: course.courseAt } };
}
const gh = GhSync({
  file: "netplus.json",
  get: () => state,
  set: data => { state = data; loadCards(); store(); if (!$("home").hidden) home(); },
  merge: mergeProgress,
  onStatus: s => $("syncStatus").textContent = s,
});

const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const level = c => state.seen[c.q]?.level || 0;
const mastered = list => list.filter(c => level(c) >= MASTERED).length;
// Whether the latest answer was right, retries and mocks included. Older saves have no "got", so use the level.
const got = c => { const s = state.seen[c.q]; return !!s && (s.got ?? s.level > 0); };
const known = list => list.filter(got).length;
const waiting = list => list.filter(c => !state.seen[c.q] || state.seen[c.q].due <= day());
// A module is done once every question has been answered, or when it has been marked by hand.
const moduleDone = o => !!state.done[o] || cards.filter(c => c.obj === o).every(c => state.seen[c.q]);
const weakCards = () => cards.filter(c => state.seen[c.q] && !got(c));
const doneToday = () => state.today === day() ? state.count : 0;
const goalText = () => `Today: ${doneToday()}/${DAILY_GOAL}${doneToday() >= DAILY_GOAL ? " ✓ goal hit" : ""}`;

function countDone() {
  if (state.today !== day()) { state.today = day(); state.count = 0; }
  state.count++;
  if (state.last !== day()) {
    state.streak = state.last === day(-1) ? state.streak + 1 : 1;
    state.last = day();
  }
}
function record(card, ok, hinted) {
  const old = state.seen[card.q], was = old?.level || 0;
  // Needing a hint keeps the card at its level and brings it back tomorrow.
  const now = !ok ? 0 : hinted ? was : Math.min(was + 1, GAPS.length - 1);
  state.seen[card.q] = { level: now, due: day(ok && !hinted ? GAPS[now] : 1), at: Date.now(), miss: (old?.miss || 0) + (ok ? 0 : 1), got: ok };
}
// Extra goes update right or wrong, but leave the review date alone.
function mark(card, ok) {
  state.seen[card.q] = { level: 0, due: day(1), miss: 0, ...state.seen[card.q], at: Date.now(), got: ok };
}

// ---- Screens ----
function show(id) {
  Games.stop(); clearInterval(examTimer);
  for (const s of ["home", "learn", "add", "study", "result", "exam", "game"]) $(s).hidden = s !== id;
  $("stats").hidden = id !== "home";
  scrollTo(0, 0);
  $(id).dispatchEvent(new Event("shown"));
}

function home() {
  show("home");
  const alive = state.last === day() || state.last === day(-1);
  $("stats").textContent = `${goalText()} · Streak: ${alive ? state.streak : 0} day${alive && state.streak === 1 ? "" : "s"} · ${known(cards)}/${cards.length} right`;
  const n = waiting(cards).length, weak = weakCards().length;
  $("msg").textContent = n ? `${n} cards due or new, in sets of ${SET_SIZE}. Mastered: ${mastered(cards)} (right on three different days).` : "Nothing due. Start again to practise everything.";
  $("weak").textContent = `Weak spots (${weak})`; $("weak").disabled = !weak;
  countdown();

  const open = new Set([...$("domains").querySelectorAll("details[open]")].map(d => d.dataset.id));
  $("domains").replaceChildren(...NP_DOMAINS.map(d => {
    const mine = cards.filter(c => domainOf(c) === d.id), modules = objectives.filter(o => o[0] === d.id), finished = modules.filter(moduleDone).length;
    const box = el("details", { open: open.has(d.id) },
      el("summary", {}, el("strong", { textContent: `${finished === modules.length ? "✅ " : ""}${d.id}. ${d.name}` }),
        el("span", { className: "muted", textContent: `${d.weight}% of the exam · ${finished}/${modules.length} modules done · ${known(mine)}/${mine.length} right` }), progress(mine)),
      ...modules.map(o => {
        const own = cards.filter(c => c.obj === o);
        return el("button", { className: "obj", onclick: () => learn(o) },
          el("span", { className: "grow" }, `${moduleDone(o) ? "✅ " : ""}${o} ${NP_NOTES[o][0]}`, progress(own)),
          el("span", { className: "muted", textContent: `${moduleDone(o) ? "Done · " : state.read[o] ? "Read · " : ""}${known(own)}/${own.length} right` }));
      }));
    box.dataset.id = d.id;
    return box;
  }));

  const mine = cards.filter(c => c.obj === COURSE), due = waiting(mine);
  $("course").replaceChildren(el("div", { className: "tilegrid" },
    ...(mine.length ? [el("button", { className: "tile", onclick: () => study(() => cards.filter(c => c.obj === COURSE)) },
      el("strong", { textContent: "Study my cards" }),
      el("span", { className: "muted", textContent: `${due.length ? due.length + " to do" : "Done, tap to practise"} · ${known(mine)}/${mine.length} right` }))] : []),
    el("button", { className: "tile", onclick: addCards },
      el("strong", { textContent: "Add cards" }), el("span", { className: "muted", textContent: "Paste from Quizlet. Stays private to you." }))));

  const running = loadExam(), last = state.exams.at(-1);
  $("exams").replaceChildren(
    ...(running ? [el("div", { className: "row" }, el("button", { className: "primary grow", textContent: `Resume ${EXAMS[running.type].name.toLowerCase()}`, onclick: () => runExam(running) }))] : []),
    el("div", { className: "tilegrid" }, ...Object.entries(EXAMS).map(([type, e]) =>
      el("button", { className: "tile", onclick: () => runExam(newExam(type)), disabled: !!running },
        el("strong", { textContent: e.name }), el("span", { className: "muted", textContent: `${e.questions} questions, ${e.minutes} minutes` })))),
    el("p", { className: "muted", textContent: last
      ? "Your scores: " + state.exams.slice(-5).map(x => `${pct(x.right, x.total)}% (${EXAMS[x.type].name.split(" ")[0].toLowerCase()})`).join(", ")
      : "Questions are split across the five domains like the real exam." }));
  $("games").replaceChildren(...Games.tiles());
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const bar = part => {
  const i = el("i"); i.style.width = 100 * part + "%";
  return el("div", { className: "bar" }, i);
};

// Green for right, red for wrong, empty for not tried yet.
function progress(list) {
  const right = known(list), tried = list.filter(c => state.seen[c.q]).length, box = bar(right / list.length), wrong = el("i", { className: "no" });
  wrong.style.width = 100 * (tried - right) / list.length + "%";
  box.append(wrong);
  return box;
}

function countdown() {
  $("examDate").value = state.examDate;
  if (!state.examDate) return $("countdown").textContent = "Set it when you book";
  const days = Math.round((new Date(state.examDate + "T12:00") - new Date(day() + "T12:00")) / 864e5);
  const fresh = cards.filter(c => !state.seen[c.q]).length;
  $("countdown").textContent = days < 0 ? "That date has passed" : days === 0 ? "It's today. Good luck!"
    : `${days} day${days === 1 ? "" : "s"} to go` + (fresh ? ` · ${Math.ceil(fresh / days)} new cards a day covers it all` : "");
}

// Turns the small note format in netplus-notes.js into page elements.
function rich(text) {
  return text.split("**").map((t, i) => i % 2 ? el("strong", { textContent: t }) : t);
}
function renderNotes(text) {
  const out = [];
  let list = null, table = null;
  for (const line of text.trim().split("\n")) {
    const cells = line.split(" | ");
    if (!line.startsWith("- ")) list = null;
    if (cells.length < 2) table = null;
    if (line.startsWith("- ")) {
      if (!list) out.push(list = el("ul"));
      list.append(el("li", {}, ...rich(line.slice(2))));
    } else if (line.startsWith("# ")) out.push(el("h3", { textContent: line.slice(2) }));
    else if (cells.length > 1) {
      const fresh = !table;
      if (fresh) out.push(table = el("table"));
      table.append(el("tr", {}, ...cells.map(c => el(fresh ? "th" : "td", {}, ...rich(c)))));
    } else out.push(el("p", {}, ...rich(line)));
  }
  return out;
}

function learn(obj) {
  show("learn");
  const [title, text] = NP_NOTES[obj], own = cards.filter(c => c.obj === obj);
  const following = objectives[objectives.indexOf(obj) + 1];
  $("learnBody").replaceChildren(el("h2", { textContent: `${moduleDone(obj) ? "✅ " : ""}${obj} ${title}` }), ...renderNotes(text));
  $("quizObj").textContent = `Quiz me on this (${own.length})`;
  $("quizObj").onclick = () => {
    state.read[obj] = Date.now(); save();
    study(() => own, () => learn(obj));
  };
  $("markDone").hidden = moduleDone(obj);
  $("markDone").onclick = () => { state.read[obj] = state.done[obj] = Date.now(); save(); home(); };
  $("learnNext").hidden = !following;
  $("learnNext").textContent = following ? `Next: ${following} ${NP_NOTES[following][0]}` : "";
  $("learnNext").onclick = () => { state.read[obj] = Date.now(); save(); learn(following); };
}

// ---- Study ----
const SET_SIZE = 30; // a set ends here with a score
let queue = [], total = 0, right = 0, missed = [], lastPick = null;
let practice = false, retry = false, lastOk = false, hinted = false, leave = home, again = null;

// again() starts another set of the same kind. A retry goes over the misses without changing the daily count.
function start(list, { isPractice = false, isRetry = false, back = home, more = null } = {}) {
  practice = isPractice; retry = isRetry; leave = back; again = more;
  const due = list.filter(c => state.seen[c.q]), fresh = list.filter(c => !state.seen[c.q]);
  queue = shuffle(due).concat(shuffle(fresh)).slice(0, SET_SIZE); // reviews first, then new cards
  total = queue.length; right = 0; missed = [];
  if (!total) return leave();
  show("study"); next();
}
// Due and new cards if there are any, otherwise practice on all of them.
function study(pick, back = home) {
  const list = pick(), due = waiting(list);
  start(due.length ? due : list, { isPractice: !due.length, back, more: list.length > SET_SIZE ? () => study(pick, back) : null });
}
function next() {
  if (!queue.length) return results();
  const card = queue[0];
  hinted = false;
  $("left").textContent = `${retry ? "Retry · " : ""}Question ${total - queue.length + 1} of ${total} · ✅ ${right} right · ❌ ${missed.length} wrong · ${topicOf(card)}`;
  lastPick = null;
  $("question").textContent = card.q;
  $("why").replaceChildren(); $("nextBtn").hidden = true;
  if (card.typed) return askTyped(card);
  if (card.flip) return askFlip(card);
  $("options").replaceChildren(...shuffle([card.a, ...card.wrong]).map((text, i) =>
    el("button", { textContent: `${i + 1}. ${text}`, onclick: e => choose(card, text, e.currentTarget) })));
}
function choose(card, text, picked) {
  lastOk = text === card.a; lastPick = text;
  for (const b of $("options").children) {
    b.disabled = true;
    if (b.textContent.slice(3) === card.a) b.classList.add("right");
  }
  if (!lastOk) picked.classList.add("wrong");
  answered();
  $("why").append(el("div", { className: "hint " + (lastOk ? "good" : "bad"), textContent: card.why }));
  $("nextBtn").hidden = false;
}

// Pasted cards have no wrong answers to choose from, so you mark yourself.
function askFlip(card) {
  const mark = ok => { lastOk = ok; answered(); advance(); };
  $("options").replaceChildren(el("button", { className: "primary", textContent: "Show answer", onclick: () => {
    $("why").append(el("div", { className: "hint answer", textContent: card.a }));
    $("options").replaceChildren(el("button", { textContent: "I knew it", onclick: () => mark(true) }),
      el("button", { textContent: "I didn't know it", onclick: () => mark(false) }));
  } }));
}

// Three tries: a clue after the first miss, the letter pattern after the second, the answer after the third.
function askTyped(card) {
  if (card.tpl) $("question").append(el("pre", { textContent: blanked(card) }));
  const input = textBox({ placeholder: card.tpl ? "Fill in the blank" : "Type the command" });
  const say = (text, cls = "") => $("why").append(el("div", { className: "hint " + cls, textContent: text }));
  const row = el("div", { className: "row" }, el("button", { className: "primary", textContent: "Check" }),
    el("button", { type: "button", textContent: "Hint (uses a try)", onclick: () => miss("") }));
  let used = 0;
  const end = ok => {
    lastOk = ok; hinted = used > 0; answered(); input.disabled = true; row.remove();
    $("why").append(el("pre", { textContent: solution(card) }));
    $("nextBtn").hidden = false; $("nextBtn").focus();
  };
  const miss = why => {
    used++;
    if (used === 1) say(`${why}Hint: ${card.hint}`);
    else if (used === 2) say(`${why}Bigger hint: ${mask(card.accept[0])}`);
    else { say("Out of tries. The answer is:", "bad"); return end(false); }
    input.focus(); input.select();
  };
  $("options").replaceChildren(el("form", { onsubmit: e => {
    e.preventDefault();
    if (!input.value.trim() || input.disabled) return;
    lastPick = input.value;
    if (!check(card, input.value)) return miss(matches(card, input.value, true) ? "So close. Check your capitals. " : "Not quite. ");
    say(used ? "Got it. You'll see this one again tomorrow." : "Correct, first try!", "good");
    end(true);
  } }, input, row));
  input.focus();
}
function textBox(props) {
  const i = el("input", { type: "text", autocomplete: "off", spellcheck: false, ...props });
  i.setAttribute("autocapitalize", "off"); i.setAttribute("autocorrect", "off"); i.setAttribute("aria-label", "Your answer");
  return i;
}
// Saved as soon as it's answered, so leaving before Next loses nothing.
function answered() {
  const card = queue[0];
  if (lastOk) right++; else missed.push([card, lastPick]);
  if (!retry) {
    countDone();
    if (!practice) record(card, lastOk, hinted);
  }
  if (retry || practice) mark(card, lastOk);
  save();
}
function advance() { queue.shift(); next(); }

// The score, then every miss with its answer. Leaving early scores what was answered.
function results() {
  const done = right + missed.length, wrong = missed.map(([c]) => c);
  if (!done) return leave();
  const { back, more } = { back: leave, more: again };
  show("result");
  $("result").replaceChildren(
    el("div", { className: "panel" }, el("div", { className: "big", textContent: `${right} of ${done} right` }),
      el("div", { className: "muted", textContent: `${pct(right, done)}%${done < total ? ` · stopped early, ${total - done} not answered` : ""}${missed.length ? "" : " · 🎉 nothing to fix"}` })),
    el("div", { className: "opts" },
      ...(missed.length ? [el("button", { className: "primary", textContent: `Try the ${missed.length} wrong again`, onclick: () => start(wrong, { isRetry: true, back, more }) })] : []),
      ...(more ? [el("button", { textContent: "Start another set", onclick: more })] : []),
      el("button", { textContent: "Done", onclick: back })),
    ...missedList(missed, "wrong"));
}
function missedList(list, word) {
  return list.length ? [el("h2", { textContent: `Review ${list.length} ${word}` }),
    ...list.map(([c, pick]) => el("details", {}, el("summary", { textContent: c.q }),
      el("div", { className: "hint good answer", textContent: c.accept ? solution(c) : c.a }),
      ...(pick ? [el("div", { className: "hint bad", textContent: "You said: " + pick })] : []),
      ...(c.why ? [el("p", { textContent: c.why })] : [])))] : [];
}

// ---- Adding course cards ----
// Quizlet's export puts a tab between term and definition. Text copied from the page has them on alternate lines.
function parseCards(text) {
  const lines = text.replace(/\r/g, "").split("\n").filter(l => l.trim()), out = [];
  if (lines.some(l => l.includes("\t"))) {
    for (const l of lines) {
      const cut = l.indexOf("\t");
      if (cut >= 0) out.push([l.slice(0, cut).trim(), l.slice(cut + 1).trim()]);
      else if (out.length) out.at(-1)[1] += "\n" + l.trim(); // a definition that runs over several lines
    }
  } else for (let i = 0; i + 1 < lines.length; i += 2) out.push([lines[i].trim(), lines[i + 1].trim()]);
  return out.filter(([t, d]) => t && d);
}
let swapped = false;
const pasted = () => parseCards($("paste").value).map(([t, d]) => swapped ? [d, t] : [t, d]);
function preview() {
  const found = pasted();
  $("addSave").disabled = !found.length;
  $("addSave").textContent = found.length ? `Add ${found.length} card${found.length === 1 ? "" : "s"}` : "Add cards";
  $("preview").replaceChildren(...(found.length ? [el("p", { textContent: "Check these look right. Front in bold, answer below." }),
    ...found.slice(0, 3).map(([t, d]) => el("div", { className: "hint answer" }, el("strong", { textContent: t }), "\n" + d))]
    : $("paste").value.trim() ? [el("p", { textContent: "No cards found yet. Each one needs a term and a definition." })] : []));
}
function addCards() { swapped = false; $("paste").value = ""; show("add"); preview(); }
$("paste").oninput = preview;
$("addSwap").onclick = () => { swapped = !swapped; preview(); };
$("addBack").onclick = () => home();
$("addSave").onclick = () => {
  // Pasting the same set again updates it and doesn't make doubles.
  state.course = [...new Map([...state.course, ...pasted()])]; state.courseAt = Date.now();
  loadCards(); save(); home();
};

// ---- Mock exam ----
let examTimer;
const loadExam = () => {
  try {
    const x = JSON.parse(localStorage.getItem(EXAM_KEY) || "null");
    // A reworded card would leave a gap, so drop an exam that no longer matches the questions.
    return x && x.items.every(i => cards.some(c => c.q === i.q)) ? x : null;
  } catch { return null; }
};
const keepExam = x => { try { x ? localStorage.setItem(EXAM_KEY, JSON.stringify(x)) : localStorage.removeItem(EXAM_KEY); } catch {} };

// Shares the questions between domains by exam weight, giving spares to the largest remainders.
function split(total) {
  const parts = NP_DOMAINS.map(d => ({ id: d.id, exact: total * d.weight / 100 }));
  parts.forEach(p => p.n = Math.floor(p.exact));
  let spare = total - parts.reduce((s, p) => s + p.n, 0);
  for (const p of [...parts].sort((a, b) => (b.exact - b.n) - (a.exact - a.n))) if (spare-- > 0) p.n++;
  return parts;
}
function newExam(type) {
  const { questions, minutes } = EXAMS[type];
  const picks = split(questions).flatMap(p => shuffle(cards.filter(c => c.wrong && domainOf(c) === p.id)).slice(0, p.n));
  return { type, at: 0, ends: Date.now() + minutes * 60000,
    items: shuffle(picks).map(c => ({ q: c.q, options: shuffle([c.a, ...c.wrong]), pick: null, flag: false })) };
}
function runExam(x) {
  show("exam");
  let sure = false;
  const tick = () => {
    const left = Math.max(0, Math.ceil((x.ends - Date.now()) / 1000));
    $("examInfo").textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} · Question ${x.at + 1} of ${x.items.length}`;
    if (!left) finishExam(x);
  };
  const go = i => { x.at = i; sure = false; draw(); scrollTo(0, 0); };
  const draw = () => {
    keepExam(x);
    const item = x.items[x.at], empty = x.items.filter(i => i.pick === null).length;
    $("examBody").replaceChildren(
      el("div", { className: "panel", textContent: item.q }),
      el("div", { className: "opts" }, ...item.options.map(o => el("button", { textContent: o, className: item.pick === o ? "sel" : "", onclick: () => { item.pick = o; draw(); } }))),
      el("div", { className: "row" },
        el("button", { textContent: "Previous", disabled: !x.at, onclick: () => go(x.at - 1) }),
        el("button", { textContent: item.flag ? "Unflag" : "Flag", onclick: () => { item.flag = !item.flag; draw(); } }),
        el("button", { className: "primary grow", textContent: "Next", disabled: x.at === x.items.length - 1, onclick: () => go(x.at + 1) })),
      el("div", { className: "nums" }, ...x.items.map((it, i) => el("button", { textContent: i + 1, onclick: () => go(i),
        className: [it.pick !== null && "done", it.flag && "flag", i === x.at && "now"].filter(Boolean).join(" ") }))),
      el("div", { className: "row" },
        el("button", { textContent: sure ? `Yes, finish${empty ? ` with ${empty} blank` : ""}` : "Finish exam", onclick: () => { if (sure) return finishExam(x); sure = true; draw(); } }),
        el("button", { textContent: "Leave (clock keeps running)", onclick: home })));
    tick();
  };
  // Time can run out while the page is closed, so check before drawing.
  if (Date.now() >= x.ends) return finishExam(x);
  examTimer = setInterval(tick, 500);
  draw();
}
function finishExam(x) {
  clearInterval(examTimer); keepExam(null);
  const byQ = new Map(cards.map(c => [c.q, c])), dom = {}, missed = [];
  let right = 0;
  for (const i of x.items) {
    const c = byQ.get(i.q), ok = i.pick === c.a, d = dom[domainOf(c)] ||= [0, 0];
    d[1]++;
    if (ok) { d[0]++; right++; } else missed.push([c, i.pick]);
    if (i.pick !== null) countDone();
    if (ok) mark(c, true); else record(c, false); // wrong and blank answers come back tomorrow
  }
  state.exams.push({ at: Date.now(), type: x.type, right, total: x.items.length, dom });
  save();
  const score = pct(right, x.items.length);
  $("examInfo").textContent = EXAMS[x.type].name;
  $("examBody").replaceChildren(
    el("div", { className: "panel" }, el("div", { className: "big", textContent: `${score}%` }),
      el("div", { className: "muted", textContent: `${right} of ${x.items.length}. ${score >= 85 ? "Strong. Keep hitting this before you book." : "Aim for 85% or more before you book."}` })),
    el("p", { className: "muted", textContent: "The real pass mark is 720 on a scale of 100 to 900. CompTIA doesn't publish what that is as a percentage." }),
    ...NP_DOMAINS.map(d => { const [r, n] = dom[d.id] || [0, 0]; return el("p", {}, `${d.name}: ${r}/${n}`, bar(n ? r / n : 0)); }),
    el("div", { className: "row" }, el("button", { className: "primary grow", textContent: "Done", onclick: home })),
    ...missedList(missed.map(([c, pick]) => [c, pick ?? "nothing, it was blank"]), "missed"));
  scrollTo(0, 0);
}

// ---- Buttons ----
$("daily").onclick = () => study(() => cards);
$("weak").onclick = () => start(weakCards(), { isPractice: true });
$("nextBtn").onclick = advance;
$("quit").onclick = () => results();
$("learnBack").onclick = $("gameQuit").onclick = home;
$("home").addEventListener("shown", () => update());
$("examDate").onchange = e => { state.examDate = e.target.value; state.examDateAt = Date.now(); save(); countdown(); };
$("export").onclick = () => el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" })), download: "netplus-progress.json" }).click();
$("import").onclick = () => $("file").click();
$("file").onchange = async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!data.seen || !data.read) throw 0; // the main app's backups have no "read"
    state = withDone({ ...blank, ...data }); loadCards(); save(); home();
  } catch { $("syncStatus").textContent = "That isn't a Network+ progress backup."; }
  e.target.value = "";
};
$("sync").onclick = gh.connect;
document.addEventListener("keydown", e => {
  if ($("study").hidden) return;
  if (e.repeat) { if (e.key === "Enter") e.preventDefault(); return; } // holding Enter shouldn't skip answers
  if (!$("nextBtn").hidden) {
    if (e.key === "Enter" || e.code === "Space") { e.preventDefault(); advance(); }
  } else if (!queue[0]?.typed) $("options").children[Number(e.key) - 1]?.click();
});

// ---- Updates ----
// Phones can keep showing an old copy, so ask the site for its version and move to the newer page.
// Only from the home screen, so a set is never cut off. Progress is in localStorage and isn't touched.
const VERSION = Number(document.querySelector("meta[name=version]").content);
let newest = VERSION;
$("version").textContent = `Version ${VERSION}`;
async function checkVersion() {
  if (document.visibilityState !== "visible") return;
  try {
    const page = await (await fetch(location.pathname, { cache: "no-store" })).text();
    newest = Number(page.match(/name="version" content="(\d+)"/)?.[1]) || VERSION;
  } catch {} // offline
  update();
}
function update() {
  const tried = Number(new URLSearchParams(location.search).get("v")) || 0; // stops it reloading for ever
  if (newest > VERSION && newest > tried && !$("home").hidden && document.activeElement?.tagName !== "INPUT") location.replace(`${location.pathname}?v=${newest}`);
}
document.addEventListener("visibilitychange", checkVersion);

$("syncStatus").textContent = gh.status();
home();
gh.sync();
checkVersion();
