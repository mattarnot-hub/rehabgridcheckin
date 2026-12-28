(function () {
  "use strict";

  var STORAGE_KEY = "rehabgrid.v1";       // offline cache of the shared record
  var THEME_KEY = "rehabgrid.theme";

  var PHASES = [
    { name: "Reset", focus: "Pain relief: calm things down, set the foundation", weeks: 2, visitsPerWeek: 2, length: "30 min" },
    { name: "Rebuild", focus: "Tissue adaptation: restore mobility, reprogram movement", weeks: 2, visitsPerWeek: 1, length: "45 min" },
    { name: "Reload", focus: "Tissue loading: progress strength, power, control", weeks: 2, visitsPerWeek: 1, length: "45 min" },
    { name: "Retrain", focus: "Maintenance: keep your gains, prevent setbacks", weeks: Infinity, visitsPerWeek: null, length: "as needed" }
  ];

  // Home Exercise Program (from the clinic's Home_Exercise_Program handout)
  var HEP = [
    { id: "calf", n: 1, addedOn: "2026-09-26", name: "Calf Pin-and-Stretch", area: "Foot / Calf", when: "Any time of day",
      img: "assets/hep-1-calf-pin-and-stretch-photo.jpg", alt: "Photo-style illustration of Matt seated on a mat, bum on the ground, one leg extended with a ball under the calf, the other leg bent for support",
      steps: [
        "Sit on a hard floor with a lacrosse ball (or similar firm ball) under your calf.",
        "Rest the weight of your leg on the ball to pin the calf muscle.",
        "While pinned, slowly pull your foot up toward your shin (dorsiflexion), then point it away (plantarflexion).",
        "Move the ball to a new spot along the calf and repeat. Avoid placing the ball directly behind the knee."
      ],
      purpose: "Release calf tension and improve ankle mobility.", dose: "Time: 2 minutes" },
    { id: "plantar", n: 2, addedOn: "2026-09-26", name: "Plantar Fascia Rolling", area: "", when: "End of day",
      img: "assets/hep-2-plantar-fascia-rolling-animated-v2.svg", alt: "Animated figure seated upright with hips at the back of the chair and shin vertical to the floor, a ball rolling under the arch of the foot from heel to ball",
      steps: [
        "Sit in a chair with a ball under the sole of your foot.",
        "Roll gently from the heel to the ball of the foot, covering the entire sole.",
        "Keep the pressure light to moderate."
      ],
      purpose: "Reduce tension along the underside of the foot.", dose: "Time: 2 minutes" },
    { id: "hamstring", n: 3, addedOn: "2026-09-26", name: "Hamstring Loading with Band", area: "Hip / Hamstring", when: "Lying on your back",
      img: "assets/hep-3-hamstring-loading-band-photo.jpg", alt: "Photo-style illustration of Matt seated with legs extended, a resistance band looped around the foot, pulling back on the band with one hand",
      steps: [
        "Lie on your back with the resistance band positioned as shown in clinic.",
        "Drive your heel down into the floor against the band.",
        "While holding the drive, slowly turn the ankle in (inversion) and out (eversion) under control.",
        "Release slowly. Take your time on the way back; the slow release is the most important part."
      ],
      purpose: "Improve hamstring activation and ankle range of motion together.", dose: "Sets: 4 &middot; Reps: 8" },
    { id: "toes", n: 4, addedOn: "2026-09-26", name: "Toe Mobility", area: "", when: "End of day",
      img: "assets/hep-4-toe-mobility-animated.svg", alt: "Animated foot diagrams: toes spreading apart, and toes curling downward then straightening",
      steps: [
        "Sit with your foot resting on the opposite knee.",
        "Using your hand, gently spread the toes apart (splay).",
        "Then gently bend the toes downward (flexion) and hold briefly."
      ],
      purpose: "Reduce tightness in the muscles on top of the foot and toes.", dose: "Time: 2 minutes" },
    { id: "heelBall", n: 5, addedOn: "2026-10-09", name: "Ball-Squeeze Heel Raise", area: "Foot / Calf", when: "Standing",
      img: "assets/hep-5-heel-ball-raise-photo.jpg", alt: "Photo-style illustration of Matt standing, holding a counter for balance, a ball squeezed between his heels",
      steps: [
        "Stand with feet hip-width apart, holding onto a counter or chair for balance.",
        "Squeeze a small ball between your heels — just enough pressure to hold it in place.",
        "Keeping the ball squeezed the whole time, rise up onto the balls of your feet.",
        "Lower slowly back down. That's one rep."
      ],
      purpose: "Builds calf strength while reinforcing straight heel alignment, which takes strain off the plantar fascia.", dose: "Reps: 20 &middot; Sets: 3" },
    { id: "lunge", n: 6, addedOn: "2026-10-21", name: "Elevated Rear-Foot Lunge", area: "Hip / Leg", when: "Standing, back foot elevated",
      img: "assets/hep-6-lunge-photo.jpg", alt: "Photo-style illustration of Matt standing, back foot resting on the couch behind him, crouching down on the front leg",
      steps: [
        "Stand a couple of feet in front of a couch or other sturdy elevated surface, facing away from it.",
        "Rest the top of your back foot on the elevated surface behind you.",
        "Keeping your torso upright, bend your front knee and lower straight down into a crouch.",
        "Push back up through your front heel to standing. That's one rep."
      ],
      purpose: "Builds single-leg strength and control through the front hip and leg, supporting your return to volleyball and basketball.", dose: "Reps: 10 &middot; Sets: 2" },
    { id: "wristExt", n: 7, addedOn: "2026-10-09", name: "Wrist Extension Lift", area: "Forearm / Wrist", when: "Seated at a table",
      img: "assets/hep-7-wrist-extension-photo.jpg", alt: "Photo-style illustration of Matt seated, forearm supported, lifting a dumbbell at the wrist",
      steps: [
        "Sit at a table. Rest your forearm flat on it, palm facing down, with your elbow and forearm staying still the whole time.",
        "Hold a 10 lb weight in your hand, which hangs just past the edge of the table.",
        "Slowly lift the back of your hand up toward the ceiling, using only your wrist.",
        "Lower under control back to flat. That's one rep."
      ],
      purpose: "Strengthens the tendons on the back of the forearm feeding into the wrist.", dose: "Weight: 10 lb &middot; Reps: 10 &middot; Sets: 3" },
    { id: "wristFlex", n: 8, addedOn: "2026-10-09", name: "Weighted Wrist Curl — Palm Up", area: "Forearm / Wrist", when: "Seated at a table",
      img: "assets/hep-8-palm-up-curl-animated-v2.svg", alt: "Animated forearm flat on a table, wrist resting flat or slightly lower than the arm, palm up, holding a dumbbell that lifts at the wrist, holds, then lowers slowly",
      steps: [
        "Sit at a table. Rest your forearm flat on it, palm facing up, holding a 10 lb dumbbell. Keep your forearm and elbow still.",
        "Curl your wrist up, lifting the weight toward you.",
        "Hold at the top for 5 seconds.",
        "Lower back down slowly, over about 3 seconds, to load the tendon on the way down. That's one rep — about 8 seconds total."
      ],
      purpose: "Builds tendon tolerance through a sustained hold plus a slow, loaded lowering phase.", dose: "Weight: 10 lb &middot; Reps: 2&ndash;3 &middot; ~8 sec per rep" },
    { id: "wristStretch", n: 9, addedOn: "2026-10-09", name: "Weighted Wrist Curl — Cup Grip", area: "Forearm / Wrist", when: "Seated at a table",
      img: "assets/hep-9-cup-grip-curl-animated-v3.svg", alt: "Animated forearm flat on a table, wrist drooping noticeably lower than the arm at rest, fist cupped around the bottom of a dumbbell held upright, lifting at the wrist, holding, then lowering slowly",
      steps: [
        "Sit at a table. Rest your forearm flat on it. Hold a 10 lb dumbbell by its bottom end, so your hand is shaped like you're holding a cup. Keep your forearm and elbow still.",
        "Lift the weight up, curling at the wrist.",
        "Hold at the top for 5 seconds.",
        "Lower back down slowly, over about 3 seconds, to load the tendon on the way down. That's one rep — about 8 seconds total."
      ],
      purpose: "Same hold-and-slow-lower loading as the palm-up curl, from a cup grip to vary the load through the wrist.", dose: "Weight: 10 lb &middot; Reps: 2&ndash;3 &middot; ~8 sec per rep" },
    { id: "pronationBand", n: 10, addedOn: "2026-11-09", name: "Resisted Forearm Pronation", area: "Forearm / Wrist", when: "Seated at a table",
      img: "assets/hep-10-band-pronation-animated.svg", alt: "Animated forearm flat on a table holding a resistance band, rotating the pinky side of the hand up and to the left against the band",
      steps: [
        "Sit at a table. Rest your forearm flat on it, holding one end of a resistance band in a neutral grip (thumb up), with the other end anchored or held taut to your left.",
        "Keeping your forearm and elbow still, rotate your wrist so the pinky side of your hand rotates up and to the left, against the band's resistance.",
        "Slowly control the rotation back to the start. That's one rep."
      ],
      purpose: "Strengthens the forearm pronator muscles on the pinky side — a likely muscular (not tendon) source of the discomfort there. Mild discomfort is expected; stop if it sharpens.",
      dose: "Reps: 12 &middot; Sets: 2" },
    { id: "nightBoot", n: 11, addedOn: "2026-10-09", name: "Night Dorsiflexion Boot", area: "Right Foot", when: "Overnight",
      img: "assets/hep-10-night-boot-animated.svg", alt: "Right foot held at a 90 degree angle in a night boot, with a soft ambient zzz pulse",
      steps: [
        "Before bed, put on the night boot on your right foot as shown by the clinic.",
        "Check that your foot is held at a 90° angle to your shin, not pointed down.",
        "Wear it through the night so the plantar fascia stays in a lengthened position while it heals."
      ],
      purpose: "Keeps the plantar fascia from tightening up overnight, which is what causes that first-step-in-the-morning pain.", dose: "Frequency: every night" }
  ];

  // Single source of truth for what counts toward a complete day: every HEP item.
  var REQUIRED_DAILY = HEP.map(function (x) { return x.id; });

  // What actually counted as "complete" on a given day: only the exercises that
  // existed yet. Without this, adding a new exercise today would retroactively
  // mark every earlier day incomplete and wipe out an established streak, even
  // though those days were fully done under the checklist as it stood then.
  function requiredIdsFor(dateStr) {
    return HEP.filter(function (x) { return !x.addedOn || x.addedOn <= dateStr; })
              .map(function (x) { return x.id; });
  }

  // ---------- offline cache (localStorage mirrors the last known shared record) ----------
  function loadCache() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { logs: {}, startDate: null, freq: {} };
      var parsed = JSON.parse(raw);
      return { logs: parsed.logs || {}, startDate: parsed.startDate || null, freq: parsed.freq || {} };
    } catch (e) {
      return { logs: {}, startDate: null, freq: {} };
    }
  }
  function saveCache() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ logs: state.logs, startDate: state.startDate, freq: state.freq }));
    } catch (e) { /* private mode / full storage: app still works this session */ }
  }

  // ---------- date helpers ----------
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtDate(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(str, n) { var d = new Date(str + "T00:00:00"); d.setDate(d.getDate() + n); return d; }
  function isComplete(rec, dateStr) {
    if (!rec) return false;
    var required = dateStr ? requiredIdsFor(dateStr) : REQUIRED_DAILY;
    for (var i = 0; i < required.length; i++) { if (!rec[required[i]]) return false; }
    return true;
  }
  // Carries the pre-consolidation keys forward: Exercise 1 (calf) and
  // Exercise 2 (plantar) are the exact same moves this app used to log as
  // "calfBall" and "footRoll" before the full 9-item checklist existed.
  function migrateLegacyKeys(logs) {
    Object.keys(logs).forEach(function (date) {
      var rec = logs[date];
      if (!rec) return;
      if (rec.calfBall && !rec.calf) rec.calf = rec.calfBall;
      if (rec.footRoll && !rec.plantar) rec.plantar = rec.footRoll;
    });
    return logs;
  }

  var state = loadCache();
  migrateLegacyKeys(state.logs);
  state.todayKey = fmtDate(new Date());

  // ---------- cloud sync state ----------
  var cloud = {
    configured: !!(window.FIREBASE_CONFIG),
    connected: false,     // a live snapshot has arrived at least once
    isOwner: false,       // signed in AND the email matches OWNER_EMAIL
    currentUser: null,    // whoever is signed in, even if not the owner
    authReady: false,
    docRef: null,
    auth: null,
    signingIn: false,
    authError: ""
  };

  // ---------- derived ----------
  function computeStreak() {
    var cursor = new Date(state.todayKey + "T00:00:00");
    if (!isComplete(state.logs[state.todayKey], state.todayKey)) cursor.setDate(cursor.getDate() - 1);
    var streak = 0;
    while (true) {
      var ds = fmtDate(cursor);
      if (isComplete(state.logs[ds], ds)) { streak++; cursor.setDate(cursor.getDate() - 1); }
      else break;
    }
    return streak;
  }

  function currentPhaseIndex() {
    if (!state.startDate) return -1;
    var start = new Date(state.startDate + "T00:00:00");
    var now = new Date(state.todayKey + "T00:00:00");
    var daysElapsed = Math.floor((now - start) / 86400000);
    if (daysElapsed < 0) return -1;
    var weeksElapsed = Math.floor(daysElapsed / 7);
    var cum = 0;
    for (var i = 0; i < PHASES.length; i++) {
      cum += PHASES[i].weeks;
      if (weeksElapsed < cum) return i;
    }
    return PHASES.length - 1;
  }

  // can the viewer in front of the page actually edit anything right now?
  function canEdit() { return !cloud.configured || cloud.isOwner; }

  // ---------- markup ----------
  function checkSvg() {
    return '<svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="var(--accent-ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function flameSvg() {
    return '<svg class="flame" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 2c1 3-2 4-2 7a3 3 0 1 0 6 0c1.5 1 2.5 3 2.5 5a6.5 6.5 0 1 1-13 0C5.5 10 8 8 8 5c1 1 1.5 1 1.5 0C9.5 4 10.5 2.5 12 2Z" fill="var(--flame)"/></svg>';
  }
  function clockSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
  }
  function lockSvg() {
    return '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>';
  }

  function renderHistory(editable) {
    var out = "";
    for (var i = 6; i >= 0; i--) {
      var d = addDays(state.todayKey, -i);
      var ds = fmtDate(d);
      var rec = state.logs[ds];
      var complete = isComplete(rec, ds);
      var cls = "history-dot";
      if (complete) cls += " full";
      else if (rec && requiredIdsFor(ds).some(function (id) { return rec[id]; })) cls += " half";
      var isToday = ds === state.todayKey;
      if (isToday) cls += " today";
      var canTap = editable && !isToday;
      var tag = canTap ? "button" : "div";
      var attrs = canTap
        ? ' type="button" data-date="' + ds + '" aria-label="' + (complete ? "Clear" : "Mark") + ' all exercises for ' + esc(d.toLocaleDateString(undefined, { month: "short", day: "numeric" })) + '"'
        : "";
      out += '<div class="history-day"><' + tag + ' class="' + cls + '"' + attrs + '></' + tag + '><span>' +
        d.toLocaleDateString(undefined, { weekday: "narrow" }) + "</span></div>";
    }
    return out;
  }

  function renderRoadmap() {
    var curIdx = currentPhaseIndex();
    var out = "";
    PHASES.forEach(function (p, i) {
      var meta = p.visitsPerWeek
        ? (p.weeks === Infinity ? "" : p.weeks + " wks &middot; " + p.visitsPerWeek + "x/wk<br>") + p.length
        : "as needed<br>" + p.length;
      out += '<div class="phase' + (i === curIdx ? " current" : "") + '">' +
        '<span class="p-num">' + (i + 1) + "</span>" +
        '<span class="p-name">' + p.name + "</span>" +
        '<span class="p-meta">' + meta + "</span>" +
        '<span class="p-focus">' + p.focus + "</span>" +
        "</div>";
    });
    return out;
  }

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function renderHep(today) {
    var editable = canEdit();
    var out = "";
    HEP.forEach(function (x) {
      var done = !!today[x.id];
      out += '<article class="hep card' + (done ? " done" : "") + '">' +
        '<div class="hep-top">' +
          '<button class="hep-check' + (done ? " done" : "") + '" data-key="' + x.id + '" type="button"' + (editable ? "" : " disabled") + ' aria-label="Mark ' + esc(x.name) + ' done today">' +
            (done ? checkSvg() : x.n) +
          '</button>' +
          '<div class="hep-title"><h3>' + x.name + '</h3>' +
          '<div class="hep-tags">' + (x.area ? '<span class="tag">' + x.area + '</span>' : '') + '<span class="tag when">' + x.when + '</span></div></div></div>' +
        '<img class="hep-img" src="' + x.img + '" alt="' + esc(x.alt) + '" width="1400" height="800" loading="lazy">' +
        '<ol class="hep-steps">' + x.steps.map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ol>' +
        '<p class="hep-purpose"><b>Purpose:</b> ' + x.purpose + '</p>' +
        '<div class="hep-dose"><span>' + x.dose + '</span>' +
          '<label>Frequency: <input type="text" class="freq" data-id="' + x.id + '" maxlength="40" placeholder="e.g. 2x daily" value="' + esc(state.freq[x.id] || "") + '"' + (editable ? "" : " disabled") + '></label></div>' +
      '</article>';
    });
    return out;
  }

  function hepProgressLabel(today) {
    var done = HEP.filter(function (x) { return !!today[x.id]; }).length;
    if (done === HEP.length) return "all done today ✓";
    return done + " / " + HEP.length + " done today";
  }

  function planStartLabel() {
    if (state.startDate) {
      return "Started " + new Date(state.startDate + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    }
    return "Set your start date to track your phase";
  }

  function renderSyncBadge() {
    if (!cloud.configured) return "";
    if (cloud.isOwner) return '<span class="sync-badge owner">' + lockSvg() + ' live &mdash; you can edit</span>';
    if (cloud.connected) return '<span class="sync-badge">' + flameSvg() + ' live from Matt’s device</span>';
    return '<span class="sync-badge pending">connecting&hellip;</span>';
  }

  function renderOwnerBox() {
    if (!cloud.configured) {
      return '<div class="privacy">This is a local preview build &mdash; cloud sync isn’t configured yet, so check-ins stay on this device only.</div>';
    }
    if (cloud.isOwner) {
      return '<div class="ownerbox">' +
        '<span class="owner-pill">' + lockSvg() + ' Signed in as owner &mdash; your changes publish live to everyone</span>' +
        '<button class="link" id="signout-btn" type="button">sign out</button>' +
      '</div>';
    }
    if (cloud.currentUser) {
      return '<div class="ownerbox">' +
        '<span class="auth-error">Signed in as ' + esc(cloud.currentUser.email) + ' &mdash; that’s not the owner account, so this stays read-only.</span>' +
        '<button class="link" id="signout-btn" type="button">sign out</button>' +
      '</div>';
    }
    return '<div class="ownerbox">' +
      '<button class="link" id="signin-toggle" type="button">Owner sign-in</button>' +
      '<form id="signin-form" hidden>' +
        '<input type="email" id="signin-email" placeholder="email" autocomplete="username" required>' +
        '<input type="password" id="signin-password" placeholder="password" autocomplete="current-password" required>' +
        '<button type="submit">' + (cloud.signingIn ? "signing in…" : "sign in") + '</button>' +
      '</form>' +
      (cloud.authError ? '<div class="auth-error">' + esc(cloud.authError) + '</div>' : '') +
    '</div>';
  }

  function render() {
    var today = state.logs[state.todayKey] || {};
    var streak = computeStreak();
    var editable = canEdit();

    document.getElementById("app").innerHTML =
      '<div>' +
        '<div class="brand eyebrow"><span>The Rehab Grid</span><span class="mono">' +
          new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) +
        '</span></div>' +
        '<h1>Matt&rsquo;s Recovery Plan</h1>' +
        '<p class="lede">Main concern: <b>Plantar fasciitis</b>, with hamstring &amp; calf strength work. Also treating a new right wrist/forearm tendon injury. Daily home care keeps the gains from each in-clinic session.</p>' +
        renderSyncBadge() +
      '</div>' +

      '<div class="card streak-card">' +
        '<span class="streak-num mono">' + streak + '</span>' +
        '<div class="streak-body">' +
          '<div class="streak-label">' + flameSvg() + '<span>day streak</span></div>' +
          '<div class="history">' + renderHistory(editable) + '</div>' +
        '</div>' +
      '</div>' +

      '<section>' +
        '<div class="section-head"><h2>Home Exercise Program</h2><span class="hint">' + hepProgressLabel(today) + '</span></div>' +
        '<p class="hep-intro">Complete these exercises as prescribed by Karim Hanna, BKin, PT. Mild pressure or stretch is expected; stop and contact us if you feel sharp pain, numbness or tingling. Tap the number on each card to check it off for today.</p>' +
        '<div class="hep-list">' + renderHep(today) + '</div>' +
      '</section>' +

      '<section>' +
        '<div class="section-head"><h2>Your Goals</h2></div>' +
        '<ol class="goals">' +
          '<li><span class="num">1</span><span class="txt">Pain-free in daily activities<small>&radic; Pain in ADLs, resolved</small></span></li>' +
          '<li><span class="num">2</span><span class="txt">Not dependent on orthotics<small>Build enough strength &amp; mobility to go without</small></span></li>' +
          '<li><span class="num">3</span><span class="txt">Play volleyball or basketball this winter<small>The finish line for this plan</small></span></li>' +
        '</ol>' +
      '</section>' +

      '<section>' +
        '<div class="section-head"><h2>Contributing Factors</h2></div>' +
        '<div class="chips">' +
          '<span class="chip on">Hamstring tightness</span>' +
          '<span class="chip on">Calf tightness</span>' +
          '<span class="chip on">Right ankle dorsiflexion</span>' +
        '</div>' +
      '</section>' +

      '<section>' +
        '<div class="section-head"><h2>Your Road Map</h2></div>' +
        '<div class="plan-start">' +
          '<span id="plan-start-text">' + planStartLabel() + '</span>' +
          (editable ? '<button class="link" id="set-start-btn" type="button">set</button><input type="date" id="start-date-input" hidden />' : '') +
        '</div>' +
        '<div class="roadmap">' + renderRoadmap() + '</div>' +
      '</section>' +

      '<div class="card next-session">' + clockSvg() +
        '<div><div class="lbl">Next session &mdash; what to expect</div><div class="val">Dry needling</div></div>' +
      '</div>' +

      '<div class="card in-clinic">' +
        '<div class="section-head"><h2>Treated In-Clinic</h2><span class="hint">reference only</span></div>' +
        '<div class="chips">' +
          '<span class="chip">Manual therapy</span>' +
          '<span class="chip">Dry needling (Gunn IMS)</span>' +
          '<span class="chip">Neurofunctional electroacupuncture</span>' +
          '<span class="chip">Cupping</span>' +
          '<span class="chip">Strength training</span>' +
          '<span class="chip">Corrective exercises</span>' +
        '</div>' +
      '</div>' +

      '<footer>' +
        '<div class="clinic-name">The Rehab Grid &mdash; Physiotherapy &amp; Sports Performance</div>' +
        '<div>Know Better. Move Better. Feel Better. &middot; therehabgrid.com &middot; karim@therehabgrid.com</div>' +
        "<div>24 hrs&rsquo; notice to cancel or reschedule, or the visit is billed in full.</div>" +
        '<div class="locations">' +
          '<div><b>North York</b><br>101&ndash;1865 Leslie St, M3B 2M5<br>647-955-6223</div>' +
          '<div><b>Stouffville</b><br>100&ndash;37 Sandiford Dr, L4A 3Z2<br>289-401-5033</div>' +
        '</div>' +
        (cloud.configured
          ? '<div class="privacy">Anyone with this link sees Matt’s real check-in history, live. Only the signed-in owner can change it.</div>'
          : '') +
        renderOwnerBox() +
      '</footer>';

    wireEvents();
  }

  // ---------- writes ----------
  // Applies a mutation locally (optimistic), then persists it either to the
  // cloud doc (if signed in as owner) or to the offline cache (local-only mode).
  function commit(mutator) {
    if (!canEdit()) return; // read-only visitors can't get here via the UI, but guard anyway
    mutator();
    saveCache();
    render();
    if (cloud.configured && cloud.docRef && cloud.isOwner) {
      cloud.docRef.set({
        logs: state.logs,
        startDate: state.startDate,
        freq: state.freq,
        updatedAt: new Date().toISOString()
      }, { merge: false }).catch(function (err) {
        console.error("sync failed, kept locally:", err);
      });
    }
  }

  function toggle(key) {
    commit(function () {
      var today = Object.assign({}, state.logs[state.todayKey] || {});
      today[key] = !today[key];
      today.date = state.todayKey;
      state.logs[state.todayKey] = today;
    });
  }

  // Owner-only: fill or clear every item for a PAST day in one tap, for
  // retroactively correcting history (e.g. the checklist grew over time and
  // an old day was really complete, just under fewer tracked items back then).
  function setDayComplete(dateStr, complete) {
    commit(function () {
      var rec = Object.assign({}, state.logs[dateStr] || {});
      requiredIdsFor(dateStr).forEach(function (id) { rec[id] = complete; });
      rec.date = dateStr;
      state.logs[dateStr] = rec;
    });
  }

  function wireEvents() {
    var historyEl = document.querySelector(".history");
    if (historyEl) {
      historyEl.addEventListener("click", function (e) {
        var dot = e.target.closest(".history-dot[data-date]");
        if (!dot) return;
        var ds = dot.getAttribute("data-date");
        setDayComplete(ds, !isComplete(state.logs[ds], ds));
      });
    }
    var hepList = document.querySelector(".hep-list");
    if (hepList) {
      hepList.addEventListener("click", function (e) {
        var btn = e.target.closest(".hep-check");
        if (!btn || btn.disabled) return;
        toggle(btn.getAttribute("data-key"));
      });
    }
    document.querySelectorAll(".freq").forEach(function (inp) {
      inp.addEventListener("change", function () {
        if (inp.disabled) return;
        commit(function () { state.freq[inp.getAttribute("data-id")] = inp.value.trim(); });
      });
    });
    var setBtn = document.getElementById("set-start-btn");
    var input = document.getElementById("start-date-input");
    if (setBtn && input) {
      setBtn.addEventListener("click", function () {
        input.hidden = false;
        input.value = state.startDate || state.todayKey;
        input.focus();
        if (input.showPicker) { try { input.showPicker(); } catch (e) { } }
      });
      input.addEventListener("change", function (e) {
        var val = e.target.value;
        if (!val) return;
        commit(function () { state.startDate = val; });
      });
    }

    // owner sign-in / sign-out
    var toggleBtn = document.getElementById("signin-toggle");
    var form = document.getElementById("signin-form");
    if (toggleBtn && form) {
      toggleBtn.addEventListener("click", function () {
        form.hidden = !form.hidden;
        if (!form.hidden) document.getElementById("signin-email").focus();
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!cloud.auth || cloud.signingIn) return;
        var email = document.getElementById("signin-email").value.trim();
        var pass = document.getElementById("signin-password").value;
        cloud.signingIn = true;
        cloud.authError = "";
        render();
        cloud.auth.signInWithEmailAndPassword(email, pass).catch(function (err) {
          cloud.signingIn = false;
          cloud.authError = describeAuthError(err);
          console.error(err);
          render();
        });
      });
    }
    var signoutBtn = document.getElementById("signout-btn");
    if (signoutBtn) {
      signoutBtn.addEventListener("click", function () {
        if (cloud.auth) cloud.auth.signOut();
      });
    }
  }

  // ---------- theme toggle ----------
  function initTheme() {
    var btn = document.getElementById("theme");
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { }
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    if (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        var effectiveDark = current ? current === "dark" : prefersDark;
        var next = effectiveDark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) { }
      });
    }
  }

  function describeAuthError(err) {
    var code = err && err.code;
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") {
      return "Sign-in failed — check the email and password.";
    }
    if (code === "auth/network-request-failed") return "Network error during sign-in — check your connection and try again (" + code + ").";
    if (code === "auth/too-many-requests") return "Too many attempts — wait a bit and try again.";
    return "Sign-in failed" + (code ? " (" + code + ")" : "") + " — please try again.";
  }

  // ---------- cloud boot ----------
  function initCloud() {
    if (!cloud.configured || typeof firebase === "undefined") { render(); return; }
    try {
      firebase.initializeApp(window.FIREBASE_CONFIG);
      cloud.auth = firebase.auth();
      var firestore = firebase.firestore();
      cloud.docRef = firestore.collection("public").doc("rehabgrid");

      cloud.docRef.onSnapshot(function (snap) {
        cloud.connected = true;
        if (snap.exists) {
          var data = snap.data();
          // Never let a stale/empty cloud read blank out what the owner is mid-typing.
          state.logs = migrateLegacyKeys(data.logs || {});
          state.startDate = data.startDate || null;
          state.freq = data.freq || {};
          saveCache();
        }
        render();
      }, function (err) {
        console.error("Firestore subscription error:", err);
        render(); // fall back to whatever is in the offline cache
      });

      cloud.auth.onAuthStateChanged(function (user) {
        cloud.currentUser = user || null;
        var ownerEmail = (window.OWNER_EMAIL || "").toLowerCase();
        cloud.isOwner = !!(user && user.email && ownerEmail && user.email.toLowerCase() === ownerEmail);
        cloud.authReady = true;
        cloud.signingIn = false;
        render();
      });
    } catch (e) {
      console.error("Firebase init failed, running local-only:", e);
      cloud.configured = false;
      render();
    }
  }

  initTheme();
  render();       // first paint from cache, instantly
  initCloud();    // then upgrade to the live shared record
})();
