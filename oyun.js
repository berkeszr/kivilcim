'use strict';
// ---------- yardımcılar ----------
const $ = (q, k = document) => k.querySelector(q), $$ = (q, k = document) => [...k.querySelectorAll(q)];
const app = $('#app'), ID = Object.fromEntries(KADRO.map(c => [c.id, c]));
const rnd = n => Math.floor(Math.random() * n), sec = a => a[rnd(a.length)], sinir = (x, a, b) => Math.max(a, Math.min(b, x));
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const bekle = ms => new Promise(r => setTimeout(r, ms));
const ilk = c => c.ad.split(' ')[0];
const doldur = (t, c) => t.replaceAll('{ad}', ilk(c)).replaceAll('{hobi}', c.hobi).replaceAll('{is}', c.is).replaceAll('{hayal}', c.hayal);
const ZEMIN = ['#e98a5f', '#d9604c', '#e8ad4c', '#5f9e93', '#c97a86', '#7f9f6b', '#b97b52', '#5d8aa8'];
const zemin = c => ZEMIN[(+c.id.slice(1) * 3 + (c.g === 'k' ? 0 : 5)) % ZEMIN.length];
const kisi = (c, m = 0, cls = '') => `<div class="kisi ${cls}"><div class="fg" role="img" aria-label="${c.ad}" style="background-image:${S && c.id === S.ben ? `var(--ben,url(img/${c.id}.webp))` : `url(img/${c.id}.webp)`};background-position:${m * 50}% 0"></div></div>`;
// küçük portre: 50 kişilik tek görselden kesilir
const kucuk = (c, cls = '') => { if (S && c.id === S.ben) return kisi(c, 0, cls); const n = +c.id.slice(1); return `<div class="kisi ${cls}"><div class="fg atl" role="img" aria-label="${c.ad}" style="background-image:url(img/atlas_${c.g}.webp);background-position:${n % 10 / 9 * 100}% ${Math.floor(n / 10) / 4 * 100}%"></div></div>`; };
const minik = c => `<span class="minik" style="background:${zemin(c)}">${kucuk(c)}</span>`;
const COIN = '<span class="coin" aria-label="coin"></span>';
const IK = {
  geri: '<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#2e141b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  kapat: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#2e141b" stroke-width="3.6" stroke-linecap="round"/></svg>',
  tel: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3" fill="#2e141b"/><rect x="8" y="5" width="8" height="12" fill="#ffc53a"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="#2e141b" stroke-width="3.4" stroke-linecap="round"/></svg>'
};
const HI = (() => { // hediye çizimleri
  const s = x => `<svg viewBox="0 0 48 48">${x}</svg>`, r = '#f4502f', d = '#b92f17', y = '#ffc53a', g = '#1c7f5c', k = '#2e141b', w = '#fff';
  return {
    el: s(`<rect x="5" y="11" width="38" height="27" rx="4" fill="${w}"/><path d="M5 14l19 15 19-15" fill="none" stroke="#d9b195" stroke-width="3"/><path d="M24 36c-9-6-7-13-3-13 2 0 3 2 3 3 0-1 1-3 3-3 4 0 6 7-3 13z" fill="${r}"/>`),
    kd: s(`<path d="M15 5h15v20l10 9c4 4 0 9-5 9h-8L15 31z" fill="${y}"/><path d="M15 5h15v7H15z" fill="${r}"/><path d="M15 17h15M15 24h15" stroke="${g}" stroke-width="4"/><path d="M40 34c4 4 0 9-5 9h-3z" fill="${r}"/>`),
    ck: s(`<rect x="5" y="12" width="38" height="27" rx="5" fill="#6b3420"/><rect x="9" y="16" width="30" height="19" rx="3" fill="#f3c9a4"/><circle cx="16" cy="22" r="4" fill="#4a2012"/><circle cx="32" cy="22" r="4" fill="#4a2012"/><circle cx="24" cy="29" r="4" fill="#8a4a2a"/><path d="M5 12h38" stroke="${r}" stroke-width="5"/>`),
    pe: s(`<circle cx="13" cy="13" r="6" fill="#a8683a"/><circle cx="35" cy="13" r="6" fill="#a8683a"/><circle cx="24" cy="21" r="14" fill="#c4834f"/><ellipse cx="24" cy="40" rx="13" ry="8" fill="#a8683a"/><ellipse cx="24" cy="26" rx="7" ry="5" fill="#f1d0ab"/><circle cx="18" cy="19" r="2.2" fill="${k}"/><circle cx="30" cy="19" r="2.2" fill="${k}"/><circle cx="24" cy="24" r="2.4" fill="${k}"/>`),
    ci: s(`<path d="M12 24h24L27 45h-6z" fill="#f3c9a4"/><path d="M24 24v12" stroke="${g}" stroke-width="3"/><circle cx="14" cy="17" r="8" fill="${r}"/><circle cx="34" cy="17" r="8" fill="${y}"/><circle cx="24" cy="11" r="8" fill="#ff8fa0"/><circle cx="24" cy="21" r="7" fill="${d}"/><circle cx="14" cy="17" r="3" fill="${y}"/><circle cx="24" cy="11" r="3" fill="${w}"/><circle cx="34" cy="17" r="3" fill="${r}"/>`),
    bi: s(`<path d="M24 28C10 26 8 14 10 8c8 1 14 8 14 20zM24 28c0-12 5-19 15-21 1 10-3 19-15 21z" fill="${g}"/><path d="M24 30C18 24 16 14 22 4c6 8 6 18 2 26z" fill="#3aa578"/><path d="M13 28h22l-3 16H16z" fill="${r}"/><path d="M11 26h26v6H11z" fill="${d}"/>`),
    ki: s(`<path d="M9 8c0-2 2-4 4-4h26v34H13c-2 0-4 2-4 4z" fill="#2f6f8a"/><path d="M39 38v6H13c-5 0-5-6 0-6z" fill="${w}"/><path d="M17 12h14M17 18h9" stroke="${y}" stroke-width="3" stroke-linecap="round"/>`),
    ka: s(`<path d="M12 10h24l3 34H9z" fill="#8a5230"/><path d="M12 4h24v8H12z" fill="#5c331c"/><ellipse cx="24" cy="28" rx="8" ry="10" fill="#f3c9a4"/><path d="M26 19c-6 6 2 11-3 18" stroke="#5c331c" stroke-width="3" fill="none"/>`),
    pl: s(`<circle cx="24" cy="24" r="20" fill="#241318"/><circle cx="24" cy="24" r="14" fill="none" stroke="#5a3a44" stroke-width="2"/><circle cx="24" cy="24" r="7" fill="${r}"/><circle cx="24" cy="24" r="2" fill="${w}"/>`),
    sa: s(`<path d="M20 3h8v11c0 4 6 5 6 12v19H14V26c0-7 6-8 6-12z" fill="#2c4a38"/><rect x="14" y="27" width="20" height="11" fill="${w}"/><path d="M20 3h8v7h-8z" fill="${r}"/><path d="M18 32h12" stroke="${d}" stroke-width="3"/>`),
    sp: s(`<path d="M15 18c0-13 18-13 18 0" fill="none" stroke="${k}" stroke-width="4"/><rect x="4" y="17" width="40" height="24" rx="8" fill="#2f6f8a"/><path d="M13 17v24M35 17v24" stroke="${y}" stroke-width="4"/>`),
    ma: s(`<path d="M4 13h40v7a4 4 0 000 8v7H4v-7a4 4 0 000-8z" fill="${g}"/><circle cx="18" cy="24" r="7" fill="${w}"/><path d="M18 20l4 3-2 4h-4l-2-4z" fill="${k}"/><path d="M31 13v22" stroke="${w}" stroke-width="2" stroke-dasharray="3 3"/>`),
    kn: s(`<path d="M4 13h40v7a4 4 0 000 8v7H4v-7a4 4 0 000-8z" fill="${r}"/><path d="M15 30V18l10-2v12" stroke="${w}" stroke-width="3" fill="none"/><circle cx="13" cy="30" r="3.4" fill="${w}"/><circle cx="23" cy="28" r="3.4" fill="${w}"/><path d="M32 13v22" stroke="${w}" stroke-width="2" stroke-dasharray="3 3"/>`),
    pa: s(`<rect x="19" y="3" width="10" height="9" rx="2" fill="${sari()}"/><rect x="21" y="11" width="6" height="6" fill="#d9b195"/><rect x="9" y="16" width="30" height="28" rx="8" fill="#ff9d8a"/><path d="M9 29h30v7a8 8 0 01-8 8H17a8 8 0 01-8-8z" fill="${r}"/>`),
    tk: s(`<path d="M7 6c2 20 10 25 17 25S39 26 41 6" fill="none" stroke="#d99a12" stroke-width="3"/><path d="M24 28l8 7-8 10-8-10z" fill="#6cc7d9"/><path d="M16 35h16M24 28v17" stroke="#fff" stroke-width="1.6"/>`)
  };
  function sari() { return y; }
})();

// ---------- kayıt ve ses ----------
function yeniDurum(id) { return { v: 2, ben: id, coin: 250, gun: 1, saat: 0, enerji: 100, rehber: [], gecmis: [], gorulen: [id], pas: 0, aday: null, bekleyen: 0, canta: {}, bilgi: {}, isGun: 0, dateGun: 0, evGun: 0, kahveGun: 0, atisGun: 0, zam: 0, zamGun: 0, basari: 0, sokak: [], konusulan: [], ofis: [], bekle: [], sonEnt: '', giy: {}, dolap: [], esya: {}, tema: 'klasik', temalar: ['klasik'], hik: {} }; }
const ANAHTAR = 'kivilcim-1';
var KOL = {}, S = null, AYAR = { laf: true, ses: true, muzik: false, hiz: true };
try { const k = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); S = k.S || null; Object.assign(AYAR, k.AYAR); } catch (e) { }
if (S && !S.v) S = Object.assign(yeniDurum(S.ben), { coin: S.coin + (S.bekleyen || 0), gun: S.gun, gecmis: S.gecmis || [], gorulen: S.gorulen || [], aday: S.aday || null, rehber: S.iliski ? [Object.assign({ hediye: [], mekan: [], konu: [], yalan: [], tarih: S.gun }, S.iliski)] : [] });
if (S) S = Object.assign(yeniDurum(S.ben), S);
// Kayıt önce cihaza yazılır; hesap deposu varsa oraya da gider, böylece bilgisayar ve telefon aynı oyunu görür.
let kayitTs = 0, sonKayit = '', bulut = null, bulutT = 0; try { kayitTs = JSON.parse(localStorage.getItem(ANAHTAR) || '{}').ts || 0; } catch (e) { }
sonKayit = JSON.stringify(S); if (S && !kayitTs) kayitTs = 1; // eski sürümün kaydı
const kaydet = () => { const j = JSON.stringify(S), yeni = j !== sonKayit; if (yeni) { sonKayit = j; kayitTs = Date.now(); } try { localStorage.setItem(ANAHTAR, JSON.stringify({ S, AYAR, ts: kayitTs })); } catch (e) { } if (yeni) bulutaYaz(); };
function bulutaYaz(hemen) { if (!bulut || !bulut.hazir) return; clearTimeout(bulutT); bulutT = setTimeout(bulutGonder, hemen ? 0 : 2500); }
async function bulutGonder() {
  clearTimeout(bulutT); if (!bulut || !bulut.hazir) return; if (bulut.mesgul) { bulut.yine = true; return; }
  const v = JSON.stringify({ S, KOL, ts: kayitTs }); if (v === bulut.son) return; bulut.mesgul = true;
  try { await bulut.doc.set({ v, ts: kayitTs }); bulut.son = v; } catch (e) { console.warn('hesaba kaydedilemedi', e); } bulut.mesgul = false; if (bulut.yine) { bulut.yine = false; bulutaYaz(); }
}
function kolBirlestir(k) { let d = false; for (const g in k || {}) for (const i in k[g]) if (!(KOL[g] && KOL[g][i])) { (KOL[g] = KOL[g] || {})[i] = 1; d = true; } if (d) try { localStorage.setItem('kivilcim-kol', JSON.stringify(KOL)); } catch (e) { } }
async function bulutBagla() {
  try {
    if (!window.claude || !claude.use) return; const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
    bulut = { doc: db.doc(`data/users/${id}/kivilcim`), hazir: false, son: '' };
    bulut.doc.onSnapshot(sn => {
      if (sn.metadata && sn.metadata.fromCache) return; let u = null; try { u = sn.exists ? JSON.parse(sn.data().v) : null; } catch (e) { } const ilkOkuma = !bulut.hazir; bulut.hazir = true;
      if (u) { kolBirlestir(u.KOL); if (u.ts > kayitTs && JSON.stringify(u.S) !== sonKayit) return buluttanAl(u); } if (ilkOkuma && (S || Object.keys(KOL).length) && (!u || u.ts < kayitTs)) bulutaYaz(true);
    }, e => console.warn('hesap kaydı okunamadı', e));
  } catch (e) { console.warn('hesap kaydı yok', e); }
}
function buluttanAl(u) {
  const al = () => { S = u.S ? Object.assign(yeniDurum(u.S.ben), u.S) : null; kayitTs = u.ts; sonKayit = JSON.stringify(S); try { localStorage.setItem(ANAHTAR, JSON.stringify({ S, AYAR, ts: kayitTs })); } catch (e) { } giyin(); menu(); };
  if ($('#nasil') || !S) return $('#bas') || $('[data-g]') ? null : al(); if ($('.katman.esle')) $('.katman.esle').remove();
  const k = secenek('Diğer cihazında ilerlemişsin', u.S ? `Orada ${ilk(ID[u.S.ben])} ile ${u.S.gun}. gündesin. Burada ${S.gun}. gündesin.` : 'Oradaki kayıt silinmiş.', [['Oradan devam et', al], ['Burada kal', () => { kayitTs = Date.now(); bulutaYaz(true); }, 'krem']]); k.classList.add('esle');
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { bulutGonder(); sus(); if (AC && AC.state === 'running') AC.suspend().catch(() => { }); } else actx(); });
addEventListener('pagehide', () => bulutGonder());
let AC = null, muzikT = 0;
const actx = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running' && !document.hidden) AC.resume().catch(() => { }); } catch (e) { } return AC; };
function nota(f, t = 0, s = .12, v = .06, tip = 'triangle') { const a = actx(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t; o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .015); g.gain.exponentialRampToValueAtTime(.0001, n + s); o.connect(g).connect(a.destination); o.start(n); o.stop(n + s + .02); }
const SES = { tik: [[520, 0]], iyi: [[660, 0], [880, .08], [1100, .16]], kotu: [[300, 0], [220, .12]], coin: [[988, 0], [1319, .07]], buyuk: [[523, 0], [659, .1], [784, .2], [1047, .3]] };
const cal = k => AYAR.ses && SES[k].forEach(([f, t]) => nota(f, t, .22));
let olcu = 0;
function muzik() {
  clearInterval(muzikT); if (!AYAR.muzik) return;
  const A = [[262, 330, 392, 494], [220, 262, 330, 392], [175, 220, 262, 330], [196, 247, 294, 349]];
  const cal1 = () => { if (document.hidden) return; const a = A[olcu++ % 4]; a.forEach(f => nota(f / 2, 0, 3, .018, 'sine')); [0, 2, 1, 3, 2, 1].forEach((x, i) => nota(a[x], i * .5, .7, .022)); };
  cal1(); muzikT = setInterval(cal1, 3000);
}
// iPhone sesi ancak dokunma bitince açar; sessiz tuşu oyunu susturmasın diye medya sesi olarak işaretlenir
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { actx(); if (AYAR.muzik && !muzikT) muzik(); }, { passive: true });

// ---------- ekran altyapısı ----------
let tur = 0; // her yeni ekranda artar; eski akışlar kendiliğinden durur
function ekran(html, cls = '') { tur++; sus(); app.innerHTML = `<section class="ekran ${cls}">${html}</section>`; return app.firstElementChild; }
const bag = (q, f, k = app) => $$(q, k).forEach(b => b.addEventListener('click', e => { cal('tik'); f(e.currentTarget, e); }));
function katman(html) { const d = document.createElement('div'); d.className = 'katman'; d.innerHTML = `<div class="kart kaydir" role="dialog" aria-modal="true">${html}</div>`; app.append(d); d.addEventListener('click', e => { if (e.target === d) d.remove(); }); bag('[data-kapat]', () => d.remove(), d); const f = $('button', d); f && f.focus({ preventScroll: true }); return d; }
const onay = (b, m, ev, f) => { const k = katman(`<h2 style="font-size:26px">${b}</h2><p>${m}</p><button class="btn" id="evet">${ev}</button><button class="btn krem" data-kapat>Vazgeç</button>`); bag('#evet', () => { k.remove(); f(); }, k); };

