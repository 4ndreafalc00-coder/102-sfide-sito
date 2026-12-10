const CATS = [
 ["Conoscersi meglio",["Raccontami un ricordo d'infanzia.","Dimmi 5 cose che ami di me.","Disegnami senza guardare il foglio.","Scambio telefono: per 10 minuti scegli una canzone dalla mia playlist che pensi mi rappresenti.","Scrivi una lettera da leggere tra un anno.","Racconta il giorno più bello della tua vita.","Dimmi il tuo sogno più grande.","Descrivimi con 3 parole.","Scriviamo una lista di 20 obiettivi da fare insieme.","Raccontami qual è stata la tua prima impressione di me."]],
 ["Divertimento",["Chi riesce a dire più parole che iniziano con la stessa lettera in un minuto?","Balla con me per una canzone.","Facciamo un karaoke.","Guarda un film scelto dall'altro.","Hai 2 minuti per sorprendermi con un gesto carino.","Chi riesce a fare più canestri con una pallina di carta nel cestino?","Prova a farmi ridere in 60 secondi.","Gioca a \"Non ho mai\".","Facciamo una gara di smorfie.","Scatta 10 foto buffe insieme."]],
 ["Dolci gesti",["Dammi un abbraccio di un minuto.","Scrivimi un bigliettino dolce.","Fammi un complimento sincero.","Guardiamoci negli occhi per un minuto.","Scrivimi una dedica sul retro di una nostra foto.","Scrivimi un messaggio da leggere quando avrò una brutta giornata.","Fammi ascoltare una canzone che ti fa pensare a me e spiegami perché.","Sediamoci su una panchina e inventiamo la storia delle persone che passano.","Facciamo una foto nello stesso posto ogni volta che ci torniamo.","Inventiamo una frase segreta che solo noi capiamo."]],
 ["Mini appuntamenti",["Gelato insieme.","Scegliamo un posto a caso sulla mappa e immaginiamo di andarci in vacanza.","Entriamo in un negozio e scegliamo un regalo da meno di 5€.","Facciamo una partita a bowling o biliardino (se possibile).","Entriamo in un negozio e ognuno deve trovare un oggetto che rappresenti l'altro.","Facciamo una lista delle 10 cose che ci fanno ridere di più.","Andiamo a comprare un gelato e ognuno sceglie il gusto dell'altro.","Troviamo un posto perfetto dove tornare ogni anno.","Crea un \"buono jolly\" da regalare all'altro.","Hai 30 secondi per dire il maggior numero possibile di cose che ami dell'altro."]],
 ["Creatività",["Disegniamo il nostro futuro.","Scriviamo 10 domande sul nostro futuro e rispondiamo entrambi.","Disegniamo il ritratto dell'altro in 2 minuti.","Inventiamo un gioco tutto nostro.","Facciamo un collage di foto.","Costruiamo una capsula del tempo.","Disegna il nostro appuntamento ideale.","Inventiamo un logo o un simbolo che rappresenti la nostra coppia.","Creiamo una lista delle nostre frasi preferite.","Scrivi una poesia (anche buffa)."]],
 ["Avventure",["Camminiamo scegliendo ogni incrocio a caso.","Passeggiata senza meta.","Organizza una piccola sorpresa senza dire dove stiamo andando.","Andiamo in biblioteca e scegliamo un libro da sfogliare insieme.","Guardiamo le nuvole e immaginiamo cosa rappresentano.","Scriviamo una pagina su come immaginiamo la nostra relazione tra 5 anni.","Troviamo un posto perfetto per fare una foto insieme.","Facciamo una foto nello stesso punto ma con una posa completamente diversa dal solito.","Scriviamo una lista di 25 cose che vogliamo fare almeno una volta nella vita.","Fai una caccia al tesoro."]],
 ["Social e ricordi",["Ricrea una vecchia foto.","Scatta una foto \"da copertina\".","Crea un reel divertente.","Fai una foto con lo stesso outfit.","Scrivi una lista dei nostri ricordi preferiti.","Crea un album digitale.","Registra un messaggio vocale per il futuro.","Scatta una foto ogni ora per un giorno.","Scriviamo una lista delle nostre tradizioni di coppia.","Crea un hashtag tutto nostro."]],
 ["Sfide veloci",["Gioco delle 20 domande: uno pensa a qualcosa e l'altro deve indovinare.","Trova cinque cose che abbiamo in comune in meno di un minuto.","Raccontami un ricordo che ti fa sempre sorridere.","Fammi un complimento senza ripetere parole già usate.","Prova a imitare il mio modo di parlare.","Indovina cosa sto pensando con tre domande.","Scrivimi un messaggio come se fossimo tra dieci anni.","Trova un oggetto che ti ricorda me e spiegami perché.","Descrivi il nostro primo appuntamento come se fosse una scena di un film.","Inventa una missione segreta da fare insieme entro una settimana.","Trova il mio pregio più grande e spiegamelo.","Facciamo una lista di 10 sogni da realizzare insieme."]],
 ["Serata film",["Non baciarci durante Avengers Endgame."]],
 ["Finale",["Niente telefono per un'ora.","Lancia una moneta: chi vince sceglie la prossima uscita insieme.","Conta fino a 20 guardandoci negli occhi senza ridere.","Vestiti con il colore preferito dell'altro.","Fai 20 selfie e scegli il migliore.","Inventa una stretta di mano.","Insegna all'altro una tua abilità.","Creiamo una playlist di 10 canzoni nuove che non conoscevamo e scegliamo la nostra preferita.","Scriviamoci una lettera da aprire il prossimo anno.","Registriamo un breve video messaggio per il nostro \"noi del futuro\".","Organizza un appuntamento a sorpresa: l'altro scoprirà la destinazione solo quando arriverete.","Guarda il nostro film preferito.","Ricrea il nostro primo appuntamento.","Scriviamo gli obiettivi della coppia.","Disegniamo la casa dei sogni.","Facciamo un elenco dei posti da visitare.","Scrivi una promessa per il futuro.","Apri una pagina a caso del quaderno e rifai quella sfida.","Scrivi come ti senti dopo aver completato tutte le sfide."]]
];
const EMOJI = ["🧠","🎉","💌","🍦","🎨","🧭","📸","⚡","🎬","🏁"];
const CH = []; let n = 0;
CATS.forEach(([c, arr], ci) => arr.forEach(t => CH.push({ id: ++n, cat: ci, text: t })));

