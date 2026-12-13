'use strict';
const APP_VERSION = '16';
/* Oberfläche im iOS-Stil: Large Titles, gruppierte Listen, Systemfarben, SF-ähnliche Symbole */

/* ================= Symbole ================= */
const svg = (d, cls = '') => `<svg class="sym ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  chevron: svg('<path d="M9.5 5.5 16 12l-6.5 6.5"/>', 'chev'),
  swap: svg('<path d="M4 8h14.5M15 4.5 18.5 8 15 11.5M20 16H5.5M9 12.5 5.5 16 9 19.5"/>'),
  check: svg('<path d="m5.5 12.5 4 4 9-9.5"/>'),
  up: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  down: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>'),
  sparkle: svg('<path d="M12 3.5 13.8 10 20.5 12 13.8 14 12 20.5 10.2 14 3.5 12 10.2 10z"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  minus: svg('<path d="M5 12h14"/>'),
  flame: svg('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.4 3.7-8.8 1.9 1.3 2.6 3 2.6 4.6 1.3-.6 2.1-1.8 2.3-3.1 2.4 2 3.4 4.5 3.4 7.3 0 3.6-2.6 6.2-5.5 6.2z"/>'),
  repeat: svg('<path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H19M16 3l3 3-3 3M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H5M8 21l-3-3 3-3"/>'),
  trend: svg('<path d="M3.5 17 9 11.5l3.5 3.5L20.5 7M15 7h5.5v5.5"/>'),
  scale: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0L12 13"/>'),
  share: svg('<path d="M12 15V3.5M8 7.5l4-4 4 4M6.5 11H5.5v9.5h13V11h-1"/>'),
  doc: svg('<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M12 11v6M9 14l3 3 3-3"/>'),
  trophy: svg('<path d="M8 4.5h8v5a4 4 0 0 1-8 0zM8 6.5H5v1.5a3 3 0 0 0 3 3M16 6.5h3v1.5a3 3 0 0 1-3 3M12 13.5V17M8.5 20h7M9.5 17h5v3h-5z"/>'),
  home: svg('<path d="M4 11.5 12 4.5l8 7M6.5 9.5V19.5h11V9.5"/><path d="M10 19.5v-5h4v5"/>'),
  heart: svg('<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>'),
  eyeoff: svg('<path d="M3.5 3.5l17 17M10.6 6.1A9.6 9.6 0 0 1 12 6c5.5 0 9 6 9 6a15 15 0 0 1-2.7 3.4M6.6 6.7C4.2 8.2 3 12 3 12s3.5 6 9 6a8.6 8.6 0 0 0 4-.9M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>'),
  pause: svg('<path d="M9 6v12M15 6v12" stroke-width="3"/>'),
  back: svg('<path d="M18 6 10 12l8 6zM6 6v12" fill="currentColor"/>'),
  skip: svg('<path d="M6 6l8 6-8 6zM18 6v12" fill="currentColor"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
};

/* ================= Router ================= */
let route = { name: 'home', params: {} };
const ROUTES = {
  home:     { title: 'Training', view: () => viewHome() },
  workout:  { title: () => WORKOUTS[state.current?.workout]?.name || 'Training', view: () => viewWorkout(),
              action: { label: 'Fertig', action: 'finish' } },
  summary:  { title: 'Zusammenfassung', view: () => viewSummary(), action: { label: 'Fertig', action: 'nav', to: 'home' } },
  history:  { title: 'Verlauf', view: () => viewHistory() },
  session:  { title: () => { const s = state.sessions.find((x) => x.id === route.params.id); return s ? WORKOUTS[s.workout].name : 'Training'; },
              view: () => viewSession(), back: { label: 'Verlauf', to: 'history' } },
  progress: { title: 'Fortschritt', view: () => viewProgress() },
  plan:     { title: 'Plan', view: () => viewPlan() },
  settings: { title: 'Mehr', view: () => viewSettings() },
};
const TAB_OF = { workout: 'home', summary: 'home', session: 'history' };

function go(name, params = {}) {
  route = { name, params };
  render();
  window.scrollTo(0, 0);
  onScroll();
}

function render() {
  const r = ROUTES[route.name] || ROUTES.home;
  const title = typeof r.title === 'function' ? r.title() : r.title;
  const tab = TAB_OF[route.name] || route.name;
  document.querySelectorAll('.tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  $('#nav-title').textContent = title;
  const back = $('#nav-back');
  back.hidden = !r.back;
  if (r.back) { back.dataset.to = r.back.to; back.querySelector('span').textContent = r.back.label; }
  const act = $('#nav-action');
  act.hidden = !r.action;
  if (r.action) { act.textContent = r.action.label; act.dataset.action = r.action.action; act.dataset.to = r.action.to || ''; }
  $('#view').innerHTML = `<h1 class="large-title">${esc(title)}</h1>` + r.view();
  if (route.name === 'progress') drawCharts();
}

function onScroll() { $('#navbar').classList.toggle('scrolled', window.scrollY > 38); }
window.addEventListener('scroll', onScroll, { passive: true });

/* ================= Bausteine ================= */
const section = (header, body, footer) =>
  `<section class="section">${header ? `<h2 class="section-header">${header}</h2>` : ''}${body}${footer ? `<p class="section-footer">${footer}</p>` : ''}</section>`;
const list = (cells, cls = '') => `<div class="list ${cls}">${cells}</div>`;

function badge(status) {
  return { up: `<span class="badge green">${ICON.up}mehr</span>`, down: `<span class="badge red">${ICON.down}leichter</span>`,
           new: '<span class="badge blue">Neu</span>', hold: '' }[status] || '';
}

function ring(v, max) {
  const r = 26, c = 2 * Math.PI * r, p = Math.min(1, v / max);
  return `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="ring-bg"/>
    <circle cx="32" cy="32" r="${r}" class="ring-fg" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)" ${p === 0 ? 'opacity="0"' : ''}/></svg>`;
}

const setsTxt = (sets) => sets.map((x) => x.w ? `${fmtKg(x.w)}×${x.r}` : `${x.r}`).join(' · ');
const volume = (s) => s.exercises.reduce((n, e) => n + e.sets.reduce((m, x) => m + (x.w || 0) * x.r, 0), 0);
const setCount = (s) => s.exercises.reduce((n, e) => n + e.sets.length, 0);

