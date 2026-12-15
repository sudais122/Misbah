(function () {
  "use strict";

  /* ===== Certificate data (images go in images/certificates/) ===== */
  var certificates = [
    { n: 1, type: "Participant", title: "Mental Health First Aid Training for Frontliners", role: "Participant", note: "Certificate of Participation", date: "27 September 2025" },
    { n: 2, type: "Participant", title: "Peace Conference: Pakistan's Role as an International Peacemaker", role: "Participant", note: "Certificate of Participation", date: "21 November 2026" },
    { n: 3, type: "Appreciation", title: "Malakwal Mental Health and Medical Camp", role: "Volunteer / Service", note: "Certificate of Appreciation for valuable contributions, dedication and support in serving at the camp.", date: "" },
    { n: 4, type: "Appreciation", title: "New Leaf Rehabilitation Center", role: "Institutional Recognition", note: "Certificate of Appreciation presented to New Leaf Rehabilitation Center in appreciation of its valuable contributions and support.", date: "" },
    { n: 5, type: "Guest", title: "The Role of Family and Friends in Addiction Recovery", role: "Guest of Honour", note: "6th All-Pakistan Symposium. Certificate of Appreciation.", date: "28 November 2026" },
    { n: 6, type: "Speaker", title: "Drug Abuse Workshop", role: "Speaker", note: "IIUI School. Certificate of Participation.", date: "10 July 2026" },
    { n: 7, type: "Speaker", title: "World Mental Health Day 2026 Seminar", role: "Speaker", note: "Certificate of Participation in recognition of contribution as a speaker.", date: "17 November 2026" },
    { n: 8, type: "Guest", title: "Opening Ceremony of Echomind Psychological Services", role: "Esteemed Special Guest", note: "Certificate of Appreciation and Honour.", date: "4 May 2026" },
    { n: 9, type: "Speaker", title: "Know Yourself, Know Your Mental Health", role: "Speaker", note: "Certificate of Recognition as a Speaker.", date: "8 November 2026" },
    { n: 10, type: "Speaker", title: "The Psychology of Unspoken Pain", role: "Invited Speaker (Webinar)", note: "Certificate of Recognition as a Speaker.", date: "5 December 2026" }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ===== Render certificate gallery ===== */
  var grid = document.getElementById("certGrid");
  if (grid) {
    grid.innerHTML = certificates.map(function (c) {
      var src = "images/certificates/cert-" + pad(c.n) + ".jpg";
      return (
        '<article class="card cert reveal" data-type="' + esc(c.type) + '">' +
          '<button class="cert__img" type="button" data-src="' + src + '" data-alt="' + esc(c.title) + ' certificate" aria-label="View certificate: ' + esc(c.title) + '">' +
            '<span class="cert__ph"><span><b>' + pad(c.n) + '</b>Certificate image</span></span>' +
            '<img src="' + src + '" alt="' + esc(c.title) + ' certificate" loading="lazy" onerror="this.remove()" />' +
          '</button>' +
          '<div class="cert__body">' +
            '<span class="cert__role">' + esc(c.role) + '</span>' +
            '<h3>' + esc(c.title) + '</h3>' +
            '<p>' + esc(c.note) + '</p>' +
            '<span class="cert__date">' + (c.date ? esc(c.date) : "Date not specified") + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* ===== Render engagements (speaker / guest roles only) ===== */
  var engage = document.getElementById("engageList");
  if (engage) {
    var order = [
      { d: "5 Dec 2026", c: certificates[9], label: "Invited Speaker" },
      { d: "28 Nov 2026", c: certificates[4], label: "Guest of Honour" },
      { d: "17 Nov 2026", c: certificates[6], label: "Speaker" },
      { d: "8 Nov 2026", c: certificates[8], label: "Speaker" },
      { d: "10 Jul 2026", c: certificates[5], label: "Speaker" },
      { d: "4 May 2026", c: certificates[7], label: "Esteemed Special Guest" }
    ];
    var extra = {
      9: "Webinar", 4: "6th All-Pakistan Symposium", 6: "Seminar", 8: "Mental health talk", 5: "IIUI School", 7: "Opening ceremony"
    };
    engage.innerHTML = order.map(function (e) {
      var idx = certificates.indexOf(e.c);
      return '<li><time>' + esc(e.d) + '</time><h4>' + esc(e.label) + ': ' + esc(e.c.title) + '</h4><p>' + esc(extra[idx] || "") + '</p></li>';
    }).join("");
  }

  /* ===== Certificate filter ===== */
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".cert").forEach(function (card) {
        card.classList.toggle("is-hidden", f !== "all" && card.getAttribute("data-type") !== f);
      });
    });
  });

  /* ===== Lightbox ===== */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  function closeLb() { lb.hidden = true; lbImg.removeAttribute("src"); }
  if (grid && lb) {
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".cert__img");
      if (!b || !b.querySelector("img")) return; // no image supplied yet
      lbImg.src = b.getAttribute("data-src");
      lbImg.alt = b.getAttribute("data-alt");
      lb.hidden = false;
    });
    lb.addEventListener("click", closeLb);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  /* ===== Mobile nav ===== */
  var burger = document.getElementById("burger");
  var links = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ===== Theme toggle ===== */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.getElementById("themeToggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ===== Reveal on scroll ===== */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ===== Active nav link + back-to-top ===== */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = links.querySelectorAll("a");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY + 120;
    var current = "";
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
    navAnchors.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + current); });
    toTop.classList.toggle("is-visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ===== Contact form (opens the visitor's email app; no backend needed) ===== */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    var data = {};
    ["name", "email", "message"].forEach(function (k) {
      var el = form.elements[k];
      data[k] = el.value.trim();
      var valid = data[k] && (k !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data[k]));
      el.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = "Please fill in all fields with a valid email."; return; }
    var subject = encodeURIComponent("Website enquiry from " + data.name);
    var body = encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
    window.location.href = "mailto:misbahkhancr@gmail.com?subject=" + subject + "&body=" + body;
    status.textContent = "Opening your email app…";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
