/* =========================================================
   AÖC web sitesi · küçük yardımcı kodlar
   ========================================================= */

// Üye ol butonlarının gideceği Google Form.
// Form hazır olunca linki buraya yapıştır; sitedeki tüm "Aramıza katıl" butonları değişir.
const UYE_FORMU = 'https://docs.google.com/forms/d/e/1FAIpQLSewI6UjdUDgc_-CTpHLANPmobe7LqyX86wlxpCLoAAqdWIrzQ/viewform';

// Dil: Azərbaycanca sayfalar /az/ klasöründe durur ve <html lang="az"> taşır.
const AZ = document.documentElement.lang === 'az';
const KOK = AZ ? '../' : ''; // json ve img dosyaları sitenin kökünde

const AYLAR_KUCUK = AZ
  ? ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr']
  : ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const AYLAR = AYLAR_KUCUK.map((a) => a.toLocaleUpperCase(AZ ? 'az' : 'tr'));
const GUNLER = AZ
  ? ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə']
  : ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

// Sitedeki kod içi yazılar. Yeni bir yazı eklenirse iki dilde de yazılmalı.
const YAZI = AZ ? {
  yukleniyorHata: 'Tədbirlər hazırda yüklənmədi. <a href="etkinlikler.html">Tədbirlər səhifəsinə</a> baxa bilərsən.',
  yakindaEtkinlik: 'Yeni tədbirlər tezliklə burada olacaq. Xəbərdar olmaq üçün bülletenə abunə ola bilərsən.',
  planYok: 'Hazırda planlaşdırılmış tədbir yoxdur. Yeni tədbirləri Instagram səhifəmizdən də izləyə bilərsən.',
  gecmisYok: 'Hələ keçmiş tədbir əlavə olunmayıb.',
  etkinlikHata: 'Tədbir hazırda yüklənmədi, zəhmət olmasa səhifəni yenilə.',
  etkinliklerHata: 'Tədbirlər hazırda yüklənmədi, zəhmət olmasa səhifəni yenilə.',
  etkinlikYok: 'Bu tədbir tapılmadı. <a href="etkinlikler">Bütün tədbirlərə qayıt</a>.',
  anaSayfa: 'Ana səhifə', etkinlikler: 'Tədbirlər', haberler: 'Xəbərlər', konum: 'Mövqe',
  gecmisEtkinlik: 'Keçmiş tədbir', tarih: 'TARİX', yer: 'YER', kayit: 'Qeydiyyatdan keç',
  tumEtkinlikler: '← Bütün tədbirlər', tumHaberler: '← Bütün xəbərlər',
  haberYakinda: 'Xəbərlər tezliklə burada olacaq.', haberYok: 'Hələ xəbər əlavə olunmayıb.',
  haberlerHata: 'Xəbərlər hazırda yüklənmədi, zəhmət olmasa səhifəni yenilə.',
  haberBulunamadi: 'Bu xəbər tapılmadı. <a href="haberler">Bütün xəbərlərə qayıt</a>.',
  haberHata: 'Xəbər hazırda yüklənmədi, zəhmət olmasa səhifəni yenilə.',
  epostaGecersiz: 'Zəhmət olmasa düzgün e-poçt ünvanı yaz.',
  kvkkIsaretle: 'Davam etmək üçün e-poçt almaq istədiyini təsdiqlə.',
  bultenTesekkur: 'Təşəkkürlər, abunəliyin qeydə alındı! Tədbir elanları və bülletenimiz e-poçtuna gələcək.',
  bultenHata: 'Abunəlik hazırda alınmadı. Zəhmət olmasa bir az sonra yenidən cəhd et.',
  kapat: 'Bağla', onceki: 'Əvvəlki foto', sonraki: 'Növbəti foto',
  gonderiliyor: 'Göndərilir…',
  gonderildi: 'Təşəkkürlər! Mesajınız bizə çatdı, 1–3 gün ərzində cavab verəcəyik.',
  gonderilemedi: 'Mesaj göndərilmədi. Zəhmət olmasa yenidən cəhd edin və ya azerbaycanogrencicemiyeti@gmail.com ünvanına yazın.',
  etiket: { 'ETKİNLİK': 'TƏDBİR', 'BULUŞMA': 'GÖRÜŞ', 'GEZİ': 'GƏZİNTİ', 'KÜLTÜR': 'MƏDƏNİYYƏT', 'MİLLİ GÜN': 'MİLLİ GÜN', 'AKADEMİK': 'AKADEMİK',
    'ANMA': 'ANIM', 'SPOR': 'İDMAN', 'ATÖLYE': 'MASTER-KLASS',
    'HABER': 'XƏBƏR', 'GURUR': 'QÜRUR', 'ETKİNLİK NOTU': 'TƏDBİRDƏN QEYDLƏR', 'DUYURU': 'ELAN' },
} : {
  yukleniyorHata: 'Etkinlikler şu an yüklenemedi. <a href="etkinlikler.html">Etkinlikler sayfasına</a> göz atabilirsin.',
  yakindaEtkinlik: 'Yeni etkinlikler yakında burada. Haberdar olmak için bültene abone olabilirsin.',
  planYok: 'Şu an planlanmış bir etkinlik yok. Yeni etkinlikleri Instagram hesabımızdan da takip edebilirsin.',
  gecmisYok: 'Henüz geçmiş etkinlik eklenmedi.',
  etkinlikHata: 'Etkinlik şu an yüklenemedi, lütfen sayfayı yenile.',
  etkinliklerHata: 'Etkinlikler şu an yüklenemedi, lütfen sayfayı yenile.',
  etkinlikYok: 'Bu etkinlik bulunamadı. <a href="etkinlikler">Tüm etkinliklere dön</a>.',
  anaSayfa: 'Ana sayfa', etkinlikler: 'Etkinlikler', haberler: 'Haberler', konum: 'Konum',
  gecmisEtkinlik: 'Geçmiş etkinlik', tarih: 'TARİH', yer: 'YER', kayit: 'Kayıt ol',
  tumEtkinlikler: '← Tüm etkinlikler', tumHaberler: '← Tüm haberler',
  haberYakinda: 'Yakında haberler burada.', haberYok: 'Henüz haber eklenmedi.',
  haberlerHata: 'Haberler şu an yüklenemedi, lütfen sayfayı yenile.',
  haberBulunamadi: 'Bu haber bulunamadı. <a href="haberler">Tüm haberlere dön</a>.',
  haberHata: 'Haber şu an yüklenemedi, lütfen sayfayı yenile.',
  epostaGecersiz: 'Lütfen geçerli bir e-posta adresi yaz.',
  kvkkIsaretle: 'Devam etmek için e-posta almak istediğini onayla.',
  bultenTesekkur: 'Teşekkürler, aboneliğin alındı! Etkinlik duyurularımız ve bültenimiz e-posta kutuna gelecek.',
  bultenHata: 'Abonelik şu an alınamadı. Lütfen biraz sonra tekrar dene.',
  kapat: 'Kapat', onceki: 'Önceki fotoğraf', sonraki: 'Sonraki fotoğraf',
  gonderiliyor: 'Gönderiliyor…',
  gonderildi: 'Teşekkürler! Mesajınız bize ulaştı, 1–3 gün içinde dönüş yapacağız.',
  gonderilemedi: 'Mesaj gönderilemedi. Lütfen tekrar deneyin ya da azerbaycanogrencicemiyeti@gmail.com adresine yazın.',
  etiket: {},
};

