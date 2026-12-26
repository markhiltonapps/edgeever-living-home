const CSS = `
:host{color-scheme:dark;--ground:#0c1526;--panel:#17213a;--raise:#24304c;--accent:#ffd08a;--ink:#f5f6fa;--soft:#bcc4d6;--ui:"SF Pro Display","Segoe UI Variable Display",-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,system-ui,sans-serif;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#5b6478 transparent}
::selection{background:var(--accent);color:#14161c}button,input,textarea{font:inherit;color:inherit}button{background:none;border:0;padding:0;cursor:pointer;text-align:left}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:10px}h1,h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}
svg.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
h2{font-size:24px;font-weight:650;letter-spacing:-.02em;line-height:1.2}
.main{height:100%;overflow:auto;min-width:0;container:home/size;background:var(--ground);scroll-behavior:smooth}
/* living scene */
.hero{position:relative;height:min(560px,68vh);min-height:480px;overflow:hidden;isolation:isolate}.hero canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.over{background:radial-gradient(70% 95% at 0 12%,rgb(6 14 38/.56),transparent 72%),radial-gradient(52% 80% at 100% 10%,rgb(6 14 38/.5),transparent 74%);position:absolute;inset:0;padding:30px 44px;display:flex;justify-content:space-between;gap:32px;text-shadow:0 1px 14px rgb(4 12 32/.5)}
.hi{font-size:22px;font-weight:600;letter-spacing:-.01em}.clock{font-size:104px;font-weight:300;letter-spacing:-.04em;line-height:1;margin:6px 0 8px -5px;font-variant-numeric:tabular-nums}.clock small{font-size:30px;font-weight:500;letter-spacing:0;margin-left:10px}.date{font-size:22px;font-weight:500}
.acts{display:flex;gap:10px;margin-top:22px;text-shadow:none}.btn{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:0 20px;border-radius:22px;font-weight:600;background:rgb(12 22 46/.62);transition:background .2s,transform .3s var(--ease)}.btn:hover{background:rgb(12 22 46/.85)}.btn:active{transform:scale(.97)}.btn.go{background:#fff;color:#141824}.btn.go:hover{background:#e6eaf4}
.wx{text-align:right;min-width:270px}.who{display:flex;gap:12px;justify-content:flex-end;align-items:center;margin-bottom:16px}.who b{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#1b2540;font-size:15px;text-shadow:none}.who p{line-height:1.3;font-size:15px}
.now{display:flex;justify-content:flex-end;align-items:center;gap:12px;font-size:48px;font-weight:300;letter-spacing:-.03em;line-height:1.1}.now svg{width:42px;height:42px;stroke-width:1.2}.wx>p{font-weight:500}.hours{display:flex;justify-content:flex-end;gap:20px;margin-top:14px}.hours li{display:grid;justify-items:center;gap:5px;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}.hours span{font-weight:500}
.body{max-width:1320px;margin:auto;padding:8px 44px 120px}
.today{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1.15fr) minmax(0,.9fr);gap:18px;margin-top:-44px;position:relative}
.p{background:var(--panel);border-radius:22px;padding:24px;min-width:0;box-shadow:0 18px 40px -20px rgb(0 0 0/.6)}
.p h2{font-size:19px;margin-bottom:14px}.cont .lead{display:block;width:100%;padding-bottom:16px}.cont h3{font-size:25px;letter-spacing:-.022em;line-height:1.18;margin-bottom:8px;text-wrap:balance}.cont p{color:var(--soft);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lead:hover h3{color:var(--accent)}
.rows button{display:flex;justify-content:space-between;gap:14px;width:100%;padding:9px 0;border-top:1px solid var(--raise)}.rows b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rows span{color:var(--soft);white-space:nowrap;font-size:15px}.rows button:hover b{color:var(--accent)}
.week{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-bottom:12px;font-size:14px;color:var(--soft)}.week b{display:grid;place-items:center;width:34px;height:34px;margin:3px auto 0;border-radius:50%;color:var(--ink);font-size:15px;font-weight:600}.week .on b{background:var(--accent);color:#14161c}
.tasks label{display:grid;grid-template-columns:22px 1fr;gap:12px;padding:7px 0;cursor:pointer;line-height:1.35}.tasks input[type=checkbox]{appearance:none;margin:0;width:22px;height:22px;border-radius:50%;border:1.75px solid #8e9ab3;transition:.25s var(--ease);display:grid;place-items:center}.tasks input:checked{background:var(--accent);border-color:var(--accent)}.tasks input:checked:after{content:"";width:10px;height:5px;border:solid #14161c;border-width:0 0 2.2px 2.2px;transform:rotate(-45deg) translate(1px,-1px)}.tasks span{justify-self:start;text-decoration:line-through 1.5px transparent;transition:color .3s,text-decoration-color .3s}.tasks input:checked+span{color:#9fa9bd;text-decoration-color:currentColor}
.jot{display:flex;flex-direction:column}.jot textarea{flex:1;min-height:120px;background:none;border:0;outline:0;resize:none;caret-color:var(--accent)}.jot:focus-within{outline:2px solid var(--accent)}::placeholder{color:#a9b2c6;opacity:1}.jot button{align-self:flex-start;min-height:40px;padding:0 16px;border-radius:20px;background:var(--raise);font-weight:600;font-size:15px}
/* notebooks */
.books{margin-top:64px}.bar{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.find{margin-left:auto;display:flex;gap:10px;align-items:center;background:var(--panel);border-radius:22px;padding:0 16px;min-height:44px;width:260px}.find:focus-within{outline:2px solid var(--accent)}.find input{background:none;border:0;outline:0;width:100%;min-width:0}.rd{width:44px;height:44px;border-radius:50%;background:var(--panel);display:grid;place-items:center;transition:background .2s}.rd:hover{background:var(--raise)}
.flow{position:relative;height:300px;perspective:1100px;margin:10px -44px 0;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none}.flow:active{cursor:grabbing}
.cv{position:absolute;left:50%;top:24px;width:196px;height:250px;margin-left:-98px;border-radius:14px;overflow:hidden;color:#fff;padding:18px;display:flex;flex-direction:column;justify-content:flex-end;background:var(--art);will-change:transform;box-shadow:0 22px 34px -16px rgb(0 0 0/.75)}.cv:before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 35%,rgb(6 10 24/.78))}.cv:after{content:"";position:absolute;inset:0;border-radius:14px;box-shadow:inset 0 1px 0 rgb(255 255 255/.32),inset 0 0 0 1px rgb(255 255 255/.09)}.cv>*{position:relative}.cv strong{font-size:21px;line-height:1.14;letter-spacing:-.015em;overflow-wrap:anywhere}.cv small{font-size:14px;margin-top:5px;font-weight:500}
.picked{display:flex;justify-content:center;align-items:center;gap:18px;min-height:44px;text-align:center}
.picked .btn{background:var(--raise)}
/* memories */
.mem{margin-top:64px;display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:36px;align-items:stretch}.show{position:relative;aspect-ratio:16/9.4;border-radius:24px;overflow:hidden;background:#111}.show figure{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1.4s ease;visibility:hidden}.show figure.on{opacity:1;visibility:visible}.show img{width:100%;height:100%;object-fit:cover;display:block}.show figure.on img{animation:kb 9s linear both}@keyframes kb{from{transform:scale(1.02)}to{transform:scale(1.14) translate(var(--dx),-1.5%)}}
.show figcaption{position:absolute;inset:auto 0 0;padding:110px 28px 26px;background:linear-gradient(transparent,rgb(5 8 18/.86))}.show figcaption b{display:block;font-size:32px;line-height:1.12;letter-spacing:-.025em;font-weight:680;max-width:16em}.show figcaption span{font-weight:500}
.ctl{position:absolute;right:18px;bottom:22px;display:flex;gap:8px}.ctl button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgb(10 14 28/.66)}.ctl button:hover{background:rgb(10 14 28/.95)}
.ago h2{margin-bottom:14px}.ago li button{width:100%;padding:11px 0;border-bottom:1px solid var(--raise);display:grid;grid-template-columns:56px 1fr;align-items:baseline}.ago i{font-style:normal;color:var(--accent);font-weight:600;font-variant-numeric:tabular-nums}.ago b{font-weight:600}.ago li button:hover b{color:var(--accent)}
@container home (max-width:1000px){.today{grid-template-columns:1fr 1fr}.cont{grid-column:1/-1}.mem{grid-template-columns:minmax(0,1fr)}}
@container home (max-width:640px){.over{padding:22px 20px;flex-direction:column;justify-content:flex-start;gap:14px}.who,.hours{display:none}.wx{text-align:left;min-width:0}.now{justify-content:flex-start;font-size:30px}.now svg{width:30px;height:30px}.clock{font-size:78px}.clock small{font-size:22px}.hi,.date{font-size:19px}.acts{margin-top:14px}.body{padding:8px 16px 130px}.today{grid-template-columns:minmax(0,1fr);margin-top:-30px}.flow{margin-inline:-16px}.find{width:auto;flex:1 1 100%;margin:0;order:3}.bar h2{margin-right:auto}.show{aspect-ratio:4/4.6}.show figcaption{padding-bottom:84px}.show figcaption b{font-size:27px}.ctl{left:22px;right:auto;bottom:22px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}.still .show img{animation-play-state:paused!important}
.app{position:relative;height:100%;font:16px/1.5 var(--ui);color:var(--ink);background:var(--ground);-webkit-font-smoothing:antialiased;text-align:left}
[hidden]{display:none!important}
.hero{height:clamp(440px,62cqh,560px);min-height:0}
.motion{position:absolute;right:44px;bottom:62px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgb(12 22 46/.5)}.motion:hover{background:rgb(12 22 46/.85)}
.wx .link{font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;min-height:32px}.wx .credit{font-size:13px;font-weight:500;margin-top:10px}.wx .credit a{color:inherit}
.place{display:grid;gap:8px;justify-items:end}.place form{display:flex;gap:8px}.place input{width:180px;min-height:44px;border-radius:22px;padding:0 16px;background:rgb(12 22 46/.7);border:0;outline-offset:2px}.place ul{display:grid;gap:4px;justify-items:end}.place li button{min-height:40px;padding:0 16px;border-radius:20px;background:rgb(12 22 46/.75);font-weight:600}.place li button:hover{background:rgb(12 22 46/.95)}
.btn.rec{background:#c62f3b;color:#fff}.btn.rec:hover{background:#a92530}.btn:disabled{opacity:.7;cursor:default}
.tasks .add{display:flex;gap:8px;margin-top:10px}.tasks .add input{flex:1;min-width:0;min-height:40px;border-radius:20px;padding:0 16px;background:var(--raise);border:0}.tasks .add button{min-height:40px;padding:0 16px;border-radius:20px;background:var(--raise);font-weight:600;font-size:15px}
.tasks span,.rows b,.ago b,.cont h3{overflow-wrap:anywhere}.more{color:var(--soft);font-size:15px;min-height:36px;text-decoration:underline;text-underline-offset:3px}.more:hover{color:var(--ink)}
.jot button:hover,.tasks .add button:hover,.picked .btn:hover{background:color-mix(in srgb,var(--raise) 80%,#fff)}
.quiet{color:var(--soft)}.problem{margin-top:0;position:relative;display:flex;gap:16px;align-items:center;justify-content:space-between;background:var(--panel);border-radius:22px;padding:18px 24px;margin-bottom:18px}.problem button{background:var(--raise)}
.ago li:last-child button{border-bottom:0}.mem.solo{grid-template-columns:minmax(0,1fr)}.show{cursor:default}.show figcaption .open{display:block;text-align:left}.show figcaption .open:hover b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}.show figcaption{padding-right:190px}
@container home (max-width:640px){.place{justify-items:start}.place ul{justify-items:start}.motion{right:20px;bottom:54px}.wx .credit{margin-top:4px}.show figcaption{padding-right:28px}.wx{max-width:calc(100% - 50px)}}
.top{display:flex;align-items:baseline;justify-content:space-between;gap:12px}#all{display:none;min-height:44px;margin:-10px 0;padding:0 2px;color:var(--soft);font-size:16px;text-decoration:underline;text-underline-offset:3px}
@media(max-width:1023px){#all{display:block}}
`;
const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="home" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></symbol><symbol id="note" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM9 12h7M9 16h5"/></symbol><symbol id="book" viewBox="0 0 24 24"><path d="M6 3h13v18H6zM9 3v18M4 8h3M4 16h3"/></symbol><symbol id="tag" viewBox="0 0 24 24"><path d="M4 4h8l8 8-8 8-8-8zM8 8h.01"/></symbol><symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></symbol><symbol id="findi" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></symbol><symbol id="prev" viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></symbol><symbol id="next" viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></symbol><symbol id="pause" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></symbol><symbol id="play" viewBox="0 0 24 24"><path d="M8 5.5l10 6.5-10 6.5z"/></symbol>
<symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></symbol><symbol id="moon" viewBox="0 0 24 24"><path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/></symbol><symbol id="cloud" viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 00.6-7.9A5.8 5.8 0 006.5 9.6 4.3 4.3 0 007 18z"/></symbol><symbol id="rain" viewBox="0 0 24 24"><path d="M7 14.5h10a3.6 3.6 0 00.5-7.1A5.4 5.4 0 007.2 7 3.8 3.8 0 007 14.5zM8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5"/></symbol><symbol id="snow" viewBox="0 0 24 24"><path d="M7 14.5h10a3.6 3.6 0 00.5-7.1A5.4 5.4 0 007.2 7 3.8 3.8 0 007 14.5zM8 18.5h.01M12 20.5h.01M16 18.5h.01"/></symbol></svg>
`;
const HTML = `<div class="app"><div id="main" class="main"><section class="hero" id="hero" aria-label="Today"><canvas id="sky" aria-hidden="true"></canvas><div class="over"><div><h1 class="hi" id="hi"></h1><p class="clock" id="clock"></p><p class="date" id="date"></p><div class="acts"><button class="btn go" id="new"><svg class="i"><use href="#plus"/></svg>New note</button><button class="btn" id="rec"><svg class="i"><use href="#mic"/></svg><span>Record</span></button></div></div>
<div class="wx"><div class="who" id="who" hidden><p><strong id="full"></strong><br><span id="counts"></span></p><b id="me" aria-hidden="true"></b></div><button class="link" id="addwx" hidden>Add your weather</button><div class="place" id="place" hidden><form><input id="where" aria-label="Your city" placeholder="Your city" autocomplete="off"><button class="btn go">Find</button></form><ul id="places" aria-live="polite"></ul></div><div id="wx" hidden><div class="now" id="now"><svg class="i" aria-hidden="true"><use id="wi" href="#sun"/></svg><span id="temp"></span></div><p><span id="cond"></span>, <button class="link" id="city" title="Change city"></button></p><ul class="hours" id="hours"></ul><p class="credit"><a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather by Open-Meteo</a></p></div></div></div><button class="motion" id="mo" aria-label="Pause motion"><svg class="i"><use href="#pause"/></svg></button></section>
<div class="body"><div class="today"><section class="p cont"><div class="top"><h2>Continue</h2><button id="all">All notes</button></div><button class="lead" id="lead" hidden><h3></h3><p></p></button><p class="quiet" id="none" hidden>Loading your notes</p><ul class="rows" id="rows"></ul></section>
<section class="p tasks"><h2 id="tkh">Tasks</h2><div class="week" id="week"></div><div id="tl"></div><form class="add" id="tadd"><input id="tnew" aria-label="New task" placeholder="Add a task" autocomplete="off"><button>Add</button></form><button class="more" id="tmore" hidden></button></section>
<section class="p jot"><h2 id="sp">Scratch pad</h2><textarea id="pad" aria-labelledby="sp" placeholder="Jot something down"></textarea><button id="keep">Save as a note</button></section></div>
<div class="problem" id="problem" role="alert" style="margin-top:18px" hidden><p>Your notes didn't load. Check your connection.</p><button class="btn" id="retry">Try again</button></div>
<section class="books" aria-labelledby="nb" hidden><div class="bar"><h2 id="nb">Notebooks</h2><label class="find"><svg class="i"><use href="#findi"/></svg><input id="q" type="search" placeholder="Find a notebook" aria-label="Find a notebook"></label><button class="rd" id="bp" aria-label="Previous notebook"><svg class="i"><use href="#prev"/></svg></button><button class="rd" id="bn" aria-label="Next notebook"><svg class="i"><use href="#next"/></svg></button></div><div class="flow" id="flow" tabindex="0" role="group" aria-label="Notebook covers. Use the left and right arrow keys, and Enter to open."></div><div class="picked" id="picked" aria-live="polite"></div></section>
<section class="mem" hidden><div class="show" id="show" aria-label="Memories" hidden><div class="ctl"><button id="mp" aria-label="Previous memory"><svg class="i"><use href="#prev"/></svg></button><button id="mm" aria-label="Pause memories"><svg class="i"><use href="#pause"/></svg></button><button id="mn" aria-label="Next memory"><svg class="i"><use href="#next"/></svg></button></div></div><div class="ago"><h2>This week, years ago</h2><ul id="ago"></ul></div></section></div></div></div>
`;
const DAY = 86400000;
const TASK = /^(\s*(?:[-*+]|\d+[.)])\s+\[)([ xX])(\]\s+)(.*)$/;
const words = (s) => String(s || "").split(",").map((w) => w.trim().toLowerCase()).filter(Boolean);
const oneLine = (s) => String(s || "").replace(/\s+/g, " ").trim();
const NO_TITLE = "无标题笔记"; // what EdgeEver stores for a note without a title, in every language
const named = (n) => { const t = oneLine(n.title); return t === NO_TITLE ? "" : t; };
// EdgeEver starts the saved text of every diagram with its Chinese type name, in every language, then the drawing code.
const DIAGRAMS = { "思维导图": "Mind map", "架构图": "Architecture diagram", "流程图": "Flowchart" };
const preview = (n) => { const t = oneLine(n.excerpt), k = Object.keys(DIAGRAMS).find((x) => t === x || t.startsWith(x + " flowchart ") || t.startsWith(x + " mindmap ") || t.startsWith(x + " graph ")); return k ? DIAGRAMS[k] : t; };
const titleOf = (n) => named(n) || preview(n).slice(0, 60) || "Untitled note";
const icon = (id) => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const plural = (n, one) => `${n.toLocaleString()} ${one}${n === 1 ? "" : "s"}`;
const message = (e) => (e instanceof Error ? e.message : String(e));

/* ---------- shared settings: EdgeEver keeps an add-on's settings on one device, so Home keeps a copy in a note, which syncs ---------- */
const DEFAULTS = {"your_name": "", "open_at_start": true, "hidden_notebooks": "Password, Medical, Tax, Bank, Credit", "memory_notebooks": "", "new_notes_notebook": "Inbox", "tasks_note": "Home tasks", "units": "fahrenheit"};
const SETTINGS_TITLE = "Home settings", SETTINGS_INTRO = "Home keeps its settings in this note so they are the same on all your devices.";
const isSettingsNote = (n) => oneLine(n.title) === SETTINGS_TITLE && oneLine(n.excerpt).startsWith(SETTINGS_INTRO.slice(0, 23)); // EdgeEver cuts excerpts to about 30 characters
function createShared(ctx, data) {
  const S = { onplace: null }, same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null), KEYS = ["city", ...Object.keys(DEFAULTS)];
  const cityOf = (p) => (p && typeof p.name === "string" && Number.isFinite(p.lat) && Number.isFinite(p.lon) ? { name: p.name.slice(0, 100), region: String(p.region || "").slice(0, 200), lat: p.lat, lon: p.lon } : null);
  const valid = (key, v) => (key === "city" ? !!cityOf(v) : key === "units" ? v === "fahrenheit" || v === "celsius" : typeof v === typeof DEFAULTS[key]);
  const local = async (key) => (key === "city" ? cityOf(await ctx.storage.get("place")) : (await ctx.settings.get(key)) ?? DEFAULTS[key]);
  const BLOCK = /```json\s*\n([\s\S]*?)\n```/;
  const parse = (md) => { try { const v = JSON.parse(BLOCK.exec(md)[1]); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; } };
  async function find() {
    const hits = (await ctx.notes.query({ text: SETTINGS_TITLE, limit: 50 })).notes.filter(isSettingsNote);
    // If two devices each made one, every device settles on the oldest.
    hits.sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
    const id = hits[0]?.id || (await ctx.storage.get("settings_note"));
    if (!id) return null;
    try {
      const note = await ctx.notes.get(id);
      if (note.id !== (await ctx.storage.get("settings_note"))) await ctx.storage.set("settings_note", note.id);
      return note;
    } catch (e) { if (!/not.?found|404/i.test(`${e?.code} ${message(e)}`)) throw e; return null; }
  }
  let made = false; // at most one new note each time Home runs, whatever a search returns
  // Brings this device in line with the note. Returns what the note still needs, if anything.
  async function pull() {
    const note = await find(), remote = note ? parse(note.contentMarkdown) : {};
    const before = await ctx.storage.get("synced"), base = { ...before }, send = {};
    for (const key of KEYS) {
      const mine = await local(key), theirs = key === "city" ? cityOf(remote.city) : remote[key];
      if (!valid(key, theirs)) { if (!same(mine, DEFAULTS[key])) send[key] = mine; continue; }
      if (same(mine, theirs)) { base[key] = theirs; continue; }
      if (key in base && !same(mine, base[key]) && mine !== null) { send[key] = mine; continue; } // changed here since the last sync
      let next = theirs;
      // The first time a device joins, keep hiding whatever either one hides.
      if (key === "hidden_notebooks" && !(key in base) && !same(mine, DEFAULTS[key])) { next = [...new Set([...theirs.split(","), ...mine.split(",")].map((w) => w.trim()).filter(Boolean))].join(", "); if (next !== theirs) send[key] = next; }
      base[key] = theirs;
      if (key === "city") { await ctx.storage.set("place", next); S.onplace?.(); } else await ctx.settings.set(key, next);
    }
    if (!same(before, base)) await ctx.storage.set("synced", base);
    return Object.keys(send).length ? { note, remote, base, send } : null;
  }
  async function push({ note, remote, base, send }, again) {
    const block = "```json\n" + JSON.stringify({ ...remote, ...send }, null, 2) + "\n```";
    try {
      if (!note) {
        if (made) return;
        made = true;
        const fresh = await data.create(SETTINGS_TITLE, `${SETTINGS_INTRO} Change them on Home, or in the Living Home plugin's settings.\n\n${block}`);
        await ctx.storage.set("settings_note", fresh.id);
      } else {
        const md = note.contentMarkdown, m = BLOCK.exec(md);
        const edit = m ? { from: m.index, to: m.index + m[0].length, insert: block } : { from: md.length, to: md.length, insert: `\n\n${block}` };
        await ctx.notes.editMarkdown(note.id, { expectedRevision: note.revision, expectedContentHash: note.contentHash, edits: [edit] });
      }
    } catch (e) {
      if (e?.code !== "NOTE_CONFLICT" || again) throw e;
      const next = await pull(); if (next) await push(next, true); return;
    }
    await ctx.storage.set("synced", { ...base, ...send });
    // EdgeEver waits 30 seconds before it uploads an edit. Two devices editing in that time would leave a conflict, so ask it to upload now.
    window.dispatchEvent(new CustomEvent("edgeever:sync-queue-changed"));
  }
  // One at a time. Resolves once this device is up to date; writing to the note carries on after that.
  let chain = Promise.resolve();
  const failed = (e) => { ctx.logger?.warn?.("Home settings could not sync", e); return null; };
  // EdgeEver answers with this device's copy of a note and fetches the latest behind it, so before writing, give that a moment and read again.
  const SETTLE = 2500;
  const again = async () => { await new Promise((r) => setTimeout(r, SETTLE)); return pull(); };
  // Offline, an edit could clash with one made elsewhere. The change stays on this device and goes out on a later sync.
  const online = () => navigator.onLine !== false;
  const write = async (p) => { if (p?.note && online()) p = await again(); if (p && online()) await push(p); };
  S.sync = () => { const read = chain.then(pull).catch(failed); chain = read.then(write).catch(failed); return read; };
  // Picks up a change made on another device while this window stayed open.
  let looked = Date.now();
  S.look = () => { if (document.visibilityState === "hidden" || Date.now() - looked < 5000) return; looked = Date.now(); chain = chain.then(pull).then(again).then((p) => p && online() && push(p)).catch(failed); };
  return S;
}

