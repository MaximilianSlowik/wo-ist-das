// Gemeinsam für Handy und Spielleitung: Verbindung zu Firebase und verständliche Fehlermeldungen
const configFehlt = () => {
  if (typeof firebaseConfig === 'undefined') return 'config.js fehlt oder enthält einen Tippfehler.';
  const leer = ['apiKey', 'databaseURL', 'projectId'].filter(k => !firebaseConfig[k] || firebaseConfig[k].includes('HIER-EINSETZEN'));
  return leer.length ? 'In handy/config.js fehlt noch: ' + leer.join(', ') + '.' : '';
};
const fehlerText = e => {
  const c = String(e && (e.code || e.message) || e);
  if (/operation-not-allowed|configuration-not-found|admin-restricted/.test(c)) return 'Die anonyme Anmeldung ist in Firebase noch nicht aktiviert.';
  if (/api-key/.test(c)) return 'Der apiKey in config.js stimmt nicht.';
  if (/permission.denied/i.test(c)) return 'Firebase lehnt den Zugriff ab. Wurden die Regeln schon hochgeladen?';
  if (/network/.test(c)) return 'Keine Internetverbindung.';
  return 'Fehler: ' + c;
};
async function verbinden() {
  const f = configFehlt(); if (f) throw new Error(f);
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const da = await new Promise(r => { const stop = auth.onAuthStateChanged(u => { stop(); r(u); }); });
  const u = da || (await auth.signInAnonymously()).user;
  return { db: firebase.database(), uid: u.uid };
}
