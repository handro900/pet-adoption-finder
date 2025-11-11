import { USE_FIREBASE } from './firebase.js';

const petsGrid = document.getElementById('petsGrid');
const form = document.getElementById('searchForm');
const resetBtn = document.getElementById('resetFilters');
const modalEl = document.getElementById('petModal');
let modal;

document.addEventListener('DOMContentLoaded', async () => {
  if (modalEl) modal = new bootstrap.Modal(modalEl);
  const pets = await loadPets();
  renderPets(pets);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = document.getElementById('q').value.toLowerCase();
    const species = document.getElementById('species').value;
    const status = document.getElementById('status').value;
    const list = await loadPets();
    const filtered = list.filter(p => {
      const matchesQ = !q || (p.name?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.species?.toLowerCase().includes(q));
      const matchesSpecies = !species || p.species === species;
      const matchesStatus = !status || p.status === status;
      return matchesQ && matchesSpecies && matchesStatus;
    });
    renderPets(filtered);
  });

  resetBtn?.addEventListener('click', async () => {
    form.reset();
    renderPets(await loadPets());
  });
});

async function loadPets() {
  if (!USE_FIREBASE) {
    const cached = localStorage.getItem('mockPets');
    if (cached) return JSON.parse(cached);
    const res = await fetch('assets/data/mock-pets.json');
    const data = await res.json();
    localStorage.setItem('mockPets', JSON.stringify(data));
    return data;
  } else {
    // Firebase sample read (uncomment if you enable Firebase in firebase.js)
    /*
    import { db, collection, getDocs } from './firebase.js';
    const coll = collection(db, 'pets');
    const snap = await getDocs(coll);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    */
    return [];
  }
}

function speciesBadgeClass(species){
  if(!species) return '';
  const s = species.toLowerCase();
  if(s === 'dog') return 'text-bg-dog';
  if(s === 'cat') return 'text-bg-cat';
  if(s === 'rabbit') return 'text-bg-rabbit';
  return 'text-bg-secondary';
}

function renderPets(items) {
  petsGrid.innerHTML = '';
  if (!items.length) {
    petsGrid.innerHTML = '<div class="text-center text-secondary">No pets found.</div>';
    return;
  }
  for (const p of items) {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3';
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${p.imageUrl}" class="card-img-top" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title mb-1">${p.name}</h5>
          <div class="d-flex align-items-center gap-2 mb-2"><span class="badge ${speciesBadgeClass(p.species)}">${p.species}</span><span class="small text-secondary">${p.age}</span></div>
          <span class="badge ${p.status === 'available' ? 'text-bg-success' : 'text-bg-secondary'} mb-2">${p.status}</span>
          <p class="card-text small flex-grow-1">${p.description}</p>
          <button class="btn btn-primary mt-2" data-id="${p.id}">View</button>
        </div>
      </div>`;
    petsGrid.appendChild(col);
    col.querySelector('button').addEventListener('click', () => openModal(p));
  }
}

function openModal(p) {
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalSpecies').textContent = p.species;
  document.getElementById('modalAge').textContent = p.age;
  document.getElementById('modalStatus').textContent = p.status;
  document.getElementById('modalDescription').textContent = p.description;
  document.getElementById('modalImage').src = p.imageUrl;
  const reqBtn = document.getElementById('requestBtn');
  reqBtn.onclick = () => {
    alert('Adoption request submitted! (This is a demo — connect Firebase to persist.)');
  };
  modal.show();
}
