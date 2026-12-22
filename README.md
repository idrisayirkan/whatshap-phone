# whatshap-phone

Sitelerimize mobilde görünmesi için ekleyebileceğimiz WhatsApp ve telefon butonları.

Ekranın altında sabit durur, yalnızca telefonda (767px ve altı) görünür. JavaScript ve eklenti gerektirmez.

## Kurulum

1. [butonlar.html](butonlar.html) dosyasının tamamını kopyala.
2. `905000000000` geçen iki yeri kendi numaranla değiştir. Başında ülke kodu olsun, boşluk koyma. `tel:` linkindeki `+` kalsın.
3. Siteye ekle:
   - **Elementor:** tüm sayfalarda görünmesi için footer şablonuna bir HTML bileşeni koyup yapıştır.
   - **Diğer siteler:** `</body>` etiketinden hemen önce yapıştır.

## Değiştirebileceklerin

| Ne | Nerede |
| --- | --- |
| Hazır mesaj | `text=` sonrası (boşluk `%20`, virgül `%2C`) |
| Renkler | `--wp-renk` ve `--tel-renk` |
| Yazılar | `Hemen Ara` ve `WhatsApp` |
| Görüneceği ekran genişliği | `max-width: 767px` |

## Butonlar altta sabit durmuyorsa

Kodu saran bölümde hareket efekti ya da `transform` varsa `position: fixed` çalışmaz. HTML bileşenini efektsiz bir bölüme taşı.
