import { USE_FIREBASE } from './firebase.js';

const form = document.getElementById('petForm');
const grid = document.getElementById('adminGrid');
const reloadBtn = document.getElementById('reloadPets');

document.addEventListener('DOMContentLoaded', async () => {
  await render();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const docData = {
      id: document.getElementById('petId').value || crypto.randomUUID(),
      name: document.getElementById('name').value,
      species: document.getElementById('species').value,
      age: document.getElementById('age').value,
      imageUrl: document.getElementById('imageUrl').value,
      description: document.getElementById('description').value,
      status: document.getElementById('adopted').value,
    };
    await savePet(docData);
    form.reset();
    await render();
  });
  reloadBtn?.addEventListener('click', render);
});

async function render() {
  const list = await loadPets();
  grid.innerHTML = '';
  for (const p of list) {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6';
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <div class="row g-0">
          <div class="col-4">
            <img src="${p.imageUrl}" alt="${p.name}" class="img-fluid rounded-start h-100 object-fit-cover">
          </div>
          <div class="col-8">
            <div class="card-body">
              <h5 class="card-title mb-1">${p.name}</h5>
              <div class="small text-secondary mb-2">${p.species} • ${p.age}</div>
              <span class="badge ${p.status === 'available' ? 'text-bg-success' : 'text-bg-secondary'}">${p.status}</span>
              <div class="mt-3 d-flex gap-2">
                <button class="btn btn-outline-primary btn-sm" data-action="edit" data-id="${p.id}">Edit</button>
                <button class="btn btn-outline-danger btn-sm" data-action="delete" data-id="${p.id}">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
    col.querySelector('[data-action="edit"]').addEventListener('click', () => fillForm(p));
    col.querySelector('[data-action="delete"]').addEventListener('click', async () => {
      if (confirm('Delete this pet?')) {
        await deletePet(p.id);
        await render();
      }
    });
  }
}

function fillForm(p) {
  document.getElementById('petId').value = p.id;
  document.getElementById('name').value = p.name;
  document.getElementById('species').value = p.species;
  document.getElementById('age').value = p.age;
  document.getElementById('imageUrl').value = p.imageUrl;
  document.getElementById('description').value = p.description;
  document.getElementById('adopted').value = p.status;
}

async function loadPets() {
  if (!USE_FIREBASE) {
    const cached = JSON.parse(localStorage.getItem('mockPets') || '[]');
    if (cached.length) return cached;
    const res = await fetch('assets/data/mock-pets.json');
    const data = await res.json();
    localStorage.setItem('mockPets', JSON.stringify(data));
    return data;
  } else {
    // Uncomment and use Firestore CRUD when Firebase is enabled in firebase.js
    /*
    import { db, collection, getDocs } from './firebase.js';
    const snap = await getDocs(collection(db, 'pets'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    */
    return [];
  }
}

async function savePet(p) {
  if (!USE_FIREBASE) {
    const list = JSON.parse(localStorage.getItem('mockPets') || '[]');
    const idx = list.findIndex(x => x.id === p.id);
    if (idx >= 0) list[idx] = p; else list.push(p);
    localStorage.setItem('mockPets', JSON.stringify(list));
    return;
  } else {
    /*
    import { db, addDoc, doc, updateDoc, collection } from './firebase.js';
    if (!p.id || p.id.length < 10) {
      await addDoc(collection(db, 'pets'), p);
    } else {
      await updateDoc(doc(db, 'pets', p.id), p);
    }
    */
  }
}

async function deletePet(id) {
  if (!USE_FIREBASE) {
    const list = JSON.parse(localStorage.getItem('mockPets') || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem('mockPets', JSON.stringify(filtered));
    return;
  } else {
    /*
    import { db, deleteDoc, doc } from './firebase.js';
    await deleteDoc(doc(db, 'pets', id));
    */
  }
}
