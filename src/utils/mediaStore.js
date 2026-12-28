/**
 * Client-Side Media Store (IndexedDB)
 * ---------------------------------------------------------------------------
 * Allows the portfolio owner to upload, preview, replace, and remove real
 * photographs and project screenshots (JPG, PNG, WebP) directly in the browser
 * without size limits of localStorage, while keeping static file paths in
 * src/data/portfolio.js as the permanent publishing source.
 */

const DB_NAME = 'eac_portfolio_media_v1';
const STORE_NAME = 'images';
const DB_VERSION = 1;

export const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_EXTENSIONS = '.jpg,.jpeg,.png,.webp';

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'slotId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function validateImageFile(file) {
  if (!file) return { valid: false, reason: 'No file selected.' };
  const nameLower = (file.name || '').toLowerCase();
  const extOk =
    nameLower.endsWith('.jpg') ||
    nameLower.endsWith('.jpeg') ||
    nameLower.endsWith('.png') ||
    nameLower.endsWith('.webp');
  const mimeOk = ALLOWED_MIME_TYPES.includes(file.type);

  if (!mimeOk && !extOk) {
    return {
      valid: false,
      reason: 'Please choose a JPG, PNG, or WebP image file.',
    };
  }
  return { valid: true };
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function loadAllStoredMedia() {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const map = {};
        for (const record of req.result || []) {
          map[record.slotId] = record;
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

export async function saveMediaSlot(slotId, file) {
  const check = validateImageFile(file);
  if (!check.valid) {
    throw new Error(check.reason);
  }
  const dataUrl = await readFileAsDataUrl(file);
  const record = {
    slotId,
    dataUrl,
    fileName: file.name,
    mimeType: file.type || 'image/*',
    updatedAt: Date.now(),
  };

  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Still return record for in-session preview if storage is restricted
  }

  return record;
}

export async function removeMediaSlot(slotId) {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(slotId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage unavailability
  }
}

export async function clearAllStoredMedia() {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}