/* ---------- data: everything Home reads from or writes to EdgeEver ---------- */
function createData(ctx) {
  const S = { books: [], notes: [], total: 0, loadedAt: 0, tasks: [], taskNote: null, memories: null, stale: true, before: null };
  let hidden = [], running = null;
  const get = async (key, fallback) => { const v = await ctx.settings.get(key); return v === null || v === undefined || v === "" ? fallback : v; };
  const isHidden = (name) => hidden.some((w) => name.toLowerCase().includes(w));

  async function readAll(onFirst) {
    // An emptied setting means "hide nothing", so do not fall back to the default here.
    hidden = words(await ctx.settings.get("hidden_notebooks"));
    const cached = !S.loadedAt && await restore();
    if (cached) onFirst?.();
    // Get the shared settings before showing more, so a new device never shows a notebook hidden on another one.
    if (S.before) { await S.before(); hidden = words(await ctx.settings.get("hidden_notebooks")); }
    const { list, blocked } = await notebooks();
    const seen = new Map();
    let offset = 0, total = 0;
    do {
      const page = await ctx.notes.query({ limit: 200, offset, sort: "updated-desc" });
      page.notes.forEach((n) => seen.set(n.id, n));
      total = page.totalCount;
      const first = offset === 0;
      offset = page.nextOffset;
      if (first && !S.loadedAt && !cached) { apply(list, blocked, seen, total); onFirst?.(); }
    } while (offset !== null && seen.size < 20000);
    apply(list, blocked, seen, total, true);
    S.loadedAt = Date.now(); S.stale = false;
    await loadTasks();
    await remember().catch(() => {});
  }
  // What Home showed last time, kept on this device, so it can appear at once while notes load.
  // Saved after hiding, and ignored if the list of hidden notebooks has changed since.
  async function remember() {
    const keep = new Map([...S.notes.slice(0, 8), ...yearsAgo()].map((n) => [n.id, { id: n.id, title: n.title, excerpt: oneLine(n.excerpt).slice(0, 200), notebookId: n.notebookId, createdAt: n.createdAt, updatedAt: n.updatedAt }]));
    await ctx.storage.set("snapshot", { hidden: hidden.join(), total: S.total, bookCount: S.bookCount, notes: [...keep.values()], books: S.books.map(({ id, name, memoCount }) => ({ id, name, memoCount })), tasks: S.tasks, taskNote: S.taskNote });
  }
  async function restore() {
    const c = await ctx.storage.get("snapshot").catch(() => null);
    if (!c || c.hidden !== hidden.join() || !Array.isArray(c.notes) || !Array.isArray(c.books)) return false;
    Object.assign(S, { notes: c.notes, books: c.books, total: c.total, bookCount: c.bookCount, tasks: c.tasks || [], taskNote: c.taskNote || null, shown: true });
    return true;
  }
  async function notebooks() {
    const list = await ctx.notebooks.list();
    const byId = new Map(list.map((b) => [b.id, b]));
    // A notebook inside a hidden notebook is hidden too.
    const blocked = new Set(list.filter((b) => { for (let c = b, i = 0; c && i < 20; c = byId.get(c.parentId), i++) if (isHidden(c.name)) return true; return false; }).map((b) => b.id));
    return { list, blocked };
  }
  function apply(list, blocked, seen, total, complete) {
    const visible = [...seen.values()].filter((n) => !blocked.has(n.notebookId) && !n.id.startsWith("memo_demo_") && !isSettingsNote(n)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)); // EdgeEver lists pinned notes first; its own sample notes and Home's settings note are left out
    const latest = new Map();
    visible.forEach((n) => { if (!latest.has(n.notebookId)) latest.set(n.notebookId, n.updatedAt); });
    S.bookCount = list.length; S.notes = visible; S.total = total; S.shown = true;
    S.books = list.filter((b) => !blocked.has(b.id) && b.memoCount > 0 && (!complete || latest.has(b.id))).sort((a, b) => (latest.get(b.id) || "").localeCompare(latest.get(a.id) || "") || a.name.localeCompare(b.name));
  }
  const load = (onFirst) => (running ??= readAll(onFirst).finally(() => { running = null; }));

  async function target() {
    const want = String(await get("new_notes_notebook", "Inbox")).trim().toLowerCase();
    const list = await ctx.notebooks.list();
    if (!list.length) throw new Error("Make a notebook in EdgeEver first.");
    const named = list.filter((b) => b.name.trim().toLowerCase() === want).sort((a, b) => b.memoCount - a.memoCount);
    return (named[0] || [...list].sort((a, b) => b.memoCount - a.memoCount)[0]).id;
  }
  const create = async (title, contentMarkdown) => ctx.notes.create({ notebookId: await target(), title, contentMarkdown });

  const taskName = async () => oneLine(await get("tasks_note", "Home tasks"));
  async function findTaskNote() {
    const name = await taskName(), same = (n) => oneLine(n.title).toLowerCase() === name.toLowerCase();
    const hit = S.notes.find(same) || (await ctx.notes.query({ text: name, limit: 50 })).notes.find(same);
    return hit ? ctx.notes.get(hit.id) : null;
  }
  const parse = (md) => md.split("\n").flatMap((line, i) => { const m = TASK.exec(line.replace(/\r$/, "")); return m && m[4].trim() ? [{ line: i, done: m[2] !== " ", text: m[4].trim() }] : []; });
  async function loadTasks() { const n = await findTaskNote(); S.taskNote = n && { id: n.id, title: n.title }; S.tasks = n ? parse(n.contentMarkdown) : []; }
  // Reads the note again right before changing it, and tries once more if it changed in between.
  async function editTasks(change) {
    for (let attempt = 0; ; attempt++) {
      const note = S.taskNote ? await ctx.notes.get(S.taskNote.id) : await findTaskNote();
      const edit = change(note);
      if (!edit) return;
      try {
        const next = await ctx.notes.editMarkdown(note.id, { expectedRevision: note.revision, expectedContentHash: note.contentHash, edits: [edit] });
        S.taskNote = { id: next.id, title: next.title }; S.tasks = parse(next.contentMarkdown); return;
      } catch (e) { if (e?.code !== "NOTE_CONFLICT" || attempt) throw e; }
    }
  }
  async function addTask(text) {
    const line = `- [ ] ${oneLine(text)}`;
    if (!S.taskNote) await loadTasks();
    if (!S.taskNote) { const n = await create(await taskName(), line); S.taskNote = { id: n.id, title: n.title }; S.tasks = parse(n.contentMarkdown); return; }
    await editTasks((n) => { const md = n.contentMarkdown, end = md.length; return { from: end, to: end, insert: (!md || md.endsWith("\n") ? "" : "\n") + line }; });
  }
  const setTask = (task, done) => editTasks((n) => {
    const lines = n.contentMarkdown.split("\n"), fits = (l) => { const m = TASK.exec((l ?? "").replace(/\r$/, "")); return m && m[4].trim() === task.text && (m[2] !== " ") === !done ? m : null; };
    const at = fits(lines[task.line]) ? task.line : lines.findIndex(fits);
    if (at < 0) throw new Error("That task was changed in the note. Home has been updated.");
    const from = lines.slice(0, at).reduce((a, l) => a + l.length + 1, 0) + fits(lines[at])[1].length;
    return { from, to: from + 1, insert: done ? "x" : " " };
  });

  async function memories() {
    const chosen = words(await get("memory_notebooks", "")), notes = new Map(S.notes.map((n) => [n.id, n])), found = [];
    if (chosen.length) {
      for (const b of S.books.filter((x) => chosen.includes(x.name.trim().toLowerCase()))) {
        const { notes: full } = await ctx.notes.queryContent({ notebookId: b.id, limit: 60 });
        full.forEach((n) => { const urls = [...n.contentMarkdown.matchAll(/!\[[^\]]*\]\(<?(\/api\/v1\/resources\/[\w%-]+\/blob)/g)].map((m) => m[1]); if (urls.length) found.push({ note: n, urls: [...new Set(urls)].slice(0, 4) }); });
      }
    } else {
      const by = new Map();
      (await ctx.resources.list()).forEach((r) => { if (r.kind !== "image" || !notes.has(r.noteId) || !/jpe?g|webp|avif/.test(r.mimeType || "") || r.byteSize < 40000 || (r.width && r.width < 600)) return; by.set(r.noteId, [...(by.get(r.noteId) || []), r.url]); });
      by.forEach((urls, id) => found.push({ note: notes.get(id), urls: urls.slice(0, 4) }));
    }
    for (let i = found.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [found[i], found[j]] = [found[j], found[i]]; }
    return (S.memories = found.slice(0, 24));
  }
  function yearsAgo() {
    const now = new Date(), y = now.getFullYear();
    return S.notes.map((n) => ({ n, d: new Date(n.createdAt) })).filter(({ d }) => {
      if (Number.isNaN(+d) || d.getFullYear() >= y) return false;
      const back = [-1, 0, 1].map((k) => Math.abs(new Date(y + k, d.getMonth(), d.getDate()) - new Date(y, now.getMonth(), now.getDate())));
      return Math.min(...back) <= 3.5 * DAY;
    }).sort((a, b) => b.d - a.d).slice(0, 6);
  }
  return { S, load, create, addTask, setTask, memories, yearsAgo, get };
}

