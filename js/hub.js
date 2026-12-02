/* funsies.fun hub: games, fun places, favorites (this browser only), memory match, install. No network calls. */
(function () {
  "use strict";
  var GAMES = [
    { id: "g-fennsmash", name: "Fennsmash", text: "Aim, fire, and bring down tensegrity structures that get stronger every level.", tag: "Plays right here", url: "https://claudebomb.com/smash/", embed: true },
    { id: "g-memory", name: "Memory match", text: "Flip two cards. Find all eight pairs in as few moves as you can.", tag: "Plays right here", local: "memory" },
    { id: "g-reaction", name: "Reaction App", text: "A prototype that records your face while you watch something, then keeps your best reactions. It asks for your camera. Nothing is uploaded.", tag: "Prototype", url: "https://reactionapp.life/app/", dock: "react" },
    { id: "g-family", name: "Games for every generation", text: "Favorites of grandparents, parents, and kids and teens, each marked free or not.", tag: "A list", url: "games/", same: true }
  ];
  var KINDS = [["all", "All"], ["play", "Play"], ["explore", "Explore"], ["make", "Make"], ["wonder", "Wonder"]];
  var PLACES = [
    ["p-lichess", "play", "Lichess", "https://lichess.org/", "Chess against people or the computer. Free and open source."],
    ["p-nealfun", "play", "neal.fun", "https://neal.fun/", "A pile of odd little games and toys, like Infinite Craft and The Password Game."],
    ["p-wordle", "play", "Wordle", "https://www.nytimes.com/games/wordle/index.html", "One five-letter word a day, six tries."],
    ["p-geoguessr", "play", "GeoGuessr", "https://www.geoguessr.com/", "Dropped somewhere on Earth: guess where. Free play is limited."],
    ["p-quickdraw", "play", "Quick, Draw!", "https://quickdraw.withgoogle.com/", "You doodle, a neural network guesses what it is."],
    ["p-skribbl", "play", "skribbl.io", "https://skribbl.io/", "Draw and guess with friends in a private room."],
    ["p-gartic", "play", "Gartic Phone", "https://garticphone.com/", "The telephone game, with drawings. Best with a group."],
    ["p-2048", "play", "2048", "https://play2048.co/", "Slide the tiles, join the numbers, try to reach 2048."],
    ["p-sporcle", "play", "Sporcle", "https://www.sporcle.com/", "Timed trivia quizzes about nearly everything."],
    ["p-radio", "explore", "Radio Garden", "https://radio.garden/", "Spin a globe and listen to live radio from anywhere."],
    ["p-window", "explore", "WindowSwap", "https://www.window-swap.com/", "Look out of a stranger's window somewhere else in the world."],
    ["p-atlas", "explore", "Atlas Obscura", "https://www.atlasobscura.com/", "Strange and wonderful places, with the stories behind them."],
    ["p-arts", "explore", "Google Arts & Culture", "https://artsandculture.google.com/", "Walk through museums and zoom far into famous paintings."],
    ["p-wiki", "explore", "A random Wikipedia article", "https://en.wikipedia.org/wiki/Special:Random", "Press it and learn about something you did not plan to."],
    ["p-wayback", "explore", "Wayback Machine", "https://web.archive.org/", "See what your favorite websites looked like years ago."],
    ["p-zoom", "explore", "Zoom Earth", "https://zoom.earth/", "Near-live satellite pictures of weather around the planet."],
    ["p-scratch", "make", "Scratch", "https://scratch.mit.edu/", "Build your own games and animations by snapping blocks together."],
    ["p-musiclab", "make", "Chrome Music Lab", "https://musiclab.chromeexperiments.com/", "Make songs and play with sound. No music lessons needed."],
    ["p-excalidraw", "make", "Excalidraw", "https://excalidraw.com/", "A whiteboard with a hand-drawn look. Just start sketching."],
    ["p-piskel", "make", "Piskel", "https://www.piskelapp.com/", "Draw pixel art and animated sprites in your browser."],
    ["p-linerider", "make", "Line Rider", "https://www.linerider.com/", "Draw a track, press play, and watch the sledder ride it."],
    ["p-alchemy", "make", "Little Alchemy 2", "https://littlealchemy2.com/", "Start with air, earth, fire and water. Combine them into everything."],
    ["p-apod", "wonder", "Astronomy Picture of the Day", "https://apod.nasa.gov/apod/astropix.html", "NASA posts one picture of the universe every day, with an explanation."],
    ["p-xkcd", "wonder", "xkcd", "https://xkcd.com/", "Stick-figure comics about science, math, language, and life."],
    ["p-whatif", "wonder", "xkcd What If?", "https://what-if.xkcd.com/", "Serious scientific answers to absurd hypothetical questions."],
    ["p-nullschool", "wonder", "earth.nullschool.net", "https://earth.nullschool.net/", "A moving map of the wind and ocean currents of the whole Earth."],
    ["p-stellarium", "wonder", "Stellarium Web", "https://stellarium-web.org/", "The night sky above you right now, as a planetarium in your browser."],
    ["p-zooniverse", "wonder", "Zooniverse", "https://www.zooniverse.org/", "Help real research projects by classifying galaxies, animals, and more."]
  ];
  var KEY = "funsies.favs.v1";
  function $(id) { return document.getElementById(id); }
  function el(t, a, kids) {
    var e = document.createElement(t), k;
    for (k in (a || {})) { if (k === "text") e.textContent = a[k]; else e.setAttribute(k, a[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string"; }) : []; } catch (e) { return []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(favs)); } catch (e) {} }
  var favs = load(), kind = "all", ITEMS = {};
  GAMES.forEach(function (g) { ITEMS[g.id] = g; });
  PLACES.forEach(function (p) { ITEMS[p[0]] = { id: p[0], kind: p[1], name: p[2], url: p[3], text: p[4], place: true }; });
  var gameList = $("gamelist"), placeList = $("placelist"), favList = $("favlist"), favSec = $("favs");
  if (!gameList || !placeList) return;

  var STAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17.1 6.6 20l1.1-6.1L3.2 9.6l6.1-.8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  function star(it) {
    var on = favs.indexOf(it.id) >= 0;
    var b = el("button", { type: "button", "class": "star", "aria-pressed": String(on), "aria-label": (on ? "Remove " : "Add ") + it.name + (on ? " from favorites" : " to favorites"), "data-fav": it.id });
    b.innerHTML = STAR;
    return b;
  }
  function tile(it) {
    var kids = [el("div", { "class": "tile-top" }, [el("h3", { text: it.name }), star(it)]), el("p", { text: it.text })];
    var row = el("div", { "class": "row" });
    if (it.place) {
      row.appendChild(el("a", { "class": "btn", href: it.url, target: "_blank", rel: "noopener noreferrer", text: "Visit", "aria-label": "Visit " + it.name + " (opens in a new tab)" }));
    } else {
      if (it.embed || it.local) row.appendChild(el("button", { type: "button", "class": "btn primary", "data-play": it.id, text: "Play here" }));
      if (it.dock) row.appendChild(el("button", { type: "button", "class": "btn primary", "data-dock": it.id, text: "Open it here" }));
      if (it.same) row.appendChild(el("a", { "class": "btn primary", href: it.url, text: "See the list" }));
      else if (it.url) row.appendChild(el("a", { "class": "btn", href: it.url, target: "_blank", rel: "noopener", text: "Open in new tab", "aria-label": "Open " + it.name + " in a new tab" }));
    }
    kids.push(row);
    var li = el("li", { "class": "tile" + (it.place ? " k-" + it.kind : " game"), "data-id": it.id }, kids);
    if (it.tag) li.insertBefore(el("span", { "class": "ttag", text: it.tag }), li.children[1]);
    return li;
  }
  function fill(list, items) { list.textContent = ""; items.forEach(function (it) { list.appendChild(tile(it)); }); }
  function renderPlaces() {
    var shown = PLACES.filter(function (p) { return kind === "all" || p[1] === kind; }).map(function (p) { return ITEMS[p[0]]; });
    fill(placeList, shown);
    var n = $("places-n"); if (n) n.textContent = "Showing " + shown.length + " of " + PLACES.length + " places.";
  }
  function renderFavs() {
    favs = favs.filter(function (id) { return ITEMS[id]; });
    if (favSec) { if (favs.length) favSec.removeAttribute("hidden"); else favSec.setAttribute("hidden", ""); }
    if (favList) fill(favList, favs.map(function (id) { return ITEMS[id]; }));
  }
  function syncStars() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav]"), function (b) {
      var it = ITEMS[b.getAttribute("data-fav")], on = favs.indexOf(it.id) >= 0;
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", (on ? "Remove " : "Add ") + it.name + (on ? " from favorites" : " to favorites"));
    });
  }
  /* filter chips */
  var chips = $("chips");
  KINDS.forEach(function (k) {
    var b = el("button", { type: "button", "class": "chip", "aria-pressed": String(k[0] === kind), "data-kind": k[0], text: k[1] });
    b.addEventListener("click", function () {
      kind = k[0];
      Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      renderPlaces();
    });
    chips.appendChild(b);
  });

  /* the stage: a game plays inside the page. The iframe is only created when you press Play here. */
  var stage = $("stage"), stageBody = $("stage-body"), stageT = $("stage-t"), stageNew = $("stage-new"), lastPlay = null;
  function closeStage() {
    stageBody.textContent = ""; stage.setAttribute("hidden", "");
    if (lastPlay && lastPlay.isConnected) lastPlay.focus();
  }
  function play(it, from) {
    lastPlay = from || null;
    stageBody.textContent = ""; stageT.textContent = it.name;
    if (it.embed) {
      stageNew.removeAttribute("hidden"); stageNew.setAttribute("href", it.url);
      stageBody.appendChild(el("iframe", { src: it.url, title: it.name, "class": "frame", allow: "fullscreen; autoplay", referrerpolicy: "no-referrer" }));
    } else {
      stageNew.setAttribute("hidden", "");
      if (it.local === "memory") memory(stageBody);
    }
    stage.removeAttribute("hidden");
    try { stage.scrollIntoView({ block: "start" }); } catch (e) {}
    try { stageT.focus({ preventScroll: true }); } catch (e) { stageT.focus(); }
  }
  $("stage-x").addEventListener("click", closeStage);
  stage.addEventListener("keydown", function (e) { if (e.key === "Escape") closeStage(); });

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-fav],[data-play],[data-dock]") : null;
    if (!t) return;
    var id = t.getAttribute("data-fav") || t.getAttribute("data-play") || t.getAttribute("data-dock"), it = ITEMS[id];
    if (!it) return;
    if (t.hasAttribute("data-play")) { play(it, t); return; }
    if (t.hasAttribute("data-dock")) {
      if (window.HMRDock && window.HMRDock.play) window.HMRDock.play(it.dock);
      else window.open(it.url, "_blank", "noopener");
      return;
    }
    var i = favs.indexOf(id), inFavs = favList && favList.contains(t);
    if (i >= 0) favs.splice(i, 1); else favs.push(id);
    save(); renderFavs(); syncStars();
    if (inFavs) { var h = $("favs-h"), back = document.querySelector('#gamelist [data-fav="' + id + '"], #placelist [data-fav="' + id + '"]'); if (back) back.focus(); else if (h) { h.setAttribute("tabindex", "-1"); h.focus(); } }
  });

  /* surprise me: one random place, shown, never opened for you */
  var sur = $("surprise");
  if (sur) sur.addEventListener("click", function () {
    var p = PLACES[Math.floor(Math.random() * PLACES.length)];
    kind = "all"; Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-kind") === "all")); });
    renderPlaces();
    var li = placeList.querySelector('[data-id="' + p[0] + '"]');
    if (!li) return;
    Array.prototype.forEach.call(placeList.querySelectorAll(".pick"), function (x) { x.classList.remove("pick"); });
    li.classList.add("pick");
    try { li.scrollIntoView({ block: "center" }); } catch (e) {}
    var a = li.querySelector("a"); if (a) a.focus();
  });

  /* memory match: 16 cards, 8 pairs, best score kept in this browser */
  function memory(root) {
    var FACES = ["🐶", "🐉", "🍕", "🚀", "🌈", "🎸", "🦄", "🌵"];
    var NAMES = ["dog", "dragon", "pizza", "rocket", "rainbow", "guitar", "unicorn", "cactus"];
    var BEST = "funsies.memory.best", deck, open, moves, found, lock;
    var status = el("p", { "class": "mm-status", role: "status", "aria-live": "polite" });
    var grid = el("div", { "class": "mm", role: "group", "aria-label": "Memory cards" });
    var again = el("button", { type: "button", "class": "btn", text: "Shuffle and start again" });
    function best() { try { var b = parseInt(localStorage.getItem(BEST), 10); return b > 0 ? b : 0; } catch (e) { return 0; } }
    function say(t) { var b = best(); status.textContent = t + (b ? " Best: " + b + " moves." : ""); }
    function label(c, i) { return "Card " + (i + 1) + (c.done ? ": " + NAMES[c.f] + ", matched" : c.up ? ": " + NAMES[c.f] : ": face down"); }
    function paint() {
      Array.prototype.forEach.call(grid.children, function (b, i) {
        var c = deck[i];
        b.textContent = c.up || c.done ? FACES[c.f] : "?";
        b.className = "mm-c" + (c.done ? " done" : c.up ? " up" : "");
        b.setAttribute("aria-label", label(c, i));
        if (c.done) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
      });
    }
    function start() {
      deck = []; open = []; moves = 0; found = 0; lock = false;
      for (var i = 0; i < 16; i++) deck.push({ f: i >> 1, up: false, done: false });
      for (var j = deck.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = deck[j]; deck[j] = deck[r]; deck[r] = t; }
      grid.textContent = "";
      deck.forEach(function (c, i) {
        var b = el("button", { type: "button", "class": "mm-c" });
        b.addEventListener("click", function () { flip(i); });
        grid.appendChild(b);
      });
      paint(); say("Find the 8 pairs.");
    }
    function flip(i) {
      var c = deck[i];
      if (lock || c.up || c.done) return;
      c.up = true; open.push(i); paint();
      if (open.length < 2) return;
      moves++;
      var a = deck[open[0]], b = deck[open[1]];
      if (a.f === b.f) {
        a.done = b.done = true; found++; open = []; paint();
        if (found === 8) {
          var old = best();
          if (!old || moves < old) { try { localStorage.setItem(BEST, String(moves)); } catch (e) {} }
          say("You found every pair in " + moves + " moves" + (!old || moves < old ? ", your best yet." : "."));
        } else say("A pair of " + NAMES[a.f] + "s. " + found + " of 8 found, " + moves + " moves.");
      } else {
        lock = true; say("Not a pair: " + NAMES[a.f] + " and " + NAMES[b.f] + ". " + moves + " moves.");
        setTimeout(function () { a.up = b.up = false; open = []; lock = false; if (grid.isConnected) paint(); }, 900);
      }
    }
    again.addEventListener("click", start);
    root.appendChild(status); root.appendChild(grid); root.appendChild(el("p", {}, [again]));
    start();
  }

  /* install: only offered when the browser says the page can be installed */
  var inst = $("install"), deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; if (inst) inst.removeAttribute("hidden"); });
  if (inst) inst.addEventListener("click", function () { if (!deferred) return; deferred.prompt(); deferred = null; inst.setAttribute("hidden", ""); });
  if ("serviceWorker" in navigator && /^https:/.test(location.protocol)) { try { navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) {} }

  fill(gameList, GAMES); renderPlaces(); renderFavs(); syncStars();
  window.FunsiesHub = { games: GAMES.length, places: PLACES.length };
})();
