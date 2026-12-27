// Stellt aus der Sammlung ein Zufallsspiel zusammen und holt Fotos, Bildnachweise und Fakten live von Wikipedia und Wikimedia Commons.
const ZUFALL = (() => {
  const sicher = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const mischen = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const KEINE_STADT = ['Ella', 'Graubünden', 'Kyffhäuser', 'Laboe', 'Michigan', 'Vogtland', 'Detmold'];
  const NAH = { s: 'dm', m: 's', g: 'dr', t: 'sg', i: 'hg', h: 'ir', r: 'hg', d: 'sg', k: 'wc', w: 'kb', b: 'cw', c: 'bw' };
  const eintrag = z => {
    const de = z.startsWith('de:'), [titel, ort, art] = z.replace(/^de:/, '').split('|'), [platz, rest] = ort.split(', ');
    return { id: (de ? 'de:' : '') + titel, de, titel, label: platz === rest ? platz : ort, land: rest || platz, stufe: +art[0], thema: art[1], stadt: 'sm'.includes(art[1]) && !KEINE_STADT.includes(platz) };
  };
  const alle = SAMMLUNG.map(eintrag).concat(FESTE.map(([spiel, nr, stufe, thema]) => {
    const f = SPIELE.find(s => s.id === spiel)?.fragen[nr]; if (!f) return null;
    return { id: spiel + '-' + nr, de: spiel === 'deutschland', label: f.o[f.k], land: f.o[f.k].split(', ').pop(), stufe, thema, stadt: false, fest: f };
  }).filter(Boolean));
  const region = land => Object.keys(REGIONEN).find(r => REGIONEN[r].includes(land)) || land;
  const passend = o => alle.filter(e => (o.thema === 'alles' || e.de === (o.thema === 'de')) && (o.art === 'alles' || e.stadt === (o.art === 'stadt')) && (o.niveau === 'mix' || e.stufe === +o.niveau));

  // Erst ungespielte Fotos, im Mix 60 % leicht, 20 % mittel, 20 % schwer. Kein Ort doppelt.
  function ziehen(o, n, gespielt) {
    const alt = new Set(gespielt), topf = [...mischen(passend(o).filter(e => !alt.has(e.id))), ...mischen(passend(o).filter(e => alt.has(e.id)))], raus = [], orte = new Set();
    const nimm = (anz, stufe) => { for (const e of topf) { if (anz <= 0) break; if (raus.includes(e) || orte.has(e.label) || stufe && e.stufe !== stufe) continue; raus.push(e); orte.add(e.label); anz--; } };
    if (o.niveau === 'mix') { const m = Math.round(n * .2), s = Math.round(n * .2); nimm(n - m - s, 1); nimm(m, 2); nimm(s, 3); }
    nimm(n - raus.length);
    return raus;
  }
  // Falsche Antworten: je schwerer die Frage, desto ähnlicher sind Motiv und Region
  function antworten(e) {
    const land = x => x.de ? x.label : x.land, ok = [], benutzt = new Set([land(e)]);
    const wert = x => { let w = Math.random() * 2; if (x.thema === e.thema) w += 4; else if (NAH[e.thema]?.includes(x.thema)) w += 2;
      const nah = e.de ? x.land === e.land : region(x.land) === region(e.land); return w + (e.stufe === 3 ? (nah ? 3 : 0) : e.stufe === 1 ? (nah ? 0 : 1.5) : 0); };
    for (const [x] of alle.filter(x => x.de === e.de && (!e.stadt || x.stadt)).map(x => [x, wert(x)]).sort((a, b) => b[1] - a[1])) {
      if (ok.length === 3) break; if (benutzt.has(land(x))) continue; benutzt.add(land(x)); ok.push(x.label); }
    return mischen([e.label, ...ok]);
  }
  async function api(seite, p) {
    const daten = {}; let weiter = {}; const um = {}, seiten = {};
    for (let i = 0; weiter && i < 8; i++) {
      const r = await fetch(`https://${seite}/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', redirects: 1, ...p, ...weiter }));
      if (!r.ok) throw new Error('Wikipedia antwortet nicht (' + r.status + ')');
      const j = await r.json(); for (const k of ['normalized', 'redirects']) for (const n of j.query?.[k] || []) um[n.from] = n.to;
      for (const s of j.query?.pages || []) seiten[s.title] = { ...seiten[s.title], ...s }; weiter = j.continue;
    }
    return t => { for (let i = 0; um[t] && um[t] !== t && i < 4; i++) t = um[t]; return seiten[t]; };
  }
  const nurText = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
  function kurz(t) {
    t = (t || '').replace(/\s+/g, ' ').replace(/ ?\[[^\[\]]*\]/g, '').trim().replace(/^[a-z0-9]{2,6} (?=[A-ZÄÖÜ])/, ''); for (let i = 0; i < 4; i++) t = t.replace(/ ?\([^()]*\)/g, ''); t = t.replace(/ ([,.;])/g, '$1');
    if (/[()]/.test(t.slice(0, 260))) return '';
    let s = ''; for (const m of t.matchAll(/.*?(?:[a-zäöüß]{3}|[a-zäöü%²)“"]{2}|\d{4})[.!?](?= [A-ZÄÖÜ„]|$)/g)) { if ((s + m[0]).length > 240) break; s += m[0]; if (s.length > 110) break; }
    return s.length > 30 ? s.trim() : '';
  }
  const laden = url => new Promise(r => { const b = new Image(); let t = setTimeout(() => r(false), 20000); b.onload = () => { clearTimeout(t); r(b.naturalWidth > 300); }; b.onerror = () => { clearTimeout(t); r(false); }; b.src = url; });

  async function details(liste) {
    const netz = liste.filter(e => !e.fest), en = netz.filter(e => !e.de), de = netz.filter(e => e.de), titel = l => l.map(e => e.titel).join('|');
    const [a, b] = await Promise.all([en.length ? api('en.wikipedia.org', { prop: 'pageimages|langlinks|coordinates', piprop: 'name', pilimit: 50, lllang: 'de', lllimit: 500, colimit: 500, titles: titel(en) }) : null,
      de.length ? api('de.wikipedia.org', { prop: 'pageimages|coordinates', piprop: 'name', pilimit: 50, colimit: 500, titles: titel(de) }) : null]);
    const info = new Map(); for (const e of netz) { const s = (e.de ? b : a)(e.titel); if (s?.pageimage) info.set(e, { datei: 'File:' + s.pageimage.replace(/_/g, ' '), name: e.de ? s.title : s.langlinks?.[0]?.title, ort: s.coordinates?.[0] }); }
    const da = [...info.values()], namen = da.map(i => i.name).filter(Boolean);
    const [c, d] = await Promise.all([da.length ? api('commons.wikimedia.org', { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: 1280, iiextmetadatafilter: 'Artist|LicenseShortName', titles: da.map(i => i.datei).join('|') }) : null,
      namen.length ? api('de.wikipedia.org', { prop: 'extracts', exintro: 1, explaintext: 1, exlimit: 20, titles: namen.join('|') }).catch(() => null) : null]);
    return liste.map(e => {
      if (e.fest) return { ...e.fest, id: e.id };
      const i = info.get(e), s = i && c(i.datei), b = s?.imageinfo?.[0]; if (!b || !/jpeg|png/.test(b.mime) || b.width < 600) return null;
      const f = i.name && d ? kurz(d(i.name)?.extract) : '', m = b.extmetadata || {}, wer = nurText(m.Artist?.value).replace(/^No machine-readable author provided\. (.*?) assumed.*$/, '$1').replace(/ \(talk · contribs\)/, '').slice(0, 80) || 'unbekannt', wiki = 'https://de.wikipedia.org/wiki/' + encodeURIComponent((i.name || '').replace(/ /g, '_'));
      return { id: e.id, bild: b.thumburl || b.url, label: e.label, name: (i.name || e.titel).replace(/ \([^)]*\)$/, ''), stadt: e.stadt, e, ort: i.ort, f: sicher(f),
        q: `Foto: ${sicher(wer)}, <a href="${sicher(b.descriptionurl)}" target="_blank" rel="noopener">Wikimedia Commons</a>, ${sicher(nurText(m.LicenseShortName?.value))}` + (f ? `. Text: <a href="${sicher(wiki)}" target="_blank" rel="noopener">Wikipedia</a>, CC BY-SA 4.0, gekürzt` : '') };
    });
  }
  const km = (a, b) => { const g = Math.PI / 180, x = Math.sin(a.lat * g) * Math.sin(b.lat * g) + Math.cos(a.lat * g) * Math.cos(b.lat * g) * Math.cos((a.lon - b.lon) * g); return 6371 * Math.acos(Math.min(1, x)); };

  async function spiel(o, gespielt) {
    const gezogen = ziehen(o, Math.min(o.anzahl + 5, 20), gespielt); if (!gezogen.length) throw new Error('Zu dieser Auswahl gibt es keine Fragen.');
    // Die ersten sind das Spiel im richtigen Mix, die übrigen sind Reserve für Fotos, die nicht laden
    const kern = ziehen(o, o.anzahl, gespielt), liste = [...kern, ...gezogen.filter(e => !kern.some(k => k.label === e.label))].slice(0, 20);
    const roh = (await details(liste)).filter(Boolean), da = await Promise.all(roh.map(r => laden(r.bild))), gut = mischen(roh.filter((r, i) => da[i]).slice(0, o.anzahl));
    if (!gut.length) throw new Error('Die Fotos konnten nicht geladen werden. Prüfe die Internetverbindung.');
    const fragen = gut.map(r => {
      if (!r.e) { const richtig = r.o[r.k], l = mischen(r.o); return { id: r.id, bild: r.bild, o: l, k: l.indexOf(richtig), t: r.t, f: r.f, q: r.q, frage: 'Wo ist das?' }; }
      const l = antworten(r.e); return { id: r.id, bild: r.bild, o: l.map(sicher), k: l.indexOf(r.label), t: sicher(r.label.includes(r.name) || r.name === r.label ? r.label : r.name + ' – ' + r.label), f: r.f, q: r.q, ort: r.ort, frage: r.stadt ? 'Welche Stadt ist das?' : 'Wo ist das?' };
    });
    const p = fragen.map((q, i) => ({ i: i + 1, c: q.ort })).filter(x => x.c); let best = null;
    for (const a of p) for (const b of p) if (a.i < b.i) { const d = km(a.c, b.c); if (!best || d > best.d) best = { d, a: a.i, b: b.i }; }
    const stufe = best && best.d > 3000 ? 100 : 10;
    return { fragen, stich: best ? `Wie viele Kilometer Luftlinie liegen zwischen dem Ort aus Foto ${best.a} und dem aus Foto ${best.b}?` : 'Wie viele Kilometer lang ist der Äquator?', loesung: best ? `rund ${(Math.round(best.d / stufe) * stufe).toLocaleString('de-DE')} km` : 'rund 40.075 km' };
  }
  return { alle, passend, ziehen, antworten, spiel, kurz };
})();