/* ---------- recorder: keeps going until stopped, and saves even if Home is closed ---------- */
function createRecorder(ctx, data) {
  let rec = null, stream = null, started = 0, limit = 0;
  const R = { state: "idle", onchange: null };
  const set = (s) => { R.state = s; R.onchange?.(); };
  const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
  R.seconds = () => (R.state === "recording" ? Math.floor((Date.now() - started) / 1000) : 0);
  R.start = async () => {
    if (R.state !== "idle") return;
    set("starting");
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error("This browser can't record sound.");
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"].find((t) => MediaRecorder.isTypeSupported(t));
      const parts = [];
      rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 48000 });
      rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      rec.onstop = () => save(new Blob(parts, { type: (rec.mimeType || type || "audio/webm").split(";")[0] }));
      rec.start(1000); started = Date.now();
      limit = setTimeout(R.stop, 4 * 3600 * 1000);
      window.addEventListener("beforeunload", warn);
      set("recording");
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop());
      set("idle");
      ctx.ui.showNotice(e?.name === "NotAllowedError" ? "EdgeEver isn't allowed to use the microphone. Allow it in your browser, then try again." : e?.name === "NotFoundError" ? "No microphone was found." : `Recording didn't start. ${message(e)}`);
    }
  };
  R.stop = () => { clearTimeout(limit); if (rec && rec.state !== "inactive") { set("saving"); rec.stop(); } };
  // A new note has a temporary "local_" id until it reaches the server, and files need the real one.
  // Returns the uploaded file and the note's current id.
  async function attach(id, file) {
    for (let attempt = 0; ; attempt++) {
      try {
        const now = (await ctx.notes.get(id)).id;
        if (now.startsWith("local_") && attempt < 30) { await new Promise((r) => setTimeout(r, 1000)); continue; }
        return { file: await ctx.resources.upload(now, file), id: now };
      } catch (e) { if (attempt >= 30 || !/not found/i.test(message(e))) throw e; await new Promise((r) => setTimeout(r, 1000)); }
    }
  }
  async function save(blob) {
    stream?.getTracks().forEach((t) => t.stop());
    const d = new Date(started), two = (n) => String(n).padStart(2, "0"), ext = { "audio/mp4": "m4a", "audio/ogg": "ogg" }[blob.type] || "weba"; // EdgeEver plays .webm as video
    const name = `voice-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}.${ext}`;
    let note = null;
    try {
      if (!blob.size) throw new Error("The recording was empty.");
      note = await data.create(`Voice note, ${d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}`, "");
      const { file, id } = await attach(note.id, new File([blob], name, { type: blob.type }));
      if (!(await ctx.notes.get(id)).contentMarkdown.includes(file.id)) await ctx.notes.update(id, { contentMarkdown: `[${name}](${file.url})` });
      ctx.ui.showNotice("Recording saved as a note.");
    } catch (e) {
      // Never lose the audio: hand the person the file if EdgeEver could not store it.
      if (blob.size) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      if (blob.size && note) ctx.notes.update(note.id, { contentMarkdown: `The recording couldn't be attached. It was downloaded as ${name}.` }).catch(() => {});
      ctx.ui.showNotice(`The recording couldn't be saved in EdgeEver${blob.size ? ", so it was downloaded to your computer instead" : ""}. ${message(e)}`);
    } finally { window.removeEventListener("beforeunload", warn); rec = null; set("idle"); }
  }
  return R;
}

