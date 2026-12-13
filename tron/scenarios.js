export const scenarios = {
  success: {
    name: ["Customer Success","Customer Success","Customer Success"],
    brief: ["Una cuenta renueva en 30 días. Hay 12 usuarios sin activar y 8 horas disponibles.","An account renews in 30 days. Twelve users are inactive and eight hours are available.","Un account si rinnova tra 30 giorni. Dodici utenti sono inattivi e ci sono otto ore disponibili."],
    choices: [["Formación","Enablement","Formazione"],["Escalar bloqueo","Escalate blocker","Inoltra il blocco"]],
    metrics: [["Usuarios alcanzados","Users reached","Utenti raggiunti"],["Horas restantes","Hours remaining","Ore residue"]],
    evaluate: choice => choice === 0 ? [12,2] : [4,5],
    proof: ["Priorización explicable. Señales de cuenta → reglas → recomendación.","Explainable prioritization. Account signals → rules → recommendation.","Priorità spiegabili. Segnali dell’account → regole → raccomandazione."],
    source: "customer-health-intelligence/tree/f0001f134a83f73007ec873625f8546df9d45991",
    question: ["¿Qué comprobarías con el cliente antes de comprometer el plan?","What would you confirm with the customer before committing?","Cosa verificheresti con il cliente prima di confermare il piano?"]
  },
  data: {
    name: ["Data Analytics","Data Analytics","Data Analytics"],
    brief: ["De 120 filas, 108 son válidas. Hay 9 recuperables y el mínimo de cobertura es 95 %.","Of 120 rows, 108 are valid. Nine can be recovered and the coverage threshold is 95%.","Su 120 righe, 108 sono valide. Nove sono recuperabili e la soglia è del 95%."],
    choices: [["Publicar hoy","Publish today","Pubblica oggi"],["Reparar y validar","Repair and validate","Ripara e valida"]],
    metrics: [["Cobertura (%)","Coverage (%)","Copertura (%)"],["Filas excluidas","Excluded rows","Righe escluse"]],
    evaluate: choice => { const kept=108+choice*9; return [kept/120*100,120-kept]; },
    proof: ["Trazabilidad del indicador. Importación → calidad → cobertura y decisión.","Metric traceability. Import → quality → coverage and decision.","Tracciabilità della metrica. Importazione → qualità → copertura e decisione."],
    source: "revops-studio/tree/7cc1e49649ee896a73943d7cd42ba3218c4b1d9f",
    question: ["¿Qué exclusiones se deben explicar en el informe?","Which exclusions belong in the report?","Quali esclusioni vanno spiegate nel report?"]
  },
  pricing: {
    name: ["Pricing","Pricing","Pricing"],
    brief: ["PVP 100 €, coste 62 €. El escenario compara 40 ventas a precio completo con 50 ventas al 10 % de descuento.","List price €100, cost €62. Compare 40 sales at list price with 50 sales at a 10% discount.","Prezzo di listino 100 €, costo 62 €. Confronta 40 vendite a listino con 50 vendite con sconto del 10%."],
    choices: [["Mantener PVP","Keep list price","Mantieni il listino"],["Probar descuento","Test a discount","Prova lo sconto"]],
    metrics: [["Ingresos (€)","Revenue (€)","Ricavi (€)"],["Contribución (€)","Contribution (€)","Margine di contribuzione (€)"]],
    evaluate: choice => { const price=100-choice*10, sales=40+choice*10; return [price*sales,(price-62)*sales]; },
    proof: ["Análisis de sensibilidad de precio, volumen y coste. RevOps Studio aporta el contexto de decisión; esta fórmula es del simulador.","Price, volume and cost sensitivity. RevOps Studio provides decision context; this formula belongs to the simulator.","Sensibilità di prezzo, volume e costo. RevOps Studio fornisce il contesto; la formula appartiene al simulatore."],
    source: "revops-studio/tree/7cc1e49649ee896a73943d7cd42ba3218c4b1d9f",
    question: ["¿A partir de cuántas ventas compensa el descuento?","How many sales would make the discount worthwhile?","Da quante vendite conviene lo sconto?"]
  },
  ai: {
    name: ["IA","AI","IA"],
    brief: ["De 80 solicitudes semanales, 48 son rutinarias. Dispones de 180 minutos de revisión.","Of 80 weekly requests, 48 are routine. You have 180 review minutes.","Su 80 richieste settimanali, 48 sono di routine. Hai 180 minuti di revisione."],
    choices: [["Piloto conservador","Conservative pilot","Pilota prudente"],["Piloto amplio","Broader pilot","Pilota più ampio"]],
    metrics: [["Borradores","Drafts","Bozze"],["Minutos de revisión","Review minutes","Minuti di revisione"]],
    evaluate: choice => { const drafts=16+choice*20; return [drafts,(80-drafts)*4]; },
    proof: ["Diseño de límites para IA. Clasificación → borrador → aprobación humana. El código de referencia es una demo de soporte con reglas.","AI boundaries. Classification → draft → human approval. The reference code is a rules-based support demo.","Limiti per l’IA. Classificazione → bozza → approvazione umana. Il codice di riferimento è una demo di assistenza a regole."],
    source: "systems-lab/tree/267f59c25b403d746b15822d9b7aef07861488ed/bodytone-chatbot",
    question: ["¿Qué medirías para decidir si el piloto sigue?","What would you measure to decide whether to continue?","Cosa misureresti per decidere se proseguire?"]
  },
  automation: {
    name: ["Automatización","Automation","Automazione"],
    brief: ["Hay 60 solicitudes rutinarias y 20 excepciones. Cada tarea manual dura 4 minutos.","There are 60 routine requests and 20 exceptions. Each manual task takes four minutes.","Ci sono 60 richieste di routine e 20 eccezioni. Ogni attività manuale richiede quattro minuti."],
    choices: [["Cola manual","Manual queue","Coda manuale"],["Reglas y excepciones","Rules and exceptions","Regole ed eccezioni"]],
    metrics: [["Excepciones manuales","Manual exceptions","Eccezioni manuali"],["Minutos operativos","Operating minutes","Minuti operativi"]],
    evaluate: choice => [20, (80-choice*60)*4+choice*60],
    proof: ["Diseño de flujos. Entrada → regla → resolución o cola humana. La demo pública permite inspeccionar la clasificación.","Workflow design. Intake → rule → resolution or human queue. The public demo exposes the classification for inspection.","Progettazione dei flussi. Ingresso → regola → risoluzione o coda umana. La demo pubblica permette di esaminare la classificazione."],
    source: "systems-lab/tree/267f59c25b403d746b15822d9b7aef07861488ed/bodytone-chatbot",
    question: ["¿Cómo detectarías errores de enrutamiento y recuperarías los casos?","How would you detect routing errors and recover affected cases?","Come rileveresti errori di instradamento e recupereresti i casi?"]
  }
};