// ---------- menü ----------
function menu() {
  const p = kar(KADRO), a = p[0], b = p.find(c => c.g !== a.g);
  ekran(`<div class="bg los" style="background-image:url(img/bg0.webp)"></div><div class="cift">${kisi(b, 0)}${kisi(a, 1)}</div>
  <div class="logo"><h1>Kıvılcım</h1><p>100 kişi, herkes birbirini tanıyor</p></div><div class="bos"></div>
  <div class="menualt">${WEB && !kurulu() ? '<button class="btn krem" id="kur">Ana ekrana ekle</button>' : ''}${S ? `<button class="btn" id="devam">Devam et<small>${ilk(ID[S.ben])}, gün ${S.gun}</small></button>` : ''}<button class="btn ${S ? 'sari' : ''}" id="yeni">Yeni oyun</button><div class="sira"><button class="btn krem" id="nasil">Nasıl oynanır</button><button class="btn krem" id="ayar">Ayarlar</button></div><button class="btn krem" id="hik">Hikayeler<small>${kolSay()}/${kolTop} son bulundu</small></button></div>`);
  bag('#hik', hikayeler); bag('#kur', kur);
  bag('#devam', () => gez(S.yer || 'ev')); bag('#nasil', nasil); bag('#ayar', () => ayarlar());
  bag('#yeni', () => S ? onay('Baştan başlansın mı?', 'Yeni karakter seçince mevcut oyunun silinir.', 'Yeni oyun', cinsiyet) : cinsiyet());
}
// Kayıt kodu: oyunu bir cihazdan ya da adresten diğerine elle taşımak için
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, un64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const akit = async (u, D) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(D)).arrayBuffer());
async function kodYap() { const u = new TextEncoder().encode(JSON.stringify({ S, KOL })); try { return 'KIV1.' + b64(await akit(u, new CompressionStream('deflate-raw'))); } catch (e) { return 'KIV0.' + b64(u); } }
async function kodOku(t) { t = t.replace(/\s+/g, ''); if (!/^KIV[01]\./.test(t)) throw 0; let u = un64(t.slice(5)); if (t[3] === '1') u = await akit(u, new DecompressionStream('deflate-raw')); const k = JSON.parse(new TextDecoder().decode(u)); if (k.S && !ID[k.S.ben]) throw 0; return k; }
async function kayitTasi() {
  const kod = S || kolSay() ? await kodYap() : '', d = katman(`<h2 style="font-size:26px">Kaydı taşı</h2>${kod ? '<p>Kodu kopyala, oyunu diğer yerde aç ve aynı ekrana yapıştır.</p><button class="btn" id="kop">Kayıt kodunu kopyala</button>' : ''}<p>Başka yerden getirdiğin kodu buraya yapıştır:</p><textarea id="kayit-kodu" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Kayıt kodu" placeholder="KIV1..."></textarea><p id="kd" class="eksi" hidden>Bu kod okunamadı. Tamamını kopyaladığından emin ol.</p><button class="btn sari" id="yuk">Bu kayıtla devam et</button><button class="btn krem" data-kapat>Kapat</button>`), a = $('#kayit-kodu', d);
  $('.kart', d).scrollTop = 0; bag('#kop', async b => { try { await navigator.clipboard.writeText(kod); b.textContent = 'Kopyalandı'; } catch (e) { a.value = kod; a.focus(); a.select(); b.textContent = 'Aşağıdaki kodu elle kopyala'; } }, d);
  bag('#yuk', async () => { let k; try { k = await kodOku(a.value); } catch (e) { $('#kd', d).hidden = false; return; } const al = () => { S = k.S ? Object.assign(yeniDurum(k.S.ben), k.S) : S; kolBirlestir(k.KOL); kaydet(); giyin(); menu(); cal('buyuk'); }; d.remove(); S ? onay('Buradaki oyunun yerine geçsin mi?', `${k.S ? `Gelen kayıt: ${ilk(ID[k.S.ben])}, ${k.S.gun}. gün. ` : ''}Buradaki kayıt: ${ilk(ID[S.ben])}, ${S.gun}. gün.`, 'Gelenle devam et', al) : al(); }, d);
}
// Web sürümü: internetsiz çalışma ve ana ekrana ekleme
const kurulu = () => navigator.standalone || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
let kurIste = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurIste = e; const b = $('#kur'); if (b) b.hidden = false; });
const WEB = !!$('link[rel=manifest]');
if (WEB && 'serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => r.active && r.active.postMessage('indir'), 4000)).catch(e => console.warn('internetsiz mod kurulamadı', e)); navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); }
function kur() {
  if (kurIste) { kurIste.prompt(); kurIste = null; return; } const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));
  katman(`<h2 style="font-size:26px">Ana ekrana ekle</h2><ol class="liste" style="list-style:decimal;padding-left:22px">${(ios ? ['Bu sayfayı Safari\'de aç.', 'Paylaş düğmesine bas (yukarı oklu kare).', '"Ana Ekrana Ekle"yi seç ve "Ekle"ye bas.'] : ['Bu sayfayı Chrome\'da aç.', 'Sağ üstteki üç noktaya bas.', '"Ana ekrana ekle"yi ya da "Uygulamayı yükle"yi seç.']).map(x => `<li>${x}</li>`).join('')}</ol><p>Sonra oyunu hep o ikondan aç. Tam ekran açılır, kaydın da orada durur.</p><button class="btn" data-kapat>Tamam</button>`);
}
function nasil() { katman(`<h2 style="font-size:28px">Nasıl oynanır</h2><ul class="liste">${NASIL.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join('')}</ul><button class="btn" data-kapat>Anladım</button>`); }
function ayarlar(oyunda) {
  const s = (k, t) => `<div class="ayar"><span>${t}</span><button class="anahtar" role="switch" data-a="${k}" aria-label="${t}" aria-checked="${AYAR[k]}"></button></div>`;
  const d = katman(`<h2 style="font-size:28px">Ayarlar</h2>${s('laf', 'Karakter sesleri (İngilizce)')}${s('ses', 'Ses efektleri')}${s('muzik', 'Müzik')}${s('hiz', 'Yazılar harf harf aksın')}${oyunda ? '<button class="btn krem" id="cik">Ana menüye dön</button>' : ''}${S ? '<button class="btn krem" id="sil">Kaydı sil</button>' : ''}<button class="btn krem" id="tasi">Kaydı başka yere taşı</button>${window.claude ? '<claude-share></claude-share>' : ''}<button class="btn" data-kapat>Tamam</button>`);
  bag('[data-a]', b => { const k = b.dataset.a; AYAR[k] = !AYAR[k]; b.setAttribute('aria-checked', AYAR[k]); kaydet(); if (k === 'muzik') muzik(); if (k === 'laf') sus(); }, d);
  bag('#cik', () => menu(), d); bag('#tasi', () => { d.remove(); kayitTasi(); }, d); bag('#sil', () => { d.remove(); onay('Kayıt silinsin mi?', 'Karakterin, coinlerin ve ilişki geçmişin kalıcı olarak gider.', 'Sil', () => { S = null; kaydet(); menu(); }); }, d);
}

// ---------- karakter sesleri: İngilizce ses, Türkçe altyazı ----------
const SESBUF = new Map(); let calan = null, sesNo = 0;
// Her sesin dosyası sabit 24 ms'lik karelerden oluşur; bütün dosya yerine yalnız çalınacak dilim çözülür, telefon belleği dolmaz.
function sesYukle(v) {
  if (SESBUF.has(v)) return SESBUF.get(v); if (SESBUF.size > 3) SESBUF.delete(SESBUF.keys().next().value);
  const p = fetch(`ses/${v}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => p.hazir = b).catch(() => { SESBUF.delete(v); return null; }); SESBUF.set(v, p); return p;
}
const sesHazirla = c => { if (AYAR.laf && KIM[c.id]) sesYukle(KIM[c.id][0]); };
function sus() { sesNo++; if (calan) { try { calan.stop(); } catch (e) { } calan = null; } }
function konus(c, metin) {
  sus(); if (!AYAR.laf) return; const [v, si, hiz] = KIM[c.id], i = S && c.id === S.ben ? undefined : metin === c.soz ? si : LAF[metin], pr = i !== undefined && PARCA[v][i], no = sesNo; if (!pr) return mirilti(c, metin.length);
  const p = sesYukle(v), a = actx(); if (!a) return; const t0 = Date.now();
  p.then(b => { if (!b || no !== sesNo) return; const k = Math.max(0, Math.floor(pr[0] / .024) - 3), son = Math.min(b.byteLength, Math.ceil((pr[0] + pr[1]) / .024 + 6) * 120); return a.decodeAudioData(b.slice(k * 120, son)).then(d => {
    if (no !== sesNo || Date.now() - t0 > 1800) return; const s = a.createBufferSource(), g = a.createGain(); s.buffer = d; s.playbackRate.value = hiz; g.gain.value = 1.5; s.connect(g).connect(a.destination); s.start(0, pr[0] - k * .024 + .04, pr[1] + .02); calan = s; }); }).catch(() => { });
}
function mirilti(c, n) { const a = actx(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(), k = Math.min(11, Math.ceil(n / 6)), t = a.currentTime + .02, h = (c.g === 'k' ? 215 : 118) * KIM[c.id][2] ** 2; o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3; g.gain.value = 0; for (let i = 0; i < k; i++) { const z = t + i * .11; o.frequency.setValueAtTime(h * (1 + (Math.random() - .5) * .22), z); f.frequency.setValueAtTime(500 + Math.random() * 900, z); g.gain.setValueAtTime(.0001, z); g.gain.linearRampToValueAtTime(.05, z + .02); g.gain.linearRampToValueAtTime(.0001, z + .09); } o.connect(f).connect(g).connect(a.destination); o.start(t); o.stop(t + k * .11 + .05); calan = o; }

// ---------- görünüm: kıyafet rengi ve aksesuarlar oyuncunun görseline işlenir ----------
const bitmap = async u => createImageBitmap(await (await fetch(u)).blob()); let giyT = 0, giyURL = '';
async function giyin(g = S && S.giy) {
  const n = ++giyT; if (!S) return; const c = ID[S.ben]; document.documentElement.style.removeProperty('--ben'); if (!Object.values(g).some(Boolean)) return;
  try {
    const im = await bitmap(`img/${c.id}.webp`), cv = document.createElement('canvas'); cv.width = 1800; cv.height = 960; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 1800, 960); const no = +c.id.slice(1);
    if (g.renk) {
      const mk = await bitmap(`img/maske_${c.g}.webp`), mc = document.createElement('canvas'); mc.width = 1800; mc.height = 960; const mx = mc.getContext('2d', { willReadFrequently: true }); mx.drawImage(mk, no % 10 * 540, Math.floor(no / 10) * 288, 540, 288, 0, 0, 1800, 960);
      const D = x.getImageData(0, 0, 1800, 960), d = D.data, m = mx.getImageData(0, 0, 1800, 960).data, r = [1, 3, 5].map(i => parseInt(RENK[g.renk][1].slice(i, i + 2), 16)); let s = 0, s2 = 0, k = 0;
      for (let i = 0; i < d.length; i += 4) if (m[i] > 200 && d[i + 3] > 200) { const L = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]; s += L; s2 += L * L; k++; }
      const mu = s / (k || 1), sd = Math.max(38, Math.sqrt(Math.max(0, s2 / (k || 1) - mu * mu)) * 1.9);
      for (let i = 0; i < d.length; i += 4) { const q = m[i] / 255; if (q < .03) continue; const L = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2], t = Math.max(.12, Math.min(1.5, .62 + .38 * (L - mu) / sd)), pr = Math.max(0, t - .95); for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * (1 - q) + Math.min(r[j] * t * 1.29, r[j] + (255 - r[j]) * pr) * q; }
      x.putImageData(D, 0, 0);
    }
    for (const id of [g.boyun, g.gozluk, g.sapka].filter(Boolean)) {
      const a = await bitmap(`img/${id}.webp`), T = AKS[id];
      YUZ[c.id].forEach(([ex, ey, an, fw, hw, hx, cx, cy, top], p) => {
        an = an / 10 * Math.PI / 180; const ux = Math.sin(an), uy = -Math.cos(an), or = a.height / a.width; x.save(); x.beginPath(); x.rect(p * 600, 0, 600, 960); x.clip(); x.translate(p * 600, 0);
        const koy = (X, Y, w, r, ax, ay, on) => { x.translate(X, Y); x.rotate(r); on && on(w * or); x.drawImage(a, -w * ax, -w * or * ay, w, w * or); };
        if (T[3] === 'g') koy(ex - ux * T[5] * fw, ey - uy * T[5] * fw, fw * T[4], an, .5, .5);
        else if (T[3] === 's') koy((hx + ex) / 2 + ux * fw * (.36 - T[5]), ey + uy * fw * (.36 - T[5]), Math.min(Math.max(hw, fw * 1.02), fw * 1.75) * T[4], an, .5, 1, h => T[6] && x.clearRect(-900, -2000, 1800, 2000 - h * .34));
        else if (T[3] === 'k') koy((hx + ex) / 2, Math.max(top - 14, ey - fw * 1.5), Math.min(Math.max(hw, fw * 1.4), fw * 1.5) * T[4], an, .5, .02);
        else koy(cx, cy + fw * T[5] * .62, fw * T[4], 0, .5, .45); x.restore();
      });
    }
    const b = await new Promise(r => cv.toBlob(r, 'image/webp', .9)); if (n !== giyT || !b) return; const e = giyURL; giyURL = URL.createObjectURL(b); document.documentElement.style.setProperty('--ben', `url(${giyURL})`); if (e) setTimeout(() => URL.revokeObjectURL(e), 2000);
  } catch (e) { console.warn('görünüm işlenemedi', e); }
}
function butik(dukkan, sek = 'g', den = { ...S.giy }) {
  const sekme = { g: 'Gözlük', s: 'Şapka', b: 'Boyun', r: 'Renk' }, var_ = i => S.dolap.includes(i), yuva = { g: 'gozluk', s: 'sapka', b: 'boyun', r: 'renk' }[sek];
  const l = sek === 'r' ? Object.entries(RENK).map(([k, v]) => [k, 'r_' + k, v[0], RENK_FIYAT, `<i style="background:${v[1]}"></i>`]) : Object.entries(AKS).filter(([, v]) => v[3] === sek || (sek === 's' && v[3] === 'k')).map(([k, v]) => [k, k, v[0], v[1], `<i><img src="img/${k}.webp" alt=""></i>`]);
  const lis = l.filter(x => dukkan || var_(x[1])), yeni = [den.gozluk, den.sapka, den.boyun].filter(k => k && !var_(k)).map(k => [k, AKS[k][1]]).concat(den.renk && !var_('r_' + den.renk) ? [['r_' + den.renk, RENK_FIYAT]] : []), tut = yeni.reduce((a, x) => a + x[1], 0);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:25px">${dukkan ? 'Butik' : 'Gardırop'}</h2><div class="bos"></div><span class="hap">${COIN}${S.coin}</span></div><div class="ayna" style="background:${zemin(ID[S.ben])}">${kisi(ID[S.ben], 1)}</div><div class="cipler" style="padding-top:12px">${Object.entries(sekme).map(([k, t]) => `<button data-k="${k}" aria-pressed="${k === sek}">${t}</button>`).join('')}</div>
  <div class="kaydir" style="flex:1;padding:0 14px 110px"><div class="hediyeler">${den[yuva] ? `<button class="sec" data-g="" aria-pressed="false"><i>${IK.kapat}</i><b>Çıkar</b></button>` : ''}${lis.map(([k, d, ad, f, i]) => `<button class="sec" data-g="${k}" aria-pressed="${den[yuva] === k}">${i}<b>${ad}</b><span class="fiyat">${var_(d) ? 'Senin' : `${COIN} ${f}`}</span></button>`).join('')}</div>${lis.length ? '' : '<p style="padding:12px 4px">Bu rafta henüz bir şeyin yok. Mahalledeki Butik\'ten alabilirsin.</p>'}</div>
  <div class="sabit"><button class="btn" id="ok" ${tut > S.coin ? 'disabled' : ''}>${tut ? (tut > S.coin ? `${tut} coin gerekiyor` : `Satın al ve giy (${tut} coin)`) : 'Böyle çık'}</button></div>`, 'duz');
  bag('#g', () => { giyin(); gez(dukkan ? 'sokak' : 'ev', dukkan ? [56, 16] : [74, 69]); }); bag('[data-k]', b => butik(dukkan, b.dataset.k, den));
  bag('[data-g]', b => { den[yuva] = b.dataset.g && den[yuva] !== b.dataset.g ? b.dataset.g : null; giyin(den); butik(dukkan, sek, den); });
  bag('#ok', () => { S.coin -= tut; S.dolap.push(...yeni.map(x => x[0])); S.giy = den; cal(tut ? 'coin' : 'iyi'); kaydet(); giyin(); gez(dukkan ? 'sokak' : 'ev', dukkan ? [56, 16] : [74, 69], tut ? 'Yeni görünümün hazır. Date\'lerde fark edilir.' : null); });
}

