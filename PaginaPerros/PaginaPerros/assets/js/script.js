// Claves de almacenamiento local
const STORAGE_KEYS = { 
  CART: 'adopta_cart_v1',
  LIKES: 'adopta_likes_v1'
};

// Datos de ejemplo de perros
const dogsData = [
  {
    id: 'd1',
    name: 'Luna',
    breed: 'Criollo',
    description: 'Luna es juguetona y cariñosa.\nLe encanta correr en el parque y acurrucarse por las noches.',
    image: 'https://plus.unsplash.com/premium_photo-1681882809745-d21c4ab94300?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1397'
  },
  {
    id: 'd2',
    name: 'Toby',
    breed: 'Mixto',
    description: 'Toby es curioso y leal.\nIdeal para familias y muy bueno con niños.',
    image: 'https://images.unsplash.com/photo-1584283201516-4624475c2944?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871'
  },
  {
    id: 'd3',
    name: 'Maya',
    breed: 'Criollo',
    description: 'Maya es tranquila y muy inteligente.\nPerfecta para quien busca un perro de compañía adaptable.',
    image: 'https://images.unsplash.com/photo-1711153427916-83c569c3e105?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870'
  },
  {
    id: 'd4',
    name: 'Rocco',
    breed: 'Mixto',
    description: 'Rocco es fuerte, calmado y muy afectuoso.\nLe gusta pasear corto y dormir la siesta.',
    image: 'https://images.unsplash.com/photo-1583786693544-e352f898888d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870'
  },
  {
    id: 'd5',
    name: 'Nala',
    breed: 'Criollo',
    description: 'Nala es enérgica y juguetona.\nSe adapta bien tanto a casa como a apartamento con ejercicio diario.',
    image: 'https://images.unsplash.com/photo-1629555256341-09e5e9871647?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=464'
  },
  {
    id: 'd6',
    name: 'Kira',
    breed: 'Mixto',
    description: 'Kira es muy sociable y siempre busca compañía.\nSe adapta bien a rutinas activas.',
    image: 'https://plus.unsplash.com/premium_photo-1663127454247-a2544d6b5c98?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=807'
  },
  {
    id: 'd7',
    name: 'Bruno',
    breed: 'Criollo',
    description: 'Bruno es protector y tranquilo.\nLe encanta recibir caricias y paseos cortos.',
    image: 'https://images.unsplash.com/photo-1727383348875-d55d33dd0d9c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387'
  },
  {
    id: 'd8',
    name: 'Sira',
    breed: 'Mixto',
    description: 'Sira es ágil y muy cariñosa.\nPerfecta para familias con tiempo para jugar.',
    image: 'https://plus.unsplash.com/premium_photo-1663127445921-4db4a5424e43?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=862'
  }
];

// ---------- Estado ----------
let cart = loadFromStorage(STORAGE_KEYS.CART, []);
let likes = loadFromStorage(STORAGE_KEYS.LIKES, {}); 

// Inicializar likes si faltan perros
dogsData.forEach(d => {
  if (!likes[d.id]) likes[d.id] = { count: 0, liked: false };
});

// ---------- Helpers ----------
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.warn('Error leyendo localStorage', e);
    return fallback;
  }
}

function saveToStorage(key, value){
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch(e){
    console.warn('Error guardando localStorage', e);
  }
}

// ---------- Selectores ----------
const dogsGrid = document.getElementById('galeria-perros');
const cartBtn = document.getElementById('btn-carrito');
const cartCountEl = document.getElementById('contador-carrito');
const cartModal = document.getElementById('modal-carrito');
const modalOverlay = document.getElementById('capa-modal');
const closeModalBtn = document.getElementById('cerrar-modal');
const cartItemsContainer = document.getElementById('items-carrito');
const cartTotalEl = document.getElementById('total-carrito');
const proceedBtn = document.getElementById('proceder-adopcion');
const clearCartBtn = document.getElementById('vaciar-carrito');