const $ = s => document.querySelector(s);
const LS = "sfide-asia-andrea";
let state = {}, songs = [], filter = -1;
try { const d = JSON.parse(localStorage.getItem(LS) || "{}"); state = d.state || {}; songs = d.songs || []; } catch (e) {}
const save = () => { try { localStorage.setItem(LS, JSON.stringify({ state, songs })); } catch (e) { toast("Memoria piena: impossibile salvare."); } };
const get = id => state[id] || (state[id] = { done: false, date: "", stars: 0, note: "" });

/* ---------- foto in IndexedDB ---------- */
let db;
const dbReq = indexedDB.open("sfide-foto", 1);
dbReq.onupgradeneeded = () => dbReq.result.createObjectStore("p");
const dbReady = new Promise(r => { dbReq.onsuccess = () => { db = dbReq.result; r(); }; dbReq.onerror = () => r(); });
const tx = (m, f) => new Promise(res => { if (!db) return res(); const q = f(db.transaction("p", m).objectStore("p")); q.onsuccess = () => res(q.result); q.onerror = () => res(); });
const putPhoto = (id, blob) => tx("readwrite", s => s.put(blob, id));
const getPhoto = id => tx("readonly", s => s.get(id));
const delPhoto = id => tx("readwrite", s => s.delete(id));
function shrink(file, max = 900) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => res(b), "image/jpeg", .8);
    };
    img.src = URL.createObjectURL(file);
  });
}