// ---------- ev eşyaları ----------
const esyaVar = k => Object.keys(S.esya).some(i => ESYA[i][6] === k);
const enMax = () => 100 + (esyaVar('enerji10') ? 10 : 0) + (esyaVar('enerji20') ? 20 : 0);
const vakitBonus = () => (esyaVar('vakit1') ? 1 : 0) + (esyaVar('vakit2') ? 2 : 0) + TEMA[S.tema][5];
const evBg = () => TEMA[S.tema][3];
const ESYA_YOL = HARITA => HARITA.ev;
function evEngel() { const h = HARITA.ev; h.engel = Object.entries(S.esya).filter(([k]) => k !== 'm_neon' && k !== 'm_kedi').map(([k, [x, y]]) => [x, y - 1.2, ESYA[k][2] * .4, ESYA[k][2] * .15]); h.g = null; h.img = TEMA[S.tema][2]; }
const esyaCiz = () => Object.entries(S.esya).map(([k, [x, y]]) => `<img class="esya" data-e="${k}" src="img/${k}.webp" alt="${ESYA[k][0]}" draggable="false" style="left:${x}%;top:${y}%;width:${ESYA[k][2]}%;z-index:${Math.round(y * 10)}">`).join('');
function mobilyaci(kay = 0) {
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:25px">Mobilyacı</h2><div class="bos"></div><span class="hap">${COIN}${S.coin}</span></div><div class="kaydir" id="hz" style="flex:1;padding:0 14px 24px;display:grid;gap:10px;align-content:start"><h3 style="font-size:22px">Eşya</h3>${Object.entries(ESYA).map(([k, v]) => `<button class="sec" data-e="${k}" ${S.esya[k] || v[1] > S.coin ? 'disabled' : ''}><i><img src="img/${k}.webp" alt=""></i><span><b>${v[0]}</b><small>${v[5]}</small></span><span class="fiyat">${S.esya[k] ? 'Evinde' : `${COIN} ${v[1]}`}</span></button>`).join('')}
  <h3 style="font-size:22px;margin-top:6px">Evin havası</h3>${Object.entries(TEMA).map(([k, v]) => { const b = S.temalar.includes(k); return `<button class="sec" data-t="${k}" aria-pressed="${S.tema === k}" ${!b && v[1] > S.coin ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${v[4]}</small></span><span class="fiyat">${S.tema === k ? 'Şu anki' : b ? 'Senin' : `${COIN} ${v[1]}`}</span></button>`; }).join('')}</div>`, 'duz');
  const H = $('#hz'); H.scrollTop = kay; bag('#g', () => gez('sokak', [44, 14]));
  bag('[data-e]', b => { const k = b.dataset.e, v = ESYA[k]; secenek(v[0], `${v[5]}. Evine kurulsun mu?`, [[`Satın al (${v[1]} coin)`, () => { S.coin -= v[1]; S.esya[k] = [v[3], v[4]]; cal('coin'); kaydet(); mobilyaci(H.scrollTop); }], ['Vazgeç', null, 'krem']]); });
  bag('[data-t]', b => { const k = b.dataset.t, v = TEMA[k]; if (S.temalar.includes(k)) { S.tema = k; cal('iyi'); kaydet(); return mobilyaci(H.scrollTop); } secenek(v[0], `${v[4]}.`, [[`Evi yenile (${v[1]} coin)`, () => { S.coin -= v[1]; S.temalar.push(k); S.tema = k; cal('buyuk'); kaydet(); mobilyaci(H.scrollTop); }], ['Vazgeç', null, 'krem']]); });
}
function duzenle() { // eşyaları sürükleyerek taşıma
  const H = $('#hr'), t0 = tur; H.classList.add('duzen'); $$('.notbalon,.yerad,.kisiad,.yur', H.parentNode).forEach(x => x.style.display = 'none'); const b = $('#duz'); b.textContent = 'Yerleştirmeyi bitir'; const temel = { yol: HARITA.ev.yol, engel: [] };
  $$('.esya', H).forEach(e => { let al = false; e.addEventListener('pointerdown', v => { al = true; e.setPointerCapture(v.pointerId); e.classList.add('tut'); v.preventDefault(); });
    e.addEventListener('pointermove', v => { if (!al) return; const r = H.getBoundingClientRect(), w = ESYA[e.dataset.e][2], x = sinir((v.clientX - r.left) / r.width * 100, 14, 84), y = sinir((v.clientY - r.top) / r.height * 100 + w * .18, 26, 79); e.style.left = x + '%'; e.style.top = y + '%'; e.style.zIndex = Math.round(y * 10); e.p = [x, y]; });
    const bit = () => { if (!al) return; al = false; e.classList.remove('tut'); if (!e.p || tur !== t0) return; let [x, y] = e.p; if (!yurunur(temel, x, y)) [x, y] = nokt(enYakin(temel, x, y)); if (Math.hypot(x - 50, (y - 76) * 1.8) < 9) { y = 68; } S.esya[e.dataset.e] = [Math.round(x), Math.round(y)]; e.style.left = x + '%'; e.style.top = y + '%'; cal('tik'); kaydet(); }; e.addEventListener('pointerup', bit); e.addEventListener('pointercancel', bit); });
}
// ---------- karakter seçimi ----------
function cinsiyet() {
  const y = (g, t, c, r) => `<button class="yarim" data-g="${g}" style="background:${r}">${kisi(c, 1)}<b>${t}</b></button>`;
  ekran(`<div class="ust" style="background:var(--krem)"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><h2 style="font-size:25px">Nasıl başlamak istersin?</h2></div>${y('k', 'Kadın', ID.k0, '#e8ad4c')}${y('e', 'Erkek', ID.e0, '#5f9e93')}`);
  bag('#g', menu); bag('[data-g]', b => liste(b.dataset.g));
}
function liste(g, filtre = 'Hepsi', kay = 0) {
  const hep = KADRO.filter(c => c.g === g), kat = ['Hepsi', ...Object.values(YON[g]).slice(1), 'Kilolu', 'Atletik', ...new Set(hep.map(c => c.kat))];
  const uy = c => filtre === 'Hepsi' || c.kat === filtre || YON[g][c.yon] === filtre || BEDEN[c.look[3]] === filtre;
  const l = hep.filter(uy);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><div><h2 style="font-size:25px">Kim olacaksın?</h2><small class="soluk" style="font-weight:700">${l.length} ${g === 'k' ? 'kadın' : 'erkek'}</small></div></div>
  <div class="cipler">${kat.map(k => `<button data-k="${k}" aria-pressed="${k === filtre}">${k}</button>`).join('')}</div>
  <div class="kaydir" id="lst" style="flex:1"><div class="izgara">${l.map(c => `<button class="kisikart" data-c="${c.id}" style="background:${zemin(c)}">${kucuk(c)}<div><b>${c.ad}, ${c.yas}</b><small>${c.is}</small></div></button>`).join('')}</div></div>
  <div class="sabit"><button class="btn sari" id="rast">Rastgele seç</button></div>`, 'duz');
  const L = $('#lst'); L.scrollTop = kay; const on = $('.cipler [aria-pressed=true]'); on.parentNode.scrollLeft = on.offsetLeft - 120;
  bag('#g', cinsiyet); bag('[data-k]', b => liste(g, b.dataset.k)); bag('#rast', () => dosyaSec(sec(l), g, filtre, L.scrollTop)); bag('[data-c]', b => dosyaSec(ID[b.dataset.c], g, filtre, L.scrollTop));
}
function dosya(c, m = 0) {
  const [a, b] = c.hs, art = [...c.sev].map(x => TARZ[x][1]).filter(Boolean);
  return `<div class="portre" style="background:${zemin(c)}">${kisi(c, m)}<div class="ad"><h2>${c.ad}, ${c.yas}</h2><b>${c.is}</b></div></div>
  <blockquote>“${c.soz}”</blockquote><p>${c.bio}</p>
  <div><span class="etk">${YON[c.g][c.yon]}</span> <span class="etk">${BEDEN[c.look[3]]}</span> <span class="etk">${c.kat}</span></div>
  <dl><div><dt>İlgi alanı</dt><dd>${c.hobi}</dd></div><div><dt>Yemek</dt><dd>${c.yemek}</dd></div><div><dt>Müzik</dt><dd>${c.muzik}</dd></div><div><dt>İçki</dt><dd>${ALKOL[c.alkol]}</dd></div><div><dt>Sevdiği renk</dt><dd>${RENK[c.renk][0]}</dd></div><div><dt>Hayali</dt><dd>${c.hayal}</dd></div><div><dt>Sinir olduğu</dt><dd>${c.sinir}</dd></div>
  <div><dt>Artı puan</dt><dd class="arti">${art.join('. ')}</dd></div><div><dt>Eksi puan</dt><dd class="eksi">${[...c.gic].map(x => TARZ[x][2]).join('. ')}</dd></div>
  <div><dt>Çevresi</dt><dd>${GRUBU[c.id].ad}: ${GRUBU[c.id].u.filter(x => x !== c.id).slice(0, 4).map(x => ID[x].ad).join(', ')}</dd></div><div><dt>Sevdiği ortam</dt><dd>${S && (S.bilgi[c.id] || S.ben === c.id) || !S ? c.mk.map(x => MEKAN[x][0]).join(', ') : '<span class="soluk">Bilmiyorsun. Arkadaşlarına sor.</span>'}</dd></div>
  <div><dt>Hediye ipucu</dt><dd>${HEDIYE[a][2]}${b ? '. ' + HEDIYE[b][2] : ''}. ${c.hk.map(x => HEDIYE[x][3]).join('. ')}</dd></div>
  <div><dt>Zorluk</dt><dd>${['Kolay ısınır', 'Biraz naz yapar', 'Zor beğenir', 'Çok seçici', 'Neredeyse imkansız'][c.zor - 1]}</dd></div></dl>`;
}
function dosyaSec(c, g, f, kay) {
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><div class="bos"></div><span class="hap">${COIN}${MAAS[c.kat]} maaş</span></div><div class="kaydir" style="flex:1;padding:0 14px 110px;display:grid;gap:14px;align-content:start">${dosya(c)}</div><div class="sabit"><button class="btn" id="bas">${ilk(c)} olarak başla</button></div>`, 'duz');
  bag('#g', () => liste(g, f, kay));
  bag('#bas', () => { S = yeniDurum(c.id); S.ofis = kar(KADRO.filter(x => x.id !== c.id)).slice(0, 2).map(x => x.id); sokakDoldur(); giyin(); cal('buyuk'); gez('ev', null, 'Burası senin evin. Zemine dokunarak gez. Kanepedeki telefonla ilk eşleşmene bakabilirsin.'); });
}

// ---------- durum yardımcıları ----------
const uyar = (a, b) => a.id !== b.id && ist(a, b) && ist(b, a);
const ist = (a, b) => a.yon === 'B' || (a.yon === 'G') === (a.g === b.g);
const esik = c => 55 + c.zor * 8;
const rel = id => S.rehber.find(r => r.id === id);
const birlikte = r => r && (r.asama === 'sevgili' || r.asama === 'ev');
const sevgili = () => S.rehber.find(birlikte);
// taşınmak ve evlenmek için hem bağ hem zaman gerekir
const tasinir = r => r.bag >= 75 && S.gun - (r.svGun || 0) >= 5, evlenir = r => r.bag >= 95 && S.gun - (r.tasGun || 0) >= 7;
const deger = r => birlikte(r) ? r.bag : r.puan;
const oyna = (r, d) => { const k = birlikte(r) ? 'bag' : 'puan'; r[k] = sinir(Math.round(r[k] + d), 0, 100); };
const yeniRel = (id, puan = 10) => { const r = { id, puan, date: 0, asama: 'flort', yalan: [], konu: [], hediye: [], mekan: [], olay: [], ara: 0, hafta: 0, tarih: S.gun }; S.rehber.push(r); if (!S.gorulen.includes(id)) S.gorulen.push(id); return r; };
const kapat = (id, neden, t) => { const r = rel(id); if (!r) return; S.rehber = S.rehber.filter(x => x !== r); S.gecmis = S.gecmis.filter(x => x.id !== id); S.gecmis.unshift({ id, n: neden, d: r.date, h: r.hafta || 0, t: t || 'notr' }); };
const yor = n => { S.enerji = sinir(S.enerji - n, 0, enMax()); };
const eskisi = id => S.gecmis.find(x => x.id === id);
const maas = () => Math.round(MAAS[ID[S.ben].kat] * (1 + S.zam * .15));
const sokakDoldur = () => { // sokakta bugün kimler var: tanıdık çevresi daha sık çıkar
  const cevre = [...S.rehber, ...S.gecmis].map(x => x.id), yakin = KADRO.filter(c => c.id !== S.ben && !rel(c.id) && cevre.some(i => arkadas(i, c.id))), esk = S.gecmis.map(x => ID[x.id]);
  const l = []; if (yakin.length) l.push(sec(yakin)); if (esk.length && Math.random() < .35) l.push(sec(esk)); while (l.length < 3) { const x = sec(KADRO); if (x.id !== S.ben && !birlikte(rel(x.id)) && !l.includes(x)) l.push(x); }
  S.sokak = [...new Set(l.map(c => c.id))]; S.konusulan = [];
};
const secenek = (b, m, ops) => { const k = katman(`${b ? `<h2 style="font-size:26px">${b}</h2>` : ''}${m ? `<p>${m}</p>` : ''}${ops.map(([t, , cls = '', alt = '', kpl], i) => `<button class="btn ${cls}" data-s="${i}" ${kpl ? 'disabled' : ''}>${t}${alt ? `<small>${alt}</small>` : ''}</button>`).join('')}`); $$('[data-s]', k).forEach(x => x.addEventListener('click', () => { cal('tik'); k.remove(); const f = ops[+x.dataset.s][1]; f && f(); })); return k; };

// ---------- kuş bakışı gezinti ----------
// Koordinatlar haritanın yüzdesi. yol: yürünebilir alanlar, engel: içinden geçilmeyenler, nokta: [ad, etiket x, y, varış x, y, işlev]
const HARITA = {
  ev: { ad: 'Evin', img: 0, boy: 12.5, giris: [50, 75], yol: [[34, 27, 50, 46], [52, 27, 77, 37], [52, 30, 62, 46], [38, 42, 78, 77], [24, 40, 60, 48], [14, 38, 50, 45], [18, 65, 78, 77]], engel: [],
    nokta: [['Yatak', 23, 28, 35, 33, () => uyu()], ['Buzdolabı', 57, 19, 58, 30, () => buzdolabi()], ['Telefon', 20, 55, 38, 64, () => telefon()], ['Albüm', 79, 53, 75, 56, () => gecmis()], ['Gardırop', 79, 70, 74, 69, () => butik(false)], ['Dışarı çık', 50, 84, 50, 76, () => gez('sokak', [38, 82])]] },
  sokak: { ad: 'Mahalle', img: 1, boy: 9.5, giris: [50, 70], yol: [[42, 4, 60, 42], [22, 39, 88, 45], [20, 44, 88, 61], [41, 58, 62, 97], [33, 63, 45, 97], [62, 40, 90, 45], [60, 76, 78, 84], [12, 38, 42, 42]], engel: [[50, 51.5, 27, 10], [37.5, 83.5, 4, 2.4]],
    nokta: [['Evin', 21, 74, 37, 88, () => gez('ev')], ['Ofis', 22, 22, 24, 40, () => S.saat > 0 ? bilgiVer('Ofis kapalı', 'Bu saatte sadece temizlik görevlisi var. Sabah gel.') : gez('ofis')], ['Market', 80, 30, 78, 43, () => S.saat > 1 ? bilgiVer('Market kapandı', 'Kepenkler inmiş. Yarın yine açılır.') : gez('market')], ['Butik', 74, 14, 58, 16, () => butik(true)], ['Mobilyacı', 38, 12, 45, 14, () => mobilyaci()], ['Kafe', 50, 46, 29, 57, () => kafe()], ['Park', 78, 72, 72, 80, () => park()]] },
  ofis: { ad: 'Ofis', img: 2, boy: 9.5, giris: [50, 80], yol: [[43, 28, 57, 90], [32, 48.5, 60, 52], [38, 27, 72, 32], [44, 80, 66, 88]], engel: [],
    nokta: [['Masan', 24, 47, 35, 50.5, () => S.isGun === S.gun ? bilgiVer('Bugünlük bitti', 'Mesaini yaptın. Yarın devam.') : S.enerji < 35 ? yorgun() : mesai()], ['Kahve köşesi', 78, 21, 68, 30, () => kahve()], ['Patronun', 50, 16, 50, 29.5, () => patron()], ['Çıkış', 50, 92, 50, 87, () => gez('sokak', [30, 41])]] },
  market: { ad: 'Market', img: 3, boy: 11, giris: [50, 74], yol: [[28, 30, 64, 77], [64, 57, 84, 77], [40, 77, 60, 92]], engel: [],
    nokta: [['Hediye rafı', 50, 21, 50, 32, () => raf()], ['Yiyecek', 22, 58, 30, 56, () => yiyecek()], ['Çıkış', 50, 95, 50, 88, () => gez('sokak', [74, 44])]] }
};
const UST_BOSLUK = () => { const u = $('.ust'); return u ? Math.max(0, u.offsetHeight - app.clientHeight * .085) : 0; };
const GX = 50, GY = 90;
const yurunur = (h, x, y) => h.yol.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) && !h.engel.some(e => ((x - e[0]) / e[2]) ** 2 + ((y - e[1]) / e[3]) ** 2 < 1);
function izgara(h) { if (!h.g) { h.g = []; for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) h.g.push(yurunur(h, (i + .5) * 100 / GX, (j + .5) * 100 / GY)); } return h.g; }
const enYakin = (h, x, y) => { const g = izgara(h); let b = -1, bd = 1e9; g.forEach((v, k) => { if (!v) return; const d = (((k % GX) + .5) * 2 - x) ** 2 * .32 + ((Math.floor(k / GX) + .5) * 100 / GY - y) ** 2; if (d < bd) { bd = d; b = k; } }); return b; };
const nokt = k => [((k % GX) + .5) * 2, (Math.floor(k / GX) + .5) * 100 / GY];
function rota(h, a, b) {
  const g = izgara(h), s = enYakin(h, ...a), e = enYakin(h, ...b), on = new Int32Array(g.length).fill(-1), q = [s]; on[s] = s;
  for (let i = 0; i < q.length && on[e] < 0; i++) { const k = q[i], x = k % GX, y = Math.floor(k / GX); for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const X = x + dx, Y = y + dy, n = Y * GX + X; if (X < 0 || Y < 0 || X >= GX || Y >= GY || !g[n] || on[n] >= 0 || (dx && dy && !(g[y * GX + X] && g[Y * GX + x]))) continue; on[n] = k; q.push(n); } }
  if (on[e] < 0) return []; const y = []; for (let k = e; k !== s; k = on[k]) y.unshift(nokt(k));
  const acik = (p, r) => { const n = Math.ceil(Math.max(Math.abs(p[0] - r[0]), Math.abs(p[1] - r[1]) * 1.8) / .8); for (let i = 1; i < n; i++) if (!yurunur(h, p[0] + (r[0] - p[0]) * i / n, p[1] + (r[1] - p[1]) * i / n)) return false; return true; };
  const o = []; let p = a; for (let i = 0; i < y.length;) { let j = y.length - 1; while (j > i && !acik(p, y[j])) j--; o.push(y[j]); p = y[j]; i = j + 1; } return o;
}
const PANT = ['#2b2f45', '#3c2a24', '#22333a', '#4a3b32', '#30303a'];
const yuruyen = (c, x, y, boy, cls = '') => `<div class="yur ${cls}" data-n="${c.id}" style="left:${x}%;top:${y}%;height:${boy}%;z-index:${Math.round(y * 10)}"><i class="golge"></i><div class="bdn"><u style="background:${PANT[+c.id.slice(1) % 5]}"></u><u style="background:${PANT[+c.id.slice(1) % 5]}"></u>${kucuk(c)}</div></div>`;
const ZAMAN = ['Sabah', 'Akşam', 'Gece'];
function ustCubuk() { const bek = S.bekle.length; return `<div class="ust"><button class="yuvar" id="ay" aria-label="Menü">${IK.menu}</button><span class="hap gunhap" style="padding-left:14px"><span>Gün ${S.gun}<small>${ZAMAN[S.saat]}</small></span><span class="enerji" role="img" aria-label="Enerji ${S.enerji}"><i style="height:${S.enerji / enMax() * 100}%;background:${S.enerji < 35 ? 'var(--ates)' : 'var(--iyi)'}"></i></span></span><div class="bos"></div><span class="hap">${COIN}${S.coin}</span><button class="yuvar" id="tel" aria-label="Telefon">${IK.tel}${bek ? `<b class="rozet">${bek}</b>` : ''}</button></div>`; }
const bilgiVer = (b, m) => secenek(b, m, [['Tamam']]);
const yorgun = () => bilgiVer('Çok yorgunsun', 'Buna enerjin yetmiyor. Bir şeyler ye ya da git uyu.');
const YERTUTAR = { ev: { ev: [[62, 52], [66, 68]] }, sokak: { npc: [[54, 31], [76, 57], [55, 90]] }, ofis: { npc: [[50, 40], [60, 30]] } };
function gez(yer, bas, not) {
  if (yer === 'ev') evEngel();
  const h = HARITA[yer]; if (S.bekleyen) { S.coin += S.bekleyen; S.bekleyen = 0; } S.yer = yer; kaydet();
  const sv = sevgili(), npc = yer === 'sokak' ? S.sokak.map((i, k) => [ID[i], ...YERTUTAR.sokak.npc[k % 3]]) : yer === 'ofis' ? S.ofis.map((i, k) => [ID[i], ...YERTUTAR.ofis.npc[k]]) : yer === 'ev' && sv && sv.asama === 'ev' ? [[ID[sv.id], ...sec(YERTUTAR.ev.ev)]] : [];
  let p = [...(bas || h.giris)], yol = [], var1 = null, son = 0;
  const e = ekran(`<div class="harita" id="hr"><img src="img/harita${h.img}.webp" alt="${h.ad}, kuş bakışı" draggable="false">${yer === 'ev' ? esyaCiz() : ''}${npc.map(n => yuruyen(n[0], n[1], n[2], h.boy, 'npc')).join('')}${yuruyen(ID[S.ben], p[0], p[1], h.boy, 'ben')}${S.saat ? `<div class="tul t${S.saat}"></div>` : ''}${h.nokta.map((n, i) => `<button class="yerad" data-y="${i}" style="left:${n[1]}%;top:${n[2]}%">${n[0]}</button>`).join('')}${npc.map(n => `<button class="kisiad ${rel(n[0].id) ? 'tan' : eskisi(n[0].id) ? 'esk' : ''}" data-p="${n[0].id}" style="left:${n[1]}%;top:${n[2] - h.boy}%">${ilk(n[0])}</button>`).join('')}</div>${ustCubuk()}${yer === 'ev' && Object.keys(S.esya).length ? '<button id="duz">Eşyaları taşı</button>' : ''}${not ? `<button class="notbalon">${not}</button>` : ''}`, 'gezi');
  const t0 = tur, H = $('#hr'), B = $('.ben', H);
  const olcu = () => { const w = e.clientWidth, y = e.clientHeight, W = Math.max(w, y * 9 / 16); H.style.width = W + 'px'; H.style.height = W * 16 / 9 + 'px'; kam(true); };
  let kx = null, ky = null; const kam = an => { const w = e.clientWidth, y = e.clientHeight, W = H.offsetWidth, Y = H.offsetHeight, tx = sinir(w / 2 - p[0] / 100 * W, w - W, 0), ty = sinir(y / 2 - p[1] / 100 * Y, y - Y, UST_BOSLUK()); kx = an || kx === null ? tx : kx + (tx - kx) * .12; ky = an || ky === null ? ty : ky + (ty - ky) * .12; H.style.transform = `translate(${kx}px,${ky}px)`; };
  const izle = new ResizeObserver(() => tur === t0 ? olcu() : izle.disconnect()); izle.observe(e); olcu();
  const git = (hedef, f) => { yol = rota(h, p, hedef); var1 = f; const n = $('.notbalon'); n && n.remove(); if (!yol.length) { var1 = null; f && f(); } };
  const adim = t => {
    if (tur !== t0) return; const d = Math.min(60, t - (son || t)) / 1000; son = t; let kalan = d * 34;
    if (yol.length) {
      const sag = yol[0][0] - p[0]; if (Math.abs(sag) > .5) B.classList.toggle('ters', sag < 0);
      while (kalan > 0 && yol.length) { const [x, y] = yol[0], dx = (x - p[0]) * .5625, dy = y - p[1], m = Math.hypot(dx, dy); if (m <= kalan) { p = [x, y]; kalan -= m; yol.shift(); } else { p = [p[0] + dx / m * kalan / .5625, p[1] + dy / m * kalan]; kalan = 0; } }
      B.style.left = p[0] + '%'; B.style.top = p[1] + '%'; B.style.zIndex = Math.round(p[1] * 10); B.classList.toggle('yuru', !!yol.length); if (!yol.length && var1) { const f = var1; var1 = null; f(); }
    } kam(); requestAnimationFrame(adim);
  }; requestAnimationFrame(adim);
  bag('#duz', () => H.classList.contains('duzen') ? gez('ev') : duzenle());
  H.addEventListener('click', ev => { if (ev.target.closest('button') || H.classList.contains('duzen')) return; const pt = ev.target.closest('.esya'); if (pt && /kedi|kopek/.test(pt.dataset.e)) { const k = S.esya[pt.dataset.e]; return git([k[0] + 7, k[1] + 1], () => { cal('iyi'); if (S.sevGun !== S.gun) { S.sevGun = S.gun; yor(-8); gez('ev', p, `${pt.dataset.e === 'm_kedi' ? 'Tarçın mırladı' : 'Karamel kuyruğunu salladı'}. Enerjin 8 arttı.`); } }); } const r = H.getBoundingClientRect(); git([(ev.clientX - r.left) / r.width * 100, (ev.clientY - r.top) / r.height * 100]); });
  bag('[data-y]', b => { const n = h.nokta[+b.dataset.y]; git([n[3], n[4]], n[5]); }, H);
  bag('[data-p]', b => { const n = npc.find(x => x[0].id === b.dataset.p); git([n[1] + (n[1] > 60 ? -9 : 9), n[2] + 1], () => karsilas(n[0])); }, H);
  bag('#ay', () => ayarlar(true)); bag('#tel', () => telefon()); bag('.notbalon', b => b.remove()); setTimeout(() => { const n = tur === t0 && $('.notbalon'); n && n.remove(); }, 2500 + (not || '').length * 55);
}
const ev = not => gez('ev', null, not);

// ---------- ev ve şehir işlevleri ----------
function uyu() {
  if (S.saat === 0 && S.enerji > 60) return secenek('Daha sabah', 'Uyursan günün geri kalanını atlarsın.', [['Yine de uyu', () => geceGec()], ['Vazgeç', null, 'krem']]);
  geceGec();
}
function geceGec() {
  const haber = []; S.gun++; S.saat = 0; S.enerji = enMax(); S.pas = 0;
  for (const r of [...S.rehber]) { r.ara = (r.ara || 0) + 1; if (birlikte(r)) { r.bag = sinir(r.bag - (r.ara > 3 ? 5 : esyaVar('kedi') ? 0 : 1), 0, 100); if (r.asama === 'ev') { S.coin += 25; } if (r.ara === 4) haber.push(`${ilk(ID[r.id])} ihmal edildiğini hissediyor.`); if (r.bag <= 0) { haber.push(`${ilk(ID[r.id])} bir not bıraktı: "Seni beklemekten yoruldum." Ayrıldınız.`); kapat(r.id, 'Seni terk etti', 'kotu'); } } else if (r.ara > 4) { r.puan -= 4; if (r.puan <= 0) { haber.push(`${ilk(ID[r.id])} artık yazmıyor.`); kapat(r.id, 'Uzun süre aramadın'); } } }
  sokakDoldur(); kaydet(); tur++; const g = document.createElement('button'); g.className = 'gece'; g.innerHTML = `<span>Gün ${S.gun}${haber.length ? `<small>${haber.join('<br>')}</small>` : ''}</span>`; app.append(g);
  g.addEventListener('click', () => { g.remove(); entrika(); });
}
function buzdolabi() { if (S.evGun === S.gun) return bilgiVer('Dolap tamtakır', 'Bugünlük yiyecek bu kadardı. Marketten bir şeyler al.'); S.evGun = S.gun; yor(-20); cal('iyi'); gez('ev', [58, 30], 'Dünden kalan makarna. Enerjin 20 arttı.'); }
function yiyecek() { secenek('Yiyecek', `Enerjin ${S.enerji}. Coin: ${S.coin}.`, [['Sandviç', () => ye(12, 25, 'Sandviç'), 'krem', '12 coin, 25 enerji', S.coin < 12], ['Sıcak yemek', () => ye(24, 55, 'Sıcak yemek'), 'krem', '24 coin, 55 enerji', S.coin < 24], ['Kapat']]); }
function ye(p, e, ad) { S.coin -= p; yor(-e); cal('coin'); gez('market', [30, 56], `${ad} iyi geldi. Enerjin ${S.enerji}.`); }
function raf(kay = 0) {
  const k = katman(`<h2 style="font-size:26px">Hediye rafı</h2><p>Buradan alırsan yüzde 20 ucuz. Aldıkların çantanda durur. Coin: <b>${S.coin}</b></p><div class="hediyeler">${Object.entries(HEDIYE).map(([k, v]) => { const f = Math.round(v[1] * .8); return `<button class="sec" style="background:#fff" data-al="${k}" ${f > S.coin ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${COIN} ${f}</span>${S.canta[k] ? `<small>Çantada ${S.canta[k]}</small>` : ''}</button>`; }).join('')}</div><button class="btn" id="tm">Tamam</button>`);
  const kr = $('.kart', k); kr.scrollTop = kay; bag('[data-al]', b => { const x = b.dataset.al; S.coin -= Math.round(HEDIYE[x][1] * .8); S.canta[x] = (S.canta[x] || 0) + 1; cal('coin'); const t = kr.scrollTop; k.remove(); kaydet(); raf(t); }, k); bag('#tm', () => { k.remove(); gez('market', [50, 32]); }, k);
}
const bilinmeyen = () => S.rehber.map(r => r.id).concat(S.aday || []).filter(i => i && !S.bilgi[i]);
function kahve() {
  if (S.kahveGun === S.gun) return bilgiVer('Yeter bu kadar kahve', 'Bugün üçüncü bardak olmasın.'); S.kahveGun = S.gun; yor(-15);
  const b = bilinmeyen()[0]; if (b && Math.random() < .5) { S.bilgi[b] = 1; return gez('ofis', [68, 30], `Kahve molası dedikodusu: ${ID[b].ad} en çok şurayı severmiş: ${ID[b].mk.map(x => MEKAN[x][0]).join(', ')}.`); }
  gez('ofis', [68, 30], 'Kahve iyi geldi. Enerjin 15 arttı.');
}
function patron() {
  if (S.gun - S.zamGun < 5) return bilgiVer('Patron meşgul', 'Son konuşmanız çok yeni. Birkaç gün sonra tekrar dene.');
  const s = sinir(.15 + S.basari * .12, 0, .9); secenek('Zam konuşması', `Maaşın ${maas()} coin. ${s > .6 ? 'Son mesailerin çok iyiydi, elin güçlü.' : s > .3 ? 'İşin fena değil ama garanti değil.' : 'Şu an gösterecek pek bir başarın yok.'}`, [['Zam iste', () => { S.zamGun = S.gun; if (Math.random() < s) { S.zam++; S.basari = 0; cal('buyuk'); gez('ofis', [50, 30], `Oldu. Yeni maaşın ${maas()} coin.`); } else { cal('kotu'); gez('ofis', [50, 30], 'Patron ekrana bakmadan "bütçe" dedi. Mesaide kusursuz turlar şansını artırır.'); } }], ['Vazgeç', null, 'krem']]);
}
function kafe() {
  secenek('Meydan kafe', 'Bütün mahalle burada oturur, herkes bir şey bilir.', [['Bir kahve iç, kulak kabart', () => {
    S.coin -= 12; yor(-10); const b = bilinmeyen()[0], d = S.rehber.find(r => r.yalan.length);
    if (b) { S.bilgi[b] = 1; return gez('sokak', [29, 57], `Yan masadan duydun: ${ID[b].ad} şuralara bayılırmış: ${ID[b].mk.map(x => MEKAN[x][0]).join(', ')}.`); }
    if (d) return gez('sokak', [29, 57], `Yan masada ${ID[sec(GRUBU[d.id].u.filter(x => x !== d.id))].ad} fısıldıyor: "${ilk(ID[d.id])} yalan söylediğinden şüpheleniyor."`);
    gez('sokak', [29, 57], 'Kahve güzel, dedikodu yok. Sakin bir gün.');
  }, '', '12 coin, 10 enerji', S.coin < 12], ['Kalk', null, 'krem']]);
}
function park() {
  if (S.atisGun === S.gun) return bilgiVer('Park', 'Bugün yürüyüşünü yaptın. Ördekler seni tanıdı.'); S.atisGun = S.gun; const x = Math.random();
  if (x < .35) { const p = 10 + rnd(25); S.coin += p; return gez('sokak', [72, 80], `Bankın altında ${p} coin buldun.`); }
  if (x < .7) { yor(-15); return gez('sokak', [72, 80], 'Temiz hava. Enerjin 15 arttı.'); }
  const u = KADRO.filter(c => uyar(ID[S.ben], c) && !rel(c.id) && !eskisi(c.id)); return tanisma(sec(u), 5);
}

// ---------- mesai ----------
// ibre: yeşil bölgede durdurma oyunu; 1 kusursuz, .75 idare eder, .4 kötü döner
function ibre(kap, hz) {
  if (esyaVar('sakin')) hz *= .82;
  const hed = 20 + rnd(60), t0 = tur; kap.innerHTML = `<div class="hat"><span class="h" style="left:${hed - 14}%;width:28%"></span><span class="m" style="left:${hed - 5}%;width:10%"></span><span class="ibre"></span></div><button class="btn" data-dur>Durdur</button>`;
  return new Promise(coz => { let x = 0, yon = 1, son = 0, dur = false; const ib = $('.ibre', kap); const don = t => { if (tur !== t0 || dur) return; const d = Math.min(50, t - (son || t)) / 1000; son = t; x += yon * hz * d; if (x > 100) { x = 100; yon = -1; } if (x < 0) { x = 0; yon = 1; } ib.style.left = x + '%'; requestAnimationFrame(don); }; requestAnimationFrame(don);
    $('[data-dur]', kap).addEventListener('click', e => { if (dur) return; dur = true; e.target.disabled = true; const u = Math.abs(x - hed), k = u <= 5 ? 1 : u <= 14 ? .75 : .4; cal(k === 1 ? 'coin' : k > .5 ? 'tik' : 'kotu'); setTimeout(() => coz(k), 550); }); });
}
async function mesai() {
  const ben = ID[S.ben], tam = maas(); let top = 0, iyi = 0;
  ekran(`<div class="bg los" style="background-image:url(img/harita2.webp);background-size:220%;background-position:12% 62%"></div>${kisi(ben, 0, 'mes')}<div class="ust"><span class="hap" style="padding-left:14px">Mesai</span><div class="bos"></div><span class="hap">${COIN}<span id="kz">0</span></span></div><div class="kart" style="margin:auto 12px calc(16px + var(--alt));position:relative;z-index:3;display:grid;gap:14px"><p id="ms"><b>${ben.is}.</b> İbre yeşile gelince durdur. Üç tur var.</p><div id="ib" style="display:grid;gap:14px"></div></div>`);
  const t0 = tur; for (let n = 0; n < 3; n++) { const k = await ibre($('#ib'), 62 + n * 34); if (tur !== t0) return; const p = Math.round(tam / 3 * k); top += p; if (k === 1) iyi++; $('#kz').textContent = top; $('#ms').textContent = `${k === 1 ? 'Kusursuz.' : k > .5 ? 'İdare eder.' : 'Patron gördü.'} +${p} coin`; }
  $('#ib').innerHTML = `<button class="btn" id="al">Paranı al (${top})</button>`; bag('#al', () => { S.coin += top; S.basari += iyi; S.isGun = S.gun; S.saat = Math.max(S.saat, 1); yor(35); cal('coin'); gez('ofis', [44, 50], `Mesai bitti, ${top} coin kazandın. Akşam oldu.`); });
}

// ---------- telefon ----------
const ASAMA = { flort: 'Flört', sevgili: 'Sevgilin', ev: 'Birlikte yaşıyorsunuz' };
function telefon() {
  const sv = sevgili(), kart = r => {
    const c = ID[r.id], b = birlikte(r), et = !b && r.puan >= esik(c);
    return `<div class="tkart"><button class="sira" data-d="${c.id}" style="align-items:center;text-align:left;width:100%">${minik(c)}<span><b style="font:700 19px/1.1 var(--bas);display:block">${c.ad}</b><small class="soluk" style="font-weight:700;font-size:14px">${b ? ASAMA[r.asama] : et ? 'Etkilendi, teklif bekliyor' : `Flört, ${r.date} buluşma`}${r.ara > 3 ? ', kırgın' : ''}${S.hik[hikNo(r.id)] && !S.hik[hikNo(r.id)].bitti ? `<br>Hikaye: ${HIKAYE[hikNo(r.id)].ad}` : ''}</small><span class="cizgi" style="display:block"><i style="width:${deger(r)}%"></i><u style="left:${b ? (r.asama === 'ev' ? 95 : 75) : esik(c)}%"></u></span></span></button>
    <div class="sira">${b ? `<button class="btn kck" data-o="${c.id}">Birlikte vakit</button>` : ''}<button class="btn kck ${b ? 'sari' : ''}" data-b="${c.id}">Buluşma</button>${et && !sv ? `<button class="btn kck sari" data-t="${c.id}">Teklif et</button>` : r.asama === 'sevgili' && tasinir(r) ? `<button class="btn kck krem" data-e="${c.id}">Taşınalım</button>` : r.asama === 'ev' && evlenir(r) ? `<button class="btn kck krem" data-v="${c.id}">Evlenelim</button>` : `<button class="btn kck krem" data-a="${c.id}">${b ? 'Ayrıl' : 'Bitir'}</button>`}</div></div>`;
  };
  const k = katman(`<h2 style="font-size:26px">Telefon</h2>${S.bekle.length ? `<button class="btn sari" id="msj">${S.bekle.length} yeni mesaj</button>` : ''}${S.rehber.map(kart).join('') || '<p>Rehber boş. Yeni biriyle tanışmanın tam zamanı.</p>'}<button class="btn" id="yeni" ${S.rehber.length >= 4 ? 'disabled' : ''}>Yeni biriyle tanış${S.rehber.length >= 4 ? '<small>Rehber dolu, önce birini bitir</small>' : sv ? `<small>${ilk(ID[sv.id])} bilmemeli</small>` : ''}</button><button class="btn krem" data-kapat>Kapat</button>`);
  const f = (q, g) => bag(q, b => { k.remove(); g(b.dataset); }, k);
  f('#yeni', () => aday()); f('#msj', () => S.bekle.length && mesajOku()); f('[data-b]', d => bulus(d.b)); f('[data-o]', d => { const r = rel(d.o); r.vakit === S.gun ? bilgiVer('Bugün zaten birlikteydiniz', 'Biraz da özlesin.') : S.enerji < 20 ? yorgun() : hafta(r); });
  f('[data-t]', d => teklif(rel(d.t))); f('[data-e]', d => tasin(rel(d.e))); f('[data-v]', d => evlen(rel(d.v)));
  bag('[data-d]', b => { const r = rel(b.dataset.d); katman(`${dosya(ID[r.id])}${r.yalan.length ? `<p class="eksi"><b>Ona ${r.yalan.length} yalan borcun var.</b> Bir gün önüne çıkabilir.</p>` : ''}<button class="btn" data-kapat>Kapat</button>`); }, k);
  f('[data-a]', d => { const r = rel(d.a), c = ID[d.a], b = birlikte(r); secenek(b ? 'Ayrılmak istiyor musun?' : 'Buraya kadar mı?', `${c.ad} çevresine bunu anlatacak. Nasıl söyleyeceksin?`, [['Yüz yüze, dürüstçe', () => { kapat(r.id, b ? 'Dürüstçe ayrıldın' : 'Dürüstçe bitirdin', 'iyi'); gez(S.yer, null, `${ilk(c)} üzüldü ama teşekkür etti. Arkadaşlarına seni kötülemeyecek.`); }], ['Mesajla bitir', () => { kapat(r.id, 'Mesajla bitirdin', b ? 'kotu' : 'notr'); gez(S.yer, null, 'Mavi tik geldi. Cevap gelmedi.'); }, 'sari'], ['Ortadan kaybol', () => { kapat(r.id, 'Ortadan kayboldun', 'kotu'); gez(S.yer, null, `${ilk(c)} bunu unutmayacak. Arkadaşları da.`); }, 'krem'], ['Vazgeç', null, 'krem']]); });
}
function bulus(id) { if (S.dateGun === S.gun) return bilgiVer('Bir güne bir buluşma', 'Bugün zaten buluştun. Yarın yine ararsın.'); if (S.enerji < 30) return yorgun(); hazirlik(id); }
function gecmis() { katman(`<h2 style="font-size:28px">Albüm</h2>${S.gecmis.length ? `<ul class="liste">${S.gecmis.map(x => `<li class="sira" style="align-items:center">${minik(ID[x.id])}<span><b>${ID[x.id].ad}</b><br><small class="soluk">${x.n}. ${x.d} buluşma. ${GRUBU[x.id].ad}</small></span></li>`).join('')}</ul>` : '<p>Henüz kimse yok. Temiz bir sayfa.</p>'}<button class="btn sari" id="hk">Hikayeler (${kolSay()}/${kolTop})</button><button class="btn" data-kapat>Kapat</button>`); bag('#hk', () => { $('.katman').remove(); hikayeler(); }); }

// ---------- aday ----------
const bag2 = id => { const t = [...S.rehber, ...S.gecmis].filter(x => arkadas(x.id, id)); return t[0]; };
function aday(yeni) {
  const ben = ID[S.ben], uy = c => uyar(ben, c) && !S.gorulen.includes(c.id) && !rel(c.id); let hav = KADRO.filter(uy);
  if (!hav.length) { S.gorulen = [S.ben, ...S.gecmis.map(x => x.id)]; hav = KADRO.filter(uy); } if (!hav.length) { S.gorulen = [S.ben]; hav = KADRO.filter(uy); }
  if (!S.aday || yeni || rel(S.aday)) { const ark = hav.filter(c => bag2(c.id)); S.aday = sec(ark.length && Math.random() < .4 ? ark : hav).id; S.gorulen.push(S.aday); } kaydet();
  const c = ID[S.aday], kal = 3 - S.pas, o = bag2(c.id), sv = sevgili();
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:25px">Bugünkü eşleşmen</h2></div><div class="kaydir" style="flex:1;padding:0 14px 110px;display:grid;gap:14px;align-content:start">${o ? `<div class="uyarikart">${minik(ID[o.id])}<span><b>${ilk(ID[o.id])} ile arkadaş.</b> ${GRUBU[c.id].ad}. ${o.t === 'kotu' ? 'Senin hakkında hoş şeyler duymamış.' : o.t === 'iyi' ? 'Senin için "düzgün biri" demişler.' : o.t ? 'Seni duymuş.' : 'Şu an onunla da görüşüyorsun. Dikkat.'}</span></div>` : ''}${dosya(c)}</div><div class="sabit sira"><button class="btn krem" id="pas" ${kal > 0 ? '' : 'disabled'}>Geç<small>${kal > 0 ? kal + ' hakkın var' : 'yarın yine dene'}</small></button><button class="btn" id="ok" style="flex:1.6" ${kal > 0 ? '' : 'disabled'}>Numarasını kaydet</button></div>`, 'duz');
  bag('#g', () => gez(S.yer)); bag('#pas', () => { S.pas++; aday(true); });
  bag('#ok', () => { S.pas++; yeniRel(c.id, o && o.t === 'kotu' ? 4 : o && o.t === 'iyi' ? 18 : 10); S.aday = null; kaydet(); S.dateGun === S.gun || S.enerji < 30 ? gez(S.yer, null, `${ilk(c)} rehberinde. Yarın ararsın.`) : secenek(`${ilk(c)} rehberinde`, sv ? `${ilk(ID[sv.id])} bunu duyarsa hoş olmaz.` : 'Hemen bir buluşma ayarlayalım mı?', [['Bu akşam buluş', () => bulus(c.id)], ['Sonra ararım', () => gez(S.yer), 'krem']]); });
}

