(() => {
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const KEY = "treino-ppl-v1";
const ORDEM = ["push", "pull", "legs"];
const OPCOES = ["push", "pull", "legs", "cardio"];
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

const load = () => {
  try { return Object.assign({ feitos: [], cargas: {}, pesos: [], inicio: null, meta: 60 }, JSON.parse(localStorage.getItem(KEY))); }
  catch { return { feitos: [], cargas: {}, pesos: [], inicio: null, meta: 60 }; }
};
let S = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const hoje = () => new Date().toISOString().slice(0, 10);

let view = "hoje";
let tDur = null;
let escolhido = null; // treino escolhido na home (null = o da vez)
let sessao = null; // { tipo, series:{exId:[bool]}, bike:bool }

function proximo() {
  const ult = (S.feitos.filter(f => f.tipo !== "cardio").pop() || {}).tipo;
  if (!ult) return "push";
  return ORDEM[(ORDEM.indexOf(ult) + 1) % 3];
}
// alterna a versão do treino (A/B) a cada vez que o mesmo treino é feito
function versao(tipo) { return S.feitos.filter(f => f.tipo === tipo).length % 2; }
function listaEx(tipo) { const T = TREINOS[tipo]; return versao(tipo) && T.exB ? T.exB : T.ex; }
function semanaDoPlano() {
  if (!S.inicio) return 1;
  return Math.floor((Date.now() - new Date(S.inicio)) / 6048e5) + 1;
}
const nSeries = id => EX[id].series || 3;

function inicioSemana() {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay());
  return d;
}
function feitosNaSemana() {
  const ini = inicioSemana();
  return S.feitos.filter(f => new Date(f.data + "T12:00") >= ini);
}

/* ---------- timer de descanso ---------- */
let tRest = null, tEnd = 0;
function descanso(seg) {
  clearInterval(tRest);
  tEnd = Date.now() + seg * 1000;
  $("#timer").hidden = false;
  const tick = () => {
    const r = Math.max(0, Math.ceil((tEnd - Date.now()) / 1000));
    $("#t-num").textContent = Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0");
    if (r === 0) {
      clearInterval(tRest);
      if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
      setTimeout(() => ($("#timer").hidden = true), 2500);
    }
  };
  tick(); tRest = setInterval(tick, 250);
}
$("#t-plus").onclick = () => (tEnd += 15000);
$("#t-minus").onclick = () => (tEnd -= 15000);
$("#t-skip").onclick = () => { clearInterval(tRest); $("#timer").hidden = true; };

/* ---------- views ---------- */
function render() {
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === view || (view === "treino" && b.dataset.v === "hoje")));
  $("#tabs").style.display = view === "treino" || view === "cardio" ? "none" : "flex";
  if (view === "hoje") vHoje();
  else if (view === "treino") vTreino();
  else if (view === "cardio") vCardio();
  else if (view === "progresso") vProgresso();
  else vDicas();
  window.scrollTo(0, 0);
}

const TITULOS = ["oi, nay! bora?", "hoje é dia de se mexer", "nay, o treino te espera", "um treino de cada vez", "separa a água e bora", "você veio, já é metade", "dia de colar sticker", "nay no comando", "pouco ou muito, o que vale é vir", "hoje tem treino, nay", "bora fazer o corpo sorrir", "sem pressa, mas com vontade"];
function tituloDoDia() {
  const d = new Date();
  return TITULOS[Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) % TITULOS.length];
}

