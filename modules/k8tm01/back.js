/* team-1 — json.data uyelerini kartlara cevirir.
   item: { name, role: {tr,en}, bio: {tr,en}, img }
   Dengeli izgara (v1.1.0): masaustu en cok `desing.size` sutun (varsayilan 4); son satirda tek uye
   tek kalacaksa bir sutun azalir (5 → 3+2, 9 → 3+3+3); eksik/tek satir ortalanir (justify-content:center).
   Sutun sayaci sunucuda hesaplanir (tm1Sutun) ve --tm1-cD/--tm1-cT degiskenleri basilir;
   dar ekranlarda CSS var(--tm1-cT)/1'e cevirir. */
function tm1Sutun(n, en) {
  if (n <= en) {
    return en;
  }
  for (var c = en; c >= Math.max(2, en - 1); c--) {
    if (n % c !== 1) {
      return c;
    }
  }
  return en;
}

function teamLang(val, lang) {
  if (val == null) {
    return "";
  }
  if (typeof val === "object") {
    return val[lang] || val.tr || "";
  }
  return String(val);
}

var enSutun = parseInt(json.desing && json.desing.size != null ? json.desing.size : 4, 10);
if (!isFinite(enSutun) || enSutun < 1) {
  enSutun = 4;
}

var backhtml = "";
if (json.data && json.data.length) {
  for (var ti = 0; ti < json.data.length; ti++) {
    var item = json.data[ti];
    var name = teamLang(item.name, json.lang);
    if (!name) {
      continue;
    }
    var role = teamLang(item.role, json.lang);
    var bio = teamLang(item.bio, json.lang);
    var avatarHtml = item.img
      ? '<img src="/img/' + json.id + "/" + item.img + '" alt="' + name + '" loading="lazy" />'
      : '<span class="material-symbols-outlined" aria-hidden="true">person</span>';

    backhtml +=
      '<div class="modulex-team-card" style="animation-delay:' + (ti * 0.08) + 's">' +
      '<div class="modulex-team-avatar">' + avatarHtml + "</div>" +
      '<h3 class="modulex-team-name">' + name + "</h3>" +
      (role ? '<div class="modulex-team-role">' + role + "</div>" : "") +
      (bio ? '<p class="modulex-team-bio">' + bio + "</p>" : "") +
      "</div>";
  }
}
var uyeSayisi = backhtml.split('class="modulex-team-card"').length - 1;
html = html.replace(/{{html}}/g, backhtml);
var tm1GridStyle = "--tm1-cD:" + tm1Sutun(uyeSayisi, enSutun) + ";--tm1-cT:" + tm1Sutun(uyeSayisi, Math.min(enSutun, 3));
html = html.replace(/{{tm1GridStyle}}/g, tm1GridStyle);