/* ---------- effetti ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PETALS = ["🌸", "🌷", "🌹", "💮", "❤️", "💗", "🌺", "💕"];
function petal() {
  if (reduce || document.hidden) return;
  const p = document.createElement("span"); p.className = "petal";
  p.textContent = PETALS[Math.random() * PETALS.length | 0];
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = 14 + Math.random() * 18 + "px";
  p.style.opacity = .55 + Math.random() * .4;
  p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
  p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
  const d = 9 + Math.random() * 9; p.style.animationDuration = d + "s";
  $("#petals").appendChild(p); setTimeout(() => p.remove(), d * 1000);
}
setInterval(petal, 900);
function burst(x, y, set = ["💖", "🌸", "✨", "💗", "🌷"], count = 14) {
  if (reduce) return;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span"); b.className = "burst";
    b.textContent = set[i % set.length]; b.style.left = x + "px"; b.style.top = y + "px";
    const a = Math.random() * 6.28, r = 60 + Math.random() * 90;
    b.style.setProperty("--bx", Math.cos(a) * r + "px"); b.style.setProperty("--by", Math.sin(a) * r - 40 + "px");
    b.style.setProperty("--rot", Math.random() * 360 + "deg");
    document.body.appendChild(b); setTimeout(() => b.remove(), 1000);
  }
}
addEventListener("click", e => { if (!e.target.closest("button,input,label,a,.photo,select")) burst(e.clientX, e.clientY, ["💗"], 5); });
function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2800); }

/* ---------- interfaccia ---------- */
function buildTabs() {
  const t = $("#tabs");
  const mk = (i, label) => { const b = document.createElement("button"); b.className = "tab"; b.textContent = label; b.onclick = () => { filter = i; render(); }; b.dataset.i = i; return b; };
  t.append(mk(-1, "Tutte"));
  CATS.forEach(([c], i) => t.append(mk(i, EMOJI[i] + " " + c)));
}
function card(c) {
  const s = get(c.id);
  const el = document.createElement("article");
  el.className = "card" + (s.done ? " done" : ""); el.id = "c" + c.id;
  el.innerHTML = `<span class="num">${c.id}</span><p class="cat">${EMOJI[c.cat]} ${CATS[c.cat][0]}</p>
  <p class="txt"></p>
  <label class="check"><input type="checkbox" ${s.done ? "checked" : ""}> Fatta!</label>
  <div class="row"><label>Data <input type="date" value="${s.date}"></label><span class="stars" aria-label="Quanto ci è piaciuta?"></span></div>
  <div class="photo" tabindex="0" role="button" aria-label="Aggiungi foto"><span>📷 Aggiungi un ricordo</span><input type="file" accept="image/*" hidden></div>
  <input class="note" placeholder="Scrivi un pensiero…" value="" maxlength="200">`;
  el.querySelector(".txt").textContent = c.text;
  el.querySelector(".note").value = s.note;
  const stars = el.querySelector(".stars");
  const paint = () => stars.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i < s.stars));
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement("button"); b.textContent = "★"; b.setAttribute("aria-label", i + " stelline");
    b.onclick = e => { s.stars = s.stars === i ? 0 : i; if (s.stars && !s.done) toggle(true); paint(); save(); stats(); burst(e.clientX, e.clientY, ["⭐"], 6); };
    stars.append(b);
  }
  paint();
  const cb = el.querySelector(".check input");
  function toggle(v) { s.done = v; cb.checked = v; el.classList.toggle("done", v); if (v && !s.date) { s.date = new Date().toISOString().slice(0, 10); el.querySelector("[type=date]").value = s.date; } }
  cb.onchange = e => { toggle(cb.checked); save(); stats(); if (cb.checked) { const r = cb.getBoundingClientRect(); burst(r.left + 15, r.top + 15); } };
  el.querySelector("[type=date]").onchange = e => { s.date = e.target.value; save(); };
  el.querySelector(".note").oninput = e => { s.note = e.target.value; save(); };
  const ph = el.querySelector(".photo"), fi = ph.querySelector("input");
  const show = blob => {
    ph.classList.add("has"); ph.innerHTML = `<img alt="Ricordo della sfida ${c.id}"><button class="rm" aria-label="Rimuovi foto">✕</button>`;
    ph.querySelector("img").src = URL.createObjectURL(blob);
    ph.querySelector(".rm").onclick = async e => { e.stopPropagation(); await delPhoto(c.id); ph.classList.remove("has"); ph.innerHTML = `<span>📷 Aggiungi un ricordo</span>`; ph.append(fi); };
  };
  ph.onclick = e => { if (e.target.tagName === "IMG") { $("#lightbox img").src = e.target.src; $("#lightbox").hidden = false; } else if (!ph.classList.contains("has")) fi.click(); };
  ph.onkeydown = e => { if (e.key === "Enter") ph.click(); };
  fi.onchange = async () => {
    if (!fi.files[0]) return; const b = await shrink(fi.files[0]); await putPhoto(c.id, b); show(b);
    if (!s.done) { toggle(true); save(); stats(); } toast("Foto salvata nel quaderno 💕");
  };
  dbReady.then(() => getPhoto(c.id)).then(b => b && show(b));
  return el;
}
function render() {
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", +b.dataset.i === filter));
  const g = $("#grid"); g.innerHTML = "";
  CH.filter(c => filter < 0 || c.cat === filter).forEach(c => g.append(card(c)));
}
function pts(list) { return list.reduce((a, c) => { const s = state[c.id]; return a + (s && s.done ? 1 + s.stars : 0); }, 0); }
function stats() {
  const done = CH.filter(c => state[c.id] && state[c.id].done).length, total = pts(CH);
  $("#totalPts").textContent = total; $("#doneCount").textContent = done; $("#allCount").textContent = CH.length;
  $("#bar").style.width = done / CH.length * 100 + "%";
  $("#catScores").innerHTML = CATS.map(([name], i) => `<li>${EMOJI[i]} ${name}: <b>${pts(CH.filter(c => c.cat === i))}</b> punti</li>`).join("");
  $("#finalPts").textContent = total;
  const open = done === CH.length;
  $("#diploma").classList.toggle("open", open);
  if (open) $("#diplomaDate").textContent = new Date().toLocaleDateString("it-IT");
  if (open && !stats.shown) { stats.shown = 1; for (let i = 0; i < 6; i++) setTimeout(() => burst(innerWidth * Math.random(), innerHeight * .5, ["🌹", "💖", "🎉", "🌸"], 20), i * 250); }
}

