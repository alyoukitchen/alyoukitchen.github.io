/* آراء العملاء - اليو كيتشن
   ============================================================
   كل رأي في المصفوفة دي لازم يكون كلام عميل حقيقي، بالنص اللي هو كتبه.
   ممنوع نألف رأي أو نغيّر في كلام العميل عشان يبان أقوى من اللي قاله.

   شكل الرأي:
   { name:'اسم العميل', text:'كلام العميل بالنص', stars:5,
     date:'2026-12-20', product:'شبابيك UPVC', source:'فيسبوك' }

   - name   : اسم العميل زي ما هو مكتوب (لو مش عايز اسمه الكامل، اكتب الاسم الأول + أول حرف من العيلة)
   - text   : كلامه بالنص
   - stars  : من 1 لـ 5 (لو مش واضح، سيبها 5 ومتقولش حاجة زيادة)
   - date / product / source : اختيارية، بتظهر تحت الرأي

   لو المصفوفة فاضية، القسم كله مش بيظهر في الصفحة خالص.
   ============================================================ */
window.REVIEWS = [
  { name: 'Mohamed Gamil', stars: 5, date: '10 نوفمبر', source: 'فيسبوك',
    text: 'ما شاء الله الشغل بتاعهم كويس جدا والخامات كويسه جدا وناس محترمه شغل نظيف' },
  { name: 'Mohamed Atef', stars: 5, date: '15 نوفمبر', source: 'فيسبوك',
    text: 'ماشاءالله اللهم ابارك شغل توب التوب' },
  { name: 'Ahmed Diab', stars: 5, date: '16 مايو 2025', source: 'فيسبوك',
    text: 'الشغل محترم اوي وثقه معتمده' },
  { name: 'م/اسلام وليد', stars: 5, product: 'أبواب وشبابيك UPVC', source: 'فيديو على الموقع',
    text: 'شغل ممتاز، ومهندس أحمد مقصرش معانا. شغل ممتاز والله 100 100، شغل 10/10.' },
  { name: 'م/شعبان', stars: 5, source: 'فيديو على الموقع',
    text: 'بسم الله ما شاء الله، أحسن تعامل وأحسن شغل وأحسن مواعيد. كنا متفقين على 10 أيام تسليم واستلمنا في ست أيام. أول مرة أتعامل مع شركة محترمة زي دي، حسيت إن التعامل فيه ثقة فحولت فلوس من غير ما أعرفهم، وصدقوا معانا.' }
];

(function () {
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4l2.7 5.5 6 .9-4.4 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.3 9.8l6-.9z"/></svg>';
  var VER = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 2.8v5.9c0 4.4-3 7.4-7 9.3-4-1.9-7-4.9-7-9.3V5.8z"/><path d="M8.8 12l2.3 2.3 4.4-4.6"/></svg>';
  var THUMB = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21V10l4.5-6.5a2 2 0 013.2 2.2L13.4 10H19a2 2 0 012 2.3l-1.2 6A2 2 0 0117.8 21H7z"/><path d="M7 10H4v11h3"/></svg>';


  var data = window.RV_ITEMS || window.REVIEWS || [];
  var sec = document.getElementById('reviews');
  var list = document.getElementById('rv-list');
  if (!sec || !list) return;
  if (!data.length) { sec.hidden = true; return; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function meta(d) {
    var bits = [];
    if (d.product) bits.push(d.product);
    if (d.date) bits.push(d.date);
    if (d.source) bits.push(d.source);
    return bits.length ? '<div class="rv-meta">' + esc(bits.join(' · ')) + '</div>' : '';
  }

  list.innerHTML = data.map(function (d) {
    var stars = Math.max(1, Math.min(5, parseInt(d.stars, 10) || 5));
    var name = (d.name || '').trim() || 'اسم العميل';
    var initial = name.charAt(0);
    return '<article class="rv' + (d.demo ? ' rv-demo' : '') + '">' +
      '<div class="rv-top">' +
        '<span class="rv-av" aria-hidden="true">' + esc(initial) + '</span>' +
        '<div class="rv-id"><b>' + esc(name) + '</b>' +
          '<span class="rv-ver">' + VER + (d.demo ? 'نموذج' : 'عميل موثّق') + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="rv-stars" aria-label="' + stars + ' من 5">' + STAR.repeat(stars) + '</div>' +
      '<p class="rv-txt">' + esc(d.text) + '</p>' +
      '<div class="rv-rec">' + THUMB + 'أوصي بهذا المنتج</div>' +
      meta(d) +
    '</article>';
  }).join('');

  sec.hidden = false;
})();