function vHoje() {
  const tipo = escolhido || proximo(), T = TREINOS[tipo];
  const sem = feitosNaSemana();
  const dow = new Date().getDay();
  const rot = [-6, 5, -3, 7, -5, 4, -7];
  const cartela = DIAS.map((d, i) => {
    const doDia = sem.filter(f => new Date(f.data + "T12:00").getDay() === i);
    const fez = doDia.find(f => f.tipo !== "cardio") || doDia[0];
    const miolo = fez
      ? `<span class="stk" style="--c:${TREINOS[fez.tipo].cor};--r:${rot[i]}deg">${mascote(fez.tipo)}</span>`
      : `<span class="stk vazio${i === dow ? " hoje" : ""}"></span>`;
    return `<div class="slot"><span class="d${i === dow ? " hj" : ""}">${d}</span>${miolo}</div>`;
  }).join("");
  const n = sem.filter(f => f.tipo !== "cardio").length;
  const msg = n === 0 ? "nenhum sticker ainda, o primeiro é o mais fácil de ganhar"
    : n < 3 ? `${n} de 3 treinos, falta pouco`
    : "semana completa, todos os stickers colados!";
  app.innerHTML = `
    <h1>${tituloDoDia()}</h1>
    <p class="mute">semana ${semanaDoPlano()} do plano, 3 séries por exercício</p>
    <section class="hero" style="background:${T.cor}">
      <div class="masc">${mascote(tipo)}</div>
      <div class="txt">
        <small>${tipo === "cardio" ? "hoje" : "treino de hoje"}</small>
        <div class="big">${T.nome}</div>
        <p class="frase">${fraseDoDia(tipo)}</p>
        <button class="btn" id="go">${tipo === "cardio" ? "Bora de cardio" : "Bora treinar"}</button>
      </div>
      <span class="tempo">${T.sub}${tipo === "cardio" ? "" : " · uns 35 min + bike"}</span>
    </section>
    <p class="small mute" style="margin:0 0 8px">${tipo === proximo() ? "quer outro treino hoje?" : "trocado, é só tocar no botão grande quando quiser"}</p>
    <div class="pick">${OPCOES.map(o => `<button data-o="${o}" class="${o === tipo ? "sel" : ""}"><span class="mini" style="background:${TREINOS[o].cor}">${mascote(o)}</span>${TREINOS[o].nome}</button>`).join("")}</div>
    <h2 style="margin-top:22px">Sua semana</h2>
    <div class="cartela">${cartela}</div>
    <p class="small mute" style="margin:8px 0 22px">${msg}</p>
    <h2>${tipo === "cardio" ? "Aparelhos" : "No treino de hoje"}</h2>
    <div class="list">${tipo === "cardio" ? Object.values(MAQ).map(x => `<div><span>${x.n}</span><span class="mute">${x.curto}</span></div>`).join("") : listaEx(tipo).map(id => `<div><span>${EX[id].nome}</span><span class="mute">${nSeries(id)}x${EX[id].reps.replace(" segundos","s")}</span></div>`).join("")}</div>`;
  $("#go").onclick = () => (tipo === "cardio" ? iniciarCardio() : iniciar(tipo));
  app.querySelectorAll(".pick button").forEach(b => (b.onclick = () => { escolhido = b.dataset.o; vHoje(); }));
}

