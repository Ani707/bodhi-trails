/* Bodhi Trails — shared behaviour for every page */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rs = n => '₹' + Number(n).toLocaleString('en-IN');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const fmtDate = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}); };
const expById = id => EXPERIENCES.find(e => e.id === id);
const placeById = id => PLACES.find(p => p.id === id);

/* storage that never throws */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const user = () => store.get('bt_user', null);

const ICON = {
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  clock:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  people:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 1.5 4.7 4.5"/></svg>',
  pin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px"><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>'
};
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#3d8b68"/><path d="M20 7c-7 7-9 12-9 16.5a9 9 0 0018 0C29 19 27 14 20 7z" fill="#e8a33d"/><path d="M20 13v21M20 22l-4.5-4.5M20 27l4.5-4.5" stroke="#3d8b68" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';

const NAV = [['experiences.html','Experiences'],['trails.html','Audio trails'],['guide.html','Visitor guide'],['about.html','About']];

function renderChrome() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const u = user();
  const acct = u ? ({partner:'dashboard.html', admin:'admin.html'}[u.role] || 'profile.html') : 'login.html';
  const head = document.createElement('div');
  head.innerHTML = `
  <div class="proto">Student prototype · sample prices · no real payments</div>
  <header class="top"><div class="wrap">
    <a class="logo" href="index.html">${LOGO}Bodhi Trails</a>
    <nav class="nav" id="nav">${NAV.map(([h,t]) => `<a href="${h}" class="${h===here?'cur':''}">${t}</a>`).join('')}</nav>
    <div class="acts">
      <a class="icon-btn" href="profile.html#wishlist" aria-label="Wishlist">${ICON.heart}<span class="count" id="wishCount" hidden>0</span></a>
      <button class="icon-btn" id="tripBtn" aria-label="My trip">${ICON.bag}<span class="count" id="tripCount" hidden>0</span></button>
      <a class="icon-btn" href="${acct}" aria-label="Account">${u ? esc(u.name.split(' ')[0]) : ICON.user}</a>
      <button class="icon-btn burger" id="burger" aria-label="Menu">${ICON.menu}</button>
    </div>
  </div></header>`;
  document.body.prepend(...head.children);

  const foot = document.createElement('footer');
  foot.className = 'foot';
  foot.innerHTML = `<div class="wrap"><div class="g">
    <div><a class="logo" href="index.html">${LOGO}Bodhi Trails</a><p>A community-led cultural discovery platform for Bodh Gaya, Bihar. Discover the stories. Experience the culture. Connect with the people.</p></div>
    <div><h4>Explore</h4><ul><li><a href="experiences.html">Experiences</a></li><li><a href="trails.html">Audio trails</a></li><li><a href="guide.html">Visitor guide</a></li><li><a href="experiences.html#journey">Curated journeys</a></li></ul></div>
    <div><h4>Community</h4><ul><li><a href="partners.html">Become a partner</a></li><li><a href="dashboard.html">Partner dashboard</a></li><li><a href="admin.html">Team operations panel</a></li><li><a href="about.html#impact">Our impact</a></li></ul></div>
    <div><h4>Account</h4><ul><li><a href="login.html">Sign in</a></li><li><a href="profile.html">My trips & journal</a></li><li><a href="about.html#credits">Sources & photo credits</a></li></ul></div>
  </div><div class="bt"><span>© 2026 Bodhi Trails, a Group 11 startup concept prototype.</span><span>Photos: Wikimedia Commons contributors (credited on the About page), Group 11, and labelled AI illustrations.</span></div></div>`;
  document.body.append(foot);

  document.body.insertAdjacentHTML('beforeend', `
  <div class="ov" id="bookOv"><div class="modal" role="dialog" aria-modal="true" aria-label="Book experience" id="bookModal"></div></div>
  <div class="ov" id="tripOv"></div>
  <aside class="drawer" id="drawer" aria-label="My trip"><header><h3>My trip</h3><button class="icon-btn" id="drawerX" aria-label="Close">✕</button></header>
    <div class="items" id="tripItems"></div>
    <footer><div class="sum"><span>Total</span><b id="tripTotal">₹0</b></div><button class="btn pri block" id="checkout">Confirm booking</button><p class="small muted">Demo only: no payment is taken.</p></footer></aside>
  <div class="toast" id="toast" role="status"></div>`);

  $('#burger').onclick = () => $('#nav').classList.toggle('open');
  $('#tripBtn').onclick = openTrip;
  $('#drawerX').onclick = closeTrip;
  $('#tripOv').onclick = closeTrip;
  $('#bookOv').onclick = e => { if (e.target.id === 'bookOv') closeBook(); };
  $('#checkout').onclick = checkout;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBook(); closeTrip(); } });
  updateCounts();
}

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2800); }

/* wishlist */
const wish = () => store.get('bt_wish', []);
function toggleWish(id, btn) {
  let w = wish();
  w = w.includes(id) ? w.filter(x => x !== id) : [...w, id];
  store.set('bt_wish', w);
  if (btn) btn.setAttribute('aria-pressed', w.includes(id));
  toast(w.includes(id) ? 'Saved to your wishlist' : 'Removed from wishlist');
  updateCounts();
}