// Panelden gelen yazı: Azərbaycanca sayfada "az" alanı doluysa o, boşsa Türkçesi.
function al(o, alan) { return (AZ && o && o.az && o.az[alan]) || (o && o[alan]) || ''; }
function etiketYaz(t, varsayilan) { const e = t || varsayilan; return YAZI.etiket[e] || e; }
// Panelin yazdığı fotoğraf yolları: "/img/..." olduğu gibi, "img/..." ise /az/ altından köke çıkılır.
function yol(p) { return !p || /^(https?:)?\//.test(p) ? (p || '') : KOK + p; }

document.addEventListener('DOMContentLoaded', () => {
  uyeLinkleri();
  masaustuMenu();
  telefonMenu();
  yaklasanEtkinlikler();
  etkinlikSayfasi();
  etkinlikDetay();
  haberListeleri();
  haberDetay();
  yonetimSayfasi();
  bultenFormu();
  document.querySelectorAll('[data-dil]').forEach((a) => { a.href = a.getAttribute('href') + location.search; });
  dilMenusu();
  const yil = document.getElementById('yil');
  if (yil) yil.textContent = new Date().getFullYear();
});

/* ---------- "Aramıza katıl" ---------- */
function uyeLinkleri() {
  document.querySelectorAll('[data-uye-formu]').forEach((a) => {
    a.href = UYE_FORMU;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/* ---------- Masaüstü "Hakkımızda" açılır menüsü ---------- */
function masaustuMenu() {
  document.querySelectorAll('.dropdown').forEach((dd) => {
    const btn = dd.querySelector('.dropdown-toggle');
    const menu = dd.querySelector('.dropdown-menu');
    const kapat = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const acik = !menu.hidden;
      menu.hidden = acik;
      btn.setAttribute('aria-expanded', String(!acik));
    });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) kapat(); });
    dd.addEventListener('keydown', (e) => { if (e.key === 'Escape') { kapat(); btn.focus(); } });
  });
}

/* ---------- Telefon menüsü ---------- */
function telefonMenu() {
  const ac = document.querySelector('.menu-btn');
  const menu = document.getElementById('mobil-menu');
  if (!ac || !menu) return;

  const kapat = () => {
    menu.hidden = true;
    ac.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-acik');
    ac.focus();
  };
  ac.addEventListener('click', () => {
    menu.hidden = false;
    ac.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-acik');
    menu.querySelector('.menu-close').focus();
  });
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', kapat));
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') kapat(); });

  const altBtn = menu.querySelector('.mobile-sub-toggle');
  const alt = document.getElementById('mobil-alt');
  altBtn.addEventListener('click', () => {
    alt.hidden = !alt.hidden;
    altBtn.setAttribute('aria-expanded', String(!alt.hidden));
  });
}

