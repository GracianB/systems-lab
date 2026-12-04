/* Systems Lab product showroom.
   Static cards are the SEO and no-JS fallback; all enhancements are progressive. */
(() => {
  "use strict";
  const root = document.querySelector("#products");
  if (!root) return;

  const cards = [...root.querySelectorAll(".product-tile")];
  const buttons = [...root.querySelectorAll("[data-product-filter]")];
  const input = root.querySelector("[data-product-search]");
  const status = root.querySelector("[data-product-results]");
  const toolbar = root.querySelector(".showroom-toolbar");
  const grid = root.querySelector("[data-product-grid]");
  if (!cards.length || !buttons.length || !input || !status || !toolbar || !grid) return;

  const STORAGE_KEY = "systems-lab:collection:v1";
  const MAX_COMPARE = 3;
  const labels = {
    es: {
      placeholder: "Buscar un producto o tecnología…", search: "Buscar productos", one: "producto", many: "productos", all: "de",
      empty: "Ningún producto coincide. Prueba otra categoría o búsqueda.", saved: "Guardados", save: "Guardar", unsave: "Quitar de guardados",
      compare: "Comparar", remove: "Quitar comparación", compareTitle: "Comparar proyectos", compareOpen: "Ver comparación",
      clear: "Limpiar selección", compareHint: "Elige entre 2 y 3 proyectos para comparar.", selectedOne: "proyecto seleccionado", selectedMany: "proyectos seleccionados",
      limit: "Puedes comparar hasta tres proyectos.", noSaved: "Aún no has guardado proyectos.", category: "Categoría", access: "Acceso", overview: "Qué es", tools: "Tecnologías", boundary: "Límites y contexto",
      close: "Cerrar comparación", unavailable: "Este proyecto no tiene una demo pública enlazada."
    },
    en: {
      placeholder: "Search products or technologies…", search: "Search products", one: "product", many: "products", all: "of",
      empty: "No matching products. Try a different search or category.", saved: "Saved", save: "Save", unsave: "Remove from saved",
      compare: "Compare", remove: "Remove from comparison", compareTitle: "Compare projects", compareOpen: "View comparison",
      clear: "Clear selection", compareHint: "Choose 2–3 projects to compare.", selectedOne: "project selected", selectedMany: "projects selected",
      limit: "You can compare up to three projects.", noSaved: "You have not saved any projects yet.", category: "Category", access: "Access", overview: "What it is", tools: "Tools", boundary: "Limits & context",
      close: "Close comparison", unavailable: "This project has no public demo link."
    }
  };
  const dossiers = [
    {
      title: "AIGORITMO",
      es: { heading: "Por dentro del laboratorio", summary: "Un espacio de conversación con cuatro identidades y dos formas de ejecución: una aplicación local-first y una vista remota protegida.", facts: ["Llama · Qwen · Arcana · Arcano", "Modelos locales y voz Piper en la aplicación local", "La demo remota usa escenas guiadas", "GPT y ElevenLabs son opcionales; las API de pago están desactivadas en la demo"], boundary: "El laboratorio remoto requiere acceso. Las conversaciones privadas y la aplicación completa no viven en esta web." },
      en: { heading: "Inside the lab", summary: "A conversational space with four identities and two execution paths: a local-first application and a protected remote preview.", facts: ["Llama · Qwen · Arcana · Arcano", "Local models and Piper speech in the local app", "The remote preview uses guided scenarios", "GPT and ElevenLabs are optional; paid APIs are disabled in the demo"], boundary: "The remote lab requires access. Private conversations and the full application are not hosted on this website." }
    },
    {
      title: "OHANA",
      es: { heading: "Un mundo que se juega", summary: "Aventura para navegador construida alrededor de personajes, transformaciones, combate en tiempo real y escenarios Canvas.", facts: ["12 personajes · 5 formas por personaje", "10 salas dibujadas con Canvas", "Combate en tiempo real", "Experiencia cooperativa"], boundary: "La ilustración editorial identifica el universo; el enlace abre la experiencia jugable publicada." },
      en: { heading: "A world you can play", summary: "A browser adventure built around characters, transformations, real-time combat and Canvas environments.", facts: ["12 characters · 5 forms per character", "10 Canvas-rendered rooms", "Real-time combat", "Co-operative experience"], boundary: "The editorial artwork introduces the world; the link opens the published playable experience." }
    },
    {
      title: "VÓRTICE",
      es: { heading: "Un instrumento audiovisual", summary: "Una experiencia generativa en tiempo real: el campo visual responde a la interacción en lugar de reproducir un vídeo.", facts: ["Partículas en tiempo real con WebGL", "7 movimientos visuales", "Síntesis sonora procedural", "La vista integrada se carga solo cuando la activas"], boundary: "El póster es arte editorial, no una captura ni una prueba de que la demo externa esté disponible." },
      en: { heading: "An audiovisual instrument", summary: "A real-time generative experience: the visual field responds to interaction instead of playing back a video.", facts: ["Real-time WebGL particles", "7 visual movements", "Procedural sound synthesis", "The embedded preview loads only when you activate it"], boundary: "The poster is editorial artwork, not a screenshot or proof that the external demo is available." }
    },
    {
      title: "CUSTOMER HEALTH INTELLIGENCE",
      es: { heading: "Decisiones que se pueden explicar", summary: "Command Center y scoring por reglas para priorizar señales de riesgo, adopción y siguientes acciones.", facts: ["Motor de reglas: no es aprendizaje automático", "Tres perfiles sectoriales conceptuales", "Datos ficticios y euros simulados", "Workflow de n8n inactivo; Slack aún no está conectado"], boundary: "Es una demo pública con datos de ejemplo. No contiene cuentas, integraciones ni registros de clientes reales." },
      en: { heading: "Decisions you can explain", summary: "A Command Center and rules-based scoring to prioritise signals around risk, adoption and next actions.", facts: ["Rules engine: not machine learning", "Three conceptual industry profiles", "Fictitious data and simulated euros", "Inactive n8n workflow; Slack is not connected yet"], boundary: "This is a public sample-data demo. It contains no real customer accounts, integrations or records." }
    },
    {
      title: "REVOPS STUDIO",
      es: { heading: "Operaciones con trazabilidad", summary: "Una demo para explorar la calidad de datos, flujos operativos y decisiones revisables con ejemplos.", facts: ["Validación de datos CSV", "Reglas y flujos operativos", "Decisiones y revisión trazables", "Demo pública con datos de ejemplo"], boundary: "No está conectada a sistemas de clientes ni ejecuta operaciones reales." },
      en: { heading: "Operations with a paper trail", summary: "A demo for exploring data quality, operational workflows and reviewable decisions using sample records.", facts: ["CSV data validation", "Rules and operational workflows", "Traceable decisions and review", "Public demo with sample data"], boundary: "It is not connected to customer systems and does not perform live operations." }
    },
    {
      title: "BODYTONE SUPPORT OS",
      es: { heading: "Un caso profesional real", summary: "Trabajo de experiencia de soporte: Help Center público en Zendesk, automatización y reporting en Power BI.", facts: ["Help Center de Zendesk publicado", "Procesos y automatización de soporte", "Reporting con Power BI", "Caso profesional; no es un producto autónomo de IA"], boundary: "El portal es público; los tickets y datos privados de clientes no se muestran aquí." },
      en: { heading: "A real professional case", summary: "Support-experience work: a public Zendesk Help Center, automation and Power BI reporting.", facts: ["Published Zendesk Help Center", "Support processes and automation", "Power BI reporting", "Professional case study; not an autonomous AI product"], boundary: "The help portal is public; private customer tickets and records are not shown here." }
    },
    {
      title: "CUTTER STUDIO",
      es: { heading: "Herramienta creativa local", summary: "Concepto en desarrollo para transcribir vídeo, editar subtítulos y preparar clips verticales en un flujo local.", facts: ["Transcripción de vídeo", "Subtítulos editables", "Flujo de trabajo local-first", "Desarrollo privado"], boundary: "No hay editor online, servicio público ni repositorio privado enlazado desde esta página." },
      en: { heading: "A local creative tool", summary: "A work-in-progress concept for video transcription, editable subtitles and vertical-clip preparation in a local workflow.", facts: ["Video transcription", "Editable captions", "Local-first workflow", "Private development"], boundary: "There is no online editor, public service or private repository linked from this page." }
    }
  ];
  const language = () => document.documentElement.getAttribute("data-lang") === "en" ? "en" : "es";
  const normalize = (text) => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const keyFor = (card) => normalize(card.querySelector("h3")?.textContent || "project").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const records = new Map();
  cards.forEach((card, index) => {
    const record = dossiers[index];
    if (!record) return;
    const key = keyFor(card);
    card.dataset.productKey = key;
    records.set(key, { card, record });
  });

  function readSaved() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return new Set(Array.isArray(data.saved) ? data.saved.filter((key) => records.has(key)) : []);
    } catch { return new Set(); }
  }
  function writeSaved() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ saved: [...saved].slice(0, cards.length) })); }
    catch { /* The in-memory collection remains usable when storage is disabled. */ }
  }
  let saved = readSaved();
  const compared = new Set();
  let favoritesOnly = false;

  const savedFilter = document.createElement("button");
  savedFilter.type = "button";
  savedFilter.className = "collection-filter";
  savedFilter.setAttribute("aria-pressed", "false");
  savedFilter.dataset.collectionFilter = "saved";
  toolbar.insertBefore(savedFilter, toolbar.querySelector(".showroom-search"));

  const tray = document.createElement("aside");
  tray.className = "collection-tray";
  tray.hidden = true;
  tray.setAttribute("aria-label", "Project comparison");
  const trayCopy = document.createElement("div");
  trayCopy.className = "collection-tray-copy";
  const trayTitle = document.createElement("strong");
  const trayHint = document.createElement("span");
  trayCopy.append(trayTitle, trayHint);
  const trayItems = document.createElement("div");
  trayItems.className = "collection-tray-items";
  const trayCompare = document.createElement("button");
  trayCompare.type = "button";
  trayCompare.className = "collection-compare-open";
  const trayClear = document.createElement("button");
  trayClear.type = "button";
  trayClear.className = "collection-clear";
  const trayActions = document.createElement("div");
  trayActions.className = "collection-tray-actions";
  trayActions.append(trayCompare, trayClear);
  tray.append(trayCopy, trayItems, trayActions);
  grid.insertAdjacentElement("afterend", tray);

  const dialog = document.createElement("dialog");
  dialog.className = "collection-dialog";
  dialog.setAttribute("aria-labelledby", "collection-dialog-title");
  const dialogPanel = document.createElement("div");
  dialogPanel.className = "collection-dialog-panel";
  const dialogHeader = document.createElement("header");
  dialogHeader.className = "collection-dialog-header";
  const dialogHeading = document.createElement("h2");
  dialogHeading.id = "collection-dialog-title";
  const dialogClose = document.createElement("button");
  dialogClose.type = "button";
  dialogClose.className = "collection-dialog-close";
  dialogHeader.append(dialogHeading, dialogClose);
  const tableWrap = document.createElement("div");
  tableWrap.className = "collection-table-wrap";
  const table = document.createElement("table");
  table.className = "collection-table";
  tableWrap.append(table);
  dialogPanel.append(dialogHeader, tableWrap);
  dialog.append(dialogPanel);
  root.append(dialog);

  function render() {
    const lang = language();
    const t = labels[lang];
    const query = normalize(input.value.trim());
    let shown = 0;
    for (const card of cards) {
      const category = card.dataset.productCategory || "";
      const key = card.dataset.productKey;
      const haystack = normalize([card.dataset.productKeywords, card.textContent].join(" "));
      const match = (filter === "all" || category === filter) && (!query || haystack.includes(query)) && (!favoritesOnly || saved.has(key));
      card.hidden = !match;
      if (match) shown++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.productFilter === filter));
    savedFilter.setAttribute("aria-pressed", String(favoritesOnly));
    status.textContent = shown === 0 ? (favoritesOnly && saved.size === 0 ? t.noSaved : t.empty) : `${shown} ${shown === 1 ? t.one : t.many} ${t.all} ${cards.length}`;
  }

  function projectName(key) { return records.get(key)?.card.querySelector("h3")?.textContent.trim() || key; }
  function updateTray() {
    const lang = language();
    const t = labels[lang];
    const keys = [...compared];
    tray.hidden = keys.length === 0;
    trayTitle.textContent = t.compareTitle;
    trayHint.textContent = keys.length ? `${keys.length} ${keys.length === 1 ? t.selectedOne : t.selectedMany}` : t.compareHint;
    trayCompare.textContent = t.compareOpen;
    trayCompare.disabled = keys.length < 2;
    trayClear.textContent = t.clear;
    trayItems.replaceChildren();
    for (const key of keys) {
      const chip = document.createElement("span");
      chip.className = "collection-chip";
      const name = document.createElement("span");
      name.textContent = projectName(key);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `${lang === "en" ? "Remove" : "Quitar"} ${projectName(key)} ${lang === "en" ? "from comparison" : "de la comparación"}`);
      remove.addEventListener("click", () => toggleCompared(key));
      chip.append(name, remove);
      trayItems.append(chip);
    }
    for (const { card } of records.values()) {
      const button = card.querySelector("[data-collection-compare]");
      const key = card.dataset.productKey;
      if (!button) continue;
      const active = compared.has(key);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? (lang === "en" ? "Selected" : "Seleccionado") : t.compare;
      button.setAttribute("aria-label", `${active ? t.remove : t.compare}: ${projectName(key)}`);
    }
  }
  function toggleCompared(key) {
    if (compared.has(key)) compared.delete(key);
    else if (compared.size >= MAX_COMPARE) {
      trayHint.textContent = labels[language()].limit;
      return;
    } else compared.add(key);
    updateTray();
  }
  function renderComparison() {
    const lang = language();
    const t = labels[lang];
    const selected = [...compared].map((key) => records.get(key)).filter(Boolean);
    if (selected.length < 2) return;
    dialogHeading.textContent = t.compareTitle;
    dialogClose.textContent = "×";
    dialogClose.setAttribute("aria-label", t.close);
    table.replaceChildren();
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    const blank = document.createElement("th");
    blank.scope = "col";
    blank.textContent = lang === "en" ? "DIMENSION" : "DIMENSIÓN";
    headRow.append(blank);
    for (const { card } of selected) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = card.querySelector("h3")?.textContent.trim() || "Project";
      headRow.append(cell);
    }
    head.append(headRow);
    table.append(head);

    const rows = [
      { label: t.category, value: (entry) => entry.card.querySelector(".product-tile-domain")?.textContent.trim() || entry.card.dataset.productCategory || "—" },
      { label: t.access, value: (entry) => entry.card.querySelector(".product-access")?.textContent.trim() || entry.card.dataset.productStatus || "—" },
      { label: t.overview, value: (entry) => entry.record[lang].summary },
      { label: t.tools, value: (entry) => [...entry.card.querySelectorAll(".product-stack span")].map((item) => item.textContent.trim()).join(" · ") || "—" },
      { label: t.boundary, value: (entry) => entry.record[lang].boundary }
    ];
    const body = document.createElement("tbody");
    for (const row of rows) {
      const tr = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = row.label;
      tr.append(label);
      for (const entry of selected) {
        const cell = document.createElement("td");
        cell.textContent = row.value(entry);
        tr.append(cell);
      }
      body.append(tr);
    }
    table.append(body);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else { dialog.setAttribute("open", ""); dialog.focus(); }
  }

  for (const { card, record } of records.values()) {
    const copy = card.querySelector(".product-tile-copy");
    if (!copy) continue;
    const key = card.dataset.productKey;
    const actions = document.createElement("div");
    actions.className = "collection-card-actions";
    const save = document.createElement("button");
    save.type = "button";
    save.className = "collection-save";
    save.dataset.collectionSave = key;
    const compare = document.createElement("button");
    compare.type = "button";
    compare.className = "collection-compare";
    compare.dataset.collectionCompare = key;
    compare.addEventListener("click", () => toggleCompared(key));
    save.addEventListener("click", () => {
      if (saved.has(key)) saved.delete(key);
      else saved.add(key);
      writeSaved();
      localize();
      window.dispatchEvent(new CustomEvent("systems-lab:collection", { detail: { saved: saved.size } }));
    });
    actions.append(save, compare);
    const inspect = copy.querySelector(".product-inspect");
    if (inspect) copy.insertBefore(actions, inspect);
    else copy.append(actions);

    const details = document.createElement("details");
    details.className = "product-fieldnotes";
    details.dataset.dossier = record.title;
    const summary = document.createElement("summary");
    const content = document.createElement("div");
    content.className = "product-fieldnotes-content";
    const heading = document.createElement("h4");
    const description = document.createElement("p");
    description.className = "product-fieldnotes-summary";
    const list = document.createElement("ul");
    list.className = "product-fieldnotes-facts";
    const boundary = document.createElement("p");
    boundary.className = "product-fieldnotes-boundary";
    content.append(heading, description, list, boundary);
    details.append(summary, content);
    const target = copy.querySelector(".product-stack, .product-tile-actions");
    if (target) target.insertAdjacentElement("afterend", details);
    else copy.append(details);

    details.addEventListener("toggle", () => {
      summary.textContent = details.open
        ? (language() === "en" ? "Close project notes −" : "Cerrar notas del proyecto −")
        : (language() === "en" ? "Explore project notes +" : "Explorar notas del proyecto +");
    });
    card.dataset.dossierSummary = "";
    card.dataset.dossierFacts = "";
    card._labDossier = { record, heading, description, list, boundary, summary, details };
  }

  function localize() {
    const lang = language();
    const t = labels[lang];
    input.placeholder = t.placeholder;
    input.setAttribute("aria-label", t.search);
    savedFilter.textContent = `${t.saved} · ${saved.size}`;
    savedFilter.setAttribute("aria-label", `${t.saved} (${saved.size})`);
    for (const { card } of records.values()) {
      const key = card.dataset.productKey;
      const save = card.querySelector("[data-collection-save]");
      const savedNow = saved.has(key);
      save.textContent = savedNow ? (lang === "en" ? "Saved" : "Guardado") : t.save;
      save.setAttribute("aria-pressed", String(savedNow));
      save.setAttribute("aria-label", `${savedNow ? t.unsave : t.save}: ${projectName(key)}`);
      const dossier = card._labDossier;
      if (dossier) {
        const copy = dossier.record[lang];
        dossier.heading.textContent = copy.heading;
        dossier.description.textContent = copy.summary;
        dossier.list.replaceChildren();
        for (const fact of copy.facts) {
          const item = document.createElement("li");
          item.textContent = fact;
          dossier.list.append(item);
        }
        dossier.boundary.textContent = copy.boundary;
        dossier.summary.textContent = dossier.details.open
          ? (lang === "en" ? "Close project notes −" : "Cerrar notas del proyecto −")
          : (lang === "en" ? "Explore project notes +" : "Explorar notas del proyecto +");
        dossier.summary.setAttribute("aria-label", `${dossier.summary.textContent.replace(/[+−]$/, "").trim()}: ${projectName(key)}`);
      }
    }
    render();
    updateTray();
  }

  function setSavedFilter() {
    favoritesOnly = !favoritesOnly;
    savedFilter.setAttribute("aria-pressed", String(favoritesOnly));
    render();
    if (favoritesOnly && saved.size === 0) input.value = "";
  }
  buttons.forEach((button) => button.addEventListener("click", () => {
    filter = button.dataset.productFilter;
    render();
  }));
  savedFilter.addEventListener("click", setSavedFilter);
  input.addEventListener("input", render);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      input.value = "";
      render();
    }
  });
  trayCompare.addEventListener("click", renderComparison);
  trayClear.addEventListener("click", () => { compared.clear(); updateTray(); });
  dialogClose.addEventListener("click", () => dialog.close?.());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close?.(); });
  dialog.addEventListener("keydown", (event) => { if (event.key === "Escape" && !dialog.open) dialog.removeAttribute("open"); });
  document.addEventListener("click", (event) => {
    if (event.target.closest?.("[data-set-lang]")) window.setTimeout(localize, 0);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) { saved = readSaved(); localize(); }
  });
  if (typeof MutationObserver === "function") {
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  }
  if (!document.querySelector('link[data-product-fieldnotes]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./product-fieldnotes.css";
    stylesheet.dataset.productFieldnotes = "";
    document.head.append(stylesheet);
  }
  if (!document.querySelector('link[data-product-collection]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./product-collection.css";
    stylesheet.dataset.productCollection = "";
    document.head.append(stylesheet);
  }
  // The catalogue remains real HTML and usable without these enhancements.
  localize();
})();
