**app.js**
```js
const DATA = [
{ id: 'aurora', type: 'group', name: 'AURORA', about: 'A 4th-gen girl group.' },
{ id: 'lyra', type: 'solo', name: 'LYRA', about: 'A 3rd-gen soloist.' }
];


const resultsEl = document.getElementById('results');
const qEl = document.getElementById('q');
const sortEl = document.getElementById('sort');
const typeFilters = document.getElementById('typeFilters');
const resetBtn = document.getElementById('resetBtn');
const modal = document.getElementById('profileModal');
const modalTitle = document.getElementById('modalTitle');
const modalAbout = document.getElementById('modalAbout');


function render(list) {
resultsEl.innerHTML = '';
list.forEach(item => {
const el = document.createElement('div');
el.className = 'item';
el.innerHTML = `<strong>${item.name}</strong>`;
el.onclick = () => openModal(item);
resultsEl.appendChild(el);
});
}


function openModal(item) {
modalTitle.textContent = item.name;
modalAbout.textContent = item.about;
modal.showModal();
}


qEl.addEventListener('input', () => {
const q = qEl.value.toLowerCase();
render(DATA.filter(d => d.name.toLowerCase().includes(q)));
});


resetBtn.addEventListener('click', () => {
qEl.value = '';
render(DATA);
});


document.getElementById('year').textContent = new Date().getFullYear();
render(DATA);