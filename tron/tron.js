import { scenarios } from "./scenarios.js";

const get = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const languages = ["es","en","it"];
const lang = languages.includes(query.get("lang")) ? query.get("lang") : "es";
const i = languages.indexOf(lang);
const tr = values => values[i];
const copy = {
  title:["90 segundos para tomar una decisión","90 seconds to make a decision","90 secondi per prendere una decisione"],
  intro:["Elige un perfil. Lee el caso, toma una decisión y explica el resultado con una evidencia pública. El reloj orienta el ritmo y puedes pausarlo.","Choose a track. Read the case, make a decision and explain the outcome using public evidence. The timer guides the pace and can be paused.","Scegli un profilo. Leggi il caso, decidi e spiega il risultato con un riscontro pubblico. Puoi mettere in pausa il timer."],
  "track-label":["Perfil profesional","Professional track","Profilo professionale"],
  start:["Empezar","Start","Inizia"],
  pause:["Pausar","Pause","Pausa"],
  resume:["Reanudar","Resume","Riprendi"],
  next:["Continuar","Continue","Continua"],
  back:["Atrás","Back","Indietro"],
  reset:["Cambiar perfil","Change track","Cambia profilo"],
  source:["Consultar código de referencia ↗","Inspect pinned source ↗","Consulta il codice di riferimento ↗"],
  synthetic:["Resultado sintético","Synthetic outcome","Risultato sintetico"],
  phase:[["1 / 3 · Contexto · 20 s","2 / 3 · Decisión · 40 s","3 / 3 · Evidencia · 30 s"],
    ["1 / 3 · Context · 20s","2 / 3 · Decision · 40s","3 / 3 · Evidence · 30s"],
    ["1 / 3 · Contesto · 20 s","2 / 3 · Decisione · 40 s","3 / 3 · Evidenza · 30 s"]],
  deck:["Professional Deck · Cómo explicar el caso","Professional Deck · How to explain the case","Professional Deck · Come spiegare il caso"],
  yoga:["Yoga Instructor · Cómo enseñar y adaptar una práctica","Yoga Instructor · How to teach and adapt a practice","Yoga Instructor · Come insegnare e adattare una pratica"]
};
document.documentElement.lang = lang;
document.title = tr(copy.title) + " · Systems Lab";
get("home").href = "../?lang=" + lang;
for (const link of document.querySelectorAll("nav a")) {
  if (link.lang === lang) link.setAttribute("aria-current","page");
}
for (const key of ["title","intro","track-label","start","pause","next","back","reset","source","deck","yoga"]) {
  get(key).textContent = tr(copy[key]);
}
for (const [key, scenario] of Object.entries(scenarios)) {
  get("track").add(new Option(tr(scenario.name), key));
}
if (Object.hasOwn(scenarios, query.get("track"))) get("track").value = query.get("track");
for (const link of document.querySelectorAll("nav a")) {
  link.addEventListener("click", () => { link.href += "&track=" + get("track").value; });
}

let stage = 0, selection = -1, scenario;
let remaining = 90000, deadline = 0, timer;
const format = new Intl.NumberFormat(lang,{maximumFractionDigits:1});

function tick() {
  const millis = deadline ? Math.max(0,deadline-performance.now()) : remaining;
  const seconds = Math.ceil(millis/1000);
  get("clock").textContent = Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");
  if (!millis) {
    clearInterval(timer);
    get("pause").disabled = true;
  }
}
function play() {
  deadline = performance.now() + remaining;
  timer = setInterval(tick,250);
  get("pause").textContent = tr(copy.pause);
  tick();
}
function render(focus = true) {
  get("phase").textContent = tr(copy.phase)[stage];
  get("case-title").textContent = tr(scenario.name);
  get("brief").textContent = tr(scenario.brief);
  get("actions").hidden = stage !== 1;
  get("proof").hidden = stage !== 2;
  get("next").hidden = stage === 2;
  get("next").disabled = stage === 1 && selection < 0;
  get("back").hidden = stage === 0;
  get("result").textContent = stage > 0 && selection >= 0
    ? tr(copy.synthetic) + " · " + scenario.evaluate(selection)
      .map((value,index) => tr(scenario.metrics[index]) + ": " + format.format(value)).join(" · ")
    : "";
  [...get("actions").children].forEach((button,index) => {
    button.setAttribute("aria-pressed", String(selection === index));
  });
  if (focus) get("case-title").focus();
}

get("setup").addEventListener("submit",event => {
  event.preventDefault();
  scenario = scenarios[get("track").value];
  stage = 0;
  selection = -1;
  remaining = 90000;
  get("actions").replaceChildren(...scenario.choices.map((choice,index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tr(choice);
    button.addEventListener("click",() => { selection = index; render(false); });
    return button;
  }));
  get("architecture").textContent = tr(scenario.proof);
  get("question").textContent = tr(scenario.question);
  get("source").href = "https://github.com/GracianB/" + scenario.source;
  get("setup").hidden = true;
  get("route").hidden = false;
  get("pause").disabled = false;
  render();
  play();
});
get("pause").addEventListener("click",() => {
  if (!deadline) return play();
  remaining = Math.max(0,deadline-performance.now());
  deadline = 0;
  clearInterval(timer);
  get("pause").textContent = tr(copy.resume);
  tick();
});
get("back").addEventListener("click",() => { stage--; render(); });
get("next").addEventListener("click",() => { stage++; render(); });
get("reset").addEventListener("click",() => {
  clearInterval(timer);
  deadline = 0;
  get("route").hidden = true;
  get("setup").hidden = false;
  get("track").focus();
});
get("setup").hidden = false;
