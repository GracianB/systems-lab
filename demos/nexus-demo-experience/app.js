"use strict";
/* NEXUS Demo Experience — interactive simulations (mirror engines/simulations.py). */
const rootEl = document.documentElement;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtEUR = (n) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 }).format(Math.round(n)) + " €";

/* ---------- i18n (ES/EN/IT) ---------- */
const I18N = {
  es: { skip: "Saltar al contenido", brand: "NEXUS Demo Experience", tagline: "No lo contamos: lo experimentas. Datos sintéticos, decisiones reales.",
    theme_light: "Claro", theme_dark: "Oscuro", theme_cine: "Cine",
    tour_title: "Recorrido guiado", tour_idle: "Elige duración: el recorrido avanza solo por las cinco experiencias.", tour_stop: "Detener", present: "Modo presentación",
    tab_cs: "Customer Success", tab_pricing: "Pricing", tab_bi: "Business Intelligence", tab_auto: "AI Automation", tab_exec: "Executive Intelligence",
    cs_title: "Customer Success: cartera en riesgo", cs_intro: "Ajusta el umbral de riesgo, la capacidad del equipo y la eficacia supuesta. Las cuentas en rojo son las que cruzan el umbral.",
    cs_why: "Problema que ataca: cuentas que se enfrían sin que nadie las vea a tiempo. Qué decides aquí: en qué orden trabaja tu equipo cuando la capacidad no alcanza para todo.",
    pricing_why: "Problema que ataca: mover precios a ciegas hunde la demanda o deja margen en la mesa. Qué decides: cuánto mover y qué ocurre si la competencia reacciona.",
    bi_why: "Problema que ataca: decidir sin trayectoria delante. Qué decides: qué palanca —churn, adquisición o precio— mueve más el MRR en seis meses.",
    auto_why: "Problema que ataca: automatizar por moda sin contar la revisión humana. Qué decides: qué modo gana con tus propios números.",
    exec_why: "Problema que ataca: enseñar el proyecto equivocado a la empresa equivocada. Qué decides: qué caso presentar primero a cada perfil, y con qué evidencia.",
    cs_threshold: "Umbral de riesgo", cs_capacity: "Cuentas que el equipo puede trabajar", cs_efficacy: "Eficacia supuesta de la intervención (%)",
    cs_assumption: "La eficacia es un supuesto de simulación elegido por ti, no un resultado medido.",
    cs_arr: "ARR en riesgo", cs_saved: "ARR recuperable proyectado", cs_count: "cuentas en riesgo",
    pricing_title: "Pricing Intelligence: simula antes de tocar precios", pricing_intro: "Mueve el cambio de precio, la elasticidad y el movimiento de la competencia. La recomendación busca máximo margen sin hundir la demanda.",
    pricing_delta: "Cambio de precio (%)", pricing_elasticity: "Elasticidad de la demanda", pricing_competitor: "La competencia baja precios (%)",
    bi_title: "Business Intelligence: decisiones con números delante", bi_intro: "Doce meses sintéticos de MRR, churn y crecimiento. Ajusta tres palancas y observa la trayectoria proyectada (recurrencia lineal ilustrativa).",
    bi_churn: "Mejora del churn (%)", bi_acq: "Crecimiento de adquisición (%)", bi_price: "Subida de precios (%)",
    bi_mrr6: "MRR proyectado (mes 6)", bi_cum: "Ingresos acumulados 6 meses", bi_rate: "Crecimiento mensual neto",
    auto_title: "AI Automation: manual, determinista o asistido", auto_intro: "Compara modos con tus propios números: volumen, coste por hora. La IA solo compite si gana después de contar la revisión humana.",
    auto_volume: "Volumen (×)", auto_cost: "Coste por hora (€)", auto_note: "Los minutos y tasas de tacto son supuestos de simulación editables en los datos.",
    exec_title: "Executive Intelligence: qué presentar y a quién", exec_intro: "Oportunidades sintéticas con el encaje calculado por WALL STREET y el proyecto de portfolio que conviene enseñar en cada caso.",
    exec_next: "Plantillas descargables", exec_next_text: "Cada tarjeta genera su informe de una página (Markdown) con señales, hipótesis etiquetadas y próximos pasos. Sin precios inventados.",
    exec_download: "Descargar informe ejecutivo", related: "Relacionado:", download_report: "Descargar informe",
    footer: "Experiencia de demostración sobre datos sintéticos. Sin clientes reales, sin resultados afirmados y sin envíos: lo que se prueba aquí es el método.",
    handoff: "caso", action: "Intervenir" },
  en: { skip: "Skip to content", brand: "NEXUS Demo Experience", tagline: "We don't just tell it: you experience it. Synthetic data, real decisions.",
    theme_light: "Light", theme_dark: "Dark", theme_cine: "Cinematic",
    tour_title: "Guided tour", tour_idle: "Pick a duration: the tour advances through the five experiences on its own.", tour_stop: "Stop", present: "Presentation mode",
    tab_cs: "Customer Success", tab_pricing: "Pricing", tab_bi: "Business Intelligence", tab_auto: "AI Automation", tab_exec: "Executive Intelligence",
    cs_title: "Customer Success: portfolio at risk", cs_intro: "Adjust the risk threshold, team capacity and assumed efficacy. Red accounts are those crossing the threshold.",
    cs_why: "Problem it tackles: accounts cooling down without anyone seeing it in time. Your call here: the order your team works in when capacity can't cover everything.",
    pricing_why: "Problem it tackles: moving prices blind sinks demand or leaves margin on the table. Your call: how much to move, and what happens if competitors react.",
    bi_why: "Problem it tackles: deciding without a trajectory in front of you. Your call: which lever — churn, acquisition or price — moves MRR most over six months.",
    auto_why: "Problem it tackles: automating by fashion without counting human review. Your call: which mode wins with your own numbers.",
    exec_why: "Problem it tackles: showing the wrong project to the wrong company. Your call: which case to present first to each profile, and with what evidence.",
    cs_threshold: "Risk threshold", cs_capacity: "Accounts the team can work", cs_efficacy: "Assumed intervention efficacy (%)",
    cs_assumption: "Efficacy is a simulation assumption you choose, not a measured result.",
    cs_arr: "ARR at risk", cs_saved: "Projected recoverable ARR", cs_count: "at-risk accounts",
    pricing_title: "Pricing Intelligence: simulate before touching prices", pricing_intro: "Move price change, elasticity and competitor moves. The recommendation maximizes margin without sinking demand.",
    pricing_delta: "Price change (%)", pricing_elasticity: "Demand elasticity", pricing_competitor: "Competitor lowers prices (%)",
    bi_title: "Business Intelligence: decisions with numbers in front of you", bi_intro: "Twelve synthetic months of MRR, churn and growth. Tune three levers and watch the projected path (illustrative linear recurrence).",
    bi_churn: "Churn improvement (%)", bi_acq: "Acquisition growth (%)", bi_price: "Price increase (%)",
    bi_mrr6: "Projected MRR (month 6)", bi_cum: "Cumulative revenue, 6 months", bi_rate: "Net monthly growth",
    auto_title: "AI Automation: manual, deterministic or AI-assisted", auto_intro: "Compare modes with your own numbers: volume, hourly cost. AI only wins if it still wins after counting human review.",
    auto_volume: "Volume (×)", auto_cost: "Hourly cost (€)", auto_note: "Minutes and touch rates are editable simulation assumptions in the data.",
    exec_title: "Executive Intelligence: what to show and to whom", exec_intro: "Synthetic opportunities with WALL STREET-computed fit and the portfolio project worth showing in each case.",
    exec_next: "Downloadable templates", exec_next_text: "Each card generates its one-page report (Markdown) with signals, labelled hypotheses and next steps. No invented prices.",
    exec_download: "Download executive report", related: "Related:", download_report: "Download report",
    footer: "Demonstration experience over synthetic data. No real clients, no claimed results and no submissions: what is being tested here is the method.",
    handoff: "case", action: "Intervene" },
  it: { skip: "Salta al contenuto", brand: "NEXUS Demo Experience", tagline: "Non lo raccontiamo: lo sperimenti. Dati sintetici, decisioni reali.",
    theme_light: "Chiaro", theme_dark: "Scuro", theme_cine: "Cinema",
    tour_title: "Visita guidata", tour_idle: "Scegli la durata: il percorso avanza da solo attraverso le cinque esperienze.", tour_stop: "Ferma", present: "Modalità presentazione",
    tab_cs: "Customer Success", tab_pricing: "Pricing", tab_bi: "Business Intelligence", tab_auto: "AI Automation", tab_exec: "Executive Intelligence",
    cs_title: "Customer Success: portafoglio a rischio", cs_intro: "Regola la soglia di rischio, la capacità del team e l'efficacia ipotizzata. I conti in rosso sono quelli che superano la soglia.",
    cs_why: "Problema affrontato: conti che si raffreddano senza che nessuno li veda in tempo. La tua decisione qui: l'ordine in cui lavora il team quando la capacità non basta per tutto.",
    pricing_why: "Problema affrontato: muovere i prezzi alla cieca affonda la domanda o lascia margine sul tavolo. La tua decisione: quanto muovere e cosa succede se i competitor reagiscono.",
    bi_why: "Problema affrontato: decidere senza traiettoria davanti. La tua decisione: quale leva — churn, acquisizione o prezzo — muove di più l'MRR in sei mesi.",
    auto_why: "Problema affrontato: automatizzare per moda senza contare la revisione umana. La tua decisione: quale modalità vince con i tuoi numeri.",
    exec_why: "Problema affrontato: mostrare il progetto sbagliato all'azienda sbagliata. La tua decisione: quale caso presentare prima a ciascun profilo, e con quale evidenza.",
    cs_threshold: "Soglia di rischio", cs_capacity: "Conti su cui il team può lavorare", cs_efficacy: "Efficacia ipotizzata dell'intervento (%)",
    cs_assumption: "L'efficacia è un'ipotesi di simulazione scelta da te, non un risultato misurato.",
    cs_arr: "ARR a rischio", cs_saved: "ARR recuperabile previsto", cs_count: "conti a rischio",
    pricing_title: "Pricing Intelligence: simula prima di toccare i prezzi", pricing_intro: "Muovi variazione di prezzo, elasticità e mosse dei competitor. La raccomandazione massimizza il margine senza affondare la domanda.",
    pricing_delta: "Variazione di prezzo (%)", pricing_elasticity: "Elasticità della domanda", pricing_competitor: "Il competitor abbassa i prezzi (%)",
    bi_title: "Business Intelligence: decisioni con i numeri davanti", bi_intro: "Dodici mesi sintetici di MRR, churn e crescita. Regola tre leve e osserva la traiettoria prevista (ricorrenza lineare illustrativa).",
    bi_churn: "Miglioramento del churn (%)", bi_acq: "Crescita delle acquisizioni (%)", bi_price: "Aumento di prezzo (%)",
    bi_mrr6: "MRR previsto (mese 6)", bi_cum: "Ricavi cumulati 6 mesi", bi_rate: "Crescita mensile netta",
    auto_title: "AI Automation: manuale, deterministico o assistito", auto_intro: "Confronta le modalità con i tuoi numeri: volume, costo orario. L'IA vince solo se vince anche contando la revisione umana.",
    auto_volume: "Volume (×)", auto_cost: "Costo orario (€)", auto_note: "Minuti e tassi di tocco sono ipotesi di simulazione modificabili nei dati.",
    exec_title: "Executive Intelligence: cosa presentare e a chi", exec_intro: "Opportunità sintetiche con il fit calcolato da WALL STREET e il progetto di portfolio da mostrare in ogni caso.",
    exec_next: "Modelli scaricabili", exec_next_text: "Ogni scheda genera il suo report di una pagina (Markdown) con segnali, ipotesi etichettate e prossimi passi. Nessun prezzo inventato.",
    exec_download: "Scarica il report esecutivo", related: "Correlato:", download_report: "Scarica il report",
    footer: "Esperienza dimostrativa con dati sintetici. Nessun cliente reale, nessun risultato affermato e nessun invio: ciò che si prova qui è il metodo.",
    handoff: "caso", action: "Intervenire" },
};
let LANG = (() => { try { return localStorage.getItem("tony-lang") || "es"; } catch (e) { return "es"; } })();
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.es[k] || k;
function applyLang(lang) {
  if (!I18N[lang]) lang = "es";
  LANG = lang;
  rootEl.lang = lang;
  try { localStorage.setItem("tony-lang", lang); } catch (e) { /* ignore */ }
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-set-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)));
  renderAll();
}

