// Minigames. Best scores are saved with the rest of your progress.
const PAIRS = {
  "Ports": [["22","SSH"],["23","Telnet"],["21","FTP control"],["25","SMTP"],["53","DNS"],["67/68","DHCP"],["69","TFTP"],["80","HTTP"],["88","Kerberos"],["110","POP3"],["123","NTP"],["143","IMAP"],["161","SNMP"],["389","LDAP"],["443","HTTPS"],["445","SMB"],["636","LDAPS"],["993","IMAPS"],["995","POP3S"],["3389","RDP"]],
  "Commands": [["grep","Search inside files"],["chmod","Change permissions"],["chown","Change owner"],["ps aux","List processes"],["df -h","Free disk space"],["tracert","Show each network hop"],["nslookup","Test DNS"],["sfc /scannow","Repair system files"],["gpupdate","Refresh Group Policy"],["netstat","Show connections"],["pwd","Show current folder"],["tail -f","Follow a log live"],["strings","Text in a binary"],["diskpart","Manage partitions"]],
  "Acronyms": [["DHCP","Hands out IP addresses"],["DNS","Names to IPs"],["NAT","Private to public IPs"],["ARP","IP to MAC"],["VLAN","Logical network split"],["TPM","Stores crypto keys"],["GPO","Domain-wide settings"],["OU","AD container"],["MFA","Extra login proof"],["PoE","Power over a network cable"],["UPS","Battery backup"],["APIPA","169.254 address"],["POST","Startup hardware check"],["STP","Stops switching loops"]],
};
const ORDERS = {
  "OSI model, layer 1 up to 7": ["Physical","Data Link","Network","Transport","Session","Presentation","Application"],
  "Laser printing process": ["Processing","Charging","Exposing","Developing","Transferring","Fusing","Cleaning"],
  "CompTIA troubleshooting method": ["Identify the problem","Establish a theory","Test the theory","Plan and implement the fix","Verify full functionality","Document everything"],
  "CompTIA malware removal": ["Verify symptoms","Quarantine the system","Disable System Restore","Remediate the infection","Schedule scans and updates","Re-enable System Restore","Educate the user"],
  "Group Policy processing order": ["Local","Site","Domain","OU"],
  "How a device gets a DHCP address": ["Discover","Offer","Request","Acknowledge"],
  "TCP three-way handshake": ["SYN","SYN-ACK","ACK"],
  "T568B wire colours, pin 1 to 8": ["White/orange","Orange","White/green","Blue","White/blue","Green","White/brown","Brown"],
};

