// Fotos de progresso (frente, lado, costas), guardadas só neste celular, no
// IndexedDB: não entram no backup (fotos estourariam o limite do Firestore) e
// se perdem se o app for desinstalado ou o celular trocado.
import { todayString, formatDateBR } from './utils.js';
import { confirmDialog } from './dialog.js';

const DB_NAME = 'treino-fotos';
const STORE = 'photos';
const MAX_SIDE = 900;
export const POSES = [['frente', 'Frente'], ['lado', 'Lado'], ['costas', 'Costas']];

let dbPromise = null;
function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { dbPromise = null; reject(req.error); };
    });
  }
  return dbPromise;
}

async function tx(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const result = fn(t.objectStore(STORE));
    t.oncomplete = () => resolve(result && 'result' in result ? result.result : undefined);
    t.onerror = () => reject(t.error);
  });
}

export const listPhotos = () => tx('readonly', store => store.getAll());
export const savePhoto = photo => tx('readwrite', store => store.put(photo));
export const deletePhoto = id => tx('readwrite', store => store.delete(id));

// Diminui a foto (celular tira 4000px) para caber muitas no aparelho.
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.82));
}

// Uma foto por pose e por dia: tirar de novo no mesmo dia substitui.
export async function addPhoto(file, pose, date = todayString()) {
  const blob = await shrink(file);
  await savePhoto({ id: `${date}:${pose}`, date, pose, blob });
}

const state = { pose: 'frente', before: null, after: null };
const urls = [];

function imgHtml(photo, label) {
  if (!photo) return `<div class="photo-slot empty">${label}<br>sem foto</div>`;
  const url = URL.createObjectURL(photo.blob);
  urls.push(url);
  return `<figure class="photo-slot"><img src="${url}" alt="${label}: ${formatDateBR(photo.date)}">
    <figcaption>${label} · ${formatDateBR(photo.date)}<button type="button" class="photo-del" data-photo-del="${photo.id}" aria-label="Apagar foto de ${formatDateBR(photo.date)}">Apagar</button></figcaption></figure>`;
}

// Cartão em Meu Corpo: escolher a pose, tirar/adicionar foto e comparar duas datas.
export async function renderPhotosCard(box) {
  urls.splice(0).forEach(u => URL.revokeObjectURL(u));
  let photos = [];
  try { photos = await listPhotos(); } catch (e) { box.innerHTML = ''; return; }
  const ofPose = photos.filter(p => p.pose === state.pose).sort((a, b) => a.date < b.date ? -1 : 1);
  const dates = ofPose.map(p => p.date);
  if (!dates.includes(state.before)) state.before = dates[0] || null;
  if (!dates.includes(state.after)) state.after = dates[dates.length - 1] || null;
  const byDate = d => ofPose.find(p => p.date === d);
  const options = sel => dates.map(d => `<option value="${d}" ${d === sel ? 'selected' : ''}>${formatDateBR(d)}</option>`).join('');
  box.innerHTML = `
    <div class="body-card-title">Fotos de progresso</div>
    <p class="photo-note">Ficam só neste celular: não vão para o backup.</p>
    <div class="photo-poses">${POSES.map(([id, label]) => `<button type="button" class="catalog-chip ${id === state.pose ? 'active' : ''}" data-photo-pose="${id}">${label}</button>`).join('')}</div>
    ${dates.length > 1 ? `<div class="photo-pick">
      <select data-photo-pick="before" aria-label="Foto de antes">${options(state.before)}</select>
      <select data-photo-pick="after" aria-label="Foto de depois">${options(state.after)}</select>
    </div>` : ''}
    <div class="photo-compare">
      ${dates.length > 1 ? imgHtml(byDate(state.before), 'Antes') + imgHtml(byDate(state.after), 'Depois') : imgHtml(byDate(dates[0]), 'Hoje')}
    </div>
    <label class="save-btn secondary-btn photo-add">Adicionar foto de ${POSES.find(p => p[0] === state.pose)[1].toLowerCase()}
      <input type="file" accept="image/*" id="photoInput" hidden>
    </label>`;
}

export function bindPhotosCard(box) {
  box.addEventListener('click', async e => {
    const pose = e.target.closest('[data-photo-pose]');
    if (pose) { state.pose = pose.dataset.photoPose; state.before = state.after = null; renderPhotosCard(box); return; }
    const del = e.target.closest('[data-photo-del]');
    if (del) {
      const ok = await confirmDialog({ title: 'Apagar esta foto?', text: 'Ela só existe neste celular. Não dá para desfazer.', confirmLabel: 'Apagar foto', danger: true });
      if (!ok) return;
      await deletePhoto(del.dataset.photoDel);
      renderPhotosCard(box);
    }
  });
  box.addEventListener('change', async e => {
    const pick = e.target.closest('[data-photo-pick]');
    if (pick) { state[pick.dataset.photoPick] = pick.value; renderPhotosCard(box); return; }
    if (e.target.id === 'photoInput' && e.target.files[0]) {
      await addPhoto(e.target.files[0], state.pose);
      state.after = todayString();
      renderPhotosCard(box);
    }
  });
}
