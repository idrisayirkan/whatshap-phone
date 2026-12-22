/* Buton tasarımları.
   $ = butonun kendi sınıfı (.wt01 gibi), ANIM = kendine özel animasyon adı.
   {TEL} {WA} {SMS} {NO} yerine demo sayfasındaki numara ve mesaj yazılır. */
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const TEL = svg('<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"/>');
const WAI = svg('<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>');
const SMS = svg('<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4v-4.3A2 2 0 0 1 2 16V5a2 2 0 0 1 2-2zm3 6v2h2V9zm4 0v2h2V9zm4 0v2h2V9z"/>');

const link = (cls, href, icon, ek) => (yazi, ad) =>
  `<a class="${cls}" href="${href}"${ek}${ad ? ` aria-label="${ad}"` : ''}>${icon}${yazi ? `<span>${yazi}</span>` : ''}</a>`;
const t = link('t', '{TEL}', TEL, '');
const w = link('w', '{WA}', WAI, ' target="_blank" rel="noopener"');
const s = link('s', '{SMS}', SMS, '');
const tI = t('', 'Telefonla ara'), wI = w('', 'WhatsApp’tan yaz');
const IKILI = t('Hemen Ara') + w('WhatsApp');
const IKON = tI + wI;

const SAFE = 'env(safe-area-inset-bottom)';
const BAR = `left:0;right:0;bottom:0;padding-bottom:${SAFE};`;
const YUZ = `left:12px;right:12px;bottom:calc(12px + ${SAFE});gap:10px;`;
const SAG = `right:16px;bottom:calc(16px + ${SAFE});flex-direction:column;gap:12px;`;
const YAN = 'top:50%;transform:translateY(-50%);flex-direction:column;';
const ESIT = '$ a{flex:1;min-height:56px}';
const DAIRE = '$ a{width:58px;height:58px;border-radius:50%;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ svg{width:28px;height:28px}';

const TEMEL = '${position:fixed;z-index:9999;display:flex;font-family:inherit;font-size:16px;line-height:1.25}$,$ *{box-sizing:border-box}$ a{display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}$ svg{width:22px;height:22px;flex:none;fill:currentColor}$ a:focus-visible,$ summary:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}$ p{margin:0}$ summary{list-style:none;cursor:pointer}$ summary::-webkit-details-marker{display:none}';

