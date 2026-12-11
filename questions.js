(function () {
  "use strict";
  var Q = [
    { name: "Təxmin", type: "Təxmin", items: [
      ["1 plastik butulkanın təbiətdə yoxa çıxması üçün neçə il lazımdır?", "450 il"],
      ["Nil çayı neçə ölkədən keçir?", "11"],
      ["Yetkin insanın bədənində təxminən neçə sümük var?", "206"],
      ["Azərbaycanda neçə rayon var?", "66"],
      ["İşıq Günəşdən Yer kürəsinə təxminən neçə dəqiqəyə çatır?", "8 d 20 s"],
      ["Bir sutkada neçə saniyə var?", "86 400"],
      ["Dünyanın ən böyük heyvanı sayılan mavi balinanın uzunluğu neçə metrə çata bilər?", "30 metr"],
      ["Tarixdə qeydə alınmış ən uzunboylu insanın boyu nə qədər olub?", "2 m 72 sm"],
      ["Yer kürəsinin yaşı təxminən neçə milyard ildir?", "4.54 milyard il"],
      ["Quba Olimpia İdman Kompleksinin ərazisi neçə hektardır?", "14 ha"]] },
    { name: "Əlaqə", type: "Əlaqə", items: [
      ["Endrü Cekson çox vaxt öz emosiyalarına sahib ola bilmir və vulqar ifadələr işlədirdi. Buna görə də Endrüya vida mərasimində İKS-i otaqdan çıxarmağa məcbur olmuşdular. Başqa bir mənbədə isə Jako adlı İKS-in isə 400-ə yaxın sözü yadda saxlaması qeyd edilir. İKS-i bir sözlə yazın.", "Tutuquşu", "Endrü Ceksonun vida mərasimində tutuquşu vulqar ifadələri təkrar etdiyinə görə onu otaqdan çıxarmışdılar. Jako adlı tutuquşu isə 400-ə yaxın sözü yaddaşında saxladığına görə Ginnesin rekordlar kitabına düşüb."],
      ["Asterix və Obeliks haqqında olan filmdə İKS Teleqrafiks adını daşıyır. Ən məşhur İKS-lərdən sayılan Şer Ami 1918-ci ildə mühasirədə olan 194 şəxsin həyatını xilas etmişdi. İKS-i iki sözlə yazın.", "Poçt göyərçini", "Teleqraf kimi sürətli mesaj çatdırmağı ona bu adı vermişdi. 1918-ci ildə isə Cher Ami adlı göyərçin gözünü və ayağını itirməsinə baxmayaraq 25 mil yolu qət edərək əsgərlərin həyatını xilas edə bilmişdi."],
      ["Spartak əsərinin personajı Metrobi Furina meşəsində qladiatorların üsyan planlarını öyrəndikdən sonra özünü onlarla müqayisə edir.", "Qazlar", "Qazlar Romanı xilas etdi, indi isə bu Metrobiyə həvalə olunub."],
      ["Karikaturaların birində həyat labirintinə atılan körpəni görmək olar. Karikaturada labirintin sonunda körpəni Əzrayıl gözləyir. Siz isə körpəni atanı tapacaqsız.", "Leylək"],
      ["Şəkildə gördüyünüz tərzdə paltolar aşağı hissəsinin quruluşuna görə bəzən ALFA da adlandırılır. Digər şəkil isə uşaqlar üçün nəzərdə tutulmuş tapmaca növüdür. Tapmaca yaradılarkən mebellərdə də istifadə olunan \"ALFA\" üsulundan ilhamlanılmışdı. \"ALFA\"nın yaranması haqda bir əfsanədə \"əjdahanın ağzından xilas olan zaman alınan zədə\" sözləri də xatırlanır. \"ALFA\"nı eyni hərflə başlayan iki sözlə yazın.", "Qaranquş quyruğu", "Əliağa Kürçaylı yazın gəlişi ilə xoş səslərin ətrafa yayılmasından danışarkən, onların teleqraf tellərində düzülməsini xətlər üzərindəki notlara bənzədirdi.", "Şəkillər lazımdır"]] },
    { name: "Xəzinə", type: "Xəzinə", treasure: true, answer: "Yelpik", items: [
      ["Qədim Çində, etik qaydalara görə at və ya digər nəqliyyat ilə gedən şəxslər piyada gedən dostları ilə salamlaşmaq üçün miniklərindən düşməli idilər. Bəzi piyadalar yola çıxarkən dostlarını çətinə salmamaq üçün özləri ilə BUNU götürürdülər. 1827-ci ilin aprelində Əlcəzair hakimi Hüseyn Dey, hüzuruna gəlmiş fransız səfiri BUNUNLA vurmuşdu."],
      ["Bir azərbaycanlı rəssamın rəsmində 4 qız təsvir olunub. Onlardan biri çıraq, digəri dolça, üçüncü isə səməni, 4-cü qız isə BUNU tutub. Ötən əsrdə BUNDAN bəzən qadın rolu oynayan aktyorlar da istifadə edirdilər."],
      ["Bir məqalədə yazılır ki, 14-cü Lüdovik BUNU gizli baxışların ünsiyyət vasitəsi adlandırmışdı. Şərq nağıllarında bəzən sehrli çubuğu əvəz edən BUNDAN orta əsr səyahətçiləri xəritə kimi də istifadə edirdilər."],
      ["Yapon Noh teatrında bu predmetin adətən 3 növü istifadə edilir. Bunlardan birincisi çinli personajların istifadə etdikləri dəyirmi, yığılmayan və bükülməyən, ikincisi yaponlar tərəfindən icad edilmiş asanlıqla açılıb qatlanan, üçüncüsü isə məişətdə istifadə olunanıdır."],
      ["Yaponiyada \"Fukusima\" stansiyasında baş vermiş qəzadan sonra isti keçən yay fəsli ərzində şirkətlər elektrik enerjisinə qənaət etməyə başlandığından işçilər tərəfindən BUNLARDAN istifadə yenidən artmışdı. Bir məqalədə isə BU yapon xanımlarının maskası adlandırılır."]] },
    { name: "Müzayidə", type: "Məntiq", items: [
      ["1945-ci ildə Berlin əməliyyatı zamanı düşmənlə üzbəüz dayanan alman hərbi birləşmələrinin komandirləri əsgərlərdən ALFA-ları almışdılar. Hər birimizin şahidlik etdiyi Vətən müharibəsi və ondan sonrakı lokal əməliyyatlarda erməni terrorçu qruplaşmaları da bunlardan tez-tez istifadə etmişdir. Bu nə idi?", "Ağ dəsmal, ağ bayraq"],
      ["Nəhayət ki, 6-sı da bir yerə yığıldılar, onlar bir məqsəd üçün yığılmışdılar. Əslində hər şeyi ailənin başçısı başladı, mehriban komanda zamanla toplandı. Məqsədlərinə isə yalnız 6-cı onlara qoşulandan sonra çatdılar. Baxmayaraq ki, komandanın son 3 üzvü bir-birilərini heç sevmirlər, amma bu iş üçün güclərini birləşdirdilər. Hadisələrin harda baş verdiyini iki sözlə deyin.", "Turpun nağılı", "Baba, nənə, nəvə, toplan, məstan və siçan."],
      ["Məşhur basketbolçu Yao Ming öz iri cüssəsinə görə müdafiədə inamlı təsir göstərirdi. Bir dəqiqədən sonra azarkeşlər tərəfindən ona qoyulan ləqəbi cavab kartınıza yazın.", "Böyük Çin Səddi"],
      ["Karl Marks ölümündən öncə demişdir: “İKS həyatı boyu kifayət qədər danışmayan axmaqlar üçündür”. Maraqlıdır ki, az öncə eşitdiyiniz sitat Karl Marksın İKS-i hesab olunur. İKS-i eyni hərflə başlayan iki sözlə cavab kartınıza yazın.", "Son sözlər"],
      ["Rauf Zeyninin 12 yaşında olarkən, Ağdam toylarından birində eşitdiyi onun çox diqqətini çəkir. Sonradan o yazır: “İlkin araşdırılmalardan belə məlum oldu ki, 1801-ci ildə Şəki, 1804-cü ildə Şirvan və 1805-ci ildə də Qarabağ xanlıqları zorla Rus imperiyasının tərkibinə qatılmışlar.” Bir dəqiqə sonra, onun uşaq ikən eşitdiyini iki sözlə cavab kartınıza yazın.", "Qarabağ şikəstəsi"]] },
    { name: "İtki", type: "İntuitsiya", items: [
      ["Keçmişdə hesab edirdilər ki, o, oxşarları üzərində ağalıq edir, hətta onun latın dilindəki adı dilimizə “gücə malik olan” kimi tərcümə olunur. Qədim Romada onun mövqeyindən insan həyatı da asılı idi. Ona qəsd isə bəzi hallarda dövlətə xəyanət kimi qiymətləndirilirdi və cəzalandırılırdı. Ümid edirəm ki, cavab artıq masanızdadır. Söhbət nədən gedir?", "Baş barmaq"],
      ["Qodfrid Hiqqins iddia edir ki, bu söz kelt dilində “allah” mənasını verən “Abar” və ya “Abra” sözündən yaranıb. Başqa bir mövqeyə əsasən bu söz yəhudi dilində “abreq əs habra”, yəni hətta ölüm vaxtı düşməninə ildırım saç ifadəsindən törəyib. Siz isə bu sehrli sözü deyin.", "Abrakadabra"],
      ["Rejissor Arif Babayev tərəfindən 1975-ci ildə ekranlaşdırılmış lirik kinokomediya filmində bu məhsulun tumsuz versiyasını hazırlamağa çalışırlar. Siz isə bu məhsulun vətəninin hansı rayonumuz olduğunu qeyd edəcəksiz.", "Quba", "Tələ sual."],
      ["“Kişi sözü” filmində sevdiyi qızı BURA çağıran personaj sevgisinin öldüyünü deyir. İngilis dilində BURANI adlandırmaq üçün istifadə olunan söz qədim yunan dilindəki “yatmaq yeri” sözündən yaranıb. BURANI bir sözlə yazın.", "Məzarlıq"],
      ["İsa Muğanna Səməd Vurğunun ölümündən sonra anasına göndərdiyi məktubu sanki BUNUNLA yazdığını deyir. Şair Petro Metastasio saxta BUNU sadəcə duzlu su adlandırır. BUNU iki qısa sözlə yazın.", "Göz yaşı"]] },
    { name: "Nizam", type: "Nizam", items: [
      ["Filosof Endrü Veyn qeyd edir ki, fəlsəfəyə yeni başlayanlarda X adətən yaxşı və pis arasındakı fərqi müəyyənləşdirmək üçün olur. Siz də az əvvəl X-i eşitdiniz. X-i iki sözlə yazın.", "Birinci sual"],
      ["Bir jurnalda məşhurlarla edilən İKS «müasir avtoqraf» adlandırılır. İKS-ə aid çubuqların uzunluğu adətən 125 santimetrdən çox olmur. İKS-i xarici mənşəli bir sözlə yazın.", "Selfi"],
      ["Bir filmimizdəki onun roluna seçim haqqında başqa bir versiya deyilsə də düzgünü odur ki, bir gün Həsən Seyidbəyli bağda işləyən işçilərin maaşını verməyə gedərkən tində durub meyxana deyən uşaqlar Həsən Seyidbəylinin marağını çəkir və uşaqlardan birini rola seçir. Əvvəlki cümlədə bir sözdə bir neçə hərf buraxılıb, buraxılmış hərfləri bərpa edib sözü tam şəkildə cavab kartlarına yazın.", "Makedon"],
      ["Keçən əsrin 90-cı illərində İtaliyada çirkli pulların yuyulması məqsədilə keçirilmiş korrupsiya əməliyyatı tarixə BU adla keçmişdi. “Ümumdünya Səhiyyə Təşkilatı”nın 2020-ci ilin mart ayından etibarən Azərbaycanda həyata keçirdiyi kampaniya da BU adı daşıyırdı. BUNU birinci növ təyini söz birləşməsi ilə yazın.", "Təmiz əllər"],
      ["Diqqət! Sonuncu sual! Amerikalı yazıçı və elmi ideyaların təbliğatçısı Con Brokman 20 il davam edən intellektual layihəsini qeyri-adi bir sualla yekunlaşdırmaq qərarına gəlir. 2018-ci ildə dünyanın 250-dən çox tanınmış alim, yazıçısı və mütəfəkkirindən özlərinin ən vacib, onları xatırladacaq sualını soruşan və bu təşəbbüslə 20 illik layihəsini yekunlaşdıran Con Brokmanın sualı hansı idi.", "Sonuncu sual nədir?"]] },
    { name: "Əlavə sual", type: "Əlavə", items: [
      ["Bir əsərdə Marsa tədqiqata yollanan raketə məhdud sayda yer olması ilə əlaqədar seçim zamanı alimlərdən İKS ixtisasa sahib olanlara üstünlük verilir. Bir ekspertin dediyinə görə artıq əmək bazarında insanlarda İKS ixtisasa sahib olmaq zəruriləşib. Əvvəlki cümlələrdə İKS-lə əvəz olunmuş sözü yazın.", "Əlavə", "Sənəddəki qeyd: sayılma meyarı ikinci."]] }
  ];
  var PTS = [10, 8, 6, 4, 2];
  var tabsBox = document.getElementById("q-tabs"), list = document.getElementById("q-list"), cur = 0;
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function render() {
    var s = Q[cur];
    var h = '<p class="qmeta">Sual növü: <b>' + s.type + "</b> · " + s.items.length + " sual</p>";
    s.items.forEach(function (it, i) {
      var ans = s.treasure ? "" : it[1], note = s.treasure ? "" : it[2], flag = s.treasure ? "" : it[3];
      h += '<article class="qcard"><span class="num">' + (i + 1) + "</span><div class=\"qbody\"><p>" + esc(it[0]) + "</p>" +
        (s.treasure ? '<span class="pts">Düzgün cavab: ' + PTS[i] + " bal</span>" : "") +
        (flag ? '<span class="flag">' + flag + "</span>" : "") +
        (s.treasure ? "" : '<button class="reveal" type="button">Cavabı göstər</button><div class="ans" hidden><b>Cavab:</b> ' + esc(ans) + (note ? "<br><i>" + esc(note) + "</i>" : "") + "</div>") +
        "</div></article>";
    });
    if (s.treasure) h += '<article class="qcard final"><div class="qbody"><button class="reveal" type="button">Cavabı göstər</button><div class="ans" hidden><b>Beş sualın ümumi cavabı:</b> ' + s.answer + "</div></div></article>";
    list.innerHTML = h;
  }
  Q.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tab" + (i ? "" : " active"); b.textContent = s.name;
    b.onclick = function () { [].forEach.call(tabsBox.children, function (c) { c.classList.remove("active"); }); b.classList.add("active"); cur = i; render(); };
    tabsBox.appendChild(b);
  });
  list.addEventListener("click", function (e) {
    if (!e.target.classList.contains("reveal")) return;
    var a = e.target.nextElementSibling; a.hidden = !a.hidden;
    e.target.textContent = a.hidden ? "Cavabı göstər" : "Cavabı gizlət";
  });
  document.getElementById("q-all").onclick = function () {
    var btns = list.querySelectorAll(".reveal"), open = list.querySelector(".ans[hidden]") !== null;
    [].forEach.call(btns, function (b) { b.nextElementSibling.hidden = !open; b.textContent = open ? "Cavabı gizlət" : "Cavabı göstər"; });
    this.textContent = open ? "Bütün cavabları gizlət" : "Bütün cavabları göstər";
  };
  render();
})();
