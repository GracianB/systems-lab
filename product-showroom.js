/* Systems Lab product showroom.
   Static cards are the SEO and no-JS fallback; enhancements never own navigation. */
(() => {
  "use strict";
  const root = document.querySelector("#products");
  if (!root) return;
  const cards = [...root.querySelectorAll(".product-tile")];
  const buttons = [...root.querySelectorAll("[data-product-filter]")];
  const input = root.querySelector("[data-product-search]");
  const status = root.querySelector("[data-product-results]");
  const labels = {
    es: { placeholder: "Buscar un producto o tecnología…", search: "Buscar productos", one: "producto", many: "productos", all: "de", empty: "Ningún producto coincide. Prueba otra categoría o búsqueda." },
    en: { placeholder: "Search products or technologies…", search: "Search products", one: "product", many: "products", all: "of", empty: "No matching products. Try a different search or category." }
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

  function language() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "es";
  }
  const normalized = (text) => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  function render() {
    const lang = language();
    const t = labels[lang];
    const query = normalized(input.value.trim());
    let shown = 0;
    for (const card of cards) {
      const category = card.dataset.productCategory || "";
      const haystack = normalized([card.dataset.productKeywords, card.textContent].join(" "));
      const match = (filter === "all" || category === filter) && (!query || haystack.includes(query));
      card.hidden = !match;
      if (match) shown++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.productFilter === filter));
    status.textContent = shown === 0 ? t.empty : `${shown} ${shown === 1 ? t.one : t.many} ${t.all} ${cards.length}`;
  }
  let filter = "all";

  function addDossier(card, record) {
    const copy = card.querySelector(".product-tile-copy");
    if (!copy || !record || copy.querySelector(".product-fieldnotes")) return;
    const details = document.createElement("details");
    details.className = "product-fieldnotes";
    details.dataset.dossier = record.title;
    const summary = document.createElement("summary");
    summary.dataset.dossierSummary = "";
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
    const inspect = copy.querySelector(".product-inspect");
    if (inspect) copy.insertBefore(details, inspect);
    else copy.append(details);

    function localize() {
      const copyForLanguage = record[language()];
      summary.textContent = details.open
        ? (language() === "en" ? "Close project notes −" : "Cerrar notas del proyecto −")
        : (language() === "en" ? "Explore project notes +" : "Explorar notas del proyecto +");
      summary.setAttribute("aria-label", `${summary.textContent.replace(/[+−]$/, "").trim()}: ${record.title}`);
      heading.textContent = copyForLanguage.heading;
      description.textContent = copyForLanguage.summary;
      list.replaceChildren();
      for (const fact of copyForLanguage.facts) {
        const item = document.createElement("li");
        item.textContent = fact;
        list.append(item);
      }
      boundary.textContent = copyForLanguage.boundary;
    }
    details.addEventListener("toggle", localize);
    localize();
    return localize;
  }

  const dossierLocalizers = cards.map((card, index) => addDossier(card, dossiers[index])).filter(Boolean);
  function localize() {
    const t = labels[language()];
    input.placeholder = t.placeholder;
    input.setAttribute("aria-label", t.search);
    render();
    dossierLocalizers.forEach((update) => update());
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      filter = button.dataset.productFilter;
      render();
    });
  }
  input.addEventListener("input", render);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      input.value = "";
      render();
    }
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest?.("[data-set-lang]")) window.setTimeout(localize, 0);
  });
  if (typeof MutationObserver === "function") {
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  }
  window.addEventListener("popstate", localize);
  if (!document.querySelector('link[data-product-fieldnotes]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./product-fieldnotes.css";
    stylesheet.dataset.productFieldnotes = "";
    document.head.append(stylesheet);
  }
  // The section remains fully usable with scripts disabled: all product cards are real HTML.
  localize();
})();