/* ---------- Etkinlikler ----------
   Etkinlikler etkinlikler.json dosyasında durur. Bu dosyayı yönetim paneli
   (siteadresi/admin) yazar; elle düzenlemeye gerek yoktur.
   Ana sayfa: tarihi geçmemiş en yakın 3 etkinlik.
   Etkinlikler sayfası: tüm yaklaşan etkinlikler (ayrıntılı) + geçmiş etkinlikler. */
async function etkinlikleriGetir() {
  const cevap = await fetch(KOK + 'etkinlikler.json', { cache: 'no-cache' });
  const veri = await cevap.json();
  const liste = Array.isArray(veri) ? veri : (veri.etkinlikler || []);
  return liste
    .filter((e) => e && e.baslik && e.tarih)
    .map((e) => {
      const saatVar = String(e.tarih).includes('T');
      const baslangic = new Date(saatVar ? e.tarih : e.tarih + 'T12:00:00+03:00');
      return { ...e, saatVar, baslangic, id: e.id || slug(e.baslik + '-' + String(e.tarih).slice(0, 10)) };
    })
    .filter((e) => !isNaN(e.baslangic));
}

function gecmediMi(e, simdi = new Date()) {
  const gunSonu = new Date(e.baslangic);
  gunSonu.setHours(23, 59, 59, 999);
  return gunSonu >= simdi;
}

async function yaklasanEtkinlikler() {
  const kutu = document.getElementById('etkinlik-listesi');
  if (!kutu) return;
  try {
    const yaklasan = (await etkinlikleriGetir())
      .filter((e) => gecmediMi(e))
      .sort((a, b) => a.baslangic - b.baslangic)
      .slice(0, 3);
    kutu.innerHTML = yaklasan.length
      ? yaklasan.map((e) => kart(e)).join('')
      : `<p class="empty-note">${YAZI.yakindaEtkinlik}</p>`;
  } catch (hata) {
    kutu.innerHTML = `<p class="empty-note">${YAZI.yukleniyorHata}</p>`;
  }
}

async function etkinlikSayfasi() {
  const yaklasanKutu = document.getElementById('yaklasan-tam');
  const gecmisKutu = document.getElementById('gecmis-liste');
  if (!yaklasanKutu || !gecmisKutu) return;
  try {
    const hepsi = await etkinlikleriGetir();
    const yaklasan = hepsi.filter((e) => gecmediMi(e)).sort((a, b) => a.baslangic - b.baslangic);
    const gecmis = hepsi.filter((e) => !gecmediMi(e)).sort((a, b) => b.baslangic - a.baslangic);
    yaklasanKutu.innerHTML = yaklasan.length
      ? yaklasan.map((e) => kart(e)).join('')
      : `<p class="empty-note">${YAZI.planYok}</p>`;
    gecmisKutu.innerHTML = gecmis.length
      ? gecmis.map((e) => kart(e, true)).join('')
      : `<p class="empty-note">${YAZI.gecmisYok}</p>`;
  } catch (hata) {
    yaklasanKutu.innerHTML = `<p class="empty-note">${YAZI.etkinliklerHata}</p>`;
  }
}

function tarihYazisi(e) {
  const d = e.baslangic;
  let s = `${d.getDate()} ${AYLAR_KUCUK[d.getMonth()]} ${d.getFullYear()}, ${GUNLER[d.getDay()]}`;
  if (e.saatVar) s += ' · ' + saat(d);
  return s;
}

