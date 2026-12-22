/* JavaScript'li tasarımlar.
   j(n, A, Y): kopyalanan kodun içine olduğu gibi yazılır. n = buton, A = ayarlar, Y = yardımcılar. */

const YARDIM = function (n, A) {
  var Y = {};
  /* Türkiye saatine göre açık mı? Gece yarısını aşan saatler de çalışır (ör. 18:00-02:00) */
  Y.acik = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var gun = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), t = p.hour + ':' + p.minute;
    var bugun = A.gunler.indexOf(gun) > -1, dun = A.gunler.indexOf((gun + 6) % 7) > -1;
    if (A.bas === A.son) return bugun;
    return A.bas < A.son ? bugun && t >= A.bas && t < A.son : (bugun && t >= A.bas) || (dun && t < A.son);
  };
  Y.metin = function (m) { return m.split('{sayfa}').join(document.title).split('{adres}').join(location.href.split('?')[0]); };
  Y.olay = function (tur) {
    if (!A.olcum) return;
    if (typeof gtag === 'function') gtag('event', 'iletisim_tiklama', { yontem: tur });
    else (window.dataLayer = window.dataLayer || []).push({ event: 'iletisim_tiklama', yontem: tur });
    if (typeof fbq === 'function') fbq('track', 'Contact', { yontem: tur });
  };
  Y.git = function (metin) {
    Y.olay('whatsapp');
    window.open('https://wa.me/' + A.wa + '?text=' + encodeURIComponent(metin), '_blank', 'noopener');
  };
  Y.pencere = function () {
    var d = n.querySelector('.ac'), p = n.querySelector('.pn');
    function ayarla(ac) { p.hidden = !ac; d.setAttribute('aria-expanded', ac); }
    function kapat() { ayarla(false); d.focus(); }
    d.addEventListener('click', function () { ayarla(p.hidden); });
    n.querySelectorAll('.kp').forEach(function (k) { k.addEventListener('click', kapat); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) kapat(); });
    ayarla(!!A.onizleme);
  };
  return Y;
};

/* Her tasarımda çalışan ortak ayarlar */
const ORTAK = function (n, A, Y) {
  var y = location.pathname, sureTamam = !A.gecikme, kaydirTamam = !A.kaydir, son = window.scrollY;
  if (A.sayfalar.length) {
    var var_ = A.sayfalar.some(function (s) { return s === '/' ? y === '/' : y.indexOf(s) > -1; });
    if (var_ !== (A.sayfaMod === 'goster')) { n.hidden = true; return; }
  }
  function guncelle() {
    var ac = A.kapali === 'goster' || Y.acik();
    n.hidden = !(sureTamam && kaydirTamam && (ac || A.kapali !== 'gizle'));
    if (A.kapali === 'yaz') n.querySelectorAll('a[href^="tel:"]').forEach(function (a) { a.style.display = ac ? '' : 'none'; });
  }
  if (A.gecikme) setTimeout(function () { sureTamam = true; guncelle(); }, A.gecikme * 1000);
  if (A.kapali !== 'goster') setInterval(guncelle, 60000);
  if (A.kaydir || A.asagiGizle) {
    n.style.transition = 'opacity .2s, visibility .2s';
    addEventListener('scroll', function () {
      var boy = document.documentElement.scrollHeight - innerHeight, k = window.scrollY;
      if (!kaydirTamam && (boy <= 0 || k / boy * 100 >= A.kaydir)) { kaydirTamam = true; guncelle(); }
      if (A.asagiGizle && Math.abs(k - son) > 8) {
        var gizle = k > son && k > 80 && !n.contains(document.activeElement);
        n.style.opacity = gizle ? 0 : 1; n.style.visibility = gizle ? 'hidden' : 'visible'; son = k;
      }
    }, { passive: true });
  }
  if (/\{(sayfa|adres)\}/.test(A.mesaj)) n.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(Y.metin(A.mesaj));
  });
  n.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (a) Y.olay(a.href.indexOf('tel:') === 0 ? 'telefon' : a.href.indexOf('sms:') === 0 ? 'sms' : 'whatsapp');
  });
  guncelle();
};

