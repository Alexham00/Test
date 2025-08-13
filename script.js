let cart = JSON.parse(localStorage.getItem('cart')||'{}');
const acc = document.getElementById('menuAccordion');

function buildMenu(){
  categories.forEach((cat, ci)=>{
    const collapseId = `collapse-${ci}`;
    const card = document.createElement('div');
    card.className='card category-card mb-3';
    card.innerHTML=`
      <div class="row g-0" data-bs-toggle="collapse" data-bs-target="#${collapseId}" style="cursor:pointer;">
        <div class="col-12"><img src="${cat.cover}" alt="${cat.name}" class="w-100 category-cover"/></div>
        <div class="col-12 category-title p-3 fw-bold">${cat.name}</div>
      </div>
      <div id="${collapseId}" class="accordion-collapse collapse animate" data-bs-parent="#menuAccordion">
        <div class="p-3">
          <div class="row g-3">
            ${cat.items.map(it=>`
              <div class="col-12">
                <div class="p-2 item-card d-flex align-items-center gap-3">
                  <img src="${it.img}" alt="${it.name}" class="item-thumb">
                  <div class="flex-grow-1">
                    <div class="fw-bold">${it.name}</div>
                    <div class="text-success fw-semibold">${it.price} ر.س</div>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-sm btn-outline-secondary qty-btn" data-action="dec" data-id="${it.id}">-</button>
                    <span class="min-w-40 text-center" id="qty-${it.id}">${cart[it.id]?.qty||0}</span>
                    <button class="btn btn-sm btn-add qty-btn" data-action="inc" data-id="${it.id}">+</button>
                  </div>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
    acc.appendChild(card);
  });
}

// Handle +/-
acc.addEventListener('click',(e)=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  const action=btn.dataset.action;
  const id=btn.dataset.id;
  if(!action||!id)return;
  const item=categories.flatMap(c=>c.items).find(i=>i.id===id);
  if(!item)return;
  if(action==='inc') addToCart(item); else if(action==='dec') decrementItem(item.id);
});

function addToCart(item){if(!cart[item.id])cart[item.id]={name:item.name,price:item.price,qty:0};cart[item.id].qty++;persistAndRender();}
function decrementItem(id){if(!cart[id])return;cart[id].qty--;if(cart[id].qty<=0)delete cart[id];persistAndRender();}
function cartTotals(){let count=0,total=0;Object.values(cart).forEach(({price,qty})=>{count+=qty;total+=price*qty});return {count,total};}
function persistAndRender(){
  localStorage.setItem('cart',JSON.stringify(cart));
  document.querySelectorAll('[id^="qty-"]').forEach(span=>{
    const id=span.id.replace('qty-','');
    span.textContent = cart[id]?.qty || 0;
  });
  const {count,total}=cartTotals();
  document.getElementById('cartCount').textContent=count;
  document.getElementById('cartCountFab').textContent=count;
  document.getElementById('cartTotal').textContent=`${total} ر.س`;
  buildCartList();
}

function buildCartList(){
  const list=document.getElementById('cartList');
  list.innerHTML='';
  const entries=Object.entries(cart);
  if(entries.length===0){list.innerHTML='<div class="text-center text-muted py-3">السلة فارغة</div>';return;}
  entries.forEach(([id,it])=>{
    const row=document.createElement('div');
    row.className='d-flex align-items-center justify-content-between border rounded-3 p-2';
    row.innerHTML=`<div><div class="fw-bold">${it.name}</div><div class="small text-muted">${it.price} ر.س</div></div>
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-sm btn-outline-secondary" data-cart-dec="${id}">-</button>
        <span class="fw-bold">${it.qty}</span>
        <button class="btn btn-sm btn-add" data-cart-inc="${id}">+</button>
        <button class="btn btn-sm btn-outline-danger" data-cart-del="${id}">🗑</button>
      </div>`;
    list.appendChild(row);
  });
}

document.getElementById('cartList').addEventListener('click',(e)=>{
  const t=e.target;
  const inc=t.closest('[data-cart-inc]');
  const dec=t.closest('[data-cart-dec]');
  const del=t.closest('[data-cart-del]');
  if(inc){const id=inc.dataset.cartInc;const item=categories.flatMap(c=>c.items).find(i=>i.id===id);if(item)addToCart(item);}
  else if(dec){const id=dec.dataset.cartDec;decrementItem(id);}
  else if(del){const id=del.dataset.cartDel;delete cart[id];persistAndRender();}
});

document.getElementById('clearCartBtn').addEventListener('click',()=>{cart={};persistAndRender();});

const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
document.getElementById('openCheckoutBtn').addEventListener('click', ()=>{
  if(Object.keys(cart).length===0){ alert('السلة فارغة'); return; }
  const items = Object.entries(cart).map(([id, it]) => ({id, name: it.name, qty: it.qty, price: it.price}));
  const total = items.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById('items_json').value = JSON.stringify(items);
  document.getElementById('totalField').value = total;
  checkoutModal.show();
});

document.getElementById('submitOrderBtn').addEventListener('click', () => {
  const form = document.getElementById('checkoutForm');
  const alertBox = document.getElementById('checkoutAlert');
  if (!form.reportValidity()) return;

  form.setAttribute('method', 'POST');
  form.setAttribute('target', 'gsheetSink');
  form.setAttribute('action', ENDPOINT);

  form.submit();

  alertBox.className = 'alert alert-success';
  alertBox.textContent = 'تم إرسال الطلب!';
  alertBox.classList.remove('d-none');

  cart = {};
  persistAndRender();

  setTimeout(() => {
    alertBox.classList.add('d-none');
    const modalEl = document.getElementById('checkoutModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal?.hide();
    form.reset();
  }, 1200);
});

buildMenu();
persistAndRender();