// ---------- hazırlık ----------
function hazirlik(id, m = null, h = null, kay = 0) {
  const r = rel(id), c = ID[id], can = k => S.canta[k] > 0, hf = k => can(k) ? 0 : HEDIYE[k][1], tut = (m ? MEKAN[m][1] : 0) + (h ? hf(h) : 0), kal = S.coin - tut;
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:24px">${birlikte(r) ? 'Baş başa' : `${r.date + 1}. buluşma`}</h2><div class="bos"></div><span class="hap">${COIN}${kal}</span></div>
  <div class="kaydir" id="hz" style="flex:1;padding:0 14px 110px;display:grid;gap:10px;align-content:start"><button class="sec" id="ds">${minik(c)}<span><b>${c.ad}</b><small>${ALKOL[c.alkol]}</small><small style="color:var(--ates2)">Dosyayı tekrar oku</small></span></button>
  <h3 style="font-size:22px;margin-top:6px">Nereye götürüyorsun?</h3>${Object.entries(MEKAN).sort((a, b) => S.bilgi[id] ? c.mk.includes(b[0]) - c.mk.includes(a[0]) : 0).map(([k, v]) => `<button class="sec" data-m="${k}" aria-pressed="${k === m}" ${k !== m && v[1] - (m ? MEKAN[m][1] : 0) > kal ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${S.bilgi[id] && c.mk.includes(k) ? '<span class="arti">Bayıldığı yer. </span>' : ''}${v[2] ? 'Alkollü' : 'Alkolsüz'}. ${v[4]}</small></span><span class="fiyat">${COIN} ${v[1]}</span></button>`).join('')}
  <h3 style="font-size:22px;margin-top:6px">Hediye götürecek misin?</h3><div class="hediyeler">${Object.entries(HEDIYE).sort((a, b) => can(b[0]) - can(a[0])).map(([k, v]) => `<button class="sec" data-h="${k}" aria-pressed="${k === h}" ${k !== h && hf(k) - (h ? hf(h) : 0) > kal ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${can(k) ? 'Çantanda' : `${COIN} ${v[1]}`}</span></button>`).join('')}</div></div>
  <div class="sabit"><button class="btn" id="ok" ${m ? '' : 'disabled'}>${m ? (h ? 'Yola çık' : 'Hediyesiz git') : 'Önce mekan seç'}</button></div>`, 'duz');
  const H = $('#hz'); H.scrollTop = kay; bag('#g', () => gez(S.yer)); bag('#ds', () => katman(`${dosya(c)}<button class="btn" data-kapat>Kapat</button>`));
  bag('[data-m]', b => hazirlik(id, b.dataset.m === m ? null : b.dataset.m, h, H.scrollTop)); bag('[data-h]', b => hazirlik(id, m, b.dataset.h === h ? null : b.dataset.h, H.scrollTop));
  bag('#ok', () => { S.coin -= tut; S.bekleyen = tut; kaydet(); date(r, m, h); });
}
// ---------- sahne motoru ----------
function sahneKur(c, bg, olcer) {
  ekran(`<div class="bg" style="background-image:url(img/bg${bg}.webp)"></div><div id="ks">${kisi(c, 0)}</div><div class="ust"><button class="yuvar" id="ay" aria-label="Menü">${IK.menu}</button>${olcer ? `<div class="olcek" role="img" aria-label="Kıvılcım"><i></i><u></u></div>` : '<div class="bos"></div>'}</div><div class="sahne" aria-live="polite"></div>`);
  const t0 = tur, sh = $('.sahne'); let mood = 0; sesHazirla(c); 
  // karakterin yüzü balonların üstünde kalsın
  const yer = () => { if (tur !== t0) return; const k = $('#ks .kisi'); if (!k) return; const H = app.clientHeight, w = app.clientWidth, ust = sh.offsetHeight, f = sinir((H - ust - 58) / (w * .8), .72, 1.04), boy = w * 1.6 * f; k.firstElementChild.style.width = f * 100 + '%'; k.style.bottom = Math.min(H - 58 - boy, Math.max(ust - boy * .5, H * .4 - boy * .5)) + 'px'; };
  const izle = new ResizeObserver(yer); izle.observe(sh); izle.observe(app);
  const yuz = (m, hareket) => { if (tur !== t0) return; if (m !== mood) { mood = m; $('#ks').innerHTML = kisi(c, m); yer(); } const k = $('#ks .kisi'); if (hareket) { k.classList.remove('zip', 'sars'); void k.offsetWidth; k.classList.add(hareket); setTimeout(() => k.classList.remove(hareket), 520); } };
  const durdu = () => new Promise(() => { });
  const de = async (kim, metin, m) => {
    if (tur !== t0) return durdu(); if (m !== undefined) yuz(m);
    sh.innerHTML = `<button class="balon ${kim === 'ben' ? 'ben' : kim ? '' : 'anlat'}">${kim ? `<b>${kim === 'ben' ? ilk(ID[S.ben]) : ilk(c)}</b>` : ''}<span></span><s></s></button>`;
    const sp = $('span', sh), bt = $('.balon', sh);
    konus(kim === 'ben' ? ID[S.ben] : c, kim ? metin : '');
    return new Promise(coz => {
      let i = 0, bitti = !AYAR.hiz; const tam = () => { bitti = true; sp.textContent = metin; }; if (bitti) tam();
      const ak = () => { if (bitti || tur !== t0) return; i += 2; sp.textContent = metin.slice(0, i); if (i >= metin.length) tam(); else setTimeout(ak, 22); }; ak();
      bt.addEventListener('click', () => bitti ? (cal('tik'), coz()) : tam());
    });
  };
  const sor = (metin, ops, kim = 1) => {
    if (tur !== t0) return durdu(); if (kim) yuz(0);
    sh.innerHTML = `<div class="balon ${kim ? '' : 'anlat'}" style="min-height:0;padding-bottom:14px">${kim ? `<b>${ilk(c)}</b>` : ''}${metin}</div><div class="cevaplar">${ops.map((o, i) => `<button class="cevap ${({ Y: 'y', A: 'a', D: 'd' })[o[1]] || ''}" data-i="${i}">${o[1] && TARZ[o[1]] ? `<em>${TARZ[o[1]][0]}</em>` : o[4] ? `<em>${o[4]}</em>` : ''}${o[0]}</button>`).join('')}</div>`;
    if (kim) konus(c, metin);
    return new Promise(coz => bag('[data-i]', b => coz(ops[+b.dataset.i]), sh));
  };
  const degis = c2 => { if (tur !== t0) return; c = c2; mood = 0; sesHazirla(c); $('#ks').innerHTML = kisi(c, 0); yer(); };
  return { t0, de, sor, yuz, degis, sh, canli: () => tur === t0 };
}
const artiYaz = d => { if (!d) return; const e = document.createElement('div'); e.className = 'artis ' + (d < 0 ? 'e' : ''); e.textContent = (d > 0 ? '+' : '') + d; app.append(e); setTimeout(() => e.remove(), 1300); };

// ---------- date ----------
async function date(r, mk, hd) {
  const c = ID[r.id], sv = birlikte(r), baska = !sv && sevgili(), M = MEKAN[mk], n = r.date + 1, sn = sahneKur(c, M[3], true), { de, sor, yuz } = sn;
  let puan = deger(r); const bas = puan, ozet = [], yeniYalan = [], konu = r.konu.length > KONU.length - 6 ? [] : [...r.konu]; let eskiYalan = [...r.yalan], icki = 0;
  const hedef = sv ? (r.asama === 'ev' ? 95 : 75) : esik(c); $('.olcek u').style.left = hedef + '%'; const cub = () => { const i = $('.olcek i'); if (i && sn.canli()) i.style.width = `calc(${puan}% - 6px)`; }; cub();
  $('#ay').addEventListener('click', () => ayarlar(true));
  const etki = (d, neden) => { if (!sn.canli()) return; d = Math.round(d); if (sv && d > 0) d = Math.ceil(d * .5); puan = sinir(puan + d, 0, 100); cub(); artiYaz(d); cal(d > 0 ? 'iyi' : d < 0 ? 'kotu' : 'tik'); if (d) ozet.push([d, neden]); yuz(d >= 3 ? 1 : d < 0 ? 2 : 0, d >= 3 ? 'zip' : d < 0 ? 'sars' : ''); };
  const cevap = async o => { // konuşma seçiminin sonucu
    const k = o[1]; await de('ben', o[0]);
    if (k === 'Y') {
      if (Math.random() < c.sez * .08) { etki(-9, 'Yalanın yakalandı'); return de(1, sec(TEPKI.Y.k)); }
      yeniYalan.push(o[2]); etki(6, 'Yalanın işe yaradı, şimdilik'); return de(1, sec(TEPKI.Y.i));
    }
    let d = 1, t = 'n'; if (c.sev.includes(k)) { d = 5; t = 'i'; } else if (c.gic.includes(k)) { d = -5; t = 'k'; } else if (k === 'A') { d = c.sez > 3 ? -2 : 3; t = c.sez > 3 ? 'k' : 'n'; } else if (Math.random() < .35) d = 2; if (d > 0 && esyaVar(k)) d++;
    etki(d, `${TARZ[k][0]}: ${d > 2 ? 'tam ona göre' : d < 0 ? 'hoşuna gitmedi' : 'fena olmadı'}`); return de(1, sec(TEPKI[k][t]));
  };

  await de(null, n === 1 ? `${M[0]}. Beş dakika erken geldin. Kapı açıldı, ${ilk(c)} içeri girdi.` : `${M[0]}. ${sv ? 'Bu akşam sadece ikiniz.' : n + '. buluşmanız.'} ${ilk(c)} seni görünce ${puan > 50 ? 'gülümsedi' : 'el salladı'}.`);
  // mekan etkisi
  const tekrar = r.mekan.at(-1) === mk;
  if (M[2] && c.alkol === 0) { etki(-9, 'İçki içmeyen birini alkollü mekana götürdün'); await de(1, 'Ben içki içmiyorum. Söylemiştim aslında. Neyse, geldik.'); }
  else if (c.mk.includes(mk) && !tekrar) { etki(7, 'Mekan seçimi tam isabet'); await de(1, 'Burayı sevdiğimi nereden bildin? Harika seçim.'); }
  else if (tekrar) { etki(-3, 'Aynı mekana ikinci kez gittiniz'); await de(1, 'Yine mi burası? Masamızı da ayırtmış olabilirler.'); }
  else if (M[2] && c.alkol === 2) { etki(3, 'İçkili mekan hoşuna gitti'); await de(1, 'Güzel yermiş. Menüye bakalım mı?'); }
  else { etki(1, 'Mekan idare etti'); await de(1, n === 1 ? c.soz : 'Tamam, burası da olur.'); }
  if (n === 1 && (c.mk.includes(mk) || (M[2] && c.alkol !== 1))) await de(1, c.soz);
  // görünüm: aksesuar tarzı ve kıyafet rengi, her yeni kombinde bir kez
  const kom = JSON.stringify(S.giy); if (kom !== r.giy && Object.values(S.giy).some(Boolean)) {
    r.giy = kom; const tk = [S.giy.gozluk, S.giy.sapka, S.giy.boyun].filter(Boolean), sv2 = tk.find(x => c.sev.includes(AKS[x][2])), kt = tk.find(x => c.gic.includes(AKS[x][2])), rn = S.giy.renk === c.renk;
    if (sv2) { etki(4, `${AKS[sv2][0]} ona göreydi`); await de(1, `Dur, bir bakayım. Bu ${AKS[sv2][0].toLocaleLowerCase('tr')} sana çok yakışmış.`); } else if (rn) { etki(3, `${RENK[c.renk][0]} giymişsin, en sevdiği renk`); await de(1, `${RENK[c.renk][0]} en sevdiğim renk. Tesadüf mü bu?`); } else if (kt) { etki(-2, `${AKS[kt][0]} ona fazla geldi`); await de(1, `Bu ${AKS[kt][0].toLocaleLowerCase('tr')}... cesur bir karar.`); }
  }
  // hediye
  if (hd) {
    const G = HEDIYE[hd], once = r.hediye.includes(hd); await de(null, `Hediyeni uzattın: ${G[0].toLocaleLowerCase('tr')}.`);
    if (once) { etki(-2, 'Aynı hediyeyi tekrar getirdin'); await de(1, 'Bundan bir tane daha. Koleksiyon yapıyorum galiba.'); }
    else if (hd === 'sa' && c.alkol === 0) { etki(-8, 'İçki içmeyene şarap aldın'); await de(1, 'Şarap. Ben içmiyorum. Hiç mi dikkat etmedin?'); }
    else if (c.hs.includes(hd)) { etki(9, 'Hediyen onu mest etti'); await de(1, sec(['Hayır! Bunu gerçekten bana mı aldın?', 'Bunu bilmen imkansız. Dikkat etmişsin.', 'Tamam, bu akşam zaten kazandın.'])); }
    else if (c.hk.includes(hd)) { etki(-6, 'Hediyeyi sevmedi'); await de(1, sec(['Ah. Bu... ilginç bir seçim.', 'Teşekkürler. Bir yere koyarım herhalde.'])); }
    else if (G[1] >= 130 && c.gic.includes('A')) { etki(-3, 'Hediye fazla gösterişli kaçtı'); await de(1, 'Bu çok pahalı. Rahatsız oldum biraz.'); }
    else { etki(3, 'Kibar bir hediye'); await de(1, 'Çok naziksin, teşekkür ederim.'); }
  } else if (n === 1) await de(null, 'Eli boş geldin. Fark etti ama bir şey demedi.', 0);

  // turlar
  const konular = kar(KONU.map((k, i) => [k, i]).filter(x => !konu.includes(x[1]))).slice(0, 9), al = () => { const x = konular.pop(); konu.push(x[1]); return x[0]; };
  const tKonu = k => async () => cevap(await sor(doldur(k[0], c), kar(k.slice(1)).map(o => [doldur(o[0], c), o[1], o[2] && doldur(o[2], c)])));
  const genel = () => tKonu(al())();
  const hatirla = async () => {
    const [soru, al2] = sec([['En sevdiğim yemek neydi, hatırlıyor musun?', 'yemek'], ['Hangi müziği sevdiğimi söylemiştim?', 'muzik'], ['Beni en çok ne sinir eder, bil bakalım.', 'sinir'], ['Boş zamanımda ne yapıyordum, dinledin mi beni?', 'hobi']]);
    const yan = kar(KADRO.filter(x => x[al2] !== c[al2])).slice(0, 2).map(x => [x[al2], 0]), o = await sor(soru, kar([[c[al2], 1], ...yan]).map(x => [x[0], '', x[1], 0, 'Hatırla']));
    await de('ben', `Tabii ki: ${o[0]}.`); if (o[2]) { etki(6, 'Onu dikkatle dinlemişsin'); await de(1, 'Hatırladın! Çoğu insan ikinci gün unutuyor.'); } else { etki(-6, 'Onunla ilgili bir şeyi yanlış hatırladın'); await de(1, `O ben değilim. ${c[al2][0].toLocaleUpperCase('tr') + c[al2].slice(1)}, doğrusu bu.`); }
  };
  const icecek = async () => {
    const o = await sor('Garson geldi. Ne içiyorsun?', [['Bir kadeh şarap', '', 'a', 0, 'Alkollü'], ['Çifte viski, tek seferde', '', 'b', 0, 'Alkollü, iddialı'], ['Limonlu soda', '', 'c', 0, 'Alkolsüz']]);
    if (o[2] === 'a') { icki = 1; etki(c.alkol ? 2 : -2, c.alkol ? 'Kadehiniz uyumluydu' : 'O içmezken sen içtin'); await de(1, c.alkol ? 'Bana da aynısından. Şerefe.' : 'Ben su alayım. Sen iç, sorun değil.'); }
    else if (o[2] === 'b') { icki = 2; const iyi = c.sev.includes('C') || c.sev.includes('A'); etki(iyi ? 3 : -4, iyi ? 'Cesur sipariş onu güldürdü' : 'İçkiyi hızlı kaçırdın'); await de(1, iyi ? 'Vay, geceye böyle mi başlıyoruz?' : 'Biraz yavaş mı gitsen?'); }
    else { etki(c.alkol === 0 ? 5 : 1, c.alkol === 0 ? 'Ona eşlik edip içmedin' : 'Sade bir seçim'); await de(1, c.alkol === 0 ? 'Benim için mi içmedin? İnce davranış.' : 'Ayık mı kalıyorsun? Peki, saygı duydum.'); }
  };
  const sarhos = async () => { const o = await sor('Başın hafif dönüyor. Aklından geçen cümle ağzına geldi.', [['Söyle gitsin', '', 1, 0, 'Riskli'], ['Su iç, sus', '', 0, 0, 'Güvenli']], 0); if (!o[2]) { etki(1, 'Kendini topladın'); return de(null, 'Büyük bir bardak su. Dünya yerine oturdu.'); } const iyi = Math.random() < .45; await de('ben', iyi ? 'Senin gülüşün bu şehrin en güzel sesi.' : 'Eski sevgilim de tam burada otururdu.'); etki(iyi ? 5 : -8, iyi ? 'Çakırkeyif cümle tuttu' : 'Çakırkeyif pot kırdın'); await de(1, iyi ? 'Bunu yarın da söyle, ayıkken.' : 'Öyle mi. Güzel. Çok güzel.'); };
  const yuzlesme = async () => {
    const y = eskiYalan.shift(), o = await sor(`Geçen sefer ${y} söylemiştin. Bir arkadaşıma anlattım, inanmadı. Doğru muydu o?`, [['Hayır, uydurdum. Seni etkilemek istedim.', 'D', 'itiraf'], ['Tabii ki doğru, istersen kanıtlarım.', 'Y', 'devam'], ['Arkadaşın beni kıskanıyor.', 'K', 'saka']]);
    await de('ben', o[0]);
    if (o[2] === 'itiraf') { const d = c.sev.includes('D') ? 5 : c.gic.includes('Y') ? -3 : 1; etki(d, 'Yalanını itiraf ettin'); await de(1, d > 2 ? 'Bunu söylemen cesaret ister. Tamam, temiz sayfa.' : d < 0 ? 'Yalandan nefret ederim. Ama itiraf ettin, onu not ettim.' : 'Peki. Bir daha yapma.'); }
    else if (o[2] === 'devam') { if (Math.random() < c.sez * .15) { etki(-15, 'İkinci kez yalan söyledin ve yakalandın'); await de(1, 'Araştırdım. Yalan. Neden devam ediyorsun ki?'); } else { eskiYalan.push(y); etki(2, 'Yalanı sürdürdün'); await de(1, 'Peki. Sana inanmak istiyorum.'); } }
    else { const d = c.sev.includes('K') ? 3 : -3; etki(d, 'Yalanı şakayla geçiştirdin'); if (d < 0) eskiYalan.push(y); await de(1, d > 0 ? 'Hah! Kaçışa bak. Bu seferlik geçiyorum.' : 'Cevap vermedin ama. Fark ettim.'); }
  };
  const hesap = async () => {
    const ucr = M[1] < 60 ? 15 : 50, o = await sor(`Hesap geldi. Payına düşen ${ucr} coin, tamamı ${ucr * 2}.`, [['Tamamını ben alıyorum', 'R', ucr * 2], ['Bölüşelim', 'D', ucr], ['Cüzdanımı evde unuttum', 'Y', 0]].filter(x => x[2] <= S.coin), 0);
    S.coin -= o[2];
    if (!o[2]) { const y = S.coin >= ucr; etki(y ? -7 : -3, 'Hesabı ona ödettin'); return de(1, 'Tabii. Ben hallederim. Hallediyorum yani.'); }
    if (o[1] === 'R') { const d = c.gic.includes('R') || c.sev.includes('D') && !c.sev.includes('R') ? 1 : 4; etki(d, 'Hesabı sen ödedin'); return de(1, d > 2 ? 'Teşekkür ederim. Sonraki benden, itiraz yok.' : 'Gerek yoktu ama teşekkürler. Sonraki kesin benden.'); }
    const d = c.sev.includes('A') || c.sev.includes('R') ? 0 : 3; etki(d, 'Hesabı bölüştünüz'); return de(1, d ? 'Bölüşelim tabii. Böylesi daha rahat.' : 'Hı hı, bölüşelim.');
  };
  // eskiden veya hâlâ görüştüğün biri, karşındakinin arkadaşıysa
  const ortak = async () => {
    const e = bag2(c.id), E = ID[e.id], aktif = !e.t; const o = await sor(`${E.ad} benim arkadaşım. Seni anlattı. ${e.t === 'kotu' ? 'Pek güzel şeyler değildi.' : e.t === 'iyi' ? 'İyi ayrıldığınızı söyledi.' : aktif ? 'Hâlâ görüşüyormuşsunuz?' : 'Çok detay vermedi.'}`, [[aktif ? 'Evet, görüşüyoruz. Henüz kimseye söz vermedim.' : 'Doğru. Benim de hatalarım vardı.', 'D'], ['Yanlış kişiyi anlatmış olmalı.', 'Y', `${ilk(E)} ile hiçbir şey yaşamadığını`], ['Kesin en iyi kısımları atlamıştır.', 'K'], ['Sen ne duydun? Senin fikrini merak ederim.', 'N']]);
    if (o[1] === 'Y') { await de('ben', o[0]); etki(-8, `${ilk(E)} hakkında yalan söyledin, o zaten biliyordu`); return de(1, 'Fotoğrafınızı gösterdi. Hadi ama.'); } if (e.t === 'kotu') etki(-3, `${ilk(E)} senin hakkında konuşmuş`); else if (e.t === 'iyi') etki(3, `${ilk(E)} seni övmüş`); return cevap(o);
  };
  const baskin = async () => {
    const l = [...S.rehber.filter(x => x !== r && !birlikte(x)), ...S.gecmis.filter(x => x.d > 0)]; if (!l.length) return genel(); const e = sec(l), E = ID[e.id], aktif = !e.t;
    await de(null, `Kapı açıldı. ${E.ad} içeri girdi ve seni gördü. Masaya doğru geliyor.`); sn.degis(E);
    await de(1, aktif ? 'Hani bu akşam evdeydin? Ne güzel evmiş.' : e.t === 'kotu' ? 'Vay. Beni tek kelime etmeden silen insan. Yeni kurban mı?' : 'Merhaba. Rahatsız etmeyeyim, bir selam vereyim dedim.', aktif || e.t === 'kotu' ? 2 : 0);
    const o = await sor('Beni tanıştırmayacak mısın?', [[aktif ? 'Haklısın. İkinize de açık olmalıydım.' : 'Haklısın, özür borçluyum sana.', 'D'], ['Bir iş arkadaşım, önemli değil.', 'Y', `${ilk(E)} sadece iş arkadaşın olduğunu`], ['Yemek üç kişilik değil, üzgünüm.', 'C']]); await de('ben', o[0]);
    if (o[1] === 'D') { if (aktif) oyna(e, -8); else if (e.t === 'kotu') e.t = 'notr'; await de(1, aktif ? 'En azından dürüstsün. Sonra konuşuruz.' : 'Bunu duymak iyi geldi. İyi akşamlar.', 0); } else if (o[1] === 'Y') { if (aktif) oyna(e, -18); await de(1, 'İş arkadaşı mı? Peki.', 2); } else { if (aktif) oyna(e, -14); else e.t = 'kotu'; await de(1, 'Hiç değişmemişsin.', 2); }
    sn.degis(c); const y = o[1] === 'Y' && Math.random() < .3 + c.sez * .1; if (o[1] === 'Y' && !y) yeniYalan.push(o[2]);
    etki(y ? -9 : o[1] === 'D' ? (c.sev.includes('D') || c.sev.includes('N') ? 4 : -1) : o[1] === 'C' && c.sev.includes('C') ? 3 : -3, y ? `${ilk(E)} yalanını ele verdi` : `${ilk(E)} masanıza geldi`); return de(1, y ? 'İş arkadaşı öyle bakmaz. Aptal değilim.' : o[1] === 'D' ? 'Bunu iyi idare ettin.' : 'Bu biraz garipti. Neyse.');
  };
  const akt = async () => {
    const A = AKT[mk]; await de(null, `${A[0]}. ${A[1]}`); if (!sn.canli()) return new Promise(() => { }); sn.sh.innerHTML = '<div class="kart" style="display:grid;gap:12px" id="ib"></div>'; const k = await ibre($('#ib'), 88), i = k === 1 ? 2 : k > .5 ? 3 : 4;
    const kom = c.sev.includes('K') || c.sev.includes('M'); await de(null, A[i]); etki(k === 1 ? 6 : k > .5 ? 2 : kom ? 3 : -2, `${A[0]}: ${k === 1 ? 'kusursuz' : k > .5 ? 'idare eder' : 'rezil oldun'}`); return de(1, k === 1 ? 'Bunu nerede öğrendin sen?' : k > .5 ? 'Fena değil, fena değil.' : kom ? 'Gülmekten karnım ağrıdı. Bir daha!' : 'Neyse, katılmak önemli.');
  };
  const orta = kar([n === 1 ? tKonu(sec(IS_KONU)) : hatirla, r.mekan.includes(mk) ? genel : tKonu(MEKAN_KONU[mk]), n % 2 ? tKonu(sec(HOBI_KONU)) : genel, ...(M[2] || AKT[mk] ? [] : [genel])]);
  const akis = [genel, ...(M[2] ? [icecek] : []), ...orta, ...(AKT[mk] ? [akt] : [])]; if (eskiYalan.length && Math.random() < .8) akis.splice(2, 0, yuzlesme);
  if (n === 1 && bag2(c.id)) akis.splice(1, 0, ortak); else if (S.rehber.length + S.gecmis.length > 1 && Math.random() < .25) akis.splice(2, 0, baskin);
  for (const f of akis) { await f(); if (icki === 2 && Math.random() < .4) { icki = 0; await sarhos(); } if (puan <= 0) break; }
  if (puan > 0) await hesap();
  if (!sn.canli()) return;

  // veda
  const fark = puan - bas, tamam = !sv && puan >= esik(c);
  await de(1, puan <= 0 ? 'Bu yürümeyecek. Kendine iyi bak, olur mu?' : sec(tamam || fark > 22 ? VEDA.iyi : fark > 6 ? VEDA.orta : VEDA.kotu), tamam || fark > 22 ? 1 : fark > 6 ? 0 : 2);
  if (!sn.canli()) return;
  r[sv ? 'bag' : 'puan'] = puan; if (hd && S.canta[hd]) S.canta[hd]--;
  Object.assign(r, { date: n, ara: 0, konu, yalan: [...eskiYalan, ...yeniYalan], hediye: hd ? [...r.hediye, hd] : r.hediye, mekan: [...r.mekan, mk] }); S.bekleyen = 0; S.dateGun = S.gun; S.saat = 2; yor(30);
  if (baska) S.yakalan = { id: baska.id, diger: c.id, p: arkadas(baska.id, c.id) ? .7 : .35 }; kaydet();
  const red = puan <= 0 || (!sv && n > 1 && fark < -8), en = ozet.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])).slice(0, 5); cal(tamam ? 'buyuk' : fark > 0 ? 'iyi' : 'kotu');
  const d = katman(`<h2 style="font-size:29px">${red ? 'Bu iş olmadı' : tamam ? `${ilk(c)} etkilendi` : fark > 6 ? 'İyi gitti' : 'Biraz soğuk geçti'}</h2><p>${sv ? `Bağınız ${bas} iken ${puan} oldu.` : `Kıvılcım ${bas} iken ${puan} oldu. Etkilenmesi için ${esik(c)} gerekiyor.`}</p><ul class="liste">${en.map(([p, t]) => `<li class="sira"><b class="${p > 0 ? 'arti' : 'eksi'}" style="flex:none;width:42px;font:800 20px/1.2 var(--bas)">${p > 0 ? '+' : ''}${p}</b><span>${t}</span></li>`).join('')}</ul><button class="btn" id="son">${tamam && !r.davetli ? 'Bir şey söylemek istiyor' : 'Eve dön'}</button>`);
  d.replaceWith(d.cloneNode(true)); bag('#son', () => {
    if (red) { kapat(r.id, sv ? 'Seni terk etti' : 'Seni bir daha aramadı', 'notr'); return ev(`${ilk(c)} mesajlarına cevap vermiyor. Olur böyle şeyler. Sıradaki.`); }
    if (tamam && !r.davetli) return davet(r); if (sv) return ev(`${ilk(c)} ile güzel bir akşamdı.`); ev();
    secenek(`${ilk(c)} ile devam mı?`, tamam ? 'Etkilendi. Telefondan sevgililik teklif edebilirsin.' : `Etkilenmesine ${esik(c) - puan} puan var.`, [['Devam edeceğim', null, '', `Sıradaki ${n + 1}. buluşma`], ['Yenisine bakacağım', () => { kapat(r.id, 'Devam etmedin', 'notr'); ev('Defter kapandı. Yarın telefonda yeni bir eşleşme seni bekliyor.'); }, 'krem'], ['İkisi de', () => ev(`${ilk(c)} rehberde kalsın, sen yine de bakınabilirsin. Herkes birbirini tanıyor, unutma.`), 'krem']]);
  });
}
// ---------- çevre hikayeleri ----------
try { KOL = JSON.parse(localStorage.getItem('kivilcim-kol') || '{}'); } catch (e) { }
const kolSay = () => Object.values(KOL).reduce((a, x) => a + Object.keys(x).length, 0), kolTop = HIKAYE.reduce((a, h) => a + h.son.length, 0);
const hikNo = id => GRUP.findIndex(g => g.u.includes(id));
function hikayeSec() { // görüştüğün birinin çevresinde sırası gelmiş bölüm
  const l = S.rehber.filter(r => r.date > 0 || birlikte(r)).map(r => ({ r, g: hikNo(r.id) })).filter(x => { const h = S.hik[x.g]; return !h || (!h.bitti && S.gun - h.gun >= 2); });
  return l.find(x => S.hik[x.g]) || (l.length ? sec(l) : null);
}
function hikRol(h, g, r) { const bos = () => GRUP[g].u.find(i => i !== r.id && i !== S.ben && i !== h.a && i !== h.b); for (const k of ['a', 'b']) if (!h[k] || h[k] === r.id || h[k] === S.ben) h[k] = bos(); }
async function hikayeOyna({ r, g }) {
  const H = HIKAYE[g], h = S.hik[g] || (S.hik[g] = { n: 0, f: [], gun: 0 }); hikRol(h, g, r); const B = H.b[h.n], K = { a: ID[h.a], b: ID[h.b], r: ID[r.id] };
  const yaz = t => { const s = t.replace(/\{([abr])\}/g, (_, k) => ilk(K[k])); return s; }, gor = x => !x.ger || h.f.includes(x.ger);
  tur++; const t0 = tur; await new Promise(coz => { const p = document.createElement('button'); p.className = 'gece'; p.innerHTML = `<span>${H.ad}<small>Bölüm ${h.n + 1}. ${GRUP[g].ad}</small></span>`; app.append(p); p.addEventListener('click', () => { p.remove(); coz(); }); }); if (tur !== t0) return;
  const kon = B.k.find(x => x.kim !== '0'); let su = kon ? kon.kim : B.s[0]; const sn = sahneKur(K[su], B.y === 6 ? evBg() : B.y, false), { de, sor } = sn; $('#ay').addEventListener('click', () => ayarlar(true));
  const don = k => { if (k !== su) { su = k; sn.degis(K[k]); } };
  for (const x of B.k.filter(gor)) { if (x.kim === '0') await de(null, yaz(x.m)); else { don(x.kim); await de(1, yaz(x.m), x.yuz); } }
  don(B.s[0]); const o = await sor(yaz(B.s[1]), B.o.filter(x => gor(x) && x.coin <= S.coin).map(x => [yaz(x.m) + (x.coin ? ` (${x.coin} coin)` : ''), x.t, x])), X = o[2]; await de('ben', yaz(X.m)); if (!sn.canli()) return;
  const c = K.r, d = X.p + (c.sev.includes(X.t) ? 2 : c.gic.includes(X.t) ? -2 : 0); S.coin -= X.coin; oyna(r, d); r.ara = 0; if (X.f) h.f.push(X.f); h.n++; h.gun = S.gun; artiYaz(d); cal(d > 0 ? 'iyi' : 'kotu'); sn.yuz(d > 0 ? 1 : 2, d > 0 ? 'zip' : 'sars'); kaydet();
  await de(null, yaz(X.r)); if (!sn.canli()) return;
  const gitti = deger(r) <= 0; if (gitti) kapat(r.id, birlikte(r) ? 'Seni terk etti' : 'Seni sildi', 'notr'); const puan = gitti ? `${ilk(c)} ile aranız bitti.` : `${ilk(c)} ile ${birlikte(r) ? 'bağın' : 'kıvılcımın'} ${deger(r)}.`;
  if (h.n < H.b.length) return gez('ev', null, `Bölüm sonu. Hikaye birkaç gün sonra devam edecek. ${puan}`);
  const si = H.son.indexOf(X.son), yeni = !(KOL[g] && KOL[g][si]); h.bitti = X.son; (KOL[g] = KOL[g] || {})[si] = 1; try { localStorage.setItem('kivilcim-kol', JSON.stringify(KOL)); } catch (e) { } bulutaYaz();
  if (yeni) S.coin += 80; GRUP[g].u.forEach(i => S.bilgi[i] = 1); S.gecmis.forEach(x => { if (hikNo(x.id) === g && x.t === 'kotu') x.t = 'notr'; }); kaydet(); cal('buyuk'); gez('ev');
  secenek(X.son, `${H.ad} hikayesi bitti. ${Object.keys(KOL[g]).length}/${H.son.length} sonu buldun.${yeni ? ' Yeni son için 80 coin kazandın.' : ''} ${GRUP[g].ad} artık sana açık, hepsinin sevdiği yerleri öğrendin. ${puan}`, [['Güzeldi'], ['Bütün hikayeler', hikayeler, 'krem']]);
}
function hikayeler() {
  katman(`<h2 style="font-size:28px">Hikayeler</h2><p>${kolTop} sondan ${kolSay()} tanesini buldun. Bir çevreden biriyle görüşmeye başlayınca o çevrenin hikayesi açılır. Yeni oyunda farklı seçimler yap, başka sonlar çıksın.</p><ul class="liste">${HIKAYE.map((H, g) => { const k = KOL[g] || {}, h = S && S.hik[g], ac = h || Object.keys(k).length; return `<li class="hikkart"><b>${ac ? H.ad : 'Henüz açılmadı'}</b><small class="soluk">${GRUP[g].ad}${h && !h.bitti ? `, bölüm ${h.n + 1} sırada` : ''}</small><span>${H.son.map((s, i) => `<i class="${k[i] ? 'var' : ''}">${k[i] ? s : 'Bulunmadı'}</i>`).join('')}</span></li>`; }).join('')}</ul><button class="btn" data-kapat>Kapat</button>`);
}

// ---------- sokakta karşılaşma ----------
async function karsilas(c) {
  const r = rel(c.id), e = eskisi(c.id), yer = S.yer, geri = m => gez(yer, null, m);
  if (r && r.asama === 'ev') return secenek(ilk(c), 'Evde, keyfi yerinde görünüyor.', [['Birlikte vakit geçir', () => r.vakit === S.gun ? bilgiVer('Bugün zaten birlikteydiniz', 'Biraz da özlesin.') : S.enerji < 20 ? yorgun() : hafta(r)], ['Sarıl', () => { if (r.sarGun === S.gun) return bilgiVer('Sıkı sıkı', 'Bugün üçüncü sarılma. Yine de güzel.'); r.sarGun = S.gun; r.ara = 0; oyna(r, 1); cal('iyi'); gez('ev', null, `${ilk(c)} başını omzuna koydu. Bağınız ${r.bag}.`); }, 'sari'], ['Kapat', null, 'krem']]);
  if (S.konusulan.includes(c.id)) return bilgiVer(c.ad, 'Bugün zaten konuştunuz.'); S.konusulan.push(c.id);
  const sn = sahneKur(c, yer === 'ofis' ? 2 : 9, false), { de, sor } = sn; $('#ay').addEventListener('click', () => ayarlar(true));
  if (r) { await de(1, r.ara > 2 ? 'Aradığın yok, sorduğun yok.' : 'Seni burada görmek ne güzel!', r.ara > 2 ? 2 : 1); const o = await sor('Bir yere mi yetişiyorsun?', [['Hayır, biraz yürüyelim.', 'N'], ['Aklımdaydın, gerçekten.', 'R'], ['Maalesef, kaçmam lazım.', 'D']]); const d = c.gic.includes(o[1]) ? -2 : c.sev.includes(o[1]) ? 4 : 2; oyna(r, d); r.ara = 0; artiYaz(d); await de(1, sec(TEPKI[o[1]][d > 3 ? 'i' : d < 0 ? 'k' : 'n']), d > 0 ? 1 : 2); return sn.canli() && geri(`${ilk(c)} ile ayaküstü konuştun.`); }
  if (e) {
    await de(1, e.t === 'kotu' ? 'Sen. Kaldırım değiştirecektim, geç kaldım.' : 'Aa. Nasılsın? Garip ama iyi geldi seni görmek.', e.t === 'kotu' ? 2 : 0);
    const o = await sor('Ne diyeceksin?', [['Sana haksızlık ettim, özür dilerim.', 'D'], ['Bir kahve? Belki yeniden...', 'R'], ['İyi günler.', '', 0, 0, 'Uzaklaş']], 0); if (!o[1]) return geri('Yürüyüp gittin. Arkana bakmadın. Neredeyse.');
    if (o[1] === 'D') { e.t = 'iyi'; await de(1, 'Bunu duymaya ihtiyacım varmış. Teşekkür ederim.', 1); return geri(`${ilk(c)} ile barıştın. Arkadaşları da seni affedebilir.`); }
    if (e.t !== 'kotu' && Math.random() < .55 && S.rehber.length < 4) { S.gecmis = S.gecmis.filter(x => x !== e); yeniRel(c.id, 30); await de(1, 'Bir kahve. Sadece kahve.', 1); return geri(`${ilk(c)} yeniden rehberinde.`); } await de(1, 'Hayır. O kapıyı kapattım.', 2); return geri('Bazı kapılar kapanınca kilitleniyor.');
  }
  const dost = S.rehber.filter(x => arkadas(x.id, c.id))[0]; if (dost) {
    const D = ID[dost.id]; await de(1, `Seni tanıyorum. ${ilk(D)} senden bahsediyor.`, 0);
    const o = await sor('Hayırdır?', [[`${ilk(D)} en çok nereleri sever?`, 'N', 'yer'], [`Hakkımda ne diyor?`, 'D', 'laf'], ...(uyar(ID[S.ben], c) && S.rehber.length < 4 ? [['Sen daha ilginç görünüyorsun.', 'F', 'flort']] : [])]);
    if (o[2] === 'yer') { S.bilgi[D.id] = 1; await de(1, `${D.mk.map(x => MEKAN[x][0]).join(', ')}. Benden duymadın.`, 1); return geri(`${ilk(D)} hakkında yeni bir şey öğrendin. Dosyasına işlendi.`); }
    if (o[2] === 'laf') { const v = deger(dost); await de(1, dost.yalan.length ? 'Anlattıklarının bazıları tutmuyormuş. Dikkatli ol.' : v > 60 ? 'Telefonuna bakıp gülümsüyor. Ben söylemedim.' : v > 30 ? 'Kararsız. Ama umudu var.' : 'Pek bir şey demiyor. Bu da bir cevap.', 0); return geri(`${ilk(D)} için kıvılcım şu an ${v}.`); }
    const kab = Math.random() < .4; await de(1, kab ? 'Bu çok yanlış. Numaram burada.' : `${ilk(D)} benim arkadaşım. Bunu duyacak.`, kab ? 1 : 2); if (kab) yeniRel(c.id, 25); else { oyna(dost, -10); S.yakalan = null; } return geri(kab ? `${ilk(c)} rehberine girdi. ${ilk(D)} duyarsa kıyamet kopar.` : `${ilk(D)} ile aran 10 puan soğudu.`);
  }
  return tanisma(c, 0, sn);
}
async function tanisma(c, art, sn) {
  const yer = S.yer, geri = m => gez(yer, null, m); if (!sn) { sn = sahneKur(c, 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); await sn.de(null, `Bankta ${c.ad} oturuyor. Göz göze geldiniz.`); } const { de, sor } = sn;
  await de(1, c.soz, 0); const uy = uyar(ID[S.ben], c) && S.rehber.length < 4;
  const o = await sor('Tanışıyor muyuz?', [['Henüz değil. Ben de bunu düzeltmek istiyordum.', 'F'], ['Hayır, ama yüzün güven verdi.', 'N'], ['Ben ünlüyüm, ondan tanıdık geliyorum.', 'A']]); const iyi = c.sev.includes(o[1]), kot = c.gic.includes(o[1]);
  if (!uy) { await de(1, kot ? 'Hı hı. İyi günler.' : `Memnun oldum. Ben ${ilk(c)}, ${c.is.toLocaleLowerCase('tr')}.`, kot ? 2 : 0); return geri(`${c.ad} ile tanıştın. ${GRUBU[c.id].ad} çevresinden. ${uyar(ID[S.ben], c) ? 'Rehberin dolu olduğu için numara istemedin.' : 'Arkadaş olabilirsiniz.'}`); }
  if (iyi || (!kot && Math.random() < (esyaVar('kopek') ? .75 : .55))) { yeniRel(c.id, (iyi ? 20 : 14) + art); await de(1, sec(TEPKI[o[1]].i), 1); return geri(`${c.ad} numarasını verdi. Kıvılcım ${rel(c.id).puan} ile başlıyor.`); }
  await de(1, sec(TEPKI[o[1]].k), 2); geri(`${ilk(c)} numarasını vermedi. Olur böyle.`);
}

// ---------- eve davet ----------
async function davet(r) {
  const c = ID[r.id], sn = sahneKur(c, 7, false), { de, sor } = sn; $('#ay').addEventListener('click', () => ayarlar(true)); r.davetli = 1; kaydet();
  const o = await sor('Bu akşam bitmesin. Bana gelmek ister misin?', [['Çok isterim.', '', 1], ['Aklım sende ama acele etmeyelim.', '', 0]]);
  if (!o[2]) { await de(1, c.sev.includes('N') || c.sev.includes('D') || c.gic.includes('F') ? 'Bunu söylemen seni daha da çekici yaptı.' : 'Peki. Ama aklım sende kalacak.', 1); oyna(r, 4); }
  else {
    await de(null, `${ilk(c)} kapıyı açtı. İçeride ${c.muzik} çalıyor, mumlar yanıyor.`, 0);
    const p = await sor('Rahatına bak. Ne yapalım?', [['Biraz daha konuşalım, seni dinlemek güzel.', 'N'], ['Müziği aç, dans edelim.', 'C'], ['Yanına otursam olur mu?', 'F']]); oyna(r, c.sev.includes(p[1]) ? 7 : 3);
    await de(1, { N: 'Kimseye anlatmadığım bir şey var. Sana anlatabilirim sanırım.', C: 'Ayaklarıma basarsan bozuşuruz.', F: 'Olur. Biraz daha yakın da olur.' }[p[1]], 1);
    const k = await sor('Şu an seni öpmek istiyorum. Sen de ister misin?', [['Evet.', '', 1], ['Bu gece sadece sarılalım.', '', 0]]); await de(1, k[2] ? 'Gel buraya.' : 'O da çok güzel. Battaniyeyi getireyim.', 1); if (!sn.canli()) return;
    await new Promise(x => { const g = document.createElement('button'); g.className = 'gece'; g.textContent = k[2] ? 'Işıklar söndü. Gerisi ikinizin arasında kaldı.' : 'Omzunda uyuyakaldın. Uzun zamandır ilk defa bu kadar derin.'; app.append(g); g.addEventListener('click', () => { g.remove(); x(); }); });
    await de(null, `Sabaha karşı. Kahve kokusu. ${ilk(c)} iki fincanla geldi.`, 0);
  }
  const sv = sevgili(), s = await sor('Peki biz şimdi neyiz?', [['Bunu sana özel bir anda sormak istiyorum.', 'R', 1], ['Adını koymasak olur mu?', 'D', 2], ['Güzeldi ama ilişki istemiyorum.', 'D', 0]]); if (!sn.canli()) return;
  if (!s[2]) { await de(1, 'Dürüst olduğun için sağ ol. Yine de acıttı.', 2); kapat(r.id, 'Etkiledin ama ilişki istemedin', 'iyi'); return ev(`${ilk(c)} ile yollarınız ayrıldı.`); }
  await de(1, s[2] === 1 ? 'Bekliyorum o zaman. Çok bekletme.' : 'Bir süre olur. Ama sonsuza kadar değil.', s[2] === 1 ? 1 : 0); oyna(r, s[2] === 1 ? 3 : -4);
  ev(sv ? `${ilk(c)} teklif bekliyor ama senin zaten bir sevgilin var. İşler karışacak.` : `Telefondan ${ilk(c)} için sevgililik teklifi hazırlayabilirsin.`);
}

// ---------- teklif ----------
function teklif(r, m = null, t = null, kay = 0) {
  const c = ID[r.id], T = t === null ? null : TEKLIF[t], tut = (m ? MEKAN[m][1] : 0) + (T ? T[2] : 0), kal = S.coin - tut;
  let s = .3 + (r.puan - esik(c)) / 50 - r.yalan.length * .07; if (T) s += c.sev.includes(T[1]) ? .35 : c.gic.includes(T[1]) ? -.35 : .1; if (m) s += c.mk.includes(m) ? .2 : MEKAN[m][2] && !c.alkol ? -.3 : .05; s = sinir(s, .05, .97);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:23px">Sevgililik teklifi</h2><div class="bos"></div><span class="hap">${COIN}${kal}</span></div><div class="kaydir" id="hz" style="flex:1;padding:0 14px 118px;display:grid;gap:10px;align-content:start"><button class="sec" id="ds">${minik(c)}<span><b>${c.ad}</b><small>Kıvılcım ${r.puan}, eşik ${esik(c)}${r.yalan.length ? `. ${r.yalan.length} yalan içini kemiriyor` : ''}</small><small style="color:var(--ates2)">Dosyayı tekrar oku</small></span></button>
  <h3 style="font-size:22px">Nasıl soracaksın?</h3>${TEKLIF.map((x, i) => `<button class="sec" data-t="${i}" aria-pressed="${i === t}" ${i !== t && x[2] - (T ? T[2] : 0) > kal ? 'disabled' : ''} style="padding:12px"><span><b>${x[0]}</b><small>“${x[3]}”</small></span>${x[2] ? `<span class="fiyat">${COIN} ${x[2]}</span>` : ''}</button>`).join('')}
  <h3 style="font-size:22px">Nerede?</h3>${Object.entries(MEKAN).map(([k, v]) => `<button class="sec" data-m="${k}" aria-pressed="${k === m}" ${k !== m && v[1] - (m ? MEKAN[m][1] : 0) > kal ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${S.bilgi[c.id] && c.mk.includes(k) ? '<span class="arti">Bayıldığı yer. </span>' : ''}${v[2] ? 'Alkollü' : 'Alkolsüz'}</small></span><span class="fiyat">${COIN} ${v[1]}</span></button>`).join('')}</div>
  <div class="sabit"><button class="btn" id="ok" ${m && T ? '' : 'disabled'}>${m && T ? `Teklif et<small>Şansın ${s > .75 ? 'çok yüksek' : s > .5 ? 'iyi' : s > .3 ? 'yarı yarıya' : 'düşük'}</small>` : 'Nasıl ve nerede, seç'}</button></div>`, 'duz');
  const H = $('#hz'); H.scrollTop = kay; bag('#g', () => gez(S.yer)); bag('#ds', () => katman(`${dosya(c)}<button class="btn" data-kapat>Kapat</button>`)); bag('[data-m]', b => teklif(r, b.dataset.m === m ? null : b.dataset.m, t, H.scrollTop)); bag('[data-t]', b => teklif(r, m, +b.dataset.t === t ? null : +b.dataset.t, H.scrollTop));
  bag('#ok', async () => {
    S.coin -= tut; S.saat = 2; S.dateGun = S.gun; r.ara = 0; const ol = Math.random() < s; kaydet(); const sn = sahneKur(c, MEKAN[m][3], false), { de } = sn; $('#ay').addEventListener('click', () => ayarlar(true));
    await de(null, `${MEKAN[m][0]}. Avuçların terliyor. ${ilk(c)} bir şey olduğunu anladı.`); await de(1, 'Neden öyle bakıyorsun?', 0); await de('ben', T[3]); await de(null, 'Bir saniye. İki saniye. Şehir sustu.');
    if (ol) { await de(1, sec(['Evet. Tabii ki evet. Neden bu kadar bekledin?', 'Bunu kafamda kaç kere prova ettim biliyor musun? Evet.', 'Evet. Şimdi sarıl bana, herkes bakıyor.']), 1); if (!sn.canli()) return; r.asama = 'sevgili'; r.svGun = S.gun; r.bag = Math.round(48 + s * 18); r.hafta = 0; S.coin += 100; S.gecmis = S.gecmis.filter(x => x.id !== r.id); cal('buyuk'); const d = S.rehber.filter(x => x !== r); ev(`${ilk(c)} artık sevgilin. 100 coin hediye geldi.${d.length ? ` Rehberinde hâlâ ${d.map(x => ilk(ID[x.id])).join(', ')} var. Ne yapacaksın?` : ''}`); }
    else { await de(1, r.yalan.length ? 'Sana güvenmek istiyorum ama bazı şeyler yerine oturmuyor.' : sec(['Seni seviyorum ama hazır değilim. Bana biraz zaman ver.', 'Çok güzel sordun. Ama şimdi değil.']), 2); if (!sn.canli()) return; oyna(r, -10); ev(`Cevap "henüz değil" oldu. Kıvılcım ${r.puan}. Birkaç buluşma sonra yeniden sorabilirsin.`); }
  });
}
async function tasin(r) {
  const c = ID[r.id], sn = sahneKur(c, 7, false), { de, sor } = sn; $('#ay').addEventListener('click', () => ayarlar(true)); await de('ben', 'Diş fırçan zaten bende. Gerisi de gelsin mi?');
  const o = await sor('Aynı ev, aynı mutfak, aynı banyo. Emin misin?', [['Eminim. Rafların yarısını boşalttım.', 'N'], ['Korkuyorum ama evet.', 'D'], ['Kirayı bölüşürüz işte.', 'K']]); const d = c.sev.includes(o[1]) ? 5 : c.gic.includes(o[1]) ? -8 : 2; oyna(r, d); artiYaz(d);
  if (r.bag >= 70) { await de(1, 'Tamam. Cumartesi koli bulalım.', 1); if (!sn.canli()) return; r.asama = 'ev'; r.tasGun = S.gun; cal('buyuk'); ev(`${ilk(c)} taşındı. Artık evde onu görebilirsin. Kira paylaşımı her sabah 25 coin getirir.`); } else { await de(1, 'Böyle söyleyince içimden gelmedi. Biraz bekleyelim.', 2); if (sn.canli()) ev(`Taşınma ertelendi. Bağınız ${r.bag}.`); }
}
function evlen(r) {
  const c = ID[r.id]; secenek('Yüzük', `${ilk(c)} için yüzük 400 coin. Sende ${S.coin} var.`, [['Yüzüğü al ve sor', async () => { S.coin -= 400; const sn = sahneKur(c, 5, false), { de, sor } = sn; await de(null, 'Gün batıyor. Diz çöktün. Bir martı da izliyor.'); await de('ben', `${ilk(c)}, bir ömür benimle misin?`); if (r.yalan.length && Math.random() < .5) { await de(1, `Bir şey sormam lazım. ${r.yalan[0]} söylemiştin. Doğru muydu?`, 0); const o = await sor('Evet demeden önce bilmek istiyorum.', [['Hayır. Uydurmuştum. Başka da yok.', 'D'], ['Tabii ki doğruydu.', 'Y']]); r.yalan = []; if (o[1] === 'Y') { oyna(r, -25); await de(1, 'Doğru değildi. Biliyordum. Yüzüğü kaldır.', 2); return sn.canli() && ev(`Cevap hayır oldu. Bağınız ${r.bag}.`); } } await de(1, 'Evet. Bin kere evet.', 1); if (sn.canli()) son(r); }, '', '', S.coin < 400], ['Henüz değil', null, 'krem']]);
}

