(() => {
  "use strict";
  const get = (id) => document.getElementById(id);
  const studio = get("decision-studio");
  const modal = get("decision-tour");
  const angle = get("decision-angle");
  if (!studio) return;
  const roles = [
    {id:"success",name:"Customer Success",example:"customer-health-intelligence",sha:"f0001f134a83f73007ec873625f8546df9d45991"},
    {id:"data",name:"Data Analytics",example:"revops-studio",sha:"7cc1e49649ee896a73943d7cd42ba3218c4b1d9f"},
    {id:"ai",name:"AI & Automation",example:"systems-lab",sha:"267f59c25b403d746b15822d9b7aef07861488ed",suffix:"/bodytone-chatbot"},
    {id:"product",name:"Product Management",example:"project-ohana",sha:"4865eb8760bd33e4a1e7049902a422d0f84ece0f"}
  ];
  const lang = () => document.documentElement.lang;
  const tr = (tuple) => tuple[({es:0,en:1,it:2})[lang()] ?? 0];
  const wording = {
    heading:trio("La mesa de decisiones","The decision desk","Il tavolo delle decisioni"),
    intro:trio("Cuatro perspectivas para poner a prueba una decisión y contrastarla con un producto del catálogo.","Four perspectives to test a decision and compare it with a product in the collection.","Quattro prospettive per mettere alla prova una decisione e confrontarla con un prodotto del catalogo."),
    present:trio("Modo entrevista","Interview mode","Modalità colloquio"),
    evidence:trio("Código de referencia ↗","Pinned source ↗","Codice di riferimento ↗"),
    demo:trio("Abrir experiencia ↗","Open experience ↗","Apri l’esperienza ↗"),
    exercise:trio("Simulación de soporte ↗","Support simulation ↗","Simulazione di assistenza ↗"),
    close:trio("Cerrar","Close","Chiudi"),
    reset:trio("Restablecer","Reset","Ripristina"),
    next:trio("Siguiente →","Next →","Avanti →"),
    prev:trio("← Anterior","← Previous","← Indietro"),
    finish:trio("Finalizar","Finish","Termina")
  };
  const prompts = {
    success:trio("Prioriza la cuenta ficticia que renueva pronto. Ajusta la adopción, los bloqueos y el acompañamiento.","Prioritize a fictional account approaching renewal. Adjust adoption, blockers and enablement.","Dai priorità a un account fittizio in rinnovo. Regola adozione, blocchi e accompagnamento."),
    data:trio("Decide si puedes publicar el indicador de una importación ficticia de 120 filas.","Decide whether you can publish the metric from a fictional 120-row import.","Decidi se pubblicare la metrica di un’importazione fittizia di 120 righe."),
    ai:trio("Dimensiona un piloto de borradores y comprueba la capacidad de revisión humana.","Size a drafting pilot and check the available human review capacity.","Dimensiona un progetto pilota per le bozze e verifica la capacità di revisione umana."),
    product:trio("Presupuesta un prototipo y elige qué podrías validar en una sesión de juego.","Budget a prototype and choose what you could validate in a playtest.","Definisci il budget del prototipo e scegli cosa validare in un playtest.")
  };
  const questionKeys = {success:"health",data:"revops",ai:"workflow",product:"ohana"};
  const $copy = (key) => tr(exhibitCopy[key] || wording[key]);
  const make = (tag, text, cls) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (cls) element.className = cls;
    return element;
  };
  const button = (text, handler) => {
    const element = make("button", text, "decision-button");
    element.type = "button";
    element.addEventListener("click", handler);
    return element;
  };
  const link = (text, href) => {
    const element = make("a", text, "decision-button");
    element.href = href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    return element;
  };
  const facts = (role) => get("decision-case-" + role.id).closest(".product-tile");
  const roleTitle = (role) => facts(role).querySelector("h3").textContent;
  const evidence = (role) => {
    const source = facts(role).querySelector(".product-main-link").href;
    return role.id === "ai" ? [
      link($copy("demo"), source),
      link($copy("exercise"), new URL("./bodytone-chatbot/frontend/", location.href)),
      link($copy("evidence"), "https://github.com/GracianB/" + role.example + "/tree/" + role.sha + role.suffix)
    ] : [
      link($copy("demo"), source),
      link($copy("evidence"), "https://github.com/GracianB/" + role.example + "/tree/" + role.sha)
    ];
  };
  let active = 0;
  let tour;
  let timer;
  const values = Object.fromEntries(roles.map(({id}) => [
    id,Object.fromEntries(simulators[id].controls.map((item) => [item.key,item.initial]))
  ]));
  studio.hidden = false;
  const rotate = mountRing(get("decision-ring"));
  function updateAngle(degrees) {
    angle.value = degrees;
    angle.setAttribute("aria-valuetext", roles[active].name + " · " + degrees + "°");
    rotate(degrees);
  }
  function select(index, degrees = index * 90) {
    active = index;
    [...get("decision-lenses").children].forEach((el, i) => el.setAttribute("aria-pressed", String(i === active)));
    updateAngle(degrees);
    renderScenario();
  }
  angle.addEventListener("input", () => {
    const degrees = Number(angle.value);
    const index = Math.floor(degrees / 90);
    if (index !== active) select(index, degrees);
    else updateAngle(degrees);
  });
  get("decision-lenses").append(...roles.map((role, i) => button(role.name, () => select(i))));
  const format = (value) => new Intl.NumberFormat(lang()).format(value);

  function renderScenario() {
    const role = roles[active];
    const card = facts(role);
    const references = make("div", undefined, "decision-actions");
    references.append(...evidence(role));
    get("decision-reference").replaceChildren(make("h4", roleTitle(role)),
      make("p", card.querySelector(".product-tile-description").textContent), references);
    const model = simulators[role.id];
    const state = values[role.id];
    const baseline = Object.fromEntries(model.controls.map((item) => [item.key,item.initial]));
    const initial = model.evaluate(baseline);
    const form = make("div", undefined, "decision-inputs");
    const result = make("p", undefined, "decision-advice");
    result.setAttribute("role","status");
    const metrics = make("div", undefined, "decision-metrics");
    const widgets = model.controls.map((item) => {
      const row = make("div", undefined, "decision-input");
      const input = make("input");
      input.type = "range";
      input.id = "decision-" + item.key;
      input.min = item.min;
      input.max = item.max;
      const text = make("label", tr(item.name));
      text.htmlFor = input.id;
      const output = make("output");
      output.setAttribute("for", input.id);
      input.addEventListener("input", () => { state[item.key] = Number(input.value); recalculate(); });
      row.append(text,output,input);
      form.append(row);
      return {input,output,item};
    });
    function recalculate() {
      const current = model.evaluate(state);
      for (const {input,output,item} of widgets) {
        input.value = state[item.key];
        output.value = format(state[item.key]) + (item.unit ? " " + item.unit : "");
      }
      metrics.replaceChildren(...current.metrics.map((row, i) => {
        const delta = Math.round((row.value - initial.metrics[i].value) * 10) / 10;
        const box = make("div", undefined, "decision-metric");
        box.append(make("span",tr(row.label)),make("strong", format(row.value) + (row.unit ? " " + row.unit : "")),
          make("small",$copy("changes") + " " + (delta > 0 ? "+" : "") + format(delta)));
        return box;
      }));
      result.textContent = tr(current.advice);
    }
    get("decision-model").replaceChildren(make("p",tr(prompts[role.id])), form, metrics, result,
      button($copy("reset"), () => { Object.assign(state, baseline); recalculate(); }));
    recalculate();
  }

  function clock() {
    const display = get("decision-clock");
    if (!display || !tour) return;
    const running = tour.start === null ? 0 : (performance.now() - tour.start) / 1000;
    const seconds = Math.max(0, Math.ceil(tour.seconds - running - tour.elapsed));
    display.textContent = Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");
  }
  function drawTour(focus = true) {
    const root = get("decision-tour-body");
    const title = make("h3", tour ? roleTitle(tour.order[tour.index]) : $copy("tourTitle"));
    title.id = "decision-tour-title";
    title.tabIndex = -1;
    root.replaceChildren(title);
    if (!tour) {
      root.append(make("p", $copy("tourIntro")));
      const menu = make("div",undefined,"decision-actions");
      for (const [seconds,key] of [[90,"tourShort"],[300,"tourLong"],[0,"tourFree"]]) {
        menu.append(button($copy(key), () => startTour(seconds)));
      }
      root.append(menu);
    } else {
      const role = tour.order[tour.index];
      const card = facts(role);
      root.prepend(make("p",role.name + " · " + (tour.index+1) + " / " + tour.order.length,"decision-kicker"));
      root.append(make("p",card.querySelector(".product-tile-description").textContent));
      const stack = card.querySelector(".product-stack");
      if (stack) root.append(make("p",[...stack.children].map((item) => item.textContent).join(" · "),"decision-kicker"));
      if (tour.seconds !== 90) {
        const outcome = simulators[role.id].evaluate(values[role.id]);
        root.append(make("h4",$copy("question")),make("p",tr(interviewQuestions[questionKeys[role.id]])),
          make("p",tr(trio("Escenario sintético actual","Current synthetic scenario","Scenario sintetico attuale")) + " · " +
            outcome.metrics.map((row) => tr(row.label) + " " + format(row.value) + " " + row.unit).join(" · "),"decision-kicker"));
      }
      const links = make("div",undefined,"decision-actions");
      links.append(...evidence(role));
      root.append(links);
      if (tour.seconds) {
        const time = make("p",undefined,"decision-clockline");
        const output = make("span");
        output.id = "decision-clock";
        output.setAttribute("role","timer");
        const toggle = button($copy(tour.start === null ? "resume" : "pause"), () => {
          if (tour.start === null) tour.start = performance.now();
          else {tour.elapsed += (performance.now()-tour.start)/1000; tour.start = null;}
          toggle.textContent = $copy(tour.start === null ? "resume" : "pause");
          clock();
        });
        time.append(output,toggle);
        root.append(time);
        clock();
      }
      const buttons = make("div",undefined,"decision-actions");
      const previous = button($copy("prev"), () => step(-1));
      previous.disabled = tour.index === 0;
      const last = tour.index + 1 === tour.order.length;
      buttons.append(previous, button($copy(last ? "finish" : "next"), () => last ? modal.close() : step(1)));
      root.append(buttons);
    }
    if (focus) title.focus();
  }
  function step(delta) {
    if (!tour || tour.index + delta < 0 || tour.index + delta >= tour.order.length) return;
    tour.index += delta;
    drawTour();
  }
  function startTour(seconds) {
    const order = [roles[active],...roles.filter((_,i) => i !== active)];
    tour = {seconds, order:order.slice(0,seconds === 90 ? 2 : 4), index:0, elapsed:0, start:performance.now()};
    clearInterval(timer);
    if (seconds) timer = setInterval(clock,250);
    drawTour();
  }
  get("decision-present").addEventListener("click", () => {
    drawTour(false);
    modal.showModal();
    get("decision-tour-title").focus();
  });
  modal.addEventListener("close", () => { clearInterval(timer); tour = undefined; });
  modal.addEventListener("keydown", (event) => {
    if (tour && ["ArrowRight","ArrowLeft"].includes(event.key)) {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  function localize() {
    get("decision-kicker").textContent = tr(trio("LABORATORIO · DATOS SINTÉTICOS","LAB · SYNTHETIC DATA","LABORATORIO · DATI SINTETICI"));
    get("decision-title").textContent = $copy("heading");
    get("decision-description").textContent = $copy("intro");
    get("decision-present").textContent = $copy("present");
    const shortcut = get("decision-shortcut");
    shortcut.textContent = $copy("heading") + " ↘";
    shortcut.hidden = false;
    get("decision-angle-label").textContent = $copy("angle");
    get("decision-close").textContent = $copy("close");
    renderScenario();
  }
  select(0);
  localize();
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
