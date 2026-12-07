/* ==========================================================
   HALFLIGHT — a yoga house (Compass Digital concept)
   Vanilla JS: navigation, reveals, class index, practice
   sequence, sample schedule and the session-request flow.
   ========================================================== */
(() => {
  "use strict";

  /* ---------- CONFIG: fill these in for a real studio ---------- */
  // Leave empty until the business supplies real details. While empty,
  // the WhatsApp and email buttons explain that they are not connected.
  const CONFIG = {
    studioName: "Halflight",
    whatsappNumber: "",   // international format, digits only, e.g. "447700900123"
    contactEmail: ""      // e.g. "hello@yourstudio.com"
  };

  /* ---------- data (illustrative concept content) ---------- */
  const CLASSES = [
    { id: "hatha", name: "Hatha Yoga", level: "All levels", dur: "60 min" },
    { id: "vinyasa", name: "Vinyasa Flow", level: "Intermediate", dur: "60 min" },
    { id: "yin", name: "Yin Yoga", level: "All levels", dur: "75 min" },
    { id: "restorative", name: "Restorative Yoga", level: "All levels", dur: "60 min" },
    { id: "beginner", name: "Beginner Yoga", level: "Beginner", dur: "60 min" },
    { id: "power", name: "Power Yoga", level: "Intermediate", dur: "60 min" },
    { id: "breathwork", name: "Breathwork", level: "All levels", dur: "45 min" },
    { id: "meditation", name: "Meditation", level: "All levels", dur: "30 min" },
    { id: "private", name: "Private Session", level: "Any level", dur: "Length agreed with the studio" }
  ];
  const TYPES = [
    { id: "group", name: "Group class", meta: "Join a shared class with others." },
    { id: "private-one", name: "Private one-to-one session", meta: "Just you and a teacher." },
    { id: "private-group", name: "Private group session", meta: "For you and people you bring along." }
  ];
  const TEACHERS = [
    { id: "any", name: "Any instructor", meta: "Whoever the studio suggests.", img: null },
    { id: "ines", name: "Ines Marlow", meta: "Slow hatha · Restorative", img: "assets/img/i-1-800.webp" },
    { id: "teo", name: "Teo Aranda", meta: "Breath-led vinyasa · Meditation", img: "assets/img/i-2-800.webp" },
    { id: "sefa", name: "Sefa Lindqvist", meta: "Yin · Breathwork", img: "assets/img/i-3-800.webp" }
  ];
  const TIMES = [
    { id: "06:30", label: "6:30 AM", part: "Early" },
    { id: "08:00", label: "8:00 AM", part: "Morning" },
    { id: "10:00", label: "10:00 AM", part: "Late morning" },
    { id: "16:30", label: "4:30 PM", part: "Afternoon" },
    { id: "18:00", label: "6:00 PM", part: "Evening" }
  ];
  // 0 = Monday … 6 = Sunday
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const SCHEDULE = [
    [0, "06:30", "vinyasa"], [0, "18:00", "hatha"],
    [1, "08:00", "beginner"], [1, "18:00", "yin"],
    [2, "06:30", "power"], [2, "16:30", "breathwork"],
    [3, "10:00", "hatha"], [3, "18:00", "restorative"],
    [4, "08:00", "vinyasa"], [4, "18:00", "meditation"],
    [5, "08:00", "beginner"], [5, "10:00", "vinyasa"],
    [6, "10:00", "yin"], [6, "16:30", "restorative"]
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const byId = (list, id) => list.find((x) => x.id === id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.documentElement.classList.add("js");

  /* ---------- hero entrance ---------- */
  const startHero = () => requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  startHero();

  /* ---------- header ---------- */
  const header = $(".site-header");
  const navToggle = $(".nav-toggle");
  const nav = $("#site-nav");
  let lastY = window.scrollY;
  const onScrollHeader = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    const navOpen = nav.classList.contains("is-open");
    header.classList.toggle("is-hidden", !navOpen && y > 700 && y > lastY + 4);
    if (y < lastY - 4 || y < 700) header.classList.remove("is-hidden");
    lastY = y;
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  const setNav = (open) => {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("nav-open", open);
    if (open) header.classList.remove("is-hidden");
    navToggle.setAttribute("aria-expanded", String(open));
    $(".nav-toggle__label").textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("is-locked", open);
  };
  navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  $$("#site-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); } });
  window.matchMedia("(min-width: 1081px)").addEventListener("change", (m) => { if (m.matches) setNav(false); });

  // current section in nav
  const navLinks = $$('.nav a[href^="#"]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) sectionObserver.observe(s); });

  /* ---------- reveals ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); revealObserver.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- gentle parallax (desktop, motion allowed) ---------- */
  const parallaxEls = $$(".parallax");
  let ticking = false;
  const parallax = () => {
    ticking = false;
    if (reduceMotion.matches || window.innerWidth < 900) { parallaxEls.forEach((el) => (el.style.transform = "")); return; }
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1
      el.style.transform = `translate3d(0, ${(p * -4).toFixed(2)}%, 0)`;
    });
  };
  const requestParallax = () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } };
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
  requestParallax();

  /* ---------- class index ---------- */
  const rows = $$(".class-row");
  const previewImgs = $$(".class-preview__img");
  const previewNum = $("#preview-num");
  const desktop = window.matchMedia("(min-width: 900px)");
  let activeRow = rows[0];
  let previewIdx = 0;
  const activateRow = (row, { toggle = false } = {}) => {
    if (row === activeRow) {
      if (toggle && !desktop.matches) { // allow collapsing on small screens
        const open = row.classList.toggle("is-active");
        $(".class-row__head", row).setAttribute("aria-expanded", String(open));
      }
      return;
    }
    if (activeRow) { activeRow.classList.remove("is-active"); $(".class-row__head", activeRow).setAttribute("aria-expanded", "false"); }
    row.classList.add("is-active");
    $(".class-row__head", row).setAttribute("aria-expanded", "true");
    activeRow = row;
    // crossfade preview
    const next = previewImgs[1 - previewIdx];
    next.src = `assets/img/${row.dataset.img}-1600.webp`;
    const swap = () => { previewImgs[previewIdx].classList.remove("is-shown"); next.classList.add("is-shown"); previewIdx = 1 - previewIdx; };
    if (next.complete && next.naturalWidth) swap(); else next.addEventListener("load", swap, { once: true });
    previewNum.textContent = String(rows.indexOf(row) + 1).padStart(2, "0");
  };
  rows.forEach((row) => {
    const head = $(".class-row__head", row);
    head.addEventListener("click", () => activateRow(row, { toggle: true }));
    head.addEventListener("focus", () => { if (desktop.matches) activateRow(row); });
    row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && desktop.matches) activateRow(row); });
  });
  // warm the cache for preview images once the section is near
  const classesSection = $("#classes");
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting && desktop.matches) {
      rows.forEach((r) => { const i = new Image(); i.src = `assets/img/${r.dataset.img}-1600.webp`; });
      obs.disconnect();
    }
  }, { rootMargin: "400px" }).observe(classesSection);

  /* ---------- practice sequence ---------- */
  const steps = $$(".practice__step");
  const stageImgs = $$(".practice__frame img");
  const meter = $(".practice__meter span");
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const i = Number(en.target.dataset.step);
      steps.forEach((s) => s.classList.toggle("is-active", s === en.target));
      stageImgs.forEach((img) => img.classList.toggle("is-shown", Number(img.dataset.stage) === i));
      if (meter) meter.style.width = `${((i + 1) / steps.length) * 100}%`;
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => stepObserver.observe(s));

  /* ---------- notes (studio principles) ---------- */
  const notes = $$(".note");
  let noteIdx = 0;
  const showNote = (i) => {
    noteIdx = (i + notes.length) % notes.length;
    notes.forEach((n, k) => { n.classList.toggle("is-shown", k === noteIdx); n.setAttribute("aria-hidden", String(k !== noteIdx)); });
    $("#note-count").textContent = `${noteIdx + 1} / ${notes.length}`;
  };
  $$("[data-note]").forEach((b) => b.addEventListener("click", () => showNote(noteIdx + (b.dataset.note === "next" ? 1 : -1))));
  showNote(0);

  /* ---------- sample schedule ---------- */
  const dayWrap = $("#schedule-days");
  const tableWrap = $("#schedule-table");
  let dayFilter = "all";
  const renderDayChips = () => {
    const chips = [{ v: "all", l: "Whole week" }].concat(DAYS.map((d, i) => ({ v: String(i), l: d.slice(0, 3) })));
    dayWrap.innerHTML = chips.map((c) => `<button type="button" class="day-chip" data-day="${c.v}" aria-pressed="${c.v === dayFilter}"${c.v === "all" ? "" : ` aria-label="${DAYS[c.v]}"`}>${c.l}</button>`).join("");
  };
  const renderSchedule = () => {
    const days = dayFilter === "all" ? DAYS.map((_, i) => i) : [Number(dayFilter)];
    tableWrap.innerHTML = days.map((d) => {
      const rowsHtml = SCHEDULE.filter((s) => s[0] === d).map(([day, t, cid]) => {
        const c = byId(CLASSES, cid), time = byId(TIMES, t);
        return `<div class="sched-row">
          <span class="sched-row__time">${time.label}</span>
          <span class="sched-row__name">${c.name}</span>
          <span class="sched-row__meta-m">${c.level} · ${c.dur}</span>
          <span class="sched-row__level">${c.level}</span>
          <span class="sched-row__dur">${c.dur}</span>
          <button type="button" class="btn btn--line btn--small" data-book data-book-class="${cid}" data-book-time="${t}" data-book-dow="${day}" aria-label="Request ${c.name}, ${DAYS[day]} ${time.label}">Book</button>
        </div>`;
      }).join("");
      return `<div class="sched-day"><h3 class="sched-day__name">${DAYS[d]}</h3><div class="sched-day__rows">${rowsHtml}</div></div>`;
    }).join("");
  };
  dayWrap.addEventListener("click", (e) => {
    const b = e.target.closest(".day-chip");
    if (!b) return;
    dayFilter = b.dataset.day;
    $$(".day-chip", dayWrap).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    renderSchedule();
  });
  renderDayChips();
  renderSchedule();

  /* ==========================================================
     BOOKING FLOW
     ========================================================== */
  const STEP_NAMES = ["Class", "Session type", "Teacher", "Date", "Time", "Your details", "Review", "Send"];
  const TOTAL = STEP_NAMES.length;
  const booking = $("#booking");
  const panel = $(".booking__panel", booking);
  const form = $("#bk-form");
  const btnNext = $("#bk-next");
  const btnBack = $("#bk-back");
  const rail = $("#bk-rail");
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

  const state = {
    step: 1, maxStep: 1,
    cls: null, type: null, teacher: null, date: null, time: null,
    name: "", email: "", phone: "", msg: "",
    view: null, hintDow: null, opener: null, returnToReview: false
  };

  const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const dow = (d) => (d.getDay() + 6) % 7; // Monday = 0
  const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  // --- build choices
  const choice = (name, item, extra = "") => `
    <label class="choice ${extra}">
      <input type="radio" name="${name}" value="${item.id}">
      <span class="choice__card">
        ${extra.includes("person") ? (item.img ? `<img src="${item.img}" alt="" width="56" height="56" loading="lazy">` : `<span class="avatar" aria-hidden="true">∗</span>`) : ""}
        <span class="choice__title">${esc(item.name)}</span>
        <span class="choice__meta">${esc(item.meta || `${item.level} · ${item.dur}`)}</span>
      </span>
    </label>`;
  $("#bk-classes").innerHTML = CLASSES.map((c) => choice("cls", c)).join("");
  $("#bk-types").innerHTML = TYPES.map((t) => choice("type", t)).join("");
  $("#bk-teachers").innerHTML = TEACHERS.map((t) => choice("teacher", t, "choice--person")).join("");
  rail.innerHTML = STEP_NAMES.map((n, i) => `<li><button type="button" class="rail-btn" data-goto="${i + 1}"><span class="mono">0${i + 1}</span>${n}</button></li>`).join("");

  form.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "cls") { state.cls = t.value; if (t.value === "private" && !state.type) setRadio("type", state.type = "private-one"); clearErr("class"); }
    if (t.name === "type") { state.type = t.value; clearErr("type"); }
    if (t.name === "teacher") { state.teacher = t.value; clearErr("teacher"); }
    renderSummary();
  });
  const setRadio = (name, val) => { $$(`input[name="${name}"]`, form).forEach((r) => (r.checked = r.value === val)); };

  // --- calendar
  const calGrid = $("#cal-grid");
  const calMonth = $("#cal-month");
  const calPrev = $("#cal-prev");
  const calNext = $("#cal-next");
  const MAX_MONTHS_AHEAD = 12;
  const monthIndex = (d) => d.getFullYear() * 12 + d.getMonth();

  const renderCalendar = (focusDate) => {
    const v = state.view;
    const y = v.getFullYear(), m = v.getMonth();
    const t0 = today();
    calMonth.textContent = v.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    calPrev.disabled = monthIndex(v) <= monthIndex(t0);
    calNext.disabled = monthIndex(v) >= monthIndex(t0) + MAX_MONTHS_AHEAD;
    const first = new Date(y, m, 1);
    const offset = dow(first);
    const daysIn = new Date(y, m + 1, 0).getDate();
    let html = `<div class="cal__row" role="row">` + DAYS.map((d, i) => `<span class="cal__dow${i > 4 ? " cal__dow--we" : ""}" role="columnheader" aria-label="${d}">${d.slice(0, 2)}</span>`).join("") + `</div>`;
    let cells = [];
    for (let i = 0; i < offset; i++) cells.push(`<span class="cal__cell" role="gridcell"></span>`);
    for (let day = 1; day <= daysIn; day++) {
      const d = new Date(y, m, day);
      const past = d < t0;
      const we = dow(d) > 4;
      const sel = sameDay(d, state.date);
      const isToday = sameDay(d, t0);
      const hint = state.hintDow !== null && dow(d) === state.hintDow && !past;
      const cls = ["cal__day", we && "cal__day--we", isToday && "cal__day--today", hint && "cal__day--hint"].filter(Boolean).join(" ");
      const label = `${fmtDate(d)}${isToday ? ", today" : ""}${past ? ", unavailable (past date)" : ""}`;
      cells.push(`<span class="cal__cell" role="gridcell"><button type="button" class="${cls}" data-date="${y}-${m + 1}-${day}" aria-label="${label}" aria-selected="${sel}" tabindex="-1"${past ? " disabled" : ""}>${day}</button></span>`);
    }
    while (cells.length % 7) cells.push(`<span class="cal__cell" role="gridcell"></span>`);
    for (let i = 0; i < cells.length; i += 7) html += `<div class="cal__row" role="row">${cells.slice(i, i + 7).join("")}</div>`;
    calGrid.innerHTML = html;
    // roving tabindex: selected, else focus target, else first enabled
    const enabled = $$(".cal__day:not(:disabled)", calGrid);
    let target = enabled.find((b) => b.getAttribute("aria-selected") === "true")
      || (focusDate && enabled.find((b) => b.dataset.date === keyOf(focusDate)))
      || enabled.find((b) => b.classList.contains("cal__day--today")) || enabled[0];
    if (focusDate) target = enabled.find((b) => b.dataset.date === keyOf(focusDate)) || target;
    if (target) { target.tabIndex = 0; if (focusDate) target.focus(); }
  };
  const keyOf = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };

  calPrev.addEventListener("click", () => { state.view = new Date(state.view.getFullYear(), state.view.getMonth() - 1, 1); renderCalendar(); });
  calNext.addEventListener("click", () => { state.view = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1); renderCalendar(); });
  calGrid.addEventListener("click", (e) => {
    const b = e.target.closest(".cal__day");
    if (!b || b.disabled) return;
    state.date = parseKey(b.dataset.date);
    if (state.time && !timeAllowed(state.time, state.date)) state.time = null;
    clearErr("date");
    renderCalendar(state.date);
    renderSummary();
  });
  calGrid.addEventListener("keydown", (e) => {
    const b = e.target.closest(".cal__day");
    if (!b) return;
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let d = parseKey(b.dataset.date);
    if (moves[e.key] !== undefined) d.setDate(d.getDate() + moves[e.key]);
    else if (e.key === "Home") d.setDate(d.getDate() - dow(d));
    else if (e.key === "End") d.setDate(d.getDate() + (6 - dow(d)));
    else if (e.key === "PageUp") d = new Date(d.getFullYear(), d.getMonth() - 1, Math.min(d.getDate(), 28));
    else if (e.key === "PageDown") d = new Date(d.getFullYear(), d.getMonth() + 1, Math.min(d.getDate(), 28));
    else return;
    e.preventDefault();
    const t0 = today();
    if (d < t0) d = t0;
    if (monthIndex(d) > monthIndex(t0) + MAX_MONTHS_AHEAD) return;
    state.view = new Date(d.getFullYear(), d.getMonth(), 1);
    renderCalendar(d);
  });

  // --- times
  const timeAllowed = (tid, date) => {
    if (!date || !sameDay(date, today())) return true;
    const [h, mi] = tid.split(":").map(Number);
    const slot = new Date(); slot.setHours(h, mi, 0, 0);
    return slot.getTime() - Date.now() > 60 * 60 * 1000; // at least an hour from now
  };
  const renderTimes = () => {
    $("#bk-date-picked").innerHTML = state.date ? `For <strong>${fmtDate(state.date)}</strong> · <button type="button" data-goto="4">change date</button>` : "";
    $("#bk-times").innerHTML = TIMES.map((t) => {
      const ok = timeAllowed(t.id, state.date);
      return `<button type="button" class="time-btn" data-time="${t.id}" aria-pressed="${state.time === t.id}"${ok ? "" : " disabled"}>
        <span class="time-btn__t">${t.label}</span><span class="time-btn__l">${ok ? t.part : "Too soon today"}</span></button>`;
    }).join("");
    const picked = byId(TIMES, state.time);
    $("#bk-dt-picked").textContent = picked && state.date ? `Preferred: ${fmtDate(state.date)}, ${picked.label}. You can change this at any time before sending.` : "";
  };
  $("#bk-times").addEventListener("click", (e) => {
    const b = e.target.closest(".time-btn");
    if (!b || b.disabled) return;
    state.time = b.dataset.time;
    clearErr("time");
    renderTimes();
    $(`.time-btn[data-time="${state.time}"]`).focus();
    renderSummary();
  });

  // --- details
  const fields = { name: $("#f-name"), email: $("#f-email"), phone: $("#f-phone"), msg: $("#f-msg") };
  const validators = {
    name: (v) => v.trim().length < 2 ? "Please enter your full name." : "",
    email: (v) => !v.trim() ? "Please enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "That email address doesn't look complete, e.g. name@example.com." : "",
    phone: (v) => { const digits = v.replace(/\D/g, ""); return !v.trim() ? "Please enter a phone or WhatsApp number." : (!/^[+\d\s().-]+$/.test(v.trim()) || digits.length < 7 || digits.length > 15) ? "Please enter a valid number, including the country code." : ""; }
  };
  const validateField = (k) => {
    const msg = validators[k](fields[k].value);
    fields[k].setAttribute("aria-invalid", String(!!msg));
    $(`#e-${k}`).textContent = msg;
    return !msg;
  };
  Object.keys(fields).forEach((k) => {
    fields[k].addEventListener("input", () => {
      state[k] = fields[k].value;
      if (k === "msg") $("#msg-count").textContent = fields.msg.value.length;
      if (validators[k] && fields[k].getAttribute("aria-invalid") === "true") validateField(k);
      renderSummary();
    });
    if (validators[k]) fields[k].addEventListener("blur", () => { if (fields[k].value) validateField(k); });
  });

  // --- errors
  const errEl = { class: "#err-class", type: "#err-type", teacher: "#err-teacher", date: "#err-date", time: "#err-time" };
  const setErr = (k, m) => { $(errEl[k]).textContent = m; };
  const clearErr = (k) => setErr(k, "");

  const validateStep = (n) => {
    switch (n) {
      case 1: if (!state.cls) { setErr("class", "Please choose a class to continue."); return false; } return true;
      case 2: if (!state.type) { setErr("type", "Please choose a session type."); return false; } return true;
      case 3: if (!state.teacher) { setErr("teacher", "Please choose a teacher, or “Any instructor”."); return false; } return true;
      case 4: if (!state.date) { setErr("date", "Please choose a preferred date."); return false; } return true;
      case 5: if (!state.time) { setErr("time", "Please choose a preferred time."); return false; }
        if (!timeAllowed(state.time, state.date)) { setErr("time", "That time has already passed for today. Please choose another."); return false; } return true;
      case 6: {
        const ok = ["name", "email", "phone"].map(validateField).every(Boolean);
        if (!ok) { const firstBad = ["name", "email", "phone"].find((k) => fields[k].getAttribute("aria-invalid") === "true"); fields[firstBad].focus(); }
        return ok;
      }
      default: return true;
    }
  };

  // --- message
  const message = () => {
    const c = byId(CLASSES, state.cls), ty = byId(TYPES, state.type), te = byId(TEACHERS, state.teacher), ti = byId(TIMES, state.time);
    const lines = [
      `Hello ${CONFIG.studioName}, I'd like to request a session.`,
      "",
      `Class: ${c ? c.name : "-"}`,
      `Session type: ${ty ? ty.name : "-"}`,
      `Teacher preference: ${te ? te.name : "-"}`,
      `Preferred date: ${state.date ? fmtDate(state.date) : "-"}`,
      `Preferred time: ${ti ? ti.label : "-"}`,
      "",
      `Name: ${state.name.trim()}`,
      `Email: ${state.email.trim()}`,
      `Phone / WhatsApp: ${state.phone.trim()}`
    ];
    if (state.msg.trim()) lines.push(`Message: ${state.msg.trim()}`);
    lines.push("", "I understand this is a request only, and the session isn't booked until you confirm.");
    return lines.join("\n");
  };
  const waUrl = () => {
    const num = CONFIG.whatsappNumber.replace(/\D/g, "");
    return num ? `https://wa.me/${num}?text=${encodeURIComponent(message())}` : "";
  };
  const mailUrl = () => {
    if (!CONFIG.contactEmail) return "";
    const c = byId(CLASSES, state.cls);
    const subject = `Session request: ${c ? c.name : "yoga"}${state.date ? `, ${state.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : ""}`;
    return `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message())}`;
  };

  // --- summary + review
  const summaryRows = () => {
    const c = byId(CLASSES, state.cls), ty = byId(TYPES, state.type), te = byId(TEACHERS, state.teacher), ti = byId(TIMES, state.time);
    return [
      ["Class", c && c.name, 1], ["Session type", ty && ty.name, 2], ["Teacher", te && te.name, 3],
      ["Date", state.date && fmtDate(state.date), 4], ["Time", ti && ti.label, 5],
      ["Name", state.name.trim(), 6], ["Email", state.email.trim(), 6], ["Phone / WhatsApp", state.phone.trim(), 6],
      ["Message", state.msg.trim(), 6]
    ];
  };
  const renderSummary = () => {
    $("#bk-summary").innerHTML = summaryRows().filter((r) => r[1] && r[2] <= 5 || (r[1] && r[0] === "Name"))
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("") || `<div><dd>Nothing chosen yet.</dd></div>`;
  };
  const renderReview = () => {
    $("#bk-review").innerHTML = summaryRows().map(([k, v, s]) =>
      `<div><dt>${k}</dt><dd>${v ? esc(v) : "<em>Not given</em>"}</dd><button type="button" class="edit" data-edit="${s}" aria-label="Edit ${k.toLowerCase()}">Edit</button></div>`).join("");
  };
  const renderSend = () => {
    const wa = $("#send-wa"), mail = $("#send-mail");
    const w = waUrl(), m = mailUrl();
    wa.href = w || "#"; wa.setAttribute("aria-disabled", String(!w));
    mail.href = m || "#"; mail.setAttribute("aria-disabled", String(!m));
    $(".send__sub", wa).textContent = w ? "Opens WhatsApp with your request written out" : "Not connected yet on this concept site";
    $(".send__sub", mail).textContent = m ? "Opens your email app with the request" : "Not connected yet on this concept site";
    $("#send-preview").textContent = message();
    const st = $("#send-status"); st.textContent = ""; st.classList.remove("is-warn");
  };

  const status = (text, warn = false) => { const st = $("#send-status"); st.textContent = text; st.classList.toggle("is-warn", warn); };
  $("#send-wa").addEventListener("click", (e) => {
    if (!waUrl()) { e.preventDefault(); status("This concept studio has no WhatsApp number yet (the site owner adds it in CONFIG in script.js). Use “Copy summary” to keep your request.", true); return; }
    e.currentTarget.href = waUrl();
    status("WhatsApp opened in a new tab with your request written out. It's only sent once you press send there, and the studio will then need to confirm the booking.");
  });
  $("#send-mail").addEventListener("click", (e) => {
    if (!mailUrl()) { e.preventDefault(); status("This concept studio has no email address yet (the site owner adds it in CONFIG in script.js). Use “Copy summary” to keep your request.", true); return; }
    e.currentTarget.href = mailUrl();
    status("Your email app should now be open with the request filled in. It's only sent once you press send there, and the studio will then need to confirm the booking.");
  });
  $("#send-copy").addEventListener("click", async () => {
    const text = message();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (__) { ok = false; }
      ta.remove();
    }
    status(ok ? "Summary copied. Paste it into a message to the studio; nothing has been sent or booked." : "Copying isn't available in this browser. Open “Preview the message” below and copy it by hand.", !ok);
  });

  // --- step navigation
  const goTo = (n, { focus = true } = {}) => {
    state.step = n;
    state.maxStep = Math.max(state.maxStep, n);
    $$(".bk-step", form).forEach((s) => (s.hidden = Number(s.dataset.step) !== n));
    $("#bk-step-label").textContent = `Step ${n} of ${TOTAL} · ${STEP_NAMES[n - 1]}`;
    $("#bk-progress").style.width = `${(n / TOTAL) * 100}%`;
    $$(".rail-btn", rail).forEach((b) => {
      const s = Number(b.dataset.goto);
      b.toggleAttribute("aria-current", false);
      if (s === n) b.setAttribute("aria-current", "step");
      b.classList.toggle("is-done", s < state.maxStep && s !== n);
      b.disabled = s > state.maxStep;
    });
    btnBack.style.visibility = n === 1 ? "hidden" : "visible";
    btnNext.hidden = n === TOTAL;
    btnNext.textContent = n === 7 ? "Looks right, continue" : state.returnToReview && n < 7 ? "Save and return to review" : "Continue";
    if (n === 4) { if (!state.view) state.view = new Date((state.date || today()).getFullYear(), (state.date || today()).getMonth(), 1); renderCalendar();
      $("#cal-hint").textContent = state.hintDow !== null ? `Past dates can't be chosen. Weekends are shaded; outlined days are ${DAYS[state.hintDow]}s, matching the sample session you picked.` : "Past dates can't be chosen. Weekends are shaded."; }
    if (n === 5) renderTimes();
    if (n === 7) { renderReview(); state.returnToReview = false; }
    if (n === 8) renderSend();
    $(".booking__body").scrollTop = 0;
    if (focus) {
      const legend = $(`.bk-step[data-step="${n}"] .bk-step__title`);
      legend.setAttribute("tabindex", "-1");
      legend.focus({ preventScroll: true });
    }
    renderSummary();
  };
  btnNext.addEventListener("click", () => {
    if (!validateStep(state.step)) return;
    if (state.returnToReview && state.step < 7) { goTo(7); return; }
    goTo(Math.min(TOTAL, state.step + 1));
  });
  btnBack.addEventListener("click", () => goTo(Math.max(1, state.step - 1)));
  rail.addEventListener("click", (e) => { const b = e.target.closest("[data-goto]"); if (b && !b.disabled) goTo(Number(b.dataset.goto)); });
  form.addEventListener("click", (e) => {
    const ed = e.target.closest("[data-edit]");
    if (ed) { state.returnToReview = true; goTo(Number(ed.dataset.edit)); return; }
    const g = e.target.closest("[data-goto]");
    if (g) goTo(Number(g.dataset.goto));
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); btnNext.click(); });
  form.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("input:not([type=radio])")) { e.preventDefault(); btnNext.click(); } });

  // --- open / close
  const openBooking = (opener) => {
    const { bookClass, bookTime, bookDow } = opener.dataset;
    state.opener = opener;
    state.hintDow = bookDow !== undefined ? Number(bookDow) : null;
    let start = 1;
    if (bookClass) { state.cls = bookClass; setRadio("cls", bookClass); start = 2; }
    if (bookTime) { state.time = bookTime; if (!state.type) { state.type = "group"; setRadio("type", "group"); } start = 3; }
    if (state.hintDow !== null) {
      // jump the calendar to the next matching weekday's month without choosing it
      const d = today(); while (dow(d) !== state.hintDow) d.setDate(d.getDate() + 1);
      if (!state.date) state.view = new Date(d.getFullYear(), d.getMonth(), 1);
    }
    state.maxStep = Math.max(state.maxStep, start);
    booking.hidden = false;
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => requestAnimationFrame(() => booking.classList.add("is-open")));
    goTo(start);
  };
  const closeBooking = () => {
    booking.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    const done = () => { booking.hidden = true; };
    if (reduceMotion.matches) done(); else setTimeout(done, 450);
    if (state.opener && document.contains(state.opener)) state.opener.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-book]");
    if (b) { e.preventDefault(); if (nav.classList.contains("is-open")) setNav(false); openBooking(b); }
  });
  $$("[data-close]", booking).forEach((b) => b.addEventListener("click", closeBooking));
  booking.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeBooking(); return; }
    if (e.key !== "Tab") return;
    const f = $$('a[href], button:not([disabled]), input:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', panel)
      .filter((el) => el.offsetParent !== null && el.getAttribute("aria-hidden") !== "true");
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  renderSummary();
  // Exposed for QA only: lets a tester inspect the generated hand-off links.
  window.__halflight = { CONFIG, state, message, waUrl, mailUrl };
})();
