/**
 * IndexedDB binary storage for real 3D scanned dish models (.glb / .gltf / .usdz).
 *
 * Why IndexedDB instead of localStorage?
 * Real 3D food scans from Polycam / KIRI Engine / Scaniverse are typically 2 MB - 25 MB each.
 * localStorage caps out at ~5 MB total, whereas IndexedDB safely stores hundreds of MB of Blobs.
 *
 * Supports two URL formats seamlessly:
 *  - "idb://glb/<productId>" or "idb://usdz/<productId>"  -> loaded from IndexedDB
 *  - "/models/plat.glb" or "https://..."                  -> loaded directly via HTTP(S)
 */

const DB_NAME = 'zakatel_3d_models_db'
const DB_VERSION = 1
const STORE_NAME = 'models'

export const IDB_PREFIX = 'idb://'

export interface StoredModelRecord {
  key: string
  blob: Blob
  fileName: string
  mimeType: string
  sizeBytes: number
  updatedAt: number
}

function openModelsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB non disponible sur ce navigateur.'))
      return
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Impossible d’ouvrir IndexedDB.'))
  })
}

export function isIndexedDbModelUrl(url?: string | null): boolean {
  return Boolean(url && url.startsWith(IDB_PREFIX))
}

export function buildModelStorageKey(kind: 'glb' | 'usdz', productId: string): string {
  return `${IDB_PREFIX}${kind}/${productId}`
}

/**
 * Stores a binary 3D model File/Blob in IndexedDB and returns its `idb://...` reference URL.
 */
export async function saveModelFileToStorage(
  kind: 'glb' | 'usdz',
  productId: string,
  file: File | Blob,
  fileName?: string
): Promise<{ url: string; fileName: string; sizeBytes: number }> {
  const db = await openModelsDb()
  const key = buildModelStorageKey(kind, productId)
  const resolvedName =
    fileName || (file instanceof File ? file.name : `${productId}.${kind}`)
  const mimeType =
    file.type || (kind === 'usdz' ? 'model/vnd.usdz+zip' : 'model/gltf-binary')

  const record: StoredModelRecord = {
    key,
    blob: file,
    fileName: resolvedName,
    mimeType,
    sizeBytes: file.size,
    updatedAt: Date.now()
  }

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(record)
    tx.oncomplete = () => {
      db.close()
      resolve({ url: key, fileName: resolvedName, sizeBytes: file.size })
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error || new Error('Erreur lors de la sauvegarde du fichier 3D.'))
    }
  })
}

/**
 * Retrieves a stored binary record from IndexedDB by its `idb://...` key.
 */
export async function getModelRecordFromStorage(
  key: string
): Promise<StoredModelRecord | null> {
  const db = await openModelsDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).get(key)
    req.onsuccess = () => {
      db.close()
      resolve((req.result as StoredModelRecord | undefined) || null)
    }
    req.onerror = () => {
      db.close()
      reject(req.error || new Error('Erreur lors de la lecture du fichier 3D.'))
    }
  })
}

/**
 * Deletes a stored 3D model from IndexedDB (safe no-op if key does not exist).
 */
export async function deleteModelFromStorage(key?: string | null): Promise<void> {
  if (!key || !isIndexedDbModelUrl(key)) return
  try {
    const db = await openModelsDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).delete(key)
      tx.oncomplete = () => {
        db.close()
        resolve()
      }
      tx.onerror = () => {
        db.close()
        reject(tx.error)
      }
    })
  } catch (err) {
    console.warn('Failed to delete 3D model from IndexedDB:', err)
  }
}

/**
 * Resolves either an `idb://...` stored Blob OR a standard HTTP/public URL
 * into a fetchable URL for Three.js GLTFLoader or Apple ARKit Quick Look.
 *
 * Call `revoke()` once you are done with the URL to prevent memory leaks.
 */
export async function resolveModelUrl(
  url?: string | null
): Promise<{ resolvedUrl: string; isObjectUrl: boolean; revoke: () => void } | null> {
  if (!url || !url.trim()) return null

  const trimmed = url.trim()
  if (isIndexedDbModelUrl(trimmed)) {
    const record = await getModelRecordFromStorage(trimmed)
    if (!record) return null
    const objectUrl = URL.createObjectURL(record.blob)
    return {
      resolvedUrl: objectUrl,
      isObjectUrl: true,
      revoke: () => URL.revokeObjectURL(objectUrl)
    }
  }

  return {
    resolvedUrl: trimmed,
    isObjectUrl: false,
    revoke: () => {}
  }
}

export function formatFileSizeMB(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} Ko`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}