function saat(d) {
  return d.toLocaleTimeString(AZ ? 'az-Latn-AZ' : 'tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).replace(':', '.');
}

function rozet(d) {
  return `<span class="date-badge"><span class="date-day">${d.getDate()}</span><span class="date-month">${AYLAR[d.getMonth()]}</span></span>`;
}

function kart(e, gecmis = false) {
  const d = e.baslangic;
  const foto = e.foto ? `<img src="${esc(yol(e.foto))}" alt="${esc(al(e, 'fotoAciklama'))}" loading="lazy">` : '';
  const kredi = al(e, 'fotoNotu') ? `<span class="photo-credit">${esc(al(e, 'fotoNotu'))}</span>` : '';
  const zaman = gecmis ? `${d.getDate()} ${AYLAR_KUCUK[d.getMonth()]} ${d.getFullYear()}` : `${GUNLER[d.getDay()]}${e.saatVar ? ' · ' + saat(d) : ''}`;
  return `
    <a class="event-card${gecmis ? ' is-past' : ''}" href="etkinlik?e=${encodeURIComponent(e.id)}">
      <div class="event-photo${e.foto ? '' : ' no-photo'}">
        ${foto}
        ${gecmis ? '' : rozet(d)}
        ${kredi}
      </div>
      <div class="event-body">
        <span class="event-tag">${esc(etiketYaz(e.etiket, 'ETKİNLİK'))}</span>
        <h3>${esc(al(e, 'baslik'))}</h3>
        <p class="event-meta">${zaman} · ${esc(al(e, 'yer'))}</p>
      </div>
    </a>`;
}

async function etkinlikDetay() {
  const kutu = document.getElementById('etkinlik-detay');
  if (!kutu) return;
  const id = new URLSearchParams(location.search).get('e');
  try {
    const e = (await etkinlikleriGetir()).find((x) => x.id === id);
    if (!e) {
      kutu.innerHTML = `<p class="empty-note">${YAZI.etkinlikYok}</p>`;
      return;
    }
    document.title = `${al(e, 'baslik')} · Azerbaycan Öğrenci Cemiyeti`;
    const gecmis = !gecmediMi(e);
    const galeri = galeriListesi(e.galeri);
    kutu.innerHTML = `
      <nav class="breadcrumb" aria-label="${YAZI.konum}"><a href="./">${YAZI.anaSayfa}</a> <span aria-hidden="true">/</span> <a href="etkinlikler">${YAZI.etkinlikler}</a> <span aria-hidden="true">/</span> <span>${esc(al(e, 'baslik'))}</span></nav>
      <span class="event-tag">${esc(etiketYaz(e.etiket, 'ETKİNLİK'))}</span>${gecmis ? ` <span class="past-label">${YAZI.gecmisEtkinlik}</span>` : ''}
      <h1 class="detail-title">${esc(al(e, 'baslik'))}</h1>
      <dl class="event-facts">
        <div><dt>${YAZI.tarih}</dt><dd>${tarihYazisi(e)}</dd></div>
        <div><dt>${YAZI.yer}</dt><dd>${esc(al(e, 'yer'))}</dd></div>
      </dl>
      ${e.kayitLinki && !gecmis ? `<a class="btn btn-red btn-lg detail-cta" href="${esc(e.kayitLinki)}" target="_blank" rel="noopener">${YAZI.kayit}</a>` : ''}
      ${e.foto ? `<figure class="detail-photo"><img src="${esc(yol(e.foto))}" alt="${esc(al(e, 'fotoAciklama'))}">${al(e, 'fotoNotu') ? `<figcaption>${esc(al(e, 'fotoNotu'))}</figcaption>` : ''}</figure>` : ''}
      ${al(e, 'aciklama') ? `<div class="event-text detail-text">${metin(al(e, 'aciklama'))}</div>` : ''}
      ${galeriHtml(galeri)}
      <p class="detail-back"><a class="link-arrow" href="etkinlikler">${YAZI.tumEtkinlikler}</a></p>`;
  } catch (hata) {
    kutu.innerHTML = `<p class="empty-note">${YAZI.etkinlikHata}</p>`;
  }
}

// Paneldeki açıklama alanı: **kalın**, *italik*, [link](adres), madde listesi ve paragraflar.
function metin(s) {
  // Telefondan yapıştırılan metinlerde satır sonu bazen "&#10;" yazısı olarak kalıyor; gerçek satır sonuna çevrilir.
  s = String(s || '').replace(/&#(10|13);|&#x0?[aA];|&#x0?[dD];/g, '\n').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n');
  const satir = (t) => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    // Site içi bağlantı, ör. [Haberin devamı →](haber?h=...) : aynı sekmede açılır
    .replace(/\[([^\]]+)\]\(((?:etkinlik|haber|etkinlikler|haberler|hakkimizda|iletisim|yonetim-kurulu)(?:\.html)?(?:\?[^\s)]*)?)\)/g, '<a href="$2">$1</a>');
  return String(s).trim().split(/\n\s*\n/).map((p) => {
    const satirlar = p.split('\n');
    if (satirlar.every((l) => /^\s*[-*]\s+/.test(l))) {
      return '<ul>' + satirlar.map((l) => `<li>${satir(l.replace(/^\s*[-*]\s+/, ''))}</li>`).join('') + '</ul>';
    }
    return `<p>${satirlar.map(satir).join('<br>')}</p>`;
  }).join('');
}

