(function () {
  const PRODUCTS = [
    { id: 1,  name: 'Premium Adult Dog Food',      brief: '3 kg · Chicken & rice',     cat: 'Dog Food',    pets: ['Dog'],        price: 4500, old: 5200, rating: 4.8, reviews: 126, img: 'dog-food.jpg',     badge: 'Best Seller' },
    { id: 2,  name: 'Grain-Free Dog Kibble',       brief: '1.5 kg · Sensitive tummy',  cat: 'Dog Food',    pets: ['Dog'],        price: 3200,           rating: 4.6, reviews: 74,  img: 'kibble.jpg' },
    { id: 3,  name: 'Kitten Growth Formula',       brief: '1 kg · Dry food',           cat: 'Cat Food',    pets: ['Cat'],        price: 2400,           rating: 4.7, reviews: 98,  img: 'cat-food.jpg',     badge: 'New' },
    { id: 4,  name: 'Bone-Shaped Dog Biscuits',    brief: '500 g · Baked treats',      cat: 'Treats',      pets: ['Dog'],        price: 950,  old: 1150, rating: 4.9, reviews: 211, img: 'dog-biscuits.jpg', badge: 'Sale' },
    { id: 5,  name: 'Plush Mouse Cat Toy',         brief: 'Soft · Catnip filled',      cat: 'Toys',        pets: ['Cat'],        price: 450,            rating: 4.5, reviews: 63,  img: 'cat-toy.jpg' },
    { id: 6,  name: 'Fetch Ball Set',              brief: 'Pack of 3 · Durable',       cat: 'Toys',        pets: ['Dog'],        price: 650,            rating: 4.4, reviews: 52,  img: 'fetch-ball.jpg' },
    { id: 7,  name: 'Cozy Plush Cat Bed',          brief: 'Soft sherpa · Washable',    cat: 'Beds',        pets: ['Cat'],        price: 3200, old: 3800, rating: 4.8, reviews: 88,  img: 'cat-bed.jpg',      badge: 'Sale' },
    { id: 8,  name: 'Calming Donut Bed',           brief: 'Faux fur · Cats & small dogs', cat: 'Beds',     pets: ['Cat', 'Dog'], price: 4800,           rating: 4.9, reviews: 142, img: 'donut-bed.jpg',    badge: 'Best Seller' },
    { id: 9,  name: 'Gentle Pet Shampoo',          brief: '500 ml · pH balanced',      cat: 'Grooming',    pets: ['Cat', 'Dog'], price: 1350,           rating: 4.6, reviews: 57,  img: 'shampoo.jpg' },
    { id: 10, name: 'Travel Carrier Backpack',     brief: 'Ventilated · Airline friendly', cat: 'Accessories', pets: ['Cat', 'Dog'], price: 6500,       rating: 4.7, reviews: 41,  img: 'carrier.jpg',      badge: 'New' },
    { id: 11, name: 'Adjustable Collar with ID Tag', brief: 'Padded · Weatherproof',   cat: 'Accessories', pets: ['Dog'],        price: 800,            rating: 4.5, reviews: 69,  img: 'collar.jpg' },
    { id: 12, name: 'Padded Handle Leash',         brief: '1.5 m · Reflective',        cat: 'Accessories', pets: ['Dog'],        price: 1100,           rating: 4.6, reviews: 80,  img: 'leash.jpg' },
    { id: 13, name: 'Planted Aquarium Décor Set',  brief: 'Natural look · Fish safe',  cat: 'Aquarium',    pets: ['Fish'],       price: 2800,           rating: 4.3, reviews: 29,  img: 'aquarium.jpg' }
  ];

  const CATS = ['Dog Food', 'Cat Food', 'Treats', 'Toys', 'Beds', 'Grooming', 'Accessories', 'Aquarium'];
  const PETS = ['Dog', 'Cat', 'Fish'];
  const RATINGS = [4.5, 4, 3];
  const MAXP = 7000;

  const state = { cat: 'All', pets: new Set(), max: MAXP, rating: 0, q: '', sort: 'featured' };

  const $ = (id) => document.getElementById(id);
  const money = (n) => 'Rs ' + n.toLocaleString('en-PK');
  const ico = (n) => '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>';

  /* ---------- filtering ---------- */
  function matches(p, ignore) {
    if (ignore !== 'cat' && state.cat !== 'All' && p.cat !== state.cat) return false;
    if (ignore !== 'pets' && state.pets.size && !p.pets.some((x) => state.pets.has(x))) return false;
    if (p.price > state.max) return false;
    if (p.rating < state.rating) return false;
    if (state.q && !(p.name + ' ' + p.cat + ' ' + p.brief + ' ' + p.pets.join(' ')).toLowerCase().includes(state.q)) return false;
    return true;
  }

  function sorted(list) {
    const l = list.slice();
    if (state.sort === 'low') l.sort((a, b) => a.price - b.price);
    else if (state.sort === 'high') l.sort((a, b) => b.price - a.price);
    else if (state.sort === 'rating') l.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (state.sort === 'name') l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }

  /* ---------- rendering ---------- */
  function card(p) {
    const pct = Math.round((p.rating / 5) * 100);
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return '<article class="p-card">' +
      '<div class="p-img">' +
        '<img src="images/shop/' + p.img + '" alt="' + p.name + '" loading="lazy">' +
        (p.badge ? '<span class="badge b-' + p.badge.toLowerCase().replace(' ', '') + '">' + p.badge + '</span>' : '') +
      '</div>' +
      '<div class="p-body">' +
        '<span class="p-cat">' + p.cat + '</span>' +
        '<h3>' + p.name + '</h3>' +
        '<p class="p-brief">' + p.brief + '</p>' +
        '<div class="p-rating"><span class="stars-wrap" aria-label="Rated ' + p.rating + ' out of 5"><span class="s-bg">★★★★★</span><span class="s-fg" style="width:' + pct + '%">★★★★★</span></span><small>' + p.rating.toFixed(1) + ' (' + p.reviews + ')</small></div>' +
        '<div class="p-foot">' +
          '<div class="p-price"><b>' + money(p.price) + '</b>' + (p.old ? '<s>' + money(p.old) + '</s><em>-' + off + '%</em>' : '') + '</div>' +
          '<button class="add" type="button" data-id="' + p.id + '" aria-label="Add ' + p.name + ' to cart">' + ico('cart') + '<span>Add</span></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function radio(name, value, label, count, checked, type) {
    return '<label class="opt"><input type="' + (type || 'radio') + '" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '>' +
      '<span class="box"></span><span class="lbl">' + label + '</span>' + (count != null ? '<span class="cnt">' + count + '</span>' : '') + '</label>';
  }

  function renderFilters() {
    // categories (counts respect other filters)
    const base = PRODUCTS.filter((p) => matches(p, 'cat'));
    let html = radio('cat', 'All', 'All Products', base.length, state.cat === 'All');
    CATS.forEach((c) => {
      html += radio('cat', c, c, base.filter((p) => p.cat === c).length, state.cat === c);
    });
    $('catList').innerHTML = html;

    const basePets = PRODUCTS.filter((p) => matches(p, 'pets'));
    $('petList').innerHTML = PETS.map((t) => radio('pet', t, t, basePets.filter((p) => p.pets.includes(t)).length, state.pets.has(t), 'checkbox')).join('');

    $('ratingList').innerHTML = radio('rating', 0, 'Any rating', null, state.rating === 0) +
      RATINGS.map((r) => radio('rating', r, '<span class="mini-stars">★</span> ' + r + ' &amp; up', null, state.rating === r)).join('');

    $('chips').innerHTML = ['All'].concat(CATS).map((c) =>
      '<button type="button" class="chip' + (state.cat === c ? ' on' : '') + '" data-cat="' + c + '">' + (c === 'All' ? 'All' : c) + '</button>').join('');

    $('price').value = state.max;
    $('priceVal').textContent = state.max >= MAXP ? 'Any' : 'Up to ' + money(state.max);
  }

  function activeFilters() {
    const a = [];
    if (state.cat !== 'All') a.push({ k: 'cat', label: state.cat });
    state.pets.forEach((p) => a.push({ k: 'pet:' + p, label: p }));
    if (state.max < MAXP) a.push({ k: 'price', label: 'Up to ' + money(state.max) });
    if (state.rating) a.push({ k: 'rating', label: state.rating + '★ & up' });
    if (state.q) a.push({ k: 'q', label: '“' + state.q + '”' });
    return a;
  }

  function render() {
    const list = sorted(PRODUCTS.filter((p) => matches(p)));
    $('grid').innerHTML = list.map(card).join('');
    $('empty').hidden = list.length > 0;
    $('grid').hidden = list.length === 0;
    $('resultCount').innerHTML = 'Showing <b>' + list.length + '</b> of ' + PRODUCTS.length + ' products';
    $('applyFilters').textContent = 'Show ' + list.length + ' result' + (list.length === 1 ? '' : 's');

    const act = activeFilters();
    $('activeChips').innerHTML = act.map((f) => '<button type="button" class="a-chip" data-k="' + f.k + '">' + f.label + ' ' + ico('x') + '</button>').join('') +
      (act.length > 1 ? '<button type="button" class="a-clear" data-k="all">Clear all</button>' : '');
    const n = act.filter((f) => f.k !== 'q').length;
    $('fcount').textContent = n; $('fcount').hidden = n === 0;
    renderFilters();
  }

  function clearAll() {
    state.cat = 'All'; state.pets.clear(); state.max = MAXP; state.rating = 0; state.q = ''; $('q').value = '';
    render();
  }

  /* ---------- events ---------- */
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'cat') state.cat = t.value;
    else if (t.name === 'pet') { t.checked ? state.pets.add(t.value) : state.pets.delete(t.value); }
    else if (t.name === 'rating') state.rating = parseFloat(t.value);
    else if (t.id === 'sort') state.sort = t.value;
    else return;
    render();
  });
  $('price').addEventListener('input', (e) => { state.max = +e.target.value; render(); });
  $('q').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });

  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip) { state.cat = chip.dataset.cat; render(); chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); return; }
    const a = e.target.closest('[data-k]');
    if (a) {
      const k = a.dataset.k;
      if (k === 'all') clearAll();
      else {
        if (k === 'cat') state.cat = 'All';
        else if (k === 'price') state.max = MAXP;
        else if (k === 'rating') state.rating = 0;
        else if (k === 'q') { state.q = ''; $('q').value = ''; }
        else if (k.startsWith('pet:')) state.pets.delete(k.slice(4));
        render();
      }
      return;
    }
    const add = e.target.closest('.add');
    if (add) addToCart(+add.dataset.id, add);
  });

  $('clearAll').onclick = clearAll;
  $('emptyClear').onclick = clearAll;

  /* mobile drawer */
  const openF = () => { $('filters').classList.add('open'); $('overlay').classList.add('show'); document.body.classList.add('lock'); };
  const closeF = () => { $('filters').classList.remove('open'); $('overlay').classList.remove('show'); document.body.classList.remove('lock'); };
  $('openFilters').onclick = openF;
  $('closeFilters').onclick = closeF;
  $('applyFilters').onclick = closeF;
  $('overlay').onclick = closeF;

  /* ---------- cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('pp_cart') || '{}'); } catch (e) { cart = {}; }
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  function paintCart() {
    const el = $('cartCount'); const n = count();
    el.textContent = n; el.classList.toggle('show', n > 0);
  }
  let tt;
  function toast(msg) {
    const t = $('toast'); t.innerHTML = ico('check') + '<span>' + msg + '</span>'; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function addToCart(id, btn) {
    const p = PRODUCTS.find((x) => x.id === id);
    cart[id] = (cart[id] || 0) + 1;
    try { localStorage.setItem('pp_cart', JSON.stringify(cart)); } catch (e) {}
    paintCart();
    toast(p.name + ' added to cart');
    btn.classList.add('done'); setTimeout(() => btn.classList.remove('done'), 700);
  }

  paintCart();
  render();
})();
