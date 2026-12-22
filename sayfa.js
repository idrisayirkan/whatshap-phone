const GRUP = { hepsi: 'Hepsi', cubuk: 'Çubuklar', kapsul: 'Yüzen butonlar', yuvarlak: 'Yuvarlak ikonlar', yan: 'Yan kenar', acilir: 'Açılır menü', kart: 'Kartlar', akilli: 'Akıllı' };
const ORNEK = '905000000000', KAYIT = 'wt-ayar';
const $ = id => document.getElementById(id), F = $('ayar').elements;
let deneNo = 0, sayac;

$('gunler').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(g => `<label class="tik"><input type="checkbox" name="gun" value="${g}"${g > 0 && g < 6 ? ' checked' : ''}>${['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'][g]}</label>`).join('');

const alanlar = () => [...$('ayar').querySelectorAll('[name]')];
function yukle() {
  try {
    const k = JSON.parse(localStorage.getItem(KAYIT));
    if (k) alanlar().forEach((a, i) => { if (a.type === 'checkbox') a.checked = !!k[a.name + i]; else if (k[a.name + i] != null) a.value = k[a.name + i]; });
  } catch {}
}
function kaydet() {
  try { localStorage.setItem(KAYIT, JSON.stringify(Object.fromEntries(alanlar().map((a, i) => [a.name + i, a.type === 'checkbox' ? a.checked : a.value])))); } catch {}
}

const sayi = (v, en) => Math.max(0, Math.min(en, +v || 0));
const numaraVar = () => gecerli(tamNumara(F.tel.value)) && (!F.wa.value.trim() || gecerli(tamNumara(F.wa.value)));
function ayarlar() {
  const sec = (...a) => a.map(tamNumara).find(gecerli) || ORNEK;
  const tel = sec(F.tel.value), wa = sec(F.wa.value, F.tel.value);
  return {
    tel, wa, mesaj: F.mesaj.value, firma: F.firma.value, selam: F.selam.value, ara: F.ara.value || 'Hemen Ara', yaz: F.yaz.value || 'WhatsApp', kanal: F.kanal.value,
    telRenk: F.renk.checked ? F.telRenk.value : '', waRenk: F.renk.checked ? F.waRenk.value : '',
    gecikme: sayi(F.gecikme.value, 600), kaydir: sayi(F.kaydir.value, 100), kapali: F.kapali.value, bas: F.bas.value || '09:00', son: F.son.value || '18:00',
    gunler: [...document.querySelectorAll('[name=gun]:checked')].map(x => +x.value).sort(), asagiGizle: F.asagiGizle.checked, cihaz: F.cihaz.value, sayfaMod: F.sayfaMod.value,
    sayfalar: F.sayfalar.value.split(',').map(x => x.trim()).filter(Boolean), olcum: F.olcum.checked,
    ekip: F.ekip.value.split('\n').map(x => x.split(',').map(y => y.trim())).filter(x => x[0]).map(([ad, gorev = '', no = '']) => ({ ad, gorev, no: gecerli(tamNumara(no)) ? tamNumara(no) : wa }))
  };
}
function bildir(m) { $('mesaj').textContent = m; clearTimeout(sayac); sayac = setTimeout(() => $('mesaj').textContent = '', 4000); }

const stil = document.head.appendChild(document.createElement('style'));
$('adet').textContent = TASARIMLAR.length;
$('liste').innerHTML = TASARIMLAR.map((d, i) => `<article class="kart" data-k="${d.k}">
  <div class="ekran" data-i="${i}"><div class="sayfa"><i></i><i></i><i style="width:85%"></i><i style="width:92%"></i><i style="width:60%"></i></div><div class="on" inert></div></div>
  <div class="alt"><h2><span>${cift(i + 1)}</span>${d.n}</h2><div class="is"><button class="kopya" data-i="${i}">Kodu kopyala</button><button class="dene" data-i="${i}" aria-pressed="false">Sayfada dene</button></div></div>
</article>`).join('');
$('filtre').innerHTML = Object.entries(GRUP).map(([k, ad]) => `<button data-g="${k}" aria-pressed="${k === 'hepsi'}">${ad} (${k === 'hepsi' ? TASARIMLAR.length : TASARIMLAR.filter(d => d.k === k).length})</button>`).join('');

