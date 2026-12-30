(function () {
  "use strict";
  // Schutz gegen fremdes Einbetten: in einem fremden Rahmen ausblenden und als ganze Seite öffnen
  if (window.top !== window.self) {
    document.documentElement.style.visibility = "hidden";
    try { window.top.location = window.self.location.href; } catch (e) {}
    return;
  }
  // Eröffnungsangebot endet am 30.11.2026 um 23:59 Uhr – danach normale Preise
  var ende = new Date("2026-12-01T00:00:00+01:00");
  if (new Date() >= ende) document.documentElement.classList.add("angebot-vorbei");

  // Menü auf dem Handy nach Klick schließen
  var menue = document.querySelector(".menue");
  if (menue) {
    menue.addEventListener("click", function (e) {
      if (e.target.closest("a")) menue.removeAttribute("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") menue.removeAttribute("open");
    });
  }

  // Reels: starten erst beim Antippen, auf dem Handy im Vollbild, immer nur eins gleichzeitig
  var reels = document.querySelectorAll(".reel video");
  reels.forEach(function (v) {
    var knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "reel-start";
    knopf.setAttribute("aria-label", "Video abspielen: " + v.getAttribute("aria-label"));
    v.controls = false;
    v.parentNode.appendChild(knopf);
    knopf.addEventListener("click", function () {
      v.controls = true;
      knopf.remove();
      v.focus();
      var start = v.play();
      if (start) start.catch(function () {});
      if (window.matchMedia("(max-width:760px)").matches && v.requestFullscreen) {
        var voll = v.requestFullscreen();
        if (voll) voll.catch(function () {});
      }
    });
    v.addEventListener("play", function () {
      reels.forEach(function (o) { if (o !== v) o.pause(); });
    });
    v.addEventListener("fullscreenchange", function () {
      if (!document.fullscreenElement) v.pause();
    });
  });

  // Besucherzählung mit GoatCounter: ohne Cookies, ohne IP-Speicherung, nur auf der echten Domain
  if (location.hostname === "facecolorconcept.de" || location.hostname === "www.facecolorconcept.de") {
    if (navigator.doNotTrack === "1") return;
    var p = "https://facecolorconcept.goatcounter.com/count?p=" + encodeURIComponent(location.pathname) +
      "&t=" + encodeURIComponent(document.title) +
      "&r=" + encodeURIComponent(document.referrer) + "&rnd=" + Math.random().toString(36).slice(2);
    var img = new Image();
    img.src = p;
  }
})();
