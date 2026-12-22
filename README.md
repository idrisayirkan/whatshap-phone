# whatshap-phone

Siteye eklenebilen 72 hazır WhatsApp ve telefon butonu. Eklenti ve üyelik gerekmez.

**Demo: https://idrisayirkan.github.io/whatshap-phone/**

## Kullanım

1. Demoda numaranı yaz, bir tasarım seç, **Kodu kopyala** düğmesine bas.
2. Siteye ekle:
   - **Elementor:** footer şablonuna bir HTML bileşeni koyup yapıştır.
   - **Diğer siteler:** `</body>` etiketinden hemen önce yapıştır.
3. Önbelleği temizle, telefonundan dene.

## Tasarımlar

Alt çubuklar (18), yüzen butonlar (15), yuvarlak ikonlar (12), yan kenar (6), açılır menü (4), kartlar (6) ve akıllı tasarımlar (11).

Akıllı tasarımlar: temsilci listesi, yazışma penceresi, ön bilgi formu, hazır sorular, randevu isteği, bilgisayarda karekod, açık/kapalı çubuğu, kaydırınca küçülen, sonradan çıkan balon, sürüklenebilir, dönen yazı.

## Ayarlar

- Telefon ve WhatsApp için ayrı numara, hazır mesaj, mesajda sayfa adı ve bağlantısı
- Yazılar, renkler, yalnızca telefon ya da yalnızca WhatsApp
- Gecikme, kaydırma yüzdesi, aşağı kaydırırken gizleme
- Çalışma günleri ve saatleri (Türkiye saati), kapalıyken gizleme ya da yalnızca WhatsApp
- Sayfaya ve cihaza göre gösterme
- Tıklamaları Google Analytics, Tag Manager ve Meta Pixel'e bildirme (`iletisim_tiklama`)

JavaScript yalnızca seçilen özellik gerektiriyorsa koda eklenir. Kod dışarıdan dosya yüklemez.

## Özellikler seçilirken incelenen araçlar

[Click to Chat](https://wordpress.org/plugins/click-to-chat-for-whatsapp/), [Joinchat](https://wordpress.org/plugins/creame-whatsapp-me/), [Social Chat](https://wordpress.org/plugins/wp-whatsapp-chat/), [WP Chat App](https://wordpress.org/plugins/wp-whatsapp/), [Chaty](https://wordpress.org/plugins/chaty/), [Call Now Button](https://wordpress.org/plugins/call-now-button/), [WP Call Button](https://wordpress.org/plugins/wp-call-button/), [ChatHelp](https://wordpress.org/plugins/chat-help/), [Bigloop](https://wordpress.org/plugins/bigloop-call-button-contact-bar/), [Add Chat App Button](https://wordpress.org/plugins/add-whatsapp-button/), [Elfsight](https://elfsight.com/whatsapp-chat-widget/), [GetButton](https://getbutton.io/), [NowButtons](https://nowbuttons.com/), [Wassenger](https://wassenger.com/whatsapp-chat-button), [whatsapp-floating](https://www.jsdelivr.com/package/npm/whatsapp-floating). Bu araçlardan kod alınmadı.

## Dosyalar

| Dosya | İçinde |
| --- | --- |
| `tasarimlar.js` | JavaScript gerektirmeyen 61 tasarım |
| `akilli.js` | 11 akıllı tasarım ve ortak davranışlar |
| `kod.js` | Kopyalanan kodu üretir |
| `sayfa.js`, `index.html` | Demo sayfası |
| `butonlar.html` | Demosuz, elle düzenlenen tek sade örnek |
| `qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT |

WhatsApp, Meta'nın markasıdır. Bu projenin WhatsApp ile resmî bir bağlantısı yoktur.

## Lisans

[MIT](LICENSE). Ticari siteler dahil serbestçe kullanabilir, değiştirebilir ve paylaşabilirsin.