/* ---------- weather: Open-Meteo, no account needed ---------- */
const SKY = (c) => (c <= 1 ? ["clear", 0] : c === 2 ? ["cloud", .3] : c <= 48 ? ["cloud", .75] : (c >= 71 && c <= 77) || c === 85 || c === 86 ? ["snow", 1] : ["rain", 1]);
const SAY = { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Cloudy", 45: "Fog", 48: "Freezing fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 56: "Freezing drizzle", 57: "Freezing drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains", 80: "Showers", 81: "Showers", 82: "Heavy showers", 85: "Snow showers", 86: "Heavy snow showers", 95: "Thunderstorms", 96: "Thunderstorms, hail", 99: "Thunderstorms, hail" };
function createWeather(ctx, data, shared) {
  let cache = null;
  const json = async (url) => { const r = await ctx.network.fetch(url); if (!r.ok) throw new Error(`The weather service answered ${r.status}.`); return r.json(); };
  return {
    place: () => ctx.storage.get("place"),
    async setPlace(p) { cache = null; if (p) await ctx.storage.set("place", p); else await ctx.storage.remove("place"); shared.sync(); },
    async find(text) {
      const [city, ...rest] = text.split(",").map((s) => s.trim());
      if (!city) return [];
      const r = (await json(`https://geocoding-api.open-meteo.com/v1/search?${new URLSearchParams({ name: city, count: "20", language: "en", format: "json" })}`)).results || [];
      const all = r.map((x) => ({ name: x.name, region: [x.admin1, x.country].filter(Boolean).join(", "), lat: +x.latitude.toFixed(2), lon: +x.longitude.toFixed(2) }));
      const more = rest.join(" ").toLowerCase(), narrowed = more ? all.filter((x) => x.region.toLowerCase().includes(more)) : all;
      return (narrowed.length ? narrowed : all).slice(0, 5);
    },
    async now(place) {
      const units = await data.get("units", "fahrenheit"), key = `${place.lat},${place.lon},${units}`;
      if (cache?.key === key && Date.now() - cache.at < 15 * 60000) return cache.value;
      const v = await json(`https://api.open-meteo.com/v1/forecast?${new URLSearchParams({ latitude: place.lat, longitude: place.lon, current: "temperature_2m,weather_code,is_day", hourly: "temperature_2m,weather_code,is_day", daily: "sunrise,sunset", forecast_days: "2", timezone: "auto", timeformat: "unixtime", temperature_unit: units })}`);
      cache = { key, at: Date.now(), value: v };
      return v;
    },
  };
}