const Games = (() => {
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids); return n;
  };
  const field = extra => Object.assign(el("input", { type: "text", autocomplete: "off", spellcheck: false, ...extra }));
  const plain = i => { i.setAttribute("autocapitalize", "off"); i.setAttribute("autocorrect", "off"); i.setAttribute("aria-label", "Your answer"); return i; };
  const body = () => $("gameBody");
  const info = t => $("gameInfo").textContent = t;
  const hearts = n => "❤️".repeat(n) + "🖤".repeat(3 - n);
  let timer;
  const stop = () => { clearInterval(timer); timer = null; };

  function finish(id, score, headline, extra = []) {
    stop();
    const g = LIST[id], old = state.best?.[id];
    const record = score != null && (g.low || score > 0) && (old == null || (g.low ? score < old : score > old));
    if (record) { state.best = { ...state.best, [id]: score }; save(); }
    info(g.name);
    const again = el("button", { className: "primary", textContent: "Play again", onclick: () => open(id) });
    body().replaceChildren(
      el("div", { className: "panel" }, el("div", { className: "big", textContent: headline }),
        el("div", { className: "muted", textContent: record ? "🏆 New best!" : old != null ? "Best: " + g.show(old) : "" })),
      ...extra, el("div", { className: "row" }, again));
    again.focus();
  }

  // 60 seconds, as many commands as you can type.
  function sprint() {
    const deck = shuffle(cards.filter(c => c.typed)), missed = [], end = Date.now() + 60000;
    let i = 0, score = 0;
    const q = el("div"), tpl = el("pre"), note = el("p", { className: "muted" }), input = plain(field());
    const tick = () => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left > 0) return info(`⏱ ${left}s · Score ${score}`);
      finish("sprint", score, `${score} command${score === 1 ? "" : "s"}`, missed.length
        ? [el("h2", { textContent: "Learn these" }), ...missed.map(c => el("p", {}, c.q, el("pre", { textContent: solution(c) })))] : []);
    };
    const show = () => {
      const c = deck[i % deck.length];
      q.textContent = c.q; tpl.textContent = blanked(c) || ""; tpl.hidden = !c.tpl;
      input.value = ""; input.focus(); tick();
    };
    const form = el("form", { onsubmit: e => {
      e.preventDefault();
      if (!input.value.trim()) return;
      const c = deck[i % deck.length];
      if (check(c, input.value)) { score++; i++; note.textContent = "✅ Nice"; show(); }
      else { note.textContent = "❌ " + nearMiss(c, input.value); input.select(); }
    } }, input, el("div", { className: "row" },
      el("button", { className: "primary", textContent: "Enter" }),
      el("button", { type: "button", textContent: "Skip", onclick: () => {
        const c = deck[i % deck.length];
        if (!missed.includes(c)) missed.push(c);
        note.textContent = "It was: " + solution(c); i++; show();
      } })));
    body().replaceChildren(el("div", { className: "panel" }, q, tpl), form, note);
    timer = setInterval(tick, 200);
    show();
  }

  // Tap matching pairs. Lowest time wins, 3s added per mistake.
  function match() {
    const names = Object.keys(PAIRS), name = names[Math.floor(Math.random() * names.length)];
    const set = shuffle([...PAIRS[name]]).slice(0, 6), began = Date.now();
    let picked = null, left = set.length, slips = 0;
    const secs = () => Math.floor((Date.now() - began) / 1000) + slips * 3;
    const tick = () => info(`${name} · ⏱ ${secs()}s${slips ? ` · ${slips} wrong (+${slips * 3}s)` : ""}`);
    const make = side => shuffle(set.map((p, k) => {
      const b = el("button", { textContent: p[side] });
      b.onclick = () => {
        if (!picked || picked.side === side) {
          picked?.b.classList.remove("sel"); picked = { b, side, k }; b.classList.add("sel"); return;
        }
        const other = picked; picked = null; other.b.classList.remove("sel");
        if (other.k === k) {
          [b, other.b].forEach(x => { x.classList.add("right"); x.disabled = true; });
          if (!--left) return finish("match", secs(), `${secs()} seconds`);
        } else {
          slips++;
          [b, other.b].forEach(x => { x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 400); });
        }
        tick();
      };
      return b;
    }));
    body().replaceChildren(el("p", { textContent: "Tap one on each side to match them." }),
      el("div", { className: "cols" }, el("div", {}, ...make(0)), el("div", {}, ...make(1))));
    timer = setInterval(tick, 250); tick();
  }

  // Tap steps in the right order. Three lives.
  function order() {
    const rounds = shuffle(Object.entries(ORDERS));
    let lives = 3, score = 0;
    const play = () => {
      if (!rounds.length) return finish("order", score, `All ${score} done!`);
      const [title, steps] = rounds.pop();
      let at = 0;
      const done = el("ol"), note = el("p", { className: "muted" }), opts = el("div", { className: "opts" });
      const status = () => info(`${hearts(lives)} · Score ${score}`);
      opts.append(...shuffle([...steps]).map(s => el("button", { textContent: s, onclick: e => {
        if (s === steps[at]) {
          at++; e.target.remove(); done.append(el("li", { textContent: s })); note.textContent = "";
          if (at === steps.length) {
            score++; status();
            const n = el("button", { className: "primary", textContent: "Next", onclick: play });
            opts.replaceChildren(n); n.focus();
          }
        } else {
          lives--; status();
          note.textContent = `Not yet. "${s}" comes later.`;
          if (!lives) finish("order", score, `${score} finished`, [el("h2", { textContent: title }), el("ol", {}, ...steps.map(x => el("li", { textContent: x })))]);
        }
      } })));
      body().replaceChildren(el("div", { className: "panel" }, title), done, opts, note);
      status();
    };
    play();
  }

  // Endless generated subnetting questions. Three lives.
  const ip = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join(".");
  function subnetQuestion() {
    const p = 24 + Math.floor(Math.random() * 7), size = 2 ** (32 - p);
    const host = 1 + Math.floor(Math.random() * 254), third = Math.floor(Math.random() * 255);
    const net = Math.floor(host / size) * size, pre = `192.168.${third}.`, block = `Blocks of ${size}: this one is ${pre}${net} to ${pre}${net + size - 1}.`;
    return [
      { q: `Usable hosts in a /${p}?`, a: String(size - 2), why: `2^${32 - p} = ${size}, minus network and broadcast.` },
      { q: `Subnet mask for /${p}?`, a: ip((0xffffffff << (32 - p)) >>> 0), why: `256 − ${size} = ${256 - size} in the last part.` },
      { q: `Network address of ${pre}${host}/${p}?`, a: pre + net, why: block },
      { q: `Broadcast address of ${pre}${host}/${p}?`, a: pre + (net + size - 1), why: block },
    ][Math.floor(Math.random() * 4)];
  }
  function subnet() {
    let lives = 3, score = 0;
    const play = () => {
      const c = subnetQuestion(), note = el("p", { className: "muted" }), input = plain(field({ inputMode: "decimal" }));
      const go = el("button", { className: "primary", textContent: "Enter" });
      let answered = false;
      const form = el("form", { onsubmit: e => {
        e.preventDefault();
        if (answered) return play();
        if (!input.value.trim()) return;
        if (input.value.replace(/\s/g, "").replace(/,/g, ".") === c.a) { score++; return play(); }
        lives--; answered = true; input.disabled = true;
        info(`${hearts(lives)} · Score ${score}`);
        note.textContent = `❌ It's ${c.a}. ${c.why}`;
        if (!lives) return finish("subnet", score, `${score} correct`, [el("p", { textContent: `${c.q} ${c.a}. ${c.why}` })]);
        go.textContent = "Next"; go.focus();
      } }, input, el("div", { className: "row" }, go));
      info(`${hearts(lives)} · Score ${score}`);
      body().replaceChildren(el("div", { className: "panel" }, c.q), form, note);
      input.focus();
    };
    play();
  }

  const LIST = {
    sprint: { name: "⚡ Command Sprint", about: "Type as many as you can in 60s", run: sprint, show: n => n },
    match: { name: "🧩 Match Up", about: "Pair ports, commands, acronyms", run: match, show: n => n + "s", low: true },
    order: { name: "🪜 Right Order", about: "Tap the steps in order, 3 lives", run: order, show: n => n },
    subnet: { name: "🌐 Subnet Survival", about: "Endless subnetting, 3 lives", run: subnet, show: n => n },
  };
  function open(id) {
    stop();
    $("home").hidden = true; $("game").hidden = false;
    LIST[id].run();
  }
  const tiles = () => Object.entries(LIST).map(([id, g]) => el("button", { className: "tile", onclick: () => open(id) },
    el("strong", { textContent: g.name }),
    el("span", { className: "muted", textContent: g.about + (state.best?.[id] != null ? ` · Best ${g.show(state.best[id])}` : "") })));

  function mergeBest(a = {}, b = {}) {
    const out = {};
    for (const [id, g] of Object.entries(LIST)) {
      const v = [a[id], b[id]].filter(x => x != null);
      if (v.length) out[id] = g.low ? Math.min(...v) : Math.max(...v);
    }
    return out;
  }
  return { tiles, stop, mergeBest };
})();
