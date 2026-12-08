/* 昼と夜でページ全体の配色を切り替える（18時〜6時は夜）。ちらつかないよう <head> で読み込む。
   確認用：?night=1 / ?night=0 で強制できる。 */
(function () {
  var q = new URLSearchParams(location.search), h = new Date().getHours();
  var night = q.has("night") ? q.get("night") === "1" : (h >= 18 || h < 6);
  if (!night) return;
  document.documentElement.classList.add("night");
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", "#1C1F45");
  // 城・スカイライン・ホテルの絵を夜版に
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('img[src$="castle.svg"], img[src$="skyline.svg"], img[src$="hotel.svg"]').forEach(function (i) {
      i.src = i.getAttribute("src").replace(/(castle|skyline|hotel)\.svg$/, "$1-night.svg");
    });
  });
})();