/* n: ad, k: grup, c: css, h: html, b: sayfada ayrılacak boşluk, ust: üstte durur */
const TASARIMLAR = [
/* ---- Alt çubuklar ---- */
{n:'Klasik ikili',k:'cubuk',b:56,h:IKILI,c:`\${${BAR}background:#1d4ed8}${ESIT}$ .t{background:#1d4ed8}$ .w{background:#0b7a5b}`},
{n:'Gece',k:'cubuk',b:56,h:IKILI,c:`\${${BAR}background:#111827}${ESIT}$ .w{border-left:1px solid #374151}$ .t svg{color:#60a5fa}$ .w svg{color:#25d366}`},
{n:'Beyaz sade',k:'cubuk',b:57,h:IKILI,c:`\${${BAR}background:#fff;border-top:1px solid #d1d5db}${ESIT}$ a{color:#111827}$ .w{border-left:1px solid #e5e7eb}$ .t svg{color:#1d4ed8}$ .w svg{color:#128c7e}`},
{n:'WhatsApp öncelikli',k:'cubuk',b:60,h:tI+w('WhatsApp’tan yazın'),c:`\${${BAR}background:#25d366}$ a{min-height:60px}$ .t{width:76px;background:#075e54}$ .w{flex:1;background:#25d366;color:#06281b;font-size:17px}`},
{n:'İkon üstte',k:'cubuk',b:66,h:t('Ara')+w('WhatsApp')+s('SMS'),c:`\${${BAR}background:#fff;box-shadow:0 -2px 12px rgba(0,0,0,.12)}$ a{flex:1;min-height:66px;flex-direction:column;gap:4px;font-size:14px;color:#374151}$ svg{width:26px;height:26px}$ .t svg{color:#2563eb}$ .w svg{color:#128c7e}$ .s svg{color:#c2410c}`},
{n:'Sarı siyah',k:'cubuk',b:60,h:t('HEMEN ARA')+w('WHATSAPP'),c:`\${${BAR}background:#ffc400}$ a{flex:1;min-height:60px;font-weight:800}$ .t{background:#ffc400;color:#111}$ .w{background:#111;color:#ffc400}`},
{n:'Eğik kesim',k:'cubuk',b:58,h:IKILI,c:`\${${BAR}background:#0f766e}$ a{flex:1;min-height:58px}$ .t{background:#0f2a4a;margin-right:-12px;clip-path:polygon(0 0,100% 0,calc(100% - 24px) 100%,0 100%)}`},
{n:'Sıcak degrade',k:'cubuk',b:58,h:IKILI,c:`\${${BAR}background:#065f46}$ a{flex:1;min-height:58px}$ .t{background:linear-gradient(90deg,#c2410c,#b91c1c)}$ .w{background:linear-gradient(90deg,#047857,#065f46)}`},
{n:'Yuvarlak çekmece',k:'cubuk',b:76,h:IKILI,c:`\${left:0;right:0;bottom:0;gap:10px;padding:12px 12px calc(12px + ${SAFE});background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -4px 20px rgba(0,0,0,.16)}$ a{flex:1;min-height:52px;border-radius:14px}$ .t{background:#334155}$ .w{background:#0b7a5b}`},
{n:'Üç renkli',k:'cubuk',b:56,h:t('Ara')+w('Yaz')+s('SMS'),c:`\${${BAR}background:#6d28d9}${ESIT}$ .t{background:#be123c}$ .w{background:#0b7a5b}$ .s{background:#6d28d9}`},
{n:'Numaralı çubuk',k:'cubuk',b:64,h:`<a class="t" href="{TEL}">${TEL}<span><small>Bizi arayın</small>{NO}</span></a>${wI}`,c:`\${${BAR}background:#1e3a5f}$ a{min-height:64px}$ .t{flex:1;justify-content:flex-start;padding-left:18px;gap:14px;font-size:19px;font-weight:700}$ small{display:block;font-size:13px;font-weight:400;color:#d5e1ef}$ .w{width:72px;background:#25d366;color:#06281b}$ .w svg{width:30px;height:30px}`},
{n:'Soru satırı',k:'cubuk',b:68,h:`<p>Sorunuz mu var?</p>${IKON}`,c:`\${left:0;right:0;bottom:0;align-items:center;gap:10px;padding:10px 14px calc(10px + ${SAFE}) 18px;background:#fef3e2;border-top:2px solid #9a3412}$ p{flex:1;font-weight:700;color:#5f230d}$ a{width:48px;height:48px;border-radius:50%}$ .t{background:#9a3412}$ .w{background:#0b7a5b}`},
{n:'Çerçeveli',k:'cubuk',b:69,h:IKILI,c:`\${left:0;right:0;bottom:0;gap:10px;padding:10px 12px calc(10px + ${SAFE});background:#fff;border-top:1px solid #e5e7eb}$ a{flex:1;min-height:48px;border-radius:8px;border:2px solid}$ .t{color:#1e40af;border-color:#1e40af}$ .w{color:#0b6b50;border-color:#0b6b50}`},
{n:'Üst çubuk',k:'cubuk',b:48,ust:1,h:t('{NO}')+w('Yazın'),c:`\${left:0;right:0;top:0;padding-top:env(safe-area-inset-top);background:#0b3b34}$ a{min-height:48px}$ .t{flex:1;font-size:17px}$ .w{padding:0 20px;background:#25d366;color:#06281b}`},
{n:'Bordo altın',k:'cubuk',b:60,h:IKILI,c:`\${${BAR}background:#5b1020;border-top:2px solid #d9b45f}$ a{flex:1;min-height:58px;color:#f6dfa6;font-weight:500}$ .w{border-left:1px solid #9b6a45}`},
{n:'Buzlu cam',k:'cubuk',b:58,h:IKILI,c:`\${${BAR}background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-top:1px solid rgba(255,255,255,.9);box-shadow:0 -1px 10px rgba(0,0,0,.12)}$ a{flex:1;min-height:58px;color:#0f172a}$ .w{color:#075e54}`},
{n:'Ortada büyük WhatsApp',k:'cubuk',b:60,h:t('Ara')+wI+s('SMS'),c:`\${${BAR}background:#fff;box-shadow:0 -2px 14px rgba(0,0,0,.15)}$ a{flex:1;min-height:60px;color:#1f2937}$ .w{flex:none;width:72px;height:72px;margin-top:-26px;border-radius:50%;background:#25d366;color:#06281b;border:5px solid #fff}$ .w svg{width:34px;height:34px}`},
{n:'7/24 acil',k:'cubuk',b:104,h:t('7/24 Hemen Arayın')+w('WhatsApp’tan konum gönderin'),c:`\${${BAR}flex-direction:column;background:#0b5c45}$ .t{min-height:60px;background:#c81e1e;font-size:20px;font-weight:800}$ .t svg{width:26px;height:26px}$ .w{min-height:44px;font-size:15px}`},

/* ---- Yüzen kapsüller ---- */
{n:'Bitişik kapsül',k:'kapsul',b:80,h:IKILI,c:`\${${YUZ}gap:0;border-radius:999px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.28)}${ESIT}$ .t{background:#1e40af}$ .w{background:#0b7a5b}`},
{n:'Ayrı kapsüller',k:'kapsul',b:76,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:52px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.22)}$ .t{background:#0f172a}$ .w{background:#25d366;color:#06281b}`},
{n:'Neon',k:'kapsul',b:76,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:52px;border-radius:12px;background:#07090f;border:2px solid}$ .t{color:#3ee6ff;box-shadow:0 0 14px rgba(62,230,255,.55)}$ .w{color:#39ff88;box-shadow:0 0 14px rgba(57,255,136,.55)}`},
{n:'Pastel',k:'kapsul',b:76,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:52px;border-radius:16px}$ .t{background:#dbe7ff;color:#1e3a8a}$ .w{background:#cdf3df;color:#065f46}`},
{n:'Basmalı 3B',k:'kapsul',b:84,h:IKILI,c:`\${${YUZ}bottom:calc(18px + ${SAFE})}$ a{flex:1;min-height:52px;border-radius:12px;transition:transform .08s,box-shadow .08s}$ .t{background:#c2410c;box-shadow:0 6px 0 #7c2d12}$ .w{background:#0b7a5b;box-shadow:0 6px 0 #064e3b}$ a:active{transform:translateY(5px);box-shadow:0 1px 0 #222}`},
{n:'Kalın çerçeve',k:'kapsul',b:84,h:IKILI,c:`\${${YUZ}right:18px;gap:14px;bottom:calc(16px + ${SAFE})}$ a{flex:1;min-height:52px;color:#111;border:2px solid #111;box-shadow:4px 4px 0 #111;font-weight:800}$ .t{background:#ffd84d}$ .w{background:#5ee08d}$ a:active{transform:translate(4px,4px);box-shadow:none}`},
{n:'Kupon',k:'kapsul',b:80,h:IKILI,c:`\${${YUZ}gap:0;background:#fffaf0;border:2px dashed #b45309;border-radius:10px}$ a{flex:1;min-height:52px;color:#7c2d12}$ .w{border-left:2px dashed #b45309;color:#065f46}`},
{n:'Uzun WhatsApp, yuvarlak telefon',k:'kapsul',b:80,h:tI+w('WhatsApp’tan yazın'),c:`\${${YUZ}}$ a{min-height:56px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ .t{width:56px;background:#1d4ed8}$ .w{flex:1;background:#0b7a5b}`},
{n:'Uzun telefon, yuvarlak WhatsApp',k:'kapsul',b:80,h:t('{NO}')+wI,c:`\${${YUZ}}$ a{min-height:56px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ .t{flex:1;background:#fff;color:#111827;font-size:18px;font-weight:700}$ .t svg{color:#c81e1e}$ .w{width:56px;background:#25d366;color:#06281b}$ .w svg{width:28px;height:28px}`},
{n:'Mor pembe',k:'kapsul',b:78,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:54px;border-radius:18px}$ .t{background:linear-gradient(120deg,#6d28d9,#a21caf)}$ .w{background:linear-gradient(120deg,#a21caf,#be185d)}`},
{n:'Siyah mat, renkli yuva',k:'kapsul',b:78,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:54px;padding:0 6px;justify-content:flex-start;border-radius:999px;background:#18181b;font-size:15px;min-width:0}$ svg{width:36px;height:36px;padding:9px;border-radius:50%}$ .t svg{background:#2563eb}$ .w svg{background:#25d366;color:#06281b}`},
{n:'Beyaz, renkli yuva',k:'kapsul',b:78,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:54px;padding:0 6px;justify-content:flex-start;border-radius:12px;background:#fff;color:#1f2937;font-size:15px;box-shadow:0 3px 14px rgba(0,0,0,.2);min-width:0}$ svg{width:36px;height:36px;padding:8px;border-radius:9px;color:#fff}$ .t svg{background:#ea580c}$ .w svg{background:#128c7e}`},
{n:'Parlayan ışık',k:'kapsul',b:78,h:IKILI,c:`\${${YUZ}}$ a{position:relative;overflow:hidden;flex:1;min-height:54px;border-radius:10px}$ .t{background:#9f1239}$ .w{background:#0b7a5b}$ a::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent);animation:ANIM 3.5s infinite}@keyframes ANIM{0%,55%{left:-60%}100%{left:130%}}`},
{n:'Kahve krem',k:'kapsul',b:78,h:IKILI,c:`\${${YUZ}}$ a{flex:1;min-height:54px;border-radius:6px 22px 6px 22px}$ .t{background:#5c3719;color:#fdf1dc}$ .w{background:#f3dfbd;color:#4a2a10}`},
{n:'Lacivert turuncu',k:'kapsul',b:76,h:IKILI,c:`\${${YUZ}gap:8px}$ a{flex:1;min-height:52px;border-radius:5px;font-weight:700}$ .t{background:#ff9f1c;color:#14213d}$ .w{background:#14213d;color:#fff;border-bottom:4px solid #25d366}`},

/* ---- Yuvarlak ikonlar ---- */
{n:'Sağda alt alta',k:'yuvarlak',h:IKON,c:`\${${SAG}}${DAIRE}$ .t{background:#1d4ed8}$ .w{background:#25d366;color:#06281b}`},
{n:'İki köşe',k:'yuvarlak',h:IKON,c:`\${left:16px;right:16px;bottom:calc(16px + ${SAFE});justify-content:space-between;pointer-events:none}$ a{pointer-events:auto}${DAIRE}$ .t{background:#c81e1e}$ .w{background:#128c7e}`},
{n:'Nabız halkası',k:'yuvarlak',h:IKON,c:`\${${SAG}gap:20px}${DAIRE}$ .t{background:#1e40af}$ .w{background:#128c7e;animation:ANIM 2s infinite}@keyframes ANIM{0%{box-shadow:0 0 0 0 rgba(18,140,126,.6)}80%,100%{box-shadow:0 0 0 20px rgba(18,140,126,0)}}`},
{n:'Uygulama simgesi',k:'yuvarlak',h:IKON,c:`\${${SAG}}$ a{width:60px;height:60px;border-radius:16px;box-shadow:0 4px 12px rgba(0,0,0,.25)}$ svg{width:34px;height:34px}$ .t{background:linear-gradient(#2f7cf6,#1b4fc4)}$ .w{background:linear-gradient(#5bf37f,#1fbf50);color:#06281b}`},
{n:'Beyaz daire',k:'yuvarlak',h:IKON,c:`\${${SAG}}${DAIRE}$ a{background:#fff}$ .t{color:#1d4ed8}$ .w{color:#128c7e}`},
{n:'Çalan telefon',k:'yuvarlak',h:IKON,c:`\${${SAG}}${DAIRE}$ .t{background:#c2410c}$ .w{background:#0b7a5b}$ .t svg{animation:ANIM 2.4s infinite}@keyframes ANIM{0%,50%,100%{transform:rotate(0)}5%,15%,25%,35%{transform:rotate(-16deg)}10%,20%,30%,40%{transform:rotate(16deg)}}`},
{n:'Altıgen',k:'yuvarlak',h:IKON,c:`\${${SAG}gap:6px}$ a{width:62px;height:70px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}$ svg{width:28px;height:28px}$ .t{background:#7c2d12}$ .w{background:#f59e0b;color:#2b1503}`},
{n:'Damla',k:'yuvarlak',h:IKON,c:`\${${SAG}flex-direction:row}$ a{width:58px;height:58px;box-shadow:0 4px 12px rgba(0,0,0,.22)}$ svg{width:27px;height:27px}$ .t{background:#0e7490;border-radius:50% 50% 6px 50%}$ .w{background:#15803d;border-radius:50% 50% 50% 6px}`},
{n:'Çift halka',k:'yuvarlak',h:IKON,c:`\${${SAG}gap:20px;right:20px;bottom:calc(20px + ${SAFE})}$ a{width:54px;height:54px;border-radius:50%}$ svg{width:26px;height:26px}$ .t{background:#4338ca;box-shadow:0 0 0 3px #fff,0 0 0 6px #4338ca}$ .w{background:#0b7a5b;box-shadow:0 0 0 3px #fff,0 0 0 6px #0b7a5b}`},
{n:'Etiketli daire',k:'yuvarlak',h:t('Hemen Ara')+w('WhatsApp'),c:`\${${SAG}align-items:flex-end}$ a{gap:10px;color:#111827;font-size:15px}$ span{padding:7px 12px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2);order:-1}$ svg{width:54px;height:54px;padding:14px;border-radius:50%;color:#fff}$ .t svg{background:#1d4ed8}$ .w svg{background:#128c7e}`},
{n:'Gökkuşağı halka',k:'yuvarlak',h:IKON,c:`\${${SAG}}$ a{width:62px;height:62px;border-radius:50%;border:5px solid transparent;color:#111827;background:linear-gradient(#fff,#fff) padding-box,conic-gradient(#f43f5e,#f59e0b,#22c55e,#0ea5e9,#8b5cf6,#f43f5e) border-box;box-shadow:0 4px 12px rgba(0,0,0,.2)}$ svg{width:26px;height:26px}$ .w{color:#128c7e}`},
{n:'Tek parça hap',k:'yuvarlak',h:IKON,c:`\${${SAG}gap:0;border-radius:999px;overflow:hidden;background:#0f172a;box-shadow:0 5px 16px rgba(0,0,0,.3)}$ a{width:58px;height:62px}$ svg{width:27px;height:27px}$ .t{border-bottom:1px solid #334155}$ .w{color:#25d366}`},

/* ---- Yan kenar ---- */
{n:'Sağ kenar',k:'yan',h:IKON,c:`\${right:0;${YAN}border-radius:12px 0 0 12px;overflow:hidden;box-shadow:0 3px 14px rgba(0,0,0,.25)}$ a{width:52px;height:56px}$ .t{background:#1d4ed8}$ .w{background:#0b7a5b}`},
{n:'Dikey yazı',k:'yan',h:IKILI,c:`\${right:0;${YAN}gap:8px}$ a{writing-mode:vertical-rl;padding:14px 0;width:44px;border-radius:10px 0 0 10px;font-size:15px}$ .t{background:#7f1d1d}$ .w{background:#065f46}`},
{n:'Sol siyah',k:'yan',h:t('Ara')+w('Yaz'),c:`\${left:0;${YAN}background:#111;border-radius:0 14px 14px 0}$ a{flex-direction:column;gap:4px;width:62px;height:68px;font-size:14px}$ .t{color:#ffd54a;border-bottom:1px solid #3f3f46}$ .w{color:#4ade80}`},
{n:'Kenar etiketi',k:'yan',h:t('Ara')+w('WhatsApp'),c:`\${right:0;${YAN}align-items:flex-end;gap:10px}$ a{min-height:46px;padding:0 14px 0 16px;border-radius:999px 0 0 999px;box-shadow:0 3px 10px rgba(0,0,0,.22);font-size:15px}$ .t{background:#c2410c}$ .w{background:#0b7a5b}`},
{n:'Karşılıklı kenar',k:'yan',h:IKON,c:`\${left:0;right:0;top:50%;transform:translateY(-50%);justify-content:space-between;pointer-events:none}$ a{pointer-events:auto;width:50px;height:64px}$ .t{background:#4338ca;border-radius:0 32px 32px 0}$ .w{background:#128c7e;border-radius:32px 0 0 32px}`},
{n:'Kurdele',k:'yan',h:t('Hemen Ara')+w('WhatsApp'),c:`\${left:0;bottom:calc(24px + ${SAFE});flex-direction:column;gap:8px;align-items:flex-start}$ a{min-height:46px;padding:0 32px 0 14px;clip-path:polygon(0 0,100% 0,calc(100% - 16px) 50%,100% 100%,0 100%)}$ .t{background:#b91c1c}$ .w{background:#166534}`},

/* ---- Açılır ---- */
{n:'Yukarı açılan daire',k:'acilir',h:`<details><summary aria-label="İletişim seçenekleri">${SMS}</summary><div>${IKON}</div></details>`,c:`\${right:16px;bottom:calc(16px + ${SAFE})}$ summary,$ a{display:flex;align-items:center;justify-content:center;width:58px;height:58px;border-radius:50%;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.28)}$ summary{background:#0f172a}$ svg{width:27px;height:27px}$ div{position:absolute;right:0;bottom:70px;display:flex;flex-direction:column;gap:12px}$ .t{background:#1d4ed8}$ .w{background:#0b7a5b}`},
{n:'Bize ulaşın listesi',k:'acilir',h:`<details><summary>Bize ulaşın</summary><div>${t('{NO}')}${w('WhatsApp’tan yazın')}</div></details>`,c:`\${right:16px;bottom:calc(16px + ${SAFE})}$ summary{display:flex;align-items:center;min-height:52px;padding:0 24px;border-radius:999px;background:#0b7a5b;color:#fff;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)}$ div{position:absolute;right:0;bottom:62px;width:240px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.25)}$ a{justify-content:flex-start;gap:12px;min-height:54px;padding:0 18px;color:#1f2937}$ .w{border-top:1px solid #e5e7eb}$ .t svg{color:#1d4ed8}$ .w svg{color:#128c7e}`},
{n:'Yana açılan',k:'acilir',h:`<details><summary aria-label="İletişim seçenekleri">${TEL}</summary><div>${t('Ara')}${w('Yaz')}</div></details>`,c:`\${right:16px;bottom:calc(16px + ${SAFE})}$ summary{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;width:60px;height:60px;border-radius:50%;background:#be123c;color:#fff}$ summary svg{width:28px;height:28px}$ div{position:absolute;right:0;top:4px;display:flex;height:52px;padding:0 70px 0 10px;border-radius:999px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.24)}$ a{padding:0 12px;color:#1f2937}$ .t svg{color:#be123c}$ .w svg{color:#128c7e}`},
{n:'Alttan panel',k:'acilir',b:54,h:`<details><summary>İletişim</summary><div>${t('Telefonla ara')}${w('WhatsApp’tan yaz')}${s('SMS gönder')}</div></details>`,c:`\${${BAR}background:#312e81}$ details{width:100%}$ summary{display:flex;align-items:center;justify-content:center;min-height:54px;color:#fff;font-weight:700}$ div{position:absolute;left:0;right:0;bottom:100%;background:#fff;border-radius:18px 18px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.2);padding:8px 0}$ a{justify-content:flex-start;gap:14px;min-height:50px;padding:0 22px;color:#1e1b4b}$ svg{color:#4338ca}$ .w svg{color:#128c7e}`},

/* ---- Kartlar ---- */
{n:'Konuşma balonu',k:'kart',h:`<p>Merhaba! Size nasıl yardımcı olabiliriz?</p><div>${IKON}</div>`,c:`\${right:16px;left:16px;bottom:calc(16px + ${SAFE});flex-direction:column;align-items:flex-end;gap:14px;pointer-events:none}$ p{position:relative;max-width:230px;padding:12px 16px;border-radius:16px;background:#fff;color:#1f2937;font-size:15px;box-shadow:0 3px 14px rgba(0,0,0,.2)}$ p::after{content:"";position:absolute;right:22px;bottom:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}$ div{display:flex;gap:12px}$ a{pointer-events:auto;width:58px;height:58px;border-radius:50%}$ svg{width:28px;height:28px}$ .t{background:#1d4ed8}$ .w{background:#25d366;color:#06281b}`},
{n:'Kartvizit',k:'kart',b:142,h:`<p><b>Firma Adınız</b>{NO}</p><div>${t('Ara')}${w('WhatsApp')}</div>`,c:`\${${YUZ}flex-direction:column;gap:12px;padding:14px;background:#fff;border-left:6px solid #b45309;border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,.22)}$ p{color:#4b5563}$ b{display:block;color:#111827;font-size:18px}$ div{display:flex;gap:8px}$ a{flex:1;min-height:46px;border-radius:6px}$ .t{background:#b45309}$ .w{background:#0b7a5b}`},
{n:'Sohbet penceresi',k:'kart',h:`<p class="b">Firma Adınız</p><p class="m">Merhaba, size nasıl yardımcı olalım?</p><div>${tI}${w('Sohbeti başlat')}</div>`,c:`\${right:14px;bottom:calc(14px + ${SAFE});width:264px;flex-direction:column;background:#efe7dd;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.3)}$ .b{padding:14px 16px;background:#075e54;color:#fff;font-weight:700}$ .m{margin:14px 34px 14px 12px;padding:10px 12px;border-radius:0 10px 10px 10px;background:#fff;color:#1f2937;font-size:15px}$ div{display:flex;gap:8px;padding:0 12px 12px}$ a{min-height:46px;border-radius:999px;font-size:15px}$ .t{width:46px;background:#075e54}$ .w{flex:1;background:#25d366;color:#06281b}`},
{n:'Bilet',k:'kart',b:92,h:`<p>Ücretsiz<br>teklif alın</p>${IKON}`,c:`\${${YUZ}align-items:center;padding:12px 26px;color:#3b0764;background:radial-gradient(circle at 0 50%,transparent 11px,#f3d9ff 12px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 11px,#f3d9ff 12px) right/51% 100% no-repeat}$ p{flex:1;font-weight:800;font-size:17px}$ a{width:50px;height:50px;border-radius:12px}$ .t{background:#6b21a8}$ .w{background:#0b7a5b}`},
{n:'İki kutu',k:'kart',b:112,h:`<a class="t" href="{TEL}">${TEL}<span>Telefon<small>Hemen konuşalım</small></span></a><a class="w" href="{WA}" target="_blank" rel="noopener">${WAI}<span>WhatsApp<small>Mesaj bırakın</small></span></a>`,c:`\${${YUZ}}$ a{flex:1 1 0;min-width:0;flex-direction:column;align-items:flex-start;gap:8px;padding:12px;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.2)}$ small{display:block;margin-top:2px;font-size:13px;font-weight:400}$ svg{width:26px;height:26px}$ .t{background:#0c4a6e}$ .w{background:#d9fbe5;color:#064e3b}`},
{n:'Çalışma saatli',k:'kart',b:118,h:`<p>Hafta içi 09.00–18.00</p><div>${IKILI}</div>`,c:`\${${YUZ}flex-direction:column;gap:0;border-radius:14px;overflow:hidden;background:#1f2937;box-shadow:0 5px 18px rgba(0,0,0,.28)}$ p{padding:9px 12px;text-align:center;font-size:14px;color:#fde68a}$ div{display:flex}$ a{flex:1;min-height:54px}$ .t{background:#0369a1}$ .w{background:#0b7a5b}`},
];

const cift = n => String(n).padStart(2, '0');
function cssYaz(d, no) {
  return (TEMEL + d.c).replaceAll('$', `.wt${cift(no)}.wt${cift(no)}`).replaceAll('ANIM', `wt${cift(no)}-hareket`);
}
function htmlYaz(d, no, v) {
  const ic = d.h.replaceAll('{TEL}', v.tel).replaceAll('{WA}', v.wa).replaceAll('{SMS}', v.sms).replaceAll('{NO}', v.no);
  return `<nav class="wt${cift(no)}" aria-label="Hızlı iletişim">${ic}</nav>`;
}
/* Siteye yapıştırılacak tam kod */
function kodYaz(d, no, v) {
  const c = `wt${cift(no)}`;
  const kural = cssYaz(d, no).replaceAll('}', '}\n').trim();
  const bosluk = d.b ? `\nbody{padding-${d.ust ? 'top' : 'bottom'}:calc(${d.b}px + env(safe-area-inset-${d.ust ? 'top' : 'bottom'}))!important}` : '';
  const hareket = d.c.includes('ANIM') ? `\n@media (prefers-reduced-motion:reduce){.${c} *,.${c} *::after{animation:none!important}}` : '';
  return `<!-- ${cift(no)} ${d.n} -->\n<style>\n.${c}{display:none}\n@media (max-width:767px){\n${kural}${bosluk}\n}${hareket}\n@media print{.${c}.${c}{display:none}}\n</style>\n${htmlYaz(d, no, v)}\n`;
}