const MAQ = {
  bike: { n: "Bike", curto: "pedalar", dica: "Ajuste o banco: com o pedal embaixo, o joelho fica levemente dobrado. Costas retas, ombros relaxados. Ritmo em que dá pra falar frases curtas. Se quiser variar: 1 min mais forte, 2 min leve." },
  esteira: { n: "Esteira", curto: "caminhar ou correr", dica: "Comece com 3 a 5 min de caminhada leve. Dá pra usar inclinação e caminhar rápido, sem precisar correr. Olhe para frente e evite se apoiar o tempo todo no corrimão. Termine com 2 min mais leve." },
  eliptico: { n: "Elíptico", curto: "pernas e braços juntos", dica: "Pés inteiros nos pedais, joelhos levemente dobrados. Empurre e puxe as alças junto com as pernas. Postura ereta, sem se apoiar na tela. Dá pra inverter o sentido no meio pra variar." }
};
let cd = null;
const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function iniciarCardio() {
  escolhido = null;
  cd = { maq: "bike", dur: 20, resta: 20 * 60, fim: 0, rodando: false, t: null };
  view = "cardio"; render();
}
function vCardio() {
  const T = TREINOS.cardio;
  const gasto = () => cd.dur * 60 - cd.resta;
  const travado = () => cd.rodando || gasto() > 0;
  app.innerHTML = `
    <div class="top"><button class="back" id="back" aria-label="Voltar">‹</button><div><h1 style="margin:0">Cardio</h1><span class="mute small">escolha o aparelho e o tempo</span></div></div>
    <h2>Aparelho</h2>
    <div class="opts" id="maqs">${Object.entries(MAQ).map(([k, x]) => `<button class="opt" data-m="${k}">${x.n}</button>`).join("")}</div>
    <h2 style="margin-top:18px">Tempo</h2>
    <div class="opts" id="durs">${[15, 20, 30, 45].map(x => `<button class="opt" data-d="${x}">${x} min</button>`).join("")}</div>
    <article class="card bike" style="margin-top:18px">
      <div class="clock" id="cclock">${fmt(cd.resta)}</div>
      <button class="btn" id="cgo" style="background:${T.cor}">Iniciar</button>
    </article>
    <div class="dica"><h2 id="cnome"></h2><p id="cdica"></p></div>
    <button class="btn ok" id="cfim">Finalizar cardio</button>`;
  const pinta = () => {
    app.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("on", b.dataset.m === cd.maq));
    app.querySelectorAll("[data-d]").forEach(b => b.classList.toggle("on", +b.dataset.d === cd.dur));
    $("#cnome").textContent = MAQ[cd.maq].n;
    $("#cdica").textContent = MAQ[cd.maq].dica;
    $("#cclock").textContent = fmt(cd.resta);
  };
  app.querySelectorAll("[data-m]").forEach(b => (b.onclick = () => { cd.maq = b.dataset.m; pinta(); }));
  app.querySelectorAll("[data-d]").forEach(b => (b.onclick = () => { if (travado()) return; cd.dur = +b.dataset.d; cd.resta = cd.dur * 60; pinta(); }));
  $("#cgo").onclick = () => {
    if (cd.rodando) { clearInterval(cd.t); cd.rodando = false; $("#cgo").textContent = "Retomar"; return; }
    if (cd.resta === 0) return;
    cd.rodando = true; cd.fim = Date.now() + cd.resta * 1000; $("#cgo").textContent = "Pausar";
    cd.t = setInterval(() => {
      cd.resta = Math.max(0, Math.ceil((cd.fim - Date.now()) / 1000));
      $("#cclock").textContent = fmt(cd.resta);
      if (cd.resta === 0) { clearInterval(cd.t); cd.rodando = false; $("#cgo").textContent = "Concluído"; if (navigator.vibrate) navigator.vibrate([400, 200, 400]); }
    }, 250);
  };
  $("#back").onclick = () => { if (!travado() || confirm("Sair do cardio? O tempo será perdido.")) { clearInterval(cd.t); cd = null; view = "hoje"; render(); } };
  $("#cfim").onclick = () => {
    const min = Math.round(gasto() / 60);
    if (min < 1 && !confirm("Você ainda não pedalou nem 1 minuto. Finalizar mesmo assim?")) return;
    clearInterval(cd.t);
    S.feitos.push({ data: hoje(), tipo: "cardio", maq: cd.maq, min });
    save(); cd = null; view = "hoje"; render();
  };
  pinta();
}

function iniciar(tipo) {
  if (!S.inicio) { S.inicio = hoje(); save(); }
  escolhido = null;
  sessao = { tipo, series: {}, bike: false, t0: Date.now() };
  listaEx(tipo).forEach(id => (sessao.series[id] = Array(nSeries(id)).fill(false)));
  view = "treino"; render();
}