const KAPAT = '<button type="button" class="kp" aria-label="Kapat">' + svg('<path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3z"/>') + '</button>';
const ac = (ad, ic) => `<button type="button" class="ac" aria-expanded="false" aria-label="${ad}">${ic}</button>`;
const pn = (ad, ic) => `<div class="pn" role="dialog" aria-label="${ad}" hidden>${ic}</div>`;
const OK_IKON = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23374151' stroke-width='2'/%3E%3C/svg%3E\")";
const FORMTEMEL = '$ button,$ input,$ select,$ textarea{font:inherit;font-size:16px;margin:0;letter-spacing:0;text-transform:none;box-shadow:none}$ button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0;border:0;font-weight:600;cursor:pointer}$ [hidden]{display:none!important}$ input,$ select,$ textarea{display:block;width:100%;height:auto;min-height:46px;margin-top:4px;padding:8px 12px;border:1px solid #7b8794;border-radius:8px;background:#fff;color:#1f2937;font-weight:400}$ select{-webkit-appearance:none;appearance:none;padding-right:32px;background:#fff '+OK_IKON+' right 12px center/12px no-repeat}$ label{display:block;margin:0 0 10px;font-size:14px;font-weight:600;color:#374151}$ button:focus-visible,$ input:focus-visible,$ select:focus-visible,$ textarea:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}';
const PENCERE = FORMTEMEL + `\${right:16px;bottom:calc(16px + ${SAFE})}$ .ac{width:60px;height:60px;border-radius:50%;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.28)}$ .ac svg{width:30px;height:30px}$ .pn{position:absolute;right:0;bottom:74px;width:min(330px,calc(var(--wt-en,100vw) - 32px));max-height:calc(100vh - 110px);overflow:auto;border-radius:16px;background:#fff;color:#1f2937;box-shadow:0 8px 32px rgba(0,0,0,.28)}$ .kp{position:absolute;right:4px;top:4px;width:44px;height:44px;background:none;color:inherit}$ .kp svg{width:18px;height:18px}$ .bs{padding:14px 48px 14px 16px;font-weight:700;font-size:17px}$ .bs small{display:block;margin-top:2px;font-size:14px;font-weight:400}`;

