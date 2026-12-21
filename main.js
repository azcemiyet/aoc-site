/* =========================================================
   AÖC web sitesi · küçük yardımcı kodlar
   ========================================================= */

// Üye ol butonlarının gideceği Google Form.
// Form hazır olunca linki buraya yapıştır; sitedeki tüm "Aramıza katıl" butonları değişir.
const UYE_FORMU = 'https://forms.gle/BURAYA-UYE-FORMU-LINKI';

const AYLAR = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN',
  'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'];
const AYLAR_KUCUK = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

document.addEventListener('DOMContentLoaded', () => {
  uyeLinkleri();
  masaustuMenu();
  telefonMenu();
  yaklasanEtkinlikler();
  etkinlikSayfasi();
  etkinlikDetay();
  haberListeleri();
  haberDetay();
  bultenFormu();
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
  const cevap = await fetch('etkinlikler.json', { cache: 'no-cache' });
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
      : '<p class="empty-note">Yeni etkinlikler yakında burada. Haberdar olmak için bültene abone olabilirsin.</p>';
  } catch (hata) {
    kutu.innerHTML = '<p class="empty-note">Etkinlikler şu an yüklenemedi. <a href="etkinlikler.html">Etkinlikler sayfasına</a> göz atabilirsin.</p>';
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
      : '<p class="empty-note">Şu an planlanmış bir etkinlik yok. Yeni etkinlikleri Instagram hesabımızdan da takip edebilirsin.</p>';
    gecmisKutu.innerHTML = gecmis.length
      ? gecmis.map((e) => kart(e, true)).join('')
      : '<p class="empty-note">Henüz geçmiş etkinlik eklenmedi.</p>';
  } catch (hata) {
    yaklasanKutu.innerHTML = '<p class="empty-note">Etkinlikler şu an yüklenemedi, lütfen sayfayı yenile.</p>';
  }
}

function tarihYazisi(e) {
  const d = e.baslangic;
  let s = `${d.getDate()} ${AYLAR_KUCUK[d.getMonth()]} ${d.getFullYear()}, ${GUNLER[d.getDay()]}`;
  if (e.saatVar) s += ' · ' + saat(d);
  return s;
}

function saat(d) {
  return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).replace(':', '.');
}

function rozet(d) {
  return `<span class="date-badge"><span class="date-day">${d.getDate()}</span><span class="date-month">${AYLAR[d.getMonth()]}</span></span>`;
}