function slug(s) {
  const tr = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', ə: 'e', İ: 'i' };
  return String(s).toLowerCase().replace(/[çğıöşüəİ]/g, (c) => tr[c] || c)
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/* ---------- Haberler ----------
   Haberler haberler.json dosyasında durur; yönetim paneli (siteadresi/admin) yazar.
   Ana sayfa: en yeni 3 haber. Haberler sayfası: hepsi. Tek haber: haber?h=... */
async function haberleriGetir() {
  const cevap = await fetch(KOK + 'haberler.json', { cache: 'no-cache' });
  const veri = await cevap.json();
  return (veri.haberler || [])
    .filter((h) => h && h.baslik && h.tarih)
    .map((h) => {
      const t = String(h.tarih);
      const sadeceAy = /^\d{4}-\d{2}$/.test(t); // gün bilinmiyorsa "2026-11" yazılabilir
      const d = new Date(t.includes('T') ? t : (sadeceAy ? t + '-01' : t) + 'T12:00:00+03:00');
      return { ...h, d, sadeceAy, id: h.id || slug(h.baslik + '-' + String(h.tarih).slice(0, 10)) };
    })
    .filter((h) => !isNaN(h.d))
    .sort((a, b) => b.d - a.d);
}

function haberTarihi(d, sadeceAy = false) {
  return `${sadeceAy ? '' : d.getDate() + ' '}${AYLAR_KUCUK[d.getMonth()]} ${d.getFullYear()}`;
}

function haberKart(h) {
  return `
    <a class="news-card" href="haber?h=${encodeURIComponent(h.id)}">
      ${h.foto ? `<img src="${esc(yol(h.foto))}" alt="${esc(al(h, 'fotoAciklama'))}" loading="lazy">` : '<div class="news-nophoto" aria-hidden="true"></div>'}
      <p class="news-meta"><span class="news-tag">${esc(etiketYaz(h.etiket, 'HABER'))}</span><span>${haberTarihi(h.d, h.sadeceAy)}</span></p>
      <h3>${esc(al(h, 'baslik'))}</h3>
      ${al(h, 'ozet') ? `<p>${esc(al(h, 'ozet'))}</p>` : ''}
    </a>`;
}

async function haberListeleri() {
  const ana = document.getElementById('son-haberler');
  const tum = document.getElementById('haber-listesi');
  if (!ana && !tum) return;
  try {
    const hepsi = await haberleriGetir();
    if (ana) ana.innerHTML = hepsi.slice(0, 3).map(haberKart).join('') || `<p class="empty-note">${YAZI.haberYakinda}</p>`;
    if (tum) tum.innerHTML = hepsi.map(haberKart).join('') || `<p class="empty-note">${YAZI.haberYok}</p>`;
  } catch (hata) {
    (ana || tum).innerHTML = `<p class="empty-note">${YAZI.haberlerHata}</p>`;
  }
}

async function haberDetay() {
  const kutu = document.getElementById('haber-detay');
  if (!kutu) return;
  const id = new URLSearchParams(location.search).get('h');
  try {
    const h = (await haberleriGetir()).find((x) => x.id === id);
    if (!h) {
      kutu.innerHTML = `<p class="empty-note">${YAZI.haberBulunamadi}</p>`;
      return;
    }
    document.title = `${al(h, 'baslik')} · Azerbaycan Öğrenci Cemiyeti`;
    const bilgi = (h.bilgi || []).filter((b) => b && (b.baslik || b.deger))
      .map((b) => ({ baslik: (AZ && b.baslikAz) || b.baslik, deger: (AZ && b.degerAz) || b.deger }));
    const galeri = galeriListesi(h.galeri);
    kutu.innerHTML = `
      <nav class="breadcrumb" aria-label="${YAZI.konum}"><a href="./">${YAZI.anaSayfa}</a> <span aria-hidden="true">/</span> <a href="haberler">${YAZI.haberler}</a> <span aria-hidden="true">/</span> <span>${esc(al(h, 'baslik'))}</span></nav>
      <span class="event-tag">${esc(etiketYaz(h.etiket, 'HABER'))}</span>
      <h1 class="detail-title">${esc(al(h, 'baslik'))}</h1>
      <p class="detail-date"><time datetime="${esc(String(h.tarih).slice(0, 10))}">${haberTarihi(h.d, h.sadeceAy)}</time></p>
      ${h.foto ? `<figure class="detail-photo"><img src="${esc(yol(h.foto))}" alt="${esc(al(h, 'fotoAciklama'))}"></figure>` : ''}
      ${al(h, 'metin') ? `<div class="event-text detail-text">${metin(al(h, 'metin'))}</div>` : (al(h, 'ozet') ? `<div class="event-text detail-text"><p>${esc(al(h, 'ozet'))}</p></div>` : '')}
      ${bilgi.length ? `<dl class="info-box">${bilgi.map((b) => `<div><dt>${esc(b.baslik || '')}</dt><dd>${esc(b.deger || '')}</dd></div>`).join('')}</dl>` : ''}
      ${galeriHtml(galeri)}
      <p class="detail-back"><a class="link-arrow" href="haberler">${YAZI.tumHaberler}</a></p>`;
  } catch (hata) {
    kutu.innerHTML = `<p class="empty-note">${YAZI.haberHata}</p>`;
  }
}

// Galeri: her öğe ya düz fotoğraf yolu ya da { foto, aciklama }.
function galeriListesi(liste) {
  return (liste || [])
    .map((g) => (typeof g === 'string' ? { foto: g, aciklama: '' } : { foto: g && g.foto, aciklama: (g && ((AZ && g.aciklamaAz) || g.aciklama)) || '' }))
    .map((g) => ({ ...g, foto: yol(g.foto) }))
    .filter((g) => g.foto);
}

function galeriHtml(galeri) {
  if (!galeri.length) return '';
  return `<div class="detail-gallery">${galeri.map((g) => `
    <figure>
      <a href="${esc(g.foto)}" data-aciklama="${esc(g.aciklama)}"><img src="${esc(g.foto)}" alt="${esc(g.aciklama)}" loading="lazy"></a>
      ${g.aciklama ? `<figcaption>${esc(g.aciklama)}</figcaption>` : ''}
    </figure>`).join('')}</div>`;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Bülten formu ----------
   Bülten servisi (ör. Google Form veya bir e-posta servisi) seçilene kadar
   form yalnızca kontrol yapar ve bilgi mesajı gösterir; hiçbir yere veri göndermez. */
// E-bülten: e-posta adresi Brevo'daki "Cemiyet Bülteni aboneleri" listesine eklenir.
// Adres Brevo > Marketing > Forms > "Web sitesi bülten formu" > Share > Simple HTML'deki form action'ıdır.
const BULTEN_ADRESI = 'https://943a4a55.sibforms.com/serve/MUIFANeDLGYAlBG-dWUviee8nvVPskde0eD414Zdy5tHVlD6Vb5lby6nIhEGZIgadJTd_FWWNDkWB2uH3r5b8GyH-qle3ZKPbDWDtjEfTKvQRCmmaXZNUezu4Fi5vMiVnzlJ-tVuhxkbBugI4xT4bzJ3poKUmsY9lGW2GwdcQ-NI2No3j5nAnLX_hrw9nTdzRW46LSbLGIW4DkqCcA==';

function bultenFormu() {
  const form = document.getElementById('bulten-formu');
  if (!form) return;
  const mesaj = document.getElementById('bulten-mesaj');
  const buton = form.querySelector('button[type="submit"], button');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.eposta.checkValidity()) {
      mesaj.textContent = YAZI.epostaGecersiz;
      form.eposta.focus();
      return;
    }
    if (!form.kvkk.checked) {
      mesaj.textContent = YAZI.kvkkIsaretle;
      return;
    }
    const veri = new FormData();
    veri.append('EMAIL', form.eposta.value.trim());
    veri.append('email_address_check', '');
    veri.append('locale', AZ ? 'az' : 'tr');
    veri.append('html_type', 'simple');
    if (buton) buton.disabled = true;
    mesaj.textContent = YAZI.gonderiliyor;
    try {
      const sure = new AbortController();
      const zamanlayici = setTimeout(() => sure.abort(), 20000);
      const cevap = await fetch(BULTEN_ADRESI + '?isAjax=1', { method: 'POST', body: veri, signal: sure.signal });
      clearTimeout(zamanlayici);
      const sonuc = await cevap.json().catch(() => ({}));
      if (!cevap.ok || sonuc.success === false) throw new Error('hata');
      mesaj.textContent = YAZI.bultenTesekkur;
      form.reset();
    } catch (hata) {
      mesaj.textContent = YAZI.bultenHata;
    } finally {
      if (buton) buton.disabled = false;
    }
  });
}

