/* Ayarlardan önizleme ve kopyalanacak kod üretir */
const cift = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function tamNumara(s) {
  let n = s.replace(/\D/g, '').replace(/^00/, '');
  if (/^0\d{10}$/.test(n)) n = '9' + n;
  else if (/^[2-5]\d{9}$/.test(n)) n = '90' + n;
  return n;
}
const gecerli = n => /^\d{8,15}$/.test(n) && (!n.startsWith('90') || n.length === 12);
const okunur = n => n.startsWith('90') ? n.replace(/^90(\d{3})(\d{3})(\d\d)(\d\d)$/, '0$1 $2 $3 $4') : '+' + n;
const waLink = (n, m) => `https://wa.me/${n}` + (m ? `?text=${encodeURIComponent(m)}` : '');

function saatYazi(A) {
  const g = A.gunler.join(''), ad = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const gun = A.gunler.length === 7 ? 'Her gün' : g === '12345' ? 'Hafta içi' : g === '123456' ? 'Pzt–Cmt' : A.gunler.map(i => ad[i]).join(', ');
  return `${gun} ${A.bas.replace(':', '.')}–${A.son.replace(':', '.')}`;
}

/* Zemin rengine göre okunur yazı rengi */
function yaziRengi(hex) {
  const [r, g, b] = [1, 3, 5].map(i => { const x = parseInt(hex.slice(i, i + 2), 16) / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b > .179 ? '#111111' : '#ffffff';
}
function renkle(css, sinif, renk) {
  const kural = new RegExp(`(\\$ \\.${sinif}( svg)?)\\{([^}]*)\\}`, 'g');
  let bitti = false;
  const yeni = css.replace(kural, (tam, sec, _s, ic) => {
    if (bitti || !/background:/.test(ic)) return tam;
    bitti = true;
    return `${sec}{${ic.replace(/background:(linear-gradient\((?:[^()]|\([^()]*\))*\)|[^;]+)/, `background:${renk}`).replace(/(^|;)color:[^;]+/, '')};color:${yaziRengi(renk)}}`;
  });
  if (bitti) return yeni;
  /* Zemini olmayan tasarımda yalnızca simge ve yazı boyanır */
  return css + (new RegExp(`\\$ \\.${sinif} svg\\{[^}]*color:`).test(css) ? `$ .${sinif} svg{color:${renk}}` : new RegExp(`\\$ \\.${sinif}\\{[^}]*color:`).test(css) ? `$ .${sinif}{color:${renk}}` : `$ .${sinif}{background:${renk};color:${yaziRengi(renk)}}`);
}

function cssYaz(d, no, A) {
  let c = d.c;
  if (A.telRenk) c = renkle(c, 't', A.telRenk);
  if (A.waRenk) c = renkle(c, 'w', A.waRenk);
  return (TEMEL + c).replaceAll('$', `.wt${cift(no)}.wt${cift(no)}`).replaceAll('ANIM', `wt${cift(no)}-hareket`);
}
/* Bilgisayarda çubuklar ekranı boydan boya kaplamasın */
const masaCss = (d, no, on = '') => /left:(0|12px|16px);right|right:16px;left/.test(d.c) && !d.ust && !/space-between/.test(d.c)
  ? `\n@media (min-width:768px){${on}.wt${cift(no)}.wt${cift(no)}{left:auto;right:20px;bottom:20px;width:360px}}` : '';

function htmlYaz(d, no, A, gizli) {
  let h = d.h;
  if (d.k !== 'akilli' && A.kanal !== 'hepsi') {
    const at = A.kanal === 'tel' ? '[ws]' : '[ts]';
    h = h.replace(new RegExp(`<a class="${at}"[\\s\\S]*?</a>`, 'g'), '');
  }
  const ekip = A.ekip.map(e => `<a class="w" href="${esc(waLink(e.no, A.mesaj))}" target="_blank" rel="noopener"><i aria-hidden="true">${esc(e.ad.slice(0, 1))}</i><span>${esc(e.ad)}<small>${esc(e.gorev)}</small></span>${WAI}</a>`).join('');
  const y = { TEL: 'tel:+' + A.tel, SMS: 'sms:+' + A.tel, WA: esc(waLink(A.wa, A.mesaj)), NO: esc(okunur(A.tel)), ARA: esc(A.ara), YAZ: esc(A.yaz), FIRMA: esc(A.firma), SELAM: esc(A.selam), SAAT: esc(saatYazi(A)), EKIP: ekip, QR: h.includes('{QR}') ? karekod(waLink(A.wa, A.mesaj)) : '' };
  h = h.replace(/\{(TEL|SMS|WA|NO|ARA|YAZ|FIRMA|SELAM|SAAT|EKIP|QR)\}/g, (_, k) => y[k]);
  return `<nav class="wt${cift(no)}" aria-label="Hızlı iletişim"${gizli ? ' hidden' : ''}>${h}</nav>`;
}
function karekod(metin) {
  const q = qrcode(0, 'M'); q.addData(metin); q.make();
  const s = q.getModuleCount(); let p = '';
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) if (q.isDark(y, x)) p += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${s + 4} ${s + 4}" role="img" aria-label="WhatsApp karekodu" shape-rendering="crispEdges"><path d="${p}"/></svg>`;
}

const kosullu = A => !!(A.gecikme || A.kaydir || A.sayfalar.length || A.kapali !== 'goster');
const jsGerek = (d, A) => !!(d.j || kosullu(A) || A.asagiGizle || A.olcum || /\{(sayfa|adres)\}/.test(A.mesaj));

/* Siteye yapıştırılacak tam kod */
function kodYaz(d, no, A) {
  const c = `wt${cift(no)}`, js = jsGerek(d, A), hepsi = A.cihaz === 'hepsi' || d.masa, yon = d.ust ? 'top' : 'bottom';
  const kural = cssYaz(d, no, A).replaceAll('}', '}\n').trim();
  const bosluk = d.b ? `\n${js ? `body:has(nav.${c}:not([hidden]))` : 'body'}{padding-${yon}:calc(${d.b}px + env(safe-area-inset-${yon}))!important}` : '';
  const stil = hepsi ? `${kural}${masaCss(d, no)}${bosluk ? `\n@media (max-width:767px){${bosluk}\n}` : ''}` : `.${c}{display:none}\n@media (max-width:767px){\n${kural}${bosluk}\n}`;
  const hareket = d.c.includes('ANIM') ? `\n@media (prefers-reduced-motion:reduce){.${c} *,.${c} *::after{animation:none!important}}` : '';
  let kod = `<!-- ${cift(no)} ${d.n} -->\n<style>\n${stil}${hareket}\n@media print{.${c}.${c}{display:none}}\n</style>\n${htmlYaz(d, no, A, js && kosullu(A))}\n`;
  if (js) {
    const { wa, mesaj, gunler, bas, son, kapali, gecikme, kaydir, sayfaMod, sayfalar, asagiGizle, olcum } = A;
    const ayar = JSON.stringify({ wa, mesaj, gunler, bas, son, kapali, gecikme, kaydir, sayfaMod, sayfalar, asagiGizle, olcum }, null, 1).replace(/</g, '\\u003c');
    kod += `<script>\n(function () {\nvar n = document.querySelector('nav.${c}');\nif (!n) return;\ndocument.body.appendChild(n);\nvar A = ${ayar};\nvar Y = (${YARDIM})(n, A);\n${d.j ? `(${d.j})(n, A, Y);\n` : ''}(${ORTAK})(n, A, Y);\n})();\n<\/script>\n`;
  }
  return kod;
}
