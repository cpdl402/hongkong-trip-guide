/* 共通部品：ヘッダー・サイドバー（ジャンル別・アイコン付き）・もくじ・フッター・チェック状態の保存。
   メニューの並びはこの NAV だけで管理する（ページを増やしたらここに1行追加）。
   [ファイル, 日本語名, 英語名, ジャンル, アイコン, "soon"(任意)] */
(function () {
  var NAV = [
    ["index.html", "ホーム", "HOME", "", "home"],
    ["schedule.html", "スケジュール", "SCHEDULE", "TRAVEL", "cal"],
    ["checklist.html", "準備リスト", "CHECKLIST", "TRAVEL", "check"],
    ["packing.html", "持ち物", "PACKING", "TRAVEL", "bag"],
    ["hongkong.html", "香港基本情報", "HONG KONG BASICS", "TRAVEL", "info"],
    ["city.html", "市街地観光", "CITY SIGHTSEEING", "TRAVEL", "city"],
    ["access.html", "空港アクセス", "AIRPORT ACCESS", "TRAVEL", "plane"],
    ["hotel.html", "ハリウッドホテル", "HOTEL", "DISNEYLAND", "bed"],
    ["park.html", "パーク情報", "PARK INFO", "DISNEYLAND", "castle"],
    ["magicaccess.html", "年パス（マジックアクセス）", "MAGIC ACCESS", "DISNEYLAND", "ticket"],
    ["attractions.html", "アトラクション", "ATTRACTIONS", "DISNEYLAND", "star"],
    ["shows.html", "ショー・パレード", "SHOWS & PARADES", "DISNEYLAND", "spark", "soon"],
    ["greeting.html", "キャラクター・グリーティング", "GREETINGS", "DISNEYLAND", "heart"],
    ["map.html", "パークマップ", "PARK MAP", "DISNEYLAND", "map"],
    ["budget.html", "費用", "BUDGET", "OTHERS", "yen"],
    ["history.html", "更新履歴", "HISTORY", "OTHERS", "clock"]
  ];
  var ICON = {
    home: "M3 11l9-7 9 7M5.5 9.5V20h13V9.5M10 20v-5h4v5",
    cal: "M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4M8 14h2M14 14h2M8 17h2",
    check: "M10 6.5h10M10 12h10M10 17.5h10M3.8 6.5l1.6 1.6L8 5.4M3.8 12l1.6 1.6L8 10.9M3.8 17.5l1.6 1.6L8 16.4",
    bag: "M4.5 8h15v12h-15zM9 8V5h6v3M9 11.5v5M15 11.5v5",
    info: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 10.5v6.5M12 7.2v.6",
    city: "M3 20h18M5 20v-9h4v9M9 20V4.5h6V20M15 20v-7h4v7M11.5 8h1M11.5 11h1M11.5 14h1",
    plane: "M21 4L3 11l7 2.8L13 21zM10 13.8L21 4",
    bed: "M3 18.5V6.5M3 14h18v4.5M21 14v-2.5a3 3 0 0 0-3-3h-7V14M6.5 10.2a1.6 1.6 0 1 0 .01 0",
    castle: "M4 20v-8.5h3V8.3l1.5-2.8L10 8.3v3.2h4V8.3l1.5-2.8L17 8.3v3.2h3V20zM10 20v-3.5a2 2 0 0 1 4 0V20M15.5 5.5V3",
    ticket: "M3 7h18v3.2a1.8 1.8 0 0 0 0 3.6V17H3v-3.2a1.8 1.8 0 0 0 0-3.6zM15 7v2M15 11v2M15 15v2",
    star: "M12 3.5l2.5 5.4 5.8.7-4.3 4 1.2 5.8L12 16.5l-5.2 2.9 1.2-5.8-4.3-4 5.8-.7z",
    spark: "M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2",
    heart: "M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z",
    map: "M3 6.5l6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20",
    yen: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8.8 7.5L12 12l3.2-4.5M12 12v5.5M9 12.8h6M9 15.5h6",
    clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5.2l3.3 2"
  };
  var icon = function (n) {
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[n[4]] + '"/></svg>';
  };
  var soon = function (n) { return n[5] === "soon" ? '<span class="soon-tag">SOON</span>' : ""; };
  var GROUPS = ["TRAVEL", "DISNEYLAND", "OTHERS"];
  // ヘッダーに常に出す近道（PC幅のみ表示）
  var QUICK = ["schedule.html", "checklist.html", "park.html", "map.html"];
  var UPDATED = "2026-12-09";

  var file = location.pathname.split("/").pop() || "index.html";
  var cur = NAV.findIndex(function (n) { return n[0] === file; });
  if (cur < 0) cur = 0;
  var ac = function (n) { return n[0] === NAV[cur][0] ? ' aria-current="page"' : ""; };
  var byFile = function (f) { return NAV.filter(function (n) { return n[0] === f; })[0]; };

  // ヘッダー
  var quick = QUICK.map(function (f) { var n = byFile(f); return '<a href="' + f + '"' + ac(n) + ">" + n[1] + "</a>"; }).join("");
  var header =
    '<header class="site-header">' +
    '<button class="menu-btn" type="button" aria-label="メニューを開く" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>' +
    '<a class="brand" href="index.html" aria-label="ホーム">HONG KONG 2027</a>' +
    '<nav class="head-links" aria-label="主なページ">' + quick + "</nav>" +
    "</header>";

  // サイドバー（ヘッダーの外に置く）。ジャンルごとに見出しを付ける
  var link = function (n) {
    return '<li><a href="' + n[0] + '"' + ac(n) + ">" + icon(n) +
      '<span><span class="ja">' + n[1] + soon(n) + '</span><span class="en">' + n[2] + "</span></span></a></li>";
  };
  var items = link(NAV[0]) + GROUPS.map(function (g) {
    return '<li class="grp">' + g + "</li>" + NAV.filter(function (n) { return n[3] === g; }).map(link).join("");
  }).join("");
  var drawer =
    '<div class="scrim" hidden></div>' +
    '<aside class="drawer" id="drawer" aria-label="メニュー" aria-hidden="true">' +
    '<div class="d-head"><div class="en">MENU</div><div class="ja">もくじ</div></div>' +
    "<nav><ol>" + items + "</ol></nav>" +
    '<button class="close-btn" type="button">✕ 閉じる</button>' +
    "</aside>";

  document.body.insertAdjacentHTML("afterbegin", header + drawer);

  var btn = document.querySelector(".menu-btn");
  var scrim = document.querySelector(".scrim");
  var dr = document.getElementById("drawer");
  function setOpen(open) {
    document.body.classList.toggle("drawer-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    dr.setAttribute("aria-hidden", !open);
    scrim.hidden = false;
  }
  btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("drawer-open")); });
  scrim.addEventListener("click", function () { setOpen(false); });
  dr.querySelector(".close-btn").addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  // もくじ（全ページ共通。英語表記だけを中央に小さく、ジャンルごと）とフッター
  var main = document.querySelector("main");
  if (main) {
    var tl = function (n) { return '<li><a href="' + n[0] + '"' + ac(n) + ' title="' + n[1] + '">' + n[2] + soon(n) + "</a></li>"; };
    var toc = '<nav class="toc" aria-label="もくじ"><div class="toc-head">CONTENTS</div><ol>' + tl(NAV[0]) + "</ol>" +
      GROUPS.map(function (g) {
        return '<div class="toc-grp">' + g + "</div><ol>" + NAV.filter(function (n) { return n[3] === g; }).map(tl).join("") + "</ol>";
      }).join("") + "</nav>";
    main.insertAdjacentHTML("afterend", toc +
      '<footer class="site-foot">最終更新：' + UPDATED + '<br>個人用の非公式まとめです。料金・営業時間などは変わることがあるので、最新の情報は各公式サイトで確認してください。</footer>');
  }

  // もくじ・メニューから移動したら、行き先のページは必ず一番上から表示する
  // （ブラウザがスクロール位置を覚えていても上書きする。今いるページなら一番上へ戻す）
  document.querySelectorAll(".toc a, .drawer a, .site-header a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href");
      var here = location.pathname.split("/").pop() || "index.html";
      if (href === here) { e.preventDefault(); setOpen(false); window.scrollTo(0, 0); return; }
      try { sessionStorage.setItem("hk2027:top", "1"); } catch (err) {}
    });
  });
  function goTop() {
    try { if (sessionStorage.getItem("hk2027:top")) { sessionStorage.removeItem("hk2027:top"); window.scrollTo(0, 0); } } catch (err) {}
  }
  goTop();
  window.addEventListener("pageshow", goTop);

  // チェック状態を端末に保存（data-store="準備リスト名"）
  document.querySelectorAll("[data-store]").forEach(function (list) {
    var key = "hk2027:" + list.getAttribute("data-store");
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    var boxes = list.querySelectorAll('input[type="checkbox"]');
    var bar = document.querySelector('[data-progress="' + list.getAttribute("data-store") + '"]');
    function refresh() {
      var done = 0;
      boxes.forEach(function (b) { b.closest("li").classList.toggle("done", b.checked); if (b.checked) done++; });
      if (bar) {
        bar.querySelector("i").style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
        bar.parentNode.querySelector(".num").textContent = done + " / " + boxes.length;
      }
    }
    boxes.forEach(function (b) {
      b.checked = !!saved[b.name];
      b.addEventListener("change", function () {
        saved[b.name] = b.checked;
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
        refresh();
      });
    });
    refresh();
  });
})();