// ---------- sevgililik: birlikte vakit ----------
async function hafta(r) {
  const c = ID[r.id], sn = sahneKur(c, r.asama === 'ev' ? evBg() : 7, false), { de, sor, yuz } = sn; $('#ay').addEventListener('click', () => ayarlar(true)); r.vakit = S.gun; r.ara = 0; yor(20);
  if (r.olay.length >= OLAY.length) r.olay = []; const i = sec(OLAY.map((_, i) => i).filter(i => !r.olay.includes(i))), O = OLAY[i], yk = r.yalan.length && Math.random() < .25; let d;
  if (yk) { const y = r.yalan[0]; await de(null, `${ilk(c)} elinde telefonla karşına oturdu.`, 2); const o = await sor(`İlk günlerde ${y} söylemiştin. Doğru değilmiş. Neden?`, [['Seni kaybetmekten korktum. Özür dilerim.', 'D', -4], ['Yanlış anlamışsın.', 'Y', -16]]); await de('ben', o[0]); d = o[2]; r.yalan.shift(); }
  else { const o = await sor(doldur(O[0], c), O.slice(1).filter(x => x[3] <= S.coin).map(x => [doldur(x[0], c) + (x[3] ? ` (${x[3]} coin)` : ''), x[1], x[2], x[3]]), 0); d = o[2] + (c.sev.includes(o[1]) ? 4 : c.gic.includes(o[1]) ? -5 : 0); S.coin -= o[3]; if (o[1] === 'Y') { if (Math.random() < c.sez * .1) d = -12; else r.yalan.push('o gece doğruyu anlattığını'); } r.olay.push(i); }
  if (!sn.canli()) return; if (d > 0) d += vakitBonus(); oyna(r, d); r.hafta++; kaydet(); artiYaz(d); cal(d > 0 ? 'iyi' : 'kotu'); yuz(d > 0 ? 1 : 2, d > 0 ? 'zip' : 'sars');
  await de(1, d > 6 ? 'Seninle her şey daha kolay.' : d > 0 ? 'İyi ki varsın.' : d > -6 ? 'Hm. Neyse, boş ver.' : 'Bunu unutmayacağım.'); if (!sn.canli()) return;
  if (r.bag <= 0) { await de(1, 'Çok denedim. Artık yapamıyorum.', 2); await de(null, 'Kapı usulca kapandı.'); kapat(r.id, 'Seni terk etti', 'kotu'); return ev(`${ilk(c)} gitti. Rafta iki fincan kaldı. Zaman geçecek, sonra sıradaki date gelecek.`); }
  ev(`Bağınız ${r.bag}. ${r.asama === 'sevgili' ? (tasinir(r) ? 'Telefondan birlikte yaşamayı teklif edebilirsin.' : 'Birlikte yaşamak için 75 bağ ve en az 5 gün sevgililik gerekiyor.') : evlenir(r) ? 'Evlilik teklifi zamanı gelmiş olabilir.' : 'Evlilik için 95 bağ ve aynı evde en az 7 gün gerekiyor.'}`);
}