// Galeri: fotoğrafa basınca sayfada büyür (WhatsApp gibi), ← → ile geçilir.
(function () {
  let kutu, liste = [], i = 0, baslangicX = null;
  function kur() {
    kutu = document.createElement('div');
    kutu.className = 'lightbox';
    kutu.setAttribute('role', 'dialog');
    kutu.setAttribute('aria-modal', 'true');
    kutu.innerHTML = `
      <button class="lb-kapat" aria-label="${YAZI.kapat}">×</button>
      <button class="lb-ok lb-geri" aria-label="${YAZI.onceki}">‹</button>
      <figure class="lb-govde"><img alt=""><figcaption></figcaption></figure>
      <button class="lb-ok lb-ileri" aria-label="${YAZI.sonraki}">›</button>
      <div class="lb-sayac"></div>`;
    document.body.appendChild(kutu);
    kutu.querySelector('.lb-kapat').onclick = kapat;
    kutu.querySelector('.lb-geri').onclick = (e) => { e.stopPropagation(); git(-1); };
    kutu.querySelector('.lb-ileri').onclick = (e) => { e.stopPropagation(); git(1); };
    kutu.addEventListener('click', (e) => { if (e.target === kutu || e.target.classList.contains('lb-govde')) kapat(); });
    kutu.addEventListener('touchstart', (e) => { baslangicX = e.touches[0].clientX; }, { passive: true });
    kutu.addEventListener('touchend', (e) => {
      if (baslangicX === null) return;
      const fark = e.changedTouches[0].clientX - baslangicX;
      if (Math.abs(fark) > 50) git(fark < 0 ? 1 : -1);
      baslangicX = null;
    });
  }
  function goster() {
    const g = liste[i];
    const img = kutu.querySelector('img');
    img.src = g.href; img.alt = g.aciklama;
    kutu.querySelector('figcaption').textContent = g.aciklama;
    kutu.querySelector('.lb-sayac').textContent = liste.length > 1 ? `${i + 1} / ${liste.length}` : '';
    kutu.querySelectorAll('.lb-ok').forEach((b) => { b.hidden = liste.length < 2; });
  }
  function git(adim) { i = (i + adim + liste.length) % liste.length; goster(); }
  function ac(linkler, n) {
    if (!kutu) kur();
    liste = linkler;
    i = n; goster();
    kutu.classList.add('acik');
    document.body.style.overflow = 'hidden';
  }
  function kapat() { kutu.classList.remove('acik'); document.body.style.overflow = ''; }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.detail-gallery a');
    if (!a) return;
    e.preventDefault();
    const linkler = [...a.closest('.detail-gallery').querySelectorAll('a')];
    const liste = linkler.map((l) => ({ href: l.getAttribute('href'), aciklama: l.dataset.aciklama || '' }));
    // Sayfanın en üstündeki ana fotoğraf da galeride ilk sırada görünür.
    const ana = document.querySelector('.detail-photo img');
    const ek = ana ? 1 : 0;
    if (ana) liste.unshift({ href: ana.getAttribute('src'), aciklama: ana.closest('figure').querySelector('figcaption')?.textContent || '' });
    ac(liste, linkler.indexOf(a) + ek);
  });
  document.addEventListener('keydown', (e) => {
    if (!kutu || !kutu.classList.contains('acik')) return;
    if (e.key === 'Escape') kapat();
    if (e.key === 'ArrowRight') git(1);
    if (e.key === 'ArrowLeft') git(-1);
  });
})();

