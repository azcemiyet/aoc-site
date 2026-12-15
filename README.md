# Azərbaycan Öğrenci Cemiyeti · web sitesi

Düz HTML + CSS + biraz JavaScript. Derleme (build) yok; Cloudflare Pages dosyaları olduğu gibi yayınlar.

## Klasörler

```
index.html              ana sayfa
css/style.css           tüm sayfaların ortak stili (renkler en üstte)
js/main.js              menüler, etkinlik kartları, bülten formu, üye formu linki
data/etkinlikler.json   yaklaşan etkinlikler listesi
img/                    fotoğraflar ve logo (aşağıdaki listeye bak)
```

## Fotoğraflar (img/ klasörüne bu adlarla koy)

| Dosya | Ne | Önerilen boyut |
|---|---|---|
| logo.png | cemiyet logosu (şeffaf zeminli) | yükseklik en az 104 px |
| favicon.png | tarayıcı sekmesi ikonu | 512×512 |
| hero.jpg | açılış fotoğrafı, yatay (Beyazıt, Kulüpler Günü) | 1600×1200 |
| hero-dikey.jpg | aynı fotoğrafın telefon için dikey kırpımı | 900×1200 |
| etkinlik-*.jpg | etkinlik kartı fotoğrafları | 1200×900 (4:3) |
| haber-kho.jpg, haber-capitol.jpg, haber-tesekkur.jpg | haber kartları | 1200×900 (4:3) |

Fotoğrafları WhatsApp'tan değil, orijinal dosya olarak al; yüklemeden önce https://squoosh.app ile küçült (300 KB altı ideal).

## Sık yapılacak işler

**Yeni etkinlik eklemek:** `data/etkinlikler.json` dosyasına bir blok daha ekle. Tarih biçimi: `2027-02-20T18:30:00+03:00`. Tarihi geçen etkinlik ana sayfadan kendiliğinden kalkar; dosyadan silmene gerek yok. Fotoğraf yoksa `"foto": ""` yaz, kart bordo zeminli görünür.

**Üye formu linki:** `js/main.js` dosyasının başındaki `UYE_FORMU` satırı.

**Rakamlar (üye, üniversite, etkinlik):** `index.html` içinde "RAKAMLAR" bölümü.

## Yayına alma (Cloudflare Pages)

1. Bu klasörü cemiyetin GitHub organizasyonunda bir depoya yükle.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → depoyu seç.
3. Build ayarları: Framework preset **None**, build command **boş**, output directory **/** .
4. Her `git push` sonrası site birkaç saniyede güncellenir. Alan adı alınınca Pages projesinde Custom domains'ten bağlanır.

## Henüz yapılmayanlar

- Diğer sayfalar (Hakkımızda, Etkinlikler, Haberler, İletişim, KVKK, 404): menü linkleri şimdilik boş sayfaya gider.
- Bülten formu veri göndermiyor; servis seçilince bağlanacak.
- Dil seçimi (AZ / EN) 2. sürümde.
- Halı şeridi şimdilik CSS deseni; kendi halı fotoğrafımız gelince `css/style.css` içindeki `.hali-serit`.
- Google Fonts şu an Google sunucusundan yükleniyor; KVKK metni yazılırken fontları siteye gömmek düşünülebilir.