/* ---------- theme ---------- */
function applyTheme(theme) {
  if (!["light", "dark", "cinematic"].includes(theme)) theme = "cinematic";
  rootEl.dataset.theme = theme;
  try { localStorage.setItem("tony-theme", theme); } catch (e) { /* ignore */ }
  document.querySelectorAll("[data-set-theme]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.setTheme === theme)));
}
const savedTheme = (() => { try { return localStorage.getItem("tony-theme"); } catch (e) { return null; } })();
applyTheme(savedTheme || "cinematic");
document.querySelectorAll("[data-set-theme]").forEach((b) =>
  b.addEventListener("click", () => applyTheme(b.dataset.setTheme)));
document.querySelectorAll("[data-set-lang]").forEach((b) =>
  b.addEventListener("click", () => applyLang(b.dataset.setLang)));

/* ---------- data + simulation mirrors (engines/simulations.py) ---------- */
const DATA = window.TONY_DATA || {};
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
function csRisk(a) {
  return Math.round(clamp(0.55 * (100 - a.health) + Math.min(25, a.tickets_30d * 2.5)
    + Math.max(0, -a.usage_trend_pct) * 0.8 + Math.min(15, a.days_since_login * 0.3), 0, 100) * 10) / 10;
}
function computeCS() {
  const threshold = +document.getElementById("cs-threshold").value;
  const capacity = +document.getElementById("cs-capacity").value;
  const efficacy = +document.getElementById("cs-efficacy").value;
  const scored = (DATA.cs_accounts || []).map((a) => ({ ...a, risk: csRisk(a) }));
  const atRisk = scored.filter((a) => a.risk >= threshold)
    .sort((x, y) => (y.risk - x.risk) || (y.arr_eur - x.arr_eur) || x.id.localeCompare(y.id));
  const covered = new Set(atRisk.slice(0, capacity).map((a) => a.id));
  const arr = atRisk.reduce((s, a) => s + a.arr_eur, 0);
  const coverage = atRisk.length ? covered.size / atRisk.length : 0;
  return { scored, atRisk, covered, arrAtRisk: arr, saved: Math.round(arr * coverage * efficacy / 100) };
}
function pricingScenario(delta, elasticity, competitorShift) {
  return (DATA.pricing_plans || []).map((p) => {
    const price = Math.round(p.current_price * (1 + delta / 100) * 100) / 100;
    const factor = Math.pow(p.current_price / price, elasticity) * (1 - competitorShift / 200);
    const customers = Math.round(p.base_customers * factor * 10) / 10;
    return { ...p, price, customers, revenue: Math.round(price * customers),
      marginPct: Math.round(100 * (price - p.cost) / price * 10) / 10,
      gross: Math.round((price - p.cost) * customers) };
  });
}
function pricingBest(plan, elasticity) {
  let best = null;
  for (let d = -20; d <= 30; d += 5) {
    const row = pricingScenario(d, elasticity, 0).find((r) => r.id === plan.id);
    if (row.customers < 0.7 * plan.base_customers) continue;
    if (!best || row.gross > best.gross) best = { ...row, delta: d };
  }
  return best;
}
function biProjection(churnImp, acqGrowth, priceInc) {
  const series = DATA.bi_series || [];
  if (!series.length) return { projected: [], mrr6: 0, cumulative: 0, rate: 0 };
  const last = series[series.length - 1];
  const churn = last.churn_pct * (1 - churnImp / 100);
  const rate = (last.growth_pct * (1 + acqGrowth / 100) - churn + priceInc) / 100;
  let mrr = last.mrr; const projected = []; let cumulative = 0;
  for (let i = 0; i < 6; i++) { mrr = Math.round(mrr * (1 + rate) * 100) / 100; cumulative += mrr; projected.push(mrr); }
  return { projected, mrr6: projected[projected.length - 1], cumulative: Math.round(cumulative), rate: Math.round(rate * 10000) / 100 };
}
function automationCalc(volumeMult, hourly) {
  return (DATA.processes || []).map((p) => {
    const volume = Math.round(p.volume_month * volumeMult);
    const manual = volume * p.manual_minutes / 60 * hourly;
    const det = volume * (p.deterministic_minutes / 60 * hourly + p.deterministic_touch_rate * p.manual_minutes / 60 * hourly);
    const ai = volume * (p.ai_minutes_incl_review / 60 * hourly + p.ai_touch_rate * p.manual_minutes / 60 * hourly);
    return { ...p, volume, manual: Math.round(manual), det: Math.round(det), ai: Math.round(ai),
      savingDet: manual ? Math.round(100 * (1 - det / manual) * 10) / 10 : 0,
      savingAi: manual ? Math.round(100 * (1 - ai / manual) * 10) / 10 : 0,
      manualHours: Math.round(volume * p.manual_minutes / 60 * 10) / 10 };
  });
}

/* ---------- renders ---------- */
let lastCS = null, lastPricing = null, lastBI = null, lastAuto = null;
function renderCS() {
  const threshold = +document.getElementById("cs-threshold").value;
  const capacity = +document.getElementById("cs-capacity").value;
  const efficacy = +document.getElementById("cs-efficacy").value;
  document.getElementById("cs-threshold-out").textContent = threshold;
  document.getElementById("cs-capacity-out").textContent = capacity;
  document.getElementById("cs-efficacy-out").textContent = efficacy;
  lastCS = computeCS();
  document.getElementById("cs-arr-risk").textContent = fmtEUR(lastCS.arrAtRisk);
  document.getElementById("cs-saved").textContent = fmtEUR(lastCS.saved);
  document.getElementById("cs-count").textContent = lastCS.atRisk.length;
  document.getElementById("cs-rows").innerHTML = lastCS.scored
    .sort((a, b) => b.risk - a.risk)
    .map((a) => `<tr style="${a.risk >= threshold ? "background:var(--panel-2)" : ""}">
      <td>${esc(a.name)}</td><td>${esc(fmtEUR(a.arr_eur))}</td><td>${esc(a.health)}</td>
      <td><strong>${esc(a.risk)}</strong></td>
      <td>${lastCS.covered.has(a.id) ? `<span class="nx-badge nx-badge--real">${esc(t("action"))}</span>`
        : (a.risk >= threshold ? `<span class="nx-badge nx-badge--declared">${esc(t("handoff"))}</span>` : "—")}</td></tr>`).join("");
}
function renderPricing() {
  const delta = +document.getElementById("pricing-delta").value;
  const elasticity = +document.getElementById("pricing-elast").value;
  const competitor = +document.getElementById("pricing-comp").value;
  document.getElementById("pricing-delta-out").textContent = delta;
  document.getElementById("pricing-elast-out").textContent = elasticity.toFixed(1);
  document.getElementById("pricing-comp-out").textContent = competitor;
  const rows = pricingScenario(delta, elasticity, competitor);
  lastPricing = rows;
  document.getElementById("pricing-cards").innerHTML = rows.map((r) =>
    `<article class="nx-card"><h3>${esc(r.name)}</h3>
     <p class="muted">${esc(fmtEUR(r.current_price))} → <strong>${esc(fmtEUR(r.price))}</strong></p>
     <p>Clientes: <strong>${esc(r.customers)}</strong> · Ingresos: <strong>${esc(fmtEUR(r.revenue))}</strong></p>
     <p>Margen bruto: <strong>${esc(r.marginPct)}%</strong> · Beneficio: ${esc(fmtEUR(r.gross))}</p></article>`).join("");
  const recos = (DATA.pricing_plans || []).map((p) => pricingBest(p, elasticity))
    .map((r) => `${r.name}: ${r.delta >= 0 ? "+" : ""}${r.delta}% (${fmtEUR(r.price)})`).join(" · ");
  document.getElementById("pricing-reco").innerHTML =
    `<strong>${esc(t("pricing_title").split(":")[0])}:</strong> ${esc(recos)}. <span class="muted">${esc(t("pricing_intro").split(".")[1] || "")}</span>`;
}
function renderBI() {
  const churnImp = +document.getElementById("bi-churn").value;
  const acq = +document.getElementById("bi-acq").value;
  const price = +document.getElementById("bi-price").value;
  document.getElementById("bi-churn-out").textContent = churnImp;
  document.getElementById("bi-acq-out").textContent = acq;
  document.getElementById("bi-price-out").textContent = price;
  lastBI = biProjection(churnImp, acq, price);
  document.getElementById("bi-mrr").textContent = fmtEUR(lastBI.mrr6);
  document.getElementById("bi-cum").textContent = fmtEUR(lastBI.cumulative);
  document.getElementById("bi-rate").textContent = lastBI.rate + "%";
  const hist = (DATA.bi_series || []).map((s) => s.mrr);
  const all = [...hist, ...lastBI.projected];
  const min = Math.min(...all), max = Math.max(...all), span = (max - min) || 1;
  const X = (i) => 30 + i * (580 / Math.max(1, all.length - 1));
  const Y = (v) => 190 - (v - min) / span * 160;
  const pts = all.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  const histPts = hist.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  document.getElementById("bi-chart").innerHTML =
    `<polyline points="${histPts}" fill="none" stroke="var(--accent-2)" stroke-width="3"/>
     <polyline points="${hist.map((v,i)=>`${X(i)},${Y(v)}`).join(" ")} ${lastBI.projected.map((v,k)=>`${X(hist.length+k)},${Y(v)}`).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 4"/>
     <text x="34" y="24" fill="var(--muted)" font-size="13">${esc(fmtEUR(max))}</text>
     <text x="34" y="208" fill="var(--muted)" font-size="13">${esc(fmtEUR(min))}</text>`;
}
function renderAuto() {
  const vol = +document.getElementById("auto-vol").value;
  const cost = +document.getElementById("auto-cost").value;
  document.getElementById("auto-vol-out").textContent = vol.toFixed(2).replace(/0$/, "").replace(/\.$/, ".0");
  document.getElementById("auto-cost-out").textContent = cost;
  lastAuto = automationCalc(vol, cost);
  document.getElementById("auto-cards").innerHTML = lastAuto.map((p) =>
    `<article class="nx-card"><h3>${esc(p.name)}</h3>
     <p class="muted">volumen ${esc(p.volume)}/mes · manual ${esc(p.manualHours)} h</p>
     <p>Manual: <strong>${esc(fmtEUR(p.manual))}</strong></p>
     <p>Determinista: <strong>${esc(fmtEUR(p.det))}</strong> <span class="nx-badge nx-badge--real">−${esc(p.savingDet)}%</span></p>
     <p>IA asistida: <strong>${esc(fmtEUR(p.ai))}</strong> <span class="nx-badge nx-badge--accent">−${esc(p.savingAi)}%</span></p></article>`).join("");
}
function renderExec() {
  document.getElementById("exec-list").innerHTML = (DATA.executive || []).map((o, i) =>
    `<article class="nx-card"><h3>${esc(o.company)}</h3>
     <p><span class="nx-badge nx-badge--accent">${esc(o.segment)}</span> <span class="nx-badge nx-badge--real">${esc(o.top_service || "—")}</span></p>
     <p class="muted">Señales: ${esc((o.fit_signals || []).join(", ") || "sin señales claras")}</p>
     <p>Portfolio a presentar: <strong>${esc((o.portfolio_top || []).join(" · ") || "—")}</strong></p>
     <button type="button" class="nx-button nx-button--small" data-exec-index="${i}">${esc(t("exec_download"))}</button></article>`).join("");
  document.querySelectorAll("[data-exec-index]").forEach((b) =>
    b.addEventListener("click", () => downloadText(`informe-ejecutivo-${DATA.executive[+b.dataset.execIndex].id}.md`,
      DATA.executive[+b.dataset.execIndex].proposal || "", "text/markdown")));
}
function renderRelated() {
  const names = Object.fromEntries((DATA.portfolio_projects || []).map((p) => [p.id, p.name]));
  document.querySelectorAll("[data-related]").forEach((el) => {
    const ids = (DATA.related_by_experience || {})[el.dataset.related] || [];
    el.textContent = ids.map((id) => names[id] || id).join(" · ");
  });
}
function renderAll() { renderCS(); renderPricing(); renderBI(); renderAuto(); renderExec(); renderRelated(); }
["cs-threshold", "cs-capacity", "cs-efficacy"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderCS));
["pricing-delta", "pricing-elast", "pricing-comp"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderPricing));
["bi-churn", "bi-acq", "bi-price"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderBI));
["auto-vol", "auto-cost"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderAuto));