// ---------- entrikalar: her sabah birinin çıkma ihtimali var ----------
const herkes = f => S.rehber.filter(f || (() => true));
const ENT = {
  santaj: { mesaj: 1, kur() { const r = sec(herkes(x => x.yalan.length)); if (!r) return; return { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)) }; }, ok: x => rel(x.r) && rel(x.r).yalan.length,
    async oyna(x, { de, sor }) { const r = rel(x.r), R = ID[x.r]; await de(1, `${ilk(R)} arkadaşım. Ona söylediğin yalanı biliyorum.`, 2); const o = await sor('Seksen coin, ben de unutayım. Yoksa bu akşam anlatırım.', [['Al, 80 coin. Bu burada kapansın.', '', 'ode', 0, 'Öde'], ['Anlat. Umurumda değil.', 'C', 'anlat'], ['Gerek yok, önce ben itiraf edeceğim.', 'D', 'itiraf']].filter(y => y[2] !== 'ode' || S.coin >= 80)); const y = r.yalan.shift(); if (o[2] === 'ode') { S.coin -= 80; await de(1, 'Akıllıca. Ben seni hiç görmedim.', 0); return 'Sustu. Şimdilik. 80 coin gitti.'; } if (o[2] === 'anlat') { oyna(r, -14); return `${ilk(R)} öğrendi: ${y} söylemiştin ama doğru değildi. 14 puan kaybettin.`; } const d = R.sev.includes('D') ? 4 : -4; oyna(r, d); await de(1, 'Vay. Bunu beklemiyordum. Peki.', 0); return `${ilk(R)} itirafını dinledi. ${d > 0 ? 'Cesaretine saygı duydu.' : 'Biraz kırıldı ama kaldı.'}`; } },
  eski: { mesaj: 1, kur() { const e = sec(S.gecmis.filter(x => x.t !== 'kotu' && x.d > 0 && !x.n.includes('evet'))); return e && { r: e.id, f: e.id }; }, ok: x => eskisi(x.r) && !rel(x.r),
    async oyna(x, { de, sor }) { const sv = sevgili(), E = ID[x.r]; await de(1, 'Bunu yazmamam lazım ama. Seni unutamadım.', 0); const o = await sor('Bir şans daha versek?', [['Buluşalım.', 'R', 1], ['O sayfa kapandı. Kendine iyi bak.', 'D', 0], ...(sv ? [[`Mesajı ${ilk(ID[sv.id])} ile paylaş`, 'N', 2]] : [])].filter(y => y[2] !== 1 || S.rehber.length < 4)); if (o[2] === 1) { S.gecmis = S.gecmis.filter(y => y.id !== x.r); yeniRel(x.r, 42); await de(1, 'Bu sefer farklı olacak. Olacak, değil mi?', 1); return `${ilk(E)} geri döndü. Kıvılcım 42.${sv ? ` ${ilk(ID[sv.id])} bilmiyor.` : ''}`; } if (o[2] === 2) { oyna(sv, 6); return `${ilk(ID[sv.id])} güvenine teşekkür etti. Bağ 6 arttı.`; } await de(1, 'Anladım. Yine de yazdığıma pişman değilim.', 0); return 'Bazı mesajlar cevapla biter.'; } },
  sadakat: { kur() { const sv = sevgili(); if (!sv || S.rehber.length > 3) return; const f = GRUBU[sv.id].u.filter(x => !rel(x) && !eskisi(x) && uyar(ID[S.ben], ID[x])); return f.length ? { r: sv.id, f: sec(f) } : null; }, ok: x => birlikte(rel(x.r)),
    async oyna(x, { de, sor }) { const sv = rel(x.r), R = ID[x.r], F = ID[x.f]; await de(null, `${F.ad} kapında. ${ilk(R)} ile aynı çevreden.`); await de(1, `${ilk(R)} seni hak etmiyor. Bunu söylemeden duramadım.`, 1); const o = await sor('Bir kahve içsek, kimse bilmese?', [[`${ilk(R)} ile mutluyum. Git lütfen.`, 'D', 0], ['Bir kahveden bir şey olmaz.', 'F', 1], [`Bunu ${ilk(R)} ile konuşacağım.`, 'N', 2]]); if (!o[2]) { const t = Math.random() < .5; if (t) oyna(sv, 7); await de(1, t ? 'Geçtin. Bu bir testti, beni o gönderdi.' : 'Peki. Bu konuşma olmadı.', t ? 1 : 2); return t ? `${ilk(R)} seni denemiş. Bağ 7 arttı ama bu normal mi?` : 'Kapıyı kapattın.'; } if (o[2] === 1) { yeniRel(F.id, 35); S.yakalan = { id: x.r, diger: F.id, p: .5 }; await de(1, 'Aramızda kalacak. Söz.', 1); return `${ilk(F)} rehberine girdi. Bu sır pahalıya patlayabilir.`; } oyna(sv, 4); await de(1, 'Yapma. Lütfen.', 2); return `${ilk(R)} öfkelendi ama sana değil. Bağ 4 arttı.`; } },
  kesisme: { kur() { const l = herkes(x => !birlikte(x) && x.date > 0); for (const a of l) for (const b of l) if (a !== b && arkadas(a.id, b.id)) return { r: a.id, f: b.id }; }, ok: x => rel(x.r) && rel(x.f),
    async oyna(x, sn) { const { de, sor } = sn, A = rel(x.r), B = rel(x.f), a = ID[x.r], b = ID[x.f]; await de(null, `Kapı çaldı. ${ilk(b)} yalnız gelmemiş, yanında ${ilk(a)} var.`); await de(1, `Dün kahve içtik. İkimiz de aynı kişiden bahsediyormuşuz. Komik, değil mi?`, 2); sn.degis(a); const o = await sor('Bir açıklaman vardır umarım.', [[`${ilk(a)}, ben seni seçiyorum.`, 'R', 'a'], [`${ilk(b)}, ben seni seçiyorum.`, 'R', 'b'], ['Kimseye söz vermemiştim. İkinizi de seviyorum.', 'D', 'd'], ['Kardeş kardeş paylaşsanız?', 'K', 'k']]); if (o[2] === 'a') { oyna(A, 8); kapat(b.id, 'Arkadaşını seçtin', 'kotu'); await de(1, 'Arkadaşımı kaybettim galiba. Umarım değersin.', 0); return `${ilk(b)} gitti. ${ilk(a)} kaldı.`; } if (o[2] === 'b') { oyna(B, 8); kapat(a.id, 'Arkadaşını seçtin', 'kotu'); sn.degis(b); await de(1, 'Umarım pişman olmam.', 0); return `${ilk(a)} gitti. ${ilk(b)} kaldı.`; } const k = o[2] === 'k'; for (const [q, c] of [[A, a], [B, b]]) { if (k ? !c.sev.includes('K') : !c.sev.includes('D')) q.puan -= k ? 40 : 18; if (q.puan <= 0) kapat(c.id, 'İkili oynadığını öğrendi', 'kotu'); } await de(1, k ? 'Bu şaka değildi.' : 'En azından yüzümüze söyledin.', 2); return [a, b].map(c => rel(c.id) ? `${ilk(c)} kalıyor, kıvılcım ${rel(c.id).puan}.` : `${ilk(c)} gitti.`).join(' '); } },
  iftira: { kur() { const e = sec(S.gecmis.filter(x => x.t === 'kotu')), r = sec(herkes()); return e && r && { r: r.id, f: e.id }; }, ok: x => rel(x.r),
    async oyna(x, sn) { const { de, sor } = sn, r = rel(x.r), R = ID[x.r], F = ID[x.f]; sn.degis(R); await de(1, 'Anonim bir hesap bana seninle ilgili şeyler yazmış. Uzun uzun.', 2); const o = await sor('Bunları kim yazmış olabilir?', [[`${F.ad} olabilir. Kötü ayrıldık, hata bendeydi.`, 'D', 'd'], ['Hiçbir fikrim yok. Bana inan.', 'N', 'n'], ['Hesabı bulup hesabını soracağım.', 'C', 'c']]); if (o[2] === 'd') { oyna(r, 5); await de(1, 'Tahmin etmiştim. Söylemen iyi oldu.', 0); return `${ilk(F)} itiraf etti, hesabı kapattı. ${ilk(R)} sana biraz daha güveniyor.`; } if (o[2] === 'n') { oyna(r, -5); await de(1, 'Peki. İnanmaya çalışacağım.', 0); return `Hesabın sahibi ${F.ad} çıktı. ${ilk(R)} bunu kendi buldu, keşke sen söyleseydin.`; } sn.degis(F); await de(1, 'Evet, bendim. Beni nasıl bıraktığını hatırlıyor musun?', 2); const p = await sor('Şimdi ne yapacaksın?', [['Özür dilerim. Gerçekten.', 'D', 1], ['Bir daha yapma, yoksa ben de konuşurum.', 'A', 0]]); const e = eskisi(x.f); if (p[2]) { if (e) e.t = 'notr'; await de(1, 'Bu kadarı yeterdi zaten.', 0); return `${ilk(F)} ile aranız düzeldi.`; } oyna(r, -3); await de(1, 'Konuş. Benim kaybedecek bir şeyim yok.', 2); return 'Savaş sürüyor. Dedikodular da.'; } },
  sir: { kur() { const r = sec(herkes(x => x.date > 1 || birlikte(x))); return r && { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)), s: rnd(SIR.length) }; }, ok: x => rel(x.r),
    async oyna(x, sn) { const { de, sor } = sn, r = rel(x.r), R = ID[x.r]; await de(1, `Bilmen gereken bir şey var. ${ilk(R)} ${SIR[x.s]}.`, 0); const o = await sor('Benden duyduğunu söyleme.', [['Hemen gidip soracağım.', 'C', 'c'], ['Kendi anlatana kadar bekleyeceğim.', 'N', 'n'], ['Bana neden anlatıyorsun?', 'Z', 'z']]); if (o[2] === 'z') { S.bilgi[x.r] = 1; await de(1, 'Çünkü ikinizi de seviyorum. Bir de, sürpriz yapacaksan sevdiği yerleri söyleyeyim.', 1); return `${ilk(R)} şuraları seviyor: ${R.mk.map(y => MEKAN[y][0]).join(', ')}.`; } sn.degis(R); if (o[2] === 'c') { const d = R.sev.includes('D') || R.sev.includes('C') ? 5 : -7; oyna(r, d); await de(1, d > 0 ? 'Doğru. Nasıl söyleyeceğimi bilemedim. İyi ki sordun.' : 'Arkamdan mı araştırıyorsun beni?', d > 0 ? 0 : 2); return d > 0 ? `Konuşunca hafiflediniz. ${d} puan geldi.` : 'Hesap sormuş gibi oldun. 7 puan gitti.'; } oyna(r, 6); await de(1, `Sana bir şey anlatmam lazım. ${SIR[x.s].replace('almış', 'aldım').replace('atmış', 'attım').replace('varmış', 'var').replace('mesajlaşıyormuş', 'mesajlaşıyorum').replace('düşünüyormuş', 'düşünüyorum').replace('eski sevgilisiyle', 'eski sevgilimle').replace('işinden', 'işimden')}. Bilmeni istedim.`, 0); return `${ilk(R)} kendisi anlattı. Beklemen 6 puan kazandırdı.`; } },
  parti: { mesaj: 1, kur() { const r = sec(herkes()); return r && { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)) }; }, ok: x => rel(x.r),
    async oyna(x, { de, sor }) { const r = rel(x.r), R = ID[x.r], g = GRUBU[x.r]; await de(1, `Bu akşam ${g.ad} toplanıyor. ${ilk(R)} de geliyor. Sen de gel, seni merak ediyoruz.`, 1); const o = await sor('Eli boş gelme ama.', [['Gelirim, içecekler benden. (40 coin)', 'N', 1], ['Gelirim ve herkesi kendime hayran bırakırım.', 'A', 2], ['Bu akşam olmaz, başka zaman.', 'D', 0]].filter(y => y[2] !== 1 || S.coin >= 40)); if (!o[2]) return `${ilk(R)} biraz bozuldu ama anladı.`; S.bilgi[x.r] = 1; if (o[2] === 1) { S.coin -= 40; oyna(r, 7); S.gecmis.filter(y => arkadas(y.id, x.r) && y.t === 'kotu').forEach(y => y.t = 'notr'); await de(1, `Seni sevdik. ${ilk(R)} şanslı.`, 1); return `${g.ad} seni sevdi. ${ilk(R)} ile 7 puan kazandın, sevdiği yerleri öğrendin.`; } const d = R.sev.includes('A') ? 6 : R.gic.includes('A') ? -6 : 1; oyna(r, d); return d > 1 ? `${ilk(R)} seninle gurur duydu. ${d} puan.` : `Gecenin sonunda herkes senden konuşuyordu, pek iyi anlamda değil. ${d} puan.`; } }
};
async function yakalandi(x) {
  const r = rel(x.id), D = ID[x.diger]; S.yakalan = null; if (!birlikte(r)) return ev(); const c = ID[x.id], sn = sahneKur(c, r.asama === 'ev' ? evBg() : 7, false), { de, sor } = sn;
  await de(null, `${ilk(c)} ayakta bekliyor. Telefonunda bir fotoğraf var: sen ve ${D.ad}.`, 2); if (arkadas(x.id, x.diger)) await de(1, `${ilk(D)} benim arkadaşım. Arkadaşım!`, 2);
  const o = await sor('Bir kere soracağım. Bu ne?', [['Doğru. Hata yaptım, bitireceğim.', 'D', 'd'], ['Sadece arkadaşız, abartıyorsun.', 'Y', 'y'], [`${ilk(D)} ile olmak istiyorum.`, 'C', 'c']]); if (o[2] === 'c') { await de(1, 'O zaman git.', 2); kapat(c.id, 'Başkası için ayrıldın', 'kotu'); if (rel(D.id)) oyna(rel(D.id), 10); return sn.canli() && ev(`${ilk(c)} ile bitti. ${ilk(D)} mesaj attı: "Gerçekten mi?"`); }
  if (o[2] === 'd') { oyna(r, -22); if (rel(D.id)) kapat(D.id, 'Sevgilin öğrenince bitirdin', 'notr'); await de(1, r.bag > 0 ? 'Güvenim kırıldı. Tamir etmek sana düşüyor.' : 'Bunu affedemem.', 2); } else { const yk = Math.random() < c.sez * .17; oyna(r, yk ? -45 : -8); if (!yk) r.yalan.push(`${ilk(D)} ile sadece arkadaş olduğunu`); await de(1, yk ? 'Mesajları da gördüm. Bir de yalan söylüyorsun.' : 'İnanmak istiyorum. Lütfen beni aptal yerine koyma.', 2); }
  if (!sn.canli()) return; if (r.bag <= 0) { kapat(c.id, 'Aldattığını öğrendi', 'kotu'); return ev(`${ilk(c)} valizini aldı. ${GRUBU[c.id].ad} bugün senden bahsediyor.`); } ev(`Kaldı. Bağınız ${r.bag}.`);
}
function entrika() {
  if (S.yakalan) { const x = S.yakalan; if (Math.random() < x.p) return yakalandi(x); S.yakalan = null; }
  const hk = S.gun > 2 && hikayeSec(); if (hk && Math.random() < (S.hik[hk.g] ? .8 : .5)) return hikayeOyna(hk);
  if (S.gun > 2 && Math.random() < .6) for (const k of kar(Object.keys(ENT))) {
    if (k === S.sonEnt || S.bekle.some(x => x.k === k)) continue; const x = ENT[k].kur(); if (!x) continue; x.k = k; S.sonEnt = k;
    if (ENT[k].mesaj) { S.bekle.push(x); return ev(`Günaydın. Telefonun titredi: ${ID[x.f].ad} sana yazmış.`); } return entOyna(x);
  } ev('Günaydın. Yeni bir gün.');
}
function mesajOku() { const x = S.bekle.shift(); if (!x) return gez(S.yer); ENT[x.k].ok(x) ? entOyna(x) : gez(S.yer, null, 'Mesaj silinmiş.'); }
async function entOyna(x) { const yer = S.yer, sn = sahneKur(ID[x.f], yer === 'ev' ? evBg() : 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); kaydet(); const m = await ENT[x.k].oyna(x, sn); for (const r of [...S.rehber]) if (deger(r) <= 0) kapat(r.id, birlikte(r) ? 'Seni terk etti' : 'Seni sildi', 'kotu'); if (sn.canli()) gez(yer, null, m); }