/* ================= Views ================= */
function viewHome() {
  let out = '';
  if (state.current) {
    const c = state.current;
    const done = c.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
    const total = c.exercises.reduce((n, e) => n + e.sets.length, 0);
    out += section('Läuft gerade', list(`<div class="cell"><div class="grow">
        <div class="headline">${esc(WORKOUTS[c.workout].name)}</div>
        <div class="sub">${done} von ${total} Sätzen erledigt</div>
        <div class="progress"><span style="width:${(100 * done / total) || 0}%"></span></div></div></div>`)
      + `<button class="btn-filled" data-action="resume">Weiter trainieren</button>`);
    return out;
  }

  const w = nextWorkout();
  const plan = WORKOUTS[w];
  const thisWeek = state.sessions.filter((s) => weekKey(s.date) === weekKey(new Date())).length;
  out += section('Diese Woche', list(`<div class="cell summary-cell">${ring(thisWeek, 2)}
      <div class="grow"><div class="title3">${Math.min(thisWeek, 9)} von 2 Trainings</div>
      <div class="sub">${thisWeek >= 2 ? 'Wochenziel erreicht 🎉' : 'Wochenziel: 2× Ganzkörper'}</div>
      <div class="mini-stats"><div><b>${state.sessions.length}</b><span>Gesamt</span></div>
      <div><b>${weekStreak()}</b><span>Wochen in Folge</span></div>
      <div><b>${state.sessions.filter((s) => s.fitness).length}</b><span>Fitness-Blöcke</span></div></div></div></div>`));

  const count = workoutCount(w);
  const lastS = lastSessionOf(w);
  const changed = plan.slots.filter((slot) => lastS && lastExerciseInSlot(lastS, slot) && lastExerciseInSlot(lastS, slot) !== slotExercise(w, slot)).length;
  const rows = plan.slots.map((slot) => {
    const id = slotExercise(w, slot); const e = ex(id); const s = suggestion(id);
    const prevId = lastS && lastExerciseInSlot(lastS, slot);
    const isChange = prevId && prevId !== id;
    const wt = s.weight ? fmtKg(s.weight) + ' kg' : '–';
    return `<div class="cell cell-link" data-action="howto" data-ex="${id}"><span class="thumb">${FIG.svg(id)}</span><div class="grow"><div class="body">${esc(e.name)} ${badge(s.status)}</div>
      <div class="sub">${esc(slot.label)}${isChange ? ' · <span class="tint-purple">neu diese Woche</span>' : ''}</div></div>
      <div class="value"><div>${wt}</div><div class="sub">${e.sets} × ${e.reps[0]}–${e.reps[1]}</div></div></div>`;
  }).join('');
  const other = w === 'A' ? 'B' : 'A';
  const fit = fitnessFor(state.sessions.filter((x) => !isHome(x.workout)).length);
  const cardioRow = `<div class="cell cell-link" data-action="fitness" data-id="${fit.id}"><span class="cell-icon tint-red">${ICON.heart}</span><div class="grow"><div class="body">Fitness: ${esc(fit.name)}</div>
      <div class="sub">${esc(fit.kind)} · ca. 12 Min. · ${fit.items.map((it) => esc(exInfo(it.id).name)).join(', ')}</div>
      <div class="thumb-row">${fit.items.map((it) => `<span class="thumb">${FIG.svg(it.id)}</span>`).join('')}</div></div>${ICON.chevron}</div>`;
  out += section('Nächstes Training', list(`<div class="cell"><div class="grow">
        <div class="title2">${esc(plan.name)}</div><div class="sub">${esc(plan.focus)}</div></div>
        <span class="pill">Woche ${count + 1}</span></div>${rows}${cardioRow}`)
    + `<button class="btn-filled" data-action="start" data-w="${w}">Training starten</button>
       <button class="btn-plain" data-action="start" data-w="${other}">Stattdessen ${esc(WORKOUTS[other].name)}</button>`,
    (changed ? `${changed} Übung${changed > 1 ? 'en' : ''} gegenüber letzter Woche gewechselt. ` : '')
    + 'Ablauf: 5–7 Min. Aufwärmen · ca. 40 Min. Kraft · ca. 12 Min. Fitness = ca. 60 Min.');
  const hw = nextHome(); const hp = WORKOUTS[hw];
  out += section('Kein Studio heute?', list(`<div class="cell"><span class="cell-icon tint-purple">${ICON.home}</span><div class="grow">
        <div class="headline">${esc(hp.name)} · Kraft & Mobilität</div><div class="sub">Nur Körpergewicht & Yogamatte · ca. 60 Min.</div>
        <div class="thumb-row">${hp.slots.map((sl) => `<span class="thumb">${FIG.svg(slotExercise(hw, sl))}</span>`).join('')}</div></div></div>`)
    + `<button class="btn-filled purple" data-action="start" data-w="${hw}">Zuhause trainieren</button>`,
    'Ablauf: 8 Min. Mobilitäts-Warm-up · ca. 35 Min. Kraft mit Mobilität in den Satzpausen · ca. 15 Min. Mobilitäts-Flow. Steigerung über schwierigere Stufen statt Gewicht.');
  return out;
}

function lastSessionOf(w) {
  for (let i = state.sessions.length - 1; i >= 0; i--) if (state.sessions[i].workout === w) return state.sessions[i];
  return null;
}
function lastExerciseInSlot(session, slot) { return session.exercises.find((e) => e.slot === slot.id)?.exId; }

function weekStreak() {
  if (!state.sessions.length) return 0;
  const weeks = new Set(state.sessions.map((s) => weekKey(s.date)));
  let n = 0; const d = new Date();
  if (!weeks.has(weekKey(d))) d.setDate(d.getDate() - 7);
  while (weeks.has(weekKey(d))) { n++; d.setDate(d.getDate() - 7); }
  return n;
}

