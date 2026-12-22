// Saves app data to a PRIVATE GitHub repo. The token stays in this browser only.
const GhSync = ({ file, get, set, merge, onStatus = () => {} }) => {
  const REPO = "joshuatmcauley/app-data";
  const TOKEN = "gh-sync-token";
  const read = k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
  let timer, busy = false, again = false, status = read(TOKEN) ? "Connecting…" : "Saved on this device only.";
  const say = s => { status = s; onStatus(s); };

  const api = async (path, opts = {}) => {
    const r = await fetch(path.startsWith("http") ? path : `https://api.github.com/repos/${REPO}${path}`, {
      ...opts, cache: "no-store",
      headers: { Authorization: `Bearer ${read(TOKEN)}`, Accept: "application/vnd.github+json" },
    });
    if (r.status === 401) throw new Error("token rejected or expired");
    return r;
  };
  const encode = text => {
    let bin = ""; new TextEncoder().encode(text).forEach(b => bin += String.fromCharCode(b));
    return btoa(bin);
  };
  const decode = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));

  async function run(retry = true) {
    const info = await api("");
    if (!info.ok) throw new Error("can't open the app-data repo");
    if (!(await info.json()).private) throw new Error("app-data must be a private repo");

    let remote = null, sha;
    const r = await api(`/contents/${file}`);
    if (r.ok) {
      const meta = await r.json();
      sha = meta.sha;
      const content = meta.content || (await (await api(meta.git_url)).json()).content;
      remote = JSON.parse(decode(content));
    } else if (r.status !== 404) throw new Error("GitHub error " + r.status);

    const { data, commit } = merge(get(), remote);
    set(data);
    const text = JSON.stringify(data);
    if (text !== JSON.stringify(remote)) {
      const w = await api(`/contents/${file}`, {
        method: "PUT",
        body: JSON.stringify({ message: "Save " + file, content: encode(text), sha }),
      });
      if ((w.status === 409 || w.status === 422) && retry) return run(false);
      if (!w.ok) throw new Error(w.status === 403 || w.status === 404 ? "token can't write to app-data" : "GitHub error " + w.status);
    }
    commit?.();
  }

  async function sync() {
    if (!read(TOKEN)) return;
    if (busy) { again = true; return; }
    busy = true;
    try { await run(); say("✅ Synced to GitHub at " + new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })); }
    catch (e) { say("⚠️ Not synced: " + (e instanceof TypeError ? "offline" : e.message) + ". Still saved on this device."); }
    busy = false;
    if (again) { again = false; sync(); }
  }

  function connect() {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;background:#000a;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";
    box.innerHTML = `<form style="background:#1a1f27;color:#e8ebf0;border-radius:14px;padding:20px;width:100%;max-width:360px;font:16px/1.4 system-ui,sans-serif">
      <p style="margin:0 0 10px">Paste your GitHub token (app-data repo only). Leave empty to disconnect.</p>
      <input type="password" autocomplete="off" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:8px;border:1px solid #555">
      <div style="display:flex;gap:8px;margin-top:12px">
        <button style="flex:1;padding:10px;font:inherit">Save</button>
        <button type="button" style="flex:1;padding:10px;font:inherit">Cancel</button>
      </div></form>`;
    box.querySelector("button[type=button]").onclick = () => box.remove();
    box.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const t = box.querySelector("input").value.trim();
      try { t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN); } catch {}
      box.remove();
      say(t ? "Connecting…" : "Saved on this device only.");
      sync();
    };
    document.body.append(box);
    box.querySelector("input").focus();
  }

  document.addEventListener("visibilitychange", sync);
  window.addEventListener("online", sync);
  navigator.storage?.persist?.();
  return { sync, connect, status: () => status, schedule: () => { clearTimeout(timer); timer = setTimeout(sync, 2000); } };
};
