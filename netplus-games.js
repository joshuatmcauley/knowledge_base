// Network+ drills. Best scores are saved with the rest of the Network+ progress.
const NP_PORTS = [["FTP control",21],["SSH",22],["SFTP",22],["Telnet",23],["SMTP",25],["DNS",53],["DHCP server",67],["DHCP client",68],["TFTP",69],["HTTP",80],["NTP",123],["SNMP polling",161],["SNMP traps",162],["LDAP",389],["HTTPS",443],["SMB",445],["Syslog",514],["SMTPS",587],["LDAPS",636],["SQL Server",1433],["RDP",3389],["SIP",5060],["SIP over TLS",5061],["DNS over TLS",853]];
const NP_LAYERS = ["Physical","Data Link","Network","Transport","Session","Presentation","Application"];
const NP_LAYER_ITEMS = [["Cat 6 cable",1],["Hub",1],["Fibre transceiver",1],["Bits",1],["Attenuation",1],["MAC address",2],["Switch",2],["Frame",2],["VLAN tag",2],["Spanning tree",2],["ARP poisoning",2],["IP address",3],["Router",3],["Packet",3],["ICMP",3],["OSPF",3],["Subnet mask",3],["TCP",4],["UDP",4],["Port number",4],["Segment",4],["Three-way handshake",4],["Starting and ending a conversation",5],["Encryption and decryption",6],["JPEG and ASCII formats",6],["Compression",6],["HTTP",7],["DNS",7],["SMTP",7],["DHCP",7]];
const NP_PAIRS = {
  "Acronyms": [["RPO","Data you can lose"],["RTO","Time to be back up"],["MTBF","Time between failures"],["MTTR","Average repair time"],["VXLAN","Layer 2 over layer 3"],["SASE","Cloud networking plus security"],["NAC","Checks devices before joining"],["SVI","A VLAN's layer 3 interface"],["LACP","Bundles links together"],["FHRP","Backup default gateway"],["IPAM","Tracks IP addresses"],["SLAAC","IPv6 self-addressing"]],
  "DNS records": [["A","IPv4 address"],["AAAA","IPv6 address"],["CNAME","Alias"],["MX","Mail server"],["TXT","SPF and verification"],["NS","Name server"],["PTR","IP back to name"],["SOA","Zone details"]],
  "Attacks": [["Evil twin","Fake AP, real name"],["VLAN hopping","Reaching another VLAN"],["MAC flooding","Fills the switch table"],["ARP poisoning","False IP to MAC mapping"],["Rogue DHCP","Hands out a false gateway"],["DNS poisoning","False name records"],["Tailgating","Following through a door"],["DDoS","Many sources at once"]],
  "Tools": [["Toner probe","Finds one cable in many"],["Cable tester","Checks pins end to end"],["Visual fault locator","Finds fibre breaks"],["Wireshark","Reads packets"],["Nmap","Finds open ports"],["dig","Queries DNS"],["LLDP","Shows neighbours"],["Tap","Copies link traffic"]],
  "Masks": [["/24","255.255.255.0"],["/25","255.255.255.128"],["/26","255.255.255.192"],["/27","255.255.255.224"],["/28","255.255.255.240"],["/29","255.255.255.248"],["/30","255.255.255.252"],["/20","255.255.240.0"],["/22","255.255.252.0"]],
};
const NP_ORDERS = {
  "OSI model, layer 7 down to 1": [...NP_LAYERS].reverse(),
  "CompTIA troubleshooting method": ["Identify the problem","Establish a theory","Test the theory","Establish a plan of action","Implement or escalate","Verify functionality","Document everything"],
  "DHCP lease": ["Discover","Offer","Request","Acknowledge"],
  "Encapsulation, sending a web request": ["Data","Segment","Packet","Frame","Bits"],
  "How a router picks a route": ["Longest prefix match","Lowest administrative distance","Lowest metric"],
  "Cisco administrative distance, most trusted first": ["Connected","Static","External BGP","EIGRP","OSPF","RIP"],
  "Syslog severity, worst first": ["Emergency","Alert","Critical","Error","Warning","Notice","Informational","Debug"],
  "Wi-Fi standards, oldest first": ["802.11a","802.11g","802.11n","802.11ac","802.11ax","802.11be"],
  "Recovery sites, slowest to fastest": ["Cold site","Warm site","Hot site"],
  "T568B wire colours, pin 1 to 8": ["White/orange","Orange","White/green","Blue","White/blue","Green","White/brown","Brown"],
};
// Fault tickets: run checks, then pick the cause and the fix. The first cause and fix are the right ones.
const NP_TICKETS = [
  { title: "Nobody new can get online", report: "Staff who arrived early are fine. Anyone who arrived after 9:30 has no network.",
    checks: { "ipconfig on a broken PC": "IPv4 Address . . : 169.254.83.12\nSubnet Mask  . . : 255.255.0.0\nDefault Gateway  :", "DHCP server scope": "Range:     192.168.5.50 to 192.168.5.149\nIn use:    100 of 100\nLease:     8 days", "show interface (broken PC's port)": "GigabitEthernet0/14 is up, line protocol is up\n  0 CRC, 0 runts, 0 giants" },
    causes: ["DHCP pool is exhausted", "The DHCP server is switched off", "Faulty patch cable", "DNS server is down"], fixes: ["Extend the scope or shorten the lease", "Replace the patch cable", "Flush the DNS cache", "Reboot the core switch"],
    why: "169.254 means no DHCP offer. The scope is full, and 8-day leases hold addresses long after devices leave." },
  { title: "Websites won't open", report: "I can't get on any websites, but my colleague's app that connects by IP address works.",
    checks: { "ping 8.8.8.8": "Reply from 8.8.8.8: bytes=32 time=12ms TTL=117", "ping example.com": "Ping request could not find host example.com.", "ipconfig /all": "IPv4 Address . . : 10.0.8.44\nDefault Gateway  : 10.0.8.1\nDNS Servers  . . : 10.0.99.5", "ping 10.0.99.5": "Request timed out." },
    causes: ["The PC's DNS server isn't answering", "Wrong default gateway", "Duplicate IP address", "The internet line is down"], fixes: ["Point the PC to a working DNS server, then restore 10.0.99.5", "Change the default gateway", "Replace the network cable", "Release the IP address and leave it released"],
    why: "Reaching 8.8.8.8 proves the gateway and internet work. Only name lookups fail." },
  { title: "Printer unreachable from one desk", report: "I can print to the printer next to me but not the one down the hall. Everyone else can.",
    checks: { "ipconfig on this PC": "IPv4 Address . . : 192.168.1.40\nSubnet Mask  . . : 255.255.255.192\nDefault Gateway  : 192.168.1.1", "ipconfig on a working PC": "IPv4 Address . . : 192.168.1.41\nSubnet Mask  . . : 255.255.255.0\nDefault Gateway  : 192.168.1.1", "Printer addresses": "Near desk:  192.168.1.20\nDown hall:  192.168.1.200" },
    causes: ["This PC has the wrong subnet mask", "This PC has the wrong gateway", "The far printer is offline", "The two printers share an IP"], fixes: ["Set the mask to 255.255.255.0", "Set the mask to 255.255.255.128", "Change the gateway to 192.168.1.200", "Move the printer to another VLAN"],
    why: "With /26 the PC thinks its network ends at .63, so it sends .200 to the gateway. A /25 would only reach .127." },
  { title: "Whole floor grinds to a halt", report: "Everything on floor 2 stopped just after someone tidied up the meeting room cables.",
    checks: { "Switch lights": "Every port light is flashing solidly at the same time.", "show interface": "GigabitEthernet0/7 input: 948 Mb/s, mostly broadcast\nGigabitEthernet0/8 input: 951 Mb/s, mostly broadcast", "show spanning-tree": "No spanning tree instance exists.", "Meeting room": "A spare cable runs from wall socket 7 to wall socket 8." },
    causes: ["A switching loop is causing a broadcast storm", "A DDoS attack from the internet", "The switch has run out of PoE", "The DHCP pool is exhausted"], fixes: ["Unplug the cable, then turn on spanning tree", "Block the source on the firewall", "Buy a faster uplink", "Extend the DHCP scope"],
    why: "Broadcasts circle a loop for ever because frames have no TTL. STP would have blocked one of the ports." },
  { title: "New camera, old cameras die", report: "We added a ninth camera today and now camera 3 has gone off.",
    checks: { "show power": "Available: 124.0 W\nUsed:      123.2 W\nGi0/3:     power denied", "show interface (camera 3)": "GigabitEthernet0/3 is down, line protocol is down", "Camera spec sheet": "Power: PoE (802.3af), up to 15.4 W" },
    causes: ["The switch's PoE budget is used up", "The cameras have duplicate IPs", "The cables are over 100 metres", "Port security shut the ports"], fixes: ["Add a PoE injector or a bigger PoE switch", "Give each camera a static IP", "Clear the MAC address table", "Lower the bridge priority"],
    why: "124 W runs 8 cameras at 15.4 W. Nine need 138.6 W, so one goes without." },
  { title: "Port is dead after a desk swap", report: "I moved my new laptop to Sam's old desk and the socket does nothing.",
    checks: { "show interface": "GigabitEthernet0/12 is down, line protocol is down (err-disabled)", "show log": "PSECURE_VIOLATION: Security violation occurred,\ncaused by MAC address 3c22.fb10.77ae on port Gi0/12", "show port-security": "Port Gi0/12  Max: 1  Current: 1  Violations: 1  Action: Shutdown" },
    causes: ["Port security blocked an unknown MAC", "Someone typed shutdown on the port", "The cable has failed", "The port is in the wrong VLAN"], fixes: ["Update the allowed MAC, then re-enable the port", "Replace the wall socket", "Turn off port security everywhere", "Change the native VLAN"],
    why: "The port only allowed Sam's old PC. Fix the allowed address first, or it'll shut again." },
  { title: "Slow file copies on one server", report: "Copies to the backup server crawl. The link is up and pings are fine.",
    checks: { "show interface (switch)": "GigabitEthernet0/2 is up\n  Half-duplex, 100Mb/s\n  4,182 late collisions, 977 CRC", "Server network card": "Speed and duplex: 100 Mb/s, full (set by hand)", "ping server": "Reply: time<1ms  Lost = 0 (0% loss)" },
    causes: ["Duplex mismatch", "Wrong default gateway", "DNS is slow", "The server has a duplicate IP"], fixes: ["Set both ends to auto-negotiate", "Set the server to half duplex by hand", "Add a DNS record for the server", "Increase the DHCP lease"],
    why: "Late collisions with one side at half duplex give it away. Forcing one side made the other fall back to half." },
  { title: "Wi-Fi crawls at lunch", report: "The office Wi-Fi is painfully slow, worst when everyone is in. Wired is fine.",
    checks: { "Wi-Fi analyser": "AP-1  2.4 GHz  channel 6  -48 dBm\nAP-2  2.4 GHz  channel 6  -51 dBm\nAP-3  2.4 GHz  channel 6  -55 dBm", "AP settings": "Band: 2.4 GHz only\nChannel: 6 (fixed)\nWidth: 20 MHz", "Internet speed (wired)": "480 Mb/s down, 0% packet loss" },
    causes: ["All the APs share one channel", "The signal is too weak", "The internet line is too slow", "Clients have the wrong password"], fixes: ["Use channels 1, 6 and 11, and turn on 5 GHz", "Raise the power on all three APs", "Hide the SSID", "Set every AP to 40 MHz on channel 6"],
    why: "The signal is strong, but every AP and client takes turns on one channel. More power would make it worse." },
  { title: "Branch can't reach the new server", report: "Head office can use the new server on 10.20.30.0/24. The branch can't.",
    checks: { "tracert 10.20.30.5 (branch)": "1   1 ms   10.50.0.1\n2   10.50.0.1  reports: Destination net unreachable", "show ip route (branch router)": "C  10.50.0.0/24 is directly connected\nS  10.20.10.0/24 via 172.16.0.1\nS  10.20.20.0/24 via 172.16.0.1", "ping 10.20.10.5 (branch)": "Reply from 10.20.10.5: time=18ms" },
    causes: ["The branch router has no route to 10.20.30.0/24", "The WAN link is down", "The server is switched off", "The branch PC has no gateway"], fixes: ["Add a route to 10.20.30.0/24 via 172.16.0.1", "Reboot the server", "Replace the WAN router", "Add a PTR record"],
    why: "The WAN works, because 10.20.10.5 replies. With no matching route and no default route, the packet is dropped." },
  { title: "Intranet down after firewall work", report: "The intranet page won't load since last night's change. The server is on.",
    checks: { "ping intranet server": "Reply from 10.0.40.10: time=1ms", "nmap -p 443 10.0.40.10": "PORT     STATE     SERVICE\n443/tcp  filtered  https", "Firewall rules, top to bottom": "1  deny   any  ->  10.0.40.0/24  tcp\n2  allow  LAN  ->  10.0.40.10    tcp 443\n3  allow  LAN  ->  any           icmp", "On the server": "Web service: running, listening on 443" },
    causes: ["A deny rule sits above the allow rule", "The web service has stopped", "DNS points to the wrong server", "The server's cable is loose"], fixes: ["Move the allow rule above the deny rule", "Restart the web server", "Allow ICMP to the server", "Add a second deny rule"],
    why: "Rules are read top to bottom and the first match wins, so rule 2 is never reached." },
];