/* ---------- the page ---------- */
function mountHome(host, ctx, data, recorder, weather, toList) {
  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `<style>${CSS}</style>${ICONS}${HTML}`;
  const $ = (s) => shadow.querySelector(s), app = $(".app"), RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const cleanups = [], S0 = data.S;
  let dead = false, name = "";
  const tell = (e) => ctx.ui.showNotice(message(e));
  const open = (id) => ctx.ui.openNote(id).catch?.(tell);
  const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { if (!dead) tell(e); } };
  // Typing here must not set off EdgeEver's own keyboard shortcuts.
  ["keydown", "keyup", "keypress"].forEach((t) => shadow.addEventListener(t, (e) => { if (!e.ctrlKey && !e.metaKey && e.target.closest?.("input,textarea,.flow")) e.stopPropagation(); }));

  let paused = RM;
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  /* ---------- scene ---------- */
const K=[[0,"#050a1f","#101c48","#2a3a78","#0d1838","#0b1224",1],[5,"#0a1233","#28306b","#7a5f98","#1b2148","#0f1429",.8],[6.8,"#24346f","#8d6aa3","#ffb489","#4b3f74","#171629",.15],[8.5,"#1f5596","#4a8ccb","#ffdcae","#3c6390","#10202f",0],[12,"#0b57b5","#3a92de","#c9ecff","#3a83a8","#0c2430",0],[16,"#1156ab","#4590d6","#ffe2b0","#447a9c","#10222f",0],[17.8,"#2b2f72","#a4558c","#ff9a62","#553a6c","#1a1529",.1],[19.3,"#101640","#3a2f70","#a35a83","#251f4c","#111329",.65],[21,"#050a1f","#101c48","#2a3a78","#0d1838","#0b1224",1],[24,"#050a1f","#101c48","#2a3a78","#0d1838","#0b1224",1]];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=(c,a=1)=>`rgb(${c.map(Math.round).join(" ")}/${a})`;
const KK=K.map(k=>[k[0],...k.slice(1,6).map(rgb),k[6]]);let hour=0,want=0,wx="clear",wet=0,wetTo=0;
function phase(h){let i=0;while(h>=KK[i+1][0]&&i<KK.length-2)i++;const a=KK[i],b=KK[i+1],t=(h-a[0])/(b[0]-a[0]);const c=[1,2,3,4,5].map(j=>mix(a[j],b[j],t));const g=[70,82,106],d=a[6]+(b[6]-a[6])*t,w=wet*.62,k=1-d*.7;[0,1,2,3].forEach(j=>c[j]=mix(c[j],g.map(v=>v*k*(j===2?1.6:j===3?.62:.72)),w));return{top:c[0],mid:c[1],hor:c[2],far:c[3],gr:c[4],star:d*(1-wet*.9),dark:d}}
const cv=$("#sky"),x=cv.getContext("2d");let W=0,H=0,px=0,pxT=0,R=[],stars=[],clouds=[],drops=[],tree=[];
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function ridge(amp,rough,n=9){let p=[rnd(),rnd()];for(let i=0,a=1;i<n;i++,a*=rough){const q=[];for(let j=0;j<p.length-1;j++)q.push(p[j],(p[j]+p[j+1])/2+(rnd()-.5)*a);q.push(p[p.length-1]);p=q}const m=Math.min(...p),M=Math.max(...p);return p.map(v=>(v-m)/(M-m)*amp)}
R=[{y:.70,d:.15,r:ridge(.25,.52)},{y:.78,d:.3,r:ridge(.17,.47)},{y:.85,d:.55,r:ridge(.1,.36)}];
for(let i=0;i<190;i++)stars.push([rnd(),rnd()*.66,rnd()*1.2+.35,rnd()*6]);
for(let i=0;i<260;i++)drops.push([rnd(),rnd(),.5+rnd()*.5,rnd()*6]);
for(let i=0;i<64;i++)tree.push([rnd()*1.1-.05,.5+rnd()*.8]);
const puff=document.createElement("canvas");puff.width=puff.height=128;{const p=puff.getContext("2d"),g=p.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgb(255 255 255/.62)");g.addColorStop(.5,"rgb(255 255 255/.24)");g.addColorStop(1,"rgb(255 255 255/0)");p.fillStyle=g;p.fillRect(0,0,128,128)}
function cloud(){const c=document.createElement("canvas");c.width=620;c.height=200;const g=c.getContext("2d");for(let i=0;i<46;i++){const t=rnd(),s=50+Math.sin(t*3.14)*105*(.5+rnd()*.5);g.drawImage(puff,30+t*380,150-s*.72-rnd()*22*Math.sin(t*3.14),s*1.25,s*.78)}return c}
for(let i=0;i<9;i++)clouds.push({s:cloud(),x:rnd()*1.3,y:.2+rnd()*.4,k:.55+rnd()*.75,v:.0016+rnd()*.0028,o:i<4?.62:0});
function size(){const r=$("#hero").getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
const hill=u=>.905-.045*Math.sin(u*3.4+.5)-.018*Math.sin(u*8+1);
function draw(t){const p=phase(hour);let g=x.createLinearGradient(0,0,0,H*.86);g.addColorStop(0,css(p.top));g.addColorStop(.55,css(p.mid));g.addColorStop(1,css(p.hor));x.fillStyle=g;x.fillRect(0,0,W,H);
 if(p.star>.02){stars.forEach(([a,b,s,o])=>{x.globalAlpha=p.star*(.45+.5*Math.sin(t*.0012+o)**2);x.fillStyle="#fff";x.beginPath();x.arc(a*W+px*3,b*H,s,0,7);x.fill()});
  const st=(t%11000)/900;if(st<1&&p.star>.6&&!paused){const a=W*(.35+.3*st),b=H*(.1+.17*st);x.globalAlpha=Math.sin(st*3.14)*.9;const l=x.createLinearGradient(a,b,a-110,b-46);l.addColorStop(0,"#fff");l.addColorStop(1,"rgb(255 255 255/0)");x.strokeStyle=l;x.lineWidth=2;x.beginPath();x.moveTo(a,b);x.lineTo(a-110,b-46);x.stroke()}x.globalAlpha=1}
 const orb=(u,sun)=>{if(u<-.08||u>1.08)return;const a=W*(W<640?.72+.18*u:.12+.76*u)+px*5,b=H*(.8-Math.sin(Math.max(0,Math.min(1,u))*3.1416)*.52)+(u<0||u>1?50:0),r=sun?30:23,dim=1-wet*.8,c=sun?"255 226 170":"205 218 255",gl=x.createRadialGradient(a,b,0,a,b,sun?260:150);gl.addColorStop(0,`rgb(${c}/${.62*dim})`);gl.addColorStop(.25,`rgb(${c}/${.22*dim})`);gl.addColorStop(1,`rgb(${c}/0)`);x.fillStyle=gl;x.fillRect(0,0,W,H);x.globalAlpha=dim;x.fillStyle=sun?"#fff3d6":"#eef2ff";x.beginPath();x.arc(a,b,r,0,7);x.fill();if(!sun){x.fillStyle="rgb(150 165 210/.35)";[[-7,-5,5],[6,4,4],[1,10,3]].forEach(([i,j,k])=>{x.beginPath();x.arc(a+i,b+j,k,0,7);x.fill()})}x.globalAlpha=1};
 orb((hour-6.3)/11.6,true);orb(((hour+6)%24-.4)/11.6,false);
 clouds.forEach(c=>{const o=Math.max(c.o*.75,wet*.55)*(1-p.dark*.62);if(o<.02)return;const w=620*c.k*Math.max(.62,Math.min(1.1,W/1100)),a=((c.x+t*c.v*.006)%1.5-.4)*W+px*10*c.k;x.globalAlpha=o;x.drawImage(c.s,a,c.y*H,w,w*.32)});x.globalAlpha=1;
 R.forEach((l,i)=>{const c=mix(mix(p.far,p.hor,.42-i*.2),p.gr,i*.24),n=l.r.length-1;x.beginPath();x.moveTo(-40,H);l.r.forEach((v,j)=>x.lineTo(-40+(W+80)*j/n+px*18*l.d,H*(l.y-v)));x.lineTo(W+40,H);x.closePath();const y0=H*(l.y-.25+i*.07),f=x.createLinearGradient(0,y0,0,H*(l.y+.1));f.addColorStop(0,css(c));f.addColorStop(1,css(mix(c,p.hor,.3)));x.fillStyle=f;x.fill()});
 const q=px*22,Y=u=>H*hill(u);x.fillStyle=css(p.gr);tree.forEach(([u,k])=>{const hx=.655;if(Math.abs(u-hx)<.07)return;const a=u*W+q,b=Y(u)+3,h=30*k*Math.max(.75,Math.min(1.15,H/520)),w=h*.4;for(let i=0;i<3;i++){const y=b-h*.28*i;x.beginPath();x.moveTo(a-w*(1-i*.24)/2,y);x.lineTo(a,y-h*.52);x.lineTo(a+w*(1-i*.24)/2,y);x.fill()}});
 x.beginPath();x.moveTo(-30,H);for(let i=0;i<=60;i++){const u=i/60*1.06-.03;x.lineTo(u*W+q,Y(u))}x.lineTo(W+30,H);x.fill();
 const hu=.655,a=hu*W+q,b=Y(hu)+3,lit=Math.max(p.dark,wet*.75);x.fillRect(a-23,b-23,46,27);x.beginPath();x.moveTo(a-30,b-21);x.lineTo(a,b-45);x.lineTo(a+30,b-21);x.fill();x.fillRect(a+11,b-46,8,18);
 for(let i=0;i<7;i++){const s=((t*.00009+i/7)%1);x.globalAlpha=(1-s)*.2*Math.min(1,s*6);x.fillStyle="#fff";x.beginPath();x.arc(a+15+Math.sin(s*5+i)*5+s*26,b-48-s*64,3+s*10,0,7);x.fill()}x.globalAlpha=1;
 if(lit>.05){const f=.92+.08*Math.sin(t*.003),l=x.createRadialGradient(a,b-10,2,a,b-10,84);l.addColorStop(0,`rgb(255 190 100/${.5*lit*f})`);l.addColorStop(1,"rgb(255 190 100/0)");x.fillStyle=l;x.fillRect(a-90,b-95,180,130)}
 x.fillStyle=css(mix(mix(p.gr,p.hor,.35),[255,205,120],lit));x.fillRect(a-15,b-15,10,10);x.fillRect(a+6,b-15,10,10);
 if(wet>.05&&(wx==="rain"||wx==="snow")){const sn=wx==="snow";x.strokeStyle="rgb(205 222 250/.42)";x.fillStyle="#fff";x.lineWidth=1.1;x.beginPath();drops.forEach(([u,v,k,o])=>{const f=(v+t*(sn?.000055:.00085)*k)%1,X=((u+(sn?Math.sin(t*.0006+o)*.012:f*.05))%1)*W,yy=f*H;if(sn){x.globalAlpha=wet*.85*k;x.beginPath();x.arc(X,yy,k*2.3,0,7);x.fill()}else{x.moveTo(X,yy);x.lineTo(X+2.5,yy+15*k)}});if(!sn){x.globalAlpha=wet;x.stroke()}x.globalAlpha=1}
 const m=x.createLinearGradient(0,H*.9,0,H);m.addColorStop(0,css(p.gr,0));m.addColorStop(1,css(p.gr));x.fillStyle=m;x.fillRect(0,H*.9,W,H)}
function tint(){const p=phase(hour),r=host.style,w=[178,196,240];r.setProperty("--ground",css(p.gr));r.setProperty("--panel",css(mix(p.gr,w,.09)));r.setProperty("--raise",css(mix(p.gr,w,.19)));r.setProperty("--accent",css(mix([255,205,135],[150,205,255],hour>8&&hour<16?1:p.dark*.35)))}
let last=0,T=0,seen=true,tk="";
function frame(n){if(dead)return;const dt=Math.min(60,n-last);last=n;if(!paused)T+=dt;const d=((want-hour+36)%24)-12,mv=Math.abs(d)>.004||Math.abs(wetTo-wet)>.004;if(mv){const e=RM?1:1-Math.exp(-dt/520);hour=(hour+d*e+24)%24;wet+=(wetTo-wet)*e;tint()}px+=(pxT-px)*.05;if(seen&&!document.hidden&&(!paused||mv||frame.f))draw(T);frame.f=false;flowStep(dt);raf=requestAnimationFrame(frame)}
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting,{root:$("#main")}),ro=new ResizeObserver(()=>{size();frame.f=true;lastPos=NaN});io.observe($("#hero"));ro.observe($("#hero"));cleanups.push(()=>io.disconnect(),()=>ro.disconnect());
$("#hero").onpointermove=e=>{if(!paused)pxT=.5-e.clientX/innerWidth};


  /* clock */
  let sunrise = 6.5, sunset = 18, now = null;
  const hourOf = (d) => d.getHours() + d.getMinutes() / 60;
  // The scene was drawn for a 6:30 to 18:00 day; stretch it to today's real sunrise and sunset.
  const sceneHour = (h) => (h < sunrise ? h / sunrise * 6.5 : h < sunset ? 6.5 + (h - sunrise) / (sunset - sunrise) * 11.5 : 18 + (h - sunset) / (24 - sunset) * 6) % 24;
  function clock() {
    const d = new Date(), h = d.getHours();
    want = sceneHour(hourOf(d));
    const [t, ap] = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).split(/\s/);
    $("#clock").replaceChildren(t, Object.assign(document.createElement("small"), { textContent: ap }));
    $("#hi").textContent = (h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : "Good evening") + (name ? `, ${name.split(" ")[0]}` : "");
    const date = d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    if ($("#date").textContent !== date) { $("#date").textContent = date; week(); if (S0.shown) ago(); }
  }
  function week() {
    const d = new Date(), s = new Date(d); s.setDate(d.getDate() - d.getDay());
    $("#week").innerHTML = [..."SMTWTFS"].map((c, i) => { const k = new Date(s); k.setDate(s.getDate() + i); return `<div class="${k.getDate() === d.getDate() ? "on" : ""}">${c}<b>${k.getDate()}</b></div>`; }).join("");
  }

  /* weather */
  const temp = (v) => `${Math.round(v)}°`;
  const glyph = (code, day) => { const k = SKY(code)[0]; return k === "clear" ? (day ? "sun" : "moon") : k; };
  const showWeather = async () => {
    const place = await weather.place();
    if (dead) return;
    $("#place").hidden = true; $("#addwx").hidden = !!place; $("#wx").hidden = true;
    if (!place) return;
    $("#city").textContent = place.name;
    try {
      const v = await weather.now(place);
      if (dead) return;
      now = v.current; [wx, wetTo] = SKY(now.weather_code);
      const at = (t) => hourOf(new Date(t * 1000)), up = at(v.daily.sunrise[0]), down = at(v.daily.sunset[0]);
      // Only trust these when the city shares this device's clock.
      if (up > 2 && up < 11 && down > 14 && down < 23.5) { sunrise = up; sunset = down; }
      $("#temp").textContent = temp(now.temperature_2m); $("#wi").setAttribute("href", "#" + glyph(now.weather_code, now.is_day));
      $("#cond").textContent = SAY[now.weather_code] || "";
      const i = v.hourly.time.findIndex((t) => t * 1000 > Date.now());
      $("#hours").innerHTML = [0, 1, 2, 3, 4].map((k) => i + k).filter((k) => i >= 0 && k < v.hourly.time.length).map((k) => `<li><span>${new Date(v.hourly.time[k] * 1000).toLocaleTimeString("en-US", { hour: "numeric" })}</span>${icon(glyph(v.hourly.weather_code[k], v.hourly.is_day[k]))}${temp(v.hourly.temperature_2m[k])}</li>`).join("");
      $("#now").hidden = $("#hours").hidden = false;
      clock();
    } catch (e) { ctx.logger?.warn?.("Weather failed", e); if (dead) return; $("#now").hidden = $("#hours").hidden = true; $("#cond").textContent = "Weather isn't available right now"; }
    $("#wx").hidden = false;
  };
  const askPlace = () => { $("#wx").hidden = $("#addwx").hidden = true; $("#place").hidden = false; $("#places").replaceChildren(); $("#where").value = ""; $("#where").focus(); };
  $("#addwx").onclick = $("#city").onclick = askPlace;
  $("#where").onkeydown = (e) => { if (e.key === "Escape") showWeather(); };
  $("#place form").onsubmit = (e) => { e.preventDefault(); guard(async () => {
    const hits = await weather.find($("#where").value), pick = guard(async (p) => { await weather.setPlace(p); await showWeather(); });
    if (dead) return;
    if (hits.length === 1) return pick(hits[0]);
    $("#places").replaceChildren(...(hits.length ? hits.map((p) => { const li = document.createElement("li"), b = document.createElement("button"); b.textContent = `${p.name}, ${p.region}`; b.onclick = () => pick(p); li.append(b); return li; }) : [Object.assign(document.createElement("li"), { textContent: "No city has that name. Check the spelling." })]));
  })(); };

  /* recent notes */
  const when = (iso) => { const d = new Date(iso), n = new Date(); return d.toDateString() === n.toDateString() ? d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : d.toLocaleDateString("en-US", d.getFullYear() === n.getFullYear() ? { month: "short", day: "numeric" } : { month: "short", year: "numeric" }); };
  function recent() {
    const list = S0.notes.filter((n) => n.id !== S0.taskNote?.id && (named(n) || oneLine(n.excerpt))).slice(0, 5), lead = $("#lead");
    lead.hidden = !list.length; $("#none").hidden = !!list.length; $("#none").textContent = S0.loadedAt ? "Your latest notes will show up here." : "Loading your notes";
    if (list[0]) { lead.children[0].textContent = titleOf(list[0]); lead.children[1].textContent = preview(list[0]) === titleOf(list[0]) ? "" : preview(list[0]); lead.onclick = () => open(list[0].id); }
    $("#rows").replaceChildren(...list.slice(1).map((n) => { const li = document.createElement("li"); li.innerHTML = "<button><b></b><span></span></button>"; const b = li.firstChild; b.children[0].textContent = titleOf(n); b.children[1].textContent = when(n.updatedAt); b.onclick = () => open(n.id); return li; }));
    $("#counts").textContent = `${plural(S0.total, "note")}, ${plural(S0.bookCount, "notebook")}`;
  }

  /* tasks */
  const ticked = new Set();
  let busy = false;
  function tasks() {
    const todo = S0.tasks.filter((t) => !t.done), list = S0.tasks.filter((t) => !t.done || ticked.has(t.text)), shown = list.slice(0, 7);
    $("#tkh").textContent = todo.length ? `${plural(todo.length, "task")} to do` : S0.tasks.length ? "All done" : "Tasks";
    $("#tl").replaceChildren(...shown.map((t) => {
      const l = document.createElement("label"); l.innerHTML = '<input type="checkbox"><span></span>';
      l.lastChild.textContent = t.text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`~]{1,2}(\S(?:.*?\S)?)[*_`~]{1,2}/g, "$1"); l.firstChild.checked = t.done;
      l.firstChild.onchange = async (e) => {
        const done = e.target.checked;
        if (busy) { e.target.checked = !done; return; }
        busy = true; if (done) ticked.add(t.text);
        try { await data.setTask(t, done); } catch (err) { tell(err); await data.load().catch(() => {}); }
        busy = false; if (!dead) tasks();
      };
      return l;
    }));
    const m = $("#tmore"); m.hidden = !S0.taskNote; m.textContent = list.length > shown.length ? `See all ${list.length}` : "Open the list"; m.onclick = () => open(S0.taskNote.id);
  }
  $("#tadd").onsubmit = (e) => { e.preventDefault(); const i = $("#tnew"), text = i.value.trim(); if (!text || busy) return; busy = true; i.value = ""; data.addTask(text).then(() => ticked.delete(text), (err) => { if (!i.value) i.value = text; tell(err); }).finally(() => { busy = false; if (!dead) tasks(); }); };

  /* new note, recording, scratch pad */
  $("#all").onclick = toList;
  $("#new").onclick = guard(async () => { const b = $("#new"); if (b.disabled) return; b.disabled = true; try { await ctx.ui.openNote((await data.create("", "")).id); } finally { b.disabled = false; } });
  const rb = $("#rec"), mmss = (s) => `${s >= 3600 ? Math.floor(s / 3600) + ":" : ""}${String(Math.floor(s / 60) % 60).padStart(s >= 3600 ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;
  const recUi = () => { const s = recorder.state; rb.classList.toggle("rec", s === "recording"); rb.disabled = s === "starting" || s === "saving"; rb.lastChild.textContent = s === "recording" ? `Stop, ${mmss(recorder.seconds())}` : s === "saving" ? "Saving" : "Record"; };
  recorder.onchange = recUi; rb.onclick = () => (recorder.state === "recording" ? recorder.stop() : recorder.start());
  const pad = $("#pad"); let padTimer = 0;
  const keepPad = () => { clearTimeout(padTimer); padTimer = 0; return ctx.storage.set("scratch", pad.value); };
  ctx.storage.get("scratch").then((v) => { if (!dead && v && !pad.value) pad.value = v; }).catch(() => {});
  pad.oninput = () => { clearTimeout(padTimer); padTimer = setTimeout(guard(keepPad), 400); };
  $("#keep").onclick = guard(async () => {
    const text = pad.value.trim(), b = $("#keep");
    if (!text) { pad.focus(); return; }
    b.disabled = true;
    try { const first = text.split("\n")[0].slice(0, 80); await data.create(first, text); pad.value = ""; await keepPad(); ctx.ui.showNotice("Saved as a note."); } finally { b.disabled = false; }
  });

  /* notebooks */
  const DUO = [["#183a86", "#5aa5ff"], ["#0f5260", "#62dccb"], ["#3b2a80", "#a98cff"], ["#7a2f3c", "#ff9c78"], ["#643064", "#f08fc0"], ["#31405c", "#a8bfdf"]];
  const art = (n) => { const [a, b] = DUO[hash(n.split(/[ _-]/)[0].toLowerCase()) % 6], h = hash(n), u = 15 + h % 70, v = 5 + (h >>> 4) % 40, z = (h >>> 8) % 100; return `radial-gradient(circle at ${u}% ${v}%,${b} 0,transparent 46%),radial-gradient(circle at ${100 - u}% ${40 + z * .4}%,color-mix(in srgb,${b} 55%,${a}) 0,transparent 52%),linear-gradient(${h % 180}deg,${a},color-mix(in srgb,${a} 60%,#050817))`; };
  const fl = $("#flow"); let B = [], N = 0, loop = false, el = [], pos = 0, tgt = 0, cur = -1, drag = null, moved = 0, lastPos = NaN;
  const wrap = (i) => (loop ? ((i % N) + N) % N : Math.max(0, Math.min(N - 1, i)));
  const gap = (i, p) => { if (!loop) return i - p; let d = (((i - p) % N) + N) % N; return d > N / 2 ? d - N : d; };
  const aim = (t) => { tgt = loop ? t : Math.max(0, Math.min(N - 1, t)); };
  const openBook = (b) => b && ctx.ui.openNotebook(b.id).catch?.(tell);
  function covers() {
    const sig = S0.books.map((b) => b.id + b.name + b.memoCount).join();
    if (covers.sig === sig) return;
    const keep = B[wrap(Math.round(tgt))]?.id, first = covers.sig === undefined;
    covers.sig = sig; B = S0.books; N = B.length; loop = N > 19;
    $(".books").hidden = !N; if (!N) return;
    el = B.map((b, i) => { const d = document.createElement("div"); d.className = "cv"; d.style.setProperty("--art", art(b.name)); d.innerHTML = "<strong></strong><small></small>"; d.firstChild.textContent = b.name; d.lastChild.textContent = plural(b.memoCount, "note"); d.dataset.i = i; return d; });
    fl.replaceChildren(...el);
    tgt = Math.max(0, B.findIndex((b) => b.id === keep)); pos = first && !RM ? tgt - (loop ? 3.5 : -Math.min(3, N - 1)) : tgt; cur = -1; lastPos = NaN;
  }
  function flowStep(dt) {
    if (!N) return;
    if (!drag) pos += (tgt - pos) * (RM ? 1 : 1 - Math.exp(-dt / 130));
    if (Math.abs(lastPos - pos) < .0004) return;
    lastPos = pos; const w = fl.clientWidth, sp = w < 640 ? 52 : 76, ga = w < 640 ? 86 : 128;
    el.forEach((e, i) => { const d = gap(i, pos), a = Math.abs(d); if (a > 9) { if (e.style.display !== "none") e.style.display = "none"; return; } const s = Math.max(-1, Math.min(1, d)); e.style.display = "flex"; e.style.zIndex = 100 - Math.round(a * 10); e.style.transform = `translateX(${s * ga + (d - s) * sp}px) translateZ(${-Math.min(1, a) * 150}px) rotateY(${-s * 52}deg)`; e.style.filter = a > .4 ? `brightness(${Math.max(.35, 1 - a * .09)})` : "none"; });
    const c = wrap(Math.round(tgt)); if (c !== cur) { cur = c; const b = document.createElement("button"); b.className = "btn"; b.textContent = `Open ${B[c].name}`; b.onclick = () => openBook(B[c]); $("#picked").replaceChildren(b); }
  }
  const step = (d) => aim(Math.round(tgt) + d); $("#bp").onclick = () => step(-1); $("#bn").onclick = () => step(1);
  fl.onkeydown = (e) => { if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "Enter") openBook(B[cur]); else return; e.preventDefault(); };
  fl.onpointerdown = (e) => { if (e.button) return; drag = { x: e.clientX, p: pos, v: 0, l: e.clientX, i: e.target.closest(".cv")?.dataset.i }; moved = 0; fl.setPointerCapture(e.pointerId); };
  fl.onpointermove = (e) => { if (!drag) return; const d = e.clientX - drag.x; moved = Math.max(moved, Math.abs(d)); drag.v = e.clientX - drag.l; drag.l = e.clientX; pos = drag.p - d / 100; aim(pos); };
  fl.onpointerup = (e) => { if (!drag) return; const g = drag; drag = null; if (moved < 6 && g.i !== undefined) { const d = gap(+g.i, g.p); aim(Math.round(g.p + d)); if (Math.abs(d) < .3) openBook(B[g.i]); } else aim(Math.round(pos - g.v * .14)); };
  fl.onpointercancel = () => { drag = null; aim(Math.round(pos)); };
  let wa = 0; fl.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); wa += e.deltaX; if (Math.abs(wa) > 50) { step(Math.sign(wa)); wa = 0; } }, { passive: false });
  const match = () => { const q = $("#q").value.trim().toLowerCase(); if (!q) return -1; const i = B.findIndex((b) => b.name.toLowerCase().startsWith(q)); return i < 0 ? B.findIndex((b) => b.name.toLowerCase().includes(q)) : i; };
  $("#q").oninput = () => { cur = -1; lastPos = NaN; if (!$("#q").value.trim()) return; const i = match(); if (i < 0) { $("#picked").innerHTML = "<p>No notebook has that name. Try a shorter word.</p>"; cur = wrap(Math.round(tgt)); return; } aim(Math.round(tgt + gap(i, tgt))); };
  $("#q").onkeydown = (e) => { if (e.key === "Enter") openBook(B[match()]); };

  /* memories */
  const show = $("#show"); let M = [], mi = 0, mt = 0, playing = !RM, pics = 0;
  function layout() { const a = $("#ago").children.length; show.hidden = !M.length; $(".ago").hidden = !a; $(".mem").hidden = !M.length && !a; $(".mem").classList.toggle("solo", !M.length || !a); $(".ctl").hidden = M.length < 2; }
  function ago() { $("#ago").replaceChildren(...data.yearsAgo().map(({ n, d }) => { const li = document.createElement("li"); li.innerHTML = "<button><i></i><b></b></button>"; const b = li.firstChild; b.children[0].textContent = d.getFullYear(); b.children[1].textContent = titleOf(n); b.onclick = () => open(n.id); return li; })); layout(); }
  // Tries a note's pictures until one is big enough to fill the frame; skips the note if none is.
  const usable = async (m) => { for (const url of m.urls) { const img = new Image(); img.alt = ""; img.src = url; try { await img.decode(); } catch { continue; } const r = img.naturalWidth / img.naturalHeight; if (img.naturalWidth >= 600 && r > .55 && r < 2.6) return img; } return null; };
  async function gallery() {
    const run = ++pics, found = S0.memories || await data.memories();
    for (const m of found) {
      if (dead || run !== pics || M.length >= 8) return;
      const img = await usable(m); if (!img || dead || run !== pics) continue;
      const f = document.createElement("figure"), i = M.length, d = new Date(m.note.createdAt);
      f.style.setProperty("--dx", i % 2 ? "-2%" : "2%"); f.innerHTML = '<figcaption><button class="open"><b></b><span></span></button></figcaption>'; f.prepend(img);
      f.querySelector("b").textContent = titleOf(m.note); f.querySelector("span").textContent = `Saved in ${d.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`; f.querySelector("button").onclick = () => open(m.note.id);
      show.insertBefore(f, $(".ctl")); M.push(f); layout(); if (!i) mem(0); else if (M.length === 2) mui();
    }
  }
  function mem(i) { if (!M.length) return; mi = (i + M.length) % M.length; M.forEach((f, j) => f.classList.toggle("on", j === mi)); clearTimeout(mt); if (playing && !paused && M.length > 1) mt = setTimeout(() => mem(mi + 1), 7000); }
  function mui() { const on = playing && !paused; $("#mm").setAttribute("aria-label", on ? "Pause memories" : "Play memories"); $("#mm use").setAttribute("href", on ? "#pause" : "#play"); app.classList.toggle("still", !on); mem(mi); }
  $("#mp").onclick = () => mem(mi - 1); $("#mn").onclick = () => mem(mi + 1); $("#mm").onclick = () => { if (paused) { setPaused(false); playing = true; } else playing = !playing; mui(); };
  function setPaused(v) { paused = v; $("#mo").setAttribute("aria-label", v ? "Play motion" : "Pause motion"); $("#mo use").setAttribute("href", v ? "#play" : "#pause"); frame.f = true; }
  $("#mo").onclick = () => { setPaused(!paused); mui(); ctx.storage.set("paused", paused).catch(() => {}); };

  /* loading and refreshing */
  const paint = () => { if (dead) return; recent(); if (!busy) tasks(); covers(); ago(); };
  const refresh = async () => { try { await data.load(paint); if (dead) return; $("#problem").hidden = true; paint(); if (!M.length) gallery().catch((e) => ctx.logger?.warn?.("Memories failed", e)); } catch (e) { ctx.logger?.error?.("Home could not load notes", e); if (!dead) $("#problem").hidden = false; } };
  $("#retry").onclick = refresh;
  const who = async () => { name = oneLine(await data.get("your_name", "")); if (dead) return; $("#who").hidden = !name; $("#me").textContent = name.split(" ").filter(Boolean).map((w) => w[0]).filter((_, i, a) => !i || i === a.length - 1).join("").toUpperCase(); $("#full").textContent = name; clock(); };
  const settings = async (key) => { if (key === "place" && ($("#place").hidden || !$("#where").value)) await showWeather(); if (key === "your_name") await who(); if (key === "units") await showWeather(); if (/notebooks|tasks_note/.test(key)) { S0.memories = null; pics++; M.forEach((f) => f.remove()); M = []; await refresh(); } };

  size(); sunrise = 6.5; const start = sceneHour(hourOf(new Date())); want = start; hour = RM ? start : (start + 22.4) % 24;
  tint(); clock(); week(); recUi(); mui(); setPaused(paused); who().catch(tell); showWeather().catch(tell); if (S0.shown) paint(); else $("#none").hidden = false; refresh();
  ctx.storage.get("paused").then((v) => { if (!dead && typeof v === "boolean" && !RM) { setPaused(v); mui(); } }).catch(() => {});
  frame.f = true; let raf = requestAnimationFrame((n) => { last = n; frame(n); });
  const tick = setInterval(() => { clock(); if (recorder.state === "recording") recUi(); }, 1000), wtick = setInterval(() => { if ($("#place").hidden) showWeather(); }, 15 * 60000);
  let kept = null;
  return {
    host, refresh, settings,
    remember() { const a = shadow.activeElement; kept = { top: $("#main").scrollTop, pad: pad.scrollTop, a, sel: a && "selectionStart" in a ? [a.selectionStart, a.selectionEnd] : null }; },
    restore() {
      if (!kept) return;
      const { top, pad: padTop, a, sel } = kept; kept = null;
      $("#main").scrollTo({ top, behavior: "instant" }); pad.scrollTop = padTop;
      if (a?.isConnected) { a.focus({ preventScroll: true }); if (sel && sel[0] !== null) a.setSelectionRange(...sel); }
      if (drag) { drag = null; aim(Math.round(pos)); }
    },
    close() { if (dead) return; dead = true; cancelAnimationFrame(raf); clearInterval(tick); clearInterval(wtick); clearTimeout(mt); cleanups.forEach((f) => f()); if (padTimer) keepPad().catch(() => {}); recorder.onchange = null; if (recorder.state === "recording") recorder.stop(); },
  };
}