function viewWorkout() {
  const c = state.current;
  if (!c) return viewHome();
  const mins = Math.round((Date.now() - new Date(c.startedAt)) / 60000);
  const done = c.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
  const total = c.exercises.reduce((n, e) => n + e.sets.length, 0);
  let out = section('', list(`<div class="cell"><span class="cell-icon tint-blue">${ICON.clock}</span><div class="grow">
      <div class="body">${done} von ${total} Sätzen</div><div class="progress"><span style="width:${(100 * done / total) || 0}%"></span></div></div>
      <div class="value">${mins} Min.</div></div>`), 'Anstrengend, aber sauber: Am Satzende sollten noch 2–3 Wdh. gehen. Haken setzen = Satz fertig, danach startet die Pause.');
  if (isHome(c.workout)) {
    const resume = c.player?.idx > 0;
    out += section('', `<button class="btn-filled purple pl-start" data-action="player">${ICON.play}&nbsp;${resume ? 'Geführtes Training fortsetzen' : 'Geführtes Training mit Timer'}</button>`,
      'Die App führt dich mit Timer durch alle Übungen, Sätze und Pausen. Zwischen den Übungen wartet sie, bis du startest. Du kannst auch ohne Timer unten in der Liste abhaken.');
  }
  out += isHome(c.workout)
    ? section('1 · Mobilitäts-Warm-up (ca. 8 Min.)', list(WARMUP_HOME.map((it) => `<button class="cell cell-link" data-action="howto" data-ex="${it.id}"><span class="thumb">${FIG.svg(it.id, { anim: true })}</span>
        <div class="grow"><div class="body">${esc(exInfo(it.id).name)}</div><div class="sub">${esc(it.dose)}</div></div>${ICON.chevron}</button>`).join('')),
      'Macht Gelenke und Wirbelsäule beweglich und bereitet dich auf die Kraftübungen vor. Tippe auf eine Übung für die Anleitung.')
    : section('1 · Aufwärmen (5–7 Min.)', list(WARMUP.map((w) => `<div class="cell"><span class="cell-icon tint-orange">${ICON.flame}</span><div class="grow body">${esc(w)}</div></div>`).join('')),
    'Ohne Cardio-Gerät: bringt Gelenke und Muskeln auf Betriebstemperatur und senkt das Verletzungsrisiko.');

  out += c.exercises.map((e, i) => {
    const E = ex(e.exId); const s = e.suggestion;
    const slot = WORKOUTS[c.workout].slots.find((x) => x.id === e.slot);
    const complete = e.sets.length && e.sets.every((x) => x.done);
    const last = historyOf(e.exId)[0];
    const hintIcon = { up: ICON.up, down: ICON.down, new: ICON.info, hold: ICON.trend }[s.status];
    const bwEx = E.type === 'bw';
    const rows = e.sets.map((set, j) => `
      <div class="set ${set.done ? 'done' : ''} ${bwEx ? 'bw' : ''}">
        <span class="set-no">${j + 1}</span>
        ${bwEx ? '' : `<input type="text" inputmode="decimal" value="${set.w == null ? '' : fmtKg(set.w)}" placeholder="–" data-field="w" data-i="${i}" data-j="${j}" aria-label="Gewicht Satz ${j + 1}">`}
        <input type="text" inputmode="numeric" value="${set.r ?? ''}" placeholder="${s.reps}" data-field="r" data-i="${i}" data-j="${j}" aria-label="${E.unit} Satz ${j + 1}">
        <button class="check" data-action="toggle-set" data-i="${i}" data-j="${j}" aria-label="Satz abhaken">${ICON.check}</button>
      </div>`).join('');
    return `<section class="section" id="ex-${i}"><h2 class="section-header">${i === 0 ? '2 · Kraft – ' : ''}${i + 1}. ${esc(slot?.label || '')}</h2>
      <div class="list ${complete ? 'complete' : ''}">
        <div class="cell"><div class="grow"><div class="headline">${esc(E.name)}${complete ? ` <span class="done-mark">${ICON.check}</span>` : ''}</div>
          <div class="sub">${slot?.ladder ? `Stufe ${slotOptions(slot).indexOf(e.exId) + 1} von ${slotOptions(slot).length} · ` : ''}Ziel ${E.sets} × ${E.reps[0]}–${E.reps[1]} ${E.unit}.${last ? ' · Zuletzt ' + esc(setsTxt(last.sets)) : ''}</div></div>
          <button class="circle-btn" data-action="swap" data-i="${i}" aria-label="Übung tauschen">${ICON.swap}</button></div>
        <button class="cell fig-cell" data-action="howto" data-ex="${e.exId}">
          <div class="fig-box">${FIG.svg(e.exId, { anim: true })}</div>
          <div class="grow fig-info"><div class="sub">Trainiert</div><div class="body strong">${esc(FIG.def(e.exId)?.muscles || '')}</div>
          <span class="btn-link">${ICON.info}So geht's</span></div></button>
        <div class="cell hint ${s.status}">${hintIcon}<span>${esc(s.note)}</span></div>
        ${slot?.mobility ? `<button class="cell cell-link mob-cell" data-action="howto" data-ex="${slot.mobility.id}"><span class="thumb">${FIG.svg(slot.mobility.id, { anim: true })}</span>
          <div class="grow"><div class="sub tint-purple">In jeder Satzpause: Mobilität</div><div class="body">${esc(exInfo(slot.mobility.id).name)}</div><div class="sub">${esc(slot.mobility.dose)}</div></div>${ICON.chevron}</button>` : ''}
        ${i === 0 && warmupSets(e.exId, s.weight) ? `<div class="cell hint">${ICON.flame}<span>Aufwärmen: ${warmupSets(e.exId, s.weight).map((x) => `${fmtKg(x.w)} kg × ${x.r}`).join(', danach ')} – nicht abhaken.</span></div>` : ''}
        ${plateau(e.exId) ? `<div class="cell hint down">${ICON.repeat}<span>3 Einheiten ohne Fortschritt – probier eine andere Übung (⇄).</span></div>` : ''}
        <div class="set-head ${bwEx ? 'bw' : ''}"><span>Satz</span>${bwEx ? '' : '<span>kg</span>'}<span>${E.unit === 'Sek' ? 'Sekunden' : E.unit + '.'}</span><span></span></div>
        ${rows}
        <div class="cell cell-actions">
          <button class="btn-link" data-action="add-set" data-i="${i}">${ICON.plus}Satz</button>
          <button class="btn-link" data-action="howto" data-ex="${e.exId}">${ICON.play}Anleitung</button></div>
      </div></section>`;
  }).join('');
  const fb = fitnessById(c.fitness?.id);
  if (fb) {
    const lastV = lastFitnessValue(fb.id);
    out += `<section class="section" id="fitness"><h2 class="section-header">3 · ${fb.kind === 'Mobilität' ? 'Mobilitäts-Flow' : 'Fitness – ' + esc(fb.kind)} (ca. ${fb.minutes || 12} Min.)</h2>` + list(
      `<button class="cell cell-link ${c.fitness.done ? 'cardio-done' : ''}" data-action="fitness" data-id="${fb.id}">${fbIcon(fb)}
        <div class="grow"><div class="headline">${esc(fb.name)}</div><div class="sub">${esc(fb.detail)}</div><span class="btn-link">${ICON.play}Alle Übungen ansehen</span></div></button>`
      + fb.items.map((it) => `<button class="cell cell-link" data-action="howto" data-ex="${it.id}"><span class="thumb">${FIG.svg(it.id, { anim: true })}</span>
          <div class="grow"><div class="body">${esc(exInfo(it.id).name)}</div><div class="sub">${esc(it.dose)}</div></div>${ICON.chevron}</button>`).join('')
      + `<div class="cell"><div class="grow"><div class="body">${esc(fb.value)}</div><div class="sub">${lastV != null ? `Letztes Mal: ${fmtKg(lastV)} – versuch etwas mehr!` : 'Trag ein, was du geschafft hast'}</div></div>
          <input type="text" inputmode="decimal" class="fit-input" id="fit-value" value="${c.fitness.value ?? ''}" placeholder="${lastV != null ? fmtKg(lastV) : '–'}" aria-label="${esc(fb.value)}">
          <button class="check ${c.fitness.done ? 'on' : ''}" data-action="toggle-fitness" aria-label="Fitness-Block erledigt">${ICON.check}</button></div>`)
      + (fb.timer && !isHome(c.workout) ? `<button class="btn-filled pl-start fit-timer" data-action="fit-timer">${ICON.play}&nbsp;${c.fitPlayer?.idx > 0 ? 'Timer fortsetzen' : 'Timer starten'}</button>` : '')
      + `<p class="section-footer">${fb.kind === 'Mobilität' ? 'Ruhig atmen und in die Dehnung hineinentspannen – nie in den Schmerz. Beweglichkeit verbessert sich mit Regelmäßigkeit.' : 'Hier geht es um Kondition, Kraftausdauer und einen stabilen Rumpf – nicht um Maximalgewicht. Wähle leichte Hanteln, mit denen du sauber in Bewegung bleibst.'}</p></section>`;
  }
  out += `<button class="btn-filled" data-action="finish">Training beenden</button>
    <button class="btn-plain destructive" data-action="discard">Training verwerfen</button>`;
  return out;
}

function viewSummary() {
  const s = state.sessions.find((x) => x.id === route.params.id);
  if (!s) return viewHome();
  const rows = s.exercises.map((e) => {
    const E = ex(e.exId); const pr = s.prs?.includes(e.exId);
    return `<div class="cell"><div class="grow"><div class="body">${esc(E.name)} ${pr ? `<span class="badge orange">${ICON.trophy}Rekord</span>` : ''}</div>
      <div class="sub">${esc(setsTxt(e.sets))}</div></div></div>`;
  }).join('');
  const isLast = lastSessionOf(s.workout)?.id === s.id;
  const next = isLast ? WORKOUTS[s.workout].slots.map((slot) => {
    const id = slotExercise(s.workout, slot); const E = ex(id); const sug = suggestion(id);
    const prev = lastExerciseInSlot(s, slot);
    const arrow = { up: `<span class="tint-green">${ICON.up}</span>`, down: `<span class="tint-red">${ICON.down}</span>` }[sug.status] || '';
    return `<div class="cell"><div class="grow"><div class="body">${esc(E.name)}</div>
      <div class="sub">${prev && prev !== id ? '<span class="tint-purple">Neue Variante</span>' : esc(slot.label)}</div></div>
      <div class="value">${arrow}${sug.weight ? fmtKg(sug.weight) + ' kg' : ''}<div class="sub">Ziel ${sug.reps} ${E.unit}.</div></div></div>`;
  }).join('') : '';
  return `
    <div class="done-hero"><div class="done-circle">${ICON.check}</div>
      <div class="title1">Gut gemacht!</div><div class="sub">${esc(WORKOUTS[s.workout].name)} · ${fmtDate(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}</div></div>
    <div class="tiles">
      <div class="tile"><span class="tile-label">Dauer</span><span class="tile-value tint-blue">${s.durationMin}<small> Min.</small></span></div>
      <div class="tile"><span class="tile-label">Sätze</span><span class="tile-value tint-green">${setCount(s)}</span></div>
      ${volTile(s)}
    </div>
    ${s.levelUps?.length ? section('', list(s.levelUps.map((sid) => { const sl = WORKOUTS[s.workout].slots.find((x) => x.id === sid);
        return `<div class="cell"><span class="cell-icon tint-green">${ICON.up}</span><div class="grow"><div class="body">Nächste Stufe freigeschaltet!</div>
        <div class="sub">${esc(sl.label)}: ab jetzt ${esc(ex(slotExercise(s.workout, sl)).name)}</div></div></div>`; }).join(''))) : ''}
    ${s.prs?.length ? section('', list(`<div class="cell"><span class="cell-icon tint-orange">${ICON.trophy}</span><div class="grow"><div class="body">${s.prs.length} neue Bestleistung${s.prs.length > 1 ? 'en' : ''}!</div></div></div>`)) : ''}
    ${section('Heute geschafft', list(rows + cardioCell(s)))}
    ${next ? section(`${esc(WORKOUTS[s.workout].name)} nächste Woche`, list(next), 'Gewichte und Ziel-Wiederholungen passt die App automatisch an. Einige Übungen wechseln jede Woche für neue Reize.') : ''}
    <button class="btn-filled" data-action="nav" data-to="home">Fertig</button>`;
}