TASARIMLAR.push(
{n:'Temsilci listesi',k:'akilli',h:pn('Temsilciler',`<p class="bs">{FIRMA}<small class="dr">{SAAT}</small></p>${KAPAT}<div>{EKIP}</div>`)+ac('Temsilcilerle yazış',WAI),
c:PENCERE+'$ .ac{background:#0b7a5b}$ .bs{background:#0b5c45;color:#fff}$ .kp{color:#fff}$ .pn a{justify-content:flex-start;gap:12px;padding:12px 16px;color:#1f2937;border-top:1px solid #e5e7eb;white-space:normal}$ i{flex:none;width:44px;height:44px;border-radius:50%;background:#d1f0e3;color:#0b5c45;font-style:normal;font-weight:700;display:flex;align-items:center;justify-content:center}$ a span{flex:1}$ a small{display:block;font-size:14px;font-weight:400;color:#4b5563}$ .pn svg{color:#128c7e}$ .kp svg{color:#fff}',
j:function (n, A, Y) {
  Y.pencere();
  n.querySelector('.dr').textContent = Y.acik() ? 'Şu an açığız' : 'Şu an kapalıyız, mesaj bırakın';
}},
{n:'Yazışma penceresi',k:'akilli',h:pn('WhatsApp sohbeti',`<p class="bs">{FIRMA}<small>WhatsApp üzerinden yanıtlıyoruz</small></p>${KAPAT}<div class="sh"><p class="nk" aria-hidden="true"><b></b><b></b><b></b></p><p class="ms" hidden>{SELAM}</p></div><form><input aria-label="Mesajın" placeholder="Mesajını yaz" required><button aria-label="Gönder">${svg('<path d="M3 20.5 21.5 12 3 3.5l.01 6.6L15 12 3.01 13.9z"/>')}</button></form>`)+ac('WhatsApp sohbeti aç',WAI),
c:PENCERE+'$ .ac{background:#25d366;color:#06281b}$ .bs{background:#075e54;color:#fff}$ .kp{color:#fff}$ .sh{min-height:120px;padding:16px 14px;background:#efe7dd}$ .ms,$ .nk{width:fit-content;max-width:85%;padding:10px 14px;border-radius:0 12px 12px 12px;background:#fff;font-size:15px}$ .nk{display:flex;gap:5px;padding:14px}$ .nk b{width:7px;height:7px;border-radius:50%;background:#7b8794;animation:ANIM 1s infinite}$ .nk b:nth-child(2){animation-delay:.15s}$ .nk b:nth-child(3){animation-delay:.3s}$ form{display:flex;gap:8px;padding:10px;background:#f3f4f6;margin:0}$ input{flex:1;min-width:0;margin:0;border-radius:999px}$ form button{flex:none;width:46px;border-radius:50%;background:#075e54;color:#fff}@keyframes ANIM{0%,60%,100%{opacity:.35}30%{opacity:1}}',
j:function (n, A, Y) {
  Y.pencere();
  var nokta = n.querySelector('.nk'), mesaj = n.querySelector('.ms'), basladi = false;
  function yaz() { if (basladi) return; basladi = true; setTimeout(function () { nokta.hidden = true; mesaj.hidden = false; }, A.onizleme ? 0 : 1200); }
  if (A.onizleme) yaz();
  n.querySelector('.ac').addEventListener('click', yaz);
  n.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); Y.git(this.querySelector('input').value); this.reset(); });
}},
{n:'Ön bilgi formu',k:'akilli',h:pn('Bilgi formu',`<p class="bs">Size dönelim<small>Bilgiler WhatsApp mesajına yazılır</small></p>${KAPAT}<form><label>Adınız<input name="Ad" autocomplete="name" required></label><label>Konu<select name="Konu"><option>Fiyat teklifi</option><option>Bilgi almak istiyorum</option><option>Destek</option></select></label><label>Mesajınız<textarea name="Mesaj" rows="2"></textarea></label><button>${WAI}WhatsApp’ta devam et</button></form>`)+ac('Bilgi formunu aç',SMS),
c:PENCERE+'$ .ac{background:#1e3a8a}$ .bs{border-bottom:3px solid #1e3a8a}$ .bs small{color:#4b5563}$ form{margin:0;padding:14px 16px 16px}$ form button{width:100%;min-height:50px;border-radius:8px;background:#0b7a5b;color:#fff}',
j:function (n, A, Y) {
  Y.pencere();
  n.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); var s = [];
    new FormData(this).forEach(function (d, ad) { if (d) s.push(ad + ': ' + d); });
    Y.git(s.join('\n'));
  });
}},
{n:'Hazır sorular',k:'akilli',h:pn('Hazır sorular',`<p class="bs">{SELAM}</p>${KAPAT}<div class="sr"><button type="button">Fiyat almak istiyorum</button><button type="button">Adresiniz nerede?</button><button type="button">Randevu almak istiyorum</button><a class="t" href="{TEL}">${TEL}Telefonla görüşelim</a></div>`)+ac('Hazır soruları aç',WAI),
c:PENCERE+'$ .ac{background:#7c2d12}$ .pn{background:#fff7ed}$ .bs{font-weight:600;font-size:16px;color:#431407}$ .sr{display:grid;gap:8px;padding:0 16px 16px}$ .sr button{justify-content:flex-start;padding:0 16px;border:1px solid #c2410c;border-radius:999px;background:#fff;color:#7c2d12}$ .t{min-height:46px;border-radius:999px;background:#7c2d12}',
j:function (n, A, Y) {
  Y.pencere();
  n.querySelectorAll('.sr button').forEach(function (b) { b.addEventListener('click', function () { Y.git(b.textContent); }); });
}},
{n:'Randevu isteği',k:'akilli',h:pn('Randevu',`<p class="bs">Randevu isteyin</p>${KAPAT}<form><label>Adınız<input name="Ad" autocomplete="name" required></label><div class="ik"><label>Gün<input type="date" name="Gün" required></label><label>Saat<select name="Saat"><option>Sabah</option><option>Öğlen</option><option>Akşam</option></select></label></div><button>${WAI}Randevu iste</button></form>`)+`<button type="button" class="ac" aria-expanded="false">Randevu al</button>`,
c:PENCERE+'$ .ac{width:auto;padding:0 24px;height:54px;border-radius:12px;background:#86198f;color:#fff}$ .pn{border-top:6px solid #86198f}$ form{margin:0;padding:0 16px 16px}$ .ik{display:grid;grid-template-columns:1.3fr 1fr;gap:10px}$ .ik input{min-width:0;-webkit-appearance:none;appearance:none}$ form button{width:100%;min-height:50px;border-radius:12px;background:#0b7a5b;color:#fff}',
j:function (n, A, Y) {
  Y.pencere();
  var gun = n.querySelector('input[type=date]');
  gun.min = new Date(Date.now() + 108e5).toISOString().slice(0, 10);
  n.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); var f = new FormData(this);
    Y.git('Randevu almak istiyorum.\nAd: ' + f.get('Ad') + '\nGün: ' + f.get('Gün').split('-').reverse().join('.') + '\nSaat: ' + f.get('Saat'));
  });
}},
{n:'Bilgisayarda karekod',k:'akilli',masa:1,h:pn('Karekod',`<p class="bs">Telefonunuzla okutun</p>${KAPAT}<div class="qr">{QR}</div>`+`<div class="al">${t('{NO}')}${w('WhatsApp Web’de aç')}</div>`)+ac('WhatsApp karekodunu göster',WAI),
c:PENCERE+'$ .ac{background:#128c7e}$ .pn{text-align:center}$ .bs{padding-left:48px}$ .qr svg{width:190px;height:190px;color:#111}$ .al{padding:6px 16px 16px;display:grid;gap:6px}$ .al a{min-height:46px;border-radius:10px}$ .t{background:#e7f6f0;color:#0b5c45}$ .w{background:#0b5c45}',
j:function (n, A, Y) {
  Y.pencere();
  /* Telefonda karekod gereksiz: düğme doğrudan WhatsApp'ı açar */
  n.querySelector('.ac').addEventListener('click', function (e) {
    if (!A.onizleme && matchMedia('(max-width:767px)').matches) { n.querySelector('.pn').hidden = true; Y.git(Y.metin(A.mesaj)); }
  });
}},
{n:'Açık / kapalı çubuğu',k:'akilli',b:92,h:`<p><b></b><span>{SAAT}</span></p><div>${t('Hemen Ara')}${w('WhatsApp')}</div>`,
c:`\${left:0;right:0;bottom:0;flex-direction:column;padding-bottom:${SAFE};background:#fff;box-shadow:0 -3px 16px rgba(0,0,0,.16)}$ p{padding:8px 12px;font-size:14px;text-align:center;color:#14532d;background:#dcfce7}$ p b{margin-right:8px}$[data-acik="0"] p{color:#7f1d1d;background:#fee2e2}$ div{display:flex}$ a{flex:1;min-height:56px}$ .t{background:#15803d}$ .w{background:#0f172a}`,
j:function (n, A, Y) {
  function yaz() {
    var a = A.onizleme || Y.acik();
    n.setAttribute('data-acik', a ? 1 : 0);
    n.querySelector('b').textContent = a ? 'Şu an açığız' : 'Şu an kapalıyız';
    n.querySelector('.w span').textContent = a ? 'WhatsApp' : 'Mesaj bırakın';
    n.querySelector('.t').style.display = a ? '' : 'none';
  }
  yaz(); setInterval(yaz, 60000);
}},
{n:'Kaydırınca küçülen',k:'akilli',h:tI+w('WhatsApp’tan yazın','WhatsApp’tan yazın'),
c:`\${right:16px;bottom:calc(16px + ${SAFE});gap:8px}$ a{height:58px;min-width:58px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ svg{width:27px;height:27px}$ .t{background:#334155}$ .w{min-width:58px;padding:0 13px;font-size:15px;gap:0;background:#25d366;color:#06281b}$ .w span{overflow:hidden;max-width:170px;padding-left:8px;transition:max-width .25s,padding .25s}$.kucuk .w span{max-width:0;padding:0}`,
j:function (n) {
  function bak() { n.classList.toggle('kucuk', window.scrollY > 160); }
  if (!arguments[1].onizleme) { addEventListener('scroll', bak, { passive: true }); bak(); }
}},
{n:'Sonradan çıkan teklif balonu',k:'akilli',h:`<div class="bl" hidden>${KAPAT}<p><b>Fiyat almak ister misiniz?</b>{SELAM}</p></div><div class="dg">${IKON}</div>`,
c:FORMTEMEL+`\${right:16px;bottom:calc(16px + ${SAFE});flex-direction:column;align-items:flex-end;gap:12px}$ .bl{position:relative;width:250px;padding:16px 44px 16px 16px;border-radius:14px;background:#fde68a;color:#422006;font-size:15px;box-shadow:0 4px 18px rgba(0,0,0,.22)}$ b{display:block;margin-bottom:4px;font-size:16px}$ .kp{position:absolute;right:0;top:0;width:44px;height:44px;background:none;color:#422006}$ .kp svg{width:16px;height:16px}$ .dg{display:flex;gap:12px}$ a{width:58px;height:58px;border-radius:50%;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ a svg{width:28px;height:28px}$ .t{background:#713f12}$ .w{background:#0b7a5b}`,
j:function (n, A) {
  /* 8 saniye sonra ya da sayfanın %40'ında çıkar; kapatılırsa 24 saat görünmez */
  var b = n.querySelector('.bl'), son = 0;
  if (A.onizleme) { b.hidden = false; return; }
  try { son = +localStorage.getItem('wt-balon') || 0; } catch (e) {}
  if (Date.now() - son < 864e5) return;
  var ciktimi = false;
  function cik() { if (!ciktimi) { ciktimi = true; b.hidden = false; } }
  setTimeout(cik, 8000);
  addEventListener('scroll', function () { if (scrollY > (document.documentElement.scrollHeight - innerHeight) * .4) cik(); }, { passive: true });
  n.querySelector('.kp').addEventListener('click', function () { b.hidden = true; try { localStorage.setItem('wt-balon', Date.now()); } catch (e) {} });
}},
{n:'Sürüklenebilir',k:'akilli',h:`<i aria-hidden="true"></i>${IKON}`,
c:`\${right:12px;bottom:calc(90px + ${SAFE});flex-direction:column;align-items:center;padding:8px;gap:8px;border-radius:999px;background:#fff;box-shadow:0 5px 20px rgba(0,0,0,.28);touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}$ i{width:22px;height:4px;margin:4px 0 2px;border-radius:4px;background:#9ca3af}$ a{width:50px;height:50px;border-radius:50%}$ svg{width:25px;height:25px}$ .t{background:#4338ca}$ .w{background:#128c7e}`,
j:function (n, A) {
  if (A.onizleme) return;
  var bas = null, tasindi = false;
  function koy(sol, ust) {
    n.style.left = Math.max(8, Math.min(innerWidth - n.offsetWidth - 8, sol)) + 'px';
    n.style.top = Math.max(8, Math.min(innerHeight - n.offsetHeight - 8, ust)) + 'px';
    n.style.right = n.style.bottom = 'auto';
  }
  n.querySelectorAll('a').forEach(function (a) { a.draggable = false; });
  n.addEventListener('pointerdown', function (e) { var r = n.getBoundingClientRect(); bas = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; tasindi = false; });
  addEventListener('pointermove', function (e) {
    if (!bas) return;
    var x = e.clientX - bas.x, y = e.clientY - bas.y;
    if (Math.abs(x) + Math.abs(y) > 8) tasindi = true;
    if (tasindi) koy(bas.l + x, bas.t + y);
  });
  function birak() {
    if (bas && tasindi) { var r = n.getBoundingClientRect(); koy(r.left + r.width / 2 < innerWidth / 2 ? 0 : innerWidth, r.top); }
    bas = null;
  }
  addEventListener('pointerup', birak); addEventListener('pointercancel', birak);
  n.addEventListener('click', function (e) { if (tasindi) { e.preventDefault(); e.stopImmediatePropagation(); tasindi = false; } }, true);
}},
{n:'Dönen yazı',k:'akilli',b:80,h:tI+w('WhatsApp’tan yazın','WhatsApp’tan yazın'),
c:`\${${YUZ}}$ a{min-height:56px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.22)}$ .t{width:60px;background:#0f172a}$ .w{flex:1;background:#0b7a5b}$ .w span{transition:opacity .2s}`,
j:function (n) {
  var yazilar = ['WhatsApp’tan yazın', 'Fiyat alın', 'Fotoğraf gönderin', 'Konum atın'];
  var s = n.querySelector('.w span'), i = 0;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var z = setInterval(function () {
    if (!n.isConnected) return clearInterval(z);
    s.style.opacity = 0;
    setTimeout(function () { i = (i + 1) % yazilar.length; s.textContent = yazilar[i]; s.style.opacity = 1; }, 200);
  }, 3000);
}}
);