// ---------- Renderizado tarjetas ----------
function renderDogs(){
  dogsGrid.innerHTML = '';
  dogsData.forEach(dog => {
    const likedState = likes[dog.id] || {count:0, liked:false};

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="img-wrap">
        <img src="${dog.image}" alt="${dog.name} - ${dog.breed}">
      </div>
      <div class="card-body">
        <div class="card-title">
          <div>
            <h4>${dog.name}</h4>
            <p class="card-sub">${dog.breed}</p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.9rem;color:var(--muted)">Likes</div>
            <div class="like-count">${likedState.count}</div>
          </div>
        </div>

        <p class="card-desc">${dog.description.replace(/\n/g, '<br>')}</p>

        <div class="card-actions">
          <button class="like-btn ${likedState.liked ? 'liked' : ''}" data-id="${dog.id}" aria-pressed="${likedState.liked}">
            <span class="heart">❤</span>
            <span class="like-count-text">${likedState.count}</span>
          </button>

          <button class="btn primary adopt-btn" data-id="${dog.id}">Adoptar</button>
          <button class="btn secondary details-btn" data-id="${dog.id}">Ver detalle</button>
        </div>
      </div>
    `;

    // eventos por card
    card.querySelector('.like-btn').addEventListener('click', () => toggleLike(dog.id));
    card.querySelector('.adopt-btn').addEventListener('click', () => addToCart(dog.id));
    card.querySelector('.details-btn').addEventListener('click', () => {
      alert(`${dog.name} • ${dog.breed}\n\n${dog.description.replace(/<br>/g, '\n')}`);
    });

    dogsGrid.appendChild(card);
  });
  updateCartBadge();
}

// ---------- Likes ----------
function toggleLike(id){
  const entry = likes[id] || {count:0, liked:false};
  entry.liked = !entry.liked;
  entry.count = Math.max(0, entry.count + (entry.liked ? 1 : -1));
  likes[id] = entry;
  saveToStorage(STORAGE_KEYS.LIKES, likes);
  renderDogs();
}

// ---------- Carrito ----------
function addToCart(id){
  const exists = cart.find(item => item.id === id);
  if (exists){
    alert('Este perrito ya está en el carrito.');
    return;
  }
  const dog = dogsData.find(d => d.id === id);
  if (!dog) return;
  cart.push({ id: dog.id, name: dog.name, image: dog.image, breed: dog.breed });
  saveCartAndUpdate();
  openCartModal();
}

function removeFromCart(id){
  cart = cart.filter(item => item.id !== id);
  saveCartAndUpdate();
}

function clearCart(){
  if (!cart.length) return;
  if (!confirm('¿Seguro que quieres vaciar el carrito?')) return;
  cart = [];
  saveCartAndUpdate();
}

function proceedAdoption(){
  if (!cart.length){
    alert('El carrito está vacío. Agrega al menos un perrito para proceder.');
    return;
  }
  const names = cart.map(it => it.name).join(', ');
  if (confirm(`Vas a proceder con la adopción de: ${names}\n\n¿Confirmas?`)){
    alert('¡Gracias! Se ha enviado la solicitud de adopción.\n\nEl carrito se vaciará ahora.');
    cart = [];
    saveCartAndUpdate();
    closeCartModal();
  }
}

function saveCartAndUpdate(){
  saveToStorage(STORAGE_KEYS.CART, cart);
  renderCartModal();
  renderDogs();
  updateCartBadge();
}

function updateCartBadge(){
  cartCountEl.textContent = cart.length;
}

// ---------- Modal carrito ----------
function renderCartModal(){
  cartItemsContainer.innerHTML = '';
  if (!cart.length){
    cartItemsContainer.innerHTML = `<p style="color:var(--muted)">El carrito está vacío. Añade perritos para verlos aquí.</p>`;
    updateCartBadge();
    return;
  }

  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="meta">
        <h4>${item.name}</h4>
        <p>${item.breed}</p>
      </div>
      <div>
        <button class="remove-btn" data-id="${item.id}" title="Eliminar">Eliminar</button>
      </div>
    `;
    row.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id));
    cartItemsContainer.appendChild(row);
  });
  updateCartBadge();
}

// ---------- Modal open/close ----------
function openCartModal(){
  cartModal.classList.add('open');
  cartModal.setAttribute('aria-hidden', 'false');
  renderCartModal();
}

function closeCartModal(){
  cartModal.classList.remove('open');
  cartModal.setAttribute('aria-hidden', 'true');
}

// ---------- Eventos UI ----------
cartBtn.addEventListener('click', openCartModal);
modalOverlay.addEventListener('click', closeCartModal);
closeModalBtn.addEventListener('click', closeCartModal);
clearCartBtn.addEventListener('click', clearCart);
proceedBtn.addEventListener('click', proceedAdoption);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCartModal();
});

// ---------- Inicializar ----------
renderDogs();
renderCartModal();
updateCartBadge();


