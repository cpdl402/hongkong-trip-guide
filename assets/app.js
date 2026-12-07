/* 共通部品：ヘッダー・サイドバー・ページ送り・フッター・チェック状態の保存。
   メニューの並びはこの NAV だけで管理する（ページを増やしたらここに1行追加）。 */
(function () {
  var NAV = [
    ["index.html", "ホーム", "HOME"],
    ["schedule.html", "日程表", "ITINERARY", "soon"],
    ["checklist.html", "準備リスト", "CHECKLIST"],
    ["packing.html", "持ち物", "PACKING", "soon"],
    ["hongkong.html", "香港について", "ABOUT HONG KONG"],
    ["hotel.html", "ハリウッドホテル", "HOTEL"],
    ["park.html", "ディズニーランド", "DISNEYLAND"],
    ["access.html", "空港アクセス", "ACCESS"],
    ["budget.html", "費用", "BUDGET"],
    ["history.html", "更新履歴", "HISTORY"]
  ];
  // 4番目に "soon" を付けたページはメニュー・もくじに SOON の印が付く（ページ側は Coming soon 表示）
  var soon = function (n) { return n[3] === "soon" ? '<span class="soon-tag">SOON</span>' : ""; };
  // ヘッダーに常に出す近道（PC幅のみ表示）
  var QUICK = ["schedule.html", "checklist.html", "hotel.html", "park.html"];
  var UPDATED = "2026-12-07";

  var file = location.pathname.split("/").pop() || "index.html";
  var cur = NAV.findIndex(function (n) { return n[0] === file; });
  if (cur < 0) cur = 0;
  var ac = function (i) { return i === cur ? ' aria-current="page"' : ""; };

  // ヘッダー
  var quick = QUICK.map(function (f) {
    var i = NAV.findIndex(function (n) { return n[0] === f; });
    return '<a href="' + f + '"' + ac(i) + ">" + NAV[i][1] + "</a>";
  }).join("");
  var header =
    '<header class="site-header">' +
    '<button class="menu-btn" type="button" aria-label="メニューを開く" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>' +
    '<a class="brand" href="index.html" aria-label="ホーム">HONG KONG 2027</a>' +
    '<nav class="head-links" aria-label="主なページ">' + quick + "</nav>" +
    "</header>";

  // サイドバー（ヘッダーの外に置く）
  var items = NAV.map(function (n, i) {
    return '<li><a href="' + n[0] + '"' + ac(i) + '><span class="no">' + (i === 0 ? "—" : String(i).padStart(2, "0")) +
      '</span><span><span class="ja">' + n[1] + soon(n) + '</span><span class="en">' + n[2] + "</span></span></a></li>";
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

  // もくじ（全ページ共通。小さい文字で縦に並べる）とフッター
  var main = document.querySelector("main");
  if (main) {
    var toc = '<nav class="toc" aria-label="もくじ"><div class="toc-head">CONTENTS</div><ol>' +
      NAV.map(function (n, i) {
        return '<li><a href="' + n[0] + '"' + ac(i) + ' title="' + n[1] + '">' + n[2] + soon(n) + "</a></li>";
      }).join("") + "</ol></nav>";
    main.insertAdjacentHTML("afterend", toc +
      '<footer class="site-foot">最終更新：' + UPDATED + '<br>個人用の非公式まとめです。料金・営業時間などは変わることがあるので、最新の情報は各公式サイトで確認してください。</footer>');
  }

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

  // 出発までの日数（data-depart="YYYY-MM-DD" が入っていれば表示）
  var cd = document.querySelector("[data-depart]");
  if (cd && cd.getAttribute("data-depart")) {
    var d = new Date(cd.getAttribute("data-depart") + "T00:00:00");
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var n = Math.round((d - t) / 86400000);
    cd.innerHTML = n > 0 ? "出発まであと<b>" + n + "</b>日" : n === 0 ? "<b>今日</b>出発！" : "旅行中・旅行後";
    cd.hidden = false;
  }
})();
