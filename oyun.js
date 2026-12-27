'use strict';
// ---------- yardımcılar ----------
const $ = (q, k = document) => k.querySelector(q), $$ = (q, k = document) => [...k.querySelectorAll(q)];
const app = $('#app'), ID = Object.fromEntries(KADRO.map(c => [c.id, c]));
const rnd = n => Math.floor(Math.random() * n), sec = a => a[rnd(a.length)], sinir = (x, a, b) => Math.max(a, Math.min(b, x));
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const bekle = ms => new Promise(r => setTimeout(r, ms));
const oz = c => c.ad.split(' ')[0]; let SECIM = false; // SECIM: karakter seçme ekranında adlar açıktır
const taniyor = id => !S || (S.yer === 'ark' && ARK.d && ARK.d.gozde.includes(id)) || SECIM || GEZ || id === S.ben || (S.tan || []).includes(id) || S.rehber.some(r => r.id === id) || S.gecmis.some(r => r.id === id) || !!(S.kas && S.kas.kis && S.kas.kis[id]) || (ID[id] && (ID[id].ana || ID[S.ben].ana) ? akraba(ID[S.ben], ID[id]) : false);
const ilk = c => !c.id || taniyor(c.id) ? oz(c) : tarif(c), tamAd = c => !c.id || taniyor(c.id) ? c.ad : tarif(c);
const kckTarif = t => String(t).replace(/([a-zçğıöşü0-9,"“]) (Gözlüklü|Kıvırcık|Örgülü|Topuzlu|At kuyruklu|Kel|Başörtülü|Afro|Sakallı|Bıyıklı|Siyah saçlı|Kumral|Sarışın|Kızıl|Kır saçlı|Pembe saçlı|Mor saçlı|Mavi saçlı|Yeşil saçlı) (?=[a-zçğıöşü])/g, (m, a, b) => `${a} ${b.toLocaleLowerCase('tr')} `);
function sacAdi(h) { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (mx < 75) return 'Siyah saçlı'; if (d < 28) return mx > 105 ? 'Kır saçlı' : 'Siyah saçlı'; const u = mx === r ? ((g - b) / d + 6) % 6 * 60 : mx === g ? ((b - r) / d + 2) * 60 : ((r - g) / d + 4) * 60; return u > 325 ? 'Pembe saçlı' : u > 250 ? 'Mor saçlı' : u > 150 ? 'Mavi saçlı' : u > 70 ? 'Yeşil saçlı' : u < 20 && d > 80 ? 'Kızıl saçlı' : mx > 175 ? 'Sarışın' : 'Kumral'; }
function tarif(c) { const L = c.nesil ? ID[c.taban].look : c.look, e = L[6] || '', k = c.g === 'k' ? 'kadın' : 'adam', s = { hijab: 'Başörtülü', kel: 'Kel', afro: 'Afro saçlı', kivircik: 'Kıvırcık saçlı', orgu: 'Örgülü', topuz: 'Topuzlu', atkuy: 'At kuyruklu' }[L[1]] || sacAdi(c.sac || L[2]); return `${/g/.test(e) ? 'Gözlüklü' : c.g === 'e' && /[sb]/.test(e) && !/^(Topuz|Kel|Afro)/.test(s) ? 'Sakallı' : s} ${k}`; }
const tanis = id => { if (!S || GEZ || !ID[id] || id === S.ben) return false; S.tan = S.tan || []; if (S.tan.includes(id)) return false; const once = taniyor(id); S.tan.push(id); if (!once) saydir('tan'); return !once; };
const doldur = (t, c) => t.replaceAll('{ad}', ilk(c)).replaceAll('{hobi}', c.hobi).replaceAll('{is}', c.is).replaceAll('{hayal}', c.hayal);
const ZEMIN = ['#e98a5f', '#d9604c', '#e8ad4c', '#5f9e93', '#c97a86', '#7f9f6b', '#b97b52', '#5d8aa8'];
const zemin = c => ZEMIN[(+c.id.slice(1) * 3 + (c.g === 'k' ? 0 : 5)) % ZEMIN.length];
const kisi = (c, m = 0, cls = '') => `<div class="kisi ${cls}"><div class="fg" role="img" aria-label="${tamAd(c)}" style="background-image:${S && c.id === S.ben ? `var(--ben,${yuzCss(c)})` : yuzCss(c)};background-position:${m * 50}% 0"></div></div>`;
// küçük portre: 50 kişilik tek görselden kesilir
const kucuk = (c, cls = '') => { if (c.nesil || (S && c.id === S.ben)) return kisi(c, 0, cls); const n = +c.id.slice(1); return `<div class="kisi ${cls}"><div class="fg atl" role="img" aria-label="${tamAd(c)}" style="background-image:url(img/atlas_${c.g}.webp);background-position:${n % 10 / 9 * 100}% ${Math.floor(n / 10) / 4 * 100}%"></div></div>`; };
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
    mg: s(`<path d="M24 24v20" stroke="${g}" stroke-width="4"/><path d="M24 36c-8 0-11-4-11-8 6 0 10 3 11 8z" fill="${g}"/><circle cx="24" cy="16" r="13" fill="#3b6fd1"/><path d="M24 6c6 2 9 6 8 12-3 5-9 6-14 3-3-5 0-9 5-9 4 1 5 4 2 7" fill="none" stroke="#1d3f8f" stroke-width="2.600" stroke-linecap="round"/>`),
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
function yeniDurum(id) { return { v: 2, ben: id, coin: 250, gun: 1, saat: 0, enerji: 100, rehber: [], tan: [], gecmis: [], gorulen: [id], pas: 0, aday: null, bekleyen: 0, canta: {}, bilgi: {}, isGun: 0, dateGun: 0, evGun: 0, atisGun: 0, zam: 0, zamGun: 0, basari: 0, sokak: [], konusulan: [], ofis: [], bekle: [], sonEnt: '', giy: {}, dolap: [], esya: {}, tema: 'klasik', temalar: ['klasik'], hik: {}, kas: yeniKas() }; }
function yeniKas() { return { gun: 1, ciftler: [], ev: { 10: { sv: 1, renk: 0 }, 13: { sv: 1, renk: 1 }, 15: { sv: 1, renk: 3 } }, ac: [0, 1], bina: {}, kis: {}, es: [], say: {}, sv: 0, ad: 'Entrika', flort: [], yasak: [], kus: [], eski: [], nesil: [], miras: [], isl: {}, gorev: { i: 0 } }; }
const ANAHTAR = 'kivilcim-1';
var KOL = {}, S = null, AYAR = { laf: true, ses: true, muzik: false, hiz: true, say: true };
try { const k = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); S = k.S || null; Object.assign(AYAR, k.AYAR); } catch (e) { }
if (S && !S.v) S = Object.assign(yeniDurum(S.ben), { coin: S.coin + (S.bekleyen || 0), gun: S.gun, gecmis: S.gecmis || [], gorulen: S.gorulen || [], aday: S.aday || null, rehber: S.iliski ? [Object.assign({ hediye: [], mekan: [], konu: [], yalan: [], tarih: S.gun }, S.iliski)] : [] });
if (S) S = Object.assign(yeniDurum(S.ben), S);
// Kayıt önce cihaza yazılır; hesap deposu varsa oraya da gider, böylece bilgisayar ve telefon aynı oyunu görür.
let kayitTs = 0, sonKayit = '', bulut = null, bulutT = 0; try { kayitTs = JSON.parse(localStorage.getItem(ANAHTAR) || '{}').ts || 0; } catch (e) { }
sonKayit = JSON.stringify(S); if (S && !kayitTs) kayitTs = 1; // eski sürümün kaydı
const kaydet = () => { if (GEZ) return; esitle(); gorevBak(); const j = JSON.stringify(S), yeni = j !== sonKayit; if (yeni) { sonKayit = j; kayitTs = Date.now(); } try { localStorage.setItem(ANAHTAR, JSON.stringify({ S, AYAR, ts: kayitTs })); } catch (e) { } if (yeni) bulutaYaz(); };
function bulutaYaz(hemen) { if (!bulut || !bulut.hazir) return; clearTimeout(bulutT); bulutT = setTimeout(bulutGonder, hemen ? 0 : 2500); }
async function bulutGonder() {
  clearTimeout(bulutT); if (GEZ || !bulut || !bulut.hazir) return; if (bulut.mesgul) { bulut.yine = true; return; }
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
  if (GEZ) return;
  const al = () => { S = u.S ? Object.assign(yeniDurum(u.S.ben), u.S) : null; kayitTs = u.ts; sonKayit = JSON.stringify(S); try { localStorage.setItem(ANAHTAR, JSON.stringify({ S, AYAR, ts: kayitTs })); } catch (e) { } giyin(); menu(); };
  if ($('#nasil') || !S) return $('#bas') || $('[data-g]') ? null : al(); if ($('.katman.esle')) $('.katman.esle').remove();
  const k = secenek('Diğer cihazında ilerlemişsin', u.S ? `Orada ${(ID[u.S.ben] || { ad: 'yeni nesilden biri' }).ad} ile ${u.S.gun}. gündesin. Burada ${S.gun}. gündesin.` : 'Oradaki kayıt silinmiş.', [['Oradan devam et', al], ['Burada kal', () => { kayitTs = Date.now(); bulutaYaz(true); }, 'krem']]); k.classList.add('esle');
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
  nesilKur(); SECIM = false;
  kasGoc();
  const p = kar(KADRO), a = p[0], b = p.find(c => c.g !== a.g);
  ekran(`<div class="bg los" style="background-image:url(img/bg0.webp)"></div><div class="cift">${kisi(b, 0)}${kisi(a, 1)}</div>
  <div class="logo"><h1>Entrika</h1><p>100 kişi, herkes birbirini tanıyor</p></div><div class="bos"></div>
  <div class="menualt">${WEB && !kurulu() ? '<button class="btn krem" id="kur">Ana ekrana ekle</button>' : ''}${S ? `<button class="btn" id="devam">Devam et<small>${ilk(ID[S.ben])}, gün ${S.gun}${S.kas.ciftler.length ? `. Kasabada ${S.kas.ciftler.length} evli çift` : ''}</small></button>` : ''}<button class="btn ${S ? 'sari' : ''}" id="yeni">${S ? 'Yeni karakter' : 'Yeni oyun'}</button><div class="sira"><button class="btn krem" id="nasil">Nasıl oynanır</button><button class="btn krem" id="ayar">Ayarlar</button></div><button class="btn krem" id="hik">Hikayeler<small>${kolSay()}/${kolTop} son bulundu</small></button></div>`);
  bag('#hik', hikayeler); bag('#kur', kur);
  bag('#devam', () => gez(S.yer || 'ev')); bag('#nasil', nasil); bag('#ayar', () => ayarlar());
  bag('#yeni', () => S ? yeniKarakter(true) : cinsiyet());
}
// Kayıt kodu: oyunu bir cihazdan ya da adresten diğerine elle taşımak için
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, un64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const akit = async (u, D) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(D)).arrayBuffer());
async function kodYap() { const u = new TextEncoder().encode(JSON.stringify({ S, KOL })); try { return 'KIV1.' + b64(await akit(u, new CompressionStream('deflate-raw'))); } catch (e) { return 'KIV0.' + b64(u); } }
async function kodOku(t) { t = t.replace(/\s+/g, ''); if (!/^KIV[01]\./.test(t)) throw 0; let u = un64(t.slice(5)); if (t[3] === '1') u = await akit(u, new DecompressionStream('deflate-raw')); const k = JSON.parse(new TextDecoder().decode(u)); if (k.S) { k.S = Object.assign(yeniDurum('k0'), arindir(k.S)); if (k.S.kas) k.S.kas = kasTemiz(k.S.kas); if (!(ID[k.S.ben] && !ID[k.S.ben].nesil) && !(k.S.kas.nesil || []).some(c => c.id === k.S.ben)) throw 0; } if (k.KOL) k.KOL = arindir(k.KOL); return k; }
async function kayitTasi() {
  const kod = S || kolSay() ? await kodYap() : '', d = katman(`<h2 style="font-size:26px">Kaydı taşı</h2>${kod ? '<p>Kodu kopyala, oyunu diğer yerde aç ve aynı ekrana yapıştır.</p><button class="btn" id="kop">Kayıt kodunu kopyala</button>' : ''}<p>Başka yerden getirdiğin kodu buraya yapıştır:</p><textarea id="kayit-kodu" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Kayıt kodu" placeholder="KIV1..."></textarea><p id="kd" class="eksi" hidden>Bu kod okunamadı. Tamamını kopyaladığından emin ol.</p><button class="btn sari" id="yuk">Bu kayıtla devam et</button><button class="btn krem" data-kapat>Kapat</button>`), a = $('#kayit-kodu', d);
  $('.kart', d).scrollTop = 0; bag('#kop', async b => { try { await navigator.clipboard.writeText(kod); b.textContent = 'Kopyalandı'; } catch (e) { a.value = kod; a.focus(); a.select(); b.textContent = 'Aşağıdaki kodu elle kopyala'; } }, d);
  bag('#yuk', async () => { let k; try { k = await kodOku(a.value); } catch (e) { $('#kd', d).hidden = false; return; } const al = () => { S = k.S ? Object.assign(yeniDurum(k.S.ben), k.S) : S; kolBirlestir(k.KOL); kaydet(); giyin(); menu(); cal('buyuk'); }; d.remove(); S ? onay('Buradaki oyunun yerine geçsin mi?', `${k.S ? `Gelen kayıt: ${(ID[k.S.ben] || { ad: 'yeni nesilden biri' }).ad}, ${k.S.gun}. gün. ` : ''}Buradaki kayıt: ${ilk(ID[S.ben])}, ${S.gun}. gün.`, 'Gelenle devam et', al) : al(); }, d);
}
// Web sürümü: internetsiz çalışma ve ana ekrana ekleme
const kurulu = () => navigator.standalone || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
let kurIste = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurIste = e; const b = $('#kur'); if (b) b.hidden = false; });
const WEB = !!$('link[rel=manifest]');
// Yeni sürüm inince: menüdeyken hemen, oyundayken uygulama arka plana geçince kendiliğinden yenilenir (yarım kalan sahne bozulmaz)
if (WEB && 'serviceWorker' in navigator) {
  let yeniSurum = false; const once = !!navigator.serviceWorker.controller, tazele = () => { if (yeniSurum && !$('.katman') && ($('#nasil') || (document.hidden && $('.gezi')))) { yeniSurum = false; location.reload(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (once) { yeniSurum = true; tazele(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) return tazele(); navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => { }); });
}
if (WEB && 'serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => r.active && r.active.postMessage('indir'), 4000)).catch(e => console.warn('internetsiz mod kurulamadı', e)); navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); }
function kur() {
  if (kurIste) { kurIste.prompt(); kurIste = null; return; } const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));
  katman(`<h2 style="font-size:26px">Ana ekrana ekle</h2><ol class="liste" style="list-style:decimal;padding-left:22px">${(ios ? ['Bu sayfayı Safari\'de aç.', 'Paylaş düğmesine bas (yukarı oklu kare).', '"Ana Ekrana Ekle"yi seç ve "Ekle"ye bas.'] : ['Bu sayfayı Chrome\'da aç.', 'Sağ üstteki üç noktaya bas.', '"Ana ekrana ekle"yi ya da "Uygulamayı yükle"yi seç.']).map(x => `<li>${x}</li>`).join('')}</ol><p>Sonra oyunu hep o ikondan aç. Tam ekran açılır, kaydın da orada durur.</p><button class="btn" data-kapat>Tamam</button>`);
}
function nasil() { katman(`<h2 style="font-size:28px">Nasıl oynanır</h2><ul class="liste">${NASIL.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join('')}</ul><button class="btn" data-kapat>Anladım</button>`); }
function ayarlar(oyunda) {
  const s = (k, t) => `<div class="ayar"><span>${t}</span><button class="anahtar" role="switch" data-a="${k}" aria-label="${t.split('<')[0]}" aria-checked="${AYAR[k]}"></button></div>`;
  const d = katman(`<h2 style="font-size:28px">Ayarlar</h2>${s('laf', 'Karakter sesleri (İngilizce)')}${s('ses', 'Ses efektleri')}${s('muzik', 'Müzik')}${s('hiz', 'Yazılar harf harf aksın')}${s('say', 'İsimsiz sayım<small class="soluk" style="display:block;font-size:13px">Kaç kişi oynadı, bileti kaç kişi açtı, onu sayar. Kim olduğunu göndermez.</small>')}${GEZ ? '<button class="btn sari" id="cikg">Kendi kasabana dön</button>' : ''}${oyunda && !GEZ ? '<button class="btn krem" id="cik">Ana menüye dön</button>' : ''}${S && !GEZ ? '<button class="btn krem" id="sil">Kaydı sil</button>' : ''}${GEZ ? '' : '<button class="btn krem" id="tasi">Kaydı başka yere taşı</button>'}${window.claude ? '<claude-share></claude-share>' : ''}<p style="font-size:13px;text-align:center;margin:0">Sürüm 27 Aralık, 3</p><button class="btn" data-kapat>Tamam</button>`);
  bag('[data-a]', b => { const k = b.dataset.a; AYAR[k] = !AYAR[k]; b.setAttribute('aria-checked', AYAR[k]); kaydet(); if (k === 'muzik') muzik(); if (k === 'laf') sus(); }, d);
  bag('#cik', () => menu(), d); bag('#cikg', () => { d.remove(); gezBit(); }, d); bag('#tasi', () => { d.remove(); kayitTasi(); }, d); bag('#sil', () => { d.remove(); onay('Kayıt silinsin mi?', 'Karakterin, coinlerin ve ilişki geçmişin kalıcı olarak gider.', 'Sil', () => { S = null; kaydet(); menu(); }); }, d);
}

// ---------- yeni nesil yüzleri: mevcut bir görselin saç, ten ve kıyafet rengi değiştirilir, gerekirse aynalanır ----------
const YUZLER = new Map(); let soyMaske = null;
const tabanUrl = c => `img/${c.taban || c.id}.webp`, hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const yuzCss = c => c.nesil ? (yuzUret(c), `var(--y-${c.id},url(${tabanUrl(c)}))`) : `url(img/${c.id}.webp)`;
function yuzUret(c) {
  if (YUZLER.has(c.id)) return YUZLER.get(c.id); if (YUZLER.size > 36) { const [i, p] = YUZLER.entries().next().value; YUZLER.delete(i); document.documentElement.style.removeProperty('--y-' + i); p.then(u => u && URL.revokeObjectURL(u)); }
  const p = yuzBoya(c).then(b => { if (!b) return null; const u = URL.createObjectURL(b); if (YUZLER.get(c.id) === p) document.documentElement.style.setProperty('--y-' + c.id, `url(${u})`); return u; }).catch(e => { console.warn('yüz üretilemedi', e); return null; }); YUZLER.set(c.id, p); return p;
}
let yuzSira = Promise.resolve();
const yuzBoya = c => yuzSira = yuzSira.catch(() => { }).then(() => yuzBoya1(c));
async function yuzBoya1(c) {
  const W = 1350, H = 720, tuval = () => { const v = document.createElement('canvas'); v.width = W; v.height = H; return v; }, ciz = (x, f) => { for (let i = 0; i < 3; i++) { x.save(); x.translate(i * W / 3 + (c.ayna ? W / 3 : 0), 0); if (c.ayna) x.scale(-1, 1); f(i); x.restore(); } };
  const im = await bitmap(tabanUrl(c)); soyMaske = soyMaske || bitmap('img/soy.webp'); const mk = await soyMaske, no = TABAN.indexOf(c.taban), cv = tuval(), x = cv.getContext('2d', { willReadFrequently: true }), mx = tuval().getContext('2d', { willReadFrequently: true });
  ciz(x, i => x.drawImage(im, i * 600, 0, 600, 960, 0, 0, W / 3, H)); ciz(mx, i => mx.drawImage(mk, no % 4 * 540 + i * 180, Math.floor(no / 4) * 288, 180, 288, 0, 0, W / 3, H));
  const D = x.getImageData(0, 0, W, H), d = D.data, m = mx.getImageData(0, 0, W, H).data, lum = i => .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2];
  const st = ch => { let s = 0, s2 = 0, k = 0; for (let i = 0; i < d.length; i += 4) if (m[i + ch] > 200 && d[i + 3] > 200) { const L = lum(i); s += L; s2 += L * L; k++; } const mu = s / (k || 1); return [mu, Math.sqrt(Math.max(0, s2 / (k || 1) - mu * mu))]; };
  const sa = hex3(c.sac), ki = hex3(c.kiyafet), t0 = TEN[c.taban], or = c.ten.map((v, j) => sinir(v / t0[j], .5, 1.75)), [hm, hs] = st(0), [cm, cs] = st(2), hsd = Math.max(22, hs * 1.8), csd = Math.max(38, cs * 1.9);
  const boya = (i, q, r, mu, sd) => { const L = lum(i), t = Math.max(.12, Math.min(1.6, .66 + .4 * (L - mu) / sd)), pr = Math.max(0, t - .95); for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * (1 - q) + Math.min(r[j] * t * 1.29, r[j] + (255 - r[j]) * pr) * q; };
  for (let i = 0; i < d.length; i += 4) { const h = m[i] / 255, s = m[i + 1] / 255, k = m[i + 2] / 255; if (s > .04) for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, d[i + j] * (1 + (or[j] - 1) * s)); if (h > .05) boya(i, h, sa, hm, hsd); if (k > .05) boya(i, k, ki, cm, csd); }
  x.putImageData(D, 0, 0); return new Promise(r => cv.toBlob(r, 'image/webp', .9));
}
// ---------- haritada yürüyen 3B karakterler: her kişinin tablosu önceden çizildi (img/f_<kişi>.webp) ----------
// sütun 0 duruş, 1-8 adım; satır: ön, ön çapraz, yan, arka çapraz, arka. Sola dönük hali aynalanır.
const HUC = [168, 252], ADIMS = 8, YONS = 5;
const FIGUR = new Map(); let ucYok = false, figSira = Promise.resolve();
const figAsil = c => c.nesil ? c.taban : c.asil || c.id, figGiy = c => c.giyim || (S && c.id === S.ben ? S.giy : {});
const figOzel = c => !!c.nesil || Object.values(figGiy(c)).some(Boolean); // kıyafet rengi, aksesuar ya da yeni nesil saçı
const figAnahtar = c => { const g = figGiy(c); return figAsil(c) + (figOzel(c) ? JSON.stringify([g.renk, g.gozluk, g.sapka, g.boyun, c.nesil ? [c.sac, c.kiyafet, c.ten] : 0]) : ''); };
const figYukle = u => new Promise((r, h) => { const i = new Image(); i.onload = () => r(i); i.onerror = h; i.src = u; });
// Üretilen tablolar telefonda saklanır: ikinci açılışta yeniden boyanmaz
const FIGK = 'entrika-figur', FIGS = 3, figYol = (id, a) => `${location.origin}/_figur/${encodeURIComponent(id)}?v=${FIGS}&a=${encodeURIComponent(a)}`;
async function figOku(id, a) { try { const r = await (await caches.open(FIGK)).match(figYol(id, a)); return r ? await r.blob() : null; } catch (e) { return null; } }
async function figYaz(id, a, b) { try { const c = await caches.open(FIGK); await c.delete(figYol(id, a), { ignoreSearch: true }); await c.put(figYol(id, a), new Response(b)); } catch (e) { } }
async function figBoya(c) {
  const i0 = figAsil(c), g = figGiy(c), [w, y] = HUC, W = w * (ADIMS + 1), aks = [g.boyun, g.gozluk, g.sapka].filter(Boolean), [im, mk, ...ak] = await Promise.all([figYukle(`img/f_${i0}.webp`), figYukle(`img/fm_${i0}.webp`), ...aks.map(a => figYukle(`img/g_${a}.webp`))]);
  const cv = document.createElement('canvas'), mc = document.createElement('canvas'); cv.width = mc.width = W; cv.height = y * YONS; mc.height = y; const x = cv.getContext('2d', { willReadFrequently: true }), m = mc.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const ry = g.renk && renkNe(g.renk.replace('r_', '')), hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), kum = ry ? hx(ry[1]) : c.nesil ? hx(c.kiyafet) : null, sac = c.nesil ? hx(c.sac) : null, t0 = c.nesil && (TEN[i0] || TEN.k6), ten = t0 ? c.ten.map((v, i) => sinir(v / t0[i], .45, 1.9)) : null; const ort = [0, 0];
  const sk = aks.findIndex(a => AKS[a][3] === 's' && AKS[a][6]);
  for (let r = 0; r < YONS; r++) { // her yön ayrı karede boyanır, harita kasmaz
    if (r) await new Promise(z => setTimeout(z, 10)); if (kum || sac || ten || sk >= 0) {
      m.clearRect(0, 0, W, y); m.drawImage(mk, 0, r * mk.height / YONS, mk.width, mk.height / YONS, 0, 0, W, y); const D = x.getImageData(0, r * y, W, y), d = D.data, M = m.getImageData(0, 0, W, y).data;
      if (!r) for (const q of [0, 1]) { let s = 0, n = 0; for (let i = 0; i < d.length; i += 16) if (M[i + q] > 200) { s += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; n++; } ort[q] = Math.max(22, s / (n || 1)); }
      const boya = (i, k, h, q) => { const t = sinir((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / ort[q], .35, 1.55), p = Math.max(0, t - 1) * .7; for (let j = 0; j < 3; j++) { const v = Math.min(h[j] * Math.min(t, 1.06) + 6, 255); d[i + j] = d[i + j] * (1 - k) + (v + (255 - v) * p) * k; } };
      for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 8) continue; const a = M[i], b = M[i + 1], e = M[i + 2]; if (kum && a > 40) boya(i, Math.min(1, a / 150), kum, 0); if (sac && b > 60) boya(i, Math.min(1, b / 190), sac, 1); if (ten && e > 60) for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, d[i + j] * (1 + (ten[j] - 1) * e / 255)); }
      if (sk >= 0) { m.clearRect(0, 0, W, y); m.drawImage(ak[sk], 0, r * y, W, y, 0, 0, W, y); const H = m.getImageData(0, 0, W, y).data; for (let u = 0; u < W; u++) { let alt = -1; for (let v = y - 1; v >= 0; v--) if (H[(v * W + u) * 4 + 3] > 120) { alt = v; break; } if (alt < 0) continue; for (let v = 0; v < alt; v++) { const i = (v * W + u) * 4; if (M[i + 1] > 60) d[i + 3] = 0; } } } // şapkanın üstünde kalan saç silinir
      x.putImageData(D, 0, r * y); }
  }
  ak.forEach(a => x.drawImage(a, 0, 0)); return new Promise(r => cv.toBlob(r, 'image/webp', .9));
}
function figur(c) { // CSS değişkeni --f-id dolunca haritadaki figür kendiliğinden görünür
  const a = figAnahtar(c), v = FIGUR.get(c.id); if (v && v.a === a) { FIGUR.delete(c.id); FIGUR.set(c.id, v); return; } const kok = document.documentElement.style, y = { a, u: null }; FIGUR.set(c.id, y); if (v && v.u) y.eski = v.u;
  while (FIGUR.size > 24) { const [i, x] = FIGUR.entries().next().value; FIGUR.delete(i); kok.removeProperty('--f-' + i); kok.removeProperty('--g-' + i); if (/^blob/.test(x.u || '')) URL.revokeObjectURL(x.u); }
  const koy = u => { if (FIGUR.get(c.id) !== y) return; y.u = u; kok.setProperty('--f-' + c.id, `url(${u})`); kok.setProperty('--g-' + c.id, 'none'); if (/^blob/.test(y.eski || '')) setTimeout(() => URL.revokeObjectURL(y.eski), 500); }, olmadi = () => { if (FIGUR.get(c.id) === y) FIGUR.delete(c.id); if (!ucYok) { ucYok = true; $$('.yur').forEach(f => f.classList.add('duz')); } };
  if (!figOzel(c)) { const u = `img/f_${figAsil(c)}.webp`; figYukle(u).then(() => koy(u)).catch(olmadi); return; }
  figSira = figSira.then(async () => { if (FIGUR.get(c.id) !== y) return; let b = await figOku(c.id, a); if (!b) { b = await figBoya(c); figYaz(c.id, a, b); } if (FIGUR.get(c.id) === y) koy(URL.createObjectURL(b)); }).catch(olmadi);
}
const yuruyen = (c, boy, cls, i, isr) => { if (!ucYok) figur(c); const ic = `${i === undefined ? '' : '<i class="tut"></i>'}${isr ? `<span class="isr">${isr}</span>` : ''}<i class="golge" style="display:var(--g-${c.id},block)"></i><i class="uzgolge"></i><span class="fig" style="background-image:var(--f-${c.id},none)">${ucYok ? kucuk(c.asil ? ID[c.asil] : c) : ''}</span>`, st = `style="height:${boy * 1.42}%"`; return i === undefined ? `<div class="yur ${cls}" ${st}>${ic}</div>` : `<button class="yur ${cls}" data-p="${i}" ${st} aria-label="${tamAd(c)}${taniyor(c.id) ? '' : ', tanışmıyorsunuz'}">${ic}</button>`; };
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
  kasTam(); nesilKur(); if (!GEZ) iliskiTemiz(); g = g || (S && S.giy); const n = ++giyT; if (!S) return; const c = ID[S.ben]; document.documentElement.style.removeProperty('--ben'); if (!Object.values(g).some(Boolean)) return;
  try {
    const im = await bitmap(c.nesil ? await yuzUret(c) || tabanUrl(c) : `img/${c.id}.webp`), cv = document.createElement('canvas'); cv.width = 1800; cv.height = 960; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 1800, 960); const no = +(c.taban || c.id).slice(1);
    if (g.renk) {
      const mk = await bitmap(`img/maske_${c.g}.webp`), mc = document.createElement('canvas'); mc.width = 1800; mc.height = 960; const mx = mc.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < 3; i++) { mx.save(); mx.translate(i * 600 + (c.ayna ? 600 : 0), 0); if (c.ayna) mx.scale(-1, 1); mx.drawImage(mk, no % 10 * 540 + i * 180, Math.floor(no / 10) * 288, 180, 288, 0, 0, 600, 960); mx.restore(); }
      const D = x.getImageData(0, 0, 1800, 960), d = D.data, m = mx.getImageData(0, 0, 1800, 960).data, r = [1, 3, 5].map(i => parseInt(renkNe(g.renk)[1].slice(i, i + 2), 16)); let s = 0, s2 = 0, k = 0;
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
  const l = sek === 'r' ? Object.entries(RENK).concat(Object.entries(BRENK).filter(([k]) => var_('r_' + k))).map(([k, v]) => [k, 'r_' + k, v[0], RENK_FIYAT, `<i style="background:${v[1]}"></i>`]) : Object.entries(AKS).filter(([, v]) => v[3] === sek || (sek === 's' && v[3] === 'k')).map(([k, v]) => [k, k, v[0], v[1], `<i><img src="img/${k}.webp" alt=""></i>`]);
  const lis = l.filter(x => dukkan || var_(x[1])), yeni = [den.gozluk, den.sapka, den.boyun].filter(k => k && !var_(k)).map(k => [k, AKS[k][1]]).concat(den.renk && !var_('r_' + den.renk) ? [['r_' + den.renk, RENK_FIYAT]] : []), tut = yeni.reduce((a, x) => a + x[1], 0);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:25px">${dukkan ? 'Butik' : 'Gardırop'}</h2><div class="bos"></div><span class="hap">${COIN}${S.coin}</span></div><div class="ayna" style="background:${zemin(ID[S.ben])}">${kisi(ID[S.ben], 1)}</div><div class="cipler" style="padding-top:12px">${Object.entries(sekme).map(([k, t]) => `<button data-k="${k}" aria-pressed="${k === sek}">${t}</button>`).join('')}</div>
  <div class="kaydir" style="flex:1;padding:0 14px 110px"><div class="hediyeler">${den[yuva] ? `<button class="sec" data-g="" aria-pressed="false"><i>${IK.kapat}</i><b>Çıkar</b></button>` : ''}${lis.map(([k, d, ad, f, i]) => `<button class="sec" data-g="${k}" aria-pressed="${den[yuva] === k}">${i}<b>${ad}</b><span class="fiyat">${var_(d) ? 'Senin' : `${COIN} ${f}`}</span></button>`).join('')}</div>${lis.length ? '' : '<p style="padding:12px 4px">Bu rafta henüz bir şeyin yok. Mahalledeki Butik\'ten alabilirsin.</p>'}</div>
  <div class="sabit"><button class="btn" id="ok" ${tut > S.coin ? 'disabled' : ''}>${tut ? (tut > S.coin ? `${tut} coin gerekiyor` : `Satın al ve giy (${tut} coin)`) : 'Böyle çık'}</button></div>`, 'duz');
  bag('#g', () => { giyin(); gez(dukkan ? 'sokak' : 'ev', dukkan ? [56, 16] : [74, 69]); }); bag('[data-k]', b => butik(dukkan, b.dataset.k, den));
  bag('[data-g]', b => { den[yuva] = b.dataset.g && den[yuva] !== b.dataset.g ? b.dataset.g : null; giyin(den); butik(dukkan, sek, den); });
  bag('#ok', () => { S.coin -= tut; if (tut) saydir('alis'); S.dolap.push(...yeni.map(x => x[0])); S.giy = den; cal(tut ? 'coin' : 'iyi'); kaydet(); giyin(); gez(dukkan ? 'sokak' : 'ev', dukkan ? [56, 16] : [74, 69], tut ? 'Yeni görünümün hazır. Date\'lerde fark edilir.' : null); });
}

// ---------- ev eşyaları ----------
const esyaVar = k => Object.keys(S.esya).some(i => ESYA[i] && ESYA[i][6] === k);
const enMax = () => 100 + (yet('Spor') ? 20 : 0) + (bina('sag') + bina('spo')) * 10 + (esyaVar('enerji10') ? 10 : 0) + (esyaVar('enerji20') ? 20 : 0) + konforEn();
const vakitBonus = () => (esyaVar('vakit1') ? 1 : 0) + (esyaVar('vakit2') ? 2 : 0) + TEMA[S.tema][5] + (takimTam('ceviz') ? 2 : 0);
const evBg = () => TEMA[S.tema][3];
function evEngel() { const h = HARITA.ev; h.engel = odaEngel(0); h.g = null; h.img = TEMA[S.tema][2]; }
function mobilyaci(sek = 'takim', kay = 0) {
  const kart = (k, v) => `<button class="sec" data-e="${k}" ${esyaBenim(k) || v[1] > S.coin ? 'disabled' : ''}><i><img src="img/${k}.webp" alt=""></i><span><b>${v[0]}</b><small>${v[7] ? ODAAD[v[8] || 0] : v[5]}${v[6] === 'sera' ? '. Ekinler her mevsim büyür' : ''}</small></span><span class="fiyat">${S.esya[k] ? 'Evinde' : esyaBenim(k) ? 'Depoda' : `${COIN} ${v[1]}`}</span></button>`;
  const ic = { takim: () => ['ceviz', 'boho', 'neo', 'bahce'].map(t => { const T = TAKIM[t], n = takimSay(t); return `<div class="tkart"><div><h3 style="font-size:22px">${T[0]} <small class="soluk">${n}/6</small></h3><p class="${n > 5 ? 'arti' : 'soluk'}" style="font-weight:700">${n > 5 ? 'Tamam: ' : 'Tamamlayınca: '}${T[2].toLocaleLowerCase('tr')}</p></div>${T[1].map(k => kart(k, ESYA[k])).join('')}</div>`; }).join('') + `<p class="soluk">Koleksiyon parçaları yalnız gezgin satıcıda. Şu an ${takimSay('nadir')}/6. Tamamlayınca: ${TAKIM.nadir[2].toLocaleLowerCase('tr')}. Mevsim koleksiyonları da takvimdeki mevsim biletinden gelir.</p>`,
    tek: () => Object.entries(ESYA).filter(([, v]) => !v[7]).map(([k, v]) => kart(k, v)).join(''),
    ev: () => `<h3 style="font-size:22px">Yeni odalar</h3>${[1, 2].map(i => `<button class="sec" data-o="${i}" ${odaVar(i) || S.coin < ODAFIYAT[i] ? 'disabled' : ''}><i style="background-image:url(img/${i === 1 ? 'z0' : 'bahcek'}.webp);background-position:center"></i><span><b>${ODAAD[i]}</b><small>${i === 1 ? 'Büyük, aydınlık. Zemini ve duvarı sen seç' : 'Altı tarh, dört mevsim ekin'}</small></span><span class="fiyat">${odaVar(i) ? 'Senin' : `${COIN} ${ODAFIYAT[i]}`}</span></button>`).join('')}<h3 style="font-size:22px;margin-top:6px">Evin havası</h3>${Object.entries(TEMA).map(([k, v]) => { const b = S.temalar.includes(k); return `<button class="sec" data-t="${k}" aria-pressed="${S.tema === k}" ${!b && v[1] > S.coin ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${v[4]}</small></span><span class="fiyat">${S.tema === k ? 'Şu anki' : b ? 'Senin' : `${COIN} ${v[1]}`}</span></button>`; }).join('')}` };
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:25px">Mobilyacı</h2><div class="bos"></div><span class="hap">${COIN}${S.coin}</span></div><div class="cipler">${[['takim', 'Takımlar'], ['tek', 'Tek parça'], ['ev', 'Evi büyüt']].map(([k, a]) => `<button data-k="${k}" aria-pressed="${k === sek}">${a}</button>`).join('')}</div><div class="kaydir" id="hz" style="flex:1;padding:0 14px 24px;display:grid;gap:10px;align-content:start"><p class="soluk" style="font-weight:700">Evin konforu ${konfor()}. Her 4 parça enerjini 5 artırır, şimdi +${konforEn()}.</p>${ic[sek]()}</div>`, 'duz');
  const H = $('#hz'), yine = () => mobilyaci(sek, H.scrollTop); H.scrollTop = kay; bag('#g', () => gez('sokak', [44, 14])); bag('[data-k]', b => mobilyaci(b.dataset.k)); bag('[data-o]', b => odaAc(+b.dataset.o));
  bag('[data-e]', b => { const k = b.dataset.e, v = ESYA[k], o = v[8] || 0; secenek(v[0], v[7] ? `${TAKIM[v[7]][0]} parçası. ${odaVar(o) ? `${ODAAD[o]} için hazır.` : `${ODAAD[o]} henüz yok, açılana kadar depoda bekler.`}` : `${v[5]}. Evine kurulsun mu?`, [[`Satın al (${v[1]} coin)`, () => { const on = v[7] && takimTam(v[7]); S.coin -= v[1]; saydir('alis'); esyaKoy(k); const t = v[7] && !on && takimTam(v[7]); cal(t ? 'buyuk' : 'coin'); kaydet(); yine(); if (t) bilgiVer(`${TAKIM[v[7]][0]} tamam!`, `${TAKIM[v[7]][2]}.`); }], ['Vazgeç', null, 'krem']]); });
  bag('[data-t]', b => { const k = b.dataset.t, v = TEMA[k]; if (S.temalar.includes(k)) { S.tema = k; cal('iyi'); kaydet(); return yine(); } secenek(v[0], `${v[4]}.`, [[`Evi yenile (${v[1]} coin)`, () => { S.coin -= v[1]; S.temalar.push(k); S.tema = k; cal('buyuk'); kaydet(); yine(); }], ['Vazgeç', null, 'krem']]); });
}
// ---------- karakter seçimi ----------
function cinsiyet() {
  nesilKur(); SECIM = true;
  const y = (g, t, c, r) => `<button class="yarim" data-g="${g}" style="background:${r}">${kisi(c, 1)}<b>${t}</b></button>`;
  ekran(`<div class="ust" style="background:var(--krem)"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><h2 style="font-size:25px">Nasıl başlamak istersin?</h2></div>${y('k', 'Kadın', ID.k0, '#e8ad4c')}${y('e', 'Erkek', ID.e0, '#5f9e93')}`);
  bag('#g', menu); bag('[data-g]', b => liste(b.dataset.g));
}
function liste(g, filtre = 'Hepsi', kay = 0) {
  SECIM = true; const hep = KADRO.filter(c => c.g === g), kat = ['Hepsi', 'Kilolu', 'Atletik', ...new Set(hep.map(c => c.kat))];
  const uy = c => filtre === 'Hepsi' || c.kat === filtre || BEDEN[c.look[3]] === filtre;
  const l = hep.filter(uy);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><div><h2 style="font-size:25px">Kim olacaksın?</h2><small class="soluk" style="font-weight:700">${l.length} ${g === 'k' ? 'kadın' : 'erkek'}</small></div></div>
  <div class="cipler">${kat.map(k => `<button data-k="${k}" aria-pressed="${k === filtre}">${k}</button>`).join('')}</div>
  <div class="kaydir" id="lst" style="flex:1"><div class="izgara">${l.map(c => `<button class="kisikart" data-c="${c.id}" style="background:${zemin(c)}">${kucuk(c)}<div><b>${c.ad}, ${c.yas}</b><small>${evliMi(c.id) ? `${ilk(ID[esiKim(evliMi(c.id), c.id)])} ile evli` : c.is}</small></div></button>`).join('')}</div></div>
  <div class="sabit"><button class="btn sari" id="rast">Rastgele seç</button></div>`, 'duz');
  const L = $('#lst'); L.scrollTop = kay; const on = $('.cipler [aria-pressed=true]'); on.parentNode.scrollLeft = on.offsetLeft - 120;
  bag('#g', cinsiyet); bag('[data-k]', b => liste(g, b.dataset.k)); bag('#rast', () => dosyaSec(sec(l), g, filtre, L.scrollTop)); bag('[data-c]', b => dosyaSec(ID[b.dataset.c], g, filtre, L.scrollTop));
}
function dosya(c, m = 0) {
  const [a, b] = c.hs, art = [...c.sev].map(x => TARZ[x][1]).filter(Boolean);
  return `<div class="portre" style="background:${zemin(c)}">${kisi(c, m)}<div class="ad"><h2>${tamAd(c)}, ${c.yas}</h2><b>${c.is}</b></div></div>
  <blockquote>“${c.soz}”</blockquote><p>${c.bio}</p>
  <div><span class="etk">${BEDEN[c.look[3]]}</span> <span class="etk">${c.kat}</span></div>
  <dl>${evliMi(c.id) ? `<div><dt>Evli</dt><dd>${tamAd(ID[esiKim(evliMi(c.id), c.id)])} ile, kasabada</dd></div>` : ''}${flortKim(c.id) ? `<div><dt>Şu an</dt><dd>${tamAd(ID[flortKim(c.id)])} ile görüşüyor</dd></div>` : ''}${c.ana ? `<div><dt>Ailesi</dt><dd>${c.ana.map(i => ID[i] ? tamAd(ID[i]) : '').join(' ve ')}</dd></div>` : ''}<div><dt>İlgi alanı</dt><dd>${c.hobi}</dd></div><div><dt>Yemek</dt><dd>${c.yemek}</dd></div><div><dt>Müzik</dt><dd>${c.muzik}</dd></div><div><dt>İçki</dt><dd>${ALKOL[c.alkol]}</dd></div><div><dt>Sevdiği renk</dt><dd>${RENK[c.renk][0]}</dd></div><div><dt>Hayali</dt><dd>${c.hayal}</dd></div><div><dt>Sinir olduğu</dt><dd>${c.sinir}</dd></div>
  <div><dt>Artı puan</dt><dd class="arti">${art.join('. ')}</dd></div><div><dt>Eksi puan</dt><dd class="eksi">${[...c.gic].map(x => TARZ[x][2]).join('. ')}</dd></div>
  <div><dt>Çevresi</dt><dd>${GRUBU[c.id].ad}: ${GRUBU[c.id].u.filter(x => x !== c.id).slice(0, 4).map(x => tamAd(ID[x])).join(', ')}</dd></div><div><dt>Sevdiği ortam</dt><dd>${S && (S.bilgi[c.id] || S.ben === c.id) || !S ? c.mk.map(x => MEKAN[x][0]).join(', ') : '<span class="soluk">Bilmiyorsun. Arkadaşlarına sor.</span>'}</dd></div>
  <div><dt>Hediye ipucu</dt><dd>${HEDIYE[a][2]}${b ? '. ' + HEDIYE[b][2] : ''}. ${c.hk.map(x => HEDIYE[x][3]).join('. ')}</dd></div>
  <div><dt>Zorluk</dt><dd>${['Kolay ısınır', 'Biraz naz yapar', 'Zor beğenir', 'Çok seçici', 'Neredeyse imkansız'][c.zor - 1]}</dd></div></dl>`;
}
function dosyaSec(c, g, f, kay) {
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><div class="bos"></div><span class="hap">${COIN}${MAAS[c.kat]} maaş</span></div><div class="kaydir" style="flex:1;padding:0 14px 110px;display:grid;gap:14px;align-content:start">${dosya(c)}</div><div class="sabit"><button class="btn" id="bas">${evliMi(c.id) ? `${ilk(c)} olarak evli hayata gir` : S && S.kas.kis[c.id] ? 'Kaldığın yerden devam et' : `${ilk(c)} olarak başla`}</button></div>`, 'duz');
  bag('#g', () => liste(g, f, kay));
  bag('#bas', () => { if (S) return gec(c.id); S = yeniDurum(c.id); S.ofis = kar(KADRO.filter(x => x.id !== c.id)).slice(0, 2).map(x => x.id); sokakDoldur(); giyin(); cal('buyuk'); gez('ev', null, 'Burası senin evin. Zemine dokunarak gez. Sağ üstteki telefonla ilk eşleşmene bakabilirsin.'); });
}

// ---------- durum yardımcıları ----------
const uyar = (a, b) => a.id !== b.id && !mesgul(b.id) && ist(a, b) && ist(b, a);
const ist = (a, b) => akran(a, b) && a.g !== b.g;
const esik = c => 55 + c.zor * 8, rehEn = () => 4 + bina('pos');
const rel = id => S.rehber.find(r => r.id === id);
const evde = r => r && (r.asama === 'ev' || r.asama === 'evli'), birlikte = r => r && (r.asama === 'sevgili' || evde(r));
const sevgili = () => S.rehber.find(birlikte);
// taşınmak ve evlenmek için hem bağ hem zaman gerekir
const tasinir = r => r.bag >= 75 && S.gun - (r.svGun || 0) >= 5, evlenir = r => r.bag >= 95 && S.gun - (r.tasGun || 0) >= 7;
const deger = r => birlikte(r) ? r.bag : r.puan;
const oyna = (r, d) => { const k = birlikte(r) ? 'bag' : 'puan'; r[k] = sinir(Math.round(r[k] + d), 0, 100); };
const yeniRel = (id, puan = 10) => { if (yet('Ünlü')) puan = Math.min(60, puan + 10); if (yet('Akademi')) S.bilgi[id] = 1; const r = { id, puan, date: 0, asama: 'flort', yalan: [], konu: [], hediye: [], mekan: [], olay: [], ara: 0, hafta: 0, tarih: S.gun }; S.rehber.push(r); S.kas.es = S.kas.es.filter(e => e.a !== id && e.b !== id); if (!S.gorulen.includes(id)) S.gorulen.push(id); tanis(id); saydir('num'); return r; };
const kapat = (id, neden, t) => { const r = rel(id); if (!r) return; if (r.asama === 'evli') bosan(id); S.rehber = S.rehber.filter(x => x !== r); S.gecmis = S.gecmis.filter(x => x.id !== id); S.gecmis.unshift({ id, n: neden, d: r.date, h: r.hafta || 0, tarih: S.gun, t: t || 'notr' }); };
const yor = n => { S.enerji = sinir(S.enerji - n, 0, enMax()); };
const eskisi = id => S.gecmis.find(x => x.id === id);
const maas = () => Math.round(MAAS[ID[S.ben].kat] * (1 + S.zam * .15) * (1 + bina('kut') * .1) * (1 + bina('gar') * .06) * (takimTam('neo') ? 1.15 : 1));
const sokakDoldur = () => { // sokakta bugün kimler var: tanıdık çevresi daha sık çıkar
  const cevre = [...S.rehber, ...S.gecmis].map(x => x.id), yakin = KADRO.filter(c => c.id !== S.ben && !rel(c.id) && cevre.some(i => arkadas(i, c.id))), esk = S.gecmis.map(x => ID[x.id]);
  const l = []; if (yakin.length) l.push(sec(yakin)); if (esk.length && Math.random() < .35) l.push(sec(esk)); while (l.length < 6) { const x = sec(KADRO); if (x.id !== S.ben && !birlikte(rel(x.id)) && !l.includes(x)) l.push(x); }
  S.sokak = [...new Set(l.map(c => c.id))]; const kalan = kar(KADRO.filter(c => c.id !== S.ben && !S.sokak.includes(c.id) && !birlikte(rel(c.id)))).map(c => c.id); S.pazar = kalan.slice(0, 2); S.meydan = kalan.slice(2, 5); S.konusulan = [];
};
const secenek = (b, m, ops) => { const k = katman(`${b ? `<h2 style="font-size:26px">${b}</h2>` : ''}${m ? `<p>${kckTarif(m)}</p>` : ''}${ops.map(([t, , cls = '', alt = '', kpl], i) => `<button class="btn ${cls}" data-s="${i}" ${kpl ? 'disabled' : ''}>${t}${alt ? `<small>${alt}</small>` : ''}</button>`).join('')}`); $$('[data-s]', k).forEach(x => x.addEventListener('click', () => { cal('tik'); k.remove(); const f = ops[+x.dataset.s][1]; f && f(); })); return k; };

// ---------- kuş bakışı gezinti ----------
// Koordinatlar haritanın yüzdesi. yol: yürünebilir alanlar, engel: içinden geçilmeyenler, nokta: [ad, etiket x, y, varış x, y, işlev]
const HARITA = {
  ev: { ad: 'Evin', img: 0, boy: 13.4, giris: [50, 75], yol: [[34, 27, 50, 46], [52, 27, 77, 37], [52, 30, 62, 46], [38, 42, 78, 77], [24, 40, 60, 48], [14, 38, 50, 45], [18, 65, 78, 77]], engel: [],
    nokta: [['Yatak', 23, 28, 35, 33, () => uyu()], ['Mutfak', 57, 19, 58, 30, () => mutfak()], ['Gardırop', 79, 70, 74, 69, () => butik(false)], ['Dışarı çık', 50, 84, 50, 76, () => gez('sokak', [38, 82])]] },
  sokak: { ad: 'Mahalle', img: 1, boy: 10.6, giris: [50, 70], yol: [[42, 4, 60, 42], [22, 39, 88, 45], [20, 44, 66, 61], [60, 44, 88, 57], [41, 58, 62, 97], [33, 63, 45, 97], [62, 40, 90, 45], [60, 76, 78, 84], [12, 38, 42, 42], [33, 57, 66, 66], [4, 46, 24, 55], [76, 46, 97, 53]], engel: [[50, 51.5, 26, 9.4], [37.5, 83.5, 4, 2.4]],
    nokta: [['Evin', 21, 74, 37, 88, () => gez('ev')], ['Ofis', 22, 22, 24, 40, () => S.saat > 0 ? bilgiVer('Ofis kapalı', 'Bu saatte sadece temizlik görevlisi var. Sabah gel.') : gez('ofis')], ['Market', 80, 30, 78, 43, () => S.saat > 1 ? bilgiVer('Market kapandı', 'Kepenkler inmiş. Yarın yine açılır.') : gez('market')], ['Butik', 74, 14, 58, 16, () => butik(true), '', '', 'butik'], ['Mobilyacı', 38, 12, 45, 14, () => mobilyaci(), '', '', 'mobilya'], ['Kafe', 50, 46, 29, 57, () => kafe(), '', '', 'kafe'], ['Park', 78, 72, 72, 80, () => park()], ['Gezgin satıcı', 78, 55, 72, 55, () => satici(), 'satici', '', 'mobilya', () => !GEZ && satVar()]],
    ek: () => !GEZ && satVar() && acik('mobilya') ? '<img class="esya" src="img/araba.webp" alt="" style="left:80%;top:54%;width:17%;z-index:540">' : '',
    alt: () => `<div class="kasalt tek"><div class="sira"><button class="btn sari ${gorevHedef('sokak', 'Kasaba') ? 'parla' : ''}" id="kasgit">Kasabaya git</button>${WEB ? '<button class="btn" id="arkgit">Arkadaşlar</button>' : ''}</div></div>`, bag: () => { bag('#kasgit', () => gez('m1')); bag('#arkgit', arkadaslar); } },
  ofis: { ad: 'Ofis', img: 2, boy: 10.6, giris: [50, 80], yol: [[43, 28, 57, 90], [32, 48.5, 60, 52], [38, 27, 72, 32], [44, 80, 66, 88]], engel: [],
    nokta: [['Masan', 24, 47, 35, 50.5, () => S.isGun === S.gun ? patron() : S.enerji < 35 ? yorgun() : mesai()], ['Çıkış', 50, 92, 50, 87, () => gez('sokak', [30, 41])]] },
  market: { ad: 'Market', img: 3, boy: 11, giris: [50, 74], yol: [[28, 30, 64, 77], [64, 57, 84, 77], [40, 77, 60, 92]], engel: [],
    nokta: [['Hediye rafı', 50, 21, 50, 32, () => raf()], ['Çıkış', 50, 95, 50, 88, () => gez('sokak', [74, 44])]] }
};
const GX = 50, GY = 90;
const yurunur = (h, x, y) => h.yol.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) && !h.engel.some(e => ((x - e[0]) / e[2]) ** 2 + ((y - e[1]) / e[3]) ** 2 < 1);
function izgara(h) { if (!h.g) { h.g = []; for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) h.g.push(yurunur(h, (i + .5) * 100 / GX, (j + .5) * 100 / GY)); } return h.g; }
const enYakin = (h, x, y) => { const g = izgara(h); let b = -1, bd = 1e9; g.forEach((v, k) => { if (!v) return; const d = (((k % GX) + .5) * 2 - x) ** 2 * .32 + ((Math.floor(k / GX) + .5) * 100 / GY - y) ** 2; if (d < bd) { bd = d; b = k; } }); return b; };
const nokt = k => [((k % GX) + .5) * 2, (Math.floor(k / GX) + .5) * 100 / GY];
function rota(h, a, b) {
  const g = izgara(h), s = enYakin(h, ...a), e = enYakin(h, ...b), on = new Int32Array(g.length).fill(-1), q = [s]; on[s] = s;
  let son = s, sm = 1e9; for (let i = 0; i < q.length && on[e] < 0; i++) { const k = q[i], x = k % GX, y = Math.floor(k / GX), um = (x - e % GX) ** 2 + (y - Math.floor(e / GX)) ** 2; if (um < sm) { sm = um; son = k; } for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const X = x + dx, Y = y + dy, n = Y * GX + X; if (X < 0 || Y < 0 || X >= GX || Y >= GY || !g[n] || on[n] >= 0 || (dx && dy && !(g[y * GX + X] && g[Y * GX + x]))) continue; on[n] = k; q.push(n); } }
  const y = []; for (let k = on[e] < 0 ? son : e; k !== s; k = on[k]) y.unshift(nokt(k));
  const acik = (p, r) => { const n = Math.ceil(Math.max(Math.abs(p[0] - r[0]), Math.abs(p[1] - r[1]) * 1.8) / .8); for (let i = 1; i < n; i++) if (!yurunur(h, p[0] + (r[0] - p[0]) * i / n, p[1] + (r[1] - p[1]) * i / n)) return false; return true; };
  const o = []; let p = a; for (let i = 0; i < y.length;) { let j = y.length - 1; while (j > i && !acik(p, y[j])) j--; o.push(y[j]); p = y[j]; i = j + 1; } return o;
}
const PANT = ['#2b2f45', '#3c2a24', '#22333a', '#4a3b32', '#30303a'];
const ZAMAN = ['Sabah', 'Akşam', 'Gece'];
function ustCubuk() { const bek = S.bekle.length; return `<div class="ust"><button class="yuvar" id="ay" aria-label="Menü">${IK.menu}</button>${GEZ ? '<span class="hap gunhap" style="padding-left:14px">' : `<button class="hap gunhap" id="tkv" aria-label="Takvim">${takIk()}`}<span>${MEVKISA[mevsim()]} ${mgun()}<small>${ZAMAN[S.saat]}</small></span><span class="enerji" role="img" aria-label="Enerji ${S.enerji}"><i style="height:${S.enerji / enMax() * 100}%;background:${S.enerji < 35 ? 'var(--ates)' : 'var(--iyi)'}"></i></span>${GEZ ? '</span>' : '</button>'}<div class="bos"></div><span class="hap">${COIN}${S.coin}</span>${GEZ ? '' : `<button class="yuvar ${gorevHedef(S.yer, 'Telefon') ? 'parla' : ''}" id="tel" aria-label="Telefon">${IK.tel}${bek ? `<b class="rozet">${bek}</b>` : ''}</button>`}</div>`; }
const bilgiVer = (b, m) => secenek(b, m, [['Tamam']]);
const yorgun = () => bilgiVer('Çok yorgunsun', 'Buna enerjin yetmiyor. Bir şeyler ye ya da git uyu.');
const KONUS_IK = { yeni: '<svg viewBox="0 0 30 26"><path d="M5 1h20a4 4 0 014 4v10a4 4 0 01-4 4h-6l-4 6-4-6H5a4 4 0 01-4-4V5a4 4 0 014-4z" fill="#fff"/><circle cx="9" cy="10" r="2.200" fill="#2e141b"/><circle cx="15" cy="10" r="2.200" fill="#2e141b"/><circle cx="21" cy="10" r="2.200" fill="#2e141b"/></svg>', sev: '<svg viewBox="0 0 30 26"><path d="M15 25C4 17 2 11 2 8a6.500 6.500 0 0113-2 6.500 6.500 0 0113 2c0 3-2 9-13 17z" fill="#f4502f" stroke="#fff" stroke-width="2"/></svg>' };
// Haritada dokunuş parmak kalkınca işlenir: hızlı kaydırmadan sonra tarayıcı ilk 'click'i yutabiliyor. Arkadan gelen asıl 'click' burada durur.
let hayalet = null, elVar = -1e4;
addEventListener('click', v => { if (v.isTrusted && v.detail && hayalet && performance.now() - hayalet[0] < 400 && Math.hypot(v.clientX - hayalet[1], v.clientY - hayalet[2]) < 32) { hayalet = null; v.stopPropagation(); v.preventDefault(); } }, true);
function gez(yer, bas, not) { sayGel();
  if ((yer === 'ark' && !ARK.d) || (yer === 'arkev' && !arkUye(ARK.ev))) { yer = 'sokak'; bas = null; } arkGecis(yer); if (arkDvt && yer === 'ev') setTimeout(() => $('#hr') && !$('.katman') && arkDavetGoster(), 900);
  if (!HARITA[yer]) yer = 'ev'; SECIM = false; if (yer === 'ev') evEngel(); if (/^m\d/.test(yer) && !GEZ && S.yer !== yer) saydir('kasaba');
  const h = HARITA[yer]; if (h.kur) h.kur(); S.kas.gazete = S.kas.gazete || null; if (S.bekleyen) { S.coin += S.bekleyen; S.bekleyen = 0; } S.yer = yer === 'sen' ? 'sokak' : yer; const yeniYer = acBak(); if (yeniYer) not = (not ? not + ' ' : '') + yeniYer; kaydet();
  const sv = sevgili(), l = i => (i || []).filter(x => ID[x]).map(x => [ID[x]]), npc = GEZ || h.npc ? h.npc || [] : yer === 'sokak' ? l(S.sokak) : yer === 'ofis' ? l(S.ofis) : yer === 'market' ? l(S.pazar) : yer === 'ev' && sv && evde(sv) ? [[ID[sv.id]]] : [];
  if (typeof h.ek === 'function') h.ekc = h.ek(); let p = [...(bas || h.giris)], yol = [], var1 = null, son = 0;
  // gezinen insanlar: çiftlerin ikincisi (n[3] === '') eşinin yanında yürür
  const N = npc.map((n, i) => { const es = n[3] === '' ? 1 : 0; return { c: n[0], es, p: es ? null : n[1] ? [n[1], n[2]] : rastYer(h), yol: [], dur: .4 + Math.random() * 4, faz: Math.random() * 6, yon: Math.random() < .5 ? 0 : 1, ay: Math.random() < .5 }; }); N.forEach((n, i) => { if (n.es) n.p = [N[i - 1].p[0] + 5.6, N[i - 1].p[1] + .3]; });
  const EK = [], isaret = c => { if (h.isr) return h.isr(c); if (GEZ || S.konusulan.includes(c.id)) return ''; const r = rel(c.id); return r ? KONUS_IK.sev : taniyor(c.id) ? '' : KONUS_IK.yeni; };
  const e = ekran(`<div class="harita" id="hr"><img src="img/harita${mevImg(h.img)}.webp" alt="${h.ad}, kuş bakışı" draggable="false">${yer === 'ev' ? esyaCiz() : (typeof h.ek === 'function' ? h.ekc : h.ek) || ''}${N.map((n, i) => yuruyen(n.c, h.boy, 'npc', i, n.es ? '' : isaret(n.c))).join('')}${yuruyen(ID[S.ben], h.boy, 'ben')}${S.saat ? `<div class="tul t${S.saat}"></div>` : ''}${h.nokta.map((n, i) => (n[8] && !acik(n[8])) || (n[9] && !n[9]()) ? '' : `<button class="yerad ${n[6] || ''} ${gorevHedef(yer, n[0]) ? 'hdf' : ''}" data-y="${i}" style="left:${n[1]}%;top:${n[2]}%" ${n[7] ? `aria-label="${n[7]}"` : ''}>${n[0]}</button>`).join('')}</div>${mevsimCiz(yer)}${h.yalin ? `<div class="ust"><span class="hap" style="padding-left:14px">${h.ad}</span></div>` : ustCubuk() + gorevCubuk()}${typeof h.alt === 'function' ? h.alt() : h.alt || ''}${not ? `<button class="notbalon">${kckTarif(not)}</button>` : ''}`, 'gezi');
  const t0 = tur, H = $('#hr'), B = { el: $('.ben', H), p, yol: [], faz: 0, yon: 0, ay: false }; N.forEach((n, i) => n.el = $(`[data-p="${i}"]`, H));
  // ekranın kullanılabilir bölgesi: üst çubukların altı ile alt çubuğun üstü arası
  let W = 1, Y = 1, G = 1, U = 0, V = 0, A = 1, kx = null, ky = null, ox = 0, oy = 0, pan = null, blok = 0, sonK = '', gidAd = null; const E_ = $$('.yerad:not(.mini):not(.kapi)', H).map(el => ({ el, n: h.nokta[+el.dataset.y] }));
  const yerlestir = u => { u.el.style.transform = `translate3d(${(u.p[0] * W / 100).toFixed(1)}px,${(u.p[1] * Y / 100).toFixed(1)}px,0) translate(-50%,-87%)`; const z = Math.round(u.p[1] * 10); if (u.z !== z) u.el.style.zIndex = u.z = z; }, kare = (u, yur) => { const f = u.el.lastElementChild, k = yur ? 1 + Math.floor(u.faz) % ADIMS : 0, a = k + '/' + u.yon + u.ay; if (u.an === a) return; u.an = a; f.style.backgroundPosition = `${k / ADIMS * 100}% ${u.yon / (YONS - 1) * 100}%`; f.style.transform = u.ay ? 'scaleX(-1)' : ''; };
  // u birimini yolunda ilerletir; true: hâlâ yürüyor
  const yuru = (u, d, hiz) => { let kalan = d * hiz; const once = u.p; while (kalan > 0 && u.yol.length) { const [x, y] = u.yol[0], dx = (x - u.p[0]) * .5625, dy = y - u.p[1], m = Math.hypot(dx, dy); if (m <= kalan) { u.p = [x, y]; kalan -= m; u.yol.shift(); } else { u.p = [u.p[0] + dx / m * kalan / .5625, u.p[1] + dy / m * kalan]; kalan = 0; } }
    const dx = (u.p[0] - once[0]) * .5625, dy = u.p[1] - once[1], m = Math.hypot(dx, dy); if (m > 1e-4) { yonVer(u, dx, dy); u.faz += m / (h.boy * .135); if (u === B && (u.toz = (u.toz || 0) + m) > h.boy * .54) { u.toz = 0; const z = document.createElement('i'); z.className = 'toz'; z.style.cssText = `left:${u.p[0]}%;top:${u.p[1]}%;z-index:${Math.round(u.p[1] * 10) - 1}`; H.append(z); setTimeout(() => z.remove(), 560); } } yerlestir(u); return u.yol.length > 0; };
  const yonVer = (u, dx, dy) => { u.yon = Math.round(Math.atan2(Math.abs(dx), dy) / (Math.PI / 4)); if (Math.abs(dx) > 1e-3) u.ay = dx < 0; };
  const olcu = () => { const r = e.getBoundingClientRect(), alt = $('.kasalt', e), hd = $('.hud', e) || $('.ust', e); G = r.width; U = hd.getBoundingClientRect().bottom - r.top + 4; const nb = $('.notbalon', e); V = nb ? nb.getBoundingClientRect().bottom - r.top + 2 : U; A = alt ? alt.getBoundingClientRect().top - r.top + 10 : r.height - (parseFloat(getComputedStyle(e).paddingBottom) || 0);
    W = Math.max(G, (A - U) * 9 / 16); Y = W * 16 / 9; H.style.width = W + 'px'; H.style.height = Y + 'px'; const eskiK = [kx, ky]; for (const x of E_) { x.g = x.el.offsetWidth / 2; x.b = x.el.offsetHeight / 2; } sonK = ''; [B, ...N, ...EK].forEach(yerlestir); if (eskiK[0] !== null) { [kx, ky] = eskiK; kam(); } else kam(true); };
  // kamera oyuncuyu izler; parmakla kaydırınca (ox, oy) kadar uzaklaşır
  const kam = an => { const fx = G / 2 - B.p[0] / 100 * W, fy = (U + A) / 2 - B.p[1] / 100 * Y, tx = sinir(fx + ox, G - W, 0), ty = sinir(fy + oy, A - Y, U); if (pan) { ox = tx - fx; oy = ty - fy; } if (!pan && B.yol.length) { ox *= .9; oy *= .9; } const k = an || kx === null ? 1 : .14; kx = kx === null ? tx : kx + (tx - kx) * k; ky = ky === null ? ty : ky + (ty - ky) * k; if (Math.abs(tx - kx) < .3) kx = tx; if (Math.abs(ty - ky) < .3) ky = ty; const s = kx.toFixed(1) + ',' + ky.toFixed(1); if (s === sonK) return; sonK = s; H.style.transform = `translate3d(${kx.toFixed(1)}px,${ky.toFixed(1)}px,0)`; kenar(); };
  // ekran dışında kalan yer etiketleri kenarda bekler, böylece her yer hep dokunulabilir
  const kenar = () => { const kon = []; for (const x of E_) { const X = kx + x.n[1] / 100 * W, Q = ky + x.n[2] / 100 * Y; x.X = X; x.Q = Q; x.a = sinir(X, x.g + 6, G - x.g - 6); x.q = sinir(Q, V + x.b + 4, A - x.b - 6); kon.push(x); }
    kon.sort((a, b) => a.q - b.q || a.n[2] - b.n[2]); for (let i = 1; i < kon.length; i++) for (let j = 0; j < i; j++) { const a = kon[j], b = kon[i]; if (Math.abs(a.a - b.a) < a.g + b.g + 5 && Math.abs(a.q - b.q) < a.b + b.b + 5) b.q = a.q + a.b + b.b + 6; } for (const x of kon) { x.el.style.setProperty('--dx', (x.a - x.X).toFixed(1) + 'px'); x.el.style.setProperty('--dy', (x.q - x.Q).toFixed(1) + 'px'); } };
  [B, ...N].forEach(u => kare(u, false)); const izle = new ResizeObserver(() => tur === t0 ? olcu() : izle.disconnect()); izle.observe(e); olcu(); if (h.canli) h.canli({ t0, h, H, B, N, EK, yerlestir, kare });
  H.addEventListener('pointerdown', v => { if (!v.isPrimary) return; pan = null; elVar = performance.now(); const hdf = v.target, b = { t: performance.now(), x: v.clientX, y: v.clientY, ox: kx - (G / 2 - B.p[0] / 100 * W), oy: ky - ((U + A) / 2 - B.p[1] / 100 * Y) }; const surukle = q => { if (tur !== t0) return bit(); const dx = q.clientX - b.x, dy = q.clientY - b.y; if (!pan && Math.hypot(dx, dy) < 12) return; pan = b; ox = b.ox + dx; oy = b.oy + dy; kam(true); }, bit = q => { removeEventListener('pointermove', surukle); removeEventListener('pointerup', bit); removeEventListener('pointercancel', bit); const uz = q ? Math.hypot(q.clientX - b.x, q.clientY - b.y) : 99, dok = q && q.type === 'pointerup' && !v.button && tur === t0 && (!pan || (uz < 30 && performance.now() - b.t < 450)); if (pan && dok) { ox = b.ox; oy = b.oy; } if (pan) blok = performance.now(); pan = null; if (dok && hdf.isConnected) { hayalet = [performance.now(), q.clientX, q.clientY]; hdf.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: q.clientX, clientY: q.clientY })); } }; addEventListener('pointermove', surukle); addEventListener('pointerup', bit); addEventListener('pointercancel', bit); });
  H.addEventListener('click', v => { if (v.isTrusted && v.detail && performance.now() - blok < 80) { v.stopPropagation(); v.preventDefault(); } }, true);
  const git = (hedef, f, ad) => { if (ad && ad === gidAd && B.yol.length && f) { var1 = null; B.yol = []; return f(); } gidAd = ad; const im = document.createElement('i'); im.className = 'iz'; im.style.left = hedef[0] + '%'; im.style.top = hedef[1] + '%'; H.append(im); setTimeout(() => im.remove(), 520);  N.forEach(n => { if (n.bekle) { n.bekle = 0; n.dur = 1; } }); B.yol = rota(h, B.p, hedef); var1 = f; h.gitti && h.gitti(); const n = $('.notbalon'); if (n) { n.remove(); olcu(); } if (!B.yol.length) { var1 = null; f && f(); } };
  const adim = t => {
    if (tur !== t0) return; const d = Math.min(120, t - (son || t)) / 1000; son = t; if (B.yol.length) elVar = performance.now(); if (e.nextElementSibling && !B.yol.length && !EK.length) return void requestAnimationFrame(adim); // üstte pencere açıkken harita bekler
    if (B.yol.length) { const sur = yuru(B, d, 36); kare(B, sur); if (!sur && var1) { const f = var1; var1 = null; f(); if (tur !== t0) return; } } else if (son) kare(B, false);
    N.forEach((n, i) => {
      if (n.es) { const o = N[i - 1]; n.p = [o.p[0] + 5.6, o.p[1] + .3]; n.yon = o.yon; n.ay = o.ay; n.faz = o.faz + 4; yerlestir(n); return kare(n, o.yol.length > 0); }
      if (n.bekle) return kare(n, false); if (n.yol.length) { const s = yuru(n, d, n.hiz || 9.5); kare(n, s); if (!s) n.dur = 1.5 + Math.random() * 5; } else if ((n.dur -= d) <= 0) { const y = rastYer(h, n.p, N[i + 1] && N[i + 1].es); n.yol = rota(h, n.p, y).slice(0, 40); if (!n.yol.length) n.dur = 2; } });
    EK.forEach(u => kare(u, yuru(u, d, 36))); kam(); requestAnimationFrame(adim);
  }; requestAnimationFrame(adim);
  H.addEventListener('click', ev => { if (ev.target.closest('button')) return; const pt = ev.target.closest('.esya'); if (pt && /kedi|kopek/.test(pt.dataset.e)) { const k = S.esya[pt.dataset.e]; return git([k[0] + 7, k[1] + 1], () => { cal('iyi'); if (S.sevGun !== S.gun) { S.sevGun = S.gun; yor(-8); gez('ev', B.p, `${pt.dataset.e === 'm_kedi' ? 'Tarçın mırladı' : 'Karamel kuyruğunu salladı'}. Enerjin 8 arttı.`); } }); } const r = H.getBoundingClientRect(); git([(ev.clientX - r.left) / r.width * 100, (ev.clientY - r.top) / r.height * 100]); });
  bag('[data-y]', b => { const n = h.nokta[+b.dataset.y]; git([n[3], n[4]], n[5], 'y' + b.dataset.y); }, H);
  bag('[data-p]', b => { if (h.vur) return h.vur(+b.dataset.p); const n = N[+b.dataset.p], o = n.es ? N[+b.dataset.p - 1] : n, sol = B.p[0] < n.p[0]; git([n.p[0] + (sol ? -7 : 7), n.p[1] + .5], () => h.npcf ? h.npcf(n.c.id) : karsilas(n.c)); if (tur !== t0) return; o.bekle = 1; o.yol = []; o.yon = 1; o.ay = sol; }, H); if (h.bag) h.bag(H);
  yanBag(); gorevBag(); bag('#tkv', takvim); bag('#ay', () => ayarlar(true)); bag('#tel', () => telefon()); bag('.notbalon', b => { b.remove(); olcu(); }); setTimeout(() => { const n = tur === t0 && $('.notbalon'); if (n) { n.remove(); olcu(); } }, 2500 + (not || '').length * 55);
}
// yürünebilir alanda rastgele bir nokta; p verilirse çok uzağa gitmez
function rastYer(h, p, cift) { for (let i = 0; i < 40; i++) { const a = sec(h.yol), x = a[0] + 2 + Math.random() * Math.max(1, a[2] - a[0] - 4 - (cift ? 6 : 0)), y = a[1] + 2 + Math.random() * Math.max(1, a[3] - a[1] - 4); if ((!p || Math.hypot((x - p[0]) * .56, y - p[1]) < 32) && !h.engel.some(q => ((x - q[0]) / (q[2] + 2)) ** 2 + ((y - q[1]) / (q[3] + 2)) ** 2 < 1)) return [x, y]; } return p ? [...p] : [...h.giris]; }
const ev = not => gez('ev', null, not);

// ---------- ev ve şehir işlevleri ----------
function uyu() {
  if (S.saat === 0 && S.enerji > 60) return secenek('Daha sabah', 'Uyursan günün geri kalanını atlarsın.', [['Yine de uyu', () => geceGec()], ['Vazgeç', null, 'krem']]);
  geceGec();
}
function geceGec() {
  saydir('uyku');
  const haber = []; S.gun++; S.saat = 0; S.enerji = enMax(); S.pas = 0; if (yet('Hizmet')) S.coin += 25;
  for (const r of [...S.rehber]) { r.ara = (r.ara || 0) + 1; if (birlikte(r)) { r.bag = sinir(r.bag - (r.ara > 3 ? 5 : esyaVar('kedi') ? 0 : 1), 0, 100); if (evde(r)) S.coin += 25; if (r.ara <= 3 && yet('Doğa')) r.bag = Math.min(100, r.bag + (esyaVar('kedi') ? 0 : 1)); if (r.ara === 4) haber.push(`${ilk(ID[r.id])} ihmal edildiğini hissediyor.`); if (r.bag <= 0) { haber.push(`${ilk(ID[r.id])} bir not bıraktı: "Seni beklemekten yoruldum." Ayrıldınız.`); kapat(r.id, 'Seni terk etti', 'kotu'); } } else if (r.ara > 4) { r.puan -= 4; if (r.puan <= 0) { haber.push(`${ilk(ID[r.id])} artık yazmıyor.`); kapat(r.id, 'Uzun süre aramadın'); } } }
  dogumGece(haber); lafGece(haber); soylentiGece(); bahceGece(haber); if (takimTam('nadir')) { S.coin += 50; haber.push('Komşular koleksiyonunu görmeye gelmiş, kavanozda 50 coin var.'); } haber.push(...kasabaGece()); biletGece(haber); haber.unshift(...bugunNe()); sokakDoldur(); kaydet(); tur++; const g = document.createElement('button'); g.className = 'gece'; g.innerHTML = `<span>Gün ${S.gun}${haber.length ? `<small>${haber.join('<br>')}</small>` : ''}</span>`; app.append(g);
  g.addEventListener('click', () => { g.remove(); entrika(); });
}
function mutfak() { const dolu = S.enerji >= enMax(), ye = (p, n, m) => () => { S.coin -= p; yor(-n); cal(p ? 'coin' : 'iyi'); gez('ev', [58, 30], `${m} Enerjin ${S.enerji}.`); }; secenek('Mutfak', dolu ? 'Enerjin dolu, dolap seni bekler.' : `Enerjin ${S.enerji}/${enMax()}. Uyuyunca da dolar.`, [['Dünden kalan makarna', () => { S.evGun = S.gun; ye(0, 20 + bina('fir') * 15, bina('fir') ? 'Fırından taze ekmek de vardı.' : 'Soğuk ama güzel.')(); }, '', S.evGun === S.gun ? 'Bugün yedin' : `Bedava, ${20 + bina('fir') * 15} enerji`, dolu || S.evGun === S.gun], ['Sandviç söyle', ye(12, 25, 'Sandviç iyi geldi.'), 'sari', '12 coin, 25 enerji', dolu || S.coin < 12], ['Sıcak yemek söyle', ye(24, 55, 'Sıcak yemek gibisi yok.'), 'sari', '24 coin, 55 enerji', dolu || S.coin < 24], ['Kapat', null, 'krem']]); }
function raf(kay = 0) {
  const k = katman(`<h2 style="font-size:26px">Hediye rafı</h2><p>Buradan alırsan yüzde ${20 + bina('cic') * 6} ucuz. Aldıkların çantanda durur. Coin: <b>${S.coin}</b></p><div class="hediyeler">${Object.entries(HEDIYE).filter(([k]) => k !== 'mg').map(([k, v]) => { const f = Math.round(v[1] * (.8 - bina('cic') * .06)); return `<button class="sec" style="background:#fff" data-al="${k}" ${f > S.coin ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${COIN} ${f}</span>${S.canta[k] ? `<small>Çantada ${S.canta[k]}</small>` : ''}</button>`; }).join('')}</div><button class="btn" id="tm">Tamam</button>`);
  const kr = $('.kart', k); kr.scrollTop = kay; bag('[data-al]', b => { const x = b.dataset.al; S.coin -= Math.round(HEDIYE[x][1] * (.8 - bina('cic') * .06)); S.canta[x] = (S.canta[x] || 0) + 1; cal('coin'); const t = kr.scrollTop; k.remove(); saydir('hediye'); kaydet(); raf(t); }, k); bag('#tm', () => { k.remove(); gez('market', [50, 32]); }, k);
}
const bilinmeyen = () => S.rehber.map(r => r.id).concat(S.aday || []).filter(i => i && !S.bilgi[i]);
function patron() {
  if (S.gun - S.zamGun < 5) return bilgiVer('Mesain bitti', 'Yarın devam. Patronla zam konuşmak için de birkaç gün geçsin.');
  const s = sinir(.15 + S.basari * .12, 0, .9); secenek('Mesain bitti', `İstersen patronla zam konuş. Maaşın ${maas()} coin. ${s > .6 ? 'Son mesailerin çok iyiydi, elin güçlü.' : s > .3 ? 'İşin fena değil ama garanti değil.' : 'Şu an gösterecek pek bir başarın yok.'}`, [['Zam iste', () => { S.zamGun = S.gun; if (Math.random() < s) { S.zam++; S.basari = 0; cal('buyuk'); gez('ofis', [35, 50], `Oldu. Yeni maaşın ${maas()} coin.`); } else { cal('kotu'); gez('ofis', [35, 50], 'Patron ekrana bakmadan "bütçe" dedi. Mesaide kusursuz turlar şansını artırır.'); } }], ['Şimdi değil', null, 'krem']]);
}
function kafe() {
  secenek('Meydan kafe', 'Bütün mahalle burada oturur, herkes bir şey bilir.', [...(S.soy ? [['Hakkında ne konuşuluyor?', soylentiKart, 'sari', soyAd(S.soy.y)[1]]] : []), ['Bir kahve iç, kulak kabart', () => {
    S.coin -= 12; yor(-10); const b = bilinmeyen()[0], d = S.rehber.find(r => r.yalan.length);
    if (b) { S.bilgi[b] = 1; return gez('sokak', [29, 57], `Yan masadan duydun: ${tamAd(ID[b])} şuralara bayılırmış: ${ID[b].mk.map(x => MEKAN[x][0]).join(', ')}.`); }
    if (d) return gez('sokak', [29, 57], `Yan masada ${tamAd(ID[sec(GRUBU[d.id].u.filter(x => x !== d.id))])} fısıldıyor: "${ilk(ID[d.id])} yalan söylediğinden şüpheleniyor."`);
    gez('sokak', [29, 57], 'Kahve güzel, dedikodu yok. Sakin bir gün.');
  }, '', '12 coin, 10 enerji', S.coin < 12], ['Kalk', null, 'krem']]);
}
function park() {
  if (S.atisGun === S.gun) return bilgiVer('Park', 'Bugün yürüyüşünü yaptın. Ördekler seni tanıdı.'); S.atisGun = S.gun; const x = Math.random();
  if (x < .35) { const p = 10 + rnd(25); S.coin += p; return gez('sokak', [72, 80], `Bankın altında ${p} coin buldun.`); }
  if (x < .7) { yor(-15); return gez('sokak', [72, 80], 'Temiz hava. Enerjin 15 arttı.'); }
  const u = KADRO.filter(c => uyar(ID[S.ben], c) && !rel(c.id) && !eskisi(c.id)); if (!u.length) return bilgiVer('Park', 'Banklarda sadece çiftler oturuyor. Sana göre bekar kalmamış.'); return tanisma(sec(u), 5);
}

// ---------- mesai ----------
// ibre: yeşil bölgede durdurma oyunu; 1 kusursuz, .75 idare eder, .4 kötü döner
function ibre(kap, hz) {
  if (esyaVar('sakin')) hz *= .82; hz *= 1 - bina('goz') * .06; if (yet('Bilim ve teknoloji')) hz *= .8;
  const hed = 20 + rnd(60), t0 = tur; kap.innerHTML = `<div class="hat"><span class="h" style="left:${hed - 14}%;width:28%"></span><span class="m" style="left:${hed - 5}%;width:10%"></span><span class="ibre"></span></div><button class="btn" data-dur>Durdur</button>`;
  return new Promise(coz => { let x = 0, yon = 1, son = 0, dur = false; const ib = $('.ibre', kap); const don = t => { if (tur !== t0 || dur) return; const d = Math.min(50, t - (son || t)) / 1000; son = t; x += yon * hz * d; if (x > 100) { x = 100; yon = -1; } if (x < 0) { x = 0; yon = 1; } ib.style.left = x + '%'; requestAnimationFrame(don); }; requestAnimationFrame(don);
    $('[data-dur]', kap).addEventListener('click', e => { if (dur) return; dur = true; e.target.disabled = true; const u = Math.abs(x - hed), k = u <= 5 ? 1 : u <= 14 ? .75 : .4; cal(k === 1 ? 'coin' : k > .5 ? 'tik' : 'kotu'); setTimeout(() => coz(k), 550); }); });
}
async function mesai() {
  saydir('mesai');
  const ben = ID[S.ben], tam = maas(); let top = 0, iyi = 0;
  ekran(`<div class="bg los" style="background-image:url(img/harita2.webp);background-size:220%;background-position:12% 62%"></div>${kisi(ben, 0, 'mes')}<div class="ust"><span class="hap" style="padding-left:14px">Mesai</span><div class="bos"></div><span class="hap">${COIN}<span id="kz">0</span></span></div><div class="kart" style="margin:auto 12px calc(16px + var(--alt));position:relative;z-index:3;display:grid;gap:14px"><p id="ms"><b>${ben.is}.</b> İbre yeşile gelince durdur. Üç tur var.</p><div id="ib" style="display:grid;gap:14px"></div></div>`);
  const t0 = tur; for (let n = 0; n < 3; n++) { const k = await ibre($('#ib'), 62 + n * 34); if (tur !== t0) return; const p = Math.round(tam / 3 * k); top += p; if (k === 1) iyi++; $('#kz').textContent = top; $('#ms').textContent = `${k === 1 ? 'Kusursuz.' : k > .5 ? 'İdare eder.' : 'Patron gördü.'} +${p} coin`; }
  $('#ib').innerHTML = `<button class="btn" id="al">Paranı al (${top})</button>`; bag('#al', () => { S.coin += top; S.basari += iyi; S.isGun = S.gun; S.saat = Math.max(S.saat, 1); yor(35); cal('coin'); gez('ofis', [44, 50], `Mesai bitti, ${top} coin kazandın. Akşam oldu.`); });
}

// ---------- telefon ----------
const ASAMA = { flort: 'Flört', sevgili: 'Sevgilin', ev: 'Birlikte yaşıyorsunuz', evli: 'Evlisiniz' };
function telefon() {
  const sv = sevgili(), kart = r => {
    const c = ID[r.id], b = birlikte(r), et = !b && r.puan >= esik(c);
    return `<div class="tkart"><button class="sira" data-d="${c.id}" style="align-items:center;text-align:left;width:100%">${minik(c)}<span><b style="font:700 19px/1.1 var(--bas);display:block">${c.ad}</b><small class="soluk" style="font-weight:700;font-size:14px">${b ? ASAMA[r.asama] : et ? 'Etkilendi, teklif bekliyor' : `Flört, ${r.date} buluşma`}${r.ara > 3 ? ', kırgın' : ''}${S.hik[hikNo(r.id)] && !S.hik[hikNo(r.id)].bitti ? `<br>Hikaye: ${HIKAYE[hikNo(r.id)].ad}` : ''}</small><span class="cizgi" style="display:block"><i style="width:${deger(r)}%"></i><u style="left:${b ? (r.asama === 'sevgili' ? 75 : 95) : esik(c)}%"></u></span></span></button>
    <div class="sira">${b ? `<button class="btn kck" data-o="${c.id}">Birlikte vakit</button>` : ''}<button class="btn kck ${b ? 'sari' : ''}" data-b="${c.id}">Buluşma</button>${et && !sv ? `<button class="btn kck sari" data-t="${c.id}">Teklif et</button>` : r.asama === 'sevgili' && tasinir(r) ? `<button class="btn kck krem" data-e="${c.id}">Taşınalım</button>` : r.asama === 'ev' && evlenir(r) ? `<button class="btn kck krem" data-v="${c.id}">Evlenelim</button>` : `<button class="btn kck krem" data-a="${c.id}">${r.asama === 'evli' ? 'Boşan' : b ? 'Ayrıl' : 'Bitir'}</button>`}</div></div>`;
  };
  const k = katman(`<h2 style="font-size:26px">Telefon</h2>${S.bekle.length ? `<button class="btn sari" id="msj">${S.bekle.length} yeni mesaj</button>` : ''}${S.rehber.map(kart).join('') || '<p>Rehber boş. Yeni biriyle tanışmanın tam zamanı.</p>'}<button class="btn" id="yeni" ${S.rehber.length >= rehEn() ? 'disabled' : ''}>Yeni biriyle tanış${S.rehber.length >= rehEn() ? '<small>Rehber dolu, önce birini bitir</small>' : sv ? `<small>${ilk(ID[sv.id])} bilmemeli</small>` : ''}</button><button class="btn krem" id="gcm">Geçmiş ve hikayeler</button><button class="btn krem" data-kapat>Kapat</button>`);
  const f = (q, g) => bag(q, b => { k.remove(); g(b.dataset); }, k);
  f('#yeni', () => aday()); f('#gcm', () => gecmis()); f('#msj', () => S.bekle.length && mesajOku()); f('[data-b]', d => bulus(d.b)); f('[data-o]', d => { const r = rel(d.o); r.vakit === S.gun ? bilgiVer('Bugün zaten birlikteydiniz', 'Biraz da özlesin.') : S.enerji < 20 ? yorgun() : hafta(r); });
  f('[data-t]', d => teklif(rel(d.t))); f('[data-e]', d => tasin(rel(d.e))); f('[data-v]', d => evlen(rel(d.v)));
  bag('[data-d]', b => { const r = rel(b.dataset.d); katman(`${dosya(ID[r.id])}${r.yalan.length ? `<p class="eksi"><b>Ona ${r.yalan.length} yalan borcun var.</b> Bir gün önüne çıkabilir.</p>` : ''}<button class="btn" data-kapat>Kapat</button>`); }, k);
  f('[data-a]', d => { const r = rel(d.a), c = ID[d.a], b = birlikte(r); secenek(b ? 'Ayrılmak istiyor musun?' : 'Buraya kadar mı?', `${c.ad} çevresine bunu anlatacak. Nasıl söyleyeceksin?`, [['Yüz yüze, dürüstçe', () => { kapat(r.id, b ? 'Dürüstçe ayrıldın' : 'Dürüstçe bitirdin', 'iyi'); gez(S.yer, null, `${ilk(c)} üzüldü ama teşekkür etti. Arkadaşlarına seni kötülemeyecek.`); }], ['Mesajla bitir', () => { kapat(r.id, 'Mesajla bitirdin', b ? 'kotu' : 'notr'); gez(S.yer, null, 'Mavi tik geldi. Cevap gelmedi.'); }, 'sari'], ['Ortadan kaybol', () => { kapat(r.id, 'Ortadan kayboldun', 'kotu'); gez(S.yer, null, `${ilk(c)} bunu unutmayacak. Arkadaşları da.`); }, 'krem'], ['Vazgeç', null, 'krem']]); });
}
function bulus(id) { if (S.dateGun === S.gun) return bilgiVer('Bir güne bir buluşma', 'Bugün zaten buluştun. Yarın yine ararsın.'); if (S.enerji < 30) return yorgun(); hazirlik(id); }
function gecmis() { katman(`<h2 style="font-size:28px">Geçmiş</h2>${S.gecmis.length ? `<ul class="liste">${S.gecmis.map(x => `<li class="sira" style="align-items:center">${minik(ID[x.id])}<span><b>${ID[x.id].ad}</b><br><small class="soluk">${x.n}. ${x.d} buluşma. ${GRUBU[x.id].ad}</small></span></li>`).join('')}</ul>` : '<p>Henüz kimse yok. Temiz bir sayfa.</p>'}<button class="btn sari" id="hk">Hikayeler (${kolSay()}/${kolTop})</button><button class="btn" data-kapat>Kapat</button>`); bag('#hk', () => { $('.katman').remove(); hikayeler(); }); }

// ---------- aday ----------
const bag2 = id => { const t = [...S.rehber, ...S.gecmis].filter(x => arkadas(x.id, id) && S.gun - (x.tarih || 0) >= 5); return t[0]; }; // laf çevrede birkaç günde dolaşır
function aday(yeni) {
  const ben = ID[S.ben], uy = c => uyar(ben, c) && !S.gorulen.includes(c.id) && !rel(c.id); let hav = KADRO.filter(uy);
  if (!hav.length) { S.gorulen = [S.ben, ...S.gecmis.map(x => x.id)]; hav = KADRO.filter(uy); } if (!hav.length) { S.gorulen = [S.ben]; hav = KADRO.filter(uy); }
  if (!hav.length) return bilgiVer('Bekar kalmadı', 'Kasabada sana uygun herkes evlendi. Bunda senin de payın var.');
  if (!S.aday || yeni || rel(S.aday) || mesgul(S.aday)) { const ark = hav.filter(c => bag2(c.id)); S.aday = sec(ark.length && Math.random() < .4 ? ark : hav).id; S.gorulen.push(S.aday); } kaydet();
  const c = ID[S.aday], kal = 3 - S.pas, o = bag2(c.id), sv = sevgili();
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><div><h2 style="font-size:25px">Bugünkü eşleşmen</h2><small class="soluk" style="font-weight:700">Adını yazışınca öğrenirsin</small></div></div><div class="kaydir" style="flex:1;padding:0 14px 110px;display:grid;gap:14px;align-content:start">${o ? `<div class="uyarikart">${minik(ID[o.id])}<span><b>${ilk(ID[o.id])} ile arkadaş.</b> ${GRUBU[c.id].ad}. ${o.t === 'kotu' ? 'Senin hakkında hoş şeyler duymamış.' : o.t === 'iyi' ? 'Senin için "düzgün biri" demişler.' : o.t ? 'Seni duymuş.' : 'Şu an onunla da görüşüyorsun. Dikkat.'}</span></div>` : ''}${dosya(c)}</div><div class="sabit sira"><button class="btn krem" id="pas" ${kal > 0 ? '' : 'disabled'}>Geç<small>${kal > 0 ? kal + ' hakkın var' : 'yarın yine dene'}</small></button><button class="btn" id="ok" style="flex:1.6" ${kal > 0 ? '' : 'disabled'}>Mesaj at, tanış</button></div>`, 'duz');
  bag('#g', () => gez(S.yer)); bag('#pas', () => { S.pas++; aday(true); });
  bag('#ok', () => { S.pas++; yeniRel(c.id, o && o.t === 'kotu' ? 4 : o && o.t === 'iyi' ? 18 : 10); S.aday = null; kaydet(); S.dateGun === S.gun || S.enerji < 30 ? gez(S.yer, null, `Adı ${oz(c)}. Rehberinde, yarın ararsın.`) : secenek(`Adı ${oz(c)}`, sv ? `${ilk(ID[sv.id])} bunu duyarsa hoş olmaz.` : 'Cevap yazdı, numarası artık rehberinde. Hemen buluşalım mı?', [['Bu akşam buluş', () => bulus(c.id)], ['Sonra ararım', () => gez(S.yer), 'krem']]); });
}

// ---------- hazırlık ----------
function hazirlik(id, m = null, h = null, kay = 0) {
  const r = rel(id), c = ID[id], can = k => S.canta[k] > 0, hf = k => can(k) ? 0 : HEDIYE[k][1], tut = (m ? MEKAN[m][1] : 0) + (h ? hf(h) : 0), kal = S.coin - tut;
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:24px">${birlikte(r) ? 'Baş başa' : `${r.date + 1}. buluşma`}</h2><div class="bos"></div><span class="hap">${COIN}${kal}</span></div>
  <div class="kaydir" id="hz" style="flex:1;padding:0 14px 110px;display:grid;gap:10px;align-content:start"><button class="sec" id="ds">${minik(c)}<span><b>${c.ad}</b><small>${ALKOL[c.alkol]}</small><small style="color:var(--ates2)">Dosyayı tekrar oku</small></span></button>
  <h3 style="font-size:22px;margin-top:6px">Nereye götürüyorsun?</h3>${Object.entries(MEKAN).sort((a, b) => S.bilgi[id] ? c.mk.includes(b[0]) - c.mk.includes(a[0]) : 0).map(([k, v]) => `<button class="sec" data-m="${k}" aria-pressed="${k === m}" ${k !== m && v[1] - (m ? MEKAN[m][1] : 0) > kal ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${S.bilgi[id] && c.mk.includes(k) ? '<span class="arti">Bayıldığı yer. </span>' : ''}${v[2] ? 'Alkollü' : 'Alkolsüz'}. ${v[4]}</small></span><span class="fiyat">${COIN} ${v[1]}</span></button>`).join('')}
  <h3 style="font-size:22px;margin-top:6px">Hediye götürecek misin?</h3><div class="hediyeler">${Object.entries(HEDIYE).filter(([k]) => k !== 'mg' || S.canta.mg > 0).sort((a, b) => can(b[0]) - can(a[0])).map(([k, v]) => `<button class="sec" data-h="${k}" aria-pressed="${k === h}" ${k !== h && hf(k) - (h ? hf(h) : 0) > kal ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${can(k) ? 'Çantanda' : `${COIN} ${v[1]}`}</span></button>`).join('')}</div></div>
  <div class="sabit"><button class="btn" id="ok" ${m ? '' : 'disabled'}>${m ? (h ? 'Yola çık' : 'Hediyesiz git') : 'Önce mekan seç'}</button></div>`, 'duz');
  const H = $('#hz'); H.scrollTop = kay; bag('#g', () => gez(S.yer)); bag('#ds', () => katman(`${dosya(c)}<button class="btn" data-kapat>Kapat</button>`));
  bag('[data-m]', b => hazirlik(id, b.dataset.m === m ? null : b.dataset.m, h, H.scrollTop)); bag('[data-h]', b => hazirlik(id, m, b.dataset.h === h ? null : b.dataset.h, H.scrollTop));
  bag('#ok', () => { S.coin -= tut; S.bekleyen = tut; kaydet(); date(r, m, h); });
}
// ---------- metin seçici ----------
// Havuzdan rastgele satır çeker; hepsi söylenmeden aynı satır dönmez. Hafıza kayıtta durur, kişi değişse de geçerlidir.
function cek(ad, dizi, uyg) {
  const M = S.soz = S.soz || {}, g = (Array.isArray(M[ad]) ? M[ad] : []).filter(i => i < dizi.length), hep = dizi.map((_, i) => i).filter(i => !uyg || uyg(dizi[i])); if (!hep.length) return sec(dizi);
  let l = hep.filter(i => !g.includes(i)); if (!l.length) l = g.filter(i => hep.includes(i)).slice(0, Math.ceil(hep.length / 3)); // havuz bitti: en eskilerden
  const i = sec(l); M[ad] = [...g.filter(x => x !== i), i]; return dizi[i];
}
const YERAD = { rb: 'teras bar', my: 'mahalle meyhanesi', rs: 'mumlu restoran', kh: 'köşedeki kahveci', bw: 'bowling salonu', pk: 'sahil' }, buyukBas = t => t ? t[0].toLocaleUpperCase('tr') + t.slice(1) : t;
const soz = (ad, c, ek = {}, dizi = YAZILAR[ad]) => { const b = { o: oz(c), ben: oz(ID[S.ben]), hobi: c.hobi, yemek: c.yemek, muzik: c.muzik, sinir: c.sinir, is: c.is, mekan: YERAD[c.mk[0]] || MEKAN[c.mk[0]][0].toLocaleLowerCase('tr'), grup: (GRUBU[c.id] || {}).ad || 'kasaba', ...ek }; return cek(ad, dizi).replace(/\{(\w+)\}/g, (m, k, i, t) => b[k] === undefined ? m : i === 0 || /[.?!:] $/.test(t.slice(0, i)) && t[i - 2] !== ':' ? buyukBas(b[k]) : b[k]); };
// soru + üç rastgele cevap; cevaplar kişinin sevdiği ya da sevmediği bir tarzı mutlaka içerir
const birim = (ad, c) => { const u = cek(ad, YAZILAR[ad]), d = t => t.replace(/\{o\}/g, oz(c)), a = kar(u.slice(1)), iyi = a.find(x => c.sev.includes(x[1])), l = iyi ? [iyi, ...a.filter(x => x !== iyi)] : a; return [d(u[0]), kar(l.slice(0, 3)).map(x => [d(x[0]), x[1]])]; };
const tepki = (t, k) => cek('t' + t + k, TEPKI[t][k]);

// ---------- sahne motoru ----------
function sahneKur(c, bg, olcer) {
  ekran(`<div class="bg" style="background-image:url(img/bg${bg}.webp)"></div><div id="ks">${kisi(c, 0)}</div><div class="ust"><button class="yuvar" id="ay" aria-label="Menü">${IK.menu}</button>${olcer ? `<div class="olcek" role="img" aria-label="Kıvılcım"><i></i><u></u></div>` : '<div class="bos"></div>'}</div><div class="sahne" aria-live="polite"></div>`);
  const t0 = tur, sh = $('.sahne'); let mood = 0, ilerle = null; sh.closest('.ekran').addEventListener('click', v => { if (ilerle && ilerle.isConnected && !v.target.closest('button,a,input')) ilerle.click(); }); // ekranın neresine dokunulsa konuşma ilerler
  sesHazirla(c); 
  // karakterin yüzü balonların üstünde kalsın
  const yer = () => { if (tur !== t0) return; const k = $('#ks .kisi'); if (!k) return; const H = app.clientHeight, w = app.clientWidth, ust = sh.offsetHeight, f = sinir((H - ust - 58) / (w * .8), .72, 1.04), boy = w * 1.6 * f; k.firstElementChild.style.width = f * 100 + '%'; k.style.bottom = Math.min(H - 58 - boy, Math.max(ust - boy * .5, H * .4 - boy * .5)) + 'px'; };
  const izle = new ResizeObserver(yer); izle.observe(sh); izle.observe(app);
  const yuz = (m, hareket) => { if (tur !== t0) return; if (m !== mood) { mood = m; $('#ks').innerHTML = kisi(c, m); yer(); } const k = $('#ks .kisi'); if (hareket) { k.classList.remove('zip', 'sars'); void k.offsetWidth; k.classList.add(hareket); setTimeout(() => k.classList.remove(hareket), 520); } };
  const durdu = () => new Promise(() => { });
  const de = async (kim, metin, m) => { metin = kckTarif(metin);
    if (tur !== t0) return durdu(); if (m !== undefined) yuz(m);
    sh.innerHTML = `<button class="balon ${kim === 'ben' ? 'ben' : kim ? '' : 'anlat'}">${kim ? `<b>${kim === 'ben' ? ilk(ID[S.ben]) : ilk(c)}</b>` : ''}<span></span><s></s></button>`;
    const sp = $('span', sh), bt = $('.balon', sh);
    konus(kim === 'ben' ? ID[S.ben] : c, kim ? metin : '');
    return new Promise(coz => {
      let i = 0, bitti = !AYAR.hiz; const tam = () => { bitti = true; sp.textContent = metin; }; if (bitti) tam();
      const ak = () => { if (bitti || tur !== t0) return; i += 2; sp.textContent = metin.slice(0, i); if (i >= metin.length) tam(); else setTimeout(ak, 22); }; ak();
      bt.addEventListener('click', () => bitti ? (cal('tik'), coz()) : tam()); ilerle = bt;
    });
  };
  const sor = (metin, ops, kim = 1) => { metin = kckTarif(metin);
    if (tur !== t0) return durdu(); if (kim) yuz(0);
    sh.innerHTML = `<div class="balon ${kim ? '' : 'anlat'}" style="min-height:0;padding-bottom:14px">${kim ? `<b>${ilk(c)}</b>` : ''}${metin}</div><div class="cevaplar">${ops.map((o, i) => `<button class="cevap ${({ Y: 'y', A: 'a', D: 'd' })[o[1]] || ''}" data-i="${i}">${o[1] && TARZ[o[1]] ? `<em>${TARZ[o[1]][0]}</em>` : o[4] ? `<em>${o[4]}</em>` : ''}${o[0]}</button>`).join('')}</div>`;
    if (kim) konus(c, metin);
    ilerle = null; const cik = performance.now(); $('.cevaplar', sh).addEventListener('click', v => { if (v.isTrusted && performance.now() - cik < 220) v.stopPropagation(); }, true); // art arda hızlı dokunuş yanlışlıkla cevap seçmesin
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
  const hedef = sv ? (r.asama === 'sevgili' ? 75 : 95) : esik(c); $('.olcek u').style.left = hedef + '%'; const cub = () => { const i = $('.olcek i'); if (i && sn.canli()) i.style.width = `calc(${puan}% - 6px)`; }; cub();
  $('#ay').addEventListener('click', () => ayarlar(true));
  const etki = (d, neden) => { if (!sn.canli()) return; d = Math.round(d); if (sv && d > 0) d = Math.ceil(d * .5); puan = sinir(puan + d, 0, 100); cub(); artiYaz(d); cal(d > 0 ? 'iyi' : d < 0 ? 'kotu' : 'tik'); if (d) ozet.push([d, neden]); yuz(d >= 3 ? 1 : d < 0 ? 2 : 0, d >= 3 ? 'zip' : d < 0 ? 'sars' : ''); };
  const cevap = async o => { // konuşma seçiminin sonucu
    const k = o[1]; await de('ben', o[0]);
    if (k === 'Y') {
      if (Math.random() < c.sez * .08) { etki(-9, 'Yalanın yakalandı'); return de(1, tepki('Y', 'k')); }
      yeniYalan.push(o[2]); etki(6, 'Yalanın işe yaradı, şimdilik'); return de(1, tepki('Y', 'i'));
    }
    let d = 1, t = 'n'; if (c.sev.includes(k)) { d = 5 + ((k === 'K' || k === 'R') && yet('Sahne') ? 1 : 0); t = 'i'; } else if (c.gic.includes(k)) { d = -5; t = 'k'; } else if (k === 'A') { d = c.sez > 3 ? -2 : 3; t = c.sez > 3 ? 'k' : 'n'; } else if (Math.random() < .35) d = 2; if (d > 0 && esyaVar(k)) d++;
    etki(d, `${TARZ[k][0]}: ${d > 2 ? 'tam ona göre' : d < 0 ? 'hoşuna gitmedi' : 'fena olmadı'}`); return de(1, tepki(k, t));
  };

  await de(null, n === 1 ? `${M[0]}. Beş dakika erken geldin. Kapı açıldı, ${ilk(c)} içeri girdi.` : `${M[0]}. ${sv ? 'Bu akşam sadece ikiniz.' : n + '. buluşmanız.'} ${ilk(c)} seni görünce ${puan > 50 ? 'gülümsedi' : 'el salladı'}.`);
  if (yet('Gece hayatı')) etki(3, 'Gece senin saatin'); if (takimTam('boho')) etki(3, 'Evden rahat çıktın'); if (yet('Seyahat') && r.mekan.at(-1) !== mk) etki(3, 'Yol bilen birisin');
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
    const G = HEDIYE[hd], once = r.hediye.includes(hd); if (yet('Sanat ve tasarım') && !once && !c.hk.includes(hd)) etki(3, 'Hediyeyi zevkle seçmişsin'); await de(null, `Hediyeni uzattın: ${G[0].toLocaleLowerCase('tr')}.`);
    if (once) { etki(-2, 'Aynı hediyeyi tekrar getirdin'); await de(1, 'Bundan bir tane daha. Koleksiyon yapıyorum galiba.'); }
    else if (hd === 'sa' && c.alkol === 0) { etki(-8, 'İçki içmeyene şarap aldın'); await de(1, 'Şarap. Ben içmiyorum. Hiç mi dikkat etmedin?'); }
    else if (c.hs.includes(hd)) { etki(9, 'Hediyen onu mest etti'); await de(1, sec(['Hayır! Bunu gerçekten bana mı aldın?', 'Bunu bilmen imkansız. Dikkat etmişsin.', 'Tamam, bu akşam zaten kazandın.'])); }
    else if (c.hk.includes(hd)) { etki(-6, 'Hediyeyi sevmedi'); await de(1, sec(['Ah. Bu... ilginç bir seçim.', 'Teşekkürler. Bir yere koyarım herhalde.'])); }
    else if (G[1] >= 130 && c.gic.includes('A')) { etki(-3, 'Hediye fazla gösterişli kaçtı'); await de(1, 'Bu çok pahalı. Rahatsız oldum biraz.'); }
    else { etki(3, 'Kibar bir hediye'); await de(1, 'Çok naziksin, teşekkür ederim.'); }
  } else if (n === 1) await de(null, 'Eli boş geldin. Fark etti ama bir şey demedi.', 0);

  // turlar
  const al = () => { const x = cek('konu', KONU, k => !konu.includes(KONU.indexOf(k))); konu.push(KONU.indexOf(x)); return x; }; // başkasıyla konuşulan konu da hemen tekrar gelmez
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
    const e = bag2(c.id), E = ID[e.id], aktif = !e.t; const o = await sor(`${tamAd(E)} benim arkadaşım. Seni anlattı. ${e.t === 'kotu' ? 'Pek güzel şeyler değildi.' : e.t === 'iyi' ? 'İyi ayrıldığınızı söyledi.' : aktif ? 'Hâlâ görüşüyormuşsunuz?' : 'Çok detay vermedi.'}`, [[aktif ? 'Evet, görüşüyoruz. Henüz kimseye söz vermedim.' : 'Doğru. Benim de hatalarım vardı.', 'D'], ['Yanlış kişiyi anlatmış olmalı.', 'Y', `${ilk(E)} ile hiçbir şey yaşamadığını`], ['Kesin en iyi kısımları atlamıştır.', 'K'], ['Sen ne duydun? Senin fikrini merak ederim.', 'N']]);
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
  const orta = kar([n === 1 ? tKonu(cek('iskonu', IS_KONU)) : hatirla, r.mekan.includes(mk) ? genel : tKonu(MEKAN_KONU[mk]), n % 2 ? tKonu(cek('hobikonu', HOBI_KONU)) : genel, ...(M[2] || AKT[mk] ? [] : [genel])]);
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
  saydir('date'); Object.assign(r, { date: n, ara: 0, konu, yalan: [...eskiYalan, ...yeniYalan], hediye: hd ? [...r.hediye, hd] : r.hediye, mekan: [...r.mekan, mk] }); S.bekleyen = 0; S.dateGun = S.gun; S.saat = 2; yor(30);
  if (baska) soylenti(baska.id, c.id, arkadas(baska.id, c.id) ? 14 : 6); kaydet();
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
  const l = S.rehber.filter(r => r.date > 0 || birlikte(r)).map(r => ({ r, g: hikNo(r.id) })).filter(x => { if (!HIKAYE[x.g]) return false; const h = S.hik[x.g]; return !h || (!h.bitti && S.gun - h.gun >= 2); });
  return l.find(x => S.hik[x.g]) || (l.length ? sec(l) : null);
}
function hikRol(h, g, r) { const bos = () => GRUP[g].u.find(i => i !== r.id && i !== S.ben && i !== h.a && i !== h.b); for (const k of ['a', 'b']) if (!h[k] || h[k] === r.id || h[k] === S.ben) h[k] = bos(); }
async function hikayeOyna({ r, g }) {
  const H = HIKAYE[g], h = S.hik[g] || (S.hik[g] = { n: 0, f: [], gun: 0 }); hikRol(h, g, r); tanis(h.a); tanis(h.b); const B = H.b[h.n], K = { a: ID[h.a], b: ID[h.b], r: ID[r.id] };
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

// ---------- kasaba: evler, evli çiftler, binalar ----------
// S.kas = { gun, ciftler:[{a,b,ev,mut,dost,gun,kasa,cocuk[],ben}], ev:{anahtar:{sv,renk}}, ac:[mahalle], bina:{}, kis:{id: karakter kaydı}, es:[{a,b,p,n,gun}], odul:[], say:{}, sv }
const K_ = () => S.kas, bina = k => (S && S.kas && S.kas.bina[k]) || 0;
const evliMi = id => S && S.kas ? S.kas.ciftler.find(c => c.a === id || c.b === id) : null;
const mesgul = id => !!(evliMi(id) || (S && S.kas && S.kas.es.some(e => e.a === id || e.b === id)));
const esiKim = (c, id) => c.a === id ? c.b : c.a, benimki = c => c.a === S.ben || c.b === S.ben;
const adlar = c => kckTarif(`${ilk(ID[c.a])} ve ${ilk(ID[c.b])}`);
const evi = c => c.ev ? K_().ev[c.ev] : null, evSahibi = k => K_().ciftler.find(c => c.ev === k);
const mahNo = k => Math.floor(+k / 10), bosEvler = () => Object.keys(K_().ev).filter(k => !evSahibi(k));
const saydir = k => { const s = K_().say; s[k] = (s[k] || 0) + 1; biletPuan(k); (k === 'date' || k === 'altin') && say(k); };
// aktif oyuncunun evlilik bağı ile kasabadaki mutluluk aynı sayıdır
function esitle() { if (!S || !S.kas) return; const r = S.rehber.find(x => x.asama === 'evli'), c = r && evliMi(S.ben); if (c && esiKim(c, S.ben) === r.id) c.mut = r.bag; }
const mutEkle = (c, d) => { if (d > 0 && yet('Sağlık')) d *= 1.5; if (benimki(c)) { const r = rel(esiKim(c, S.ben)); if (r) { oyna(r, d); c.mut = r.bag; return; } } c.mut = sinir(Math.round(c.mut + d), 0, 100); };
const dostEkle = (c, d) => { if (d > 0 && yet('Eğitim')) d += 3; c.dost = sinir(c.dost + (d > 0 ? d + bina('sin') * 3 : d), 0, 100); };
const hedefMut = c => Math.min(96, 44 + (evi(c) ? evi(c).sv : 0) * 8 + bina('kaf') * 5 + bina('lun') * 6 + bina('sta') * 6 + Math.min(8, susSay(c.ev ? mahNo(c.ev) : 0)) + (c.cocuk.length ? 5 : 0) + K_().miras.length);
function gelir(c) { const e = evi(c), g = EVGELIR[e ? e.sv : 0] * (e ? .85 + MAHALLE[mahNo(c.ev)].k * .15 : 1) * (.5 + c.mut / 100) + bina('res') * 4 + c.cocuk.length * (5 + bina('oku') * 8); return Math.round(g * (1 + bina('bel') * .15) * (1 + K_().miras.length * .03) * (yet('İş dünyası') ? 1.1 : 1) * (c.dost >= 100 ? 1.2 : 1)); }
const evliSure = c => K_().gun > c.gun ? `${K_().gun - c.gun} gündür evli` : 'Yeni evli';
const nufus = () => K_().ciftler.reduce((a, c) => a + 2 + c.cocuk.length, 0) + K_().nesil.filter(c => !evliMi(c.id)).length;
const kasPuan = () => K_().ciftler.reduce((a, c) => a + 5 + (evi(c) ? evi(c).sv : 0) + c.cocuk.length * 2, 0) + Object.values(K_().bina).reduce((a, b) => a + b * 3, 0) + K_().miras.length * 6 + K_().nesil.length + Object.keys(K_().sus || {}).length;
const kasSv = () => { const p = kasPuan(); let i = 0; while (KSV[i + 1] && p >= KSV[i + 1][0]) i++; return i; };
const kasAd = () => KSV[Math.max(K_().sv, kasSv())][1];
function seviyeBak() { const k = K_(), s = kasSv(); if (s <= k.sv) return ''; const od = (s - k.sv) * 250; k.sv = s; S.coin += od; return `Burası artık ${KSV[s][1].toLocaleLowerCase('tr')} oldu! ${od} coin ödül geldi.`; }

// eski kayıttaki evliliği kasabaya taşır
function kasTam() { if (!S) return; if (!S.kas) S.kas = yeniKas(); if (!Array.isArray(S.kas.acik)) S.kas.acik = S.gun > 4 || S.kas.gun > 4 || S.kas.ciftler.length || S.gecmis.length > 1 ? Object.keys(ACIK) : [];
  if (S.kas.proje) { const f = { isik: 4000, gar: 8000, uni: 12000, sta: 18000, ope: 26000, hey: 50000 }; for (const x of Object.keys(S.kas.proje)) S.coin += f[x] || 0; delete S.kas.proje; } // kaldırılan projelerin parası geri verilir
  if (S.kas.ad === 'Kıvılcım') S.kas.ad = 'Entrika'; for (const [k, v] of Object.entries(yeniKas())) if (S.kas[k] === undefined) S.kas[k] = v; }
const flortKim = id => { const f = S && S.kas && (S.kas.flort || []).find(x => x.a === id || x.b === id); return f && ID[f.a] && ID[f.b] ? (f.a === id ? f.b : f.a) : null; };
function kasGoc() {
  if (!S) return; kasTam(); const K = S.kas;
  const e = !K.ciftler.length && !evliMi(S.ben) && S.gecmis.find(x => /ömür için evet/.test(x.n)); if (!e || sevgili()) return;
  S.gecmis = S.gecmis.filter(x => x !== e); const r = yeniRel(e.id, 90); Object.assign(r, { asama: 'evli', bag: 90, date: e.d, hafta: e.h, vakit: 0 }); ciftYap(S.ben, e.id, 1); evliMi(S.ben).ev = bosEvler()[0] || null; kaydet();
}
function ciftYap(a, b, ben) { const c = { a, b, ev: null, mut: ben ? 90 : 70, dost: ben ? 20 : 10, gun: K_().gun, kasa: 0, cocuk: [], ben: ben || 0 }; K_().ciftler.push(c); return c; }
function bosan(id) { const k = K_(), c = evliMi(id); if (c) { k.ciftler = k.ciftler.filter(x => x !== c); k.eski.push({ a: c.a, b: c.b, gun: k.gun }); } }

// ---------- karakter değiştirme: herkes aynı kasabada, coin ortak ----------
function gec(id, sonra) {
  const K = K_(), coin = S.coin; esitle(); if (id !== S.ben) {
    const { kas, coin: _, ...ben } = S; K.kis[S.ben] = JSON.parse(JSON.stringify(ben)); const y = K.kis[id]; S = Object.assign(yeniDurum(id), y || {}); delete K.kis[id]; S.kas = K; S.coin = coin; S.yer = 'ev'; S.bekleyen = 0;
    if (!y) { S.ofis = kar(KADRO.filter(x => x.id !== id)).slice(0, 2).map(x => x.id); } sokakDoldur();
  }
  const c = evliMi(id); K.es = K.es.filter(e => e.a !== id && e.b !== id);
  for (const r of [...S.rehber]) { const d = evliMi(r.id); if ((c && r.id !== esiKim(c, id)) || (d && d !== c)) { if (r.asama === 'evli') r.asama = 'ev'; kapat(r.id, d ? `${ilk(ID[esiKim(d, r.id)])} ile evlendi` : 'Sen evlenince bitti', 'notr'); } else if (!c && r.asama === 'evli') { r.asama = 'ev'; kapat(r.id, 'Boşandınız', 'notr'); } }
  if (c && !rel(esiKim(c, id))) { const r = yeniRel(esiKim(c, id), 90); Object.assign(r, { asama: 'evli', bag: Math.max(c.mut, 30) }); } if (c) { const r = rel(esiKim(c, id)); r.asama = 'evli'; r.bag = Math.max(c.mut, 20); }
  giyin(); kaydet(); cal('buyuk'); if (sonra) return sonra(); gez('ev', null, c ? `Artık ${ilk(ID[id])} sensin. ${ilk(ID[esiKim(c, id)])} evde seni bekliyordu.` : `Artık ${ilk(ID[id])} sensin. Kasaba bıraktığın gibi, kasadaki ${S.coin} coin de duruyor.`);
}
function yeniKarakter(menuden) {
  secenek('Yeni karakter', 'Aynı kasabada bambaşka biri ol. Evlenenler evli kalır, coinler ve binalar ortaktır. Eski karakterine istediğin an dönersin.', [['Karakter seç', cinsiyet], ['Karakterlerime dön', karakterler, 'sari', '', !Object.keys(K_().kis).length], ...(menuden ? [['Her şeyi silip baştan başla', () => onay('Kasaba silinsin mi?', 'Bütün çiftler, evler, binalar ve coinler kalıcı olarak gider. Bulduğun hikaye sonları kalır.', 'Hepsini sil', () => { S = null; kaydet(); cinsiyet(); }), 'krem']] : []), ['Vazgeç', null, 'krem']]);
}
function karakterler() {
  const k = K_(), l = [S.ben, ...Object.keys(k.kis)]; const d = katman(`<h2 style="font-size:26px">Karakterlerin</h2>${l.map(i => { const c = evliMi(i), g = i === S.ben ? S : k.kis[i], sv = i === S.ben ? sevgili() : g.rehber.find(birlikte); return `<button class="sec" data-k="${i}" style="background:#fff" ${i === S.ben ? 'aria-pressed="true"' : ''}>${minik(ID[i])}<span><b>${ID[i].ad}</b><small>${c ? `${ilk(ID[esiKim(c, i)])} ile evli` : sv ? `${ilk(ID[sv.id])} ile birlikte` : 'Bekar'}, ${g.gun}. gün${i === S.ben ? '. Şu an sensin' : ''}</small></span></button>`; }).join('')}<button class="btn sari" id="yk">Yeni karakter</button><button class="btn krem" data-kapat>Kapat</button>`);
  bag('[data-k]', b => { d.remove(); if (b.dataset.k !== S.ben) gec(b.dataset.k); }, d); bag('#yk', () => { d.remove(); cinsiyet(); }, d);
}

// ---------- düğün ----------
function son(r) {
  const c = ID[r.id], ben = ID[S.ben], es = r.id; cal('buyuk'); r.asama = 'evli'; r.bag = Math.max(r.bag, 95); r.evGun = S.gun; r.ara = 0; for (const x of [...S.rehber]) if (x !== r) kapat(x.id, 'Başkasıyla evlendin', 'notr'); S.bekle = []; S.yakalan = null;
  const cf = ciftYap(S.ben, es, 1), taki = bina('dug') * 200; S.coin += taki; cf.mut = r.bag; const sv = seviyeBak(); kaydet(); dugun(cf, `${ilk(ben)} ve ${ilk(c)}. ${S.gun} gün, ${r.date} buluşma, bir evet.`, taki, sv);
}
function dugun(cf, alt, taki, sv) {
  tanis(cf.a); tanis(cf.b); alt = kckTarif(alt);
  const a = ID[cf.a], b = ID[cf.b], dv = [...K_().ciftler.filter(x => x !== cf).slice(-3).flatMap(x => [x.a, x.b]), ...kar(GRUBU[b.id].u)].filter((x, i, l) => x !== a.id && x !== b.id && l.indexOf(x) === i).slice(0, 6);
  ekran(`<div class="bg los" style="background-image:url(img/bg5.webp)"></div><div class="cift">${kisi(a, 1)}${kisi(b, 1)}</div><div class="logo"><h1 style="font-size:52px">Evlendiler</h1><p>${alt}</p><div class="davetli">${dv.map(i => minik(ID[i])).join('')}</div><p>${taki ? `Düğün salonunda ${taki} coin takı toplandı. ` : ''}${sv || `Kasabada ${K_().ciftler.length}. evli çift`}</p></div><div class="bos"></div><div class="menualt"><button class="btn" id="yn">Yuvalarını seç</button></div>`);
  bag('#yn', () => evSec(cf));
}
function evSec(cf) {
  const bos = bosEvler(), k = K_(), kart = x => { const e = k.ev[x], m = mahNo(x); return `<button class="sec" data-e="${x}" style="background:#fff"><i style="background:none"><img src="img/ev${e.sv}${e.renk}.webp" alt=""></i><span><b>${RENKAD[e.renk]} ${EVAD[e.sv].toLocaleLowerCase('tr')}</b><small>${MAHALLE[m].ad}</small></span></button>`; };
  const ars = k.ac.filter(m => m && !MAHALLE[m].is && bosArsa(m).length); const d = ekran(`<div class="ust"><h2 style="font-size:25px">${adlar(cf)} nerede yaşasın?</h2></div><div class="kaydir" style="flex:1;padding:0 14px 24px;display:grid;gap:10px;align-content:start">${bos.map(kart).join('')}${ars.map(m => `<button class="sec" data-ar="${m}" ${S.coin < arsaFiyat(m) ? 'disabled' : ''}><span><b>${MAHALLE[m].ad}: yeni ev yaptır</b><small>${bosArsa(m).length} boş arsa var</small></span><span class="fiyat">${COIN} ${arsaFiyat(m)}</span></button>`).join('')}<button class="sec" id="kira"><span><b>Şimdilik kirada otursunlar</b><small>Sonra kasabadan ev verebilirsin</small></span></button></div>`, 'duz');
  const yer = x => { cf.ev = x; kaydet(); cal('buyuk'); gez('m' + (x ? mahNo(x) : 1), null, x ? `${adlar(cf)} yeni evlerine taşındı. Bacadan duman çıkıyor.` : `${adlar(cf)} şimdilik kirada.`); if (benimki(cf) && !GEZ) secenek('Sırada ne var?', 'Oyun burada bitmiyor. Evli hayatın sürüyor, kasaba da büyüyor.', [['Evli hayata devam et', null], ['Yeni karakterle başla', cinsiyet, 'sari', 'Aynı kasabada, sıfırdan bir aşk']]); };
  bag('[data-e]', b => yer(b.dataset.e), d); bag('[data-ar]', b => { const m = +b.dataset.ar, x = bosArsa(m)[0]; S.coin -= arsaFiyat(m); k.ev[x] = { sv: 1, renk: rnd(4) }; yer(x); }, d); bag('#kira', () => yer(null), d);
}

// ---------- kasaba haritaları ----------
const ucuz = n => yet('Kamu') ? Math.round(n * .85 / 10) * 10 : n, arsaFiyat = m => ucuz(Math.round(EVFIYAT[1] * MAHALLE[m].k / 10) * 10);
const bosArsa = m => [...Array(10).keys()].map(p => String(m * 10 + p)).filter(x => !K_().ev[x]);
const MAHSIRA = [0, 6, 1, 2, 3, 4, 5];
function susKart(a) { const m = +a.split('-')[0]; const d = katman(`<h2 style="font-size:26px">Buraya ne koyalım?</h2><p>${m && !MAHALLE[m].is ? 'Bu mahalledeki çiftlerin' : 'Bütün çiftlerin'} keyfi yerine gelir. Coin: <b>${S.coin}</b></p><div class="hediyeler">${Object.entries(SUS).map(([k, v]) => `<button class="sec" data-s="${k}" style="background:#fff" ${v[1] > S.coin ? 'disabled' : ''}><i><img src="img/u_${k}.webp" alt=""></i><b>${v[0]}</b><span class="fiyat">${COIN} ${v[1]}</span></button>`).join('')}</div><button class="btn krem" data-kapat>Vazgeç</button>`); bag('[data-s]', b => { d.remove(); const v = SUS[b.dataset.s]; S.coin -= v[1]; K_().sus[a] = b.dataset.s; saydir('sus'); const s = seviyeBak(); kaydet(); cal('buyuk'); yenile(s || `${v[0]} yerini buldu. Gelen geçen durup bakıyor.`); }, d); }
const susSay = m => Object.keys(K_().sus || {}).filter(a => { const n = +a.split('-')[0]; return !n || n === 6 || n === m; }).length;
const yeriNe = (m, p) => { const M = MAHALLE[m], s = p >> 1; return [M.l[s][p & 1], M.y[s]]; };
MAHALLE.forEach((M, m) => {
  const h = HARITA['m' + m] = { ad: M.ad, img: M.img, boy: 9, giris: [50, 90], yol: [[44, 3, 56, 97]], engel: [], npcf: id => evliMi(id) ? ciftKart(evliMi(id)) : karsilas(ID[id]) };
  if (!m) h.yol = [[45, 3, 55, 97], [41, 44, 59, 56]];
  h.kur = () => {
    const k = K_(), is = !m || M.is; h.nokta = []; h.ek = ''; h.engel = m ? [] : [[50, 50, 6.2, 4]]; h.g = null; k.sus = k.sus || {};
    SUSYER(m).forEach((y, i) => { const a = `${m}-${i}`, s = SUS[k.sus[a]]; if (s) { h.ek += `<img class="yapi" src="img/${yapiImg('u_' + k.sus[a], m)}.webp" alt="${s[0]}" style="left:50%;top:${y}%;width:${s[2]}%;z-index:${Math.round(y * 10) - 4}">`; h.engel.push([50, y - .9, Math.min(5.5, s[2] * .36), 1.5]); } else if (!GEZ) h.nokta.push(['+', 57.5, y - 1, 53, y + 1, () => susKart(a), 'susyer', 'Süs yeri']); });
    for (let p = 0; p < 10; p++) {
      const x = String(m * 10 + p), [X, Y] = yeriNe(m, p), sol = p % 2 === 0, hx = sol ? 45.5 : 54.5, hy = Y - 5;
      if (is) { const b = BINASIRA[p + (m ? 10 : 0)], B = BINA[b], sv = bina(b); if (sv) h.ek += `<img class="yapi" src="img/${yapiImg('b_' + b, 0)}.webp" alt="${B[0]}" style="left:${X}%;top:${Y}%;width:27%;z-index:${Math.round(Y * 10)}">`; if (sv && !GEZ && k.isl[b] && k.isl[b].kasa >= 1) h.ek += `<button class="para" data-isp="${b}" style="left:${X}%;top:${Y - 13}%" aria-label="${B[0]} kazancı">${COIN}${Math.floor(k.isl[b].kasa)}</button>`; h.nokta.push([sv ? `${B[0]}${sv > 1 ? ` ${sv}` : ''}` : `<i>${B[0]}</i>`, X, Y - (sv ? 0 : 5), hx, hy, () => binaKart(b), 'mini' + (sv ? '' : ' bos')]); continue; }
      const e = k.ev[x], c = e && evSahibi(x); if (e) h.ek += `<img class="yapi ${c ? '' : 'issiz'}" src="img/${yapiImg(`ev${e.sv}${e.renk}`, m)}.webp" alt="${EVAD[e.sv]}" style="left:${X}%;top:${Y}%;width:${[0, 21, 24, 26, 28][e.sv]}%;z-index:${Math.round(Y * 10)}">`;
      if (c && c.kasa >= 1) h.ek += `<button class="para" data-para="${x}" style="left:${X}%;top:${Y - 13}%" aria-label="${adlar(c)}, ${Math.floor(c.kasa)} coin topla">${COIN}${Math.floor(c.kasa)}</button>`;
      h.nokta.push([c ? benimki(c) && !GEZ ? 'Evin' : '' : e ? 'Boş ev' : '<i>Arsa</i>', X, c && !(benimki(c) && !GEZ) ? Y - 6 : Y - (e ? 0 : 5), hx, hy, () => c ? ciftKart(c) : e ? bosEvKart(x) : arsaKart(x), c ? benimki(c) && !GEZ ? 'mini benim' : 'kapi' : 'mini bos', c ? `${adlar(c)}, evleri` : '']);
    }
    const gorunen = kar(!is ? k.ciftler.filter(c => c.ev && mahNo(c.ev) === m && !benimki(c)) : k.ciftler.filter(c => !benimki(c))).slice(0, 2); h.npc = gorunen.flatMap((c, i) => { const y = [37, 72][i] + rnd(3); return [[ID[c.a], 46.5, y, 1], [ID[c.b], 52, y + .3, '']]; }); if (is && !GEZ) h.npc.push(...(S.meydan || []).filter(i => ID[i] && !evliMi(i)).map(i => [ID[i]]));
    h.alt = `<div class="kasalt"><div class="cipler">${GEZ ? '' : `<button id="don" aria-label="Mahalleye dön">${IK.geri} Mahalle</button>`}${MAHSIRA.map(i => [MAHALLE[i], i]).map(([x, i]) => !k.ac.includes(i) && (GEZ || (i < 6 && i > Math.max(...k.ac.filter(z => z < 6)) + 1)) ? '' : `<button data-mh="${i}" aria-pressed="${i === m}">${k.ac.includes(i) ? x.ad : `${x.ad} <small>kilitli</small>`}</button>`).join('')}</div><div class="sira">${GEZ ? `<button class="btn kck" id="cikgez">Ziyareti bitir</button><button class="btn kck sari" id="kcif">Çiftler</button><button class="btn kck krem" id="ksoy">Soy ağacı</button>` : `<button class="btn kck" id="kpan">Yönet</button><button class="btn kck sari" id="kcif">Çiftler</button><button class="btn kck krem" id="kkar">Kişiler</button>`}</div></div>`;
  };
  h.bag = H => {
    const ak = $('.kasalt [aria-pressed=true]'); const cp = ak.parentNode, sol = ak.getBoundingClientRect(), kp = cp.getBoundingClientRect(); cp.scrollLeft = Math.max(0, sol.right - kp.right + 70);
    bag('[data-para]', b => { const c = evSahibi(b.dataset.para), n = Math.floor(c.kasa); if (n < 1) return; c.kasa = 0; S.coin += n; cal('coin'); kaydet(); b.remove(); const s = $('.ust .hap:not(.gunhap)'); if (s) s.innerHTML = COIN + S.coin; }, H);
    bag('[data-mh]', b => mahalleGit(+b.dataset.mh)); bag('#kpan', () => panel()); bag('#ksoy', soyAgaci); bag('[data-isp]', b => { const x = k_isl(b.dataset.isp), n = Math.floor(x.kasa || 0); if (n < 1) return; x.kasa = 0; S.coin += n; cal('coin'); kaydet(); b.remove(); const s = $('.ust .hap:not(.gunhap)'); if (s) s.innerHTML = COIN + S.coin; }, H); bag('#don', () => gez('sokak')); bag('#kcif', defter); bag('#kkar', karakterler);
  };
});
function gezCift(c) { const e = evi(c), d = katman(`<div class="sira" style="align-items:center">${ikili(c)}<span style="flex:1.4"><h2 style="font-size:24px">${adlar(c)}</h2><small class="soluk" style="font-weight:700">${e ? `${MAHALLE[mahNo(c.ev)].ad}, ${EVAD[e.sv].toLocaleLowerCase('tr')}` : 'Kirada'}. ${evliSure(c)}</small></span></div><div><b>Mutluluk ${c.mut}</b>${cubuk(c.mut, 'var(--iyi)')}</div>${c.cocuk.length ? `<p><b>Çocuklar:</b> ${c.cocuk.join(', ')}</p>` : ''}<div class="sira">${[c.a, c.b].map(i => `<button class="btn kck krem" data-n="${i}">${ilk(ID[i])}</button>`).join('')}</div><button class="btn" data-kapat>Kapat</button>`); bag('[data-n]', b => kisiKart(b.dataset.n), d); }
function mahalleGit(i) {
  const k = K_(), M = MAHALLE[i]; if (k.ac.includes(i)) return gez('m' + i); if (GEZ) return bilgiVer(M.ad, 'Bu mahalle henüz açılmamış.');
  const ok = k.sv >= M.sv, d = secenek(M.ad, ok ? `${M.is ? 'On yeni dükkan ve bina yeri: fırın, postane, hamam, müze, tren garı ve daha fazlası.' : '10 yeni arsa. Buradaki evler daha çok kira getirir.'} Yol, su, elektrik: ${M.fiyat} coin. Sende ${S.coin} var.` : `Bu mahalle, burası ${KSV[M.sv][1].toLocaleLowerCase('tr')} olunca açılır. Evlendir, ev büyüt, bina yap.`, ok ? [['Mahalleyi aç', () => { S.coin -= M.fiyat; k.ac.push(i); kaydet(); cal('buyuk'); gez('m' + i, null, M.is ? 'Çarşı açıldı. İlk dükkanı seç.' : `${M.ad} açıldı. İlk taşınan kim olacak?`); }, '', `${M.fiyat} coin`, S.coin < M.fiyat], ['Sonra', null, 'krem']] : [['Tamam']]); return d;
}
const yenile = not => gez(S.yer, null, not);
function arsaKart(x) { if (GEZ) return bilgiVer('Boş arsa', 'Sahibini bekliyor.'); const m = mahNo(x), f = arsaFiyat(m); secenek('Boş arsa', `Buraya bir kulübe yaptır, evlenecek çift hazır yuvaya girsin. Sende ${S.coin} coin var.`, [['Ev yap', () => { S.coin -= f; K_().ev[x] = { sv: 1, renk: rnd(4) }; kaydet(); cal('buyuk'); const kr = K_().ciftler.find(c => !c.ev); yenile(kr ? `Ev hazır. ${adlar(kr)} hâlâ kirada, eve dokunup verebilirsin.` : 'Ev hazır, ışıkları sönük. Sahiplerini bekliyor.'); }, '', `${f} coin`, S.coin < f], ['Vazgeç', null, 'krem']]); }
function bosEvKart(x) { if (GEZ) return bilgiVer('Boş ev', 'Işıkları sönük.'); const e = K_().ev[x], kr = K_().ciftler.filter(c => !c.ev || (benimki(c) && c.ev !== x)); secenek(`Boş ${EVAD[e.sv].toLocaleLowerCase('tr')}`, kr.length ? 'Kim taşınsın?' : 'Işıkları sönük, bahçesi sessiz. Bir çift evlenince buraya taşınabilir.', [...kr.slice(0, 4).map(c => [adlar(c), () => { c.ev = x; kaydet(); cal('buyuk'); yenile(`${adlar(c)} taşındı.`); }, 'sari']), ...buyutSec(x), ['Kapat', null, 'krem']]); }
const buyutSec = x => { const e = K_().ev[x], f = EVFIYAT[e.sv + 1] && ucuz(EVFIYAT[e.sv + 1]); return [...(f ? [[`${EVAD[e.sv + 1]} yap`, () => { S.coin -= f; e.sv++; const c = evSahibi(x); if (c) { mutEkle(c, 8); dostEkle(c, 5); } const s = seviyeBak(); kaydet(); cal('buyuk'); yenile(s || (c ? `${adlar(c)} yeni evlerine inanamıyor. Kira geliri arttı.` : 'Ev büyüdü.')); }, '', `${f} coin`, S.coin < f]] : [])]; };
function binaKart(b) {
  if (GEZ) return bilgiVer(BINA[b][0], bina(b) ? `${bina(b)}. seviye.` : 'Burada henüz bir şey yok.');
  const B = BINA[b], sv = bina(b), k = K_(), f = ucuz(Math.round(B[1] * [1, 2, 3.5][sv])), ac = k.ciftler.length >= B[2];
  secenek(`${B[0]}${sv ? `, ${sv}. seviye` : ''}`, `${B[3]}${sv && sv < 3 ? ` Sonraki seviye: ${B[4].toLocaleLowerCase('tr')}.` : ''}${!sv && !ac ? ` ${B[2]} evli çift olunca yapılabilir.` : ''}`, [
    ...(sv && acik('isletme') ? [['İşletmeyi yönet', () => isKart(b), 'sari', k.isl[b] ? `Günde ${isKar(b)} coin` : 'Müdür ata, para kazan']] : []), ...(sv && b === 'cop' ? [['Bekarları tanıştır', copcatan, 'sari']] : []), ...(sv < 3 ? [[sv ? 'Büyüt' : 'İnşa et', () => { S.coin -= f; k.bina[b] = sv + 1; const s = seviyeBak(); kaydet(); cal('buyuk'); yenile(s || (sv ? `${B[0]} büyüdü.` : `${B[0]} açıldı. Kurdeleyi sen kestin.`)); }, '', `${f} coin`, S.coin < f || !ac]] : []), ['Kapat', null, 'krem']]);
}

const k_isl = b => K_().isl[b];
// ---------- paneller ----------
const cubuk = (y, r = 'var(--ates)') => `<span class="cizgi" style="display:block"><i style="width:${sinir(y, 0, 100)}%;background:${r}"></i></span>`;
function panel() {
  const k = K_(), p = kasPuan(), i = kasSv(), n = KSV[i + 1], g = k.ciftler.reduce((a, c) => a + gelir(c), 0), top = [...k.ciftler, ...Object.values(k.isl)].reduce((a, c) => a + Math.floor(c.kasa || 0), 0), ig = Object.keys(k.isl).reduce((a, b) => a + isKar(b), 0);
  const d = katman(`<div class="sira" style="align-items:center"><h2 style="font-size:28px;flex:2">${k.ad}<small class="soluk" style="font:700 15px/1.3 Nunito,sans-serif;display:block">${kasAd()}</small></h2></div><p>${k.gun}. gün. ${nufus()} nüfus, ${k.ciftler.length} evli çift, ${bosEvler().length} boş ev. Günde yaklaşık <b>${g} coin</b> kira${ig ? ` ve <b>${ig} coin</b> işletme kazancı` : ' geliri'}. ${MEVSIM[mevsim()]}.</p><div class="hediyeler ikonlu"><button class="btn kck krem" id="psoy">Soy ağacı</button><button class="btn kck krem" id="pgez">Gezdir</button><button class="btn kck krem" id="kadd">Adını değiştir</button></div>${n ? `<div><b>${n[1]} olmaya ${n[0] - p} puan</b>${cubuk((p - KSV[i][0]) / (n[0] - KSV[i][0]) * 100, 'var(--iyi)')}<small class="soluk">Düğün, ev, çocuk ve bina puan getirir.</small></div>` : ''}${top ? `<button class="btn sari" id="topla">Bütün kiraları topla<small>${top} coin</small></button>` : ''}<button class="btn krem" data-kapat>Kapat</button>`);
  bag('#psoy', () => { d.remove(); soyAgaci(); }, d); bag('#pgez', () => { d.remove(); gezdir(); }, d); bag('#kadd', () => { d.remove(); adDegis(); }, d);
  bag('#topla', () => { let n = 0; for (const c of [...k.ciftler, ...Object.values(k.isl)]) { n += Math.floor(c.kasa || 0); c.kasa = 0; } S.coin += n; cal('coin'); d.remove(); kaydet(); yenile(`${n} coin kira toplandı.`); }, d);
}
const ikili = c => `<span class="ikili">${minik(ID[c.a])}${minik(ID[c.b])}</span>`;
function defter() {
  const k = K_(); const d = katman(`<h2 style="font-size:28px">Nikah defteri</h2>${k.ciftler.length ? k.ciftler.map((c, i) => `<button class="sec" data-c="${i}" style="background:#fff">${ikili(c)}<span style="flex:1"><b>${adlar(c)}</b><small>${c.ben ? 'Senin hikayen' : 'Sen tanıştırdın'}. ${evliSure(c)}${c.cocuk.length ? `, ${c.cocuk.length} çocuk` : ''}</small>${cubuk(c.mut, c.mut < 35 ? 'var(--kotu)' : 'var(--iyi)')}</span></button>`).join('') : '<p>Defter boş. İlk düğün senin olabilir: birini etkile, sevgili ol, birlikte yaşa, evlen.</p>'}${k.es.length ? `<p><b>Tanışma sürecinde:</b> ${k.es.map(adlar).join(', ')}</p>` : ''}<button class="btn" data-kapat>Kapat</button>`);
  bag('[data-c]', b => { d.remove(); ciftKart(k.ciftler[+b.dataset.c]); }, d);
}
function ciftKart(c) {
  if (!c) return; if (GEZ) return gezCift(c); const k = K_(), e = evi(c), bn = benimki(c), es = S.rehber.filter(r => r.id !== c.a && r.id !== c.b && (r.date > 0 || birlikte(r))), bugun = S.misGun === S.gun, dp = c.dost >= 100 ? 'Aile dostu' : c.dost >= 60 ? 'Yakın dost' : c.dost >= 30 ? 'Dost' : 'Tanıdık', f = e && EVFIYAT[e.sv + 1] && ucuz(EVFIYAT[e.sv + 1]), oyn = [c.a, c.b].filter(x => x !== S.ben && taniyor(x));
  const alt = bugun ? 'Bugünlük ziyaret bitti, yarın yine' : '';
  const d = katman(`<div class="sira" style="align-items:center">${ikili(c)}<span style="flex:1.4"><h2 style="font-size:24px">${adlar(c)}</h2><small class="soluk" style="font-weight:700">${e ? `${MAHALLE[mahNo(c.ev)].ad}, ${EVAD[e.sv].toLocaleLowerCase('tr')}` : 'Kirada oturuyorlar'}. ${evliSure(c)}. Günde ${gelir(c)} coin</small></span></div>
  <div><b>Mutluluk ${c.mut}</b>${cubuk(c.mut, c.mut < 35 ? 'var(--kotu)' : 'var(--iyi)')}</div>${bn ? '' : `<div><b>${dp}, ${c.dost}</b>${cubuk(c.dost, 'var(--sari)')}</div>`}${c.cocuk.length ? `<p><b>Çocuklar:</b> ${c.cocuk.join(', ')}</p>` : ''}
  ${bn ? `<button class="btn" id="gir">Eve gir</button>` : `<button class="btn" id="mis" ${bugun ? 'disabled' : ''}>Misafirliğe git${alt ? `<small>${alt}</small>` : ''}</button><button class="btn sari" id="agr" ${bugun || S.coin < 30 ? 'disabled' : ''}>Yemeğe çağır<small>30 coin malzeme</small></button>${es.length ? `<button class="btn sari" id="cd" ${S.dateGun === S.gun ? 'disabled' : ''}>Çift buluşması<small>${S.dateGun === S.gun ? 'Bugün zaten buluştun' : `${es.map(r => ilk(ID[r.id])).slice(0, 2).join(' ya da ')} ile, dört kişi`}</small></button>` : ''}`}
  ${f ? `<button class="btn krem" id="buy" ${S.coin < f ? 'disabled' : ''}>Evi büyüt: ${EVAD[e.sv + 1]}<small>${f} coin, daha çok kira</small></button>` : ''}${!e ? `<button class="btn krem" id="evv">Ev ver</button>` : ''}<div class="sira">${oyn.map(i => `<button class="btn kck krem" data-ol="${i}">${ilk(ID[i])} ol</button>`).join('')}</div><button class="btn krem" data-kapat>Kapat</button>`);
  const f2 = (q, g) => bag(q, b => { d.remove(); g(b); }, d), yorul = g => () => S.enerji < 20 ? yorgun() : g();
  f2('#gir', () => gez('ev')); f2('#mis', yorul(() => hediyeSec(c, h => misafir(c, h)))); f2('#agr', yorul(() => agirla(c))); f2('#cd', yorul(() => es.length === 1 ? ciftYer(c, es[0]) : secenek('Yanında kim olsun?', '', [...es.map(r => [ID[r.id].ad, () => ciftYer(c, r), 'sari']), ['Vazgeç', null, 'krem']])));
  f2('#buy', () => { S.yer = S.yer[0] === 'm' ? S.yer : 'm' + mahNo(c.ev); buyutSec(c.ev)[0][1](); }); f2('#evv', () => evSec(c)); f2('[data-ol]', b => secenek(`${ID[b.dataset.ol].ad} ol`, `${ilk(ID[S.ben])} kasabada kalır, istediğin an geri dönersin.`, [['Geç', () => gec(b.dataset.ol)], ['Vazgeç', null, 'krem']]));
}
function hediyeSec(c, f) {
  const d = katman(`<h2 style="font-size:26px">Eli boş gidilmez</h2><p>${adlar(c)} için bir şey götür. Coin: <b>${S.coin}</b></p><div class="hediyeler">${Object.entries(HEDIYE).filter(([k]) => k !== 'mg' || S.canta.mg > 0).sort((a, b) => (S.canta[b[0]] || 0) - (S.canta[a[0]] || 0) || a[1][1] - b[1][1]).slice(0, 9).map(([k, v]) => { const cn = S.canta[k] > 0; return `<button class="sec" style="background:#fff" data-h="${k}" ${!cn && v[1] > S.coin ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${cn ? 'Çantanda' : `${COIN} ${v[1]}`}</span></button>`; }).join('')}</div><button class="btn krem" id="bos">Eli boş git</button>`);
  bag('[data-h]', b => { d.remove(); const k = b.dataset.h; if (!(S.canta[k] > 0)) S.coin -= HEDIYE[k][1]; else S.canta[k]--; f(k); }, d); bag('#bos', () => { d.remove(); f(null); }, d);
}

// ---------- misafirlik, yemek, çift buluşması ----------
const yaz2 = (t, c, s) => t.replaceAll('{a}', ilk(ID[c.a])).replaceAll('{b}', ilk(ID[c.b])).replaceAll('{s}', s ? ilk(ID[s]) : '').replaceAll('{ben}', ilk(ID[S.ben]));
const pk = (c, t) => c.sev.includes(t) ? 5 : c.gic.includes(t) ? -4 : 2;
function kaciriciSor(liste, ad) { S.sozler = S.sozler || {}; let l = S.sozler[ad] || []; if (l.length >= liste.length) l = []; const i = sec(liste.map((_, j) => j).filter(j => !l.includes(j))); l.push(i); S.sozler[ad] = l; return liste[i]; }
function ciftSahne(c, bg, ilkKim, ek = []) {
  const sn = sahneKur(ID[ilkKim || c.a], bg, false); let su = ilkKim || c.a; $('#ay').addEventListener('click', () => ayarlar(true)); const ms = document.createElement('div'); ms.className = 'masa'; const l = [...new Set([c.a, c.b, ilkKim, ...ek].filter(Boolean))]; ms.innerHTML = l.map(i => minik(ID[i])).join(''); $('.ust .bos').replaceWith(ms); const isa = () => [...ms.children].forEach((e, i) => e.classList.toggle('var', l[i] === su)); isa();
  sn.don = id => { if (su !== id && sn.canli()) { su = id; sn.degis(ID[id]); isa(); } }; sn.kim = (id, t, y) => { sn.don(id); return sn.de(1, t, y); };
  sn.sohbet = async (X, s) => { const id = X[0] === 's' ? s : c[X[0]]; sn.don(id); const o = await sn.sor(yaz2(X[1], c, s), kar(X.slice(2)).map(x => [yaz2(x[0], c, s), x[1]])), d = pk(ID[id], o[1]); await sn.de('ben', o[0]); if (!sn.canli()) return 0; artiYaz(d); cal(d > 0 ? 'iyi' : 'kotu'); await sn.de(1, tepki(o[1], d > 3 ? 'i' : d < 0 ? 'k' : 'n'), d > 3 ? 1 : d < 0 ? 2 : 0); return d; };
  // dosyayı ne kadar okudun: üç şıklı soru
  sn.bil = async (soran, hedef) => { const H = ID[hedef], [al, sr] = sec([['yemek', 'en sevdiği yemek ne'], ['muzik', 'hangi müziği dinler'], ['hobi', 'boş zamanında ne yapar'], ['sinir', 'en çok neye sinir olur']]); const yan = kar([...new Set(KADRO.map(x => x[al]))].filter(x => x !== H[al])).slice(0, 2); sn.don(soran); const o = await sn.sor(`Söyle bakalım: ${ilk(H)} ${sr}?`, kar([H[al], ...yan]).map(x => [x[0].toLocaleUpperCase('tr') + x.slice(1), '', x === H[al], 0, 'Tahminin'])); const ok = o[2]; if (!sn.canli()) return ok; artiYaz(ok ? 6 : -2); cal(ok ? 'iyi' : 'kotu'); await sn.de(1, ok ? 'Doğru! Gerçekten dikkat ediyorsun.' : `Yanlış. Doğrusu: ${H[al]}.`, ok ? 1 : 2); return ok; };
  sn.oyun = async (metin, hz) => { await sn.de(null, metin); if (!sn.canli()) return .4; sn.sh.innerHTML = '<div class="kart" id="ib" style="display:grid;gap:14px"></div>'; return ibre($('#ib'), hz); };
  return sn;
}
function dostlukOdul(c, once) {
  const g = x => once < x && c.dost >= x; if (g(100)) { S.coin += 200; return ' Artık aile dostusunuz: 200 coin ve bu evden yüzde 20 fazla kira.'; }
  if (g(60)) { const u = KADRO.filter(x => uyar(ID[S.ben], x) && !rel(x.id) && !eskisi(x.id)); if (!sevgili() && S.rehber.length < rehEn() && u.length) { const y = sec(u.filter(x => arkadas(x.id, c.a) || arkadas(x.id, c.b)).concat(u.length ? [sec(u)] : [])); yeniRel(y.id, 28); S.bilgi[y.id] = 1; return ` Yakın dost oldunuz, seni bekar bir arkadaşlarıyla tanıştırdılar: ${tamAd(y)} rehberinde, kıvılcım 28.`; } S.coin += 100; return ' Yakın dost oldunuz. 100 coin borcunu sildiler.'; }
  if (g(30)) { for (const i of [...GRUBU[c.a].u, ...GRUBU[c.b].u]) S.bilgi[i] = 1; return ' Dost oldunuz. Çevrelerindeki herkesin sevdiği yerleri öğrendin.'; } return '';
}
function ziyaretBitti(c, sn, d, bas, s) { if (!sn.canli()) return; const once = c.dost; mutEkle(c, Math.round(d * .5)); dostEkle(c, sinir(Math.round(d), -10, 22)); const od = dostlukOdul(c, once), k = s && rel(s); if (k) { oyna(k, 3); k.ara = 0; } S.misGun = S.gun; S.saat = Math.max(S.saat, 1); yor(15); kaydet(); yenile(`${bas} Dostluk ${c.dost}, mutlulukları ${c.mut}.${od}`); }
const evIci = c => [7, 6, 20, 21, 22][evi(c) ? evi(c).sv : 0];
async function misafir(c, h) {
  const es = sevgili(), s = es && es.id !== c.a && es.id !== c.b ? es.id : null, sn = ciftSahne(c, evIci(c), 0, [s]), a = ID[c.a], b = ID[c.b]; let d = 0; S.misGun = S.gun; saydir('mis'); kaydet();
  await sn.de(null, `${adlar(c)} kapıyı birlikte açtı.${s ? ` ${ilk(ID[s])} da yanında.` : ''}${c.cocuk.length ? ` İçeriden ${c.cocuk[0]} bağırıyor.` : ''}`, 1);
  { const y = [c.a, c.b].map(tanis); if (y[0] || y[1]) await sn.kim(c.a, `Tanışmadık galiba. Ben ${oz(a)}, bu da ${oz(b)}.`, 1); if (!sn.canli()) return; } await sn.kim(c.a, c.dost >= 60 ? 'Anahtarın var artık, zili niye çalıyorsun?' : c.mut < 35 ? 'Hoş geldin. Ev biraz gergin, kusura bakma.' : 'Hoş geldin! Ayakkabını çıkar, terlik solda.', c.mut < 35 ? 2 : 1);
  if (h) { const g = [a, b].find(x => x.hs.includes(h)), k = [a, b].find(x => x.hk.includes(h)); d += g ? 8 : k ? -3 : 3; await sn.kim((g || k || b).id, g ? `${HEDIYE[h][0]}! Nereden bildin?` : k ? `${HEDIYE[h][0]}. Şey, düşünmen yeter.` : `${HEDIYE[h][0]}, ne zahmet ettin.`, g ? 1 : k ? 2 : 0); if (!sn.canli()) return; artiYaz(g ? 8 : k ? -3 : 3); }
  const eski = [c.a, c.b].find(x => eskisi(x) && eskisi(x).d > 0); if (eski) { await sn.kim(eski, 'Bir zamanlar biz de seninle böyle bir masada oturmuştuk. Garip, değil mi?', 0); const o = await sn.sor('Şimdi buradayız işte.', [['Mutlu olduğunu görmek güzel. Gerçekten.', 'N', 6], ['Geç kaldım galiba.', 'F', -6], ['O masada tatlıyı sen ödetmiştin bana.', 'K', 3]]); d += o[2]; if (!sn.canli()) return; artiYaz(o[2]); }
  d += await sn.sohbet(kaciriciSor(SOHBET, 'm')); if (!sn.canli()) return; if (Math.random() < .5) d += await sn.bil(c.a, c.b) ? 6 : -2; else { const p = await sn.oyun('Tavla tahtası açıldı. Zarı tam yeşilde bırak.', 80); d += p === 1 ? 7 : p > .5 ? 4 : 1; if (!sn.canli()) return; await sn.kim(c.b, p === 1 ? 'Düşeş mi? Bu zar hileli.' : p > .5 ? 'İyi oynuyorsun. Rövanş isterim.' : 'Kahveler senden o zaman.', p === 1 ? 2 : 1); }
  if (sn.canli()) d += await sn.sohbet(kaciriciSor(SOHBET, 'm')); ziyaretBitti(c, sn, d, d > 8 ? 'Kapıda yarım saat daha konuştunuz.' : 'Güzel bir ziyaretti.', s);
}
async function agirla(c) {
  const es = sevgili(), s = es && es.id !== c.a && es.id !== c.b ? es.id : null, a = ID[c.a], b = ID[c.b]; S.coin -= 30; S.misGun = S.gun; saydir('agir'); kaydet(); const sn = ciftSahne(c, evBg(), 0, [s]); let d = 0;
  tanis(c.a); tanis(c.b); await sn.de(null, `Akşam ${adlar(c)} sana geliyor. Mutfaktasın.`); const yan = sec(KADRO.filter(x => x !== a && x !== b && x.yemek !== a.yemek && x.yemek !== b.yemek)).yemek, bu = x => x[0].toLocaleUpperCase('tr') + x.slice(1);
  const o = await sn.sor('Ne pişiriyorsun?', kar([[bu(a.yemek), '', c.a, 0, 'Menü'], [bu(b.yemek), '', c.b, 0, 'Menü'], [bu(yan), '', 0, 0, 'Menü']]), 0), p0 = await sn.oyun('Ocak yanıyor. Tam kıvamında durdur.', 70), p = yet('Yeme içme') ? Math.max(.75, p0) : p0; if (!sn.canli()) return;
  const t = (o[2] ? 5 : 0) + (yet('Yeme içme') ? 5 : 0) + (p === 1 ? 7 : p > .5 ? 4 : -3); d += t; artiYaz(t); await sn.kim(o[2] || c.a, p < .5 ? 'Dumanı görünce yangın sandık. Ama tadı fena değil.' : o[2] ? 'Bu benim en sevdiğim yemek! Hatırlamışsın.' : 'Eline sağlık, tabağı sıyırdım.', p < .5 ? 0 : 1);
  if (sn.canli()) d += await sn.sohbet(kaciriciSor(SOHBET, 'm')); if (sn.canli() && s) d += await sn.bil(c.b, s) ? 6 : -2; else if (sn.canli()) d += await sn.sohbet(kaciriciSor(SOHBET, 'm')); if (sn.canli()) await sn.kim(c.b, 'Bir dahaki sefere bizde. İtiraz yok.', 1); ziyaretBitti(c, sn, d, 'Bulaşıklar sabaha kaldı, keyfin yerinde.', s);
}
function ciftYer(c, r) {
  const l = kar(Object.entries(MEKAN)).sort((x, y) => { const p = k => [c.a, c.b, r.id].filter(i => ID[i].mk.includes(k)).length; return p(y[0]) - p(x[0]) || x[1][1] - y[1][1]; }).slice(0, 5); if (!l.some(x => x[1][1] <= S.coin)) l.push(['pk', MEKAN.pk]);
  const d = katman(`<h2 style="font-size:26px">Dört kişilik akşam</h2><p>Sen, ${ilk(ID[r.id])}, ${adlar(c)}. Coin: <b>${S.coin}</b></p>${l.map(([k, v]) => { const sv = [c.a, c.b, r.id].filter(i => ID[i].mk.includes(k) && (S.bilgi[i] || i === r.id)).map(i => ilk(ID[i])); return `<button class="sec" data-m="${k}" ${v[1] > S.coin ? 'disabled' : ''}><i style="background-image:url(img/bg${v[3]}.webp)"></i><span><b>${v[0]}</b><small>${sv.length ? `<span class="arti">${sv.join(', ')} bayılır</span>` : v[4]}</small></span><span class="fiyat">${COIN} ${v[1]}</span></button>`; }).join('')}<button class="btn krem" data-kapat>Vazgeç</button>`);
  bag('[data-m]', b => { d.remove(); S.coin -= MEKAN[b.dataset.m][1]; ciftDate(c, r, b.dataset.m); }, d);
}
async function ciftDate(c, r, mk) {
  const s = r.id, P = ID[s], sn = ciftSahne(c, MEKAN[mk][3], s); let d = 0, e = 0; S.dateGun = S.gun; r.date++; r.ara = 0; saydir('cd'); saydir('date'); kaydet(); // d: çiftle dostluk, e: yanındakiyle aran
  tanis(c.a); tanis(c.b); const sevdi = [c.a, c.b, s].filter(i => ID[i].mk.includes(mk)); d += sevdi.length * 2; if (P.mk.includes(mk)) e += 3;
  await sn.de(null, `${MEKAN[mk][0]}. Dört sandalye, tek masa. ${sevdi.length ? `${ilk(ID[sevdi[0]])} burayı çok seviyor.` : ''}`, 0); await sn.kim(c.a, birlikte(r) ? 'Sonunda bizim gibi bir çift! Oturun, oturun.' : `${ilk(P)}, demek meşhur kişi sensin.`, 1);
  const tur3 = kar(['a', 'b', 's']).slice(0, 2); for (const kim of [...tur3, 's']) { const X = CIFTSOZ.filter(x => x[0] === kim); const y = await sn.sohbet(kaciriciSor(X, 'c' + kim), s); if (!sn.canli()) return; if (kim === 's') e += y; else { d += y; e += y > 0 ? 1 : -1; } }
  const ok = await sn.bil(c.b, s); if (!sn.canli()) return; e += ok ? 6 : -3; d += ok ? 2 : 0;
  if (Math.random() < .3 && ist(ID[c.b], ID[S.ben])) { await sn.kim(c.b, `${ilk(P)} ile ${ilk(ID[c.a])} içecek almaya gitti. Bir şey itiraf edeyim mi? Sana bakmadan duramıyorum.`, 1); const o = await sn.sor('Aramızda kalsın ama.', [['Bunu duymamış olayım. İkimizin de sevdiği var.', 'D', 0], ['Ben de fark ettim.', 'F', 1], [`${ilk(ID[c.a])} bunu bilmeli.`, 'C', 2]]); if (!sn.canli()) return; if (o[2] === 0) { d += 4; e += 2; await sn.de(1, 'Haklısın. Özür dilerim. Unutalım.', 0); } else if (o[2] === 1) { mutEkle(c, -18); const yk = Math.random() < P.sez * .15; e += yk ? -16 : 0; await (yk ? sn.kim(s, 'Bardakları bırakıp size baktım. Ne kadar sürdü bu bakışma?', 2) : sn.de(1, 'Geliyorlar. Gülümse.', 1)); } else { mutEkle(c, -10); d -= 6; await sn.kim(c.a, 'Bana söylediğin için sağ ol. Bu gece uzun olacak.', 2); } }
  else { const p = await sn.oyun('Takım oyunu! Kaybeden çift tatlıları ısmarlıyor. Yeşilde durdur.', 90), pr = p === 1 ? 30 : 0; if (!sn.canli()) return; e += p === 1 ? 6 : p > .5 ? 3 : -1; S.coin = Math.max(0, S.coin + (p < .5 ? -10 : pr)); await sn.kim(p > .5 ? s : c.b, p === 1 ? 'Kazandık! Seninle takım olmak çok güzel.' : p > .5 ? 'Berabere. Tatlıları bölüşüyoruz.' : 'Tatlılar sizden! Ben iki tane alırım.', 1); }
  if (!sn.canli()) return; const once = c.dost, b = birlikte(r); e = Math.round(e * (b ? .7 : 1)); oyna(r, e); mutEkle(c, 5); dostEkle(c, sinir(d + 4, -10, 24)); const od = dostlukOdul(c, once); S.saat = 2; yor(20); kaydet(); cal(e > 0 ? 'buyuk' : 'kotu');
  if (deger(r) <= 0) { kapat(s, 'Çift buluşmasında bitti', 'notr'); return yenile(`${ilk(P)} eve tek başına gitti.`); } yenile(`${ilk(P)} ile ${b ? 'bağın' : 'kıvılcımın'} ${e >= 0 ? '+' : ''}${e}, şimdi ${deger(r)}. ${adlar(c)} ile dostluk ${c.dost}.${od}`);
}
async function evliSohbet(c, cf) {
  const sn = ciftSahne(cf, S.yer === 'ofis' ? 2 : 9, c.id), yer = S.yer, e = esiKim(cf, c.id), es = eskisi(c.id); if (tanis(c.id)) await sn.de(1, soz('evliTan', c), 1); if (!sn.canli()) return;
  await sn.de(1, es && es.d > 0 ? `Aa, sen. Evlendim ben, duydun mu? ${ilk(ID[e])} ile.` : soz(cf.mut < 35 ? 'evliKotu' : 'evli', c, { e: ilk(ID[e]) }), cf.mut < 35 ? 2 : 1); const o = await sn.sor(soz('evliSor', c), [[soz('evliGor', c), 'N', 1], [soz('evliDert', c), 'D', 2], ['Acelem var, selam söyle.', '', 0, 0, 'Uzaklaş']]); if (!sn.canli()) return; if (!o[2]) return gez(yer);
  dostEkle(cf, 3); if (o[2] === 2) mutEkle(cf, 4); kaydet(); await sn.de(1, soz(o[2] === 1 ? 'evliGel' : 'evliSag', c), 1); if (sn.canli()) gez(yer, null, `${adlar(cf)} ile dostluk ${cf.dost}. ${o[2] === 1 ? 'Kasabadan evlerine uğrayabilirsin.' : `Mutlulukları ${cf.mut}.`}`);
}

// ---------- çöpçatanlık ----------
const uyum = (a, b) => sinir(45 + a.mk.filter(x => b.mk.includes(x)).length * 11 + [...a.sev].filter(x => b.sev.includes(x)).length * 7 - [...a.sev].filter(x => b.gic.includes(x)).length * 8 - [...b.sev].filter(x => a.gic.includes(x)).length * 8 + (GRUBU[a.id] === GRUBU[b.id] ? 6 : 0) - (Math.abs(a.alkol - b.alkol) > 1 ? 10 : 0) - (Math.abs(a.yas - b.yas) > 12 ? 12 : 0), 8, 98);
const bekarlar = () => KADRO.filter(c => !flortKim(c.id) && c.id !== S.ben && !mesgul(c.id) && !rel(c.id) && !K_().kis[c.id]);
function copcatan() {
  const k = K_(), yer = bina('cop'); secenek('Çöpçatan bürosu', k.es.length ? 'Her çift günde bir kez buluşur. Onlara fikir ver, 70 puana gelince evlenirler.' : 'İki bekar seç, buluştur, düğünlerini yap.', [...k.es.map(e => [adlar(e), () => tanistir(e), 'sari', `Puan ${e.p}/70${e.gun === k.gun ? ', bugün buluştular' : ''}`, e.gun === k.gun]), ['Yeni iki kişi seç', () => bekarSec(null), '', `${k.es.length}/${yer} çift. Dosya ücreti 60 coin`, k.es.length >= yer || S.coin < 60], ['Kapat', null, 'krem']]);
}
function bekarSec(a, g = 'k') {
  const l = bekarlar(), u = a ? l.filter(b => b.id !== a.id && ist(a, b) && ist(b, a)).map(b => [b, uyum(a, b)]).sort((x, y) => y[1] - x[1]) : l.filter(c => c.g === g).map(c => [c]);
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><h2 style="font-size:23px">${a ? `${ilk(a)} için kim?` : 'Kimi evlendirelim?'}</h2></div>${a ? '' : `<div class="cipler"><button data-g="k" aria-pressed="${g === 'k'}">Kadınlar</button><button data-g="e" aria-pressed="${g === 'e'}">Erkekler</button></div>`}<div class="kaydir" style="flex:1"><div class="izgara">${u.map(([c, p]) => `<button class="kisikart" data-c="${c.id}" style="background:${zemin(c)}">${kucuk(c)}<div><b>${tamAd(c)}, ${c.yas}</b><small>${p ? `Uyum yüzde ${p}` : c.is}</small></div></button>`).join('') || '<p style="grid-column:1/-1">Uygun bekar kalmamış.</p>'}</div></div>`, 'duz');
  bag('#g', () => a ? bekarSec(null, a.g) : gez('m0')); bag('[data-g]', b => bekarSec(null, b.dataset.g)); bag('[data-c]', b => { const c = ID[b.dataset.c]; if (!a) return bekarSec(c); S.coin -= 60; tanis(a.id); tanis(c.id); const e = { a: a.id, b: c.id, p: Math.round(uyum(a, c) * .4), n: 0, gun: 0 }; K_().es.push(e); kaydet(); tanistir(e); });
}
async function tanistir(e) {
  const a = ID[e.a], b = ID[e.b], k = K_(); e.gun = k.gun; e.n++; kaydet(); const mk = sec([...a.mk, ...b.mk]), sn = ciftSahne(e, MEKAN[mk][3]);
  await sn.de(null, `${MEKAN[mk][0]}. ${adlar(e)}, ${e.n}. buluşma. Sen yan masada menünün arkasındasın.`, 0); await sn.kim(e.a, e.n === 1 ? `Merhaba, ben ${ilk(a)}. Biraz gerginim.` : 'Bu sefer daha az gerginim. Az.', 0);
  const T = kar(Object.keys(TARZ).filter(t => t !== 'Y')).slice(0, 3); const iyi = [...a.sev].find(x => b.sev.includes(x)) || sec([...b.sev]); if (!T.includes(iyi)) T[rnd(3)] = iyi; const FIKIR = { D: 'Olduğun gibi ol, açık konuş.', A: 'Başarılarından bahset, parla.', M: 'Alçakgönüllü ol, soru sor.', K: 'Bir espri patlat.', R: 'Mum iste, göz göze gelin.', F: 'Biraz iltifat, biraz bakış.', Z: 'Derin bir soru sor.', C: 'Kalk, dansa kaldır.', N: 'Dinle, sadece dinle.' };
  let d = 0; for (let i = 0; i < 2; i++) { const id = i ? e.a : e.b, kr = i ? b : a, X = ID[id]; sn.don(kr.id); const o = await sn.sor(`${ilk(kr)} masanın altından sana yazdı: "Ne yapayım? ${ilk(X)} sıkılmasın."`, kar(T).map(t => [FIKIR[t], t]), 0); const p = pk(X, o[1]) + 4; d += p; if (!sn.canli()) return; artiYaz(p); await sn.kim(id, tepki(o[1], p > 7 ? 'i' : p < 2 ? 'k' : 'n'), p > 7 ? 1 : p < 2 ? 2 : 0); if (!sn.canli()) return; }
  e.p = sinir(e.p + d, 0, 100); kaydet(); if (e.p >= 70) { await sn.kim(e.a, `${ilk(b)}, çok erken belki ama biliyorum. Benimle evlenir misin?`, 1); await sn.kim(e.b, 'Evet! Yan masadaki de duydu mu? Evet!', 1); if (!sn.canli()) return; k.es = k.es.filter(x => x !== e); const cf = ciftYap(e.a, e.b), t = bina('dug') * 200; S.coin += t; const s = seviyeBak(); cal('buyuk'); kaydet(); return dugun(cf, `${adlar(cf)}. ${e.n} buluşma ve gizli bir danışman.`, t, s); }
  if (e.n >= 5) { k.es = k.es.filter(x => x !== e); kaydet(); return gez('m0', null, `${adlar(e)} olmadı. Arkadaş kaldılar.`); } gez('m0', null, `Puan ${e.p}/70. ${e.p > 55 ? 'Az kaldı, yarın yine buluşacaklar.' : 'Yarın yine buluşacaklar.'}`);
}

// ---------- geçen gün ve kapıya gelenler ----------
function kasabaGece() {
  const k = K_(), h = []; k.gun++; for (const c of [...k.ciftler]) {
    const g = gelir(c); c.kasa = Math.min(c.kasa + g, g * 6); if (!benimki(c)) { const t = hedefMut(c); c.mut = sinir(c.mut + (c.mut < t ? 2 : c.mut > t ? -1 : 0), 0, 100); if (c.mut <= 0) { h.push(`${adlar(c)} boşandı. Evleri boş kaldı.`); bosan(c.a); haberci(`${adlar(c)} boşandı. Sebep: kimse kimseyi dinlememiş.`, [c.a, c.b], { bas: 1 }); continue; } }
    if (!benimki(c) && c.cocuk.length < 2 && c.cocuk.length + (c.buyuk || []).length < 3 && K_().nesil.length < 230 && k.gun - c.gun > 6 + c.cocuk.length * 8 && c.mut > 55 && Math.random() < .12) { const ad = sec(COCUK.filter(x => !k.ciftler.some(y => y.cocuk.includes(x)))) || sec(COCUK); c.cocuk.push(ad); haberci(`${adlar(c)} evinde bayram: ${ad} dünyaya geldi.`, [c.a, c.b], { bas: 1 }); h.push(`${adlar(c)} artık üç kişiden kalabalık: ${ad} geldi.`.replace('üç kişiden kalabalık', c.cocuk.length > 1 ? 'dört kişi' : 'üç kişi')); }
  }
  if (bina('muz')) S.coin += bina('muz') * 25; if (bina('ham')) { const r = sevgili(); if (r) r.bag = Math.min(100, r.bag + bina('ham')); }
  if (bina('bel')) { let n = 0; for (const c of [...k.ciftler, ...Object.values(k.isl)]) { n += Math.floor(c.kasa || 0); c.kasa = 0; } if (n) { S.coin += n; h.push(`Belediye ${n} coin kira topladı.`); } } kasabaHayati(); const s = seviyeBak(); if (s) h.push(s); return h.slice(0, 4);
}
function kasabaOlay() {
  const k = K_(), b = evliMi(S.ben), bas = k.ciftler.filter(c => !benimki(c)); if (!bas.length && !b) return false;
  const l = []; if (bas.length) l.push('kriz', 'kriz', 'gelen', 'tuz'); if (bas.length > 2) l.push('senlik'); if (b && b.cocuk.length) l.push('cocuk', 'cocuk'); if (bas.some(c => c.cocuk.length)) l.push('cocuk'); if (bas.some(c => evi(c) && evi(c).sv < 4)) l.push('buyuk'); if (b && b.mut > 70 && b.cocuk.length < 2 && S.bebekGun !== S.gun && k.gun - b.gun >= 4 + b.cocuk.length * 8) l.push('bebek', 'bebek'); if (!l.length) return false;
  olayOyna(sec(l), bas, b); return true;
}
async function olayOyna(t, bas, b) {
  if (t === 'cocuk') { const u = [...(b ? [b, b] : []), ...bas].filter(c => c.cocuk.length); S.yer = 'ev'; if (u.length) return cocukOlay(sec(u)); return ev(); }
  const k = K_(), c = t === 'bebek' ? b : t === 'kriz' ? [...bas].sort((x, y) => x.mut - y.mut)[rnd(Math.min(3, bas.length))] : t === 'buyuk' ? sec(bas.filter(x => evi(x) && evi(x).sv < 4)) : sec(bas); S.yer = 'ev';
  if (t === 'bebek') { const s = esiKim(b, S.ben), sn = ciftSahne(c, evBg(), s); await sn.de(1, 'Dün gece boş odaya baktım. Orası bir çocuk odası olabilir, değil mi?', 0); const o = await sn.sor('Bir çocuğumuz olsun ister misin?', [['Evet. Duvarları sarıya boyayalım.', '', 1], ['Henüz değil. Biraz daha ikimiz olalım.', '', 0]]); S.bebekGun = S.gun; if (!sn.canli()) return; if (!o[2]) { await sn.de(1, 'Olur. Acelemiz yok.', 0); return sn.canli() && ev('Boş oda şimdilik ütü odası.'); } const ad = sec(COCUK); b.cocuk.push(ad); mutEkle(b, 8); await sn.de(null, 'Aylar göz açıp kapayınca geçti.'); await sn.de(1, `Adı ${ad} olsun.`, 1); if (!sn.canli()) return; cal('buyuk'); const s2 = seviyeBak(); kaydet(); return ev(`${ad} aileye katıldı. ${s2}`); }
  if (t === 'kriz') { const X = sec(KRIZ), id = c[X[0]], sn = ciftSahne(c, evBg(), id); await sn.de(null, `Kapı çaldı. ${tamAd(ID[id])}, gözleri şiş.`); const d = await sn.sohbet(X); if (!sn.canli()) return; const g = d > 0 ? d * 2 + 2 : -14; mutEkle(c, g); dostEkle(c, d > 0 ? 6 : -4); await sn.de(1, d > 0 ? 'Eve dönüyorum. Sağ ol.' : 'Keşke hiç gelmeseydim.', d > 0 ? 1 : 2); kaydet(); return sn.canli() && ev(`${adlar(c)}: mutluluk ${c.mut}.${c.mut < 25 ? ' Bu evlilik tehlikede, bir uğra.' : ''}`); }
  const sn = ciftSahne(c, evBg(), sec([c.a, c.b])); await sn.de(null, `Kapıda ${adlar(c)}.`);
  if (t === 'tuz') { const o = await sn.sor('Günaydın komşu, biraz tuzun var mı? Bir de tencere. Bir de tarif.', [['Al, benim pişirdiğimi de götürün.', 'N', 8], ['Tuz var, sabır yok.', 'K', 4], ['Marketi gösterebilirim.', 'D', -3]]); dostEkle(c, o[2]); await sn.de(1, o[2] > 5 ? 'Seni bu sokağa kim getirdiyse iyi etmiş.' : o[2] > 0 ? 'Tuz yeter, sabrı biz getiririz.' : 'Peki. Biz de yürürüz.', o[2] > 0 ? 1 : 2); kaydet(); return sn.canli() && ev(`Dostluk ${c.dost}.`); }
  if (t === 'gelen') { const h = sec(['ck', 'ci', 'ki']); await sn.de(1, 'Geçiyorduk, uğradık. Elimiz boş değil.', 1); const d = await sn.sohbet(kaciriciSor(SOHBET, 'm')); if (!sn.canli()) return; S.canta[h] = (S.canta[h] || 0) + 1; dostEkle(c, 5 + d); mutEkle(c, 3); kaydet(); return ev(`${HEDIYE[h][0]} getirdiler, çantana koydun. Dostluk ${c.dost}.`); }
  if (t === 'senlik') { const o = await sn.sor('Kasabada bir şenlik yapalım diyoruz. Destek olur musun?', [['Tabii, 120 coin benden.', 'N', 1], ['Şarkı söylerim, bedava.', 'K', 2], ['Bu ara olmaz.', 'D', 0]].filter(x => x[2] !== 1 || S.coin >= 120)); if (!sn.canli()) return; if (o[2] === 1) S.coin -= 120; k.ciftler.forEach(x => mutEkle(x, [-1, 8, 3][o[2]])); await sn.de(1, ['Peki, seneye artık.', 'Meydanı ışıklarla donatacağız!', 'Sesini duymuştuk. Yine de olur.'][o[2]], o[2] ? 1 : 0); kaydet(); return sn.canli() && ev(o[2] === 1 ? 'Şenlik sabaha kadar sürdü. Herkesin mutluluğu 8 arttı.' : o[2] ? 'Detone ama samimiydi. Mutluluk 3 arttı.' : 'Meydan bu yıl sessiz.'); }
  const f = EVFIYAT[evi(c).sv + 1], o = await sn.sor(`Bu ev bize küçük geliyor. ${EVAD[evi(c).sv + 1]} hayal ediyoruz.`, [[`Yaptıralım. (${f} coin)`, 'N', 1], ['Biraz daha sabredin, sıra size gelecek.', 'D', 0], ['Küçük ev, büyük aşk.', 'R', 2]].filter(x => x[2] !== 1 || S.coin >= f)); if (!sn.canli()) return; if (o[2] === 1) { S.coin -= f; evi(c).sv++; mutEkle(c, 12); dostEkle(c, 10); } else mutEkle(c, o[2] ? 1 : -3); await sn.de(1, o[2] === 1 ? 'Ciddi misin? Bavulları açmayalım o zaman!' : 'Anlıyoruz. Hayal bedava.', o[2] === 1 ? 1 : 0); const s = seviyeBak(); kaydet(); return sn.canli() && ev(`${adlar(c)}: mutluluk ${c.mut}. ${s}`);
}

// ---------- yaşayan kasaba: gazete, aşklar, küslükler, yeni nesil, amaçlar, işletmeler, mevsimler, gezi linki ----------
let GEZ = null; // başka birinin kasabasını gezerken dolu
const yet = k => !!(S && !GEZ && ID[S.ben] && (ID[S.ben].kat === k || (S.kas && (S.kas.miras || []).some(m => m.kat === k))));
const mevsim = () => S && S.kas ? Math.floor((S.kas.gun - 1) / MEVGUN) % 4 : 0, MEVKISA = ['Bahar', 'Yaz', 'Güz', 'Kış'];
const mevImg = i => { const m = mevsim(); return m === 3 && [1, 20, 21, 22, 23, 26, 34].includes(i) ? i + 'w' : m === 2 && [1, 20, 21, 23, 26].includes(i) ? i + 's' : i; };
const kisMi = () => mevsim() === 3, yapiImg = (a, m) => a + (kisMi() && m !== 4 ? 'w' : '');
const haberci = (t, y = [], x = {}) => { t = kckTarif(t); const k = K_(); (k.gunluk = k.gunluk || []).push({ t, y, ...x }); };
const kus = (a, b) => K_().kus.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a)), eskiEs = (a, b) => K_().eski.some(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
const kusEt = (a, b, n) => { if (a !== b && !kus(a, b)) K_().kus.push({ a, b, gun: K_().gun, n: n || sec(KUSNEDEN) }); };
const AD = i => tamAd(ID[i]);

// ---------- yeni nesil kişileri ----------
let nesilIz = '';
function nesilKur() { // kasabaya özgü kişileri ortak listelere işler
  const l = S && S.kas && S.kas.nesil || [], iz = JSON.stringify(l.map(c => [c.id, c.taban, c.sac, c.ad])); if (iz === nesilIz) return; nesilIz = iz;
  for (let i = KADRO.length - 1; i >= 0; i--) if (KADRO[i].nesil) { const c = KADRO[i]; delete ID[c.id]; delete GRUBU[c.id]; delete KIM[c.id]; delete YUZ[c.id]; KADRO.splice(i, 1); }
  for (const [i, p] of YUZLER) { document.documentElement.style.removeProperty('--y-' + i); p.then(u => u && URL.revokeObjectURL(u)); } YUZLER.clear();
  const g = GRUP.find(x => x.yeni) || (GRUP.push({ ad: 'Yeni nesil', u: [], yeni: 1 }), GRUP.at(-1)); g.u.length = 0;
  for (const c of l) { KADRO.push(c); ID[c.id] = c; GRUBU[c.id] = g; g.u.push(c.id); const n = +c.id.slice(1); KIM[c.id] = [(c.g === 'k' ? 0 : 5) + n % 5, -1, 1.02 + (n % 4) * .012]; YUZ[c.id] = YUZ[c.taban].map(z => c.ayna ? [600 - z[0], z[1], -z[2], z[3], z[4], 600 - z[5], 600 - z[6], z[7], z[8]] : z); }
}
const ata = (c, d = 2) => !c || !c.ana || !d ? [] : c.ana.flatMap(i => [i, ...ata(ID[i], d - 1)]);
const akraba = (a, b) => { const x = [a.id, ...ata(a)], y = [b.id, ...ata(b)]; return x.some(i => y.includes(i)); };
const akran = (a, b) => (a.nesil || 0) === (b.nesil || 0) && !akraba(a, b);
const renkKar = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), hexle = r => '#' + r.map(v => sinir(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
const tenOf = c => c.ten || TEN[c.id] || TEN.k6, sacOf = c => c.sac || c.look[2];
function yeniKisi(ana, nesil, on = {}) {
  const k = K_(), g = on.g || (Math.random() < .5 ? 'k' : 'e'), P = (ana || []).map(i => ID[i]), say = t => k.nesil.filter(c => c.taban === t).length, tb = kar(TABAN.filter(t => t[0] === g)).sort((a, b) => say(a) - say(b))[0], kat = on.kat || (P.length && Math.random() < .45 ? sec(P).kat : sec(Object.keys(ISLER)));
  const ten = P.length > 1 ? renkKar(tenOf(P[0]), tenOf(P[1]), .25 + Math.random() * .5) : sec(Object.values(TEN)), gri = h => { const [a, b, c] = hex3(h); return Math.max(a, b, c) - Math.min(a, b, c) < 26 && a > 120; }; // ağarmış saç miras kalmaz
  let sac = P.length ? sacOf(sec(P)) : sec(['#2a1c16', '#7a3b22', '#c99a4e', '#15100e', '#a4512a', '#5e3b28', '#d8b878']); if (gri(sac)) sac = sec(['#2a1c16', '#5e3b28', '#7a3b22']); sac = hexle(renkKar(hex3(sac), hex3(sec(['#2a1c16', '#7a3b22', '#c99a4e', '#a4512a'])), Math.random() * .35));
  const sev = [...new Set([...(on.huy || ''), ...kar(P.flatMap(p => [...p.sev])), ...kar([...'DAMKRFZCN'])])].slice(0, 3), gic = kar([...'DAMKRFZCN']).find(x => !sev.includes(x)), eski = KADRO.filter(c => !c.nesil), hd = kar(Object.keys(HEDIYE).filter(x => x !== 'mg'));
  const soyad = P.length ? sec(P).ad.split(' ').slice(1).join(' ') || sec(SOYADLAR) : sec(SOYADLAR), kul = new Set(KADRO.map(c => c.ad.split(' ')[0])), ad = on.ad || sec(ADLAR[g].filter(x => !kul.has(x)).concat(kul.size > 130 ? ADLAR[g] : [])) || sec(ADLAR[g]), alkol = rnd(3), kaynak = P.length ? P : [sec(eski)];
  k.nsay = (k.nsay || 0) + 1;
  const c = { id: 'n' + k.nsay, g, ad: `${ad} ${soyad}`, yas: 21 + rnd(4), is: sec(ISLER[kat]), kat, alkol, sev: sev.join(''), gic: gic || 'Y', hs: hd.filter(x => x !== 'sa' || alkol).slice(0, 2), hk: hd.slice(5, 6), mk: kar(Object.keys(MEKAN).filter(m => !MEKAN[m][2] || alkol)).slice(0, 3), hobi: sec(kaynak).hobi, yemek: sec([...kaynak, sec(eski)]).yemek, muzik: sec(eski).muzik, sinir: sec(eski).sinir, hayal: HAYALLER[kat], soz: SOZLER[k.nsay % SOZLER.length],
    bio: P.length ? `${ilk(P[0])} ve ${ilk(P[1])} çiftinin çocuğu, bu kasabada büyüdü. Herkes onu tanıdığını sanıyor, kendisi henüz emin değil.` : 'Kasabaya yeni taşındı. Bir bavul, bir plan, planın yarısı eksik.', zor: 1 + rnd(3), sez: 1 + rnd(5), renk: sec(Object.keys(RENK)), look: [2, 'x', sac, ID[tb].look[3], 'x', '#888888', ''], nesil, gel: k.gun, taban: tb, ayna: rnd(2), sac, kiyafet: sec(['#2f6f8a', '#b0413a', '#3d6a57', '#d99a2f', '#6b4a86', '#e3dccf', '#2b3a4c', '#b9708a', '#5f7f52']), ten, ana: P.length ? ana : null };
  k.nesil.push(c); return c;
}
function gidenler() { // uzun süre kimseyle bağı olmayan yeni gelenler trenle döner, kayıt şişmez
  const k = K_(); if (k.nesil.length < 110) return; const { nesil, gazete, arsiv, gunluk, ...kalan } = k, { kas, sokak, konusulan, ofis, gorulen, ...ben } = S, iz = JSON.stringify([kalan, ben], (q, v) => q === 'buyuk' ? undefined : v) + JSON.stringify(nesil.map(c => c.ana)); const g = nesil.filter(c => k.gun - (c.gel || 0) > (c.ana ? 50 : 30) && !iz.includes(`"${c.id}"`)).slice(0, 6).map(c => c.id); if (!g.length) return; for (const i of g) if (ID[i] && ID[i].ana) { haberci(`${AD(i)} bavulunu topladı, şehre taşındı. İstasyonda çok mendil sallandı.`); break; } k.nesil = nesil.filter(c => !g.includes(c.id)); for (const c of k.ciftler) if (c.buyuk) c.buyuk = c.buyuk.filter(i => !g.includes(i)); const yok = l => (l || []).filter(i => !g.includes(i)); S.sokak = yok(S.sokak); S.ofis = yok(S.ofis); S.gorulen = yok(S.gorulen); if (g.includes(S.aday)) S.aday = null; for (const y of Object.values(k.kis)) for (const q of ['sokak', 'ofis', 'gorulen']) y[q] = yok(y[q]); nesilKur();
}
function buyumeBak() { // yetişkin olan çocuklar
  const k = K_(), yas = 24; for (const c of k.ciftler) {
    c.dog = c.dog || {}; c.huy = c.huy || {}; c.buyuk = c.buyuk || []; for (const ad of [...c.cocuk]) { if (!c.dog[ad]) c.dog[ad] = k.gun; if (k.gun - c.dog[ad] < yas || k.nesil.length > 240) continue;
      const n = Math.max(ID[c.a].nesil || 0, ID[c.b].nesil || 0) + 1, y = yeniKisi([c.a, c.b], n, { ad, huy: c.huy[ad] }); c.cocuk = c.cocuk.filter(x => x !== ad); delete c.dog[ad]; c.buyuk.push(y.id); nesilIz = ''; nesilKur();
      const ist2 = y.g === 'k' ? 'e' : 'k', az = KADRO.filter(z => (z.nesil || 0) === n && !mesgul(z.id)).length < 6, a = az ? [yeniKisi(null, n, { g: ist2 }), yeniKisi(null, n, {})] : []; nesilKur(); haberci(`${ad} artık ${y.yas} yaşında bir yetişkin. ${y.is} olarak döndü${az ? `, yanında iki arkadaşı var` : ''}.`, [y.id, ...a.map(z => z.id)], { tur: 'yeni', id: y.id, bas: 1 }); }
  }
}
function soyAgaci() {
  const k = K_(), kok = k.ciftler.filter(c => (c.buyuk || []).length || c.cocuk.length).sort((a, b) => (ID[a.a].nesil || 0) - (ID[b.a].nesil || 0)), cz = (c, d, gor) => { if (gor.has(c)) return ''; gor.add(c); return `<div class="dal" style="margin-left:${d * 16}px"><button class="sec" data-c="${k.ciftler.indexOf(c)}" style="background:#fff">${ikili(c)}<span><b>${adlar(c)}</b><small>${evliSure(c)}</small></span></button>${c.cocuk.map(a => `<div class="yaprak">${a}, büyüyor</div>`).join('')}${(c.buyuk || []).map(i => { const e = evliMi(i); return e ? cz(e, 1, gor) : `<button class="sec yaprak" data-n="${i}">${minik(ID[i])}<span><b>${AD(i)}</b><small>${ID[i].yas} yaşında, bekar</small></span></button>`; }).join('')}</div>`; };
  const gor = new Set(), ilkler = kok.filter(c => !(ID[c.a].ana || ID[c.b].ana)), h = [...ilkler, ...kok].map(c => cz(c, 0, gor)).join(''); const d = katman(`<h2 style="font-size:28px">Soy ağacı</h2>${h || '<p>Henüz dalları yok. Evli çiftlerin çocukları olunca burada ağaç gibi büyür.</p>'}<button class="btn" data-kapat>Kapat</button>`);
  bag('[data-c]', b => { d.remove(); ciftKart(k.ciftler[+b.dataset.c]); }, d); bag('[data-n]', b => kisiKart(b.dataset.n), d);
}
function kisiKart(i) { const d = katman(`${dosya(ID[i])}${GEZ || i === S.ben ? '' : `<button class="btn sari" id="ol">${ilk(ID[i])} ol</button>`}<button class="btn" data-kapat>Kapat</button>`); bag('#ol', () => { $$('.katman').forEach(x => x.remove()); gec(i); }, d); }
async function cocukOlay(c) {
  const ad = sec(c.cocuk), X = sec(BUYUME), n = benimki(c), sn = ciftSahne(c, evBg(), n ? esiKim(c, S.ben) : sec([c.a, c.b])); if (!n) await sn.de(null, `${adlar(c)} çocukları için fikrini soruyor.`); const o = await sn.sor(X[0].replaceAll('{c}', ad), X.slice(1)); if (!sn.canli()) return; c.huy = c.huy || {}; c.huy[ad] = (o[1] + (c.huy[ad] || '')).slice(0, 2); mutEkle(c, 4); if (!n) dostEkle(c, 6); kaydet();
  await sn.de(1, 'Bunu büyüyünce hatırlar mı dersin?', 1); if (sn.canli()) ev(`${ad} bunu unutmayacak. Büyüyünce şunu sevecek: ${TARZ[o[1]][0].toLocaleLowerCase('tr')}.`);
}
async function aileSohbet(c) { // anne baba, çocuk, kuzen
  const ben = ID[S.ben], yer = S.yer, sn = sahneKur(c, yer === 'ofis' ? 2 : 9, false), kim = (ben.ana || []).includes(c.id) ? 'buyuk' : (c.ana || []).includes(ben.id) ? 'kucuk' : 'kuzen'; $('#ay').addEventListener('click', () => ayarlar(true));
  await sn.de(1, soz(kim, c), 1); const o = await sn.sor(soz('aileSor', c), [['Biraz akıl lazım, sevdiğim biri var.', 'D', 1], ['Seni görmek yetti.', 'R', 2], ['Harçlık fena olmaz.', 'K', 3]]); if (!sn.canli()) return;
  if (o[2] === 1) { const b = bilinmeyen()[0]; if (b) S.bilgi[b] = 1; await sn.de(1, b ? `${ilk(ID[b])} mı? Onu ${MEKAN[ID[b].mk[0]][0].toLocaleLowerCase('tr')} tarafına götür. Güven bana.` : 'Acele etme. Bizim ailede herkes geç bulur, iyi bulur.', 0); } else if (o[2] === 2) { yor(-20); await sn.de(1, 'Gel buraya, sarılayım.', 1); } else { S.coin += 40; await sn.de(1, 'Al. Kimseye söyleme.', 1); } kaydet(); if (sn.canli()) gez(yer, null, ['', 'Akıl alındı.', 'Enerjin 20 arttı.', '40 coin harçlık aldın.'][o[2]]);
}

// ---------- gece çalışan kasaba hayatı ----------
const tekler = () => KADRO.filter(c => c.id !== S.ben && !mesgul(c.id) && !rel(c.id) && !K_().kis[c.id] && !K_().flort.some(f => f.a === c.id || f.b === c.id));
function kasabaHayati() {
  const k = K_(), ben = S.ben; k.gunluk = k.gunluk || []; const bosVar = i => !ID[i] || i === ben || mesgul(i) || !!rel(i); gidenler(); buyumeBak();
  // flörtler
  for (const f of [...k.flort]) {
    if (bosVar(f.a) || bosVar(f.b)) { k.flort = k.flort.filter(x => x !== f); const g = [f.a, f.b].find(i => ID[i] && !mesgul(i) && !rel(i) && i !== ben), d = [f.a, f.b].find(i => i !== g); if (g && ID[d] && (rel(d) || d === ben)) haberci(`${AD(g)} dün gece yalnız içti. ${ilk(ID[d])} başkasıyla görüşüyormuş.`, [g]); continue; }
    if (f.p >= 100) { k.flort = k.flort.filter(x => x !== f); const c = ciftYap(f.a, f.b); c.dost = 0; haberci(`${AD(f.a)} ve ${AD(f.b)} sessiz sedasız evlendi. Şahitleri postacıydı.`, [f.a, f.b], { bas: 1 }); continue; }
    f.p += 3 + rnd(6) + Math.round((uyum(ID[f.a], ID[f.b]) - 50) / 12); if (Math.random() < .035) { k.flort = k.flort.filter(x => x !== f); if (Math.random() < .5) kusEt(f.a, f.b, 'ayrılık'); haberci(`${ilk(ID[f.a])} ile ${ilk(ID[f.b])} ayrıldı. Sebebi: çok sessiz bir akşam yemeği.`, [f.a, f.b]); continue; }
    if (f.p >= 100) { f.p = 100; haberci(`${AD(f.a)}, ${AD(f.b)} önünde diz çöktü. Cevap evet! Düğün için gözler sende.`, [f.a, f.b], { tur: 'nikah', a: f.a, b: f.b, bas: 1 }); } else if (f.p >= 35 && (!f.h || (k.gun - f.h > 5 && Math.random() < .2))) { const y = !f.h; f.h = k.gun; haberci(`${ilk(ID[f.a])} ile ${ilk(ID[f.b])} ${sec(GORDU)} görüldü.${y ? ' İkisi de "arkadaşız" dedi.' : ''}`, [f.a, f.b], { tur: 'flort', a: f.a, b: f.b }); }
  }
  if (k.gun > 3 && k.flort.length < 2 + Math.floor(k.ciftler.length / 10) && Math.random() < .2 + Math.min(.4, k.nesil.length * .004)) { const t = kar(tekler()); let iyi = null; for (const a of t.slice(0, 8)) for (const b of t) if (a !== b && ist(a, b) && ist(b, a)) { const u = uyum(a, b) + rnd(25); if (!iyi || u > iyi[2]) iyi = [a.id, b.id, u]; } if (iyi) { k.flort.push({ a: iyi[0], b: iyi[1], p: 10 }); } }
  // gizli ilişkiler
  for (const y of [...k.yasak]) {
    const c = evliMi(y.kim); if (!c || !ID[y.d] || y.d === ben) { k.yasak = k.yasak.filter(x => x !== y); continue; } y.n++; const es = esiKim(c, y.kim);
    if (y.n > 13) { k.yasak = k.yasak.filter(x => x !== y); if (Math.random() < .45) continue; mutEkle(c, -38); kusEt(es, y.d, 'aldatma'); haberci(`Kapılar çarptı: ${ilk(ID[es])}, ${ilk(ID[y.kim])} ile ${ilk(ID[y.d])} arasındakini öğrendi.`, [es, y.kim, y.d], { bas: 1, ...(c.mut > 0 ? { tur: 'kurtar', a: c.a, b: c.b } : {}) }); if (c.mut <= 0) { bosan(y.kim); if (!mesgul(y.d) && akran(ID[y.kim], ID[y.d])) k.flort.push({ a: y.kim, b: y.d, p: 45 }); haberci(`${adlar(c)} boşandı. Ev sessiz.`, [c.a, c.b]); } }
    else if (!y.duy && y.n > (yet('Medya') ? 3 : 6) && Math.random() < .25) { y.duy = 1; haberci(`${ilk(ID[y.kim])}, ${ilk(ID[y.d])} ile ${sec(GIZLI)} görülmüş. ${ilk(ID[es])} evdeydi.`, [y.kim, y.d], { tur: 'yasak', kim: y.kim, d: y.d, bas: 1 }); }
  }
  if (k.yasak.length < 2) for (const c of kar(k.ciftler)) if (!benimki(c) && c.mut < 62 && k.gun - c.gun > 4 && Math.random() < .07) { const kim = sec([c.a, c.b]), a = ID[kim], l = KADRO.filter(x => x.id !== ben && x.id !== c.a && x.id !== c.b && !rel(x.id) && ist(a, x) && ist(x, a)); if (l.length) k.yasak.push({ kim, d: sec(l).id, n: 0, duy: 0 }); break; }
  // küslükler
  for (const x of [...k.kus]) { if (!ID[x.a] || !ID[x.b] || k.gun - x.gun > 12) { k.kus = k.kus.filter(y => y !== x); continue; } for (const i of [x.a, x.b]) { const c = evliMi(i); if (c && !benimki(c)) c.mut = Math.max(5, c.mut - 1); } }
  if (k.gun > 2 && k.kus.length < 3 && Math.random() < .09) { const g = sec(GRUP.filter(x => x.u.length > 2)), [a, b] = kar(g.u.filter(i => i !== ben)); if (a && b && !kus(a, b)) { kusEt(a, b); const x = kus(a, b); haberci(`${g.ad} ikiye bölündü: ${ilk(ID[a])} ile ${ilk(ID[b])} küstü. Sebep: ${x.n}.`, [a, b], { tur: 'baris', a, b }); } }
  isletmeGece();
  if (S.soy && S.soy.y >= 60 && !S.soy.gz && ID[S.soy.diger]) { S.soy.gz = 1; haberci(`İsim vermiyoruz ama ${ilk(ID[ben])} ile ${ilk(ID[S.soy.diger])} son günlerde çok yakın.`, [ben, S.soy.diger], { tur: 'ben', bas: 1 }); }
  const g = mgun(), m = BAYRAM[mevsim()]; if (g === SENGUN - 1) haberci(`Yarın ${SENLIK[mevsim()][0]}. ${SENLIK[mevsim()][1]}`, [], { bas: 1 }); if (g === BAYGUN - 2) haberci(`${m[0]} iki gün sonra. Kiminle gideceğini şimdiden düşün.`, [], { bas: 1 }); if (g === 1) haberci(`${MEVSIM[mevsim()]} geldi. ${['Ağaçlar pembe, burunlar kırmızı.', 'Gölgeler pahalı, dondurma ucuz.', 'Yapraklar düştü, itfaiye bir kediyi indirdi.', 'İlk kar yağdı. Okullar açık, çocuklar üzgün.'][mevsim()]}`);
  const h = k.gunluk.sort((a, b) => (b.bas || 0) - (a.bas || 0)); { let n = 0; for (let i = 0; i < h.length; i++) if (/flort|yasak|baris/.test(h[i].tur) && ++n > 2) h.splice(i--, 1); } while (h.length < 2) { const x = sec(DOLGU); if (!h.some(y => y.t === x)) h.push({ t: x, y: [] }); } k.gazete = { gun: k.gun, h: h.slice(0, 6), oku: 0 }; k.gunluk = []; k.arsiv = [...h.filter(x => x.bas).map(x => `${k.gun}. gün: ${x.t}`), ...(k.arsiv || [])].slice(0, 25);
}

// ---------- gazete ----------
const HABERBTN = { flort: 'Karış', nikah: 'Düğünü yap', yasak: 'Karış', kurtar: 'Evliliği kurtar', baris: 'Barıştır', is: 'Müdürle konuş', yeni: 'Tanı', ben: 'Haberi sustur' };
function gazete() {
  const k = K_(), G = k.gazete; if (!G) return bilgiVer('Gazete', 'İlk sayı yarın sabah çıkıyor.'); if (!G.oku) saydir('gazete'); G.oku = 1; kaydet(); const b = $('#gzt .rozet'); if (b) b.remove();
  const d = katman(`<div class="gzt"><header><b>${k.ad} Postası</b><small>${G.gun}. gün, ${MEVSIM[mevsim()]}</small></header>${G.h.map((x, i) => `<article class="${x.bas ? 'bas' : ''}">${x.y.length ? `<span class="ikili">${x.y.filter(j => ID[j]).slice(0, 3).map(j => minik(ID[j])).join('')}</span>` : ''}<p>${x.t}</p>${x.tur ? `<button class="btn kck ${x.ok ? 'krem' : ''}" data-h="${i}" ${x.ok ? 'disabled' : ''}>${x.ok ? 'İlgilendin' : HABERBTN[x.tur]}</button>` : ''}</article>`).join('')}</div>${(k.arsiv || []).length ? '<button class="btn krem" id="ars">Eski manşetler</button>' : ''}<button class="btn" data-kapat>Katla</button>`);
  bag('[data-h]', b => { d.remove(); karis(G.h[+b.dataset.h]); }, d); bag('#ars', () => katman(`<h2 style="font-size:26px">Eski manşetler</h2><ul class="liste">${k.arsiv.map(x => `<li>${x}</li>`).join('')}</ul><button class="btn" data-kapat>Kapat</button>`), d);
}
const bittiHaber = (x, m) => { saydir('karis'); x.ok = 1; kaydet(); gez(S.yer, null, m); };
function karis(x) {
  const k = K_(), f = k.flort.find(y => y.a === x.a && y.b === x.b), yok = () => { x.ok = 1; kaydet(); bilgiVer('Geç kaldın', 'Bu haber çoktan eskimiş.'); }; if (x.tur === 'yeni') { x.ok = 1; return ID[x.id] ? kisiKart(x.id) : yok(); }
  if (x.tur === 'ben') { if (!S.soy) return yok(); return secenek('Bu haber çıkarsa...', `${S.rehber.find(birlikte) ? ilk(ID[sevgili().id]) : 'Herkes'} gazeteyi öğlene kadar okur.`, [['Bütün baskıyı satın al', () => { S.coin -= 90; S.soy.y = Math.max(5, S.soy.y - 45); S.soy.gz = 0; bittiHaber(x, 'Kasabada bugün gazete bulunmuyor. Sırrın şimdilik güvende.'); }, '', '90 coin', S.coin < 90], ['Okusunlar', () => { S.soy.y = Math.min(100, S.soy.y + 15); bittiHaber(x, 'Sayfalar çevriliyor. Birkaç gün içinde herkes okumuş olur.'); }, 'sari'], ['Vazgeç', null, 'krem']]); }
  if (x.tur === 'nikah') { if (!f || [f.a, f.b].some(i => rel(i) || mesgul(i) || i === S.ben)) return yok(); return secenek('Düğün', `${ilk(ID[f.a])} ile ${ilk(ID[f.b])} evleniyor. Masrafı sen karşılarsan dostluğunu kazanırsın.`, [['Düğünü sen yap', () => { S.coin -= 80; x.ok = 1; k.flort = k.flort.filter(y => y !== f); const c = ciftYap(f.a, f.b), t = bina('dug') * 200; c.dost = 35; S.coin += t; const s = seviyeBak(); cal('buyuk'); kaydet(); dugun(c, `${adlar(c)}. Kasaba tanıştırdı, sen evlendirdin.`, t, s); }, '', '80 coin', S.coin < 80], ['"İtirazım var!"', () => itiraz(x, f), 'sari'], ['Karışma', null, 'krem']]); }
  if (x.tur === 'flort') { if (!f) return yok(); return secenek(`${ilk(ID[f.a])} ile ${ilk(ID[f.b])}`, `Aralarındaki ateş 100 üzerinden ${f.p}. Ne yapacaksın?`, [['Arkadaşça akıl ver', () => flortAkil(x, f)], ['Aralarını boz', () => itiraz(x, f), 'sari'], ['Karışma', null, 'krem']]); }
  if (x.tur === 'yasak') { const y = k.yasak.find(z => z.kim === x.kim && z.d === x.d), c = evliMi(x.kim); if (!y || !c) return yok(); const es = esiKim(c, x.kim); return secenek('Bunu bilmek ağır', `${ilk(ID[x.kim])} evli, ${ilk(ID[x.d])} ile gizlice görüşüyor. ${ilk(ID[es])} bilmiyor.`, [[`${ilk(ID[es])} ile konuş`, () => yasakSoyle(x, y, c, es)], [`Önce ${ilk(ID[x.kim])} ile yüzleş`, () => yasakYuz(x, y, c), 'sari'], ['Sus payı iste', () => { S.coin += 120; dostEkle(c, -20); y.n = Math.max(0, y.n - 3); bittiHaber(x, '120 coin aldın. Aynaya bakmak biraz zor.'); }, 'krem', '120 coin, dostluk 20 düşer'], ['Karışma', null, 'krem']]); }
  if (x.tur === 'kurtar') { const c = evliMi(x.a); if (!c || esiKim(c, x.a) !== x.b) return yok(); return kurtar(x, c); } if (x.tur === 'baris') return kus(x.a, x.b) ? baristir(x) : yok(); if (x.tur === 'is') return isOlay(x);
}
const ikiSahne = (a, b, bg, ek) => { tanis(a); tanis(b); return ciftSahne({ a, b }, bg, 0, ek); };
async function flortAkil(x, f) { x.ok = 1; const sn = ikiSahne(f.a, f.b, 9), A = ID[f.a], B = ID[f.b]; const o = await sn.sor(`Sence ${ilk(B)} benden hoşlanıyor mu? Ona ne diyeyim?`, kar([...new Set([B.sev[0], ...kar([...'DKRFZCN'])])].slice(0, 3)).map(t => [({ D: 'Olduğu gibi söyle, süsleme.', A: 'Kendini öv, etkilensin.', M: 'Az konuş, mütevazı dur.', K: 'Güldür, gerisi gelir.', R: 'Bir mektup yaz.', F: 'Gözünün içine bak, gülümse.', Z: 'Ona hayatın anlamını sor.', C: 'Kapısını çal, bugün.', N: 'Onu dinle, bir şey anlatacak.' })[t], t])); if (!sn.canli()) return; const p = pk(B, o[1]) * 5; f.p = sinir(f.p + p, 5, 99); artiYaz(p); await sn.kim(f.a, p > 0 ? 'Yapacağım. Dua et.' : 'Emin misin? Peki.', p > 0 ? 1 : 0); await sn.kim(f.b, tepki(o[1], p > 20 ? 'i' : p < 0 ? 'k' : 'n'), p > 20 ? 1 : p < 0 ? 2 : 0); if (sn.canli()) bittiHaber(x, `Ateş şimdi ${f.p}.`); }
async function itiraz(x, f) { x.ok = 1; const k = K_(), sn = ikiSahne(f.a, f.b, 9), o = await sn.sor('Sen ne diyorsun? Bir şey mi biliyorsun?', [[`"${ilk(ID[f.b])} senin için doğru kişi değil."`, 'D', .45], [`"${ilk(ID[f.b])} hâlâ eskisini seviyormuş."`, 'Y', .65], ['"Yok bir şey, mutlu olun."', 'N', 0]]); if (!sn.canli()) return; if (!o[2]) { f.p = Math.min(100, f.p + 5); return bittiHaber(x, 'Dilini ısırdın. İyi ettin.'); } if (Math.random() < o[2]) { k.flort = k.flort.filter(y => y !== f); kusEt(f.a, f.b, 'ayrılık'); await sn.de(1, 'Demek öyle. Bunu ondan duymalıydım.', 2); return sn.canli() && bittiHaber(x, `${ilk(ID[f.a])} ile ${ilk(ID[f.b])} ayrıldı. İkisi de artık bekar.`); } await sn.kim(f.b, 'Hepsini duydum. Bunu neden yapıyorsun?', 2); if (!sn.canli()) return; k.ciftler.forEach(c => { if (!benimki(c)) c.dost = Math.max(0, c.dost - 2); }); bittiHaber(x, 'Yakalandın. Laf ağır ağır yayılıyor, çiftlerle dostluğun 2 düştü.'); }
async function yasakSoyle(x, y, c, es) { x.ok = 1; const k = K_(), sn = ciftSahne(c, 7, es, [y.d]); await sn.de('ben', 'Bunu benden duyman gerekiyor.'); const o = await sn.sor('Yüzün kötü. Ne oldu?', [['Her şeyi olduğu gibi anlat', 'D'], ['"Onunla konuş, bu akşam. Önemli."', 'N'], ['Gazeteyi önüne koy', 'C']]); if (!sn.canli()) return; const p = pk(ID[es], o[1]); k.yasak = k.yasak.filter(z => z !== y); mutEkle(c, p > 0 ? -18 : -32); dostEkle(c, p > 0 ? 12 : -5); kusEt(es, y.d, 'aldatma'); await sn.de(1, p > 0 ? 'Söylediğin için sağ ol. Şimdi yalnız kalmam lazım.' : 'Bunu böyle mi öğrenecektim?', 2); if (!sn.canli()) return; if (c.mut <= 0) { bosan(c.a); return bittiHaber(x, `${adlar(c)} boşandı.`); } bittiHaber(x, `${adlar(c)} konuşuyor. Mutlulukları ${c.mut}, belki toparlarlar.`); }
async function yasakYuz(x, y, c) { x.ok = 1; const k = K_(), sn = ciftSahne(c, 9, y.kim, [y.d]), o = await sn.sor('Ne gördüğünü sanıyorsun?', [['"Yargılamaya gelmedim. Ne eksik evde?"', 'N'], ['"Bitir. Yoksa ben söylerim."', 'C'], ['"İki kişiyi birden kaybedeceksin."', 'Z']]); if (!sn.canli()) return; const p = pk(ID[y.kim], o[1]); if (p > 0 || Math.random() < .3) { k.yasak = k.yasak.filter(z => z !== y); mutEkle(c, 14); dostEkle(c, 10); await sn.de(1, 'Haklısın. Bu akşam eve erken gideceğim.', 0); return sn.canli() && bittiHaber(x, `Bitirdi. ${adlar(c)} mutluluğu ${c.mut}.`); } dostEkle(c, -10); await sn.de(1, 'Sen kendi işine bak.', 2); if (sn.canli()) bittiHaber(x, 'Kapı yüzüne kapandı. İlişki sürüyor.'); }
async function kurtar(x, c) { x.ok = 1; const sn = ciftSahne(c, 7); let d = 0; for (const [i, t] of [[c.a, 'Onunla aynı odada durmak istemiyorum.'], [c.b, 'Ben de hata yaptım. Ama dinlemiyor.']]) { sn.don(i); const X = ID[i], o = await sn.sor(t, kar([['Beş dakika. Sadece birbirinizi dinleyin.', 'N'], ['İkiniz de saklamayın artık, açık konuşun.', 'D'], ['İlk buluştuğunuz geceyi hatırlayın.', 'R'], ['Bu evlilik bir kavgadan büyük.', 'Z']]).slice(0, 3)); if (!sn.canli()) return; const p = pk(X, o[1]); d += p; artiYaz(p); await sn.de(1, p > 3 ? 'Bunu hatırlatman iyi oldu.' : p > 0 ? 'Belki.' : 'Kolay konuşuyorsun.', p > 0 ? 0 : 2); } if (!sn.canli()) return; mutEkle(c, d > 0 ? d * 3 : -8); dostEkle(c, d > 0 ? 15 : -5); bittiHaber(x, `${adlar(c)}: mutluluk ${c.mut}. ${d > 5 ? 'El ele çıktılar.' : 'Zaman gerekecek.'}`); }
async function baristir(x) { x.ok = 1; const k = K_(), z = kus(x.a, x.b), sn = ikiSahne(x.a, x.b, 2); await sn.de(null, `İkisini de aynı masaya çağırdın. Birbirlerinden haberleri yoktu. Konu: ${z.n}.`); let d = 0; for (const i of [x.a, x.b]) { sn.don(i); const o = await sn.sor(i === x.a ? 'Bunun burada ne işi var?' : 'O özür dilerse ben de dilerim.', kar([['Çayınızı içerken susun, yeter.', 'K'], ['Kırıldığını söyle, suçlama.', 'D'], ['Kaç yıllık arkadaşsınız, sayın bakalım.', 'R'], ['Bu masadan barışmadan kalkılmıyor!', 'C'], ['Seni anlıyorum. Önce sen anlat.', 'N']]).slice(0, 3)); if (!sn.canli()) return; const p = pk(ID[i], o[1]); d += p; artiYaz(p); await sn.de(1, p > 0 ? 'Peki. Tamam.' : 'Olmaz öyle.', p > 0 ? 0 : 2); } if (!sn.canli()) return; if (d > 2) { k.kus = k.kus.filter(y => y !== z); for (const i of [x.a, x.b]) { const c = evliMi(i); if (c) { mutEkle(c, 5); dostEkle(c, 8); } S.bilgi[i] = 1; const e = eskisi(i); if (e && e.t === 'kotu') e.t = 'notr'; } S.coin += 40; cal('buyuk'); return bittiHaber(x, 'Barıştılar. Hesabı kim ödeyecek diye yeniden kavga ediyorlar. 40 coin teşekkür geldi.'); } bittiHaber(x, 'Masadan ayrı ayrı kalktılar. Çayları sen ödedin.'); }

// ---------- hayat amacı ----------
const amac = () => S.amac || (S.amac = { as: 0, p: 0, gun: 0, bitti: 0 });
function amacKart() {
  const c = ID[S.ben], A = AMAC[c.kat], a = amac(), hz = !a.bitti && a.p >= 100, bugun = a.gun === S.gun, k = K_();
  const d = katman(`<h2 style="font-size:26px">${c.hayal}</h2><p>${ilk(c)} için hayatın amacı bu. ${a.bitti ? 'Ve gerçek oldu.' : `Üç büyük adım var, ${a.as} tanesini attın.`}</p><div class="adim">${[0, 1, 2].map(i => `<span>${cubuk(a.bitti || i < a.as ? 100 : i === a.as ? a.p : 0, 'var(--iyi)')}</span>`).join('')}</div><div class="tkart"><p><b>Yeteneğin: ${A[0]}.</b> ${A[1]}</p></div>${k.miras.length ? `<div class="tkart"><p><b>Miraslar.</b> ${k.miras.map(m => `${AMAC[m.kat][0]} (${m.ad})`).join(', ')}. Bütün karakterlerinde geçerli.</p></div>` : `<p class="soluk">Hayaline ulaşırsan yeteneğin bu kasabadaki bütün karakterlerine miras kalır.</p>`}${a.bitti ? '' : hz ? `<button class="btn" id="adm">Büyük adımı at</button>` : `<button class="btn" id="cls" ${bugun || S.enerji < 25 ? 'disabled' : ''}>Hayalin için çalış<small>${bugun ? 'Bugün çalıştın, yarın devam' : S.enerji < 25 ? 'Enerjin yetmiyor' : '25 enerji'}</small></button>`}<button class="btn krem" data-kapat>Kapat</button>`);
  bag('#cls', () => { d.remove(); amacCalis(); }, d); bag('#adm', () => { d.remove(); amacAdim(); }, d);
}
async function amacCalis() {
  const a = amac(), c = ID[S.ben], r = sevgili(); a.gun = S.gun; yor(25); saydir('amac'); kaydet(); ekran(`<div class="bg los" style="background-image:url(img/bg${evBg()}.webp)"></div>${kisi(c, 0, 'mes')}<div class="ust"><span class="hap" style="padding-left:14px">${c.hayal}</span></div><div class="kart" style="margin:auto 12px calc(16px + var(--alt));position:relative;z-index:3;display:grid;gap:14px"><p id="ms">Bir adım daha. Odaklan ve tam yeşilde durdur.</p><div id="ib" style="display:grid;gap:14px"></div></div>`);
  const t0 = tur, k = await ibre($('#ib'), 74 + a.as * 12); if (tur !== t0) return; const n = (k === 1 ? 32 : k > .5 ? 22 : 12) + (r && r.bag > 60 ? 5 : 0); a.p = Math.min(100, a.p + n); kaydet(); gez('ev', null, `${k === 1 ? 'Bugün uçtun.' : k > .5 ? 'İyi bir gündü.' : 'Zor bir gündü ama durmadın.'} Hayaline ${n} adım.${r && r.bag > 60 ? ` ${ilk(ID[r.id])} yanında çay koydu.` : ''}${a.p >= 100 ? ' Büyük adım zamanı!' : ''}`);
}
async function amacAdim() {
  const a = amac(), c = ID[S.ben], O = AMAC[c.kat][2][a.as], f = O[4], sn = sahneKur(c, [9, 2, 5][a.as], false); $('#ay').addEventListener('click', () => ayarlar(true));
  const o = await sn.sor(O[0], [[O[1], '', 'g', 0, 'Sağlam yol'], [O[2], '', 'c', 0, 'Cesur yol'], ...(S.coin >= f ? [[`${O[3]} (${f} coin)`, '', 'p', 0, 'Paralı yol']] : [])], 0); if (!sn.canli()) return; let ok = 1, bon = 0, m = 'Yavaş ama sağlam. Adım tamam.';
  if (o[2] === 'p') { S.coin -= f; bon = 30; m = 'Para konuştu, iş yürüdü.'; } if (o[2] === 'c') { sn.sh.innerHTML = '<div class="kart" id="ib" style="display:grid;gap:14px"></div>'; const k = await ibre($('#ib'), 95); if (!sn.canli()) return; ok = k > .5; bon = k === 1 ? 60 : 35; m = ok ? 'Herkes bunu konuşuyor. Çılgıncaydı ve oldu!' : 'Olmadı. Ama kimse denemedi demeyecek.'; }
  if (!ok) { a.p = 55; kaydet(); await sn.de(null, m, 2); return sn.canli() && ev('Bir süre daha çalışıp yeniden deneyeceksin.'); } a.as++; a.p = a.as < 3 ? bon : 100; cal('buyuk'); if (a.as === 3) { a.bitti = 1; const k = K_(); if (!k.miras.some(x => x.kat === c.kat)) k.miras.push({ kat: c.kat, ad: ilk(c) }); S.coin += 500; haberci(`${c.ad} hayaline ulaştı: ${c.hayal}. Kasaba gurur duyuyor.`, [c.id], { bas: 1 }); } const s = seviyeBak(); kaydet(); await sn.de(null, m, 1); if (!sn.canli()) return; ev();
  if (a.bitti) secenek(c.hayal, `Oldu. ${ilk(c)} hayaline ulaştı. 500 coin kazandın ve "${AMAC[c.kat][0]}" yeteneği artık bütün karakterlerine geçiyor. ${s}`, [['Bu anı unutma']]); else bilgiVer('Adım tamam', `${3 - a.as} büyük adım kaldı. ${s}`);
}

// ---------- işletmeler ----------
const mudurMu = i => Object.entries(K_().isl).find(([, x]) => x.m === i || x.y === i);
const arasi = (a, b) => eskiEs(a, b) || kus(a, b) ? -1 : evliMi(a) && evliMi(a) === evliMi(b) ? 1 : 0;
function isKar(b) { const x = K_().isl[b]; if (!x || !ID[x.m] || !bina(b)) return 0; const u = i => ISUY[b].includes(ID[i].kat) ? 1.6 : 1; let n = BINA[b][1] * .035 * bina(b) * u(x.m); if (ID[x.y]) { n *= 1 + .25 * u(x.y); const a = arasi(x.m, x.y); n *= a < 0 ? .4 : a > 0 ? 1.25 : 1; } return Math.max(0, Math.round((n - (ID[x.y] ? 24 : 12)) * (1 + bina('gar') * .1))); }
function isletmeGece() {
  const k = K_(); for (const b of Object.keys(k.isl)) { const x = k.isl[b]; if (!ID[x.m]) { delete k.isl[b]; continue; } if (x.y && !ID[x.y]) x.y = null; const g = isKar(b); x.kasa = sinir((x.kasa || 0) + g, 0, Math.max(60, g * 6));
    if (x.y) { const A = ID[x.m], B = ID[x.y], ar = arasi(x.m, x.y); if (ar < 0 && Math.random() < .3) haberci(`${BINA[b][0]} bugün geç açıldı. ${ilk(A)} ile ${ilk(B)} yine bağırıyordu.`, [A.id, B.id], kus(A.id, B.id) ? { tur: 'baris', a: A.id, b: B.id } : {}); else if (!ar && [A, B].every(c => tekler().includes(c)) && ist(A, B) && ist(B, A) && Math.random() < .08) { k.flort.push({ a: A.id, b: B.id, p: 30 }); haberci(`${BINA[b][0]} çalışanları ${ilk(A)} ve ${ilk(B)} artık birlikte kapatıyor. Işıklar geç sönüyor.`, [A.id, B.id], { tur: 'flort', a: A.id, b: B.id }); } else if (!ar && Math.random() < .015) kusEt(A.id, B.id, 'mesai saatleri'); } }
  const l = Object.keys(k.isl); if (l.length && Math.random() < .14) { const b = sec(l), n = rnd(ISOLAY.length); haberci(`${BINA[b][0]} ${ISOLAY[n][0]}.`, [k.isl[b].m], { tur: 'is', b, n }); }
}
async function isOlay(x) { const k = K_(), i = k.isl[x.b]; x.ok = 1; if (!i || !ID[i.m]) { kaydet(); return bilgiVer('Geç kaldın', 'Orada artık başka bir düzen var.'); } const O = ISOLAY[x.n], sn = sahneKur(ID[i.m], 2, false); $('#ay').addEventListener('click', () => ayarlar(true)); const o = await sn.sor(O[1], O.slice(2).filter(z => S.coin + z[1] >= 0).map(z => [z[0] + (z[1] ? ` (${z[1] > 0 ? '+' : ''}${z[1]} coin)` : ''), '', z, 0, 'Kararın'])); if (!sn.canli()) return; const z = o[2], g = isKar(x.b); S.coin += z[1]; i.kasa = Math.max(0, (i.kasa || 0) + g * z[3]); await sn.de(1, z[3] > 0 ? 'Anlaştık patron.' : z[3] < 0 ? 'Sen bilirsin.' : 'Tamamdır.', z[3] > 0 ? 1 : z[3] < 0 ? 2 : 0); if (sn.canli()) bittiHaber(x, `${z[2]}${z[3] ? ` Kasaya etkisi: ${z[3] > 0 ? '+' : ''}${Math.round(g * z[3])} coin.` : ''}`); }
function isKart(b) {
  const k = K_(), x = k.isl[b] || {}, sat = (r, i) => `<button class="sec" data-r="${r}" style="background:#fff">${ID[i] ? minik(ID[i]) : ''}<span><b>${r === 'm' ? 'Müdür' : 'Yardımcı'}: ${ID[i] ? tamAd(ID[i]) : 'yok'}</b><small>${ID[i] ? `${ID[i].is}${ISUY[b].includes(ID[i].kat) ? '. <span class="arti">Bu işin insanı</span>' : ''}` : 'Dokun ve birini seç'}</small></span></button>`, ar = ID[x.m] && ID[x.y] ? arasi(x.m, x.y) : 0;
  const d = katman(`<h2 style="font-size:26px">${BINA[b][0]}</h2><p>En iyi yönetenler: ${ISUY[b].join(', ').toLocaleLowerCase('tr')}. Şu an günde <b>${isKar(b)} coin</b>.</p>${sat('m', x.m)}${ID[x.m] ? sat('y', x.y) : ''}${ar < 0 ? '<p class="eksi"><b>Bu ikisi birbirini görmek istemiyor.</b> Kazanç yarıdan fazla düştü.</p>' : ar > 0 ? '<p class="arti"><b>Aile işletmesi.</b> Yüzde 25 fazla kazanç.</p>' : ''}<button class="btn krem" data-kapat>Kapat</button>`);
  bag('[data-r]', bt => { d.remove(); const r = bt.dataset.r; kisiSec(r === 'm' ? 'Kim yönetsin?' : 'Yardımcı kim olsun?', KADRO.filter(c => c.id !== S.ben && !mudurMu(c.id)).sort((p, q) => ISUY[b].includes(q.kat) - ISUY[b].includes(p.kat)), c => `${ISUY[b].includes(c.kat) ? 'Bu işin insanı' : c.is}${r === 'y' && arasi(x.m, c.id) < 0 ? ', küsler' : ''}`, c => { const y = k.isl[b] || (k.isl[b] = { m: c.id, y: null, kasa: 0 }); y[r] = c.id; tanis(c.id); saydir('mudur'); kaydet(); cal('iyi'); gez(BINASIRA.indexOf(b) > 9 ? 'm6' : 'm0', null, `${c.ad} işe başladı. ${BINA[b][0]} günde ${isKar(b)} coin kazandırıyor.`); }); }, d);
}
function kisiSec(bas, l, alt, f) { ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri">${IK.geri}</button><h2 style="font-size:23px">${bas}</h2></div><div class="kaydir" style="flex:1"><div class="izgara">${l.slice(0, 60).map(c => `<button class="kisikart" data-c="${c.id}" style="background:${zemin(c)}">${kucuk(c)}<div><b>${tamAd(c)}, ${c.yas}</b><small>${alt(c)}</small></div></button>`).join('')}</div></div>`, 'duz'); bag('#g', () => gez(S.yer)); bag('[data-c]', b => f(ID[b.dataset.c])); }

// ---------- bayramlar ----------
const bayramVar = () => { const k = K_(); return mgun() === BAYGUN && S.bayGun !== k.gun; };
function bayram() {
  const k = K_(), B = BAYRAM[mevsim()], l = S.rehber.slice(0, 4), git = r => bayramGit(B, r); S.bayGun = k.gun; ev(); const u = KADRO.filter(c => uyar(ID[S.ben], c) && !rel(c.id) && !eskisi(c.id));
  secenek(B[0], B[2], [...l.map(r => [`${ilk(ID[r.id])} ile git`, () => git(r), birlikte(r) ? '' : 'sari']), ...(!sevgili() && u.length && S.rehber.length < rehEn() ? [['Yalnız git, belli olmaz', () => { S.yer = 'ev'; saydir('senlik'); tanisma(sec(u), 12); }, 'sari']] : []), ['Şenliğe para ver', () => { S.coin -= 200; saydir('senlik'); k.ciftler.forEach(c => mutEkle(c, 8)); kaydet(); cal('buyuk'); ev('Gökyüzü ışıl ışıl. Bütün çiftlerin mutluluğu 8 arttı.'); }, 'krem', '200 coin', S.coin < 200], ['Evde kal', null, 'krem']]);
}
async function bayramGit(B, r) {
  const c = ID[r.id], sn = sahneKur(c, B[1], false); let d = 4; $('#ay').addEventListener('click', () => ayarlar(true)); r.ara = 0; S.dateGun = S.gun; S.saat = 2; r.date++; saydir('date'); saydir('senlik'); kaydet(); await sn.de(null, B[3].replace('{ad}', ilk(c)), 1);
  for (const X of B[5]) { const o = await sn.sor(X[0], X.slice(1)); if (!sn.canli()) return; const p = pk(c, o[1]); d += p; artiYaz(p); await sn.de(1, tepki(o[1], p > 4 ? 'i' : p < 0 ? 'k' : 'n'), p > 4 ? 1 : p < 0 ? 2 : 0); if (!sn.canli()) return; }
  await sn.de(null, B[4]); if (!sn.canli()) return; sn.sh.innerHTML = '<div class="kart" id="ib" style="display:grid;gap:14px"></div>'; const k = await ibre($('#ib'), 88); if (!sn.canli()) return; const od = k === 1 ? 80 : k > .5 ? 30 : 0; d += k === 1 ? 6 : k > .5 ? 3 : 0; S.coin += od; await sn.de(1, k === 1 ? 'Kazandık! Herkes bize bakıyor!' : k > .5 ? 'Üçüncü olduk. Üçüncülük güzeldir.' : 'Kimse görmedi. Ben gördüm.', 1); if (!sn.canli()) return;
  d = Math.max(0, d); oyna(r, d); yor(20); kaydet(); cal('buyuk'); ev(`${B[0]} bitti. ${ilk(c)} ile ${birlikte(r) ? 'bağın' : 'kıvılcımın'} ${d} arttı.${od ? ` ${od} coin ödül.` : ''}`);
}

// ---------- kasabanı gezdir ----------
const GEZ_URL = () => WEB ? location.origin + location.pathname : 'https://berkeszr.github.io/kivilcim/';
function gezNesil() { const k = K_(), al = new Set([S.ben]), ek = i => { if (!i || al.has(i)) return; al.add(i); }; for (const c of k.ciftler) { ek(c.a); ek(c.b); (c.buyuk || []).forEach(ek); } for (const c of k.nesil) if (al.has(c.id)) (c.ana || []).forEach(ek); return k.nesil.filter(c => al.has(c.id)).map(({ id, ad, yas, is, kat, yon, sac, kiyafet, ten, taban, ayna, nesil, ana, sev, gic }) => ({ id, ad, yas, is, kat, yon, sac, kiyafet, ten, taban, ayna, nesil, ana, sev, gic })); }
async function gezKodu() { const k = K_(), v = { v: 1, ben: S.ben, k: { ad: k.ad, gun: k.gun, sv: k.sv, ciftler: k.ciftler.map(c => ({ a: c.a, b: c.b, ev: c.ev, mut: c.mut, dost: 0, gun: c.gun, kasa: 0, cocuk: c.cocuk, ben: c.ben, buyuk: c.buyuk || [] })), ev: k.ev, ac: k.ac, bina: k.bina, miras: k.miras, nesil: gezNesil() } }; const u = new TextEncoder().encode(JSON.stringify(v)); let b; try { b = '1' + b64(await akit(u, new CompressionStream('deflate-raw'))); } catch (e) { b = '0' + b64(u); } return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
async function gezdir() {
  const l = `${GEZ_URL()}#gez=${await gezKodu()}`, d = katman(`<h2 style="font-size:26px">Kasabanı gezdir</h2><p>Bu linki gönderdiğin kişi ${K_().ad} kasabasını, evleri ve çiftleri gezer. Hiçbir şeyi değiştiremez. Link bugünkü hali gösterir.</p><button class="btn" id="pay">Linki gönder</button><p>Sana gelen linki de buraya yapıştırabilirsin:</p><textarea id="gz" rows="2" autocomplete="off" spellcheck="false" aria-label="Kasaba linki"></textarea><p id="gh" class="eksi" hidden>Bu link okunamadı. Tamamını kopyala.</p><button class="btn sari" id="git">O kasabaya git</button><button class="btn krem" data-kapat>Kapat</button>`), a = $('#gz', d);
  $('.kart', d).scrollTop = 0; bag('#pay', async b => { try { if (navigator.share) { await navigator.share({ title: `${K_().ad} kasabası`, url: l }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(l); b.textContent = 'Link kopyalandı'; } catch (e) { a.value = l; a.focus(); a.select(); b.textContent = 'Aşağıdan elle kopyala'; } }, d);
  bag('#git', async () => { try { const v = await gezOku(a.value); d.remove(); gezBasla(v); } catch (e) { $('#gh', d).hidden = false; } }, d);
}
// dışarıdan gelen her veri: metinlerden HTML karakterleri silinir, kişiler alan alan yeniden kurulur
const arindir = x => typeof x === 'string' ? x.replace(/[<>"`&\\]/g, '').replace(/'/g, '’').slice(0, 400) : Array.isArray(x) ? x.slice(0, 3000).map(arindir) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => /^[\w ğüşıöçĞÜŞİÖÇâîû-]{1,40}$/.test(k) && k !== '__proto__').map(([k, v]) => [k, arindir(v)])) : typeof x === 'number' ? (isFinite(x) ? x : 0) : typeof x === 'boolean' ? x : null;
function nesilTemiz(l) { return (Array.isArray(l) ? l : []).slice(0, 200).filter(c => c && /^n\d{1,4}$/.test(c.id) && TABAN.includes(c.taban) && /^#[0-9a-f]{6}$/i.test(c.sac) && /^#[0-9a-f]{6}$/i.test(c.kiyafet) && Array.isArray(c.ten) && c.ten.length === 3 && AMAC[c.kat]).map(c => { const h = (s, y) => [...String(s || '')].filter(z => TARZ[z]).join('') || y, m = (a, O, y) => { const z = (Array.isArray(a) ? a : []).filter(q => O[q]); return z.length ? z : y; }; return { ad: 'Yeni Komşu', is: ISLER[c.kat][0], hobi: 'uzun yürüyüşler', yemek: 'mercimek çorbası', muzik: 'eski şarkılar', sinir: 'acele', hayal: HAYALLER[c.kat], soz: SOZLER[0], bio: 'Bu kasabanın yeni neslinden.', ...arindir(c), g: c.taban[0], yas: sinir(+c.yas || 22, 21, 99), alkol: sinir(+c.alkol || 0, 0, 2) | 0, zor: sinir(+c.zor || 1, 1, 5), sez: sinir(+c.sez || 1, 1, 5), sev: h(c.sev, 'D'), gic: h(c.gic, 'Y'), hs: m(c.hs, HEDIYE, ['ci']), hk: m(c.hk, HEDIYE, ['ki']), mk: m(c.mk, MEKAN, ['gp']), renk: RENK[c.renk] ? c.renk : Object.keys(RENK)[0], ten: c.ten.map(v => sinir(+v || 128, 0, 255)), look: [2, 'x', c.sac, ID[c.taban].look[3], 'x', '#888888', ''], nesil: sinir(+c.nesil || 1, 1, 99), ayna: c.ayna ? 1 : 0, ana: Array.isArray(c.ana) && c.ana.length === 2 ? c.ana.map(String) : null }; }).map((c, _, L) => ({ ...c, ana: c.ana && c.ana.every(i => (ID[i] && !ID[i].nesil) || L.some(z => z.id === i)) ? c.ana : null })); }
function kasTemiz(k) { // kasaba verisini tutarlı hale getirir
  k = Object.assign(yeniKas(), arindir(k)); k.nesil = nesilTemiz(k.nesil); const var_ = i => (ID[i] && !ID[i].nesil) || k.nesil.some(c => c.id === i), kul = new Set(), evl = new Set(), n = (v, a, b) => sinir(Math.round(+v) || 0, a, b), D = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, A = a => Array.isArray(a) ? a : [];
  k.ad = String(k.ad || '').replace(/[^\p{L}\p{N} -]/gu, '').trim().slice(0, 18) || 'Entrika'; k.gun = n(k.gun, 1, 1e6); k.sv = n(k.sv, 0, KSV.length - 1); k.ev = Object.fromEntries(Object.entries(D(k.ev)).filter(([x]) => /^[1-5][0-9]$/.test(x)).map(([x, e]) => [x, { sv: n(D(e).sv, 1, 4), renk: n(D(e).renk, 0, 3) }])); k.bina = Object.fromEntries(Object.entries(D(k.bina)).filter(([b]) => BINA[b]).map(([b, v]) => [b, n(v, 1, 3)])); k.ac = [...new Set([0, 1, ...A(k.ac).map(x => n(x, 0, 6))])]; k.sus = Object.fromEntries(Object.entries(D(k.sus)).filter(([a, v]) => /^[0-6]-[0-3]$/.test(a) && SUS[v]));
  k.miras = A(k.miras).filter(m => m && AMAC[m.kat]); k.ciftler = A(k.ciftler).filter(c => c && c.a !== c.b && var_(c.a) && var_(c.b) && !kul.has(c.a) && !kul.has(c.b) && kul.add(c.a) && kul.add(c.b)).filter(c => { const G = i => (ID[i] || k.nesil.find(z => z.id === i)).g; return G(c.a) !== G(c.b); }).map(c => ({ ...c, ev: k.ev[c.ev] && !evl.has(c.ev) && evl.add(c.ev) ? String(c.ev) : null, mut: n(c.mut, 0, 100), dost: n(c.dost, 0, 100), gun: n(c.gun, 0, k.gun), kasa: n(c.kasa, 0, 1e6), cocuk: A(c.cocuk).map(String).slice(0, 4), buyuk: A(c.buyuk).filter(var_) }));
  for (const q of ['flort', 'kus', 'eski', 'es']) k[q] = A(k[q]).filter(x => x && var_(x.a) && var_(x.b)); k.yasak = A(k.yasak).filter(x => x && var_(x.kim) && var_(x.d)); k.isl = Object.fromEntries(Object.entries(D(k.isl)).filter(([b, x]) => BINA[b] && x && var_(x.m))); return k;
}
async function gezOku(t) { t = String(t).trim().replace(/^.*#gez=/s, '').replace(/\s+/g, ''); if (!/^[01][\w-]{20,60000}$/.test(t)) throw 0; let u = un64(t.slice(1).replace(/-/g, '+').replace(/_/g, '/')); if (t[0] === '1') u = await akit(u, new DecompressionStream('deflate-raw')); if (u.length > 3e6) throw 0; const v = JSON.parse(new TextDecoder().decode(u)); if (!v || v.v !== 1 || !v.k) throw 0; const k = kasTemiz(v.k); return { ben: ID[v.ben] && !ID[v.ben].nesil || k.nesil.some(c => c.id === v.ben) ? v.ben : k.ciftler[0] ? k.ciftler[0].a : 'k0', k }; }
function gezBasla(v) {
  if (S && !GEZ) kaydet(); GEZ = GEZ || { asil: S }; GEZ.ad = v.k.ad; const n = GEZ.asil && GEZ.asil.kas; let od = ''; if (n) { const iz = v.k.ad + v.k.ciftler.length + (v.k.ciftler[0] ? v.k.ciftler[0].a : ''); n.gezilen = n.gezilen || []; if (n.ad !== v.k.ad && !n.gezilen.includes(iz)) { n.gezilen.push(iz); GEZ.asil.coin += 150; od = ' Kardeş kasaba ziyareti için sana 150 coin.'; } }
  S = yeniDurum(v.ben); S.kas = v.k; S.sokak = []; giyin({}); cal('buyuk'); gez('m1', null, `${v.k.ad} kasabasına hoş geldin. ${v.k.ciftler.length} evli çift burada yaşıyor.${od}`);
}
function gezBit() { S = GEZ.asil; GEZ = null; giyin(); if (S) kaydet(); menu(); }
async function gezBak() { const h = location.hash; if (!h.startsWith('#gez=')) return; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } try { gezBasla(await gezOku(h)); } catch (e) { bilgiVer('Link okunamadı', 'Kasaba linki eksik gelmiş olabilir. Yeniden göndermesini iste.'); } }
addEventListener('hashchange', gezBak);
function adDegis() { const d = katman(`<h2 style="font-size:26px">Kasabanın adı</h2><input id="kad" maxlength="18" value="${K_().ad}" aria-label="Kasabanın adı" autocomplete="off"><button class="btn" id="tm">Kaydet</button><button class="btn krem" data-kapat>Vazgeç</button>`); bag('#tm', () => { const a = $('#kad', d).value.replace(/[^\p{L}\p{N} -]/gu, '').trim().slice(0, 18); if (a) K_().ad = a; d.remove(); kaydet(); yenile(`Tabela değişti: ${K_().ad}.`); }, d); }

// ---------- ekrandaki ek parçalar ----------
const gazYeni = () => { const G = K_().gazete; return G && !G.oku ? G.h.filter(x => x.tur && !x.ok).length || 1 : 0; };
// görev çubuğunun yanındaki iki düğme: gazete ve hayat amacı
const yanDugme = () => { const n = gazYeni(), a = amac(); return `${acik('gazete') ? `<button class="yuvar" id="gzt" aria-label="Gazete"><svg viewBox="0 0 24 24"><path d="M3 4h14v16H5a2 2 0 01-2-2z" fill="#2e141b"/><path d="M17 8h4v10a2 2 0 01-4 0z" fill="#7c5a58"/><path d="M6 7h8v4H6z" fill="#ffc53a"/><path d="M6 14h8M6 17h6" stroke="#fff3e6" stroke-width="1.8"/></svg>${n ? `<b class="rozet">${n}</b>` : ''}</button>` : ''}${acik('amac') ? `<button class="yuvar" id="amc" aria-label="Hayat amacın"><svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z" fill="${a.bitti ? '#1c7f5c' : '#f4502f'}"/></svg>${!a.bitti && a.p >= 100 ? '<b class="rozet">!</b>' : ''}</button>` : ''}`; };
// ---------- kademeli açılış: oyun sade başlar, yerler ve düğmeler sırası gelince açılır ----------
const ACIK = {
  kafe: [() => S.rehber.length + S.gecmis.length > 0, 'Meydandaki kafe açıldı. Rehberindekiler hakkında dedikodu orada.'],
  gazete: [() => S.kas.gun > 1, 'Artık her sabah gazete geliyor. Görev çubuğunun yanındaki düğmeye dokun.'],
  butik: [() => (S.kas.say.date || 0) > 0, 'Mahallede butik açıldı. Bir sonraki buluşmaya süslen.'],
  amac: [() => S.kas.gun > 2 || (S.kas.gorev || {}).i >= GOREV.findIndex(q => q[0] === 'Hayalin için çalış'), 'Yıldız düğmesi geldi: hayat amacın orada.'],
  mobilya: [() => (S.kas.say.date || 0) > 2 || !!sevgili(), 'Mahallede mobilyacı açıldı.'],
  isletme: [() => S.kas.ciftler.some(c => c.ben) || S.kas.ciftler.length > 2, 'Kasabadaki binalarına artık müdür atayabilirsin.']
};
const acik = k => !!GEZ || !S || (S.kas.acik || []).includes(k);
function acBak() { if (!S || GEZ || !S.kas.acik) return ''; const y = Object.keys(ACIK).filter(x => !S.kas.acik.includes(x) && ACIK[x][0]()); S.kas.acik.push(...y); return y.map(k => ACIK[k][1]).join(' '); }
const mevsimCiz = yer => yer === 'sokak' || yer[0] === 'm' && /\d/.test(yer) ? `<div class="mev v${mevsim()}" aria-hidden="true">${Array.from({ length: mevsim() === 1 ? 5 : 8 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;animation-delay:-${(i * 1.7) % 9}s;animation-duration:${7 + i % 5}s"></i>`).join('')}</div>` : '';
const yanBag = () => { bag('#gzt', gazete); bag('#amc', amacKart); bag('#cikgez', gezBit); };

// ---------- takvim, doğum günleri, şenlikler, gezgin satıcı ve yavaş yayılan söylentiler ----------
const mgun = (g = K_().gun) => (g - 1) % MEVGUN + 1, yilGun = (g = K_().gun) => (g - 1) % YILGUN + 1;
const dgun = c => { if (c.dg) return c.dg; let h = 7; for (const x of c.id + c.ad) h = (h * 31 + x.charCodeAt(0)) % 9973; const uy = []; for (let i = 1; i <= YILGUN; i++) { const m = (i - 1) % MEVGUN + 1; if (m !== SENGUN && m !== BAYGUN) uy.push(i); } return c.dg = uy[h % uy.length]; };
const satVar = (g = K_().gun) => SATGUN.includes(mgun(g)), senVar = () => mgun() === SENGUN && S.senGun !== K_().gun;
const dogumlu = (y = yilGun()) => KADRO.filter(c => c.id !== S.ben && taniyor(c.id) && dgun(c) === y).sort((a, b) => !!rel(b.id) - !!rel(a.id));
const kutlandi = i => (S.kutla || {})[i] === K_().gun, kutluVar = () => dogumlu().some(c => !kutlandi(c.id));
const bugunNe = () => { const l = [], s = SENLIK[mevsim()], g = mgun(); if (g === SENGUN) l.push(`Bugün ${s[0]} var.`); if (g === BAYGUN) l.push(`Bu akşam ${BAYRAM[mevsim()][0]}.`); if (satVar() && acik('mobilya')) l.push('Gezgin satıcı bugün mahallede.'); for (const c of dogumlu().slice(0, 2)) l.push(`Bugün ${ilk(c)} için özel bir gün: doğum günü.`); return l; };
const TAKIK = { sen: '<svg viewBox="0 0 20 20"><path d="M4 2v16M4 3h11l-3 4 3 4H4" fill="#f4502f" stroke="#8d2718" stroke-width="1.600" stroke-linejoin="round"/></svg>', bay: '<svg viewBox="0 0 20 20"><path d="M10 1l2.600 5.600 6 .7-4.500 4.100 1.200 6.100L10 14.500l-5.300 3 1.200-6.100L1.400 7.300l6-.7z" fill="#ffc53a" stroke="#a8720c" stroke-width="1.200"/></svg>', sat: '<svg viewBox="0 0 20 20"><path d="M2 8h16l-1.500 7h-13z" fill="#c98a4a" stroke="#5d3a1a" stroke-width="1.400"/><path d="M2 8c2-6 14-6 16 0" fill="#1c7f5c" stroke="#0e4a35" stroke-width="1.400"/><circle cx="6" cy="17" r="2" fill="#5d3a1a"/><circle cx="14" cy="17" r="2" fill="#5d3a1a"/></svg>' };
const takVar = () => senVar() || bayramVar() || kutluVar() || biletVar();
const takIk = () => `<i class="takik ${takVar() ? 'var' : ''}"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="4" fill="#fff" stroke="#2e141b" stroke-width="2"/><path d="M3 10h18V8a3 3 0 00-3-3H6a3 3 0 00-3 3z" fill="#f4502f"/><path d="M8 3v4M16 3v4" stroke="#2e141b" stroke-width="2.200" stroke-linecap="round"/></svg></i>`;
function takvim() {
  const k = K_(), m = mevsim(), bg = mgun(), y0 = m * MEVGUN, KF = KADRO.filter(c => c.id !== S.ben && taniyor(c.id)), hucre = g => { const d = KF.filter(c => dgun(c) === y0 + g).sort((a, b) => !!rel(b.id) - !!rel(a.id)); return `<div class="tg ${g === bg ? 'bu' : g < bg ? 'gec' : ''}"><b>${g}</b>${g === SENGUN ? TAKIK.sen : g === BAYGUN ? TAKIK.bay : SATGUN.includes(g) && acik('mobilya') ? TAKIK.sat : d[0] ? minik(d[0]) : ''}${d.length > 1 ? `<i>${d.length}</i>` : ''}</div>`; };
  const yak = []; for (let i = 1; i <= MEVGUN && yak.length < 4; i++) { const g = k.gun + i, yg = yilGun(g), mg = mgun(g), mv = Math.floor((yg - 1) / MEVGUN), z = i === 1 ? 'Yarın' : `${i} gün sonra`; if (mg === SENGUN) yak.push([z, SENLIK[mv][0]]); if (mg === BAYGUN) yak.push([z, BAYRAM[mv][0]]); for (const c of KF.filter(c => rel(c.id) && dgun(c) === yg)) yak.push([z, `${ilk(c)}: doğum günü`]); }
  const bd = dogumlu(), d = katman(`<h2 style="font-size:28px">${MEVSIM[m]}<small class="soluk" style="font:700 15px/1.3 Nunito,sans-serif;display:block">${Math.floor((k.gun - 1) / YILGUN) + 1}. yıl, ${bg}. gün</small></h2><div class="takvim">${Array.from({ length: MEVGUN }, (_, i) => hucre(i + 1)).join('')}</div>
  ${bg === SENGUN ? `<button class="btn" id="tsen" ${senVar() ? '' : 'disabled'}>${SENLIK[m][0]}<small>${senVar() ? 'Bugün, istediğin an katıl' : 'Bugün katıldın'}</small></button>` : ''}${bd.slice(0, 3).map(c => `<button class="btn sari" data-dg="${c.id}" ${kutlandi(c.id) ? 'disabled' : ''}>${kutlandi(c.id) ? `${ilk(c)} kutlandı` : `${ilk(c)} için doğum günü sürprizi`}</button>`).join('')}
  <button class="btn bibtn ${biletVar() ? '' : 'krem'}" id="tbil"><i>${BILIK}</i><span>Mevsim bileti<small>${biletAlt()}</small></span></button>
  <ul class="liste">${yak.map(x => `<li><b>${x[0]}</b> ${x[1]}</li>`).join('') || '<li>Önümüz sakin.</li>'}</ul><p class="soluk">Tanıştığın herkesin doğum günü burada görünür. O gün verilen hediye üç kat değerli.</p><button class="btn krem" data-kapat>Kapat</button>`);
  bag('#tsen', () => { d.remove(); senlik(); }, d); bag('#tbil', () => { d.remove(); biletKart(); }, d); bag('[data-dg]', b => { d.remove(); kutla(ID[b.dataset.dg]); }, d);
}
// ---------- doğum günü ----------
function kutla(c) {
  const d = katman(`<h2 style="font-size:26px">${ilk(c)} için ne götürelim?</h2><p>Bugün onun günü. Coin: <b>${S.coin}</b></p><div class="hediyeler">${Object.entries(HEDIYE).filter(([k]) => k !== 'mg' || S.canta.mg > 0).sort((a, b) => (S.canta[b[0]] || 0) - (S.canta[a[0]] || 0) || a[1][1] - b[1][1]).map(([k, v]) => { const cn = S.canta[k] > 0; return `<button class="sec" style="background:#fff" data-h="${k}" ${!cn && v[1] > S.coin ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${cn ? 'Çantanda' : `${COIN} ${v[1]}`}</span></button>`; }).join('')}</div><button class="btn krem" data-kapat>Sonra</button>`);
  bag('[data-h]', b => { d.remove(); kutlaSahne(c, b.dataset.h); }, d);
}
async function kutlaSahne(c, h) {
  if (S.canta[h] > 0) S.canta[h]--; else S.coin -= HEDIYE[h][1]; (S.kutla = S.kutla || {})[c.id] = K_().gun; saydir('kutla'); const r = rel(c.id), iyi = c.hs.includes(h) || h === 'mg', ko = c.hk.includes(h) || (h === 'sa' && !c.alkol), sn = sahneKur(c, evde(r) ? evBg() : 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); kaydet();
  await sn.de(null, sec([`${ilk(c)} kapıyı açtı. Elinde mum, kendi pastasını yakmaya çalışıyordu.`, `${ilk(c)} bankta tek başına oturuyordu. Kimse hatırlamadı sanıyordu.`, `${ilk(c)} seni görünce saatine baktı, sonra takvime, sonra sana.`]), 0); if (!sn.canli()) return;
  const o = await sn.sor('Bugünün ne olduğunu biliyor musun?', kar([['Doğduğun gün. Dünya o günden beri daha iyi.', 'R'], ['Bütün hafta bunu bekledim, sürprizimi bozma.', 'N'], ['Pasta yiyebileceğim tek salı.', 'K'], ['Bir yaş daha güzelleştiğin gün.', 'F']]).slice(0, 3)); if (!sn.canli()) return; const p = pk(c, o[1]) + (iyi ? 15 : ko ? -3 : 7);
  await sn.de(1, iyi ? `${HEDIYE[h][0]}! Bunu bir tek sana söylemiş olabilirim. Sarıl bana.` : ko ? `${HEDIYE[h][0]}. Şey. Hatırlaman zaten yeter.` : `${HEDIYE[h][0]}, çok incesin. Mumu birlikte üfleyelim.`, ko ? 0 : 1); if (!sn.canli()) return; let m;
  if (r) { oyna(r, birlikte(r) ? Math.ceil(p * .6) : p); r.ara = 0; m = `${ilk(c)} bugünü unutmayacak. ${birlikte(r) ? 'Bağınız' : 'Kıvılcım'} ${deger(r)}.`; } else { S.bilgi[c.id] = 1; const e = evliMi(c.id); if (e && !benimki(e)) { dostEkle(e, 12); mutEkle(e, 4); m = `${adlar(e)} ile dostluk ${e.dost}.`; } else if (uyar(ID[S.ben], c) && S.rehber.length < rehEn() && !eskisi(c.id)) { yeniRel(c.id, iyi ? 34 : 24); m = `${ilk(c)} numarasını pasta tabağına yazdı. Kıvılcım ${rel(c.id).puan}.`; } else { S.coin += 40; m = `${ilk(c)} sana pasta paketledi, cebine de 40 coin koydu.`; } }
  cal('buyuk'); kaydet(); gez(S.yer, null, m);
}
function benimGun() { const n = 60 + Math.min(200, K_().ciftler.length * 10), h = sec(['ci', 'ck', 'ki']), sv = sevgili(); S.kutla = S.kutla || {}; S.kutla[S.ben] = K_().gun; S.coin += n; S.canta[h] = (S.canta[h] || 0) + 1; kaydet(); cal('buyuk'); ev(); secenek('İyi ki doğdun!', `${sv ? `${ilk(ID[sv.id])} seni kahvaltı tepsisiyle uyandırdı. ` : 'Kapının önünde balonlar var. '}Komşular aralarında ${n} coin toplamış, paketten de ${HEDIYE[h][0].toLocaleLowerCase('tr')} çıktı.`, [['Teşekkürler!']]); }
function dogumGece(haber) { const y = yilGun(K_().gun - 1); for (const r of [...S.rehber]) { const c = ID[r.id]; if (dgun(c) !== y || (S.kutla || {})[c.id] === K_().gun - 1) continue; const b = birlikte(r); oyna(r, b ? -7 : -3); haber.push(`${ilk(c)} dün doğum günüydü. ${b ? 'Pastayı tek başına kesmiş.' : 'Bir mesaj beklemiş.'}`); } }

// ---------- söylenti: gizli ilişkiler artık günler içinde, kulaktan kulağa yayılır ----------
const soyAd = y => [...SOYLENTI].reverse().find(x => y >= x[0]);
function soylenti(id, diger, y = 6) { const s = S.soy; if (s && s.id === id) { s.y = Math.min(100, s.y + 5); s.diger = diger; s.son = S.gun; return; } S.soy = { id, diger, y, gun: S.gun, son: S.gun }; }
function soylentiGece() {
  if (S.yakalan) { soylenti(S.yakalan.id, S.yakalan.diger, 15); S.yakalan = null; } const s = S.soy; if (!s) return; if (!ID[s.id] || !ID[s.diger] || !birlikte(rel(s.id))) { S.soy = null; return; }
  const surer = !!rel(s.diger); s.y += surer ? 4 + rnd(6) + (arkadas(s.id, s.diger) ? 4 : 0) : -8; if (s.y <= 0) S.soy = null; else s.y = Math.min(100, s.y);
}
const soylentiPatlar = () => { const s = S.soy; return !!s && s.y >= 50 && birlikte(rel(s.id)) && Math.random() < (s.y >= 100 ? 1 : s.y >= 75 ? .3 : .07); };
function soylentiKart() {
  const s = S.soy; if (!s) return bilgiVer('Kulaktan kulağa', 'Hakkında konuşan yok. En azından yüksek sesle.'); const a = soyAd(s.y), f = 60;
  secenek(a[1], `${ilk(ID[s.diger])} ile görüldüğün konuşuluyor. ${a[2]} Laf yavaş yayılır, görüşmeyi kesersen söner.`, [['Yeni bir dedikodu at ortaya', () => { S.coin -= f; s.y = Math.max(1, s.y - 28); kaydet(); cal('iyi'); gez(S.yer, null, sec(['Masa artık belediye başkanının peruğunu konuşuyor.', 'Laf döndü dolaştı, postacının ikiz kardeşine geldi.', 'Şimdi herkes kayıp keçiyi arıyor. Keçi yok.'])); }, 'sari', `${f} coin, laf geriler`, S.coin < f], ['Boş ver', null, 'krem']]);
}
// geç gelen laflar: birinin arkadaşına söylediğin şey hemen değil, birkaç gün sonra kulağına gider
function lafYola(id, d, m) { (S.laf = S.laf || []).push({ id, d, m, gun: S.gun + 2 + rnd(3) }); }
function lafGece(haber) { for (const l of [...(S.laf || [])]) if (l.gun <= S.gun) { S.laf = S.laf.filter(x => x !== l); const r = rel(l.id); if (r) { oyna(r, l.d); haber.push(l.m); } } }

// ---------- kadın erkek dışındaki eski kayıtlar sessizce düzelir ----------
function iliskiTemiz() {
  if (!S || !S.kas) return; const k = S.kas, ters = (a, b) => ID[a] && ID[b] && ID[a].g === ID[b].g; const n = k.ciftler.length;
  k.ciftler = k.ciftler.filter(c => !ters(c.a, c.b)); for (const q of ['flort', 'es', 'eski']) k[q] = (k[q] || []).filter(x => !ters(x.a, x.b)); k.yasak = (k.yasak || []).filter(x => !ters(x.kim, x.d));
  const st = (s, i) => { if (!s || !ID[i]) return; for (const q of ['rehber', 'gecmis']) s[q] = (s[q] || []).filter(r => !ters(r.id, i)); if (s.aday && ters(s.aday, i)) s.aday = null; if (s.soy && (ters(s.soy.id, i) || ters(s.soy.diger, i))) s.soy = null; s.bekle = (s.bekle || []).filter(x => !x.r || !ters(x.r, i)); }; st(S, S.ben); for (const i in k.kis) st(k.kis[i], i);
  for (const c of k.nesil || []) { delete c.yon; if (c.ana && ters(c.ana[0], c.ana[1])) { c.ana = null; c.bio = 'Bu kasabada büyüdü. Herkes onu tanıdığını sanıyor, kendisi henüz emin değil.'; } }
  if (k.ciftler.length !== n && k.gazete) k.gazete.h = k.gazete.h.filter(x => !(x.y && x.y.length > 1 && ters(x.y[0], x.y[1])));
}

// ---------- gezgin satıcı ----------
function satici() {
  const k = K_(), z = S.sat && S.sat.gun === k.gun ? S.sat : (S.sat = { gun: k.gun, l: [...kar(Object.keys(ESYA).filter(e => ESYA[e][7] === 'nadir' && !S.esya[e])).slice(0, 2).map(e => ['e', e, Math.round(ESYA[e][1] * (.8 + Math.random() * .35) / 5) * 5]), ...kar(Object.keys(HEDIYE).filter(h => h !== 'mg')).slice(0, 2).map(h => ['h', h, Math.max(5, Math.round(HEDIYE[h][1] * .5 / 5) * 5)]), ['t', 'gul', EKIN.gul[1]]], al: [] });
  const d = katman(`<h2 style="font-size:26px">Gezgin satıcı</h2><p>"Bunlar başka yerde yok evladım. Yarın da ben yokum." Coin: <b>${S.coin}</b></p>${z.l.map(([t, x, f], i) => `<button class="sec" data-s="${i}" style="background:#fff" ${z.al.includes(i) || f > S.coin ? 'disabled' : ''}><i>${t === 'e' ? `<img src="img/${x}.webp" alt="">` : t === 'h' ? HI[x] : `<img src="img/t_gul.webp" alt="">`}</i><span><b>${t === 'e' ? ESYA[x][0] : t === 'h' ? HEDIYE[x][0] : 'Mavi gül tohumu'}</b><small>${t === 'e' ? ESYA[x][5] : t === 'h' ? 'Yarı fiyatına, çantana girer' : 'Bahçende altı günde açar'}</small></span><span class="fiyat">${z.al.includes(i) ? 'Aldın' : `${COIN} ${f}`}</span></button>`).join('')}<button class="btn krem" data-kapat>Kolay gelsin</button>`);
  bag('[data-s]', b => { const i = +b.dataset.s, [t, x, f] = z.l[i]; S.coin -= f; z.al.push(i); if (t === 'e') { esyaKoy(x); saydir('alis'); } else if (t === 'h') S.canta[x] = (S.canta[x] || 0) + 1; else (S.tohum = S.tohum || {}).gul = (S.tohum.gul || 0) + 1; cal('coin'); kaydet(); d.remove(); const c = $('.ust .hap:not(.gunhap)'); if (c) c.innerHTML = COIN + S.coin; satici(); }, d);
}
// ---------- evi geliştirme: salon, bahçe, takımlar, eşya düzenleme ----------
const ODA = { ev: 0, salon: 1, bahce: 2 }, ODAAD = ['Ev', 'Salon', 'Bahçe'], ODAFIYAT = [0, 700, 450];
const odaVar = i => !i || !!(S.odalar || []).includes(i), odaEsya = (i, E = S.esya) => Object.entries(E).filter(([k, p]) => ESYA[k] && (p[2] || 0) === i);
const takimSay = t => TAKIM[t][1].filter(k => S.esya[k]).length, takimTam = t => takimSay(t) === TAKIM[t][1].length;
const konfor = () => Object.keys(S.esya).length, konforEn = () => Math.min(35, Math.floor(konfor() / 4) * 5);
const duzEsya = k => /hali|kilim/.test(k); // halılar yerde yatar, üstünden yürünür
const odaEngel = (i, E) => odaEsya(i, E).filter(([k]) => k !== 'm_neon' && k !== 'm_kedi' && !duzEsya(k)).map(([k, [x, y]]) => [x, y - 1.2, ESYA[k][2] * .4, ESYA[k][2] * .15]);
const esyaCiz = (E = S.esya, oda = 0) => odaEsya(oda, E).map(([k, [x, y]]) => `<img class="esya" data-e="${k}" src="img/${k}.webp" alt="${ESYA[k][0]}" draggable="false" style="left:${x}%;top:${y}%;width:${ESYA[k][2]}%;z-index:${duzEsya(k) ? 1 : Math.round(y * 10)}">`).join('');
// yeni eşya kendi odasına kurulur; oda kapalıysa depoda bekler
function esyaKoy(k) { const v = ESYA[k], o = v[8] || 0; if (odaVar(o)) { S.esya[k] = o ? [v[3], v[4], o] : [v[3], v[4]]; return `${v[0]} kuruldu.`; } (S.depo = S.depo || []).includes(k) || S.depo.push(k); return `${v[0]} depoda, ${ODAAD[o].toLocaleLowerCase('tr')} açılınca kurarsın.`; }
const esyaBenim = k => !!S.esya[k] || (S.depo || []).includes(k);
function odaAc(i, geri) {
  const f = ODAFIYAT[i]; secenek(i === 1 ? 'Salonu aç' : 'Bahçeyi aç', i === 1 ? 'Yan duvarı yıktırıp büyük bir salon kazanırsın. Zeminini, duvar rengini ve eşyalarını sen seçersin.' : 'Arka kapının ardında bakımsız bir bahçe var. Temizletince altı tarh ekersin, bahçe takımını kurarsın.', [[`Yaptır (${f} coin)`, () => { S.coin -= f; (S.odalar = S.odalar || []).push(i); for (const k of [...(S.depo || [])]) if ((ESYA[k][8] || 0) === i) { S.depo = S.depo.filter(x => x !== k); esyaKoy(k); } saydir('oda'); kaydet(); cal('buyuk'); gez(i === 1 ? 'salon' : 'bahce', null, i === 1 ? 'Duvar yıkıldı, içerisi ışık doldu. Mobilyacıda salon takımları var.' : 'Otlar gitti, toprak hazır. Bir tarha dokun ve tohum ek.'); }, '', S.coin < f ? `Sende ${S.coin} coin var` : '', S.coin < f], ['Sonra', geri || null, 'krem']]);
}
HARITA.ev.nokta.push(['Salon', 80, 85, 77, 76, () => odaVar(1) ? gez('salon') : odaAc(1), '', '', 'mobilya'], ['Bahçe', 17, 84, 24, 76, () => odaVar(2) ? gez('bahce') : odaAc(2), '', '', 'mobilya']);
const SZEMIN = [['Meşe parke', 0], ['Balıksırtı ceviz', 150], ['Siyah beyaz karo', 220], ['Terrazzo', 300]], DUVAR = [['Krem', '#fff4e2'], ['Adaçayı', '#b9cda6'], ['Gök', '#a9c9dc'], ['Gül kurusu', '#e2aba3'], ['Hardal', '#e8c26a'], ['Zümrüt', '#4f8f78'], ['Gece', '#5a5f8c']], DUVARF = 60;
const salonSec = () => S.salon = S.salon || { z: 0, d: 0, zv: [0], dv: [0] };
HARITA.salon = {
  ad: 'Salon', img: 30, boy: 13, giris: [50, 78], yol: [[14, 27, 86, 80], [42, 78, 58, 86]], engel: [],
  kur() { const h = HARITA.salon, s = salonSec(); h.img = 30 + s.z; h.engel = odaEngel(1); h.g = null; h.ek = `${s.d ? `<div class="duvar" style="background:${DUVAR[s.d][1]}"></div>` : ''}${esyaCiz(S.esya, 1)}`; h.alt = odaAlt(1, '<button class="btn kck krem" id="boya">Zemin ve duvar</button>'); },
  nokta: [['Eve dön', 50, 90, 50, 84, () => gez('ev', [77, 76])]], bag: H => { odaBag(H, 1); bag('#boya', () => boya()); }
};
function boya() {
  const s = salonSec(), d = katman(`<h2 style="font-size:26px">Salonu yenile</h2><p>Coin: <b>${S.coin}</b></p><h3 style="font-size:20px">Zemin</h3><div class="hediyeler">${SZEMIN.map((z, i) => `<button class="sec" data-z="${i}" style="background:#fff" aria-pressed="${s.z === i}" ${!s.zv.includes(i) && S.coin < z[1] ? 'disabled' : ''}><i style="background-image:url(img/z${i}.webp);background-position:center"></i><b>${z[0]}</b><span class="fiyat">${s.z === i ? 'Şu anki' : s.zv.includes(i) ? 'Senin' : `${COIN} ${z[1]}`}</span></button>`).join('')}</div><h3 style="font-size:20px">Duvar</h3><div class="hediyeler">${DUVAR.map((z, i) => `<button class="sec" data-d="${i}" style="background:#fff" aria-pressed="${s.d === i}" ${!s.dv.includes(i) && S.coin < DUVARF ? 'disabled' : ''}><i style="background:${z[1]}"></i><b>${z[0]}</b><span class="fiyat">${s.d === i ? 'Şu anki' : s.dv.includes(i) ? 'Senin' : `${COIN} ${DUVARF}`}</span></button>`).join('')}</div><button class="btn" data-kapat>Tamam</button>`);
  const yap = (a, i, f) => { if (!s[a + 'v'].includes(i)) { S.coin -= f; s[a + 'v'].push(i); saydir('alis'); cal('coin'); } else cal('tik'); s[a] = i; kaydet(); gez('salon'); boya(); }; bag('[data-z]', b => { d.remove(); yap('z', +b.dataset.z, SZEMIN[+b.dataset.z][1]); }, d); bag('[data-d]', b => { d.remove(); yap('d', +b.dataset.d, DUVARF); }, d);
}
// ---------- eşyaları sürükleyerek düzenleme ----------
const odaAlt = (i, ek = '') => odaEsya(i).length || (S.depo || []).length || ek ? `<div class="kasalt tek"><div class="sira">${odaEsya(i).length || (S.depo || []).length ? '<button class="btn kck sari" id="duzen">Eşyaları düzenle</button>' : ''}${ek}</div></div>` : '';
function odaBag(H, i) { bag('#duzen', () => duzenle(H, i)); }
function duzenle(H, oda) {
  const e = H.closest('.ekran'), alt = $('.kasalt', e), h = HARITA[Object.keys(ODA)[oda]]; let sec_ = null; H.classList.add('duzen'); $$('.yerad,.isr,.para,.yur', H).forEach(x => x.style.visibility = 'hidden'); const nb = $('.notbalon', e); nb && nb.remove();
  const ciz = () => { const v = sec_ && ESYA[sec_.dataset.e]; alt.innerHTML = `<p class="duzyaz">${v ? v[0] : 'Bir eşyayı parmağınla sürükle.'}</p><div class="sira">${v ? `<button class="btn kck krem" id="dkal">Depoya kaldır</button>${[0, 1, 2].filter(i => i !== oda && odaVar(i)).map(i => `<button class="btn kck krem" data-od="${i}">${ODAAD[i]}</button>`).join('')}` : (S.depo || []).length ? '<button class="btn kck krem" id="ddep">Depodan getir</button>' : ''}<button class="btn kck" id="dbit">Bitti</button></div>`;
    bag('#dbit', () => gez(Object.keys(ODA)[oda]), alt); bag('#dkal', () => { const k = sec_.dataset.e; delete S.esya[k]; (S.depo = S.depo || []).push(k); sec_.remove(); sec_ = null; kaydet(); cal('tik'); ciz(); }, alt); bag('[data-od]', b => { const k = sec_.dataset.e, n = +b.dataset.od; S.esya[k] = [50, 66, n]; if (!n) S.esya[k].length = 2; sec_.remove(); sec_ = null; kaydet(); cal('iyi'); ciz(); }, alt);
    bag('#ddep', () => { const d = katman(`<h2 style="font-size:26px">Depo</h2><div class="hediyeler">${S.depo.map(k => `<button class="sec" data-k="${k}" style="background:#fff"><i><img src="img/${k}.webp" alt=""></i><b>${ESYA[k][0]}</b></button>`).join('')}</div><button class="btn krem" data-kapat>Kapat</button>`); bag('[data-k]', b => { const k = b.dataset.k; d.remove(); S.depo = S.depo.filter(x => x !== k); S.esya[k] = oda ? [50, 60, oda] : [55, 62]; kaydet(); cal('iyi'); gez(Object.keys(ODA)[oda]); const H2 = $('#hr'); if (H2) duzenle(H2, oda); }, d); }, alt); };
  const secil = el => { sec_ && sec_.classList.remove('secili'); sec_ = el; el && el.classList.add('secili'); ciz(); };
  const bas = v => { const el = v.target.closest('.esya'); v.stopImmediatePropagation(); if (!el) return secil(null); v.preventDefault(); if (el !== sec_) { secil(el); cal('tik'); } const k = el.dataset.e, r = H.getBoundingClientRect(), p = S.esya[k], bx = v.clientX, by = v.clientY, [x0, y0] = p; const tas = q => { const x = sinir(x0 + (q.clientX - bx) / r.width * 100, 8, 92), y = sinir(y0 + (q.clientY - by) / r.height * 100, 22, 88); const i = enYakin(h.bos || h, x, y), n = nokt(i); p[0] = Math.round((Math.abs(n[0] - x) > 3 ? n[0] : x) * 10) / 10; p[1] = Math.round((Math.abs(n[1] - y) > 2 ? n[1] : y) * 10) / 10; el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; if (!duzEsya(k)) el.style.zIndex = Math.round(p[1] * 10); }, bit = () => { removeEventListener('pointermove', tas); removeEventListener('pointerup', bit); removeEventListener('pointercancel', bit); kaydet(); }; addEventListener('pointermove', tas); addEventListener('pointerup', bit); addEventListener('pointercancel', bit); };
  h.bos = { yol: h.yol, engel: [] }; H.addEventListener('pointerdown', bas, true); H.addEventListener('click', v => { v.stopImmediatePropagation(); v.preventDefault(); }, true); ciz();
}
HARITA.ev.alt = () => odaAlt(0); HARITA.ev.bag = H => odaBag(H, 0);

// ---------- bahçe: ek, sula, topla ----------
const TARH = [[27, 41], [50, 41], [73, 41], [27, 57], [50, 57], [73, 57]], bahce = () => S.bahce = S.bahce || { t: [null, null, null, null, null, null] };
const ekinHazir = t => t && t.g >= EKIN[t.k][2], sulandi = t => t && t.s === S.gun, ekinUyur = t => t && !EKIN[t.k][3].includes(String(mevsim())) && !esyaVar('sera');
const ekinImg = t => ekinHazir(t) ? 't_' + t.k : t.g >= EKIN[t.k][2] / 2 ? 't_orta' : 't_filiz';
function bahceGece(haber) { if (!S.bahce) return; let h = 0; for (const t of S.bahce.t) if (t && !ekinHazir(t) && t.s === S.gun - 1 && !ekinUyur(t)) { t.g++; if (ekinHazir(t)) h++; } if (h) haber.push(`Bahçende ${h} tarh hasada hazır.`); }
HARITA.bahce = {
  ad: 'Bahçe', img: 34, boy: 13, giris: [50, 80], yol: [[12, 26, 88, 33], [12, 26, 18, 84], [82, 26, 88, 84], [12, 46.5, 88, 50], [12, 63, 88, 86], [37, 26, 40, 86], [60, 26, 63, 86]], engel: [], nokta: [],
  kur() {
    const h = HARITA.bahce, b = bahce(); h.engel = odaEngel(2); h.g = null; h.nokta = [['Eve dön', 50, 20, 50, 28, () => gez('ev', [24, 76])]]; h.ek = '';
    b.t.forEach((t, i) => { const [x, y] = TARH[i]; h.ek += `<div class="tarh ${sulandi(t) ? 'islak' : ''}" style="left:${x}%;top:${y}%">${t ? Array.from({ length: 6 }, (_, j) => `<img src="img/${ekinImg(t)}.webp" alt="" style="left:${17 + j % 3 * 33}%;top:${j > 2 ? 92 : 46}%">`).join('') : ''}</div>`; h.nokta.push([!t ? '<i>Ek</i>' : ekinHazir(t) ? 'Topla' : sulandi(t) ? `<i>${EKIN[t.k][0]}, ${EKIN[t.k][2] - t.g} gün</i>` : ekinUyur(t) ? '<i>Uyuyor</i>' : 'Sula', x, y + 4.4, x + (x < 40 ? 11 : x > 60 ? -11 : 11), y + (i > 2 ? 7.5 : 8), () => tarh(i), 'mini' + (!t || sulandi(t) || ekinUyur(t) ? ' bos' : ekinHazir(t) ? ' benim' : ''), `Tarh ${i + 1}`]); });
    h.ek += esyaCiz(S.esya, 2); const su = b.t.filter(t => t && !ekinHazir(t) && !sulandi(t) && !ekinUyur(t)).length, hz = b.t.filter(ekinHazir).length; h.alt = odaAlt(2, `<button class="btn kck" id="hepsu" ${su || hz ? '' : 'disabled'}>${hz ? 'Hepsini topla' : su ? 'Hepsini sula' : 'Bahçe tamam'}</button>`);
  }, bag: H => { odaBag(H, 2); bag('#hepsu', () => { const b = bahce(), hz = b.t.map((t, i) => ekinHazir(t) ? i : -1).filter(i => i >= 0); if (hz.length) return gez('bahce', null, hz.map(topla).join(' ')); if (S.enerji < 5) return yorgun(); b.t.forEach(t => { if (t && !ekinHazir(t) && !ekinUyur(t)) t.s = S.gun; }); yor(5); cal('iyi'); saydir('sula'); kaydet(); gez('bahce', null, 'Hepsi sulandı. Yarın bir boy daha atarlar.'); }); }
};
function topla(i) { const b = bahce(), t = b.t[i], E = EKIN[t.k], n = takimTam('bahce') ? 1.5 : 1; b.t[i] = null; saydir('hasat'); cal('coin'); if (E[6]) { S.canta[E[6]] = (S.canta[E[6]] || 0) + 1; kaydet(); return `${E[0]} toplandı, çantana ${HEDIYE[E[6]][0].toLocaleLowerCase('tr')} girdi.`; } (S.ambar = S.ambar || {})[t.k] = (S.ambar[t.k] || 0) + 1; const f = Math.round(E[4] * n); S.coin += f; kaydet(); return `${E[0]} toplandı: ${f} coin.`; }
function tarh(i) {
  const b = bahce(), t = b.t[i]; if (ekinHazir(t)) { const m = topla(i); return gez('bahce', TARH[i].map((v, j) => v + (j ? 8 : 11)), m); }
  if (t) { if (sulandi(t)) return secenek(EKIN[t.k][0], `Bugün sulandı. ${EKIN[t.k][2] - t.g} gün daha suya ihtiyacı var.`, [['Tamam'], ['Sök', () => { b.t[i] = null; kaydet(); gez('bahce'); }, 'krem']]); if (ekinUyur(t)) return bilgiVer(EKIN[t.k][0], 'Bu mevsimi sevmedi, uyuyor. Mini sera kurarsan her mevsim büyür.'); t.s = S.gun; yor(1); cal('iyi'); saydir('sula'); kaydet(); return gez('bahce', HARITA.bahce.nokta[i + 1].slice(3, 5)); }
  const m = String(mevsim()), se = esyaVar('sera'), l = Object.entries(EKIN).filter(([k, v]) => k === 'gul' ? (S.tohum || {}).gul > 0 : se || v[3].includes(m)), d = katman(`<h2 style="font-size:26px">Ne ekelim?</h2><p>Her gün sularsan büyür. ${MEVSIM[+m]} tohumları. Coin: <b>${S.coin}</b></p>${l.map(([k, v]) => `<button class="sec" data-k="${k}" style="background:#fff" ${k !== 'gul' && v[1] > S.coin ? 'disabled' : ''}><i><img src="img/t_${k}.webp" alt=""></i><span><b>${v[0]}</b><small>${v[2]} gün. ${v[4] && !v[6] ? `${v[4]} coin eder. ` : ''}${v[5]}</small></span><span class="fiyat">${k === 'gul' ? `${S.tohum.gul} tohum` : `${COIN} ${v[1]}`}</span></button>`).join('')}<button class="btn krem" data-kapat>Vazgeç</button>`);
  bag('[data-k]', x => { const k = x.dataset.k; d.remove(); if (k === 'gul') S.tohum.gul--; else S.coin -= EKIN[k][1]; b.t[i] = { k, g: 0, s: S.gun }; saydir('ek'); cal('iyi'); kaydet(); gez('bahce', HARITA.bahce.nokta[i + 1].slice(3, 5), `${EKIN[k][0]} ekildi ve can suyu verildi.`); }, d);
}
// ---------- mevsim şenlikleri: her biri başka oynanır ----------
function senlik() {
  const X = SENLIK[mevsim()], k = K_(); if (!senVar()) return bilgiVer(X[0], 'Bu yılki bitti. Seneye yine burada.');
  secenek(X[0], `${X[1]} ${X[2]}`, [['Katıl', () => { S.senGun = k.gun; saydir('senlik'); kaydet(); ({ av: senAv, balik: senBalik, sergi: senSergi, kar: senKar })[X[3]](); }], ['Belki sonra', null, 'krem', 'Takvimden gün boyunca katılabilirsin']]);
}
const senRakip = n => kar(KADRO.filter(c => c.id !== S.ben && !c.nesil)).sort((a, b) => taniyor(b.id) - taniyor(a.id) + (Math.random() - .5) * 1.4).slice(0, n);
// sonuç kürsüsü: l = [[kişi, puan], ...]
function senSonuc(l, yaz, ek = '') {
  l.sort((a, b) => b[1] - a[1] || (a[0].id === S.ben ? -1 : 1)); const s = l.findIndex(x => x[0].id === S.ben), od = Math.round(([160, 90, 45][s] || 20) * (1 + bina('tiy') * .5)); S.coin += od; S.saat = Math.max(S.saat, 1); let m = ''; if (!s) { const h = sec(['ci', 'ck', 'pe', 'kn']); S.canta[h] = (S.canta[h] || 0) + 1; S.kupa = (S.kupa || 0) + 1; m = ` Kürsüden ${HEDIYE[h][0].toLocaleLowerCase('tr')} ve ${S.kupa}. kupanla indin.`; } K_().ciftler.forEach(c => mutEkle(c, 3)); yor(10); kaydet(); cal(s < 2 ? 'buyuk' : 'iyi'); gez('sokak');
  katman(`<h2 style="font-size:28px">${['Birinci sensin!', 'İkinci oldun', 'Üçüncü oldun'][s] || 'Kürsü bu sefer olmadı'}</h2><p>${od} coin kazandın.${m}${ek ? ' ' + ek : ''}</p>${l.slice(0, 5).map((x, i) => `<div class="sira kursu ${x[0].id === S.ben ? 'ben' : ''}" style="align-items:center"><b>${i + 1}</b>${minik(x[0])}<span>${x[0].id === S.ben ? 'Sen' : tamAd(x[0])}</span><strong>${yaz(x[1])}</strong></div>`).join('')}<button class="btn" data-kapat>Güzel gündü</button>`);
}
const senAlan = (ad, not, rakip, boy, x) => ({ ad, yalin: 1, img: 1, boy: boy || 10.6, giris: [50, 72], yol: HARITA.sokak.yol, engel: HARITA.sokak.engel, nokta: [], npc: rakip.map(c => [c]), isr: () => '', npcf: () => { }, alt: `<div class="kasalt tek"><div class="sayac"><b id="ssn">0</b><span id="sad">${not}</span><b id="sza">40</b></div></div>`, ...x });
const senSure = (t0, sn, tik, bit) => { const bas = performance.now(); let son = bas; const z = setInterval(() => { if (tur !== t0) return clearInterval(z); const t = performance.now(), k = Math.max(0, sn - (t - bas) / 1000), d = Math.min(.3, (t - son) / 1000); son = t; const e = $('#sza'); if (e) e.textContent = Math.ceil(k); if (k <= 0) { clearInterval(z); return bit(); } tik(d, k); }, 90); };

function senAv() {
  const R = senRakip(3), P = {}; R.forEach(c => P[c.id] = 0); let ben = 0; const IM = ['t_lale', 't_aycicek', 't_gul'];
  HARITA.sen = senAlan('Çiçek Avı', 'çiçek topladın', R, 10.6, { canli(x) {
    const F = []; const koy = () => { let p, n = 0; do p = rastYer(x.h); while (n++ < 12 && F.some(f => Math.hypot((f.p[0] - p[0]) * .56, f.p[1] - p[1]) < 9)); const el = document.createElement('img'); el.className = 'avcicek'; el.alt = ''; el.src = `img/${sec(IM)}.webp`; el.style.cssText = `left:${p[0]}%;top:${p[1]}%;z-index:${Math.round(p[1] * 10)}`; x.H.append(el); F.push({ p, el }); }; for (let i = 0; i < 9; i++) koy();
    const al = f => { F.splice(F.indexOf(f), 1); f.el.classList.add('alindi'); setTimeout(() => f.el.remove(), 260); koy(); }, yakin = (p, r) => F.find(f => Math.hypot((f.p[0] - p[0]) * .56, f.p[1] - p[1]) < r);
    senSure(x.t0, 40, () => { let f = yakin(x.B.p, 2.6); if (f) { al(f); ben++; cal('coin'); $('#ssn').textContent = ben; } for (const n of x.N) { n.hiz = 13; f = yakin(n.p, 2); if (f) { al(f); P[n.c.id]++; n.yol = []; } if (!n.yol.length) { n.dur = 9; const h = F.slice().sort((a, b) => Math.hypot(a.p[0] - n.p[0], a.p[1] - n.p[1]) - Math.hypot(b.p[0] - n.p[0], b.p[1] - n.p[1]))[rnd(3)]; if (h) n.yol = rota(x.h, n.p, h.p); } } }, () => senSonuc([[ID[S.ben], ben], ...R.map(c => [c, P[c.id]])], p => `${p} çiçek`));
  } }); gez('sen', null, 'Başla! Çiçeklerin üstünden geç.');
}
function senKar() {
  const R = senRakip(6); let ben = 0, yedi = 0; const at = (H, a, b, c) => { const t = document.createElement('i'); t.className = 'kartop'; t.style.left = a[0] + '%'; t.style.top = a[1] - 5 + '%'; H.append(t); requestAnimationFrame(() => requestAnimationFrame(() => { t.style.left = b[0] + '%'; t.style.top = b[1] - 4 + '%'; })); setTimeout(() => { t.classList.add('pat'); setTimeout(() => t.remove(), 260); c(); }, 330); };
  HARITA.sen = senAlan('Kartopu Savaşı', 'isabet', R, 10.6, { canli(x) {
    let sonAt = 0; const yaz = () => { const e = $('#ssn'); if (e) e.textContent = Math.max(0, ben - yedi); }, islat = u => { u.el.classList.add('karli'); setTimeout(() => u.el.classList.remove('karli'), 1800); };
    x.h.vur = i => { const n = x.N[i], t = performance.now(); if (t - sonAt < 380 || n.donuk > t) return; sonAt = t; const h = [...n.p]; x.B.yol = []; at(x.H, x.B.p, h, () => { if (tur !== x.t0) return; if (Math.hypot(n.p[0] - h[0], n.p[1] - h[1]) < 7) { ben++; n.donuk = performance.now() + 2600; n.yol = []; n.dur = 2.6; islat(n); cal('iyi'); yaz(); } }); };
    let sira = 1.2; x.N.forEach(n => n.hiz = 15); senSure(x.t0, 35, d => { x.N.forEach(n => { if (!n.yol.length && n.dur > .8 && !(n.donuk > performance.now())) n.dur = .5; }); if ((sira -= d) > 0) return; sira = 1.1 + Math.random() * .7; const a = kar(x.N.filter(n => !(n.donuk > performance.now())))[0]; if (!a) return; const h = [...x.B.p], g = document.createElement('i'); g.className = 'kargolge'; g.style.left = h[0] + '%'; g.style.top = h[1] + '%'; x.H.append(g); setTimeout(() => tur === x.t0 && at(x.H, a.p, h, () => { g.remove(); if (tur === x.t0 && Math.hypot((x.B.p[0] - h[0]) * .56, x.B.p[1] - h[1]) < 3.4) { yedi++; islat(x.B); cal('kotu'); yaz(); } }), 620); }, () => senSonuc([[ID[S.ben], Math.max(0, ben - yedi)], ...R.slice(0, 4).map(c => [c, 7 + rnd(13)])], p => `${p} puan`, `${ben} attın, ${yedi} yedin.`));
  } }); gez('sen', null, 'Başla! Komşuya dokun, kartopu gitsin. Yerde gölge görünce kaç.');
}
async function senBalik() {
  const R = senRakip(4), KG = ['istavrit', 'mercan', 'lüfer', 'levrek', 'orkinos']; ekran(`<div class="bg los" style="background-image:url(img/bg5.webp)"></div><div class="ust"><span class="hap" style="padding-left:14px">Balık Yarışı</span><div class="bos"></div><span class="hap" id="kg" style="padding-left:14px">0 kg</span></div><div class="bos"></div><div class="kart balik"><p id="bm"><b>1. balık.</b> Basılı tut, olta yükselsin. Bırak, insin.</p><div class="olta"><span class="bolge"></span><span class="bal"><svg viewBox="0 0 40 24"><path d="M2 12C10 0 24 0 31 12l8-8v16l-8-8C24 24 10 24 2 12z" fill="#ff8a3d" stroke="#7a2f0c" stroke-width="2"/><circle cx="11" cy="10" r="2.400" fill="#2e141b"/></svg></span></div><div class="cizgi tut2"><i></i></div><button class="btn" id="tt">Basılı tut</button></div>`);
  const t0 = tur, K = $('.balik'), bo = $('.bolge', K), ba = $('.bal', K), ci = $('.tut2 i', K); let bas = false, kg = 0; const dn = v => { v.preventDefault(); bas = true; }, up = () => bas = false; K.addEventListener('pointerdown', dn); addEventListener('pointerup', up); addEventListener('pointercancel', up); const tem = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  for (let n = 0; n < 3; n++) {
    let y = 10, v = 0, by = 40, bh = 40, il = 40, s = 0, son = 0, tam = 0, top = 0; const zor = 26 + n * 12, B = 30 - n * 3; bo.style.width = B + '%'; const w = await new Promise(coz => { const don = t => { if (tur !== t0) { tem(); return; } const d = Math.min(50, t - (son || t)) / 1000; son = t; v += (bas ? 190 : -170) * d; v *= .96; y += v * d; if (y < 0) { y = 0; v = Math.abs(v) * .3; } if (y > 100 - B) { y = 100 - B; v = -Math.abs(v) * .3; } if ((s -= d) <= 0) { s = .6 + Math.random() * 1.1; bh = 4 + Math.random() * 88; } by += sinir(bh - by, -zor * d, zor * d); const ic = by > y - 2 && by < y + B + 2; top += d; if (ic) tam += d; il = sinir(il + (ic ? 17 : -13) * d, 0, 100); bo.style.left = y + '%'; ba.style.left = by + '%'; ci.style.width = il + '%'; ci.style.background = il < 25 ? 'var(--kotu)' : 'var(--iyi)'; if (il >= 100) return coz(tam / top); if (il <= 0) return coz(0); requestAnimationFrame(don); }; requestAnimationFrame(don); });
    if (tur !== t0) return tem(); const g = w ? Math.round((1 + n + w * 5 + Math.random() * 1.5) * 10) / 10 : 0; kg = Math.round((kg + g) * 10) / 10; $('#kg').textContent = kg + ' kg'; cal(w ? 'coin' : 'kotu'); $('#bm').innerHTML = w ? `<b>${g} kiloluk bir ${KG[Math.min(4, Math.floor(g / 1.8))]}!</b>` : '<b>Misina koptu.</b> Balık el salladı.'; bas = false; await new Promise(r => setTimeout(r, 1300)); if (tur !== t0) return tem(); if (n < 2) $('#bm').innerHTML = `<b>${n + 2}. balık.</b> Bu daha hızlı.`;
  }
  tem(); senSonuc([[ID[S.ben], kg], ...R.map(c => [c, Math.round((4 + Math.random() * 12) * 10) / 10])], p => `${p} kg`);
}
function senSergi() {
  const J = senRakip(3), se = []; const HAVUZ = () => [...Object.keys(S.canta).filter(h => S.canta[h] > 0).map(h => ['h', h, HEDIYE[h][0], Math.min(5, 1 + HEDIYE[h][1] / 45)]), ...Object.keys(S.ambar || {}).filter(e => S.ambar[e] > 0).map(e => ['a', e, EKIN[e][0], 3 + EKIN[e][4] / 50 + (e === 'kabak' ? 2 : 0)]), ['e', 'recel', 'Ev reçeli', 2.4, 15], ['e', 'corba', 'Annenin çorbası', 3, 30], ['e', 'orgu', 'El örgüsü atkı', 3.4, 45], ['e', 'tablo', 'Kendi yaptığın tablo', 2.8, 20]];
  const ciz = () => { const H = HAVUZ(), tut = se.reduce((a, x) => a + (x[4] || 0), 0); const d = katman(`<h2 style="font-size:28px">Hasat Sergisi</h2><p>Masana üç şey koy. Jüri:</p>${J.map(c => `<div class="sira" style="align-items:center">${minik(c)}<span style="flex:1"><b>${tamAd(c)}</b><small class="soluk" style="display:block;font-weight:700">${S.bilgi[c.id] || taniyor(c.id) ? `Sevdiği: ${c.hs.map(h => HEDIYE[h][0]).join(', ')}` : 'Zevkini bilmiyorsun'}</small></span></div>`).join('')}<div class="hediyeler">${H.map((x, i) => { const v = se.some(y => y[1] === x[1]); return `<button class="sec" data-i="${i}" style="background:#fff" aria-pressed="${v}" ${!v && (se.length > 2 || tut + (x[4] || 0) > S.coin) ? 'disabled' : ''}><i>${x[0] === 'h' ? HI[x[1]] : `<img src="img/${x[0] === 'a' ? 't_' + x[1] : 's_' + x[1]}.webp" alt="">`}</i><b>${x[2]}</b><span class="fiyat">${x[4] ? `${COIN} ${x[4]}` : 'Senin'}</span></button>`; }).join('')}</div><button class="btn" id="koy" style="position:sticky;bottom:0" ${se.length < 3 ? 'disabled' : ''}>${se.length < 3 ? `${3 - se.length} şey daha seç` : 'Masayı kur'}</button>`);
    bag('[data-i]', b => { const x = H[+b.dataset.i], j = se.findIndex(y => y[1] === x[1]); j >= 0 ? se.splice(j, 1) : se.push(x); const t = $('.kart', d).scrollTop; d.remove(); ciz(); $('.katman .kart').scrollTop = t; }, d); bag('#koy', () => { d.remove(); for (const x of se) { if (x[0] === 'h') S.canta[x[1]]--; else if (x[0] === 'a') S.ambar[x[1]]--; else S.coin -= x[4]; } let p = se.reduce((a, x) => a + x[3], 0) + new Set(se.map(x => x[0])).size * 2, iyi = 0; for (const c of J) for (const x of se) if (c.hs.includes(x[1])) { p += 4; iyi++; } else if (c.hk.includes(x[1])) p -= 2; p = Math.round(p); J.forEach(c => tanis(c.id)); senSonuc([[ID[S.ben], p], ...senRakip(7).filter(c => !J.includes(c)).slice(0, 3).map(c => [c, 9 + rnd(12)])], q => `${q} puan`, iyi ? `Jüri masanda sevdiği ${iyi} şey buldu.` : 'Jüri kibarca başını salladı.'); }, d); }; ciz();
}
// ---------- mevsim bileti: oynadıkça puan, her seviyede ödül; altın yol coin ile açılır ----------
const mevNo = (g = K_().gun) => Math.floor((Math.max(1, g) - 1) / MEVGUN), biletSv = b => Math.min(BILET.length, Math.floor(b.p / BILETSV));
function bilet() {
  const k = K_(), n = mevNo(); let b = k.bilet; if (!b || typeof b !== 'object') b = k.bilet = { n, p: 0, a: 0, al: [[], []], g: 0, gp: 0 };
  if (b.n !== n) { // mevsim döndü: alınmayan ödüller kaybolmaz
    const m = b.n % 4, kal = biletHazir(b); kal.forEach(([y, i]) => { b.al[y].push(i); biletVer(BILET[i][y], m); }); k.bilet = { n, p: 0, a: 0, al: [[], []], g: 0, gp: 0, not: `${MEVSIM[mevsim()]} bileti açıldı, takvime bak.${kal.length ? ` Geçen mevsimden kalan ${kal.length} ödül eline geçti.` : ''}` }; b = k.bilet;
  } return b;
}
const biletHazir = b => [0, 1].flatMap(y => y && !b.a ? [] : BILET.map((_, i) => [y, i]).filter(([, i]) => i < biletSv(b) && !b.al[y].includes(i)));
const biletVar = () => !!S && !!S.kas && !GEZ && biletHazir(bilet()).length > 0;
const biletAc = ([t, x], m) => t === 'e' ? ['e', BILETMEV[m]['ABC'.indexOf(x)]] : t === 'r' ? ['r', BILETMEV[m][3]] : [t, x];
function biletVer(o, m) {
  const [t, x] = biletAc(o, m); if (t === 'c') { S.coin += x; return `${x} coin`; } if (t === 'h') { S.canta[x] = (S.canta[x] || 0) + 1; return HEDIYE[x][0]; }
  if (t === 't') { (S.tohum = S.tohum || {}).gul = (S.tohum.gul || 0) + x; return 'Mavi gül tohumu'; }
  if (t === 'r') { if (S.dolap.includes('r_' + x)) { S.coin += 60; return '60 coin'; } S.dolap.push('r_' + x); return `${BRENK[x][0]} rengi`; }
  if (esyaBenim(x)) { S.coin += 120; return '120 coin'; } const v = ESYA[x]; if (odaVar(v[8]) || v[8] === 2) esyaKoy(x); else S.esya[x] = [v[3], sinir(v[4], 58, 72)]; return v[0];
}
function biletPuan(k) {
  const n = BILETPUAN[k]; if (!n || !S || !S.kas || GEZ) return; const b = bilet(), g = K_().gun; if (b.g !== g) { b.g = g; b.gp = 0; } const e = Math.min(n, BILETGUN - b.gp); if (e <= 0 || biletSv(b) >= BILET.length) return; const s0 = biletSv(b); b.p += e; b.gp += e; if (biletSv(b) === s0) return; if (biletSv(b) >= BILET.length) say('tam');
  setTimeout(() => { if (!S || GEZ) return; const i = $('.takik'); i && i.classList.add('var'); if ($('.gtoast') || $('.gece') || $('.katman')) return; const t = document.createElement('div'); t.className = 'gtoast'; t.setAttribute('role', 'status'); t.innerHTML = `${BILIK}<span>Mevsim bileti ${biletSv(bilet())}. seviye, ödülün takvimde</span>`; app.append(t); setTimeout(() => t.remove(), 2600); }, 1500);
}
const BILIK = '<svg viewBox="0 0 24 24"><path d="M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4z" fill="#f4502f" stroke="#2e141b" stroke-width="1.800" stroke-linejoin="round"/><path d="M12 8.200l1.200 2.500 2.700.3-2 1.900.5 2.700-2.400-1.300-2.400 1.300.5-2.700-2-1.900 2.700-.3z" fill="#ffc93c"/></svg>';
const TIK = '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>', KILIT = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/></svg>';
function biletGor(o, m) { const [t, x] = biletAc(o, m); return t === 'c' ? [COIN, `${x} coin`] : t === 'h' ? [HI[x], HEDIYE[x][0]] : t === 't' ? ['<img src="img/t_gul.webp" alt="">', 'Mavi gül tohumu'] : t === 'r' ? [`<b class="brenk" style="background:${BRENK[x][1]}"></b>`, `${BRENK[x][0]} rengi`] : [`<img src="img/${x}.webp" alt="">`, ESYA[x][0]]; }
const biletAlt = () => { const b = bilet(), h = biletHazir(b).length; return h ? `${h} ödül hazır` : `${biletSv(b)}. seviye, ${MEVGUN - mgun() + 1} gün kaldı`; };
function biletKart(kay = -1) {
  say('bilet');   const b = bilet(), m = mevsim(), sv = biletSv(b), h = biletHazir(b), son = sv >= BILET.length, ic = b.p % BILETSV;
  const hucre = (y, i) => { const [s, ad] = biletGor(BILET[i][y], m), al = b.al[y].includes(i), hz = h.some(x => x[0] === y && x[1] === i), kl = y && !b.a; return `<button class="bh ${y ? 'alt' : ''} ${al ? 'al' : hz ? 'hz' : ''}" data-b="${y},${i}" ${hz ? '' : 'disabled'} aria-label="${ad}, ${al ? 'alındı' : hz ? 'almak için dokun' : kl ? 'altın yol kapalı' : `${i + 1}. seviyede`}"><i>${s}</i><span>${ad}</span>${hz ? '<em>Al</em>' : ''}${al ? `<u>${TIK}</u>` : kl ? `<u class="kl">${KILIT}</u>` : ''}</button>`; };
  const d = katman(`<div class="biust m${m}"><div><h2 style="font-size:25px">${MEVSIM[m]} bileti</h2><p>${son ? 'Hepsini açtın' : `${sv}. seviye<br>${sv + 1}. seviyeye ${BILETSV - ic} puan`}</p></div><img src="img/${BILETMEV[m][2]}.webp" alt=""></div><div class="bicub" role="img" aria-label="${son ? 100 : Math.round(ic / BILETSV * 100)} yüzde"><u style="width:${son ? 100 : ic / BILETSV * 100}%"></u></div>
  <p class="soluk" style="margin:0">Uyu, çalış, tanış, buluş, şenliğe katıl. Hepsi puan verir, günde en çok ${BILETGUN}. Mevsim bitmesine ${MEVGUN - mgun() + 1} gün var.</p>
  ${h.length ? `<button class="btn" id="bhep">${h.length > 1 ? `${h.length} ödülü birden al` : 'Ödülünü al'}</button>` : ''}${b.a ? '' : `<button class="btn sari" id="balt">Altın yolu aç<small>${S.coin >= BILETFIYAT ? `${BILETFIYAT} coin, geçtiğin seviyeler de gelir` : `${BILETFIYAT} coin gerekiyor, sende ${S.coin} var`}</small></button>`}
  <div class="bibas"><span></span><b>Ücretsiz</b><b class="alt">Altın</b></div><div class="bilis">${BILET.map((_, i) => `<div class="bis ${i < sv ? 'gec' : ''}"><strong>${i + 1}</strong>${hucre(0, i)}${hucre(1, i)}</div>`).join('')}</div>
  <p class="soluk" style="margin:0">Üç mevsim eşyasını toplarsan koleksiyon tamamlanır ve her sabah 15 coin gelir. Kaçırdığın mevsim seneye yine döner.</p><button class="btn krem" data-kapat>Kapat</button>`), K = $('.kart', d);
  if (kay >= 0) K.scrollTop = kay; const yine = () => { const y = K.scrollTop; d.remove(); const c = $('.ust .hap:not(.gunhap)'); if (c) c.innerHTML = COIN + S.coin; const i = $('.takik'); i && i.classList.toggle('var', takVar()); biletKart(y); };
  const topla = l => { const m2 = Object.keys(TAKIM).filter(takimTam), ad = l.map(([y, i]) => { b.al[y].push(i); return biletVer(BILET[i][y], m); }); saydir('bilet'); const yt = Object.keys(TAKIM).find(t => takimTam(t) && !m2.includes(t)), bu = yt || l.some(([y, i]) => BILET[i][y][0] === 'e'); cal(bu ? 'buyuk' : 'coin'); kaydet(); yine(); if (yt) bilgiVer(`${TAKIM[yt][0]} tamam!`, `${TAKIM[yt][2]}.`); else if (bu || l.length > 1) bilgiVer('Senin oldu', `${ad.join(', ')}. ${l.some(([y, i]) => BILET[i][y][0] === 'e') ? 'Eşyaları evinde bulursun, yeri yoksa depoda bekler. ' : ''}${l.some(([y, i]) => BILET[i][y][0] === 'r') ? 'Rengi gardıroptan giyersin.' : ''}`); };
  bag('#bhep', () => topla(h), d); bag('[data-b]', x => topla([x.dataset.b.split(',').map(Number)]), d);
  bag('#balt', () => { say('istek'); if (S.coin < BILETFIYAT) return bilgiVer('Coinin yetmiyor', `Altın yol ${BILETFIYAT} coin. Mesai yap, görev bitir, mevsim bitmeden dönersin. O zamana kadar kazandığın puanlar da sayılır.`); secenek('Altın yol açılsın mı?', `${BILETMEV[m].slice(1, 3).map(k => ESYA[k][0]).join(', ')}, ${BRENK[BILETMEV[m][3]][0].toLocaleLowerCase('tr')} rengi, hediyeler ve toplam ${BILET.reduce((t, x) => t + (x[1][0] === 'c' ? x[1][1] : 0), 0)} coin. Yalnız bu mevsim geçerli.`, [[`Aç (${BILETFIYAT} coin)`, () => { S.coin -= BILETFIYAT; b.a = 1; saydir('altin'); cal('buyuk'); kaydet(); yine(); }], ['Vazgeç', null, 'krem']]); }, d);
}
function biletGece(haber) { const b = bilet(); if (b.not) { haber.push(b.not); delete b.not; } for (let i = 0; i < 4; i++) if (takimTam('mev' + i)) S.coin += 15; }
// ---------- görevler: üstte her zaman bir hedef durur, bitince ödül alınır ve sıradaki gelir ----------
// [yazı, ipucu, sayaç adı ya da değer işlevi, hedef, ödül, yer, haritadaki nokta, götür]
const gidY = (y, b) => () => gez(y, b), GOREV = [
  ['Bir yabancıyla tanış', 'Mahallede başında konuşma balonu olan birine dokun. Adını ancak tanışınca öğrenirsin.', 'tan', 1, 40, 'sokak', 0, gidY('sokak', [40, 82])],
  ['2 kişiyle daha tanış', 'Her gün farklı insanlar sokağa çıkar. Ofise ve markete de bak.', 'tan', 2, 50, 'sokak', 0, gidY('sokak')],
  ['Birinden numara al', 'Tanıştıktan sonra numarasını iste ya da telefondan yeni biriyle yazış.', 'num', 1, 50, 'sokak', 0, () => { gez(S.yer); telefon(); }],
  ['İlk buluşmana çık', 'Telefonu aç, birini seç ve Buluşma\'ya bas.', 'date', 1, 60, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Bir gün mesai yap', 'Sabah ofise git, masana otur.', 'mesai', 1, 50, 'sokak', 'Ofis', gidY('sokak')],
  ['Marketten bir hediye al', 'Buluşmaya hediyeyle gitmek çok puan kazandırır.', 'hediye', 1, 40, 'sokak', 'Market', gidY('sokak')],
  ['Uyu ve yeni güne başla', 'Evdeki yatağa git. Enerjin dolar, sokağa yeni insanlar çıkar.', 'uyku', 1, 40, 'ev', 'Yatak', gidY('ev')],
  ['Sabah gazetesini oku', 'Bu çubuğun yanındaki gazete düğmesine dokun.', 'gazete', 1, 40, 'ev', 0, () => { gez('ev'); gazete(); }],
  ['Mevsim biletinden bir ödül al', 'Sol üstteki takvime dokun, Mevsim bileti\'ne gir. Oynadıkça seviye açılır, her seviyede ödül var.', () => K_().say.bilet || 0, 1, 60, 'ev', 0, () => { gez('ev'); biletKart(); }],
  ['5 insanla tanış', 'Karşına çıkan herkes bir gün işine yarar.', 'tan', 5, 100, 'sokak', 0, gidY('sokak')],
  ['Hayalin için çalış', 'Yandaki yıldıza dokun. Her karakterin bir hayat amacı var.', 'amac', 1, 60, 'ev', 0, () => { gez('ev'); amacKart(); }],
  ['Birinin kıvılcımını 50 yap', 'Dosyasını oku, sevdiği konuşma tarzını seç.', () => Math.max(0, ...S.rehber.map(r => birlikte(r) ? 100 : r.puan)), 50, 100, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Kendine bir şey al', 'Butikten bir aksesuar ya da mobilyacıdan bir eşya.', 'alis', 1, 60, 'sokak', 'Butik', gidY('sokak', [50, 30])],
  ['Sevgili ol', 'Kıvılcım çizgiyi geçince telefondan teklif et.', () => sevgili() ? 1 : 0, 1, 200, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Kasabaya çık', 'Mahalledeyken alttaki Kasabaya git düğmesine dokun. Evler, dükkanlar ve komşular orada.', 'kasaba', 1, 50, 'sokak', 'Kasaba', gidY('sokak')],
  ['3 buluşmaya daha çık', 'Aynı mekana iki kere üst üste götürme.', 'date', 3, 120, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Bir şenliğe katıl', 'Sol üstteki takvime dokun. Kırmızı bayraklı günde şenlik var, yıldızlı günde büyük kutlama.', () => K_().say.senlik || 0, 1, 120, 'ev', 0, () => { gez('ev'); takvim(); }],
  ['Bir gazete haberine karış', 'Haberin altındaki düğmeye dokun. Sonucu sen belirlersin.', 'karis', 1, 100, 'ev', 0, () => { gez('ev'); gazete(); }],
  ['10 insanla tanış', 'Herkesin bir çevresi var. Çevreler hikaye açar.', 'tan', 10, 200, 'sokak', 0, gidY('sokak')],
  ['Evine yeni bir bölüm aç', 'Evdeki Salon ya da Bahçe yazısına dokun. Mobilyacıda da var.', () => (S.odalar || []).length, 1, 200, 'ev', 'Bahçe', gidY('ev')],
  ['Birlikte bir eve taşınma', 'Bağınız 75 olunca telefondan Taşınalım de.', () => S.rehber.some(evde) ? 1 : 0, 1, 250, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Bir takımdan 3 parça topla', 'Mobilyacıda takımlar var. Altı parça tamamlanınca ev sana kalıcı bir güç verir.', () => Math.max(...Object.keys(TAKIM).map(takimSay)), 3, 200, 'sokak', 'Mobilyacı', gidY('sokak', [44, 30])],
  ['Üç gün mesaiye git', 'Para, kasabanın temeli.', 'mesai', 3, 120, 'sokak', 'Ofis', gidY('sokak')],
  ['Evlen', 'Bağınız 95 olunca telefondan Evlenelim de. Oyun bitmez, kasaba başlar.', () => K_().ciftler.filter(c => c.ben).length, 1, 400, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }],
  ['Kasabaya ilk binayı yap', 'Merkez mahallesinde boş bir arsaya dokun.', () => Object.keys(K_().bina).length, 1, 150, 'm0', 0, gidY('m0')],
  ['Kasabaya bir süs koy', 'Yolun ortasındaki artı düğmesine dokun. Mahalledeki çiftler mutlu olur.', 'sus', 1, 120, 'm0', 0, gidY('m0')],
  ['Bir çifti ziyaret et', 'Kasabada bir eve dokun, misafirliğe git.', 'mis', 1, 100, 'm1', 0, gidY('m1')],
  ['Bir işletmeye müdür ata', 'Merkezde yaptığın binaya dokun, İşletmeyi yönet de.', 'mudur', 1, 120, 'm0', 0, gidY('m0')],
  ['Çift buluşmasına çık', 'Kasabada bir çiftin evine dokun, dördünüz bir araya gelin.', 'cd', 1, 150, 'm1', 0, gidY('m1')],
  ['Bir evi büyüt', 'Evdeki çift daha mutlu olur ve daha çok kira öder.', () => Math.max(0, ...Object.values(K_().ev).map(e => e.sv)), 2, 150, 'm1', 0, gidY('m1')],
  ['Kasabada 5 evli çift olsun', 'Çöpçatan bürosu bekarları tanıştırır. Gazetedeki düğünleri de sen yapabilirsin.', () => K_().ciftler.length, 5, 400, 'm0', 0, gidY('m0')],
  ['Hayalinin ilk büyük adımını at', 'Çubuk dolunca Büyük adımı at düğmesi çıkar.', () => (S.amac || {}).as || 0, 1, 200, 'ev', 0, () => { gez('ev'); amacKart(); }],
  ['4 bina yap', 'Her bina kasabaya başka bir şey katar.', () => Object.keys(K_().bina).length, 4, 300, 'm0', 0, gidY('m0')],
  ['İkinci bir karakterle oyna', 'Kasabada Kişiler, sonra Yeni karakter. Coinler ortaktır.', () => Object.keys(K_().kis).length, 1, 300, 'm1', 0, () => { gez('m1'); karakterler(); }]
];
// sıra bitince dönüp duran görevler; her turda sayı ve ödül büyür
const GOREV_DON = [['kişiyle tanış', 'tan', 4, 'sokak', 0, gidY('sokak')], ['buluşmaya çık', 'date', 2, 'ev', 'Telefon', () => { gez(S.yer); telefon(); }], ['gazete haberine karış', 'karis', 2, 'ev', 0, () => { gez('ev'); gazete(); }], ['gün mesai yap', 'mesai', 2, 'sokak', 'Ofis', gidY('sokak')], ['çifti ziyaret et', 'mis', 2, 'm1', 0, gidY('m1')], ['gün hayalin için çalış', 'amac', 2, 'ev', 0, () => { gez('ev'); amacKart(); }], ['kez gazete oku', 'gazete', 3, 'ev', 0, () => { gez('ev'); gazete(); }], ['hediye al', 'hediye', 2, 'sokak', 'Market', gidY('sokak')]];
function gorevNe() {
  const k = K_(), g = k.gorev && typeof k.gorev === 'object' ? k.gorev : (k.gorev = { i: 0 }); g.i = Math.max(0, Math.floor(+g.i) || 0); if (!g.s) { g.s = 1; g.i += [15, 17, 18, 21].filter(p => g.i >= p).length; } if (g.s === 1) { g.s = 2; if (g.i >= 8) g.i++; } let q = GOREV[g.i];
  if (!q) { let n = g.i - GOREV.length; const tur_ = Math.floor(n / GOREV_DON.length); let d = GOREV_DON[n % GOREV_DON.length]; if (d[1] === 'amac' && (S.amac || {}).bitti) d = GOREV_DON[0]; const a = d[2] + Math.min(6, tur_); q = [`${a} ${d[0]}`, 'Kasaba seninle dönüyor.', d[1], a, 60 + a * 25 + Math.min(300, tur_ * 30), d[3], d[4], d[5]]; }
  if (g.b === undefined || g.b === null) g.b = typeof q[2] === 'string' ? k.say[q[2]] || 0 : 0; const v = typeof q[2] === 'string' ? (k.say[q[2]] || 0) - g.b : q[2](); return { q, g, v: sinir(v, 0, q[3]), bitti: v >= q[3] };
}
const GSTAR = '<svg viewBox="0 0 24 24"><path d="M5 2h11l4 4v16H5z" fill="#fff3e6"/><path d="M8.500 12l2.500 2.800 5-6" fill="none" stroke="#1c7f5c" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const gorevIc = x => `<i>${GSTAR}</i><span><b>${x.q[0]}</b>${x.bitti ? '<small>Tamamlandı, ödülünü al</small>' : `<em><u style="width:${x.v / x.q[3] * 100}%"></u></em>`}</span><strong>${x.bitti ? `${COIN}${x.q[4]}` : `${x.v}/${x.q[3]}`}</strong>`;
const gorevCubuk = () => { if (GEZ) return ''; const x = gorevNe(); return `<div class="hud"><button class="gorev ${x.bitti ? 'ok' : ''}" id="grv" aria-label="Görev: ${x.q[0]}">${gorevIc(x)}</button>${yanDugme()}</div>`; };
const gorevHedef = (yer, ad) => { if (GEZ || !/^(ev|sokak|ofis|market|m\d)$/.test(yer)) return false; const x = gorevNe(); return !x.bitti && !!x.q[6] && ad === x.q[6]; };
function gorevCiz() { const b = $('#grv'); if (!b) return; const x = gorevNe(); b.className = 'gorev ' + (x.bitti ? 'ok' : ''); b.innerHTML = gorevIc(x); }
// her kayıtta bakılır: görev bittiyse çubuk yanar, sahnedeysen küçük bir haber düşer
function gorevBak() { if (!S || !S.kas || GEZ) return; const x = gorevNe(); if (x.bitti && !x.g.hab) { x.g.hab = 1; setTimeout(() => { if (!$('#grv') && S && !GEZ) { const t = document.createElement('div'); t.className = 'gtoast'; t.setAttribute('role', 'status'); t.innerHTML = `${GSTAR}<span>Görev tamam: ${x.q[0]}</span>`; app.append(t); setTimeout(() => t.remove(), 2600); } cal('iyi'); }, 60); } gorevCiz(); }
function gorevAl() {
  const x = gorevNe(); if (!x.bitti) return; S.coin += x.q[4]; x.g.i++; x.g.b = null; x.g.hab = 0; cal('coin'); const y = gorevNe(); kaydet(); const s = $('.ust .hap:not(.gunhap)'); if (s) { s.innerHTML = COIN + S.coin; s.classList.add('zipla'); } $$('.hdf').forEach(e => e.classList.remove('hdf')); { const t = $('#tel'); t && t.classList.toggle('parla', !y.bitti && y.q[6] === 'Telefon'); } const h = HARITA[S.yer]; if (h && !y.bitti && y.q[6]) $$('[data-y]').forEach(e => { if (h.nokta[+e.dataset.y][0] === y.q[6]) e.classList.add('hdf'); }); const b = $('#grv'); if (b) { b.classList.add('yeni'); setTimeout(() => b.classList.remove('yeni'), 600); }
}
const gorevBag = () => bag('#grv', () => { const x = gorevNe(); if (x.bitti) return gorevAl(); secenek(x.q[0], `${x.q[1]} Ödül: ${x.q[4]} coin.`, [['Götür beni', () => x.q[7]()], ['Sonra', null, 'krem']]); });

// ---------- arkadaş kasabası: aynı kasabada birlikte oynama ----------
// Kalıcı bilgiler Supabase işlevlerinde (sunucu/entrika.sql), canlı yürüyüş ve laflar Realtime yayınında. Kendi kasabanla karışmaz.
// S.kas.ark = { k: kod, a: gizli anahtar, u: üye no }
const SUN = 'https://prmsavuyrglzwzitobky.supabase.co', SUNK = 'sb_publishable_2NIHyy-0VAl82n1fIMylzQ_7qruNWGy', ARKM = 2, ARKRENK = ['#f4502f', '#1c7f5c', '#3568b8', '#a3478f', '#c77a12', '#2b8c99', '#7a4e32', '#5a5fc0'];
let ARKYAY = 7200; // saniye: hedef 2, herkes 6 saat sonra duyar
const ARK = { d: null, ws: null, can: new Map(), ctx: null, ts: 0, ev: null, bag: 0, h: null };
const UID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/, arkUye = i => ARK.d && ARK.d.uyeler.find(u => u.i === i), arkBen = () => ARK.d && arkUye(ARK.d.ben), arkVar = () => !!(S && S.kas && S.kas.ark && S.kas.ark.a);
const LAFLAR = ['Selam!', 'Naber?', 'Gel buraya!', 'Bana gidelim', 'Kahve içer misin?', 'Çok güldüm', 'Ayıp ama', 'Bunu duydun mu?', 'O benim, uzak dur', 'Kolay gelsin', 'Evin güzelmiş', 'Teşekkürler!', 'Kim çıkardı o lafı?', 'Barışalım mı?', 'Kaçtım ben', 'Yine görüşelim', '👋', '❤️', '😂', '😡', '🎉', '☕', '👀', '🔥'];
const FISILTI = ['{ad}, komşunun kedisine gizlice maaş bağlamış.', '{ad} çiçekleri kendine yolluyormuş. Karta da "sensiz olmuyor" yazmış.', '{ad} her sabah aynanın karşısında teklif provası yapıyor.', '{ad}, bakkaldan veresiye aldığı sakızın borcunu üç yıldır saklıyor.', '{ad} dün gece fırının önünde kurabiyelere isim takarken görülmüş.', '{ad} aslında yüzme bilmiyor, havluyu ıslatıp dönüyor.', '{ad}, gelen mektuplara başkasının adıyla cevap yazıyormuş.', '{ad} çöpü hep komşunun gününde çıkarıyor. Bilerek.', '{ad} bütün hafta aynı gömleği giydi, bir de "yeni" dedi.', '{ad}, kasabanın saatini beş dakika ileri almış. Kendi geç kalmasın diye.', '{ad} üç kişiye birden "sen farklısın" demiş. Üçü de aynı masadaymış.', '{ad} evindeki bitkilerin plastik olduğunu itiraf edemiyor. Hâlâ suluyor.', '{ad} şiirini kendi yazdım dedi. Takvim yaprağının arkasından çıktı.', '{ad}, gözdeyle konuşmadan önce avucuna kopya yazıyor.'];
const ARKHATA = { ag: ['Bağlantı kurulamadı', 'Arkadaş kasabası internet ister. Bağlantını kontrol edip yeniden dene.'], uye: ['Artık bu kasabada değilsin', 'Kurucu seni çıkarmış ya da kasaba uzun süre boş kaldığı için kapanmış olabilir.'], yok: ['Kasaba bulunamadı', 'Kodu bir daha kontrol et. 6 harf ve rakamdan oluşur.'], dolu: ['Kasaba dolu', 'Bir kasabada en fazla 8 kişi yaşayabiliyor.'], ad_var: ['Bu ad alınmış', 'Kasabada aynı adı taşıyan biri var. Başka bir ad yaz.'], ad: ['Bu ad olmadı', 'Adın 2 ile 12 karakter arasında olsun, yalnız harf ve rakam kullan.'], cok: ['Bugünlük bu kadar', 'Bu bağlantıdan çok fazla deneme yapıldı. Yarın yeniden dene.'], gunluk: ['Bugünlük hakkın doldu', 'Yarın yeniden yapabilirsin.'], kisi: ['Bu kişi artık burada değil', 'Kasabadan ayrılmış olabilir.'] };
const arkHata = h => bilgiVer(...(ARKHATA[h] || ['Bir şey ters gitti', 'Biraz sonra yeniden dene.']));

async function sunucu(is, v) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try { const r = await fetch(`${SUN}/rest/v1/rpc/entrika_${is}`, { method: 'POST', headers: { apikey: SUNK, 'Content-Type': 'application/json' }, body: JSON.stringify(v), signal: c.signal }); if (!r.ok) return { hata: r.status >= 500 ? 'ag' : 'diger' }; return await r.json() || { hata: 'diger' }; } catch (e) { return { hata: 'ag' }; } finally { clearTimeout(t); }
}
// başkalarından gelen her alan burada yeniden kurulur; tanınmayan değer atılır
function arkTemiz(d) {
  const A = x => Array.isArray(x) ? x : [], n = (x, a, b) => sinir(Math.round(+x) || 0, a, b), O = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}; if (!d || !UID.test(d.ben) || !UID.test(d.kanal) || !/^[A-Z0-9]{6}$/.test(d.kod)) return null;
  const uyeler = A(d.uyeler).filter(u => u && UID.test(u.i)).slice(0, 8).map(u => { const g = O(u.gor), y = O(g.giy), giy = {}; for (const k of ['renk', 'gozluk', 'sapka', 'boyun']) if (/^[a-z_]{1,14}$/.test(y[k])) giy[k] = y[k]; const esya = {}; for (const [k, p] of Object.entries(O(g.esya))) if (Object.hasOwn(ESYA, k) && Array.isArray(p)) esya[k] = [n(p[0], 0, 100), n(p[1], 0, 100)]; return { i: u.i, n: n(u.n, 0, 7), ad: String(u.ad).replace(/[^\p{L}\p{N} ]/gu, '').slice(0, 12) || 'Komşu', kar: ID[u.kar] && !ID[u.kar].nesil ? u.kar : 'k1', giy, esya, tema: Object.hasOwn(TEMA, g.tema) ? g.tema : 'klasik', ev: n(u.ev, 1, 4), son: n(u.son, 0, 1e9) }; }), var_ = i => uyeler.some(u => u.i === i) ? i : null;
  if (!var_(d.ben)) return null; const gozde = A(d.gozde).filter(i => ID[i] && !ID[i].nesil).slice(0, 3);
  return { ben: d.ben, kod: d.kod, kanal: d.kanal, hafta: String(d.hafta).slice(0, 10), gun: String(d.gun).slice(0, 10), uyeler, gozde, bekleyen: n(d.bekleyen, 0, 99), dost: Object.fromEntries(Object.entries(O(d.dost)).filter(([k]) => var_(k)).map(([k, v]) => [k, n(v, 0, 1e6)])), puan: A(d.puan).filter(p => p && gozde.includes(p.n) && var_(p.u) && ID[uyeler.find(u => u.i === p.u).kar].g !== ID[p.n].g).map(p => ({ n: p.n, u: p.u, p: n(p.p, 0, 1e5) })), bugun: A(d.bugun).filter(Boolean).map(b => ({ t: String(b.t), kime: var_(b.kime), npc: b.npc })),
    olay: A(d.olay).filter(o => o && /^[a-z]{2,10}$/.test(o.t)).map(o => { const v = O(o.v); return { i: n(o.i, 0, 1e15), t: o.t, kim: var_(o.kim), kime: var_(o.kime), z: n(o.z, 0, 1e9), c: n(o.c, 0, 300), e: Object.hasOwn(HEDIYE, o.e) ? o.e : null, npc: ID[v.npc] && !ID[v.npc].nesil ? v.npc : null, s: n(v.s, 0, FISILTI.length - 1), sv: n(v.sv, 1, 4), acik: v.acik === true, son: !!v.son }; }) };
}
const arkGor = () => ({ giy: S.giy, tema: S.tema, esya: Object.fromEntries(odaEsya(0).map(([k, p]) => [k, p.slice(0, 2)])) }), arkKar = () => ID[S.ben].nesil ? ID[S.ben].taban : S.ben;
const arkIz = d => JSON.stringify([d.uyeler.map(u => [u.i, u.ad, u.kar, u.ev, u.giy]), d.gozde, d.bugun.length]);
function arkAl(d) { // yeni durumu işler; hata varsa hatayı döndürür
  if (d && d.hata) { if (d.hata === 'uye') arkUnut(); return d.hata; } const t = arkTemiz(d); if (!t) return 'diger'; const e = ARK.d; ARK.d = t; ARK.ts = performance.now(); ARK.iz = arkIz(t); if (e && e.kanal !== t.kanal) arkKapat(); return null;
}
function arkUnut() { arkKapat(); ARK.d = null; ARK.can.clear(); if (S && S.kas) { delete S.kas.ark; kaydet(); } }
async function arkYukle() { const k = S.kas.ark, h = arkAl(await sunucu('durum', { p_anahtar: k.a, p_kar: arkKar(), p_gor: arkGor() })); return h; }
async function arkYap(tur_, kime, veri) { const r = await sunucu('yap', { p_anahtar: S.kas.ark.a, p_tur: tur_, p_kime: kime || null, p_veri: veri || {} }); if (r.tamam) return r; if (!r.hata) arkYolla('taz'); const h = arkAl(r); if (h) return { hata: h }; if (arkYer()) arkBaglan(); return { sonuc: r.sonuc && typeof r.sonuc === 'object' ? r.sonuc : {} }; }

// ---------- canlı bağlantı (Supabase Realtime, yalnız kasabadayken açık) ----------
const arkYer = () => S && S.yer === 'ark' ? 'ark' : S && S.yer === 'arkev' && ARK.ev ? 'e' + ARK.ev : '';
function arkBaglan() {
  if (ARK.ws || !ARK.d || document.hidden) return; let w; try { w = new WebSocket(`${SUN.replace('https', 'wss')}/realtime/v1/websocket?apikey=${SUNK}&vsn=1.0.0`); } catch (e) { return; }
  ARK.ws = w; ARK.konu = 'realtime:entrika-' + ARK.d.kanal; let ref = 1; w.yaz = (event, payload, topic = ARK.konu) => { if (w.readyState === 1) w.send(JSON.stringify({ topic, event, payload, ref: String(++ref), join_ref: '1' })); };
  w.onopen = () => { w.yaz('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } }); };
  w.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic !== ARK.konu) return; if (m.event === 'phx_reply' && !w.hazir && m.payload && m.payload.status === 'ok') { w.hazir = true; ARK.bag = 0; arkYolla('sel'); arkDurumYaz(); } else if (m.event === 'broadcast' && m.payload && m.payload.event === 'm') arkGelen(m.payload.payload); else if (m.event === 'phx_error' || m.event === 'phx_close') w.close(1000, 'bitti'); };
  w.onclose = () => { clearInterval(w.kalp); if (ARK.ws !== w) return; ARK.ws = null; ARK.can.clear(); arkBirimler(); arkDurumYaz(); if (arkYer() && !document.hidden) setTimeout(() => arkYer() && arkBaglan(), Math.min(30000, 1500 * 2 ** ARK.bag++)); };
  w.kalp = setInterval(() => { w.yaz('heartbeat', {}, 'phoenix'); arkYolla('ben'); const t = Date.now(); let d = 0; for (const [i, c] of ARK.can) if (t - c.t > 55000) { ARK.can.delete(i); d = 1; } if (d) arkBirimler(); }, 20000);
}
function arkKapat() { const w = ARK.ws; ARK.ws = null; ARK.can.clear(); if (w) { clearInterval(w.kalp); if (w.hazir) w.yaz('broadcast', { type: 'broadcast', event: 'm', payload: { u: ARK.d && ARK.d.ben, t: 'cik' } }); try { w.close(1000, 'bitti'); } catch (e) { } } }
const yuv = p => p.map(x => Math.round(x * 10) / 10);
function arkYolla(t, ek = {}) { const w = ARK.ws, c = ARK.ctx; if (!w || !w.hazir || !ARK.d) return; const B = c && c.B; w.yaz('broadcast', { type: 'broadcast', event: 'm', payload: { u: ARK.d.ben, t, y: arkYer(), ...(B ? { p: yuv(B.p), h: yuv(B.yol.length ? B.yol.at(-1) : B.p) } : {}), ...ek } }); }
function arkGelen(m) {
  if (!m || typeof m !== 'object' || !ARK.d || m.u === ARK.d.ben || !UID.test(m.u)) return; if (!arkUye(m.u)) { arkTazele(); return; }
  if (m.t === 'taz') return arkTazele(); if (m.t === 'cik') { ARK.can.delete(m.u); return arkBirimler(); }
  const P = x => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite) ? x.map(v => sinir(v, 0, 100)) : null, e = ARK.can.get(m.u), c = { t: Date.now(), y: typeof m.y === 'string' ? m.y.slice(0, 40) : '', p: P(m.p) || (e && e.p) || [50, 80], h: P(m.h) || (e && e.h) || [50, 80] }; ARK.can.set(m.u, c);
  if (m.t === 'sel') setTimeout(() => arkYolla('ben'), 80 + Math.random() * 400); if (!e) arkTost(`${arkUye(m.u).ad} şu an kasabada.`); arkBirimler(m.u);
  if (m.t === 'laf' && Number.isInteger(m.l) && LAFLAR[m.l] && c.y === arkYer()) { const b = ARK.ctx && ARK.ctx.EK.find(x => x.u === m.u); if (b) arkBalon(b.el, LAFLAR[m.l]); }
}
let arkTazT = 0; function arkTazele() { clearTimeout(arkTazT); arkTazT = setTimeout(async () => { if (!arkVar() || !arkYer()) return; const iz = ARK.iz, us = ARK.d ? ARK.d.uyeler.length : 0, h = await arkYukle(); if (!h && ARK.d.uyeler.length !== us) arkYolla('sel'); if (!h && arkYer()) arkBaglan(); if (h) { if (h === 'uye' && $('#hr')) { gez('sokak'); arkHata(h); } return; } if (iz !== ARK.iz && arkYer() && $('#hr') && !$('.katman') && ARK.ctx && !ARK.ctx.B.yol.length) gez(S.yer, ARK.ctx.B.p); else arkRozet(); }, 900 + Math.random() * 600); }
document.addEventListener('visibilitychange', () => { if (!S || !arkYer()) return; if (document.hidden) arkKapat(); else { ARK.bag = 0; arkBaglan(); arkTazele(); } });

// ---------- haritada arkadaşlar ----------
const arkKisi = u => ({ ...ID[u.kar], id: 'ark' + u.i.slice(0, 8), asil: u.kar, ad: u.ad, giyim: u.giy }), arkRenk = u => ARKRENK[u.n];
function arkEtiket(el, u) { const s = document.createElement('span'); s.className = 'takma'; s.style.background = arkRenk(u); s.textContent = u.ad; el.prepend(s); }
function arkBalon(el, t) { const o = $('.laf', el); o && o.remove(); const s = document.createElement('span'); s.className = 'laf' + (/^\P{L}+$/u.test(t) ? ' emo' : ''); s.textContent = t; el.prepend(s); cal('tik'); setTimeout(() => s.remove(), 4500); }
function arkBirimler(kim) {
  const x = ARK.ctx; if (!x || x.t0 !== tur) return; const y = arkYer();
  for (const b of [...x.EK]) { const c = ARK.can.get(b.u); if (!c || c.y !== y || !arkUye(b.u)) { b.el.remove(); x.EK.splice(x.EK.indexOf(b), 1); } }
  for (const [i, c] of ARK.can) { const u = arkUye(i); if (!u || c.y !== y) continue; let b = x.EK.find(q => q.u === i);
    if (!b) { const t = document.createElement('div'); t.innerHTML = yuruyen(arkKisi(u), x.h.boy, 'npc', 'u' + u.n, ''); const el = t.firstElementChild; el.setAttribute('aria-label', u.ad); arkEtiket(el, u); x.H.append(el); b = { u: i, el, p: [...c.p], yol: [], faz: 0, yon: 0, ay: false }; x.EK.push(b); el.addEventListener('click', () => { cal('tik'); uyeKart(i); }); x.yerlestir(b); x.kare(b, false); }
    if (!kim || kim === i) { if (Math.hypot(b.p[0] - c.p[0], b.p[1] - c.p[1]) > 26) b.p = [...c.p]; b.yol = rota(x.h, b.p, c.h); } }
  arkDurumYaz();
}
const arkAcik = i => i === ARK.d.ben || ARK.can.has(i);
function arkDurumYaz() { $$('[data-uy]').forEach(b => b.classList.toggle('acik', arkAcik(b.dataset.uy))); const s = $('#arkbag'); if (s) s.hidden = !!(ARK.ws && ARK.ws.hazir); }
function arkRozet() { const b = $('#arkpano'); if (!b || !ARK.d) return; const n = arkYeniOlay(), r = $('.rozet', b); if (r) r.remove(); if (n) b.insertAdjacentHTML('beforeend', `<b class="rozet">${n}</b>`); if (ARK.d.bekleyen && !$('.katman') && S.yer === 'ark') arkTopla(); }
function arkTost(m) { const e = $('.ekran.gezi'); if (!e) return; const o = $('.arktost', e); o && o.remove(); const s = document.createElement('div'); s.className = 'arktost'; s.textContent = m; e.append(s); setTimeout(() => s.remove(), 3200); }
// gez() her haritada çağırır: kasabaya girince bağlanır, çıkınca koparır
function arkGecis(yer) { ARK.ctx = null; if (yer !== 'ark' && yer !== 'arkev') { if (ARK.ws) arkKapat(); } }
const arkCanli = x => { ARK.ctx = x; arkEtiket(x.B.el, arkBen()); arkBaglan(); arkBirimler(); arkYolla('ben'); arkDurumYaz(); }, arkGitti = () => arkYolla('git');
const arkAlt = ek => `<div class="kasalt"><div class="cipler"><button id="don" aria-label="${ek ? 'Kasabaya dön' : 'Mahalleye dön'}">${IK.geri} ${ek ? 'Dışarı' : 'Mahalle'}</button>${ARK.d.uyeler.map(u => `<button data-uy="${u.i}" class="uyec"><i></i>${u.i === ARK.d.ben ? 'Sen' : u.ad}</button>`).join('')}${ek ? '' : '<button id="arkdavet">+ Davet et</button>'}</div><div class="sira"><button class="btn kck sari" id="arklaf">Laf at</button>${ek ? '' : `<button class="btn kck" id="arkyar">Yarış</button><button class="btn kck krem" id="arkpano">Pano${arkYeniOlay() ? `<b class="rozet">${arkYeniOlay()}</b>` : ''}</button>`}</div><span id="arkbag" hidden>Canlı bağlantı kuruluyor…</span></div>`;
const arkBagla = ic => { bag('#don', () => gez(ic ? 'ark' : 'sokak')); bag('[data-uy]', b => b.dataset.uy === ARK.d.ben ? arkEvim() : uyeKart(b.dataset.uy)); bag('#arkdavet', arkDavetEt); bag('#arklaf', arkLaf); bag('#arkyar', arkYaris); bag('#arkpano', arkPano); arkDurumYaz(); if (!ic && ARK.d.bekleyen) setTimeout(() => S.yer === 'ark' && $('#hr') && !$('.katman') && arkTopla(), 700); };
HARITA.ark = {
  ad: 'Arkadaş kasabası', img: MAHALLE[ARKM].img, boy: 8.2, giris: [50, 88], yol: [[44, 3, 56, 97]], engel: [], npcf: id => gozdeKart(id), isr: c => !talip(c.id) || arkBugun('gonul', x => x.npc === c.id) ? '' : KONUS_IK.sev, canli: arkCanli, gitti: arkGitti,
  kur() {
    const M = MAHALLE[ARKM], h = HARITA.ark; h.nokta = []; h.ek = ''; h.giris = [45.6 + arkBen().n % 4 * 3, 80 + (arkBen().n >> 2) * 8]; h.npc = ARK.d.gozde.map((i, k) => [ID[i], 47 + k * 3, 24 + k * 22]);
    for (let p = 0; p < 10; p++) { const s = p >> 1, X = M.l[s][p & 1], Y = M.y[s], sol = p % 2 === 0, u = ARK.d.uyeler.find(q => q.n === 7 - p), hx = sol ? 45.5 : 54.5, hy = Math.max(6, Y - 5);
      if (u) { h.ek += `<img class="yapi" src="img/${yapiImg(`ev${u.ev}${u.n % 4}`, ARKM)}.webp" alt="${EVAD[u.ev]}" style="left:${X}%;top:${Y}%;width:${[0, 21, 24, 26, 28][u.ev]}%;z-index:${Math.round(Y * 10)}">`; h.nokta.push([u.i === ARK.d.ben ? 'Evin' : u.ad, X, Y, hx, hy, () => u.i === ARK.d.ben ? arkEvim() : uyeKart(u.i), 'mini' + (u.i === ARK.d.ben ? ' benim' : '')]); }
      else h.nokta.push([p < 8 ? '<i>Boş arsa</i>' : '<i>Arkadaş çağır</i>', X, Y - 5, hx, hy, () => arkDavetEt(), 'mini bos']); }
    h.alt = arkAlt(false);
  }, bag: () => arkBagla(false)
};
HARITA.arkev = {
  ad: 'Arkadaşının evi', img: 0, boy: HARITA.ev.boy, giris: HARITA.ev.giris, yol: HARITA.ev.yol, engel: [], npc: [], canli: arkCanli, gitti: arkGitti,
  kur() { const h = HARITA.arkev, u = arkUye(ARK.ev), ben = u.i === ARK.d.ben, E = ben ? S.esya : u.esya; h.ad = `${u.ad}, evi`; h.img = TEMA[ben ? S.tema : u.tema][2]; h.g = null; h.engel = odaEngel(0, E); h.ek = esyaCiz(E); h.nokta = [['Dışarı çık', 50, 84, 50, 76, () => gez('ark')]]; h.alt = arkAlt(true); }, bag: () => arkBagla(true)
};

// ---------- giriş, kurma, davet ----------
async function arkadaslar() {
  if (!arkVar()) return arkKur(); arkBekle(); const h = await arkYukle(); if (!$('.bekle')) return; $$('.bekle').forEach(b => b.remove()); if (h) return arkHata(h);
  gez('ark', null, ARK.d.uyeler.length < 2 ? 'Kasaba senin. Şimdi arkadaşlarını çağır: alttaki Davet et düğmesine dokun.' : `Kasabada ${ARK.d.uyeler.length} kişi yaşıyor. Haftanın gözdeleri de sokakta.`);
}
const arkBekle = () => { const d = katman('<p style="text-align:center;font-weight:700">Kasabaya bağlanıyor…</p><button class="btn krem" data-kapat>Vazgeç</button>'); d.classList.add('bekle'); return d; };
function arkKur(kod = '') {
  const d = katman(`<h2 style="font-size:26px">Arkadaşlarla oyna</h2><p>Aynı kasabada 2 ile 8 kişi. Birbirinizi yürürken görür, misafirliğe gider, aynı kişinin peşine düşersiniz. Kendi kasaban olduğu gibi kalır.</p><label for="arkad"><b>Arkadaşların seni hangi adla görsün?</b></label><input id="arkad" maxlength="12" autocomplete="off" autocapitalize="words" value="${(S.kas.arkad || '').replace(/[^\p{L}\p{N} ]/gu, '')}">${kod ? '' : '<button class="btn" id="arkyeni">Yeni kasaba kur</button><p style="text-align:center;font-weight:700">ya da arkadaşının koduyla katıl</p>'}<label for="arkkod" ${kod ? '' : 'hidden'}><b>Kasaba kodu</b></label><input id="arkkod" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Kod" aria-label="Kasaba kodu" value="${kod}" style="letter-spacing:.2em;text-transform:uppercase"><button class="btn sari" id="arkkat">Kasabaya katıl</button><p id="arkh" class="eksi" role="alert" hidden></p><p style="font-size:14px" class="soluk">Sunucuda yalnız bu ad, karakterin, kıyafetin, evinin hali ve bu kasabada yaptıkların durur. Gerçek adını yazmak zorunda değilsin.</p><button class="btn krem" data-kapat>Vazgeç</button>`), q = $('#arkh', d);
  const de = m => { q.textContent = m; q.hidden = false; q.scrollIntoView({ block: 'nearest' }); }, git = async f => { const ad = $('#arkad', d).value.replace(/\s+/g, ' ').trim(); if (!/^[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû0-9 ]{2,12}$/.test(ad)) return de(ARKHATA.ad[1]); if (d.mesgul) return; d.mesgul = true; q.hidden = true; $$('.btn', d).forEach(b => b.disabled = true); const r = await f(ad), h = r.hata || arkAl(r); d.mesgul = false; $$('.btn', d).forEach(b => b.disabled = false); if (h) return de((ARKHATA[h] || ARKHATA.ag).join('. ')); S.kas.ark = { k: ARK.d.kod, a: String(r.anahtar).replace(/[^0-9a-f]/g, ''), u: ARK.d.ben }; S.kas.arkad = ad; kaydet(); if (!d.isConnected) return; d.remove(); arkDavetSil(); cal('buyuk'); gez('ark', null, `Kasabaya hoş geldin ${ad}. ${ARK.d.uyeler.length < 2 ? 'Kodun ' + ARK.d.kod + '. Arkadaşlarını Davet et düğmesinden çağır.' : `Burada ${ARK.d.uyeler.length} kişi yaşıyor.`}`); };
  bag('#arkyeni', () => git(ad => sunucu('kur', { p_ad: ad, p_kar: arkKar(), p_gor: arkGor() })), d); bag('#arkkat', () => { const k = $('#arkkod', d).value.trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(k)) return de(ARKHATA.yok[1]); git(ad => sunucu('katil', { p_kod: k, p_ad: ad, p_kar: arkKar(), p_gor: arkGor() })); }, d);
}
function arkDavetEt() {
  const l = `${GEZ_URL()}#kasaba=${ARK.d.kod}`, ben = ARK.d.ben, kurucu = ARK.d.uyeler[0].i === ben, d = katman(`<h2 style="font-size:26px">Arkadaşını çağır</h2><p>Oyunu açıp Arkadaşlar düğmesinden bu kodu yazsın:</p><p class="arkkod">${ARK.d.kod}</p><button class="btn" id="pay">Davet linki gönder</button><p class="soluk" style="font-weight:700">${ARK.d.uyeler.length} / 8 kişi. Kodu yalnız tanıdıklarına ver.</p>${ARK.d.uyeler.map(u => `<div class="sira" style="align-items:center">${minik(ID[u.kar])}<b style="flex:1">${u.ad}${u.i === ben ? ' (sen)' : ''}</b>${kurucu && u.i !== ben ? `<button class="btn kck krem" style="flex:none;width:auto;padding-inline:16px" data-cik="${u.i}">Çıkar</button>` : ''}</div>`).join('')}<button class="btn krem" id="arkay">Bu kasabadan ayrıl</button><button class="btn sari" data-kapat>Kapat</button>`);
  bag('#pay', async b => { try { if (navigator.share) return void await navigator.share({ title: 'Entrika', text: `Entrika'da aynı kasabada oynayalım. Kod: ${ARK.d.kod}`, url: l }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(l); b.textContent = 'Link kopyalandı'; } catch (e) { b.textContent = 'Kodu elle yolla'; } }, d);
  bag('[data-cik]', b => { const u = arkUye(b.dataset.cik); d.remove(); onay(`${u.ad} çıkarılsın mı?`, 'Evi ve puanları silinir. Kodu bildiği için yeniden katılabilir.', 'Çıkar', async () => { const r = await arkYap('cikar', u.i); r.hata ? arkHata(r.hata) : gez('ark', null, `${u.ad} kasabadan ayrıldı.`); }); }, d);
  bag('#arkay', () => { d.remove(); onay('Kasabadan ayrılıyor musun?', 'Buradaki evin, puanların ve dostlukların silinir. Kendi kasabana bir şey olmaz.', 'Ayrıl', async () => { const r = await arkYap('ayril'); if (r.hata && r.hata !== 'uye') return arkHata(r.hata); arkYolla('taz'); arkUnut(); gez('sokak', null, 'Arkadaş kasabasından ayrıldın.'); }); }, d);
}
// davet linki: oyun yoksa karakter seçilene kadar bekler
const DAVET = 'entrika-davet'; let arkDvt = null; const arkDavetSil = () => { arkDvt = null; try { localStorage.removeItem(DAVET); } catch (e) { } };
function arkBak() { const m = /^#kasaba=([A-Za-z0-9]{6})$/.exec(location.hash); try { if (m) { localStorage.setItem(DAVET, m[1].toUpperCase()); history.replaceState(null, '', location.pathname + location.search); } arkDvt = localStorage.getItem(DAVET); } catch (e) { arkDvt = m && m[1].toUpperCase(); } if (!/^[A-Z0-9]{6}$/.test(arkDvt || '')) arkDvt = null; if (m && S && !GEZ && ($('#hr') || $('#devam'))) arkDavetGoster(); }
function arkDavetGoster() { if (!WEB || !arkDvt || !S || GEZ) return; const k = arkDvt; arkDavetSil(); if (arkVar()) { if (S.kas.ark.k === k) return arkadaslar(); return onay('Başka bir kasabaya davetlisin', `Aynı anda bir arkadaş kasabasında yaşayabilirsin. ${k} kodlu kasabaya geçersen eskisinden ayrılırsın.`, 'Yeni kasabaya geç', async () => { const r = await sunucu('yap', { p_anahtar: S.kas.ark.a, p_tur: 'ayril' }); if (r.hata && r.hata !== 'uye') return arkHata(r.hata); arkUnut(); arkKur(k); }); } arkKur(k); }
addEventListener('hashchange', arkBak);

// ---------- laf, kart, ev ----------
function arkLaf() { const d = katman(`<h2 style="font-size:26px">Ne diyorsun?</h2><div class="laflar">${LAFLAR.map((l, i) => `<button data-l="${i}" class="${i > 15 ? 'emo' : ''}">${l}</button>`).join('')}</div><button class="btn krem" data-kapat>Vazgeç</button>`); bag('[data-l]', b => { d.remove(); if (performance.now() - (ARK.sonLaf || -9e9) < 1200) return; ARK.sonLaf = performance.now(); const i = +b.dataset.l; if (ARK.ctx) arkBalon(ARK.ctx.B.el, LAFLAR[i]); arkYolla('laf', { l: i }); if (!ARK.can.size) arkTost('Şu an kasabada senden başka kimse yok.'); }, d); }
const arkBugun = (t, f = () => true) => ARK.d.bugun.some(x => x.t === t && f(x)), dostAd = p => p >= 60 ? 'Kanka' : p >= 25 ? 'Sıkı dost' : p >= 8 ? 'Arkadaş' : 'Yeni tanışıyorsunuz';
const arkSure = s => s < 90 ? 'az önce' : s < 3600 ? `${Math.round(s / 60)} dakika önce` : s < 86400 ? `${Math.round(s / 3600)} saat önce` : `${Math.round(s / 86400)} gün önce`;
function uyeKart(i) {
  const u = arkUye(i); if (!u) return; const p = ARK.d.dost[i] || 0, z = arkBugun('ziyaret', x => x.kime === i), n = 3 - ARK.d.bugun.filter(x => x.t === 'hediye').length, c = ARK.can.get(i), s = c && c.y === arkYer() && S.yer === 'arkev';
  const d = katman(`<div class="sira" style="align-items:center">${minik(ID[u.kar])}<span style="flex:1"><h2 style="font-size:25px">${u.ad}</h2><small class="soluk" style="font-weight:700">${c ? 'Şu an kasabada' : 'Son görülme: ' + arkSure(u.son)}. ${EVAD[u.ev]}</small></span></div><div><b>${dostAd(p)}</b>${cubuk(Math.min(100, p / .6), 'var(--iyi)')}</div>${s ? '' : `<button class="btn" id="zi">Evine misafir ol<small>${z ? 'Bugün uğradın, yine de girebilirsin' : 'İkinize de 20 coin'}</small></button>`}<button class="btn sari" id="he" ${n < 1 ? 'disabled' : ''}>Hediye yolla<small>${n < 1 ? 'Bugünkü 3 hakkın bitti' : `Bugün ${n} hakkın var`}</small></button><button class="btn krem" id="fi" ${arkBugun('dedikodu') ? 'disabled' : ''}>Dedikodusunu çıkar<small>${arkBugun('dedikodu') ? 'Günde bir tane yeter' : '20 coin. Tutarsa yarışta 2 puan kaybeder'}</small></button><button class="btn krem" data-kapat>Kapat</button>`);
  bag('#zi', async () => { d.remove(); if (!z) { const r = await arkYap('ziyaret', i); if (r.hata && r.hata !== 'gunluk') return arkHata(r.hata); if (!r.hata) { S.coin += 20; kaydet(); cal('coin'); } } if (!arkUye(i) || !arkYer()) return; ARK.ev = i; gez('arkev', null, `${u.ad} seni buyur etti.${z ? '' : ' Misafirlik ikinize de 20 coin getirdi.'}`); }, d);
  bag('#he', () => { d.remove(); arkHediye(i); }, d); bag('#fi', () => { d.remove(); arkFisilda(i); }, d);
}
function arkHediye(i) {
  const u = arkUye(i), d = katman(`<h2 style="font-size:26px">${u.ad} için hediye</h2><p>Coin: <b>${S.coin}</b>. Çantandakiler bedava gider.</p><div class="sira">${[25, 50, 100].map(c => `<button class="btn kck sari" data-c="${c}" ${S.coin < c ? 'disabled' : ''}>${c} coin</button>`).join('')}</div><div class="hediyeler">${Object.entries(HEDIYE).filter(([k]) => k !== 'mg').sort((a, b) => (S.canta[b[0]] || 0) - (S.canta[a[0]] || 0) || a[1][1] - b[1][1]).map(([k, v]) => { const v_ = S.canta[k] > 0; return `<button class="sec" data-h="${k}" ${!v_ && v[1] > S.coin ? 'disabled' : ''}><i>${HI[k]}</i><b>${v[0]}</b><span class="fiyat">${v_ ? 'Çantanda' : `${COIN} ${v[1]}`}</span></button>`; }).join('')}</div><button class="btn krem" data-kapat>Vazgeç</button>`);
  const yolla = async (v, ode) => { if (d.mesgul) return; d.mesgul = true; const r = await arkYap('hediye', i, v); d.remove(); if (r.hata) return arkHata(r.hata); ode(); kaydet(); cal('iyi'); yenile(ARK.can.has(i) ? `Hediyen ${u.ad} için kapıya bırakıldı.` : `Hediyen yola çıktı. ${u.ad} kasabaya girince alacak.`); };
  bag('[data-c]', b => { const c = +b.dataset.c; yolla({ c }, () => S.coin -= c); }, d); bag('[data-h]', b => { const k = b.dataset.h; yolla({ e: k }, () => { if (S.canta[k] > 0) S.canta[k]--; else S.coin -= HEDIYE[k][1]; }); }, d);
}
function arkFisilda(i) {
  const u = arkUye(i), l = kar(FISILTI.map((_, k) => k)).slice(0, 3); if (S.coin < 20) return bilgiVer('Coin yetmiyor', 'Dedikodu bile bedava değil. 20 coin lazım.');
  secenek(`${u.ad} hakkında ne duydun?`, 'Laf ağır yayılır, önce fısıltı olur, birkaç saat sonra panoya düşer. Senin adın yazılmaz. Ama yalanlarsa ortaya çıkabilirsin, o zaman yarışta 3 puanın gider.', [...l.map(k => [FISILTI[k].replace('{ad}', u.ad), async () => { const r = await arkYap('dedikodu', i, { s: k }); if (r.hata) return arkHata(r.hata); S.coin -= 20; kaydet(); yenile('Laf ağızdan çıktı. Kulaktan kulağa yayılması birkaç saat sürer.'); }, 'krem']), ['Vazgeç', null, 'sari']]);
}
function arkEvim() {
  const u = arkBen(), f = EVFIYAT[u.ev + 1], d = katman(`<h2 style="font-size:26px">Evin</h2><p>${EVAD[u.ev]}. İçindeki eşyalar ve duvarlar kendi evindekiyle aynı, arkadaşların gelince onları görür.</p>${S.yer === 'arkev' && ARK.ev === u.i ? '' : '<button class="btn" id="gir">İçeri gir</button>'}${f ? `<button class="btn sari" id="buy" ${S.coin < f ? 'disabled' : ''}>${EVAD[u.ev + 1]} yap<small>${f} coin${S.coin < f ? ', şu an yetmiyor' : ''}</small></button>` : '<p><b>Kasabanın en büyük evi bu.</b></p>'}<button class="btn krem" data-kapat>Kapat</button>`);
  bag('#gir', () => { d.remove(); ARK.ev = u.i; gez('arkev', null, 'Evindesin. Gelen olursa burada görürsün.'); }, d); bag('#buy', async () => { if (d.mesgul) return; d.mesgul = true; const r = await arkYap('ev'); d.remove(); if (r.hata) return arkHata(r.hata); S.coin -= f; kaydet(); cal('buyuk'); yenile(`Evin artık ${EVAD[u.ev + 1].toLocaleLowerCase('tr')}. Bütün kasaba gördü.`); }, d);
}
async function arkTopla() { // sen yokken gelenler
  if (ARK.topla) return; ARK.topla = 1; const r = await arkYap('al'); ARK.topla = 0; if (r.hata) return; const l = (Array.isArray(r.sonuc.al) ? r.sonuc.al : []).filter(x => x && typeof x === 'object'), L = []; let c = 0;
  for (const x of l) { const n = sinir(Math.round(+x.c) || 0, 0, 300), u = arkUye(x.kim), a = u ? u.ad : 'Biri'; c += n; if (x.t === 'hediye') { if (Object.hasOwn(HEDIYE, x.e)) { S.canta[x.e] = (S.canta[x.e] || 0) + 1; L.push(`${a}: ${HEDIYE[x.e][0]}. Çantana koydun.`); } else L.push(`${a}: ${n} coin`); } else if (x.t === 'ziyaret') L.push(`${a} evine uğradı: ${n} coin`); else if (x.t === 'kazandi' && ID[x.npc]) L.push(`Yarışı kazandın! ${oz(ID[x.npc])} seni seçti: ${n} coin`); }
  S.coin += c; kaydet(); if (!L.length) return; cal('coin'); const s = $('.ust .hap:not(.gunhap)'); if (s) s.innerHTML = COIN + S.coin; if (l.length === 1 && l[0].t === 'ziyaret') return arkTost(L[0]); katman(`<h2 style="font-size:26px">Sana gelenler</h2>${L.map(x => `<p class="arksatir">${x}</p>`).join('')}<button class="btn" data-kapat>Teşekkürler</button>`);
}

// ---------- haftanın gözdeleri: aynı kişiye talip olma ----------
const talip = i => ID[arkBen().kar].g !== ID[i].g, arkSira = n => ARK.d.puan.filter(p => p.n === n).sort((a, b) => b.p - a.p), arkKalan = () => { const g = Math.round((Date.parse(ARK.d.hafta) + 7 * 864e5 - Date.parse(ARK.d.gun)) / 864e5); return g <= 1 ? 'Seçim bu gece' : `Seçime ${g} gün var`; };
const arkTablo = n => { const l = arkSira(n), e = Math.max(12, ...l.map(x => x.p)); return l.length ? l.map(x => { const u = arkUye(x.u); return `<div class="yarsat"><b>${x.u === ARK.d.ben ? 'Sen' : u.ad}</b><span class="cizgi"><i style="width:${x.p / e * 100}%;background:${arkRenk(u)}"></i></span><b>${x.p}</b></div>`; }).join('') : '<p class="soluk" style="font-weight:700;margin:0">Henüz kimse şansını denemedi.</p>'; };
function arkYaris() { const d = katman(`<h2 style="font-size:26px">Haftanın gözdeleri</h2><p>${arkKalan()}. Pazar gecesi her biri en çok puanı toplayanı seçer, kazanan 300 coin alır.</p>${ARK.d.gozde.filter(i => talip(i) || arkSira(i).length).map(i => `<div class="tkart"><div class="sira" style="align-items:center">${minik(ID[i])}<b style="flex:1;font:700 19px/1.1 var(--bas)">${ID[i].ad}</b><button class="btn kck" style="flex:none;width:auto;padding-inline:16px" data-g="${i}">${!talip(i) || arkBugun('gonul', x => x.npc === i) ? 'Dosya' : 'Konuş'}</button></div>${arkTablo(i)}</div>`).join('')}<button class="btn krem" data-kapat>Kapat</button>`); bag('[data-g]', b => { d.remove(); gozdeKart(b.dataset.g); }, d); }
function gozdeKart(i) {
  const c = ID[i], y = arkBugun('gonul', x => x.npc === i), h = c.hs.find(k => S.canta[k] > 0) || c.hs[0], v = S.canta[h] > 0, f = HEDIYE[h][1];
  const d = katman(`<div class="sira" style="align-items:center">${minik(c)}<span style="flex:1"><h2 style="font-size:25px">${c.ad}</h2><small class="soluk" style="font-weight:700">${c.is}. ${arkKalan()}</small></span></div><p>${c.bio}</p>${arkTablo(i)}${!talip(i) ? '<p><b>Seninle arkadaş. Bu yarışta tarafsız kalman yeter.</b></p>' : y ? '<p><b>Bugün konuştunuz. Yarın yeniden dene.</b></p>' : `<button class="btn" id="ko">Gönlünü çalmaya git<small>Günde bir kez</small></button><button class="btn sari" id="koh" ${!v && S.coin < f ? 'disabled' : ''}>${HEDIYE[h][0]} götür<small>${v ? 'Çantanda var' : `${f} coin`}. 3 puan fazladan</small></button>`}<button class="btn krem" data-kapat>Kapat</button>`);
  bag('#ko', () => { d.remove(); gonulCal(c, null); }, d); bag('#koh', () => { d.remove(); gonulCal(c, h); }, d);
}
async function gonulCal(c, hd) {
  const yeni = !ARK.d.puan.some(p => p.n === c.id && p.u === ARK.d.ben), bas = ARK.ctx && ARK.ctx.t0 === tur ? ARK.ctx.B.p : null, sn = sahneKur(c, 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); let p = 0;
  await sn.de(null, soz('sahnekasaba', c, {}, YAZILAR.sahne.kasaba)); if (!sn.canli()) return; if (hd) { p += 3; await sn.de(1, `${HEDIYE[hd][0]} mi bu? Nereden bildin?`, 1); if (!sn.canli()) return; }
  for (let i = 0; i < 3; i++) {
    let u; if (!i) u = birim(yeni ? 'tan' : 'yine', c); else { const k = cek('konu', KONU), a = kar(k.slice(1).filter(x => !x[2])), s = a.find(x => c.sev.includes(x[1])); u = [doldur(k[0], c), kar((s ? [s, ...a.filter(x => x !== s)] : a).slice(0, 3)).map(x => [doldur(x[0], c), x[1]])]; }
    const o = await sn.sor(u[0], u[1]); if (!sn.canli()) return; const iyi = c.sev.includes(o[1]), ko = c.gic.includes(o[1]); p += iyi ? 3 : ko ? 0 : 1; await sn.de(1, tepki(o[1], iyi ? 'i' : ko ? 'k' : 'n'), iyi ? 1 : ko ? 2 : 0); if (!sn.canli()) return;
  }
  const r = await arkYap('gonul', null, { npc: c.id, p }); if (!sn.canli()) return; if (r.hata) { gez(ARK.d ? 'ark' : 'sokak', bas); return arkHata(r.hata); } if (hd) { if (S.canta[hd] > 0) S.canta[hd]--; else S.coin -= HEDIYE[hd][1]; } kaydet();
  const l = arkSira(c.id), k = l.findIndex(x => x.u === ARK.d.ben), o = l[0] && arkUye(l[0].u); cal(p > 6 ? 'iyi' : 'tik'); gez('ark', bas, `${oz(c)} ${p > 7 ? 'senden çok etkilendi' : p > 3 ? 'gülümsedi' : 'pek ısınamadı'}. ${p} puan aldın. ${k === 0 ? l.length > 1 ? 'Şu an öndesin.' : 'Şimdilik rakibin yok.' : l[0].p === l[k].p ? `${o.ad} ile başa baş gidiyorsunuz.` : `Önde ${o.ad} var, aranızda ${l[0].p - l[k].p} puan.`}`);
}

// ---------- pano ----------
const arkSonOlay = () => (S.kas.ark && S.kas.ark.o) || 0, arkYeniOlay = () => ARK.d ? Math.min(9, ARK.d.olay.filter(o => o.i > arkSonOlay() && o.kim !== ARK.d.ben && arkSatir(o)).length) : 0;
function arkSatir(o) {
  const a = i => i === ARK.d.ben ? 'Sen' : (arkUye(i) || {}).ad, ben = i => i === ARK.d.ben, k = a(o.kim), m = o.kime && (ben(o.kime) ? 'sana' : a(o.kime)); switch (o.t) {
    case 'katildi': return ben(o.kim) ? 'Kasabaya taşındın.' : `${k} kasabaya taşındı.`;
    case 'hediye': return ben(o.kim) ? `${m} için bir hediye yolladın.` : ben(o.kime) ? `${k} sana bir hediye yolladı.` : `${k}, ${m} için hediye yolladı.`;
    case 'ziyaret': return ben(o.kim) ? `Misafirliğe gittin: ${m}.` : ben(o.kime) ? `${k} sana misafirliğe geldi.` : `${k} misafirlikteydi: ${m}.`;
    case 'ev': return ben(o.kim) ? `Evini büyüttün: ${EVAD[o.sv]}.` : `${k} evini büyüttü: ${EVAD[o.sv]}.`;
    case 'gonul': return o.npc ? ben(o.kim) ? `${ID[o.npc].ad} ile konuştun.` : `${k}, ${ID[o.npc].ad} ile uzun uzun konuşurken görüldü.` : '';
    case 'kazandi': return o.npc && o.kime ? `Haftanın sonucu: ${ID[o.npc].ad} ${ben(o.kime) ? 'seni seçti!' : `ile ${a(o.kime)} artık el ele geziyor.`}` : '';
    case 'dedikodu': { const b = o.kime && arkUye(o.kime); if (b && o.z < ARKYAY * (ben(o.kime) ? 1 : 3) && !ben(o.kim) && !o.acik) return ben(o.kime) ? '' : 'Kasabada bir fısıltı dolaşıyor. Kimin hakkında, henüz belli değil.'; return b ? `${FISILTI[o.s].replace('{ad}', b.ad)} <small>${o.acik && o.kim ? `Yalan çıktı. Bunu uyduran: ${ben(o.kim) ? 'sen' : k}.` : o.son ? 'Yalanlandı ama kimse inanmadı.' : ben(o.kim) ? 'Bunu sen çıkardın, kimse bilmiyor.' : 'Kaynak: bir komşu.'}</small>` : ''; } } return '';
}
function arkPano() {
  const l = ARK.d.olay.map(o => [o, arkSatir(o)]).filter(x => x[1]), yeni = arkSonOlay(), d = katman(`<h2 style="font-size:26px">Kasaba panosu</h2>${l.map(([o, t]) => `<div class="arksatir ${o.i > yeni && o.kim !== ARK.d.ben ? 'yeni' : ''}"><p>${t}</p><small class="soluk">${arkSure(o.z)}</small>${o.t === 'dedikodu' && o.kime === ARK.d.ben && !o.son ? `<button class="btn kck" data-ya="${o.i}">Yalanla</button>` : ''}</div>`).join('') || '<p>Henüz haber yok. İlk olayı sen çıkar.</p>'}<button class="btn krem" data-kapat>Kapat</button>`);
  if (l[0] && S.kas.ark) { S.kas.ark.o = Math.max(yeni, l[0][0].i); kaydet(); const r = $('#arkpano .rozet'); r && r.remove(); }
  bag('[data-ya]', async b => { b.disabled = true; const r = await arkYap('yalanla', null, { o: +b.dataset.ya }); d.remove(); if (r.hata) return arkHata(r.hata); const o = ARK.d.olay.find(x => x.i === +b.dataset.ya), u = o && arkUye(o.kim); r.sonuc.acik ? (cal('iyi'), bilgiVer('Yalan ortaya çıktı', `Lafı çıkaran ${u ? u.ad : 'komşu'} idi. Kaybettiğin 2 puan geri geldi, onun 3 puanı gitti.`)) : bilgiVer('Kimse inanmadı', 'Ne kadar anlatsan o kadar gülüyorlar. Zamanla unutulur.'); }, d);
}
// ---------- isimsiz sayaç: her cihaz bir işi günde bir kez "bir kişi daha" diye bildirir; ad, kayıt ya da kimlik gitmez ----------
const SAYAN = 'entrika-say', sayGun = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date()), sayVar = () => AYAR.say !== false && !GEZ && (window.SAYDENE || (location.hostname === 'berkeszr.github.io' && !navigator.webdriver));
let SAY = null, sayDur = 0; const sayYolda = new Set(); try { SAY = JSON.parse(localStorage.getItem(SAYAN)); } catch (e) { } if (!SAY || typeof SAY !== 'object' || !SAY.g) SAY = { ilk: S ? 'eski' : '', g: {} };
async function say(...ne) {
  try {
    if (!sayVar() || navigator.onLine === false || Date.now() < sayDur) return; const b = sayGun(); ne = ne.filter(x => SAY.g[x] !== b && !sayYolda.has(x)); if (!ne.length) return; ne.forEach(x => sayYolda.add(x));
    const r = await sunucu('say', { p_ne: ne }); ne.forEach(x => sayYolda.delete(x)); if (!r.ok) { sayDur = Date.now() + 60000; return; } ne.forEach(x => SAY.g[x] = b); if (ne.includes('yeni')) SAY.ilk = b; try { localStorage.setItem(SAYAN, JSON.stringify(SAY)); } catch (e) { }
  } catch (e) { }
}
function sayGel() { if (!S) return; const f = /^\d/.test(SAY.ilk) ? Math.round((Date.parse(sayGun()) - Date.parse(SAY.ilk)) / 864e5) : -1; say('oyuncu', ...(SAY.ilk ? [] : ['yeni']), ...(f === 1 ? ['d1'] : f === 7 ? ['d7'] : [])); }
// ---------- sokakta karşılaşma ----------
async function karsilas(c) {
  const r = rel(c.id), e = eskisi(c.id), yer = S.yer, geri = m => gez(yer, null, m);
  if (evde(r)) return secenek(ilk(c), 'Evde, keyfi yerinde görünüyor.', [['Birlikte vakit geçir', () => r.vakit === S.gun ? bilgiVer('Bugün zaten birlikteydiniz', 'Biraz da özlesin.') : S.enerji < 20 ? yorgun() : hafta(r)], ['Sarıl', () => { if (r.sarGun === S.gun) return bilgiVer('Sıkı sıkı', 'Bugün üçüncü sarılma. Yine de güzel.'); r.sarGun = S.gun; r.ara = 0; oyna(r, 1); cal('iyi'); gez('ev', null, `${ilk(c)} başını omzuna koydu. Bağınız ${r.bag}.`); }, 'sari'], ['Kapat', null, 'krem']]);
  if (S.konusulan.includes(c.id)) return bilgiVer(tamAd(c), soz('bugun', c)); S.konusulan.push(c.id);
  if (!r && akraba(ID[S.ben], c)) return aileSohbet(c); if (!r && evliMi(c.id)) return evliSohbet(c, evliMi(c.id));
  const sn = sahneKur(c, yer === 'ofis' ? 2 : 9, false), { de, sor } = sn; $('#ay').addEventListener('click', () => ayarlar(true));
  if (r) { const kus = r.ara > 2; if (kus) await de(1, soz('ozlem', c), 2); else await de(null, soz('sahne' + yer, c, {}, sahneYeri(yer))); if (!sn.canli()) return; const u = kus ? [soz('ozlemSor', c), kar([...YAZILAR.ozlemCvp]).slice(0, 3)] : birim(birlikte(r) ? 'sevgili' : 'flort', c), o = await sor(u[0], u[1]); if (!sn.canli()) return; const d = c.gic.includes(o[1]) ? -2 : c.sev.includes(o[1]) ? 4 : 2; oyna(r, d); r.ara = 0; artiYaz(d); await de(1, tepki(o[1], d > 3 ? 'i' : d < 0 ? 'k' : 'n'), d > 0 ? 1 : 2); return sn.canli() && geri(soz('yuruSon', c)); }
  if (e) {
    await de(1, soz(e.t === 'kotu' ? 'eskiKotu' : 'eskiIyi', c), e.t === 'kotu' ? 2 : 0);
    const o = await sor('Ne diyeceksin?', [[soz('eskiOzur', c), 'D'], [soz('eskiKahve', c), 'R'], ['İyi günler.', '', 0, 0, 'Uzaklaş']], 0); if (!o[1]) return geri('Yürüyüp gittin. Arkana bakmadın. Neredeyse.');
    if (o[1] === 'D') { e.t = 'iyi'; await de(1, soz('eskiBaris', c), 1); return geri(`${ilk(c)} ile barıştın. Arkadaşları da seni affedebilir.`); }
    if (e.t !== 'kotu' && Math.random() < .55 && S.rehber.length < rehEn()) { S.gecmis = S.gecmis.filter(x => x !== e); yeniRel(c.id, 30); await de(1, soz('eskiEvet', c), 1); return geri(`${ilk(c)} yeniden rehberinde.`); } await de(1, soz('eskiHayir', c), 2); return geri('Bazı kapılar kapanınca kilitleniyor.');
  }
  const dost = S.rehber.filter(x => arkadas(x.id, c.id))[0]; if (dost) {
    const D = ID[dost.id]; await de(1, soz('dost', c, { d: ilk(D) }), 0); if (!sn.canli()) return; if (tanis(c.id)) await de(1, `Ben ${oz(c)} bu arada.`, 1);
    const o = await sor(soz('dostSor', c), [[`${ilk(D)} en çok nereleri sever?`, 'N', 'yer'], [`Hakkımda ne diyor?`, 'D', 'laf'], ...(uyar(ID[S.ben], c) && S.rehber.length < rehEn() ? [['Sen daha ilginç görünüyorsun.', 'F', 'flort']] : [])]);
    if (o[2] === 'yer') { S.bilgi[D.id] = 1; await de(1, `${D.mk.map(x => MEKAN[x][0]).join(', ')}. Benden duymadın.`, 1); return geri(`${ilk(D)} hakkında yeni bir şey öğrendin. Dosyasına işlendi.`); }
    if (o[2] === 'laf') { const v = deger(dost); await de(1, dost.yalan.length ? 'Anlattıklarının bazıları tutmuyormuş. Dikkatli ol.' : v > 60 ? 'Telefonuna bakıp gülümsüyor. Ben söylemedim.' : v > 30 ? 'Kararsız. Ama umudu var.' : 'Pek bir şey demiyor. Bu da bir cevap.', 0); return geri(`${ilk(D)} için kıvılcım şu an ${v}.`); }
    const kab = Math.random() < .4; await de(1, kab ? 'Bu çok yanlış. Numaram burada.' : `${ilk(D)} benim arkadaşım. Bunu duyacak.`, kab ? 1 : 2); if (kab) yeniRel(c.id, 25); else lafYola(D.id, -8, `${ilk(c)} sonunda ${ilk(D)} ile konuşmuş. Aranız 8 puan soğudu.`); return geri(kab ? `${ilk(c)} rehberine girdi. ${ilk(D)} duyarsa kıyamet kopar.` : `${ilk(D)} bunu birkaç gün içinde duyar. O zamana kadar gönlünü al.`);
  }
  return tanisma(c, 0, sn);
}
const sahneYeri = y => YAZILAR.sahne[y[0] === 'm' && /\d/.test(y) ? 'kasaba' : y] || YAZILAR.sahne.sokak;
async function tanisma(c, art, sn) { // önce tanışılır, isim öğrenilir; numara ayrı bir adımdır
  const yer = S.yer, geri = m => gez(yer, null, m); if (!sn) { sn = sahneKur(c, 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); await sn.de(null, soz('sahnepark', c, {}, YAZILAR.sahne.park)); } else await sn.de(null, soz('sahne' + yer, c, {}, sahneYeri(yer))); if (!sn.canli()) return; const { de, sor } = sn;
  const eskiT = taniyor(c.id), ben = ID[S.ben], uyg = uyar(ben, c), uy = uyg && S.rehber.length < rehEn(); let iyi = 0;
  if (eskiT) { const u = birim('yine', c), o = await sor(u[0], u[1]); if (!sn.canli()) return; iyi = c.sev.includes(o[1]) ? 1 : 0; const k = c.gic.includes(o[1]); await de(1, tepki(o[1], iyi ? 'i' : k ? 'k' : 'n'), iyi ? 1 : k ? 2 : 0); if (!sn.canli()) return; }
  else {
    await de(1, c.soz, 0); const u = birim('tan', c), o = await sor(u[0], u[1]); if (!sn.canli()) return;
    if (c.gic.includes(o[1])) { await de(1, tepki(o[1], 'k'), 2); return geri(soz('gitti', c)); } iyi = c.sev.includes(o[1]) ? 1 : 0;
    await de(1, `${tepki(o[1], iyi ? 'i' : 'n')} ${soz('ad', c)}`, 1); if (!sn.canli()) return; tanis(c.id); cal('iyi'); kaydet(); await de('ben', soz('ben', c)); if (!sn.canli()) return; const is = YAZILAR.is[c.kat]; await de(1, is ? soz('is' + c.kat, c, {}, is) : `${c.is} olarak çalışıyorum, genelde buralardayım.`, 0); if (!sn.canli()) return;
  }
  const o = await sor(soz(uyg ? 'devam' : 'devamDost', c), [...(uy ? [[soz('num', c), 'F', 1]] : []), [soz('sor', c), 'N', 2], [soz('kac', c), '', 0, 0, 'Uzaklaş']]); if (!sn.canli()) return;
  if (!o[2]) return geri(soz('sonAd', c, { o: c.ad })); if (o[2] === 2) { S.bilgi[c.id] = 1; await de(1, soz('anlat', c), 1); return geri(`${oz(c)} hakkında yeni şeyler öğrendin. Sevdiği yerler dosyasına işlendi.`); }
  if (iyi || c.sev.includes('F') || Math.random() < (esyaVar('kopek') ? .8 : .6)) { yeniRel(c.id, (iyi ? 20 : 14) + art); await de(1, soz('evet', c), 1); return geri(`${c.ad} numarasını verdi. Kıvılcım ${rel(c.id).puan} ile başlıyor.`); }
  await de(1, soz('hayir', c), 0); geri(`${oz(c)} numarasını vermedi ama kapıyı da kapatmadı.`);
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
  ekran(`<div class="ust"><button class="yuvar" id="g" aria-label="Geri dön">${IK.geri}</button><h2 style="font-size:23px">Sevgililik teklifi</h2><div class="bos"></div><span class="hap">${COIN}${kal}</span></div><div class="kaydir" id="hz" style="flex:1;padding:0 14px 118px;display:grid;gap:10px;align-content:start"><button class="sec" id="ds">${minik(c)}<span><b>${tamAd(c)}</b><small>Kıvılcım ${r.puan}, eşik ${esik(c)}${r.yalan.length ? `. ${r.yalan.length} yalan içini kemiriyor` : ''}</small><small style="color:var(--ates2)">Dosyayı tekrar oku</small></span></button>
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
  const c = ID[r.id], sn = sahneKur(c, evde(r) ? evBg() : 7, false), { de, sor, yuz } = sn; $('#ay').addEventListener('click', () => ayarlar(true)); r.vakit = S.gun; r.ara = 0; yor(20);
  if (r.olay.length >= OLAY.length) r.olay = []; const i = sec(OLAY.map((_, i) => i).filter(i => !r.olay.includes(i))), O = OLAY[i], yk = r.yalan.length && Math.random() < .25; let d;
  if (yk) { const y = r.yalan[0]; await de(null, `${ilk(c)} elinde telefonla karşına oturdu.`, 2); const o = await sor(`İlk günlerde ${y} söylemiştin. Doğru değilmiş. Neden?`, [['Seni kaybetmekten korktum. Özür dilerim.', 'D', -4], ['Yanlış anlamışsın.', 'Y', -16]]); await de('ben', o[0]); d = o[2]; r.yalan.shift(); }
  else { const o = await sor(doldur(O[0], c), O.slice(1).filter(x => x[3] <= S.coin).map(x => [doldur(x[0], c) + (x[3] ? ` (${x[3]} coin)` : ''), x[1], x[2], x[3]]), 0); d = o[2] + (c.sev.includes(o[1]) ? 4 : c.gic.includes(o[1]) ? -5 : 0); S.coin -= o[3]; if (o[1] === 'Y') { if (Math.random() < c.sez * .1) d = -12; else r.yalan.push('o gece doğruyu anlattığını'); } r.olay.push(i); }
  if (!sn.canli()) return; if (d > 0) d += vakitBonus(); oyna(r, d); r.hafta++; kaydet(); artiYaz(d); cal(d > 0 ? 'iyi' : 'kotu'); yuz(d > 0 ? 1 : 2, d > 0 ? 'zip' : 'sars');
  await de(1, d > 6 ? 'Seninle her şey daha kolay.' : d > 0 ? 'İyi ki varsın.' : d > -6 ? 'Hm. Neyse, boş ver.' : 'Bunu unutmayacağım.'); if (!sn.canli()) return;
  if (r.bag <= 0) { await de(1, 'Çok denedim. Artık yapamıyorum.', 2); await de(null, 'Kapı usulca kapandı.'); kapat(r.id, 'Seni terk etti', 'kotu'); return ev(`${ilk(c)} gitti. Rafta iki fincan kaldı. Zaman geçecek, sonra sıradaki date gelecek.`); }
  ev(`Bağınız ${r.bag}. ${r.asama === 'sevgili' ? (tasinir(r) ? 'Telefondan birlikte yaşamayı teklif edebilirsin.' : 'Birlikte yaşamak için 75 bağ ve en az 5 gün sevgililik gerekiyor.') : r.asama === 'evli' ? 'Evlilik emek ister, bugün emek verdin.' : evlenir(r) ? 'Evlilik teklifi zamanı gelmiş olabilir.' : 'Evlilik için 95 bağ ve aynı evde en az 7 gün gerekiyor.'}`);
}

// ---------- entrikalar: her sabah birinin çıkma ihtimali var ----------
const herkes = f => S.rehber.filter(f || (() => true));
const ENT = {
  santaj: { mesaj: 1, kur() { const r = sec(herkes(x => x.yalan.length)); if (!r) return; return { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)) }; }, ok: x => rel(x.r) && rel(x.r).yalan.length,
    async oyna(x, { de, sor }) { const r = rel(x.r), R = ID[x.r]; await de(1, `${ilk(R)} arkadaşım. Ona söylediğin yalanı biliyorum.`, 2); const o = await sor('Seksen coin, ben de unutayım. Yoksa bu akşam anlatırım.', [['Al, 80 coin. Bu burada kapansın.', '', 'ode', 0, 'Öde'], ['Anlat. Umurumda değil.', 'C', 'anlat'], ['Gerek yok, önce ben itiraf edeceğim.', 'D', 'itiraf']].filter(y => y[2] !== 'ode' || S.coin >= 80)); const y = r.yalan.shift(); if (o[2] === 'ode') { S.coin -= 80; await de(1, 'Akıllıca. Ben seni hiç görmedim.', 0); return 'Sustu. Şimdilik. 80 coin gitti.'; } if (o[2] === 'anlat') { oyna(r, -14); return `${ilk(R)} öğrendi: ${y} söylemiştin ama doğru değildi. 14 puan kaybettin.`; } const d = R.sev.includes('D') ? 4 : -4; oyna(r, d); await de(1, 'Vay. Bunu beklemiyordum. Peki.', 0); return `${ilk(R)} itirafını dinledi. ${d > 0 ? 'Cesaretine saygı duydu.' : 'Biraz kırıldı ama kaldı.'}`; } },
  eski: { mesaj: 1, kur() { const e = sec(S.gecmis.filter(x => x.t !== 'kotu' && x.d > 0 && !mesgul(x.id))); return e && { r: e.id, f: e.id }; }, ok: x => eskisi(x.r) && !rel(x.r) && !mesgul(x.r),
    async oyna(x, { de, sor }) { const sv = sevgili(), E = ID[x.r]; await de(1, 'Bunu yazmamam lazım ama. Seni unutamadım.', 0); const o = await sor('Bir şans daha versek?', [['Buluşalım.', 'R', 1], ['O sayfa kapandı. Kendine iyi bak.', 'D', 0], ...(sv ? [[`Mesajı ${ilk(ID[sv.id])} ile paylaş`, 'N', 2]] : [])].filter(y => y[2] !== 1 || S.rehber.length < rehEn())); if (o[2] === 1) { S.gecmis = S.gecmis.filter(y => y.id !== x.r); yeniRel(x.r, 42); await de(1, 'Bu sefer farklı olacak. Olacak, değil mi?', 1); return `${ilk(E)} geri döndü. Kıvılcım 42.${sv ? ` ${ilk(ID[sv.id])} bilmiyor.` : ''}`; } if (o[2] === 2) { oyna(sv, 6); return `${ilk(ID[sv.id])} güvenine teşekkür etti. Bağ 6 arttı.`; } await de(1, 'Anladım. Yine de yazdığıma pişman değilim.', 0); return 'Bazı mesajlar cevapla biter.'; } },
  sadakat: { kur() { const sv = sevgili(); if (!sv || S.rehber.length >= rehEn()) return; const f = GRUBU[sv.id].u.filter(x => !rel(x) && !eskisi(x) && uyar(ID[S.ben], ID[x])); return f.length ? { r: sv.id, f: sec(f) } : null; }, ok: x => birlikte(rel(x.r)),
    async oyna(x, { de, sor }) { const sv = rel(x.r), R = ID[x.r], F = ID[x.f]; await de(null, `${tamAd(F)} kapında. ${ilk(R)} ile aynı çevreden.`); await de(1, `${ilk(R)} seni hak etmiyor. Bunu söylemeden duramadım.`, 1); const o = await sor('Bir kahve içsek, kimse bilmese?', [[`${ilk(R)} ile mutluyum. Git lütfen.`, 'D', 0], ['Bir kahveden bir şey olmaz.', 'F', 1], [`Bunu ${ilk(R)} ile konuşacağım.`, 'N', 2]]); if (!o[2]) { const t = Math.random() < .5; if (t) oyna(sv, 7); await de(1, t ? 'Geçtin. Bu bir testti, beni o gönderdi.' : 'Peki. Bu konuşma olmadı.', t ? 1 : 2); return t ? `${ilk(R)} seni denemiş. Bağ 7 arttı ama bu normal mi?` : 'Kapıyı kapattın.'; } if (o[2] === 1) { yeniRel(F.id, 35); soylenti(x.r, F.id, 14); await de(1, 'Aramızda kalacak. Söz.', 1); return `${ilk(F)} rehberine girdi. Bu sır pahalıya patlayabilir.`; } oyna(sv, 4); await de(1, 'Yapma. Lütfen.', 2); return `${ilk(R)} öfkelendi ama sana değil. Bağ 4 arttı.`; } },
  kesisme: { kur() { const l = herkes(x => !birlikte(x) && x.date > 0); for (const a of l) for (const b of l) if (a !== b && arkadas(a.id, b.id)) return { r: a.id, f: b.id }; }, ok: x => rel(x.r) && rel(x.f),
    async oyna(x, sn) { const { de, sor } = sn, A = rel(x.r), B = rel(x.f), a = ID[x.r], b = ID[x.f]; await de(null, `Kapı çaldı. ${ilk(b)} yalnız gelmemiş, yanında ${ilk(a)} var.`); await de(1, `Dün kahve içtik. İkimiz de aynı kişiden bahsediyormuşuz. Komik, değil mi?`, 2); sn.degis(a); const o = await sor('Bir açıklaman vardır umarım.', [[`${ilk(a)}, ben seni seçiyorum.`, 'R', 'a'], [`${ilk(b)}, ben seni seçiyorum.`, 'R', 'b'], ['Kimseye söz vermemiştim. İkinizi de seviyorum.', 'D', 'd'], ['Kardeş kardeş paylaşsanız?', 'K', 'k']]); if (o[2] === 'a') { oyna(A, 8); kapat(b.id, 'Arkadaşını seçtin', 'kotu'); await de(1, 'Arkadaşımı kaybettim galiba. Umarım değersin.', 0); return `${ilk(b)} gitti. ${ilk(a)} kaldı.`; } if (o[2] === 'b') { oyna(B, 8); kapat(a.id, 'Arkadaşını seçtin', 'kotu'); sn.degis(b); await de(1, 'Umarım pişman olmam.', 0); return `${ilk(a)} gitti. ${ilk(b)} kaldı.`; } const k = o[2] === 'k'; for (const [q, c] of [[A, a], [B, b]]) { if (k ? !c.sev.includes('K') : !c.sev.includes('D')) q.puan -= k ? 40 : 18; if (q.puan <= 0) kapat(c.id, 'İkili oynadığını öğrendi', 'kotu'); } await de(1, k ? 'Bu şaka değildi.' : 'En azından yüzümüze söyledin.', 2); return [a, b].map(c => rel(c.id) ? `${ilk(c)} kalıyor, kıvılcım ${rel(c.id).puan}.` : `${ilk(c)} gitti.`).join(' '); } },
  iftira: { kur() { const e = sec(S.gecmis.filter(x => x.t === 'kotu')), r = sec(herkes()); return e && r && { r: r.id, f: e.id }; }, ok: x => rel(x.r),
    async oyna(x, sn) { const { de, sor } = sn, r = rel(x.r), R = ID[x.r], F = ID[x.f]; sn.degis(R); await de(1, 'Anonim bir hesap bana seninle ilgili şeyler yazmış. Uzun uzun.', 2); const o = await sor('Bunları kim yazmış olabilir?', [[`${tamAd(F)} olabilir. Kötü ayrıldık, hata bendeydi.`, 'D', 'd'], ['Hiçbir fikrim yok. Bana inan.', 'N', 'n'], ['Hesabı bulup hesabını soracağım.', 'C', 'c']]); if (o[2] === 'd') { oyna(r, 5); await de(1, 'Tahmin etmiştim. Söylemen iyi oldu.', 0); return `${ilk(F)} itiraf etti, hesabı kapattı. ${ilk(R)} sana biraz daha güveniyor.`; } if (o[2] === 'n') { oyna(r, -5); await de(1, 'Peki. İnanmaya çalışacağım.', 0); return `Hesabın sahibi ${tamAd(F)} çıktı. ${ilk(R)} bunu kendi buldu, keşke sen söyleseydin.`; } sn.degis(F); await de(1, 'Evet, bendim. Beni nasıl bıraktığını hatırlıyor musun?', 2); const p = await sor('Şimdi ne yapacaksın?', [['Özür dilerim. Gerçekten.', 'D', 1], ['Bir daha yapma, yoksa ben de konuşurum.', 'A', 0]]); const e = eskisi(x.f); if (p[2]) { if (e) e.t = 'notr'; await de(1, 'Bu kadarı yeterdi zaten.', 0); return `${ilk(F)} ile aranız düzeldi.`; } oyna(r, -3); await de(1, 'Konuş. Benim kaybedecek bir şeyim yok.', 2); return 'Savaş sürüyor. Dedikodular da.'; } },
  sir: { kur() { const r = sec(herkes(x => x.date > 1 || birlikte(x))); return r && { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)), s: rnd(SIR.length) }; }, ok: x => rel(x.r),
    async oyna(x, sn) { const { de, sor } = sn, r = rel(x.r), R = ID[x.r]; await de(1, `Bilmen gereken bir şey var. ${ilk(R)} ${SIR[x.s]}.`, 0); const o = await sor('Benden duyduğunu söyleme.', [['Hemen gidip soracağım.', 'C', 'c'], ['Kendi anlatana kadar bekleyeceğim.', 'N', 'n'], ['Bana neden anlatıyorsun?', 'Z', 'z']]); if (o[2] === 'z') { S.bilgi[x.r] = 1; await de(1, 'Çünkü ikinizi de seviyorum. Bir de, sürpriz yapacaksan sevdiği yerleri söyleyeyim.', 1); return `${ilk(R)} şuraları seviyor: ${R.mk.map(y => MEKAN[y][0]).join(', ')}.`; } sn.degis(R); if (o[2] === 'c') { const d = R.sev.includes('D') || R.sev.includes('C') ? 5 : -7; oyna(r, d); await de(1, d > 0 ? 'Doğru. Nasıl söyleyeceğimi bilemedim. İyi ki sordun.' : 'Arkamdan mı araştırıyorsun beni?', d > 0 ? 0 : 2); return d > 0 ? `Konuşunca hafiflediniz. ${d} puan geldi.` : 'Hesap sormuş gibi oldun. 7 puan gitti.'; } oyna(r, 6); await de(1, `Sana bir şey anlatmam lazım. ${SIR[x.s].replace('almış', 'aldım').replace('atmış', 'attım').replace('varmış', 'var').replace('mesajlaşıyormuş', 'mesajlaşıyorum').replace('düşünüyormuş', 'düşünüyorum').replace('eski sevgilisiyle', 'eski sevgilimle').replace('işinden', 'işimden')}. Bilmeni istedim.`, 0); return `${ilk(R)} kendisi anlattı. Beklemen 6 puan kazandırdı.`; } },
  parti: { mesaj: 1, kur() { const r = sec(herkes()); return r && { r: r.id, f: sec(GRUBU[r.id].u.filter(x => x !== r.id && x !== S.ben)) }; }, ok: x => rel(x.r),
    async oyna(x, { de, sor }) { const r = rel(x.r), R = ID[x.r], g = GRUBU[x.r]; await de(1, `Bu akşam ${g.ad} toplanıyor. ${ilk(R)} de geliyor. Sen de gel, seni merak ediyoruz.`, 1); const o = await sor('Eli boş gelme ama.', [['Gelirim, içecekler benden. (40 coin)', 'N', 1], ['Gelirim ve herkesi kendime hayran bırakırım.', 'A', 2], ['Bu akşam olmaz, başka zaman.', 'D', 0]].filter(y => y[2] !== 1 || S.coin >= 40)); if (!o[2]) return `${ilk(R)} biraz bozuldu ama anladı.`; S.bilgi[x.r] = 1; if (o[2] === 1) { S.coin -= 40; oyna(r, 7); S.gecmis.filter(y => arkadas(y.id, x.r) && y.t === 'kotu').forEach(y => y.t = 'notr'); await de(1, `Seni sevdik. ${ilk(R)} şanslı.`, 1); return `${g.ad} seni sevdi. ${ilk(R)} ile 7 puan kazandın, sevdiği yerleri öğrendin.`; } const d = R.sev.includes('A') ? 6 : R.gic.includes('A') ? -6 : 1; oyna(r, d); return d > 1 ? `${ilk(R)} seninle gurur duydu. ${d} puan.` : `Gecenin sonunda herkes senden konuşuyordu, pek iyi anlamda değil. ${d} puan.`; } }
};
async function yakalandi(x) {
  const r = rel(x.id), D = ID[x.diger]; S.soy = null; if (!birlikte(r)) return ev(); const c = ID[x.id], sn = sahneKur(c, evde(r) ? evBg() : 7, false), { de, sor } = sn;
  await de(null, `${ilk(c)} ayakta bekliyor. Telefonunda bir fotoğraf var: sen ve ${tamAd(D)}.`, 2); if (arkadas(x.id, x.diger)) await de(1, `${ilk(D)} benim arkadaşım. Arkadaşım!`, 2);
  const o = await sor('Bir kere soracağım. Bu ne?', [['Doğru. Hata yaptım, bitireceğim.', 'D', 'd'], ['Sadece arkadaşız, abartıyorsun.', 'Y', 'y'], [`${ilk(D)} ile olmak istiyorum.`, 'C', 'c']]); if (o[2] === 'c') { await de(1, 'O zaman git.', 2); kapat(c.id, 'Başkası için ayrıldın', 'kotu'); if (rel(D.id)) oyna(rel(D.id), 10); return sn.canli() && ev(`${ilk(c)} ile bitti. ${ilk(D)} mesaj attı: "Gerçekten mi?"`); }
  if (o[2] === 'd') { oyna(r, -22); if (rel(D.id)) kapat(D.id, 'Sevgilin öğrenince bitirdin', 'notr'); await de(1, r.bag > 0 ? 'Güvenim kırıldı. Tamir etmek sana düşüyor.' : 'Bunu affedemem.', 2); } else { const yk = Math.random() < c.sez * .17; oyna(r, yk ? -45 : -8); if (!yk) r.yalan.push(`${ilk(D)} ile sadece arkadaş olduğunu`); await de(1, yk ? 'Mesajları da gördüm. Bir de yalan söylüyorsun.' : 'İnanmak istiyorum. Lütfen beni aptal yerine koyma.', 2); }
  if (!sn.canli()) return; if (r.bag <= 0) { kapat(c.id, 'Aldattığını öğrendi', 'kotu'); return ev(`${ilk(c)} valizini aldı. ${GRUBU[c.id].ad} bugün senden bahsediyor.`); } ev(`Kaldı. Bağınız ${r.bag}.`);
}
function entrika() {
  if (bayramVar()) return bayram();
  if (soylentiPatlar()) return yakalandi(S.soy); if (dgun(ID[S.ben]) === yilGun() && !kutlandi(S.ben)) return benimGun(); if (senVar() && S.senSor !== K_().gun) { S.senSor = K_().gun; ev(); return senlik(); }
  if (Math.random() < .4 && kasabaOlay()) return;
  const hk = S.gun > 2 && hikayeSec(); if (hk && Math.random() < (S.hik[hk.g] ? .8 : .5)) return hikayeOyna(hk);
  if (S.gun > 2 && Math.random() < .6) for (const k of kar(Object.keys(ENT))) {
    if (k === S.sonEnt || S.bekle.some(x => x.k === k)) continue; const x = ENT[k].kur(); if (!x) continue; x.k = k; S.sonEnt = k;
    if (ENT[k].mesaj) { S.bekle.push(x); return ev(`Günaydın. Telefonun titredi: ${tamAd(ID[x.f])} sana yazmış.`); } return entOyna(x);
  } ev('Günaydın. Yeni bir gün.');
}
function mesajOku() { const x = S.bekle.shift(); if (!x) return gez(S.yer); ENT[x.k].ok(x) ? entOyna(x) : gez(S.yer, null, 'Mesaj silinmiş.'); }
async function entOyna(x) { const yer = S.yer, sn = sahneKur(ID[x.f], yer === 'ev' ? evBg() : 9, false); $('#ay').addEventListener('click', () => ayarlar(true)); kaydet(); const m = await ENT[x.k].oyna(x, sn); for (const r of [...S.rehber]) if (deger(r) <= 0) kapat(r.id, birlikte(r) ? 'Seni terk etti' : 'Seni sildi', 'kotu'); if (sn.canli()) gez(yer, null, m); }

giyin(); menu(); bulutBagla(); gezBak(); arkBak();
setTimeout(() => ['harita1', 'atlas_k', 'atlas_e'].forEach(x => { new Image().src = `img/${x}.webp`; }), 1500);