/* ---------- tabs ---------- */
const EXP_ORDER = ["cs", "pricing", "bi", "auto", "exec"];
function showExp(id) {
  EXP_ORDER.forEach((e) => { document.getElementById("exp-" + e).hidden = e !== id; });
  document.querySelectorAll("#exp-tabs [role=tab]").forEach((b) =>
    b.setAttribute("aria-selected", String(b.dataset.exp === id)));
  document.getElementById("exp-" + id)?.scrollIntoView({ block: "start" });
}
document.querySelectorAll("#exp-tabs [role=tab]").forEach((b) =>
  b.addEventListener("click", () => { stopTour(false); showExp(b.dataset.exp); }));

/* ---------- presentation + guided tour ---------- */
let tourTimer = null, tourProgressTimer = null;
const TOUR_CAPTIONS = {
  cs: "cs_title", pricing: "pricing_title", bi: "bi_title", auto: "auto_title", exec: "exec_title",
};
function stopTour(restoreCaption = true) {
  if (tourTimer) { clearInterval(tourTimer); tourTimer = null; }
  if (tourProgressTimer) { clearInterval(tourProgressTimer); tourProgressTimer = null; }
  document.getElementById("tour-progress").style.width = "0%";
  if (restoreCaption) document.getElementById("tour-caption").textContent = t("tour_idle");
}
function startTour(totalSeconds) {
  stopTour(false);
  let step = 0;
  const stepMs = Math.max(4000, (totalSeconds * 1000) / EXP_ORDER.length);
  const startedAt = Date.now();
  const advance = () => {
    if (step >= EXP_ORDER.length) { stopTour(); return; }
    const id = EXP_ORDER[step];
    showExp(id);
    document.getElementById("tour-caption").textContent = `${step + 1}/${EXP_ORDER.length} · ${t(TOUR_CAPTIONS[id])}`;
    step += 1;
  };
  advance();
  tourTimer = setInterval(advance, stepMs);
  tourProgressTimer = setInterval(() => {
    const pct = Math.min(100, Math.round(100 * (Date.now() - startedAt) / (totalSeconds * 1000)));
    document.getElementById("tour-progress").style.width = pct + "%";
    if (pct >= 100) stopTour();
  }, 250);
}
document.querySelectorAll("[data-tour]").forEach((b) =>
  b.addEventListener("click", () => startTour(+b.dataset.tour)));