function son(r) {
  const c = ID[r.id], ben = ID[S.ben]; cal('buyuk'); kapat(r.id, 'Bir ömür için evet dedi', 'iyi'); const g = S.gecmis.length, dv = kar(GRUBU[c.id].u.filter(x => x !== c.id && x !== ben.id)).slice(0, 5); kaydet();
  ekran(`<div class="bg los" style="background-image:url(img/bg5.webp)"></div><div class="cift">${kisi(ben, 1)}${kisi(c, 1)}</div><div class="logo"><h1 style="font-size:52px">Mutlu son</h1><p>${ilk(ben)} ve ${ilk(c)}. ${S.gun} gün, ${g} kişi, bir evet.</p><div class="davetli">${dv.map(i => minik(ID[i])).join('')}</div><p>${GRUBU[c.id].ad} düğünde</p></div><div class="bos"></div><div class="menualt"><button class="btn" id="yn">Yeni karakterle başla</button><button class="btn krem" id="dv">Bu karakterle devam et</button></div>`);
  bag('#yn', cinsiyet); bag('#dv', () => ev('Paralel bir evrende hâlâ bekarsın. Telefonun seni bekliyor.'));
}
giyin(); menu(); bulutBagla();
setTimeout(() => ['harita1', 'atlas_k', 'atlas_e'].forEach(x => { new Image().src = `img/${x}.webp`; }), 1500);