function ciz() {
  const A = ayarlar();
  stil.textContent = TASARIMLAR.map((d, i) => cssYaz(d, i + 1, A)).join('\n');
  document.querySelectorAll('.on').forEach((e, i) => {
    const d = TASARIMLAR[i];
    e.innerHTML = htmlYaz(d, i + 1, A).replace('<details', '<details open');
    if (d.j) { const B = { ...A, onizleme: true }, n = e.firstElementChild; d.j(n, B, YARDIM(n, B)); }
  });
  $('renkler').hidden = !F.renk.checked;
  const hatali = [F.tel, F.wa].some(a => a.value.trim() && !gecerli(tamNumara(a.value)));
  $('hata').textContent = hatali ? 'Numara eksik ya da fazla görünüyor. Örnek: 0532 123 45 67' : '';
  canli();
}
/* Seçilen tasarımı bu sayfada, sitedeki gibi çalıştırır */
function canli() {
  const kutu = $('canli');
  kutu.innerHTML = '';
  if (!deneNo) return;
  const d = TASARIMLAR[deneNo - 1], A = { ...ayarlar(), sayfalar: [], olcum: false };
  const m = d.masa || A.cihaz === 'hepsi' ? masaCss(d, deneNo, '#canli ') : '';
  kutu.innerHTML = `<style>${m}</style>` + htmlYaz(d, deneNo, A, kosullu(A));
  const n = kutu.lastElementChild, Y = YARDIM(n, A), git = Y.git;
  Y.git = x => numaraVar() ? git(x) : bildir('Denemek için yukarıya numaranı yaz.');
  if (d.j) d.j(n, A, Y);
  ORTAK(n, A, Y);
  if (n.hidden) bildir('Buton ayarların nedeniyle şu an gizli. Süre, kaydırma ya da saat koşulu oluşunca görünecek.');
}
let bekle;
$('ayar').addEventListener('input', () => { kaydet(); clearTimeout(bekle); bekle = setTimeout(ciz, 150); });
$('ayar').addEventListener('submit', e => e.preventDefault());
$('sifirla').onclick = () => { $('ayar').reset(); kaydet(); ciz(); };

document.addEventListener('click', async e => {
  const a = e.target.closest('#canli a');
  if (a && !numaraVar()) { e.preventDefault(); return bildir('Denemek için yukarıya numaranı yaz.'); }
  const b = e.target.closest('main button, .filtre button, .ekran');
  if (!b) return;
  if (b.dataset.g) {
    document.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.kart').forEach(k => k.hidden = b.dataset.g !== 'hepsi' && k.dataset.k !== b.dataset.g);
    if ($('liste').getBoundingClientRect().top < 0) $('liste').scrollIntoView();
  } else if (b.classList.contains('kopya')) {
    const i = +b.dataset.i;
    try {
      await navigator.clipboard.writeText(kodYaz(TASARIMLAR[i], i + 1, ayarlar()));
      bildir(numaraVar() ? 'Kod kopyalandı.' : `Kod örnek numarayla kopyalandı. ${ORNEK} yerine kendi numaranı yaz.`);
    } catch { bildir('Kopyalanamadı. Tarayıcının pano iznini kontrol et.'); }
  } else {
    const n = +b.dataset.i + 1;
    deneNo = deneNo === n ? 0 : n;
    document.querySelectorAll('.dene').forEach(x => { const on = +x.dataset.i + 1 === deneNo; x.setAttribute('aria-pressed', on); x.textContent = on ? 'Kaldır' : 'Sayfada dene'; });
    canli();
  }
});
yukle();
ciz();