const fbIcon = (fb) => fb.kind === 'Mobilität' ? `<span class="cell-icon tint-purple">${ICON.sparkle}</span>` : `<span class="cell-icon tint-red">${ICON.heart}</span>`;

function volTile(s) {
  if (volume(s) > 0) return `<div class="tile"><span class="tile-label">Volumen</span><span class="tile-value tint-orange">${(volume(s) / 1000).toFixed(1).replace('.', ',')}<small> t</small></span></div>`;
  const reps = s.exercises.reduce((n, e) => n + (ex(e.exId)?.unit === 'Wdh' ? e.sets.reduce((m, x) => m + x.r, 0) : 0), 0);
  return `<div class="tile"><span class="tile-label">Wiederholungen</span><span class="tile-value tint-orange">${reps}</span></div>`;
}

function cardioCell(s) {
  const fb = s.fitness && fitnessById(s.fitness.id);
  return fb ? `<div class="cell">${fbIcon(fb)}<div class="grow"><div class="body">${fb.kind === 'Mobilität' ? 'Mobilität' : 'Fitness'}: ${esc(fb.name)}</div>
    <div class="sub">${s.fitness.value != null ? `${fmtKg(s.fitness.value)} ${esc(fb.value)}` : 'erledigt'}</div></div></div>` : '';
}

function empty(icon, title, sub) {
  return `<div class="empty"><div class="empty-icon">${icon}</div><div class="title3">${esc(title)}</div><p class="sub">${esc(sub)}</p></div>`;
}

function viewHistory() {
  if (!state.sessions.length) return empty(ICON.clock, 'Noch keine Trainings', 'Starte dein erstes Training im Tab „Training“.');
  const groups = {};
  state.sessions.slice().reverse().forEach((s) => {
    const k = fmtDate(s.date, { month: 'long', year: 'numeric' });
    (groups[k] = groups[k] || []).push(s);
  });
  return Object.entries(groups).map(([month, ss]) => section(esc(month), list(ss.map((s) => `
    <button class="cell cell-link" data-action="nav" data-to="session" data-id="${s.id}">
      <span class="cell-icon tint-${isHome(s.workout) ? 'purple' : s.workout === 'A' ? 'blue' : 'green'} letter">${isHome(s.workout) ? ICON.home : s.workout}</span>
      <div class="grow"><div class="body">${esc(WORKOUTS[s.workout].name)} ${s.prs?.length ? `<span class="badge orange">${ICON.trophy}${s.prs.length}</span>` : ''}</div>
      <div class="sub">${fmtDate(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}</div></div>
      <div class="value">${setCount(s)} Sätze<div class="sub">${s.durationMin} Min.</div></div>${ICON.chevron}</button>`).join('')))).join('');
}

function viewSession() {
  const s = state.sessions.find((x) => x.id === route.params.id);
  if (!s) return empty(ICON.info, 'Nicht gefunden', '');
  return `<p class="subtitle">${fmtDate(s.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
    <div class="tiles">
      <div class="tile"><span class="tile-label">Dauer</span><span class="tile-value tint-blue">${s.durationMin}<small> Min.</small></span></div>
      <div class="tile"><span class="tile-label">Sätze</span><span class="tile-value tint-green">${setCount(s)}</span></div>
      ${volTile(s)}
    </div>` +
    s.exercises.map((e) => section(esc(ex(e.exId)?.name || e.exId) + (s.prs?.includes(e.exId) ? ' 🏆' : ''),
      list(e.sets.map((x, j) => `<div class="cell"><div class="grow"><div class="body">Satz ${j + 1}</div></div>
        <div class="value strong">${x.w ? fmtKg(x.w) + ' kg × ' : ''}${x.r} ${ex(e.exId)?.unit || ''}.</div></div>`).join('')))).join('') +
    (s.fitness ? section('Fitness', list(cardioCell(s))) : '') +
    section('', list(`<button class="cell cell-button destructive" data-action="delete-session" data-id="${s.id}">Training löschen</button>`));
}