function kart(e, gecmis = false) {
  const d = e.baslangic;
  const foto = e.foto ? `<img src="${esc(e.foto)}" alt="${esc(e.fotoAciklama || '')}" loading="lazy">` : '';
  const kredi = e.fotoNotu ? `<span class="photo-credit">${esc(e.fotoNotu)}</span>` : '';
  const zaman = gecmis ? `${d.getDate()} ${AYLAR_KUCUK[d.getMonth()]} ${d.getFullYear()}` : `${GUNLER[d.getDay()]}${e.saatVar ? ' · ' + saat(d) : ''}`;
  return `
    <a class="event-card${gecmis ? ' is-past' : ''}" href="etkinlik?e=${encodeURIComponent(e.id)}">
      <div class="event-photo${e.foto ? '' : ' no-photo'}">
        ${foto}
        ${gecmis ? '' : rozet(d)}
        ${kredi}
      </div>
      <div class="event-body">
        <span class="event-tag">${esc(e.etiket || 'ETKİNLİK')}</span>
        <h3>${esc(e.baslik)}</h3>
        <p class="event-meta">${zaman} · ${esc(e.yer || '')}</p>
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
      kutu.innerHTML = '<p class="empty-note">Bu etkinlik bulunamadı. <a href="etkinlikler">Tüm etkinliklere dön</a>.</p>';
      return;
    }
    document.title = `${e.baslik} · Azerbaycan Öğrenci Cemiyeti`;
    const gecmis = !gecmediMi(e);
    const galeri = galeriListesi(e.galeri);
    kutu.innerHTML = `
      <nav class="breadcrumb" aria-label="Konum"><a href="./">Ana sayfa</a> <span aria-hidden="true">/</span> <a href="etkinlikler">Etkinlikler</a> <span aria-hidden="true">/</span> <span>${esc(e.baslik)}</span></nav>
      <span class="event-tag">${esc(e.etiket || 'ETKİNLİK')}</span>${gecmis ? ' <span class="past-label">Geçmiş etkinlik</span>' : ''}
      <h1 class="detail-title">${esc(e.baslik)}</h1>
      <dl class="event-facts">
        <div><dt>TARİH</dt><dd>${tarihYazisi(e)}</dd></div>
        <div><dt>YER</dt><dd>${esc(e.yer || '')}</dd></div>
      </dl>
      ${e.kayitLinki && !gecmis ? `<a class="btn btn-red btn-lg detail-cta" href="${esc(e.kayitLinki)}" target="_blank" rel="noopener">Kayıt ol</a>` : ''}
      ${e.foto ? `<figure class="detail-photo"><img src="${esc(e.foto)}" alt="${esc(e.fotoAciklama || '')}">${e.fotoNotu ? `<figcaption>${esc(e.fotoNotu)}</figcaption>` : ''}</figure>` : ''}
      ${e.aciklama ? `<div class="event-text detail-text">${metin(e.aciklama)}</div>` : ''}
      ${galeriHtml(galeri)}
      <p class="detail-back"><a class="link-arrow" href="etkinlikler">← Tüm etkinlikler</a></p>`;
  } catch (hata) {
    kutu.innerHTML = '<p class="empty-note">Etkinlik şu an yüklenemedi, lütfen sayfayı yenile.</p>';
  }
}

// Paneldeki açıklama alanı: **kalın**, *italik*, [link](adres), madde listesi ve paragraflar.
function metin(s) {
  const satir = (t) => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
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
  const cevap = await fetch('haberler.json', { cache: 'no-cache' });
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
      ${h.foto ? `<img src="${esc(h.foto)}" alt="${esc(h.fotoAciklama || '')}" loading="lazy">` : '<div class="news-nophoto" aria-hidden="true"></div>'}
      <p class="news-meta"><span class="news-tag">${esc(h.etiket || 'HABER')}</span><span>${haberTarihi(h.d, h.sadeceAy)}</span></p>
      <h3>${esc(h.baslik)}</h3>
      ${h.ozet ? `<p>${esc(h.ozet)}</p>` : ''}
    </a>`;
}

async function haberListeleri() {
  const ana = document.getElementById('son-haberler');
  const tum = document.getElementById('haber-listesi');
  if (!ana && !tum) return;
  try {
    const hepsi = await haberleriGetir();
    if (ana) ana.innerHTML = hepsi.slice(0, 3).map(haberKart).join('') || '<p class="empty-note">Yakında haberler burada.</p>';
    if (tum) tum.innerHTML = hepsi.map(haberKart).join('') || '<p class="empty-note">Henüz haber eklenmedi.</p>';
  } catch (hata) {
    (ana || tum).innerHTML = '<p class="empty-note">Haberler şu an yüklenemedi, lütfen sayfayı yenile.</p>';
  }
}