function vTreino() {
  const T = TREINOS[sessao.tipo];
  const cards = listaEx(sessao.tipo).map(id => {
    const e = EX[id];
    return `
    <article class="card" data-id="${id}">
      <header><div><h2>${e.nome}</h2><span class="mute small">${e.musculo}</span></div></header>
      <div class="demo"><img src="img/${e.img}_0.jpg" alt="${e.nome}, posição inicial"><img src="img/${e.img}_1.jpg" alt="${e.nome}, posição final"></div>
      <div class="meta"><span>${nSeries(id)} séries</span><span>${e.reps}${/seg/.test(e.reps) ? "" : " reps"}</span><span>descanso ${e.descanso}s</span></div>
      <div class="sets">${sessao.series[id].map((_, i) => `<button class="set" data-i="${i}">${i + 1}</button>`).join("")}</div>
      <div class="load"><label for="c-${id}">Carga (kg)</label><input id="c-${id}" type="number" inputmode="decimal" step="0.5" min="0" value="${S.cargas[id] ?? ""}" placeholder="${e.ref ? "antes: " + e.ref : "0"}"></div>
      <details><summary>Como fazer</summary><p style="margin-top:8px">${e.como}</p><ul>${e.dicas.map(d => `<li>${d}</li>`).join("")}</ul></details>
      <details><summary>Erros comuns</summary><ul class="no">${e.erros.map(d => `<li>${d}</li>`).join("")}</ul></details>
    </article>`;
  }).join("");
  app.innerHTML = `
    <div class="top"><button class="back" id="back" aria-label="Voltar">‹</button><div><h1 style="margin:0">${T.nome}</h1><span class="mute small">${T.sub}</span></div><div class="dur" aria-label="Tempo de treino"><small>tempo</small><b id="dur">0:00</b></div></div>
    <div class="bar"><i id="prog"></i></div>
    <p class="small mute">Aqueça 5 min na bike leve antes de começar. Toque na série quando terminar, o descanso começa sozinho.</p>
    ${cards}
    <article class="card bike">
      <h2>Bike, 10 minutos</h2>
      <p class="mute small">ritmo em que dá pra falar frases curtas. 1 min mais forte, 2 min leve se quiser variar</p>
      <div class="clock" id="bclock">10:00</div>
      <button class="btn ghost" id="bgo">Iniciar bike</button>
    </article>
    <button class="btn ok" id="fim">Finalizar treino</button>`;
  clearInterval(tDur);
  const pinta = () => {
    const s = Math.floor((Date.now() - sessao.t0) / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
    $("#dur").textContent = (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0");
  };
  pinta(); tDur = setInterval(pinta, 1000);
  $("#back").onclick = () => { if (confirm("Sair do treino? O que você marcou será perdido.")) { clearInterval(tDur); sessao = null; $("#timer").hidden = true; view = "hoje"; render(); } };
  app.querySelectorAll(".card[data-id]").forEach(c => {
    const id = c.dataset.id;
    c.querySelectorAll(".set").forEach(b => (b.onclick = () => {
      const i = +b.dataset.i;
      sessao.series[id][i] = !sessao.series[id][i];
      b.classList.toggle("on", sessao.series[id][i]);
      if (sessao.series[id][i]) {
        const ultima = sessao.series[id].every(Boolean);
        if (!ultima) descanso(EX[id].descanso);
        c.classList.toggle("fin", ultima);
      } else c.classList.remove("fin");
      barra();
    }));
    c.querySelector(".load input").onchange = e => { S.cargas[id] = e.target.value; save(); };
  });
  let bt = null;
  $("#bgo").onclick = () => {
    if (bt) { clearInterval(bt); bt = null; $("#bgo").textContent = "Retomar bike"; return; }
    $("#bgo").textContent = "Pausar";
    let fim = Date.now() + (bt0 ?? 600) * 1000;
    bt = setInterval(() => {
      const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
      bt0 = r;
      $("#bclock").textContent = Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0");
      if (r === 0) { clearInterval(bt); bt = null; sessao.bike = true; $("#bgo").textContent = "Bike concluída"; if (navigator.vibrate) navigator.vibrate([400, 200, 400]); barra(); }
    }, 250);
  };
  let bt0 = null;
  $("#fim").onclick = () => {
    S.feitos.push({ data: hoje(), tipo: sessao.tipo, min: Math.round((Date.now() - sessao.t0) / 60000) });
    clearInterval(tDur); save(); sessao = null; $("#timer").hidden = true; view = "hoje"; render();
  };
  barra();
}
function barra() {
  const tot = Object.values(sessao.series).flat();
  const ok = tot.filter(Boolean).length;
  $("#prog").style.width = (ok / tot.length) * 100 + "%";
}

function vProgresso() {
  const pesos = S.pesos.slice().sort((a, b) => a.data.localeCompare(b.data));
  const ult = pesos.length ? pesos[pesos.length - 1].kg : null;
  const ini = pesos.length ? pesos[0].kg : null;
  const perdido = ini != null ? (ini - ult).toFixed(1).replace(".", ",") : "0";
  app.innerHTML = `
    <h1>Progresso</h1>
    <div class="stats">
      <div class="stat"><b>${S.feitos.length}</b><span class="mute small">treinos feitos</span></div>
      <div class="stat"><b>${ult != null ? String(ult).replace(".", ",") : "-"}</b><span class="mute small">kg agora</span></div>
      <div class="stat"><b>${perdido}</b><span class="mute small">kg a menos</span></div>
    </div>
    <h2>Registrar peso</h2>
    <div class="field"><input id="kg" type="number" inputmode="decimal" step="0.1" placeholder="ex: 69,5"><button id="add">Salvar</button></div>
    <div class="chart">${grafico(pesos)}</div>
    <p class="small mute">meta: ${S.meta} kg. pese-se 1 vez por semana, no mesmo dia e horário, para o número fazer sentido.</p>
    <h2 style="margin-top:20px">Últimos treinos</h2>
    <div class="list">${S.feitos.slice(-6).reverse().map(f => `<div><span>${TREINOS[f.tipo].nome}</span><span class="mute">${f.data.split("-").reverse().slice(0, 2).join("/")}</span></div>`).join("") || '<div><span class="mute">nenhum ainda, bora começar</span></div>'}</div>`;
  $("#add").onclick = () => {
    const v = parseFloat($("#kg").value.replace(",", "."));
    if (!v || v < 30 || v > 250) return alert("Digite um peso válido.");
    S.pesos = S.pesos.filter(p => p.data !== hoje());
    S.pesos.push({ data: hoje(), kg: v }); save(); vProgresso();
  };
}
function grafico(p) {
  if (p.length < 2) return '<p class="mute small" style="text-align:center;padding:30px 0;margin:0">registre 2 pesos para ver o gráfico</p>';
  const W = 340, H = 170, pad = 28;
  const vals = p.map(x => x.kg).concat(S.meta);
  const min = Math.min(...vals) - 1, max = Math.max(...vals) + 1;
  const x = i => pad + (i / (p.length - 1)) * (W - pad * 2);
  const y = v => pad + (1 - (v - min) / (max - min)) * (H - pad * 2);
  const pts = p.map((d, i) => `${x(i)},${y(d.kg)}`).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico do peso">
    <line x1="${pad}" x2="${W - pad}" y1="${y(S.meta)}" y2="${y(S.meta)}" stroke="#00a37a" stroke-dasharray="5 5"/>
    <text x="${W - pad}" y="${y(S.meta) - 6}" text-anchor="end" font-size="11" fill="#00a37a">meta ${S.meta} kg</text>
    <polyline points="${pts}" fill="none" stroke="#2f5bff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${p.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.kg)}" r="4.5" fill="#2f5bff"/>`).join("")}
    <text x="${x(0)}" y="${y(p[0].kg) - 10}" font-size="11" fill="#15171f">${p[0].kg}</text>
    <text x="${x(p.length - 1)}" y="${y(p[p.length - 1].kg) - 10}" font-size="11" text-anchor="end" fill="#15171f">${p[p.length - 1].kg}</text>
  </svg>`;
}

function vDicas() {
  app.innerHTML = `<h1>Dicas</h1><p class="mute">para treinar com segurança sem personal</p>` +
    DICAS.map(d => `<div class="dica"><h2>${d.t}</h2><p>${d.p}</p></div>`).join("");
}

document.querySelectorAll("#tabs button").forEach(b => (b.onclick = () => { view = b.dataset.v; render(); }));
render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
})();