document.getElementById("tour-stop").addEventListener("click", () => stopTour());
document.addEventListener("keydown", (e) => { if (e.key === "Escape") stopTour(); });
document.getElementById("present-toggle").addEventListener("click", (e) => {
  const on = document.body.classList.toggle("present");
  e.currentTarget.setAttribute("aria-pressed", String(on));
});

/* ---------- downloadable reports ---------- */
function downloadText(name, text, mime) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function buildReport(kind) {
  const head = "# NEXUS Demo Experience — informe de simulación\n\nDatos sintéticos. Las cifras son salidas de las fórmulas de simulación con los supuestos elegidos; no son resultados de clientes reales.\n";
  if (kind === "cs" && lastCS) {
    return head + `\n## Customer Success\n- ARR en riesgo: ${fmtEUR(lastCS.arrAtRisk)}\n- ARR recuperable proyectado: ${fmtEUR(lastCS.saved)}\n`
      + lastCS.atRisk.map((a) => `- ${a.name}: riesgo ${a.risk}, ARR ${fmtEUR(a.arr_eur)}`).join("\n") + "\n";
  }
  if (kind === "pricing" && lastPricing) {
    return head + "\n## Pricing (escenario actual)\n" + lastPricing.map((r) =>
      `- ${r.name}: precio ${fmtEUR(r.price)}, clientes ${r.customers}, ingresos ${fmtEUR(r.revenue)}, margen ${r.marginPct}%`).join("\n") + "\n";
  }
  if (kind === "bi" && lastBI) {
    return head + `\n## Business Intelligence\n- MRR proyectado (mes 6): ${fmtEUR(lastBI.mrr6)}\n- Ingresos acumulados: ${fmtEUR(lastBI.cumulative)}\n- Crecimiento mensual neto: ${lastBI.rate}%\n`;
  }
  if (kind === "auto" && lastAuto) {
    return head + "\n## AI Automation\n" + lastAuto.map((p) =>
      `- ${p.name}: manual ${fmtEUR(p.manual)} · determinista ${fmtEUR(p.det)} (−${p.savingDet}%) · IA ${fmtEUR(p.ai)} (−${p.savingAi}%)`).join("\n") + "\n";
  }
  return head;
}
document.querySelectorAll("[data-download]").forEach((b) =>
  b.addEventListener("click", () => downloadText(`informe-${b.dataset.download}.md`, buildReport(b.dataset.download), "text/markdown")));
document.getElementById("exec-download").addEventListener("click", () => {
  const first = (DATA.executive || [])[0];
  if (first) downloadText(`informe-ejecutivo-${first.id}.md`, first.proposal || "", "text/markdown");
});

applyLang(LANG);
window.TonyDemo = { buildReport, computeCS, pricingScenario, biProjection, automationCalc, applyLang };