// İletişim formu: mesaj sayfadan çıkmadan cemiyet mailine gider (Web3Forms).
(function () {
  const form = document.getElementById('iletisim-formu');
  if (!form) return;
  const durum = form.querySelector('.form-durum');
  const buton = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    buton.disabled = true; durum.className = 'form-durum'; durum.textContent = YAZI.gonderiliyor;
    try {
      const sure = new AbortController(); const zamanlayici = setTimeout(() => sure.abort(), 20000);
      const cevap = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form), signal: sure.signal });
      clearTimeout(zamanlayici);
      const veri = await cevap.json().catch(() => ({}));
      if (!cevap.ok || String(veri.success) === 'false') throw new Error(veri.message || 'hata');
      form.reset();
      durum.className = 'form-durum ok';
      durum.textContent = YAZI.gonderildi;
    } catch (hata) {
      durum.className = 'form-durum hata';
      durum.textContent = YAZI.gonderilemedi;
    } finally { buton.disabled = false; }
  });
})();

/* ---------- Dil seçimi (TR / AZ / EN) ---------- */
function dilMenusu() {
  document.querySelectorAll('.lang-menu').forEach((m) => {
    const btn = m.querySelector('.lang-btn');
    const liste = m.querySelector('.lang-list');
    const kapat = () => { liste.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const acik = !liste.hidden;
      liste.hidden = acik;
      btn.setAttribute('aria-expanded', String(!acik));
    });
    document.addEventListener('click', (e) => { if (!m.contains(e.target)) kapat(); });
    m.addEventListener('keydown', (e) => { if (e.key === 'Escape') { kapat(); btn.focus(); } });
  });
}


/* ---------- Yönetim kurulu (yonetim.json) ----------
   Her dönem bir kayıt. "guncel" işaretli dönem tam görünür (başkan bandı + kartlar),
   geçmiş dönemler sade arşiv görünümünde (iletişim bağlantısı yok). Yeni yıl: panelde
   yeni dönem ekle, "güncel" işaretini ona taşı; eski dönem kendiliğinden arşive geçer. */
