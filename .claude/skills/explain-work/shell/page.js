/* explain-work shell. Copied as is into every page. Do not edit per page.
   Content is wired with data-* attributes; see SKILL.md "Page parts". */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ew:" + location.pathname + ":" + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ew:" + location.pathname + ":" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var nums = function (s) { return (s || "").split(/[\s,]+/).filter(Boolean).map(Number); };

  /* ---------- glossary ---------- */
  var glossary = {};
  var gEl = document.getElementById("glossary");
  if (gEl) { try { glossary = JSON.parse(gEl.textContent); } catch (e) { console.warn("glossary JSON is broken", e); } }
  var tip = null;
  function termKey(el) { return (el.getAttribute("data-term") || el.textContent).trim().toLowerCase(); }
  function showTip(el) {
    var key = termKey(el), text = glossary[key];
    if (!text) return;
    hideTip();
    tip = document.createElement("div");
    tip.className = "tip"; tip.setAttribute("role", "tooltip");
    var b = document.createElement("b"); b.textContent = key;
    tip.appendChild(b); tip.appendChild(document.createTextNode(text));
    document.body.appendChild(tip);
    var r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
    var left = Math.min(Math.max(16, r.left), window.innerWidth - t.width - 16);
    var top = r.bottom + 8;
    if (top + t.height > window.innerHeight - 8) top = r.top - t.height - 8;
    tip.style.left = left + "px"; tip.style.top = top + "px";
  }
  function hideTip() { if (tip) { tip.remove(); tip = null; } }
  $$(".term").forEach(function (el) {
    el.setAttribute("tabindex", "0");
    el.addEventListener("mouseenter", function () { showTip(el); });
    el.addEventListener("mouseleave", hideTip);
    el.addEventListener("focus", function () { showTip(el); });
    el.addEventListener("blur", hideTip);
    el.addEventListener("click", function (e) { e.stopPropagation(); tip ? hideTip() : showTip(el); });
  });
  document.addEventListener("click", hideTip);
  window.addEventListener("scroll", hideTip, { passive: true });
  $$("[data-glossary-list]").forEach(function (box) {
    var dl = document.createElement("dl"); dl.className = "glossary-list";
    Object.keys(glossary).sort().forEach(function (k) {
      var d = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = k; dd.textContent = glossary[k];
      d.appendChild(dt); d.appendChild(dd); dl.appendChild(d);
    });
    box.appendChild(dl);
  });

  /* ---------- linked highlight ---------- */
  $$("[data-ref]").forEach(function (el) {
    var on = function (v) { $$('[data-ref="' + el.getAttribute("data-ref") + '"]').forEach(function (x) { x.classList.toggle("ref-on", v); }); };
    el.addEventListener("mouseenter", function () { on(true); });
    el.addEventListener("mouseleave", function () { on(false); });
  });

  /* ---------- steppers ---------- */
  $$("[data-stepper]").forEach(function (fig, figIndex) {
    var caps = $$(".captions > li", fig);
    var total = caps.length;
    if (!total) return;
    var step = 1;
    var controls = document.createElement("div");
    controls.className = "controls";
    controls.innerHTML = '<span class="where" aria-live="polite"></span>' +
      '<button type="button" data-act="first">Start over</button>' +
      '<button type="button" data-act="back">Back</button>' +
      '<button type="button" class="main" data-act="next">Next</button>';
    fig.appendChild(controls);
    var where = controls.querySelector(".where");
    var back = controls.querySelector('[data-act="back"]');
    var next = controls.querySelector('[data-act="next"]');
    fig.setAttribute("tabindex", "0");

    function show(n, replay) {
      step = Math.max(1, Math.min(total, n));
      $$("[data-s]", fig).forEach(function (el) { el.classList.toggle("off", step < Number(el.getAttribute("data-s"))); });
      $$("[data-only]", fig).forEach(function (el) { el.classList.toggle("off", nums(el.getAttribute("data-only")).indexOf(step) < 0); });
      $$("[data-on]", fig).forEach(function (el) { el.classList.toggle("lit", nums(el.getAttribute("data-on")).indexOf(step) >= 0); });
      $$("[data-dim]", fig).forEach(function (el) { el.classList.toggle("dim", nums(el.getAttribute("data-dim")).indexOf(step) >= 0); });
      $$("[data-go]", fig).forEach(function (el) {
        el.classList.remove("go");
        if (nums(el.getAttribute("data-go")).indexOf(step) >= 0) { void el.getBoundingClientRect(); el.classList.add("go"); }
      });
      caps.forEach(function (li, i) { li.classList.toggle("now", i === step - 1); li.setAttribute("aria-current", i === step - 1 ? "step" : "false"); });
      where.textContent = "Step " + step + " of " + total;
      back.disabled = step === 1;
      next.disabled = step === total;
      next.textContent = step === total ? "Done" : "Next";
    }
    controls.addEventListener("click", function (e) {
      var act = e.target.getAttribute && e.target.getAttribute("data-act");
      if (act === "first") show(1);
      if (act === "back") show(step - 1);
      if (act === "next") show(step + 1);
    });
    caps.forEach(function (li, i) { li.addEventListener("click", function () { show(i + 1); }); });
    fig.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { show(step + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { show(step - 1); e.preventDefault(); }
    });
    show(1);
  });

  /* ---------- calculators: inputs with a name, outputs with a formula ---------- */
  $$("[data-calc]").forEach(function (box) {
    var inputs = $$("input[name], select[name]", box);
    var outs = $$("[data-formula]", box);
    var names = inputs.map(function (i) { return i.name; });
    var fns = outs.map(function (o) {
      try { return new Function(names.join(","), "with (Math) { return (" + o.getAttribute("data-formula") + "); }"); }
      catch (e) { console.warn("bad formula", o.getAttribute("data-formula")); return null; }
    });
    function update() {
      var vals = inputs.map(function (i) { return Number(i.value); });
      inputs.forEach(function (i) { $$('[data-value-of="' + i.name + '"]', box).forEach(function (s) {
        s.textContent = i.tagName === "SELECT" ? i.options[i.selectedIndex].text : i.value; }); });
      outs.forEach(function (o, k) {
        if (!fns[k]) return;
        var v = fns[k].apply(null, vals);
        o.textContent = typeof v === "number" ? (Math.round(v * 10) / 10).toLocaleString() : v;
      });
    }
    inputs.forEach(function (i) { i.addEventListener("input", update); });
    update();
  });

  /* ---------- guess and check questions ---------- */
  var quizzes = $$("[data-quiz]");
  var answers = store.get("answers") || {};
  function updateScore() {
    var checks = quizzes.filter(function (q) { return !q.classList.contains("guess"); });
    var done = 0, right = 0;
    checks.forEach(function (q) { var a = answers[q.id]; if (a) { done++; if (a.ok) right++; } });
    $$("[data-score]").forEach(function (el) { el.textContent = "Checks " + right + " / " + checks.length; });
    $$("[data-end-score]").forEach(function (el) {
      el.textContent = done === 0 ? "You have not answered any check yet." :
        "You answered " + done + " of " + checks.length + " checks. " + right + " right on the first try.";
    });
  }
  function settle(q, chosen) {
    var buttons = $$(".choices button", q);
    buttons.forEach(function (b) {
      b.disabled = true;
      if (b.hasAttribute("data-ok")) b.classList.add("right");
      if (b === chosen && !b.hasAttribute("data-ok")) b.classList.add("wrong");
      var why = b.getAttribute("data-why");
      if (why && !b.querySelector(".why-line")) {
        var s = document.createElement("span"); s.className = "why-line"; s.textContent = why; b.appendChild(s);
      }
    });
    q.classList.add("done");
  }
  quizzes.forEach(function (q, i) {
    if (!q.id) q.id = "q" + (i + 1);
    var kind = document.createElement("div");
    kind.className = "kind";
    kind.textContent = q.classList.contains("guess") ? "Guess first" : "Check yourself";
    q.insertBefore(kind, q.firstChild);
    var buttons = $$(".choices button", q);
    buttons.forEach(function (b) {
      b.type = "button";
      b.addEventListener("click", function () {
        if (q.classList.contains("done")) return;
        answers[q.id] = { ok: b.hasAttribute("data-ok"), pick: buttons.indexOf(b) };
        store.set("answers", answers);
        settle(q, b);
        updateScore();
      });
    });
    var saved = answers[q.id];
    if (saved && buttons[saved.pick]) settle(q, buttons[saved.pick]);
  });
  $$("[data-reset-answers]").forEach(function (b) {
    b.addEventListener("click", function () { answers = {}; store.set("answers", answers); store.set("read", []); location.reload(); });
  });

  /* ---------- progress map ---------- */
  var chapters = $$("section.chapter[id]");
  var mapBox = document.querySelector("[data-map]");
  var read = store.get("read") || [];
  if (mapBox && chapters.length) {
    var ol = document.createElement("ol");
    chapters.forEach(function (ch) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "#" + ch.id;
      a.innerHTML = '<span class="dot"></span>';
      a.appendChild(document.createTextNode(ch.getAttribute("data-short") || ch.querySelector("h2").textContent));
      if (read.indexOf(ch.id) >= 0) a.classList.add("read");
      li.appendChild(a); ol.appendChild(li);
    });
    mapBox.appendChild(ol);
    var sc = document.createElement("div"); sc.className = "score"; sc.setAttribute("data-score", "");
    mapBox.appendChild(sc);
    var links = $$("a", ol);
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var i = chapters.indexOf(en.target);
          links.forEach(function (a, j) { a.classList.toggle("here", j === i); });
          var here = links[i];
          if (here && window.innerWidth < 1100) mapBox.scrollLeft = here.offsetLeft - 16;
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      chapters.forEach(function (c) { seen.observe(c); });
      var done = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var ch = en.target.closest("section.chapter");
          if (ch && read.indexOf(ch.id) < 0) { read.push(ch.id); store.set("read", read); }
          var i = chapters.indexOf(ch);
          if (links[i]) links[i].classList.add("read");
        });
      });
      $$("section.chapter .recap").forEach(function (r) { done.observe(r); });
    }
  }
  updateScore();
})();
