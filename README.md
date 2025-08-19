# Giro Pescheria – v7 (Firebase) – PWA offline + Cloud gratis

Questa versione salva **giri** e **assortimento** su **Firebase Firestore** (piano gratuito).  
Funziona **offline** grazie alla persistenza integrata; quando torni online, si sincronizza.

## Cosa c’è
- Cloud **Firestore**: prodotti, giri, movimenti.
- Offline: persistenza IndexedDB (anche senza rete).
- Storico giri con **data nel nome** (es. `Giro scadenze 2025-08-20 09:30`).
- Modifica/Elimina **movimenti**; chiudi/riapri/elimina **giri** (password `COMI1234`).
- Gestione **Assortimento**: attiva/disattiva, **elimina** prodotto, aggiungi nuovo.
- Filtro **Famiglia** separato.
- Export **Excel (.xlsx)**: `Inventario`, `Solo SAS`, `Riepilogo`.
- Condividi o invia via **EmailJS** (opzionale).
- UI “grande” per tablet Android.

## Setup Firebase (GRATIS)
1. Vai su Firebase Console → **Create project** (gratuito).
2. Aggiungi una **Web App** (icona `</>`), copia la **config**.
3. In Firestore, crea il database. Per iniziare, usa le **regole in test mode**.
4. Nella tua repo, apri **`firebase-config.js`** e incolla la config:
   ```js
   window.FIREBASE_CONFIG = { apiKey:'...', authDomain:'...', projectId:'...', ... }
   ```
   (Imposta anche `window.ORG_ID = 'il-tuo-id-azienda'` oppure salvalo dalla Home).
5. Pubblica con GitHub Pages (root `/`).

### Regole (minime) di esempio – solo per test
> **⚠️ Attenzione**: Aprono il DB. Per produzione, configura regole più restrittive.
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // TEST MODE
    }
  }
}
```

## Caricare l’assortimento iniziale
- Vai in **Assortimento** → **“Importa da products.json (se vuoto)”**.
- Porta dentro i prodotti del file `products.json` nella collection `products`.

## Struttura Firestore
- `products` (docId = codice o generato): `{ id, name, um, tipo, codice, active, org }`
- `sessions/{sessionId}`: `{ id, name, dateISO, status, org }`
  - `records/{recordId}`: `{ productId, productName, qty, um, type, sasDate, notes, ts, org }`

## Deploy su GitHub
Carica nella repo (branch `main`):
- `index.html`, `sw.js`, `manifest.webmanifest`, `firebase-config.js`
- `products.json`, cartella `assets/`, `README.md`

Poi **Settings → Pages** → Branch `main`, cartella `/ (root)`.

Buon giro! 🐟