function viewProgress() {
  const used = [...new Set(state.sessions.flatMap((s) => s.exercises.map((e) => e.exId)))].filter((id) => EXERCISES[id]);
  const bw = state.bodyweight.slice().sort((a, b) => a.date.localeCompare(b.date));
  const bwLast = bw[bw.length - 1];
  const bwDiff = bw.length > 1 ? bwLast.kg - bw[0].kg : null;
  const bwSection = section('Körpergewicht', list(`
      ${bw.length ? `<div class="cell"><span class="cell-icon tint-purple">${ICON.scale}</span><div class="grow"><div class="body">${fmtKg(bwLast.kg)} kg</div>
        <div class="sub">${fmtDate(bwLast.date, { day: 'numeric', month: 'long' })}</div></div>
        ${bwDiff != null ? `<div class="value">${bwDiff > 0 ? '+' : ''}${fmtKg(Math.round(bwDiff * 10) / 10)} kg<div class="sub">seit Start</div></div>` : ''}</div>` : ''}
      ${bw.length >= 2 ? '<div class="cell chart-cell"><canvas class="chart" id="chart-bw"></canvas></div>' : ''}
      <div class="cell"><input type="text" inputmode="decimal" id="bw-input" class="inline-input grow" placeholder="Heutiges Gewicht in kg">
        <button class="btn-small" data-action="add-bw">Eintragen</button></div>`));
  if (!used.length) return empty(ICON.trend, 'Noch keine Daten', 'Nach deinem ersten Training siehst du hier deine Entwicklung.') + bwSection;

  const sel = route.params.ex && used.includes(route.params.ex) ? route.params.ex : used[0];
  const E = ex(sel);
  const hist = historyOf(sel).reverse();
  const first = hist[0], last = hist[hist.length - 1];
  const best = Math.max(...hist.map((h) => sessionScore(sel, h.sets)));
  const metric = E.inc < 0 ? 'Unterstützung in kg' : (E.inc === 0 ? 'Beste Wiederholungen / Sekunden' : 'Geschätztes Maximalgewicht (1RM) in kg');

  return section('', list(`
      <label class="cell cell-select"><div class="grow body">Übung</div>
        <select id="ex-select" data-action="select-ex">${used.map((id) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(ex(id).name)}</option>`).join('')}</select>${ICON.chevron}</label>
      <div class="cell chart-cell"><canvas class="chart" id="chart-ex"></canvas></div>`), esc(metric))
    + `<div class="tiles">
        <div class="tile"><span class="tile-label">Einheiten</span><span class="tile-value tint-blue">${hist.length}</span></div>
        ${E.type === 'bw'
          ? `<div class="tile"><span class="tile-label">Bestwert</span><span class="tile-value tint-green">${Math.max(...last.sets.map((x) => x.r))}<small> ${E.unit}.</small></span>
          <span class="tile-foot">Start ${Math.max(...first.sets.map((x) => x.r))} ${E.unit}.</span></div>`
          : `<div class="tile"><span class="tile-label">Gewicht</span><span class="tile-value tint-green">${fmtKg(topWeight(last.sets))}<small> kg</small></span>
          <span class="tile-foot">Start ${fmtKg(topWeight(first.sets))} kg</span></div>`}
        <div class="tile"><span class="tile-label">Bestes 1RM</span><span class="tile-value tint-orange">${E.inc <= 0 ? '–' : fmtKg(Math.round(best))}${E.inc > 0 ? '<small> kg</small>' : ''}</span></div>
      </div>`
    + (plateau(sel) ? section('', list(`<div class="cell hint down">${ICON.repeat}<span>Plateau erkannt – im Tab „Plan“ kannst du eine Alternative wählen.</span></div>`)) : '')
    + section('Letzte Einheiten', list(hist.slice().reverse().slice(0, 6).map((h) => `<div class="cell"><div class="grow body">${fmtDate(h.date, { day: 'numeric', month: 'short' })}</div>
        <div class="value">${esc(setsTxt(h.sets))}</div></div>`).join('')))
    + section('Sätze pro Woche', list('<div class="cell chart-cell"><canvas class="chart" id="chart-vol"></canvas></div>'),
      'Für Muskelaufbau sind etwa 10 harte Sätze pro Muskelgruppe und Woche ideal – mit 2× Ganzkörper kommst du gut dahin.')
    + bwSection;
}

function viewPlan() {
  const w = route.params.w || nextWorkout();
  const plan = WORKOUTS[w];
  const segName = { A: 'Studio A', B: 'Studio B', HA: 'Zuhause A', HB: 'Zuhause B' };
  const seg = `<div class="segmented four" role="tablist">${['A', 'B', 'HA', 'HB'].map((k) =>
    `<button role="tab" class="${k === w ? 'active' : ''}" data-action="seg" data-w="${k}">${segName[k]}</button>`).join('')}</div>`;
  const count = workoutCount(w);
  const rows = plan.slots.map((slot) => {
    const cur = slotExercise(w, slot); const E = ex(cur);
    const nextId = slot.ladder ? slotOptions(slot)[Math.min(slotLevel(slot) + 1, slotOptions(slot).length - 1)] : slotRotation(w, slot, count + weeksUntilChange(slot, count));
    const wu = weeksUntilChange(slot, count);
    const ov = state.overrides[slot.id] && state.overrides[slot.id].period === (slot.ladder ? 'ladder' : slotPeriod(slot, count));
    const lv = slot.ladder ? slotLevel(slot) : 0; const lvMax = slotOptions(slot).length - 1;
    const opts = slotOptions(slot).map((id) => `<option value="${id}" ${id === cur ? 'selected' : ''}>${esc(ex(id).name)}</option>`).join('');
    const nOn = slot.options.filter((id) => !state.excluded[id]).length;
    const variants = slot.options.map((id) => `<label class="variant"><span>${esc(ex(id).name)}</span>
        <input type="checkbox" class="switch" data-action="exclude" data-ex="${id}" ${state.excluded[id] ? '' : 'checked'}></label>`).join('');
    return `<div class="cell slot-cell"><button class="thumb" data-action="howto" data-ex="${cur}" aria-label="Anleitung">${FIG.svg(cur)}</button><div class="grow">
        <div class="sub">${esc(slot.label)} · ${slot.ladder ? 'steigert sich in Stufen' : slot.main ? 'Grundübung' : 'wechselt wöchentlich'}${ov ? ' · manuell gewählt' : ''}</div>
        <label class="slot-select"><select data-action="override" data-slot="${slot.id}">${opts}</select>${ICON.chevron}</label>
        <div class="sub">${E.sets} × ${E.reps[0]}–${E.reps[1]} ${E.unit}.${E.type === 'bw' ? '' : ` · Steigerung
          <input class="inc" type="text" inputmode="decimal" value="${fmtKg(Math.abs(incOf(cur)))}" data-action="inc" data-ex="${cur}" aria-label="Steigerung in kg"> kg`}</div>
        <div class="sub next-up">${slot.ladder
          ? (lv < lvMax ? `${ICON.up} Stufe ${lv + 1} von ${lvMax + 1} · nächste Stufe: ${esc(ex(nextId).name)}` : `${ICON.trophy} Höchste Stufe erreicht`)
          : `${ICON.repeat} ${wu === 1 ? 'Nächste Woche' : `In ${wu} Wochen`}: ${esc(ex(nextId).name)}`}</div>
        ${slot.mobility ? `<div class="sub next-up"><span class="tint-purple">${ICON.sparkle}</span> In der Satzpause: ${esc(exInfo(slot.mobility.id).name)} (${esc(slot.mobility.dose)})</div>` : ''}
        <details class="variants" ${route.params.open === slot.id ? 'open' : ''} data-slot="${slot.id}"><summary>Varianten (${nOn} von ${slot.options.length} aktiv)</summary>${variants}</details>
      </div></div>`;
  }).join('');
  const feat = (icon, tint, title, text) => `<div class="cell feature"><span class="cell-icon tint-${tint}">${icon}</span><div class="grow"><div class="body strong">${title}</div><div class="sub">${text}</div></div></div>`;
  return seg
    + section(`Woche ${count + 1}`, list(rows),
      `Ergänzungsübungen wechseln jede Woche, Grundübungen alle ${state.settings.mainEvery} Wochen (versetzt). Unter „Varianten“ schaltest du Übungen aus, die du nicht magst oder die dein Studio nicht hat.`)
    + section('Darauf basiert dein Plan', list(
      feat(ICON.repeat, 'blue', 'Jeder Muskel 2× pro Woche', 'Trainingsfrequenz von 2× pro Woche gilt in der Forschung (u. a. Brad Schoenfeld) als effektiv – ideal für Ganzkörper.')
      + feat(ICON.trend, 'green', 'Genug Sätze für Muskeln', 'Ca. 6–10 Sätze pro Muskel und Woche. Schon ab ~4 Sätzen wächst der Muskel.')
      + feat(ICON.flame, 'orange', 'Anstrengend, aber nicht bis zum Versagen', 'Jeder Satz endet mit 2–3 Wdh. Reserve. Das reicht für Muskelaufbau, schont Gelenke und lässt Energie für den Fitness-Teil.')
      + feat(ICON.sparkle, 'purple', 'Dehnung unter Last', 'Übungen, die den Muskel in gedehnter Position belasten, bauen nachweislich mehr auf: Beinbeuger sitzend statt liegend, Trizeps über Kopf, Schrägbank-Curls, RDL.')
      + feat(ICON.clock, 'blue', 'Lange Pausen bei Grundübungen', `Grundübungen ${state.settings.rest + 60} Sek., Isolationsübungen ${state.settings.rest} Sek. – mehr Pause heißt mehr Leistung im nächsten Satz.`)
      + feat(ICON.heart, 'red', 'Fitness in jedem Training', 'Ca. 12 Min. ohne Cardio-Geräte: Zirkel, EMOM, Tabata und Hantel-Komplexe mit Kurzhanteln und Kabel. Bringt den Puls hoch und verbessert Kondition und Kraftausdauer.')
      + feat(ICON.info, 'blue', 'Stabiler Rumpf & beweglich', 'Rumpfübungen wie Pallof Press, Holzhacker und Farmer\'s Walk plus Mobilität beim Aufwärmen – für eine gute Haltung und einen gesunden Rücken.')),
      'Muskelaufbau inspiriert von evidenzbasierten Coaches wie Jeff Nippard, Brad Schoenfeld und Mike Israetel, ergänzt um Ausdauer und Kraftausdauer – angepasst an 2× 60 Min. pro Woche.')
    + section('So passt sich dein Plan an', list(
      feat(ICON.repeat, 'blue', 'A und B im Wechsel', 'Zwei Ganzkörpertrainings mit unterschiedlichen Übungen – jeder Muskel wird 2× pro Woche trainiert.')
      + feat(ICON.up, 'green', 'Automatisch schwerer', 'Schaffst du in allen Sätzen das obere Ende des Wiederholungsbereichs, steigt das Gewicht. Sonst ist das Ziel +1 Wiederholung.')
      + feat(ICON.down, 'red', 'Deload', 'Zweimal hintereinander unter dem Bereich → ca. 10 % leichter und neu aufbauen.')
      + feat(ICON.sparkle, 'orange', 'Jede Woche Abwechslung', `Ergänzungsübungen wechseln wöchentlich, Grundübungen alle ${state.settings.mainEvery} Wochen. Kommt eine Übung zurück, startet sie bei deinem letzten Gewicht.`)
      + feat(ICON.info, 'blue', 'Freihantel, Maschinen & Kabelzug', 'Alle Übungen nutzen Lang-/Kurzhanteln, SZ-Stange, geführte Maschinen oder den Kabelzug – wie im McFit-Gerätepark.')
      + feat(ICON.trend, 'purple', 'Plateau-Erkennung', '3 Einheiten ohne Bestwert → die App schlägt einen Tausch vor.')));
}

function viewSettings() {
  const stepper = (key, label, value, unit, d) => `<div class="cell"><div class="grow"><div class="body">${label}</div><div class="sub">${value} ${unit}</div></div>
    <div class="stepper"><button data-action="step" data-key="${key}" data-d="${-d}" aria-label="weniger">${ICON.minus}</button><span></span>
    <button data-action="step" data-key="${key}" data-d="${d}" aria-label="mehr">${ICON.plus}</button></div></div>`;
  return section('Training', list(
      stepper('rest', 'Pausenzeit', state.settings.rest, 'Sekunden', 15)
      + stepper('mainEvery', 'Grundübungen wechseln', 'alle ' + state.settings.mainEvery, 'Wochen', 1)),
      'Pause bei Isolationsübungen. Grundübungen bekommen automatisch 60 Sek. mehr. Ergänzungsübungen wechseln immer wöchentlich.')
    + section('Daten', list(`
      <button class="cell cell-link" data-action="export"><span class="cell-icon tint-blue">${ICON.share}</span><div class="grow body">Backup exportieren</div>${ICON.chevron}</button>
      <label class="cell cell-link"><span class="cell-icon tint-green">${ICON.doc}</span><div class="grow body">Backup importieren</div>${ICON.chevron}
        <input type="file" accept="application/json,.json" id="import-file" hidden></label>`),
      'Deine Daten liegen nur auf diesem iPhone. Sichere ab und zu ein Backup, z. B. über „In Dateien sichern“ in iCloud Drive.')
    + section('Auf dem iPhone installieren', list(`
      <div class="cell"><span class="step-no">1</span><div class="grow body">Diese Seite in <b>Safari</b> öffnen</div></div>
      <div class="cell"><span class="step-no">2</span><div class="grow body">Unten auf <b>Teilen</b> tippen</div></div>
      <div class="cell"><span class="step-no">3</span><div class="grow body"><b>Zum Home-Bildschirm</b> wählen</div></div>`))
    + section('', list(`<button class="cell cell-button destructive" data-action="reset">Alle Daten löschen</button>`),
      `Gym Plan · Version ${APP_VERSION} · ${state.sessions.length} Trainings gespeichert`);
}

/* ================= Diagramme ================= */
function drawCharts() {
  const sel = $('#ex-select')?.value;
  if (sel) {
    const E = ex(sel);
    const hist = historyOf(sel).reverse();
    const pts = hist.map((h) => ({ x: new Date(h.date),
      y: E.inc < 0 ? topWeight(h.sets) : (E.inc === 0 && !h.sets.some((s) => s.w > 0) ? Math.max(...h.sets.map((s) => s.r)) : sessionScore(sel, h.sets)) }));
    lineChart($('#chart-ex'), pts, 'blue');
  }
  const weeks = {};
  state.sessions.forEach((s) => { const k = weekKey(s.date); weeks[k] = (weeks[k] || 0) + setCount(s); });
  const keys = Object.keys(weeks).sort().slice(-10);
  if ($('#chart-vol')) barChart($('#chart-vol'), keys.map((k) => ({ label: 'KW ' + +k.split('-')[1], y: weeks[k] })));
  const bw = state.bodyweight.slice().sort((a, b) => a.date.localeCompare(b.date));
  if ($('#chart-bw')) lineChart($('#chart-bw'), bw.map((b) => ({ x: new Date(b.date), y: b.kg })), 'purple');
}

function setupCanvas(cv) {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth, h = cv.clientHeight;
  cv.width = w * dpr; cv.height = h * dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const css = getComputedStyle(document.documentElement);
  const v = (n) => css.getPropertyValue('--' + n).trim();
  return { ctx, w, h, v, font: '600 11px -apple-system, BlinkMacSystemFont, system-ui' };
}

function lineChart(cv, pts, color) {
  if (!cv) return;
  const { ctx, w, h, v, font } = setupCanvas(cv);
  const accent = v(color), muted = v('label3'), line = v('sep');
  const pad = { l: 8, r: 34, t: 12, b: 22 };
  ctx.font = font;
  if (pts.length < 2) { ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText('Ab 2 Einheiten siehst du hier eine Kurve', w / 2, h / 2); return; }
  let ymin = Math.min(...pts.map((p) => p.y)), ymax = Math.max(...pts.map((p) => p.y));
  const span = (ymax - ymin) || ymax * 0.1 || 1; ymin -= span * 0.2; ymax += span * 0.2;
  const x0 = +pts[0].x, x1 = +pts[pts.length - 1].x;
  const X = (x) => pad.l + ((+x - x0) / ((x1 - x0) || 1)) * (w - pad.l - pad.r);
  const Y = (y) => pad.t + (1 - (y - ymin) / (ymax - ymin)) * (h - pad.t - pad.b);
  ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.fillStyle = muted; ctx.textAlign = 'left';
  ctx.setLineDash([2, 3]);
  for (let i = 0; i <= 3; i++) {
    const val = ymin + (ymax - ymin) * i / 3; const y = Y(val);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText((ymax - ymin) < 6 ? fmtKg(Math.round(val * 10) / 10) : Math.round(val), w - pad.r + 6, y + 4);
  }
  ctx.setLineDash([]);
  ctx.textAlign = 'left'; ctx.fillText(fmtDate(pts[0].x, { day: 'numeric', month: 'short' }), pad.l, h - 4);
  ctx.textAlign = 'right'; ctx.fillText(fmtDate(pts[pts.length - 1].x, { day: 'numeric', month: 'short' }), w - pad.r, h - 4);
  const grad = ctx.createLinearGradient(0, pad.t, 0, h - pad.b);
  grad.addColorStop(0, accent + '40'); grad.addColorStop(1, accent + '00');
  ctx.beginPath(); ctx.moveTo(X(pts[0].x), h - pad.b);
  pts.forEach((p) => ctx.lineTo(X(p.x), Y(p.y))); ctx.lineTo(X(pts[pts.length - 1].x), h - pad.b); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(X(p.x), Y(p.y)) : ctx.moveTo(X(p.x), Y(p.y)));
  ctx.strokeStyle = accent; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  const lp = pts[pts.length - 1];
  ctx.fillStyle = v('bg2'); ctx.beginPath(); ctx.arc(X(lp.x), Y(lp.y), 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(X(lp.x), Y(lp.y), 4, 0, Math.PI * 2); ctx.fill();
}

function barChart(cv, data) {
  if (!cv || !data.length) return;
  const { ctx, w, h, v, font } = setupCanvas(cv);
  const pad = { l: 8, r: 8, t: 18, b: 22 };
  const max = Math.max(...data.map((d) => d.y), 1);
  const slot = (w - pad.l - pad.r) / Math.max(data.length, 4);
  const bw = Math.min(28, slot * 0.6);
  ctx.font = font; ctx.textAlign = 'center';
  data.forEach((d, i) => {
    const bh = Math.max(4, (d.y / max) * (h - pad.t - pad.b));
    const cx = pad.l + slot * i + slot / 2, y = h - pad.b - bh;
    ctx.fillStyle = v('green'); roundRect(ctx, cx - bw / 2, y, bw, bh, 5); ctx.fill();
    ctx.fillStyle = v('label2'); ctx.fillText(d.y, cx, y - 5);
    ctx.fillStyle = v('label3'); ctx.fillText(d.label, cx, h - 4);
  });
}
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, h / 2, w / 2); ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

/* ================= Events ================= */
document.addEventListener('click', (ev) => {
  const t = ev.target.closest('[data-action], .tabbar button');
  if (!t) return;
  if (t.dataset.tab) { go(t.dataset.tab); return; }
  const a = t.dataset.action; const i = +t.dataset.i; const j = +t.dataset.j;
  const cur = state.current;
  const keepScroll = (fn) => { const y = window.scrollY; fn(); render(); window.scrollTo(0, y); };
  switch (a) {
    case 'start': startWorkout(t.dataset.w); break;
    case 'resume': go('workout'); break;
    case 'nav': go(t.dataset.to, t.dataset.id ? { id: t.dataset.id } : {}); break;
    case 'seg': go('plan', { w: t.dataset.w }); break;
    case 'toggle-set': {
      syncInputs();
      const set = cur.exercises[i].sets[j];
      if (!set.done && set.r == null) set.r = cur.exercises[i].suggestion.reps;
      set.done = !set.done; save();
      keepScroll(() => {});
      if (set.done) {
        const exDone = cur.exercises[i].sets.every((s) => s.done);
        const rest = restFor(cur.exercises[i].slot);
        if (exDone && i + 1 < cur.exercises.length) {
          startRest(rest);
          setTimeout(() => { const el = $('#ex-' + (i + 1)); if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' }); }, 300);
        } else if (!exDone) startRest(rest);
      }
      break;
    }
    case 'add-set': {
      syncInputs();
      const sets = cur.exercises[i].sets; const lastSet = sets[sets.length - 1];
      sets.push({ w: lastSet ? lastSet.w : cur.exercises[i].suggestion.weight, r: null, done: false });
      save(); keepScroll(() => {}); break;
    }
    case 'toggle-fitness': {
      const v = parseNum($('#fit-value')?.value);
      cur.fitness.value = v; cur.fitness.done = !cur.fitness.done; save(); keepScroll(() => {}); break;
    }
    case 'hide-ex': {
      const idx = +t.dataset.i; const e = cur.exercises[idx];
      const slot = WORKOUTS[cur.workout].slots.find((x) => x.id === e.slot);
      if (slot.options.filter((id) => !state.excluded[id] && id !== e.exId).length === 0) { toast('Mindestens eine Variante muss aktiv bleiben'); break; }
      state.excluded[e.exId] = true;
      cur.exercises[idx] = buildExercise(slot, slotExercise(cur.workout, slot));
      closeSheet(); save(); render(); toast('Wird nicht mehr vorgeschlagen');
      break;
    }
    case 'howto': openHowto(t.dataset.ex, t.dataset.back); break;
    case 'player': syncInputs(); save(); PLAYER.open(); break;
    case 'fit-timer': syncInputs(); save(); closeSheet(); PLAYER.open('fitness'); break;
    case 'fitness': openFitness(t.dataset.id); break;
    case 'swap': openSwap(i); break;
    case 'finish': syncInputs(); if (confirm('Training beenden und speichern?')) finishWorkout(); break;
    case 'discard': if (confirm('Training wirklich verwerfen? Die Sätze gehen verloren.')) { state.current = null; save(); stopRest(); go('home'); } break;
    case 'rest-skip': stopRest(); break;
    case 'rest-add': startRest(Math.round(Math.max(0, restEnd - Date.now()) / 1000) + 30); break;
    case 'delete-session':
      if (confirm('Dieses Training löschen?')) { state.sessions = state.sessions.filter((s) => s.id !== t.dataset.id); save(); go('history'); }
      break;
    case 'add-bw': {
      const kg = parseNum($('#bw-input').value);
      if (!kg || kg < 30 || kg > 300) { toast('Bitte ein gültiges Gewicht eingeben'); break; }
      const today = new Date().toISOString().slice(0, 10);
      state.bodyweight = state.bodyweight.filter((b) => b.date !== today).concat({ date: today, kg });
      save(); render(); toast('Gespeichert'); break;
    }
    case 'step': {
      const k = t.dataset.key; const d = +t.dataset.d;
      const lim = k === 'rest' ? [30, 300] : [1, 8];
      state.settings[k] = Math.min(lim[1], Math.max(lim[0], state.settings[k] + d));
      save(); keepScroll(() => {}); break;
    }
    case 'export': exportData(); break;
    case 'reset':
      if (confirm('Wirklich ALLE Daten löschen? Das kann nicht rückgängig gemacht werden.') && confirm('Sicher? Vorher besser ein Backup exportieren.')) {
        state = defaultState(); save(); go('home');
      }
      break;
    case 'pick-swap': {
      const idx = +t.dataset.i; const e = cur.exercises[idx];
      const slot = WORKOUTS[cur.workout].slots.find((s) => s.id === e.slot);
      if (t.dataset.keep === '1') {
        if (slot.ladder) state.levels[slot.id] = slotOptions(slot).indexOf(t.dataset.ex);
        else state.overrides[slot.id] = { exId: t.dataset.ex, period: slotPeriod(slot, workoutCount(cur.workout)) };
      }
      cur.exercises[idx] = buildExercise(slot, t.dataset.ex);
      closeSheet(); save(); render();
      const el = $('#ex-' + idx); if (el) window.scrollTo(0, el.offsetTop - 60);
      break;
    }
    case 'close-sheet': closeSheet(); break;
  }
});

document.addEventListener('change', (ev) => {
  const t = ev.target;
  if (t.id === 'import-file') return importData(t.files[0]);
  const a = t.dataset.action;
  if (a === 'select-ex') go('progress', { ex: t.value });
  if (a === 'exclude') {
    const slot = Object.values(WORKOUTS).flatMap((w) => w.slots).find((sl) => sl.options.includes(t.dataset.ex));
    if (!t.checked && slot.options.filter((id) => !state.excluded[id] && id !== t.dataset.ex).length === 0) {
      t.checked = true; toast('Mindestens eine Variante muss aktiv bleiben'); return;
    }
    if (t.checked) delete state.excluded[t.dataset.ex]; else state.excluded[t.dataset.ex] = true;
    save(); const y = window.scrollY; route.params.open = t.closest('details')?.dataset.slot; render(); window.scrollTo(0, y);
  }
  if (a === 'override') {
    const slot = Object.values(WORKOUTS).flatMap((w) => w.slots).find((s) => s.id === t.dataset.slot);
    const w = Object.keys(WORKOUTS).find((k) => WORKOUTS[k].slots.includes(slot));
    delete state.overrides[slot.id];
    if (slot.ladder) {
      // bei Stufen-Übungen: Auswahl = neue Stufe
      state.levels[slot.id] = slotOptions(slot).indexOf(t.value);
      save(); render(); toast('Stufe geändert'); return;
    }
    if (slotExercise(w, slot) !== t.value) state.overrides[slot.id] = { exId: t.value, period: slotPeriod(slot, workoutCount(w)) };
    save(); render(); toast('Übung bis zum nächsten Wechsel geändert');
  }
  if (a === 'inc') {
    const val = parseNum(t.value); if (val == null) return;
    const base = ex(t.dataset.ex).inc;
    state.exSettings[t.dataset.ex] = { inc: base < 0 ? -Math.abs(val) : Math.abs(val) };
    save(); toast('Steigerung gespeichert');
  }
});

document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.id === 'fit-value' && state.current?.fitness) { state.current.fitness.value = parseNum(t.value); save(); return; }
  if (t.dataset.field && state.current) {
    const i = +t.dataset.i, j = +t.dataset.j;
    const sets = state.current.exercises[i].sets;
    const set = sets[j];
    const before = set[t.dataset.field];
    set[t.dataset.field] = parseNum(t.value);
    // Gewicht geändert -> in die folgenden, noch offenen Sätze mit gleichem Gewicht übernehmen
    if (t.dataset.field === 'w') {
      for (let k = j + 1; k < sets.length; k++) {
        if (sets[k].done || (sets[k].w !== before && sets[k].w != null)) continue;
        sets[k].w = set.w;
        const inp = document.querySelector(`[data-field="w"][data-i="${i}"][data-j="${k}"]`);
        if (inp && inp !== t) inp.value = set.w == null ? '' : fmtKg(set.w);
      }
    }
    save();
  }
});
function syncInputs() {
  document.querySelectorAll('[data-field]').forEach((inp) => {
    const set = state.current?.exercises[+inp.dataset.i]?.sets[+inp.dataset.j];
    if (set) set[inp.dataset.field] = parseNum(inp.value);
  });
}

function openSwap(i) {
  const cur = state.current; const e = cur.exercises[i];
  const slot = WORKOUTS[cur.workout].slots.find((s) => s.id === e.slot);
  const opts = slotOptions(slot).filter((id) => id !== e.exId);
  $('#sheet-body').innerHTML = `
    <div class="grabber"></div>
    <div class="sheet-nav"><span></span><div class="headline">Übung tauschen</div><button class="btn-link strong" data-action="close-sheet">Abbrechen</button></div>
    <p class="sub center">Gerät besetzt oder Lust auf Abwechslung? Alternative für „${esc(slot.label)}“:</p>
    ${list(opts.map((id) => `<div class="cell"><span class="thumb">${FIG.svg(id)}</span><div class="grow"><div class="body">${esc(ex(id).name)}</div>
      <div class="sub">${ex(id).sets} × ${ex(id).reps[0]}–${ex(id).reps[1]} · Vorschlag ${fmtKg(suggestion(id).weight)} kg</div></div>
      <div class="swap-btns"><button class="btn-small gray" data-action="pick-swap" data-i="${i}" data-ex="${id}">Heute</button>
      <button class="btn-small" data-action="pick-swap" data-i="${i}" data-ex="${id}" data-keep="1">Bis Wechsel</button></div></div>`).join(''))}
    <p class="section-footer">„Heute“ tauscht nur für dieses Training. „Bis Wechsel“ behält sie, bis dieser Platz im Plan regulär wechselt.</p>
    <div class="section" style="margin-top:20px">${list(`<button class="cell cell-button destructive" data-action="hide-ex" data-i="${i}">${ICON.eyeoff}&nbsp;„${esc(ex(e.exId).name)}“ nie mehr vorschlagen</button>`)}
    <p class="section-footer">Für Übungen, die du nicht magst oder die es in deinem Studio nicht gibt. Im Tab „Plan“ unter „Varianten“ wieder einschaltbar.</p></div>`;
  $('#sheet').classList.add('show');
}
function openFitness(id) {
  const fb = fitnessById(id); if (!fb) return;
  $('#sheet-body').innerHTML = `
    <div class="grabber"></div>
    <div class="sheet-nav"><span></span><div class="headline">${fb.kind === 'Mobilität' ? 'Mobilitäts-Flow' : 'Fitness-Block'}</div><button class="btn-link strong" data-action="close-sheet">Fertig</button></div>
    <div class="title2 center">${esc(fb.name)}</div>
    <p class="sub center">${esc(fb.kind)} · ca. ${fb.minutes || 12} Min.</p>
    ${section('Ablauf', list(`<div class="cell">${fbIcon(fb)}<div class="grow body">${esc(fb.detail)}</div></div>`))}
    ${section(`Die ${fb.items.length} Übungen`, list(fb.items.map((it, k) => {
      const d = FIG.def(it.id);
      return `<button class="cell cell-link fit-item" data-action="howto" data-ex="${it.id}" data-back="${fb.id}">
        <div class="fit-fig">${FIG.svg(it.id, { anim: true })}</div>
        <div class="grow"><div class="sub">${k + 1}. Übung · ${esc(it.dose)}</div><div class="headline">${esc(exInfo(it.id).name)}</div>
        <div class="sub">${esc(d?.muscles || '')}</div><span class="btn-link">${ICON.info}Anleitung</span></div></button>`;
    }).join('')), 'Tippe auf eine Übung für die Schritt-für-Schritt-Anleitung und Videos.')}
    ${fb.timer && state.current?.fitness?.id === fb.id && !isHome(state.current.workout) ? `<button class="btn-filled pl-start" data-action="fit-timer">${ICON.play}&nbsp;Timer starten</button>` : ''}`;
  $('#sheet').classList.add('show');
  $('#sheet-body').scrollTop = 0;
}

function openHowto(exId, backTo) {
  const E = exInfo(exId); const d = FIG.def(exId);
  const yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(E.name.replace(/[()]/g, '') + ' Übung Ausführung');
  const typ = { free: 'Freihantel', machine: 'Geführte Maschine', cable: 'Kabelzug', cardio: 'Cardio-Gerät', bw: 'Körpergewicht', mob: 'Mobilität · Matte' }[E.type] || '';
  $('#sheet-body').innerHTML = `
    <div class="grabber"></div>
    <div class="sheet-nav">${backTo ? `<button class="btn-link sheet-back" data-action="fitness" data-id="${backTo}">‹ Zurück</button>` : '<span></span>'}<div class="headline">Anleitung</div><button class="btn-link strong" data-action="close-sheet">Fertig</button></div>
    <div class="howto-fig">${FIG.svg(exId, { anim: true })}</div>
    <div class="title2 center">${esc(E.name)}</div>
    <p class="sub center">${esc(typ)}${d ? ' · ' + esc(d.muscles) : ''}</p>
    ${d ? section('So geht\'s', list(d.steps.map((st, k) => `<div class="cell"><span class="step-no">${k + 1}</span><div class="grow body">${esc(st)}</div></div>`).join(''))) : ''}
    ${E.tip ? section('Tipp', list(`<div class="cell"><span class="cell-icon tint-orange">${ICON.sparkle}</span><div class="grow body">${esc(E.tip)}</div></div>`)) : ''}
    <a class="btn-filled yt" href="${yt}" target="_blank" rel="noopener">${ICON.play}&nbsp;Videos auf YouTube ansehen</a>
    <p class="section-footer center">Unsicher? Frag das McFit-Personal, dir die Übung einmal zu zeigen.</p>`;
  $('#sheet-body').scrollTop = 0;
  $('#sheet').classList.add('show');
}
function closeSheet() { $('#sheet').classList.remove('show'); }
$('#sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet') closeSheet(); });

/* ================= Start ================= */
window.addEventListener('resize', () => { if (route.name === 'progress') drawCharts(); });
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      // beim Zurückkehren in die App nach Updates suchen
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
    // neue Version aktiv -> einmal neu laden (nicht mitten im Training)
    // (nur bei einem echten Update, nicht bei der allerersten Installation)
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded || state.current) return; reloaded = true; location.reload();
    });
  });
}
render();
