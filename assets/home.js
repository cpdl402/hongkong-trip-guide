/* ホーム：昼夜で城を切り替え、STATUS（出発前 → DAY0〜DAY5）と天気を表示する。
   確認用：?date=2027-03-05 で日付を、?night=1 / ?night=0 で昼夜を強制できる。 */
(function () {
  var q = new URLSearchParams(location.search);
  var now = new Date();
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var ymd = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  var today = q.get("date") || ymd(now);
  var md = function (s) { return +s.slice(5, 7) + "/" + +s.slice(8, 10); };

  // 昼と夜（18時〜6時は夜）
  var h = now.getHours();
  var night = q.has("night") ? q.get("night") === "1" : (h >= 18 || h < 6);
  if (night) {
    document.getElementById("hero").classList.add("night");
    document.getElementById("castle").src = "assets/castle-night.svg";
  }

  // STATUS（いまの段階）
  var days = TRIP.days;
  var idx = -1;
  days.forEach(function (d, i) { if (d.date === today) idx = i; });
  var phase = today < TRIP.depart ? "prep" : idx >= 0 ? "trip" : "after";

  var steps = ['<li class="' + (phase === "prep" ? "on" : "done") + '">出発前</li>'].concat(days.map(function (d, i) {
    var c = phase === "trip" && i === idx ? "on" : (phase === "after" || (phase === "trip" && i < idx)) ? "done" : "";
    return '<li class="' + c + '">' + d.key + "<small>" + md(d.date) + "</small></li>";
  }));
  document.getElementById("steps").innerHTML = steps.join("");

  var body = document.getElementById("status-body");
  if (phase === "prep") {
    var n = Math.round((new Date(TRIP.depart + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
    body.innerHTML = '<p class="count">出発まであと<b>' + n + "</b>日</p>" + '<div class="st-ttl">次にやること</div>';
    body.appendChild(document.getElementById("todo").content.cloneNode(true));
  } else if (phase === "trip") {
    var d = days[idx];
    body.innerHTML = '<p class="today"><span class="k">' + d.key + "</span>" + md(d.date) + "（" + d.wd + "）<strong>" + d.title + "</strong></p>" +
      (d.park ? '<div class="park-hours">パーク ' + d.park + "</div>" : "") +
      '<ol class="today-list">' + d.items.map(function (it) { return '<li><span class="t">' + it[0] + "</span><span>" + it[1] + "</span></li>"; }).join("") + "</ol>" +
      '<a class="more" href="schedule.html#' + d.key + '">スケジュールを見る →</a>';
  } else {
    body.innerHTML = '<p class="today"><strong>おかえりなさい！</strong>楽しい旅行でしたか？</p>';
  }

  // 天気（香港天文台の9日間予報。ブラウザから直接読める）
  var WX = {
    50: ["☀️", "晴れ"], 51: ["🌤️", "晴れ時々曇り"], 52: ["⛅", "晴れ間あり"], 53: ["🌦️", "晴れ・にわか雨"], 54: ["🌦️", "晴れ間・にわか雨"],
    60: ["☁️", "曇り"], 61: ["☁️", "曇り"], 62: ["🌧️", "小雨"], 63: ["🌧️", "雨"], 64: ["🌧️", "大雨"], 65: ["⛈️", "雷雨"],
    80: ["💨", "風が強い"], 81: ["🌤️", "乾燥"], 82: ["💧", "蒸し暑い"], 83: ["🌫️", "霧"], 84: ["🌫️", "もや"], 85: ["🌫️", "かすみ"],
    90: ["🌡️", "暑い"], 91: ["🌤️", "暖かい"], 92: ["🍃", "涼しい"], 93: ["❄️", "寒い"]
  };
  var PSR = { "High": "高い", "Medium High": "やや高い", "Medium": "ふつう", "Medium Low": "やや低い", "Low": "低い" };
  var WD = ["日", "月", "火", "水", "木", "金", "土"];
  var wx = document.getElementById("wx");
  fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=en")
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var tripDates = days.map(function (d) { return d.date.replace(/-/g, ""); });
      wx.innerHTML = '<div class="wx-row">' + j.weatherForecast.map(function (f) {
        var s = f.forecastDate, iso = s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8);
        var w = WX[f.ForecastIcon] || ["", ""];
        var trip = tripDates.indexOf(s) >= 0;
        return '<div class="wx-day' + (trip ? " trip" : "") + '"><div class="dt">' + md(iso) + "<small>" + WD[new Date(iso + "T00:00:00").getDay()] + "</small></div>" +
          '<div class="ic">' + w[0] + '</div><div class="lb">' + w[1] + "</div>" +
          '<div class="tp">' + f.forecastMintemp.value + "–" + f.forecastMaxtemp.value + "℃</div>" +
          '<div class="rn">雨 ' + (PSR[f.PSR] || f.PSR) + "</div>" + (trip ? '<div class="tr">旅行中</div>' : "") + "</div>";
      }).join("") + "</div>";
    })
    .catch(function () {
      wx.innerHTML = '<p class="small-note">予報を読み込めませんでした。<a href="https://www.hko.gov.hk/en/wxinfo/currwx/fnd.htm" target="_blank" rel="noopener">香港天文台のサイト</a>で確認してください。</p>';
    });
})();
