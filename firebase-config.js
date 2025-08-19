// Copia qui la config del tuo progetto Firebase (App Web).
// Trovi i valori su Firebase Console → Build → Firestore → "Add app" (icona web).
// Esempio:
// window.FIREBASE_CONFIG = {
//   apiKey: "AIzaSy...",
//   authDomain: "TUO-PROGETTO.firebaseapp.com",
//   projectId: "TUO-PROGETTO",
//   storageBucket: "TUO-PROGETTO.appspot.com",
//   messagingSenderId: "....",
//   appId: "1:...:web:..."
// };

window.FIREBASE_CONFIG = {
  apiKey: "SOSTITUISCI_ME",
  authDomain: "SOSTITUISCI_ME",
  projectId: "SOSTITUISCI_ME",
  storageBucket: "SOSTITUISCI_ME",
  messagingSenderId: "SOSTITUISCI_ME",
  appId: "SOSTITUISCI_ME"
};

// ID azienda/negozio per separare i dati (può essere un nome breve, es. "DAC")
window.ORG_ID = localStorage.getItem('orgId') || 'default';