export default {
  activate(ctx) {
    const data = createData(ctx), shared = createShared(ctx, data), recorder = createRecorder(ctx, data), weather = createWeather(ctx, data, shared);
    let page = null, timer = 0, setTimer = 0, mounts = 0, closing = 0, stopped = false;
    const phone = () => !matchMedia("(min-width: 1024px)").matches;
    const end = () => { clearTimeout(closing); page?.close(); page?.host.remove(); page = null; };
    const show = () => ctx.ui.panels.open("home");
    const nav = ctx.ui.sidebar.registerItem({ id: "home", label: "Home", icon: "compass", onClick: show });
    const panel = {
      id: "home", title: "Home", purpose: "dashboard", presentation: "workspace",
      // EdgeEver unmounts and mounts the panel again whenever its own screen redraws. Keep one live
      // page and move it back in, so that typing, scrolling and recording carry on; close it only
      // when nothing asks for it again.
      mount(container) {
        const mine = ++mounts;
        clearTimeout(closing);
        if (page) { container.append(page.host); page.restore(); }
        else {
          const host = document.createElement("div");
          host.style.cssText = "display:block;height:100%;min-height:0";
          container.append(host);
          page = mountHome(host, ctx, data, recorder, weather, toList);
          nav.update({ active: true });
        }
        return () => {
          if (mine !== mounts || !page) return;
          page.remember(); page.host.remove();
          closing = setTimeout(() => { end(); nav.update({ active: false }); }, 400);
        };
      },
      // On a phone EdgeEver's back arrow would land on whichever note was open last; go to the list.
      beforeClose() { if (!phone()) return true; toList(); return false; },
    };
    let unregister = ctx.ui.panels.register(panel);
    // EdgeEver shows the note list when an open panel goes away, and has no other way to ask for it.
    function toList() { unregister(); setTimeout(() => { if (!stopped) unregister = ctx.ui.panels.register(panel); }, 150); }
    // The Home button in EdgeEver's phone bar opens the note list. Let it do that, then open this page.
    const homeTap = (e) => { const b = e.target.closest?.("nav.fixed button"); if (b && b.querySelector("svg.lucide-house, svg.lucide-home")) show().catch((x) => ctx.ui.showNotice(message(x))); };
    document.addEventListener("click", homeTap);
    ctx.commands.register({ id: "open-home", title: "Open Home", run: show });
    const changed = () => { data.S.stale = true; clearTimeout(timer); timer = setTimeout(() => (page ? page.refresh() : shared.sync()), 1500); };
    ["note.created", "note.updated", "note.deleted"].forEach((e) => ctx.events.on(e, changed));
    ctx.events.on("workspace.synced", (e) => { if (e.bootstrapped || e.changed) changed(); });
    const applied = (key) => page?.settings(key)?.catch((e) => ctx.ui.showNotice(message(e)));
    ctx.events.on("settings.changed", ({ key }) => { applied(key); clearTimeout(setTimer); setTimer = setTimeout(shared.sync, 800); });
    document.addEventListener("visibilitychange", shared.look); window.addEventListener("focus", shared.look); window.addEventListener("online", shared.sync);
    const looking = setInterval(shared.look, 15 * 60000);
    data.S.before = shared.sync; shared.onplace = () => applied("place");
    shared.sync();
    // Open Home at startup, but never over a note, a settings page or a shared link.
    // EdgeEver swaps "/" for the latest note while it loads, so go by the address that was opened.
    const opened = new URL(performance.getEntriesByType("navigation")[0]?.name || location.href).pathname;
    const early = performance.now() < 20000 && /^\/(index\.html)?$/.test(opened);
    (async () => {
      if (!early || (await ctx.settings.get("open_at_start")) === false) return;
      for (let i = 0; i < 20 && /^\/(index\.html|notes\/[^/]+)?$/.test(location.pathname); i++) { try { await show(); return; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    })();
    return () => { stopped = true; document.removeEventListener("click", homeTap); clearTimeout(timer); clearTimeout(setTimer); clearInterval(looking); document.removeEventListener("visibilitychange", shared.look); window.removeEventListener("focus", shared.look); window.removeEventListener("online", shared.sync); shared.onplace = null; end(); if (recorder.state === "recording") recorder.stop(); };
  },
};
