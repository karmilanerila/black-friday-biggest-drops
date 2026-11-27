// Biggest Drops — leaderboard rendering, all client-side, no network.
// Deals come from data.js (window.BIGGEST_DROPS). Percent and saving are
// computed here from price/was so the board can never disagree with the
// numbers it shows; sitewide fashion sales carry an explicit pct instead.
(function () {
  "use strict";

  var DATA = window.BIGGEST_DROPS;
  var deals = DATA.deals.map(function (d, i) {
    var pct = d.pct != null ? d.pct : Math.round((1 - d.price / d.was) * 100);
    var save = d.price != null && d.was != null ? d.was - d.price : null;
    return { d: d, pct: pct, save: save, index: i };
  });

  var board = document.getElementById("board");
  var empty = document.getElementById("empty");
  var filters = document.getElementById("filters");
  var sortSel = document.getElementById("sort");
  var hideFlagged = document.getElementById("hide-flagged");
  var searchBox = document.getElementById("search");

  var CATS = ["All", "Tech", "TV", "Gaming", "Audio", "Home", "Kitchen", "Fashion"];
  var activeCat = "All";

  var FLAG_LABEL = {
    "all-time low": "all-time low",
    "verified": "verified",
    "inflated-list": "inflated was-price",
    "small-drop": "small drop",
    "sitewide": "sitewide sale"
  };

  function money(n) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "");
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Header stats: deal count, median drop, biggest saving, flagged count.
  (function stats() {
    var priced = deals.filter(function (x) { return x.d.price != null; });
    var pcts = priced.map(function (x) { return x.pct; }).sort(function (a, b) { return a - b; });
    var median = pcts[Math.floor(pcts.length / 2)];
    var biggestSave = priced.reduce(function (a, b) { return (b.save || 0) > (a.save || 0) ? b : a; });
    var flagged = deals.filter(function (x) { return x.d.flag === "inflated-list"; }).length;
    document.getElementById("stats").innerHTML =
      "<span class='stat'><b>" + deals.length + "</b>deals checked</span>" +
      "<span class='stat'><b>" + median + "%</b>median drop</span>" +
      "<span class='stat'><b>" + money(biggestSave.save) + "</b>biggest saving (" + esc(biggestSave.d.name) + ")</span>" +
      "<span class='stat'><b>" + flagged + "</b>inflated was-prices flagged</span>";
  })();

  CATS.forEach(function (cat) {
    var btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.textContent = cat === "All" ? "All deals" : cat;
    btn.setAttribute("aria-pressed", cat === "All" ? "true" : "false");
    btn.addEventListener("click", function () {
      activeCat = cat;
      Array.prototype.forEach.call(filters.children, function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      render();
    });
    filters.appendChild(btn);
  });

  function visible() {
    var q = searchBox.value.trim().toLowerCase();
    var list = deals.filter(function (x) {
      if (activeCat !== "All" && x.d.cat !== activeCat) return false;
      if (hideFlagged.checked && x.d.flag === "inflated-list") return false;
      if (q && (x.d.name + " " + x.d.store).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var mode = sortSel.value;
    list.sort(function (a, b) {
      if (mode === "save") return (b.save || 0) - (a.save || 0);
      if (mode === "price") return (a.d.price == null ? 1e9 : a.d.price) - (b.d.price == null ? 1e9 : b.d.price);
      return b.pct - a.pct || (b.save || 0) - (a.save || 0);
    });
    return list;
  }

  function render() {
    var list = visible();
    empty.hidden = list.length !== 0;
    board.innerHTML = list.map(function (x, i) {
      var d = x.d;
      var priceHtml;
      if (d.price == null) {
        priceHtml = "<div class='now'>Sale event</div><div class='was'>no single price</div>";
      } else {
        priceHtml = "<div class='now'>" + money(d.price) + "</div>" +
          "<div class='was'><s>" + money(d.was) + "</s> usual</div>" +
          "<div class='save'>Save " + money(x.save) + "</div>";
      }
      return "<li class='deal" + (i < 3 ? " top3" : "") + "'>" +
        "<div class='rank'>#" + (i + 1) + "<small>" + esc(d.cat.toUpperCase()) + "</small></div>" +
        "<div><h2><a href='" + esc(d.url) + "' target='_blank' rel='noopener'>" + esc(d.name) + "</a>" +
        "<span class='tag flag-" + esc(d.flag) + "'>" + esc(FLAG_LABEL[d.flag] || d.flag) + "</span></h2>" +
        "<p class='meta'>" + esc(d.store) + " &middot; checked " + esc(DATA.checkedAt) + "</p>" +
        "<p class='note'>" + esc(d.note) + "</p></div>" +
        "<div class='pricebox'><div class='pct'>" + x.pct + "<small>% off</small></div>" + priceHtml +
        "<a class='shop' href='" + esc(d.url) + "' target='_blank' rel='noopener'>Shop at " + esc(d.store) + " &rarr;</a></div>" +
        "</li>";
    }).join("");
  }

  sortSel.addEventListener("change", render);
  hideFlagged.addEventListener("change", render);
  searchBox.addEventListener("input", render);
  document.getElementById("checked-line").textContent = "All deals checked " + DATA.checkedAt;
  render();
})();
