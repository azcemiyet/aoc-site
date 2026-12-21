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
      ? yaklasan.map(detayKart).join('')
      : '<p class="empty-note">Şu an planlanmış bir etkinlik yok. Yeni etkinlikleri Instagram hesabımızdan da takip edebilirsin.</p>';
    gecmisKutu.innerHTML = gecmis.length
      ? gecmis.map((e) => kart(e, true)).join('')
      : '<p class="empty-note">Henüz geçmiş etkinlik eklenmedi.</p>';
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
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
    <a class="event-card${gecmis ? ' is-past' : ''}" href="etkinlikler.html#${esc(e.id)}"${gecmis ? ` id="${esc(e.id)}"` : ''}>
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

function detayKart(e) {
  const d = e.baslangic;
  const foto = e.foto
    ? `<img src="${esc(e.foto)}" alt="${esc(e.fotoAciklama || '')}">`
    : '';
  const kayit = e.kayitLinki
    ? `<a class="btn btn-red" href="${esc(e.kayitLinki)}" target="_blank" rel="noopener">Kayıt ol</a>`
    : '';
  return `
    <article class="event-detail" id="${esc(e.id)}">
      <div class="event-photo${e.foto ? '' : ' no-photo'}">${foto}${rozet(d)}</div>
      <div class="event-detail-body">
        <span class="event-tag">${esc(e.etiket || 'ETKİNLİK')}</span>
        <h2>${esc(e.baslik)}</h2>
        <dl class="event-facts">
          <div><dt>TARİH</dt><dd>${tarihYazisi(e)}</dd></div>
          <div><dt>YER</dt><dd>${esc(e.yer || '')}</dd></div>
        </dl>
        ${e.aciklama ? `<div class="event-text">${metin(e.aciklama)}</div>` : ''}
        ${kayit}
      </div>
    </article>`;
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
