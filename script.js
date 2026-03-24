const students = [
  {rank:1, name:"رينة محمد عيسى عباس", code:"525070", class:"Junior (1)", score:79.5},
  {rank:2, name:"يوسف محمد سليم بركات", code:"525054", class:"Junior (1)", score:78.5},
  {rank:3, name:"عبدالله عمرو محمود أيوب", code:"525065", class:"Junior (1)", score:78.5},
  {rank:4, name:"محمد أحمد حسنين عثمان", code:"525081", class:"Junior (1)", score:77.5},
  {rank:5, name:"أحمد خالد عبدالعزيز", code:"525090", class:"Junior (2)", score:76.0},
  {rank:6, name:"سارة علي محمود", code:"525095", class:"Junior (2)", score:75.5},
  {rank:7, name:"محمود ياسر إبراهيم", code:"525100", class:"Junior (3)", score:74.0},
  {rank:8, name:"هند محمد فؤاد", code:"525110", class:"Junior (3)", score:73.5},
  {rank:9, name:"عمر حسن عبدالسلام", code:"525120", class:"Junior (4)", score:72.0},
  {rank:10, name:"مي أحمد عبدالعاطي", code:"525130", class:"Junior (4)", score:71.5},
  {rank:11, name:"هدير عادل رمضان محمود متولي", code:"525090", class:"Junior (1)", score:75.5},
{rank:12, name:"فاطمة هشام كمال الدين موسي ابراهيم", code:"525078", class:"Junior (1)", score:74.5},
{rank:13, name:"ملك احمد عبدالعزيز عبدالفتاح عنايه", code:"525081", class:"Junior (1)", score:74.5},
{rank:14, name:"يوسف ايمن نعيم تادرس يوسف", code:"525052", class:"Junior (1)", score:74.0},
{rank:15, name:"روان ناجي عبدالرحمن محمد الصعيدي", code:"525073", class:"Junior (1)", score:74.0},
{rank:16, name:"جومانه احمد محمد سيد رمضان", code:"525064", class:"Junior (1)", score:73.5},
{rank:17, name:"اروي ايمن احمد حماد علي", code:"525056", class:"Junior (1)", score:72.5},
{rank:18, name:"يوثام سمير نسيم بولس عبد السيد", code:"525050", class:"Junior (1)", score:72.0},
{rank:19, name:"حبيبه احمد محمد محمد عبيد", code:"525065", class:"Junior (1)", score:72.0},
{rank:20, name:"اسلام منصور عبدالحليم برين", code:"525009", class:"Junior (1)", score:70.5},
{rank:21, name:"رافائيل نادي فهيم سدراك غطاس", code:"525019", class:"Junior (1)", score:70.5},
{rank:22, name:"خديجه خالد احمد فرغلي احمد", code:"525068", class:"Junior (1)", score:70.0},
{rank:23, name:"احمد محمد احمد الصادق محمد زكي", code:"525006", class:"Junior (1)", score:69.5},
{rank:24, name:"سما احمد فايز احمد مهدي الكردي", code:"525077", class:"Junior (1)", score:69.0},
{rank:25, name:"اياد مصطفي ابراهيم محمود عبدالله", code:"525014", class:"Junior (1)", score:68.5},
{rank:26, name:"يوسف هيثم يوسف احمد الشاعر", code:"525055", class:"Junior (1)", score:68.5},
{rank:27, name:"بسنت احمد عبد المنعم عبد الواحد جنيدي", code:"525060", class:"Junior (1)", score:68.5},
{rank:28, name:"كرمه احمد ممدوح عبدالفتاح عثمان جبر", code:"525080", class:"Junior (1)", score:68.5},
{rank:29, name:"عمر محمد محمود محمد عطا", code:"525028", class:"Junior (1)", score:68.0},
{rank:30, name:"عبدالرحمن علي عيد هاشم علي", code:"525020", class:"Junior (1)", score:66.5},
{rank:31, name:"رحمه محمود محمد عبدالقادر احمد لاشين", code:"525069", class:"Junior (1)", score:66.5},
{rank:32, name:"آسر على احمد محمد على", code:"525008", class:"Junior (1)", score:65.5},
{rank:33, name:"عبدالرحمن محمد حامد السيد المليجي", code:"525022", class:"Junior (1)", score:65.5},
{rank:34, name:"عمر محمد كمال محمد مصطفي", code:"525027", class:"Junior (1)", score:65.5},
{rank:35, name:"احمد محجوب شعبان محمد القصاص", code:"525005", class:"Junior (1)", score:65.0},
{rank:36, name:"عمر علي عمر هجرس", code:"525026", class:"Junior (1)", score:65.0},
{rank:37, name:"مهاب محمد هليل سنوسي مدكور", code:"525043", class:"Junior (1)", score:65.0},
{rank:38, name:"ملك عبده محمد عبده عبدالرحمن", code:"525082", class:"Junior (1)", score:65.0},
{rank:39, name:"حمزة محمد عبدالمطلب مصيلحي محمد حسن", code:"525018", class:"Junior (1)", score:64.5},
{rank:40, name:"يوسف احمد فتحي عبدالقادر", code:"525051", class:"Junior (1)", score:64.0},
{rank:41, name:"ملك محمد السيد محمود", code:"525084", class:"Junior (1)", score:63.5},
{rank:42, name:"مالك جميل السيد حسين عبد الشافي", code:"525030", class:"Junior (1)", score:63.0},
{rank:43, name:"معاذ محمد مصطفي كمال محمد جعيصه", code:"525041", class:"Junior (1)", score:63.0},
{rank:44, name:"الفولي يحيي فولي حسن", code:"525010", class:"Junior (1)", score:62.5},
{rank:45, name:"فريده مصطفى حسين احمد عبدالله", code:"525079", class:"Junior (1)", score:62.5},
{rank:46, name:"احمد السيد محمد احمد عثمان", code:"525003", class:"Junior (1)", score:62.0},
{rank:47, name:"ياسين عبدالله فتحي عبدالله", code:"525048", class:"Junior (1)", score:62.0},
{rank:48, name:"عبدالرحمن ناصر مصطفي عبدالرحمن مبروك", code:"525023", class:"Junior (1)", score:61.5},
{rank:49, name:"محمد احمد احمد حسين عبدالخالق", code:"525032", class:"Junior (1)", score:61.5},
{rank:50, name:"اياد علي جمعه شعبان علي", code:"525013", class:"Junior (1)", score:61.0},
{rank:51, name:"رضوي صابر بطايحي عبدالحليم", code:"525071", class:"Junior (1)", score:61.0},
{rank:52, name:"عبدالعزيز حسن محمد يعقوب عبدالسيد", code:"525024", class:"Junior (1)", score:60.5},
{rank:53, name:"امل سيد توفيق ميرغني احمد", code:"525058", class:"Junior (1)", score:60.5},
{rank:54, name:"ياسين خالد احمد عبداللطيف ثابت", code:"525047", class:"Junior (1)", score:59.5},
{rank:55, name:"يارا وليد درويش محمد سيد جاد", code:"525091", class:"Junior (1)", score:59.5},
{rank:56, name:"حسام اشرف المصري سليمان المصري", code:"525017", class:"Junior (1)", score:59.0},
{rank:57, name:"عبدالرحمن عمادالدين مجدي محمود ماضى ياقوت", code:"525021", class:"Junior (1)", score:57.0},
{rank:58, name:"مصطفي محمود مصطفي عبدالجواد مصطفي", code:"525040", class:"Junior (1)", score:57.0},
{rank:59, name:"مهند صبري فوزي محمد الطنبشاوي", code:"525044", class:"Junior (1)", score:56.5},
{rank:60, name:"يوسف عبد الهادى قبيصى محمد", code:"525053", class:"Junior (1)", score:56.0},
{rank:61, name:"احمد حماده محمد احمد", code:"525004", class:"Junior (1)", score:55.0},
{rank:62, name:"تيم الله احمد عمر محمد عبدالعزبز كامل", code:"525016", class:"Junior (1)", score:55.0},
{rank:63, name:"محمد محمود سعيد غريب ابراهيم", code:"525036", class:"Junior (1)", score:55.0},
{rank:64, name:"رؤي وائل علي محمود محمد", code:"525074", class:"Junior (1)", score:54.5},
{rank:65, name:"فخرالدين ابراهيم نادي ابراهيم احمد", code:"525029", class:"Junior (1)", score:54.0},
{rank:66, name:"ايتن وهبه محمد وهبه محمد خليل", code:"525059", class:"Junior (1)", score:54.0},
{rank:67, name:"جني احمد عفيفي محمد ابراهيم", code:"525063", class:"Junior (1)", score:54.0},
{rank:68, name:"ميار ناصر جمال شحاته مصطفى", code:"525087", class:"Junior (1)", score:54.0},
{rank:69, name:"هدي عزت غازي السيد عوض سلامه", code:"525089", class:"Junior (1)", score:54.0},
{rank:70, name:"مصطفي الحسين محمد دسوقي حميده", code:"525039", class:"Junior (1)", score:53.0},
{rank:71, name:"يس محمد ثروت محمود توفيق", code:"525049", class:"Junior (1)", score:52.0},
{rank:72, name:"المعتزبالله باسم ممدوح سيد عفيفي", code:"525011", class:"Junior (1)", score:51.0},
{rank:73, name:"انس رمضان ابراهيم عبد الحميد تقي الدين", code:"525012", class:"Junior (1)", score:50.0},
{rank:74, name:"مجدي عبدالغفار محمد عبدالغفار عرفه زيدان", code:"525031", class:"Junior (1)", score:50.0},
{rank:75, name:"الاء هريدي سيد محمد السيد", code:"525057", class:"Junior (1)", score:49.0},
{rank:76, name:"محمد سيد مصطفي فرحات ابراهيم", code:"525035", class:"Junior (1)", score:48.0},
{rank:77, name:"سلمي تامر سامي حسن محمد", code:"525076", class:"Junior (1)", score:47.5},
{rank:78, name:"ادم عماد محمد عدلى", code:"525007", class:"Junior (1)", score:47.0},
{rank:79, name:"معتصم محمد يسري سعدي داوي القاضي التميمي", code:"525042", class:"Junior (1)", score:45.5},
{rank:80, name:"رنا حسين علي احمد", code:"525072", class:"Junior (1)", score:43.5},
{rank:81, name:"منه محمد صلاح فهمي شريف", code:"525085", class:"Junior (1)", score:43.0},
{rank:82, name:"بيشوي جورجيوس عريان شكري خليل", code:"525015", class:"Junior (1)", score:40.0},
{rank:83, name:"مروان حسين جمال حسين", code:"525037", class:"Junior (1)", score:39.5},
{rank:84, name:"هاجر سعيد حامد محمود حنك", code:"525088", class:"Junior (1)", score:39.0},
{rank:85, name:"حبيبه محسن سيد طه دومه", code:"525066", class:"Junior (1)", score:37.5},
{rank:86, name:"جني احمد اسماعيل حسين احمد", code:"525062", class:"Junior (1)", score:37.0},
{rank:87, name:"ساره محمد نصر عبدالله احمد", code:"525075", class:"Junior (1)", score:"غ"},
];

function displayStudents(list) {
  const body = document.getElementById("tableBody");
  body.innerHTML = "";
  list.forEach(s => {
    body.innerHTML += `<tr>
      <td>${s.rank}</td>
      <td>${s.name}</td>
      <td>${s.code}</td>
      <td>${s.class}</td>
      <td>${s.score}</td>
    </tr>`;
  });
}

function filterByClass(className) {
  if (className === "all") {
    displayStudents(students);
  } else {
    displayStudents(students.filter(s => s.class === className));
  }
}

function searchStudent() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) || s.code.includes(query)
  );
  displayStudents(filtered);
}

// عرض أولي
displayStudents(students);