async function haberDetay() {
  const kutu = document.getElementById('haber-detay');
  if (!kutu) return;
  const id = new URLSearchParams(location.search).get('h');
  try {
    const h = (await haberleriGetir()).find((x) => x.id === id);
    if (!h) {
      kutu.innerHTML = '<p class="empty-note">Bu haber bulunamadı. <a href="haberler">Tüm haberlere dön</a>.</p>';
      return;
    }
    document.title = `${h.baslik} · Azerbaycan Öğrenci Cemiyeti`;
    const bilgi = (h.bilgi || []).filter((b) => b && (b.baslik || b.deger));
    const galeri = galeriListesi(h.galeri);
    kutu.innerHTML = `
      <nav class="breadcrumb" aria-label="Konum"><a href="./">Ana sayfa</a> <span aria-hidden="true">/</span> <a href="haberler">Haberler</a> <span aria-hidden="true">/</span> <span>${esc(h.baslik)}</span></nav>
      <span class="event-tag">${esc(h.etiket || 'HABER')}</span>
      <h1 class="detail-title">${esc(h.baslik)}</h1>
      <p class="detail-date"><time datetime="${esc(String(h.tarih).slice(0, 10))}">${haberTarihi(h.d, h.sadeceAy)}</time></p>
      ${h.foto ? `<figure class="detail-photo"><img src="${esc(h.foto)}" alt="${esc(h.fotoAciklama || '')}"></figure>` : ''}
      ${h.metin ? `<div class="event-text detail-text">${metin(h.metin)}</div>` : (h.ozet ? `<div class="event-text detail-text"><p>${esc(h.ozet)}</p></div>` : '')}
      ${bilgi.length ? `<dl class="info-box">${bilgi.map((b) => `<div><dt>${esc(b.baslik || '')}</dt><dd>${esc(b.deger || '')}</dd></div>`).join('')}</dl>` : ''}
      ${galeriHtml(galeri)}
      <p class="detail-back"><a class="link-arrow" href="haberler">← Tüm haberler</a></p>`;
  } catch (hata) {
    kutu.innerHTML = '<p class="empty-note">Haber şu an yüklenemedi, lütfen sayfayı yenile.</p>';
  }
}

// Galeri: her öğe ya düz fotoğraf yolu ya da { foto, aciklama }.
function galeriListesi(liste) {
  return (liste || [])
    .map((g) => (typeof g === 'string' ? { foto: g, aciklama: '' } : { foto: g && g.foto, aciklama: (g && g.aciklama) || '' }))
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
function bultenFormu() {
  const form = document.getElementById('bulten-formu');
  if (!form) return;
  const mesaj = document.getElementById('bulten-mesaj');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.eposta.checkValidity()) {
      mesaj.textContent = 'Lütfen geçerli bir e-posta adresi yaz.';
      form.eposta.focus();
      return;
    }
    if (!form.kvkk.checked) {
      mesaj.textContent = 'Devam etmek için KVKK onay kutusunu işaretle.';
      return;
    }
    mesaj.textContent = 'Teşekkürler! Bülten çok yakında başlıyor; o zamana kadar Instagram\'dan takip edebilirsin.';
    form.reset();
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
      <button class="lb-kapat" aria-label="Kapat">×</button>
      <button class="lb-ok lb-geri" aria-label="Önceki fotoğraf">‹</button>
      <figure class="lb-govde"><img alt=""><figcaption></figcaption></figure>
      <button class="lb-ok lb-ileri" aria-label="Sonraki fotoğraf">›</button>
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
    liste = linkler.map((a) => ({ href: a.getAttribute('href'), aciklama: a.dataset.aciklama || '' }));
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
    ac(linkler, linkler.indexOf(a));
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
    buton.disabled = true; durum.className = 'form-durum'; durum.textContent = 'Gönderiliyor…';
    try {
      const sure = new AbortController(); const zamanlayici = setTimeout(() => sure.abort(), 20000);
      const cevap = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form), signal: sure.signal });
      clearTimeout(zamanlayici);
      const veri = await cevap.json().catch(() => ({}));
      if (!cevap.ok || String(veri.success) === 'false') throw new Error(veri.message || 'hata');
      form.reset();
      durum.className = 'form-durum ok';
      durum.textContent = 'Teşekkürler! Mesajınız bize ulaştı, 1–3 gün içinde dönüş yapacağız.';
    } catch (hata) {
      durum.className = 'form-durum hata';
      durum.textContent = 'Mesaj gönderilemedi. Lütfen tekrar deneyin ya da azerbaycanogrencicemiyeti@gmail.com adresine yazın.';
    } finally { buton.disabled = false; }
  });
})();