/* experience card */
function card(e) {
  const on = wish().includes(e.id);
  return `<article class="card">
    <div class="ph"><img src="${IMG}${e.img}" alt="${esc(e.title)}" loading="lazy"><span class="badge">${CATS[e.cat]}</span>
      <button class="fav" aria-label="Save to wishlist" aria-pressed="${on}" data-wish="${e.id}">${ICON.heart}</button></div>
    <div class="bd">
      <div class="meta"><span>${ICON.clock} ${e.dur}</span><span>${ICON.people} ${e.group}</span></div>
      <h3><a href="experience.html#${e.id}">${esc(e.title)}</a></h3>
      <p class="muted small">${esc(e.blurb)}</p>
      <div class="ft"><div class="price"><small>from</small><b>${rs(e.price)}</b></div>
        <button class="btn dk sm" data-book="${e.id}">Book</button></div>
    </div></article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]'); if (b) { openBook(b.dataset.book); return; }
  const w = e.target.closest('[data-wish]'); if (w) { e.preventDefault(); toggleWish(w.dataset.wish, w); }
});

/* booking modal */
let bk = null;
function openBook(id) {
  const e = expById(id); if (!e) return;
  bk = {id, qty:2, price:e.price};
  $('#bookModal').innerHTML = `
    <div class="mh"><img src="${IMG}${e.img}" alt=""><button class="x" id="bkX" aria-label="Close">✕</button></div>
    <div class="in">
      <div><span class="kicker">${CATS[e.cat]}</span><h3>${esc(e.title)}</h3></div>
      <div class="g2" style="gap:12px">
        <label class="f">Date<input type="date" id="bkDate" min="${today()}" value="${today()}"></label>
        <label class="f">Time<select id="bkSlot"><option>Morning</option><option>Afternoon</option><option>Sunset</option></select></label>
      </div>
      <div class="f" style="display:grid;gap:4px;font-weight:600;font-size:14px;color:var(--muted)">Guests
        <div class="qty"><button id="bkMinus" aria-label="Fewer guests">−</button><output id="bkQty">2</output><button id="bkPlus" aria-label="More guests">+</button></div></div>
      <div class="sum"><span id="bkLine"></span><b id="bkTotal"></b></div>
      <button class="btn pri block" id="bkAdd">Add to my trip</button>
      
    </div>`;
  const upd = () => { $('#bkQty').textContent = bk.qty; $('#bkLine').textContent = `${rs(bk.price)} × ${bk.qty} guest${bk.qty>1?'s':''}`; $('#bkTotal').textContent = rs(bk.price*bk.qty); };
  $('#bkMinus').onclick = () => { bk.qty = Math.max(1, bk.qty-1); upd(); };
  $('#bkPlus').onclick = () => { bk.qty = Math.min(12, bk.qty+1); upd(); };
  $('#bkX').onclick = closeBook;
  $('#bkAdd').onclick = () => {
    const cart = store.get('bt_cart', []);
    cart.push({id, qty:bk.qty, price:bk.price, date:$('#bkDate').value, slot:$('#bkSlot').value, lang:e.lang[0], at:Date.now()});
    store.set('bt_cart', cart); closeBook(); updateCounts(); toast('Added to your trip'); openTrip();
  };
  upd();
  $('#bookOv').classList.add('open');
  $('#bkDate').focus();
}
function closeBook() { $('#bookOv')?.classList.remove('open'); }

/* trip drawer */
function renderTrip() {
  const cart = store.get('bt_cart', []);
  $('#tripItems').innerHTML = cart.length ? cart.map((c, i) => { const e = expById(c.id); return `
    <div class="di"><img src="${IMG}${e.img}" alt=""><div><b>${esc(e.title)}</b><br><span class="muted small">${fmtDate(c.date)}, ${esc(c.slot)} · ${c.qty} guest${c.qty>1?'s':''}</span><br><b>${rs(c.price*c.qty)}</b></div>
    <button class="icon-btn" data-rm="${i}" aria-label="Remove">✕</button></div>`; }).join('')
    : `<div class="empty">Your trip is empty.<br><a class="btn dk sm" style="margin-top:14px" href="experiences.html">Browse experiences</a></div>`;
  $('#tripTotal').textContent = rs(cart.reduce((s, c) => s + c.price*c.qty, 0));
  $$('[data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); store.set('bt_cart', cart); renderTrip(); updateCounts(); });
}
function openTrip() { renderTrip(); $('#drawer').classList.add('open'); $('#tripOv').classList.add('open'); }
function closeTrip() { $('#drawer')?.classList.remove('open'); $('#tripOv')?.classList.remove('open'); }
function checkout() {
  const cart = store.get('bt_cart', []); if (!cart.length) return;
  if (!user()) { store.set('bt_after_login', 'checkout'); location.href = 'login.html#checkout'; return; }
  const trips = store.get('bt_trips', []);
  const ref = 'BT' + Date.now().toString(36).toUpperCase().slice(-6);
  cart.forEach(c => trips.push({...c, ref, status:'Confirmed'}));
  store.set('bt_trips', trips); store.set('bt_cart', []);
  const j = store.get('bt_journal', []);
  cart.forEach(c => j.unshift({d:c.date, t:`Booked: ${expById(c.id).title}`, auto:true, at:Date.now()}));
  store.set('bt_journal', j);
  closeTrip(); updateCounts(); toast(`Booking confirmed. Reference ${ref}`);
  setTimeout(() => location.href = 'profile.html#trips', 1200);
}
function updateCounts() {
  const c = store.get('bt_cart', []).length, w = wish().length;
  const tc = $('#tripCount'), wc = $('#wishCount');
  if (tc) { tc.textContent = c; tc.hidden = !c; }
  if (wc) { wc.textContent = w; wc.hidden = !w; }
}

renderChrome();