async function yonetimSayfasi() {
  const kutu = document.getElementById('yonetim');
  if (!kutu) return;
  const T = AZ
    ? { guncel: 'güncel', ekip: 'KOMANDAMIZ', uyeler: 'İdarə heyətinin <em>üzvləri</em>', baskan: 'İDARƏ HEYƏTİNİN SƏDRİ', kisi: 'könüllü', uni: 'universitet', baslik: 'İDARƏ HEYƏTİ', arsiv: 'DÖVR', kurul: 'heyəti', hata: 'İdarə heyəti hazırda yüklənmədi.' }
    : { guncel: 'güncel', ekip: 'EKİBİMİZ', uyeler: 'Yönetim kurulu <em>üyelerimiz</em>', baskan: 'YÖNETİM KURULU BAŞKANI', kisi: 'gönüllü', uni: 'üniversite', baslik: 'YÖNETİM KURULU', arsiv: 'DÖNEM', kurul: 'kurulu', hata: 'Yönetim kurulu şu an yüklenemedi.' };
  let veri;
  try { veri = await (await fetch(KOK + 'yonetim.json', { cache: 'no-cache' })).json(); }
  catch (e) { kutu.innerHTML = `<p class="container yonetim-yukleniyor">${T.hata}</p>`; return; }
  const donemler = (veri.donemler || []).slice().sort((a, b) => (b.donem || '').localeCompare(a.donem || ''));
  if (!donemler.length) return;
  const guncel = donemler.find((d) => d.guncel) || donemler[0];
  const istenen = new URLSearchParams(location.search).get('donem');
  let secili = donemler.find((d) => d.donem === istenen) || guncel;
  const x = (o, k) => (AZ && o[k + 'Az']) || o[k] || '';
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dash = (t) => t.replace(/-/g, '–');
  const harf = (ad) => { const p = ad.trim().split(/\s+/); return ((p[0] || '')[0] || '') + (p.length > 1 ? p[p.length - 1][0] : ''); };
  const ev = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const foto = (u, i, cls = '') => {
    const ad = x(u, 'ad');
    const ic = u.foto ? `<img src="${esc(yol(u.foto))}" alt="${esc(ad)}" loading="lazy">` : `<span aria-hidden="true">${esc(harf(ad).toLocaleUpperCase('tr'))}</span>`;
    return `<div class="member-photo ${cls} bg${i % 3}">${ic}</div>`;
  };
  const baglantilar = (u) => {
    const l = [];
    if (u.linkedin) l.push(`<a href="${esc(u.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
    if (u.instagram) l.push(`<a href="https://instagram.com/${esc(u.instagram.replace(/^@/, ''))}" target="_blank" rel="noopener">Instagram</a>`);
    if (u.eposta) l.push(`<a href="mailto:${esc(u.eposta)}">${AZ ? 'E-poçt' : 'E-posta'}</a>`);
    return l.length ? `<p class="member-links">${l.join(' · ')}</p>` : '';
  };
  const bilgi = (u, tam) => [
    x(u, 'okul') && `<p class="member-uni">${esc(x(u, 'okul'))}</p>`,
    x(u, 'bolum') && `<p class="member-dept">${esc(x(u, 'bolum'))}</p>`,
    tam && x(u, 'ek') && `<p class="member-extra">${esc(x(u, 'ek'))}</p>`,
    tam && x(u, 'memleket') && `<p class="member-home">${ev}${esc(x(u, 'memleket'))}</p>`,
    tam ? baglantilar(u) : '',
  ].filter(Boolean).join('');
  const kart = (u, i, tam) => `<article class="member${tam ? '' : ' is-past'}">${foto(u, i)}
      <p class="member-role${u.denetim ? ' is-audit' : ''}">${esc(x(u, 'gorev').toLocaleUpperCase(AZ ? 'az' : 'tr'))}</p>
      <h3>${esc(x(u, 'ad'))}</h3>${x(u, 'birim') ? `<p class="member-unit">${esc(x(u, 'birim'))}</p>` : ''}${bilgi(u, tam)}</article>`;

  function ciz() {
    const d = secili, tam = d === guncel, uy = d.uyeler || [];
    document.getElementById('donem-eyebrow').textContent = `${T.baslik} · ${dash(d.donem)}`;
    const nav = document.getElementById('donem-sekme');
    nav.innerHTML = donemler.map((o) => `<a href="?donem=${encodeURIComponent(o.donem)}" data-donem="${esc(o.donem)}"${o === d ? ' aria-current="page"' : ''}>${dash(esc(o.donem))}${o === guncel ? ` <small>· ${T.guncel}</small>` : ''}${x(o, 'etiket') ? ` <small>· ${esc(x(o, 'etiket'))}</small>` : ''}</a>`).join('');
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); secili = donemler.find((o) => o.donem === a.dataset.donem); history.replaceState(null, '', a.href); ciz();
      document.querySelectorAll('[data-dil]').forEach((l) => { l.href = l.getAttribute('href').split('?')[0] + location.search; });
    }));
    const unis = new Set(uy.map((u) => u.okul).filter(Boolean));
    let h = '';
    if (tam) {
      const b = uy.find((u) => u.baskan), digerleri = uy.filter((u) => u !== b);
      h += `<div class="container"><div class="board-stats"><div><span class="board-num">${uy.length}</span><span class="board-label">${T.kisi}</span></div>${unis.size ? `<div><span class="board-num">${unis.size}</span><span class="board-label">${T.uni}</span></div>` : ''}</div></div>`;
      if (b) h += `<section class="band-bej"><div class="hali-serit" aria-hidden="true"></div><div class="container pres">${foto(b, 1, 'pres-photo')}<div class="pres-text"><p class="eyebrow">${T.baskan}</p><h2>${esc(x(b, 'ad'))}</h2>${x(b, 'okul') ? `<p class="pres-uni">${esc(x(b, 'okul'))}</p>` : ''}${x(b, 'bolum') ? `<p class="pres-dept">${esc(x(b, 'bolum'))}</p>` : ''}${x(b, 'memleket') ? `<p class="member-home">${ev}${esc(x(b, 'memleket'))}</p>` : ''}${baglantilar(b)}</div></div><div class="hali-serit" aria-hidden="true"></div></section>`;
      h += `<section class="container section"><p class="eyebrow">${T.ekip}</p><h2 class="section-title">${T.uyeler}</h2><div class="team">${digerleri.map((u, i) => kart(u, i, true)).join('')}</div></section>`;
    } else {
      const v = uy.find((u) => u.vitrin);
      const kalan = uy.filter((u) => u !== v);
      const sirali = kalan.filter((u) => u.baskan).concat(kalan.filter((u) => !u.baskan));
      h += `<section class="container past-head"><p class="eyebrow">${T.arsiv} · ${dash(esc(d.donem))}</p><h2 class="section-title">${esc(x(d, 'etiket') || dash(d.donem) + ' ' + T.kurul)}</h2>${x(d, 'not') ? `<p class="past-note">${esc(x(d, 'not'))}</p>` : ''}</section>`;
      if (v) {
        const yazi = x(v, 'yazi').split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('');
        h += `<section class="band-bej"><div class="hali-serit" aria-hidden="true"></div><div class="container pres pres-past">${foto(v, 1, 'pres-photo is-round')}<div class="pres-text"><p class="eyebrow">${esc(x(v, 'gorev').toLocaleUpperCase(AZ ? 'az' : 'tr'))}</p><h2>${esc(x(v, 'ad'))}</h2>${x(v, 'birim') ? `<p class="pres-uni">${esc(x(v, 'birim'))}</p>` : ''}${yazi ? `<div class="pres-yazi">${yazi}</div>` : ''}</div></div><div class="hali-serit" aria-hidden="true"></div></section>`;
      }
      h += `<section class="container section past-term"><div class="team team-past">${sirali.map((u, i) => kart(u, i, false)).join('')}</div></section>`;
    }
    kutu.innerHTML = h;
  }
  ciz();
}
