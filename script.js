(function () {
  "use strict";
  var LOGO = "assets/logo-mark.jpg";
  var STAGES = [
    { id: "texmin", name: "Təxmin", q: 10, time: "20 san. / sual", max: 10,
      score: "10 sual × 1 bal",
      rules: ["Aparıcı 10 sualı ardıcıllıqla təqdim edir; hər sual üçün 20 saniyə.",
        "Hər sualdan sonra kartlar toplanır, növbəti sual yalnız bundan sonra səsləndirilir.",
        "Hər sual 1 baldır — düzgün cavaba ən yaxın təxmin xal qazanır.",
        "Bərabərlik olduqda eyni dərəcədə yaxın bütün komandalar 1 bal alır; düzgün cavabın hər iki tərəfindəki eyni məsafə də bərabər sayılır."] },
    { id: "elaqe", name: "Əlaqə", q: 5, time: "60 san. / sual + 20 san. kart", max: 10,
      score: "5 sual × 2 bal",
      rules: ["5 sual verilir; cavablar vahid məntiqi əlaqə yaradır.",
        "Əlaqənin ayrıca tapılmasına görə əlavə xal verilmir.",
        "Hər düzgün cavab 2 baldır; beş sual üzrə mərhələnin maksimum nəticəsi 10 baldır.",
        "5-ci sualdan sonra kartı doldurmaq üçün əlavə 20 saniyə verilir."] },
    { id: "xezine", name: "Xəzinə", q: 5, time: "60 san. / sual", max: 10,
      score: "10 / 8 / 6 / 4 / 2 bal",
      rules: ["5 sualın hamısı eyni cavaba aparır; hər komandanın yalnız bir cavab hüququ var.",
        "Komanda cavabını istənilən sualdan sonra təqdim edə bilər. Cavab təqdim edən komanda həmin mərhələdə ikinci cəhd edə bilməz.",
        "Düzgün cavab sualın sıra nömrəsinə görə qiymətləndirilir: 10, 8, 6, 4 və ya 2 bal.",
        "Sualın sıra nömrəsi artdıqca əvvəlki sualın balı qüvvədən düşür. Komanda cavabını daha gec təqdim edərsə, yalnız həmin anda qüvvədə olan balı qazanır.",
        "Cavab səhvdirsə, xal verilmir və komandanın cavab hüququ bitir. Cavab təqdim etməyən komandalar növbəti sualları dinləməyə davam edir.",
        "Əlavə 20 saniyəlik kart vaxtı yoxdur."] },
    { id: "muzayide", name: "Müzayidə", q: 5, time: "60 san. / sual + 20 san. kart", max: 30,
      score: "Düzgün cavab pilləsi: 2 / 4 / 6 / 8 / 10",
      rules: ["Hər komanda üçün düzgün cavablar ayrıca sayılır: 1-ci düzgün 2, 2-ci 4, 3-cü 6, 4-cü 8, 5-ci 10 xal.",
        "Pillə sualın nömrəsinə yox, komandanın düzgün cavab sayına görə müəyyən edilir.",
        "Səhv və ya cavabsız sual pilləni sıfırlamır — növbəti düzgün cavab növbəti pillə ilə qiymətləndirilir.",
        "Nümunə: komanda 1-ci suala düzgün, 2-ci suala səhv, 3-cü suala düzgün cavab verərsə, müvafiq olaraq 2, 0 və 4 xal qazanır. Əgər ilk düzgün cavabını 3-cü sualda verərsə, həmin cavab 2 xal, 4-cü sualdakı düzgün cavab 4 xal, 5-ci sualdakı düzgün cavab isə 6 xal qazandırır.",
        "Maksimum: 2 + 4 + 6 + 8 + 10 = 30 xal."] },
    { id: "itki", name: "İtki", q: 5, time: "60 san. / sual + 20 san. kart", max: 30,
      score: "5 sual × 6 bal",
      rules: ["Hər düzgün cavab 6 baldır (maksimum 30).",
        "Hər səhv cavab Nizam mərhələsində masada iştirak edəcək oyunçu sayını 1 nəfər azaldır.",
        "Cavablandırılmayan sual itki yaratmır — yalnız təqdim edilmiş səhv cavablar sayılır.",
        "5 səhv cavab olarsa komanda Nizam mərhələsində iştirak etmir, lakin əvvəlki xalları qalır.",
        "Nizam mərhələsində iştirak etməmək komandanın əvvəlki mərhələlərdə topladığı xallara təsir göstərmir; həmin xallar ümumi nəticədə saxlanılır.",
        "İştirakçı itkisi komandanın öz seçimi ilə müəyyən edilir. Təşkilatçı itirilən iştirakçıların adlarını və icazə verilən sayı qeydiyyata alır."] },
    { id: "nizam", name: "Nizam", q: 6, time: "60 san. / sual + 20 san. kart", max: 30,
      score: "6 sual × 3 bal + ən uzun ardıcıllıq × 2",
      rules: ["Hər düzgün cavab 3 baldır (maksimum əsas xal 18).",
        "Bonus: ən uzun ardıcıl düzgün cavablar seriyasının uzunluğu 2-yə vurulur. Yalnız bir ardıcıllıq sayılır.",
        "Səhv cavab ardıcıllığı kəsir. Cavablandırılmayan sual da ardıcıllığı kəsir. Bu hallardan sonra gələn düzgün cavablar yeni ardıcıllıq yaradır. Ardıcıllıq yalnız nömrəcə bir-birinin ardınca gələn və düzgün cavablandırılmış suallardan ibarət olur.",
        "Məsələn: 1-ci və 2-ci suallar düzgün, 3-cü sual səhv, 4-cü, 5-ci və 6-cı suallar düzgün cavablandırılıbsa, əsas xal 5 × 3 = 15 olur. Ən uzun ardıcıllıq 4-cü, 5-ci və 6-cı suallardan ibarət olduğuna görə bonus 3 × 2 = 6 bal təşkil edir. Yekun xal 15 + 6 = 21 bal olur.",
        "Altı sualın hamısı düzgün cavablandırıldıqda əsas xal 6 × 3 = 18, ən uzun ardıcıllıq bonusu 6 × 2 = 12 olur. Maksimum nəticə 30 baldır.",
        "Nizam mərhələsinə çıxan iştirakçı sayı İtki mərhələsində müəyyən edilmiş saydan artıq ola bilməz. Komanda həmin say daxilində ehtiyat oyunçu ilə əvəzləmə edə bilər."] }
  ];
  var TOTAL = STAGES.reduce(function (s, x) { return s + x.max; }, 0);

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function tabs(box, onPick) {
    STAGES.forEach(function (s, i) {
      var b = el("button", "tab", s.name);
      b.type = "button";
      b.addEventListener("click", function () {
        [].forEach.call(box.children, function (c) { c.classList.remove("active"); });
        b.classList.add("active");
        onPick(s);
      });
      box.appendChild(b);
      if (i === 0) b.classList.add("active");
    });
  }

  /* ---- Qaydalar ---- */
  var rulePanel = document.getElementById("rule-panel");
  function showRules(s) {
    rulePanel.innerHTML = "<h3>" + s.name + "</h3>" +
      '<div class="chips"><span class="chip">Sual sayı: <b>' + s.q + "</b></span>" +
      '<span class="chip">Vaxt: <b>' + s.time + "</b></span>" +
      '<span class="chip">Maks. xal: <b>' + s.max + "</b></span></div><ul>" +
      s.rules.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
  }
  tabs(document.getElementById("rule-tabs"), showRules);
  showRules(STAGES[0]);

  /* ---- Cavab kartları ---- */
  var cardsBox = document.getElementById("cards");
  var teamInput = document.getElementById("team-name");

  function teamLine() {
    var v = teamInput.value.trim();
    return '<span class="team-line js-team">' + (v ? esc(v) : "") + "</span>";
  }
  function esc(t) {
    return t.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function card(s, title, sub, rowsHtml, foot, big) {
    return '<article class="card' + (big ? " big" : "") + '" data-stage="' + s.id + '">' +
      '<div class="card-head"><img src="' + LOGO + '" alt=""><div><h4>' + title +
      "</h4><small>" + sub + "</small></div></div>" +
      '<div class="card-meta"><span>Komanda: ' + teamLine() + "</span></div>" +
      '<div class="rows">' + rowsHtml + "</div>" +
      '<div class="card-foot">' + foot + "</div></article>";
  }
  function row(n, hint) {
    return '<div class="row"><span class="num">' + n + '</span><input class="line" type="text" aria-label="Cavab ' + n + '">' +
      (hint ? '<span class="pts">' + hint + "</span>" : "") + "</div>";
  }
  function build(s) {
    var h = "", i;
    if (s.id === "texmin") {
      for (i = 1; i <= s.q; i++)
        h += card(s, "Təxmin — sual " + i, "Cavab kartı · 20 saniyə", row(i, "rəqəm"),
          "Kart hər sualdan sonra toplanır.");
    } else if (s.id === "xezine") {
      var r = "";
      for (i = 0; i < 5; i++) r += row(i + 1, (10 - 2 * i) + " bal");
      h = card(s, "Xəzinə", "Cavab kartı · hüquq: 1 cavab",
        '<p style="margin:4px 0 8px;font-size:.9rem">Cavab verilən sual: ' +
        [1, 2, 3, 4, 5].map(function (n) { return "☐ " + n; }).join(" &nbsp; ") + "</p>" +
        row("✎", "") + '<p class="pts" style="margin:8px 0 0">Cavabı yalnız bir dəfə təqdim edin. Səhv cavabda hüquq bitir.</p>',
        "Düzgün cavab: 10 / 8 / 6 / 4 / 2 bal sualın nömrəsinə görə.", true);
    } else {
      var rows = "", hint = s.id === "elaqe" ? "2 bal" : s.id === "itki" ? "6 bal" : s.id === "nizam" ? "3 bal" : "";
      for (i = 1; i <= s.q; i++) rows += row(i, hint);
      h = card(s, s.name, "Cavab kartı · " + s.q + " sual", rows,
        "Düşünmə vaxtından sonra 20 saniyə ərzində kartı doldurun.", true);
    }
    return h;
  }
  function render(s, all) {
    var list = all ? STAGES : [s];
    cardsBox.innerHTML = list.map(build).join("");
  }
  var current = STAGES[0];
  tabs(document.getElementById("card-tabs"), function (s) { current = s; render(s); });
  render(current);

  teamInput.addEventListener("input", function () {
    var v = esc(teamInput.value.trim());
    [].forEach.call(document.querySelectorAll(".js-team"), function (n) { n.innerHTML = v; });
  });
  document.getElementById("print-one").addEventListener("click", function () {
    render(current); window.print();
  });
  document.getElementById("print-all").addEventListener("click", function () {
    render(current, true); window.print(); render(current);
  });

  /* ---- Xal cədvəli ---- */
  var body = document.getElementById("score-body");
  STAGES.forEach(function (s) {
    body.innerHTML += "<tr><td>" + s.name + "</td><td>" + s.score + "</td><td>" + s.max + "</td></tr>";
  });
  body.innerHTML += '<tr class="total"><td>Cəmi</td><td>Bütün mərhələlərin cəmi</td><td>' + TOTAL + "</td></tr>";
})();
