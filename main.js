/* =========================================================
   AÖC web sitesi · küçük yardımcı kodlar
   ========================================================= */

// Üye ol butonlarının gideceği Google Form.
// Form hazır olunca linki buraya yapıştır; sitedeki tüm "Aramıza katıl" butonları değişir.
const UYE_FORMU = 'https://forms.gle/BURAYA-UYE-FORMU-LINKI';

const AYLAR = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN',
  'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'];
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

document.addEventListener('DOMContentLoaded', () => {
  uyeLinkleri();
  masaustuMenu();
  telefonMenu();
  yaklasanEtkinlikler();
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

/* ---------- Yaklaşan etkinlikler ----------
   /data/etkinlikler.json dosyasını okur, tarihi geçenleri atar,
   en yakın 3 etkinliği kart olarak gösterir. */
async function yaklasanEtkinlikler() {
  const kutu = document.getElementById('etkinlik-listesi');
  if (!kutu) return;

  try {
    const cevap = await fetch('/data/etkinlikler.json', { cache: 'no-cache' });
    const liste = await cevap.json();
    const simdi = new Date();

    const yaklasan = liste
      .map((e) => ({ ...e, baslangic: new Date(e.tarih) }))
      // Etkinlik gününün sonuna kadar listede kalsın
      .filter((e) => {
        const gunSonu = new Date(e.baslangic);
        gunSonu.setHours(23, 59, 59, 999);
        return gunSonu >= simdi;
      })
      .sort((a, b) => a.baslangic - b.baslangic)
      .slice(0, 3);

    if (yaklasan.length === 0) {
      kutu.innerHTML = '<p class="empty-note">Yeni etkinlikler yakında burada. Haberdar olmak için bültene abone olabilirsin.</p>';
      return;
    }
    kutu.innerHTML = yaklasan.map(kart).join('');
  } catch (hata) {
    kutu.innerHTML = '<p class="empty-note">Etkinlikler şu an yüklenemedi. <a href="/etkinlikler.html">Etkinlikler sayfasına</a> göz atabilirsin.</p>';
  }
}

function kart(e) {
  const d = e.baslangic;
  const saat = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).replace(':', '.');
  const foto = e.foto
    ? `<img src="${esc(e.foto)}" alt="${esc(e.fotoAciklama || '')}" loading="lazy">`
    : '';
  const kredi = e.fotoNotu ? `<span class="photo-credit">${esc(e.fotoNotu)}</span>` : '';
  const link = e.link || `/etkinlikler.html#${esc(e.id)}`;

  return `
    <a class="event-card" href="${link}">
      <div class="event-photo${e.foto ? '' : ' no-photo'}">
        ${foto}
        <span class="date-badge"><span class="date-day">${d.getDate()}</span><span class="date-month">${AYLAR[d.getMonth()]}</span></span>
        ${kredi}
      </div>
      <div class="event-body">
        <span class="event-tag">${esc(e.etiket)}</span>
        <h3>${esc(e.baslik)}</h3>
        <p class="event-meta">${GUNLER[d.getDay()]} · ${saat} · ${esc(e.yer)}</p>
      </div>
    </a>`;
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