const Games = (() => {
  const body = () => $("gameBody");
  const info = t => $("gameInfo").textContent = t;
  const hearts = n => "❤️".repeat(n) + "🖤".repeat(3 - n);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const primary = (textContent, onclick) => el("button", { className: "primary", textContent, onclick });
  let timer;
  const stop = () => { clearInterval(timer); timer = null; };

  function finish(id, score, headline, extra = []) {
    stop();
    const g = LIST[id], old = state.best?.[id];
    const isBest = (g.low || score > 0) && (old == null || (g.low ? score < old : score > old));
    if (isBest) { state.best = { ...state.best, [id]: score }; save(); }
    info(g.name);
    body().replaceChildren(
      el("div", { className: "panel" }, el("div", { className: "big", textContent: headline }),
        el("div", { className: "muted", textContent: isBest ? "🏆 New best!" : old != null ? "Best: " + g.show(old) : "" })),
      ...extra, el("div", { className: "row" }, primary("Play again", () => open(id))));
  }

  // Endless questions with three lives. ask() returns { q, a, why } to type, or { q, a, options, why } to tap.
  const quiz = (id, ask) => () => {
    let lives = 3, score = 0;
    const status = () => info(`${hearts(lives)} · Score ${score}`);
    const play = () => {
      const c = ask(), after = el("div");
      const lose = () => {
        lives--; status();
        const why = `${c.q} ${c.a}. ${c.why || ""}`;
        if (!lives) return finish(id, score, `${score} correct`, [el("p", { textContent: why })]);
        const go = primary("Next", play);
        after.replaceChildren(el("div", { className: "hint bad", textContent: `It's ${c.a}. ${c.why || ""}` }), el("div", { className: "row" }, go));
        go.focus();
      };
      let answer;
      if (c.options) {
        answer = el("div", { className: "opts" }, ...c.options.map(o => el("button", { textContent: o, onclick: e => {
          if (o === c.a) { score++; return play(); }
          e.currentTarget.classList.add("wrong");
          for (const b of answer.children) { b.disabled = true; if (b.textContent === c.a) b.classList.add("right"); }
          lose();
        } })));
      } else {
        const input = textBox({ inputMode: "decimal" }), row = el("div", { className: "row" }, el("button", { className: "primary", textContent: "Enter" }));
        answer = el("form", { onsubmit: e => {
          e.preventDefault();
          if (!input.value.trim() || input.disabled) return;
          if (input.value.replace(/\s/g, "").replace(/,/g, ".").replace(/^\//, "") === c.a.replace("/", "")) { score++; return play(); }
          input.disabled = true; row.remove(); lose();
        } }, input, row);
      }
      status();
      body().replaceChildren(el("div", { className: "panel", textContent: c.q }), answer, after);
      answer.querySelector("input")?.focus();
    };
    play();
  };

  const portQuestion = () => {
    const [name, port] = pick(NP_PORTS);
    return { q: `Port for ${name}?`, a: String(port) };
  };
  const layerQuestion = () => {
    const [item, n] = pick(NP_LAYER_ITEMS), names = NP_LAYERS.map((l, i) => `${i + 1} ${l}`);
    return { q: `Which layer: ${item}?`, a: names[n - 1], options: [...names].reverse() };
  };

  // Subnetting from /17 to /30, so blocks fall in the third or fourth part.
  const ip = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join(".");
  function subnetQuestion() {
    const p = Math.random() < .65 ? 24 + Math.floor(Math.random() * 7) : 17 + Math.floor(Math.random() * 7);
    const size = 2 ** (32 - p), base = p < 24 ? (10 << 24 | Math.floor(Math.random() * 256) << 16) >>> 0
      : (192 << 24 | 168 << 16 | Math.floor(Math.random() * 256) << 8) >>> 0;
    const host = base + 1 + Math.floor(Math.random() * ((p < 24 ? 65536 : 256) - 2));
    const net = Math.floor(host / size) * size, last = net + size - 1, at = `${ip(host)}/${p}`;
    const range = `${p < 24 ? `Blocks of ${size / 256} in the third part` : `Blocks of ${size}`}: this one is ${ip(net)} to ${ip(last)}.`;
    const need = Math.max(2, size / 2 - 1 + Math.floor(Math.random() * size / 2));
    return pick([
      { q: `Usable hosts in a /${p}?`, a: String(size - 2), why: `2^${32 - p} = ${size}, minus network and broadcast.` },
      { q: `Subnet mask for /${p}?`, a: ip((0xffffffff << (32 - p)) >>> 0), why: `${p} ones, then ${32 - p} zeros.` },
      { q: `Network address of ${at}?`, a: ip(net), why: range },
      { q: `Broadcast address of ${at}?`, a: ip(last), why: range },
      { q: `First usable host in the network of ${at}?`, a: ip(net + 1), why: range },
      { q: `Last usable host in the network of ${at}?`, a: ip(last - 1), why: range },
      { q: `Smallest subnet for ${need} hosts?`, a: `/${p}`, why: `/${p} gives ${size - 2} usable${p < 30 ? `, /${p + 1} only ${size / 2 - 2}` : ""}.` },
    ]);
  }

  // Tap matching pairs. Lowest time wins, 3s added per mistake.
  function match() {
    const name = pick(Object.keys(NP_PAIRS)), set = shuffle([...NP_PAIRS[name]]).slice(0, 6), began = Date.now();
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
    const rounds = shuffle(Object.entries(NP_ORDERS));
    let lives = 3, score = 0;
    const play = () => {
      if (!rounds.length) return finish("order", score, `All ${score} done!`);
      const [title, steps] = rounds.pop();
      let at = 0;
      const done = el("ol"), note = el("p", { className: "muted" }), opts = el("div", { className: "opts" });
      const status = () => info(`${hearts(lives)} · Score ${score}`);
      opts.append(...shuffle([...steps]).map(s => el("button", { textContent: s, onclick: e => {
        if (s === steps[at]) {
          at++; e.currentTarget.remove(); done.append(el("li", { textContent: s })); note.textContent = "";
          if (at === steps.length) { score++; status(); opts.replaceChildren(primary("Next", play)); }
        } else {
          lives--; status();
          note.textContent = `Not yet. "${s}" comes later.`;
          if (!lives) finish("order", score, `${score} finished`, [el("h2", { textContent: title }), el("ol", {}, ...steps.map(x => el("li", { textContent: x })))]);
        }
      } })));
      body().replaceChildren(el("div", { className: "panel", textContent: title }), done, opts, note);
      status();
    };
    play();
  }

  // Like the exam's hands-on questions: look at the evidence, then name the cause and the fix.
  function tickets() {
    const all = shuffle([...NP_TICKETS]);
    let n = 0, score = 0;
    const play = () => {
      if (n === all.length) return finish("tickets", score, `${score} of ${n} solved`);
      const t = all[n++], out = el("div"), ask = el("div");
      let clean = true;
      const step = (label, options, then) => {
        const right = options[0];
        const opts = el("div", { className: "opts" }, ...shuffle([...options]).map(o => el("button", { textContent: o, onclick: e => {
          for (const b of opts.children) { b.disabled = true; if (b.textContent === right) b.classList.add("right"); }
          if (o !== right) { clean = false; e.currentTarget.classList.add("wrong"); }
          then();
        } })));
        ask.append(el("h2", { textContent: label }), opts);
      };
      info(`Ticket ${n} of ${all.length} · Solved ${score}`);
      body().replaceChildren(
        el("div", { className: "panel" }, el("strong", { textContent: t.title }), el("div", { textContent: t.report })),
        el("h2", { textContent: "Run checks" }),
        el("div", { className: "opts" }, ...Object.entries(t.checks).map(([name, text]) => el("button", { textContent: name, onclick: e => {
          e.currentTarget.disabled = true; e.currentTarget.classList.add("sel");
          e.currentTarget.after(el("pre", { textContent: text }));
        } }))), ask, out);
      step("What's the cause?", t.causes, () => step("What's the fix?", t.fixes, () => {
        if (clean) score++;
        out.append(el("div", { className: "hint " + (clean ? "good" : "bad"), textContent: t.why }), el("div", { className: "row" }, primary(n === all.length ? "Finish" : "Next ticket", () => { play(); scrollTo(0, 0); })));
        info(`Ticket ${n} of ${all.length} · Solved ${score}`);
      }));
    };
    play();
  }

  const LIST = {
    tickets: { name: "🎫 Fault Tickets", about: "Run checks, find the cause, pick the fix", run: tickets, show: n => `${n}/${NP_TICKETS.length}` },
    subnet: { name: "🌐 Subnet Survival", about: "/17 to /30, 3 lives", run: quiz("subnet", subnetQuestion), show: n => n },
    ports: { name: "🔌 Port Drill", about: "Type the port, 3 lives", run: quiz("ports", portQuestion), show: n => n },
    layers: { name: "🥞 Layer Up", about: "Which OSI layer? 3 lives", run: quiz("layers", layerQuestion), show: n => n },
    match: { name: "🧩 Match Up", about: "Acronyms, DNS, attacks, tools, masks", run: match, show: n => n + "s", low: true },
    order: { name: "🪜 Right Order", about: "Tap the steps in order, 3 lives", run: order, show: n => n },
  };
  function open(id) { show("game"); LIST[id].run(); }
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
  return { tiles, stop, mergeBest, subnetQuestion };
})();