/* ---------- jolly ---------- */
$("#jolly").onclick = e => {
  const todo = CH.filter(c => !(state[c.id] && state[c.id].done));
  if (!todo.length) return toast("Le avete fatte tutte! Rifatene una a caso 💞");
  const c = todo[Math.random() * todo.length | 0];
  filter = -1; render();
  const el = $("#c" + c.id); el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash");
  burst(e.clientX, e.clientY, ["🎲", "💗", "✨"]); toast(`Sfida ${c.id}: tocca a voi!`);
};

/* ---------- canzoni ---------- */
function songsRender() {
  const ul = $("#songList");
  if (!songs.length) { ul.innerHTML = `<li><span class="info">Ancora nessuna canzone. Aggiungete la prima qui sopra 🎶</span></li>`; return; }
  ul.innerHTML = "";
  songs.forEach((s, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="disc">💿</span><div class="info"><b></b><small></small><small class="why"></small></div><button aria-label="Elimina">🗑️</button>`;
    li.querySelector("b").textContent = s.title + (s.artist ? " · " + s.artist : "");
    li.querySelectorAll("small")[0].textContent = s.who;
    const w = li.querySelector(".why");
    w.textContent = s.why ? "“" + s.why + "”" : "";
    if (s.link) { const a = document.createElement("a"); a.href = s.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Ascolta ▶"; w.after(a); }
    li.querySelector("button").onclick = () => { songs.splice(i, 1); save(); songsRender(); };
    ul.append(li);
  });
}
$("#songForm").onsubmit = e => {
  e.preventDefault();
  songs.unshift({ title: $("#sTitle").value.trim(), artist: $("#sArtist").value.trim(), link: $("#sLink").value.trim(), who: $("#sWho").value, why: $("#sWhy").value.trim() });
  e.target.reset(); save(); songsRender(); toast("Canzone aggiunta 🎵"); burst(innerWidth / 2, innerHeight / 2, ["🎵", "💗", "🎶"]);
};

$("#lightbox").onclick = () => $("#lightbox").hidden = true;
$("#reset").onclick = async () => {
  if (!confirm("Vuoi davvero azzerare tutto? Spunte, foto e canzoni verranno cancellate.")) return;
  state = {}; songs = []; save(); await dbReady; await tx("readwrite", s => s.clear()); stats.shown = 0; render(); stats(); songsRender();
};

buildTabs(); render(); stats(); songsRender();
for (let i = 0; i < 10; i++) setTimeout(petal, i * 200);
