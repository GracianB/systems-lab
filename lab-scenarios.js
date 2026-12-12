"use strict";
const exhibitCopy = {
  angle:["Ángulo del anillo","Ring angle","Angolo dell’anello"],
  tourTitle:["Elige el tiempo de la entrevista","Choose your interview format","Scegli il formato del colloquio"],
  tourIntro:["El recorrido utiliza la perspectiva activa. Avanza a tu ritmo, con las flechas o con los botones.","The tour follows your active lens. Move at your pace with the arrow keys or buttons.","Il percorso segue la prospettiva attiva. Avanza al tuo ritmo con le frecce o i pulsanti."],
  tourShort:["90 segundos · selección rápida","90 seconds · highlights","90 secondi · selezione rapida"],
  tourLong:["5 minutos · revisión de casos","5 minutes · case review","5 minuti · analisi dei casi"],
  tourFree:["Exploración libre","Free exploration","Esplorazione libera"],
  pause:["Pausar reloj","Pause clock","Metti in pausa"], resume:["Reanudar reloj","Resume clock","Riprendi"],
  question:["Pregunta para la entrevista","Interview discussion","Spunto per il colloquio"],
  changes:["Cambio","Change","Variazione"]
};


const interviewQuestions = {
  health:["¿Qué señal comprobarías con el cliente antes de decidir una escalada?","Which signal would you check with the customer before escalating?","Quale segnale verificheresti con il cliente prima di inoltrare il caso?"],
  workflow:["¿Dónde pondrías una revisión humana y qué información necesita?","Where would you place a human review, and what information would it need?","Dove inseriresti una revisione umana e di quali informazioni avrebbe bisogno?"],
  ohana:["¿Qué observarías en los primeros cinco minutos de una sesión?","What would you observe in the first five minutes of a session?","Cosa osserveresti nei primi cinque minuti di una sessione?"],
  revops:["¿Qué exclusiones documentarías antes de publicar la métrica?","Which exclusions would you document before publishing the metric?","Quali esclusioni documenteresti prima di pubblicare la metrica?"]
};
const trio = (es, en, it) => [es, en, it];
const control = (key, name, min, max, initial, unit = "") => ({key, name, min, max, initial, unit});
const metric = (label, value, unit) => ({label, value, unit});

const simulators = {
  success: {
    controls:[
      control("adoption",trio("Adopción de la cuenta","Account adoption","Adozione dell’account"),0,100,48,"%"),
      control("days",trio("Días para renovar","Days to renewal","Giorni al rinnovo"),5,90,30),
      control("friction",trio("Bloqueos abiertos","Open blockers","Blocchi aperti"),0,8,2),
      control("support",trio("Horas de acompañamiento previstas","Planned enablement hours","Ore di supporto previste"),0,12,2)
    ],
    evaluate({adoption, days, friction, support}) {
      const gap = Math.max(0, 75 - adoption - support * 2);
      const pressure = Math.round(gap * .7 + friction * 7 + Math.max(0, 30 - days) * .8);
      return {
        metrics:[metric(trio("Brecha de adopción","Adoption gap","Divario di adozione"),gap,"pp"),
          metric(trio("Presión de renovación","Renewal pressure","Pressione sul rinnovo"),pressure,"pts")],
        advice: pressure >= 45
          ? trio("Alinea al equipo antes de renovar. Resuelve un bloqueo crítico y acuerda una comprobación de adopción con el cliente.","Align the team before renewal. Resolve one critical blocker and agree on an adoption check with the customer.","Allinea il team prima del rinnovo. Risolvi un blocco critico e concorda una verifica dell’adozione con il cliente.")
          : trio("Mantén el seguimiento. Confirma el valor logrado y documenta qué falta para alcanzar el 75 % de adopción.","Keep the follow-up. Confirm the value achieved and document what remains to reach 75% adoption.","Mantieni il contatto. Conferma il valore ottenuto e documenta cosa manca per raggiungere il 75% di adozione.")
      };
    }
  },
  data: {
    controls:[
      control("valid",trio("Registros válidos","Valid records","Record validi"),0,120,108),
      control("repaired",trio("Registros recuperados","Recovered records","Record recuperati"),0,24,0),
      control("required",trio("Cobertura mínima","Minimum coverage","Copertura minima"),80,100,95,"%")
    ],
    evaluate({valid, repaired, required}) {
      const kept = Math.min(120,valid+repaired);
      const coverage = Math.round(1000*kept/120)/10;
      return {
        metrics:[metric(trio("Cobertura","Coverage","Copertura"),coverage,"%"),metric(trio("Filas excluidas","Excluded rows","Righe escluse"),120-kept,"")],
        advice: 100*kept/120 >= required
          ? trio("Publica el indicador con el denominador y documenta las exclusiones.","Publish with the denominator and document exclusions.","Pubblica il denominatore e documenta le esclusioni.")
          : trio("Revisa las filas descartadas antes de publicar. La cobertura queda por debajo de tu mínimo.","Review excluded rows before publishing. Coverage is below your minimum.","Verifica le righe escluse prima di pubblicare. La copertura è inferiore alla soglia minima.")
      };
    }
  },
  ai: {
    controls:[
      control("volume",trio("Solicitudes por semana","Requests per week","Richieste a settimana"),10,200,80),
      control("safe",trio("Solicitudes rutinarias","Routine requests","Richieste di routine"),0,100,60,"%"),
      control("confidence",trio("Umbral de confianza","Confidence threshold","Soglia di confidenza"),50,100,85,"%"),
      control("minutes",trio("Minutos de revisión disponibles","Available review minutes","Minuti disponibili per la revisione"),0,1000,200)
    ],
    evaluate({volume,safe,confidence,minutes}) {
      const drafts = Math.floor(volume * (safe/100) * (1-(confidence-50)/100));
      const review = (volume-drafts)*4;
      return {metrics:[metric(trio("Borradores rutinarios","Routine drafts","Bozze di routine"),drafts,""),
        metric(trio("Minutos de revisión","Review minutes","Minuti di revisione"),review,"min")],
        advice:review > minutes
          ? trio("Faltan minutos de revisión. Limita el piloto y conserva la revisión de facturación y casos sensibles.","Review capacity is short. Limit the pilot and retain review for billing and sensitive requests.","La capacità di revisione è insufficiente. Limita il progetto pilota e mantieni la revisione per fatturazione e richieste sensibili.")
          : trio("Hay capacidad para revisar. Automatiza borradores rutinarios y deja aprobación humana para facturación y casos sensibles.","Review capacity is sufficient. Automate routine drafts and require human approval for billing and sensitive requests.","La capacità è sufficiente. Automatizza le bozze di routine e mantieni l’approvazione umana per fatturazione e richieste sensibili.")
      };
    }
  },
  product: {
    controls:[
      control("budget",trio("Capacidad del sprint","Sprint capacity","Capacità dello sprint"),3,15,7,"pts"),
      control("onboard",trio("Inversión en primer recorrido","First-run investment","Investimento nel primo percorso"),0,6,2,"pts"),
      control("feedback",trio("Inversión en respuesta visual","Feedback investment","Investimento nel feedback"),0,6,2,"pts"),
      control("sessions",trio("Sesiones de prueba","Playtest sessions","Sessioni di prova"),0,6,2)
    ],
    evaluate({budget,onboard,feedback,sessions}) {
      const remaining = budget-onboard-feedback-sessions;
      const hypotheses = Number(onboard>=2)+Number(feedback>=2);
      return {metrics:[metric(trio("Capacidad restante","Remaining capacity","Capacità residua"),remaining,"pts"),
        metric(trio("Hipótesis observables","Observable hypotheses","Ipotesi osservabili"),sessions ? hypotheses : 0,"")],
        advice:remaining < 0
          ? trio("El alcance supera la capacidad. Reduce una inversión y protege las sesiones de prueba.","Scope exceeds capacity. Reduce one investment and protect the playtest sessions.","Il perimetro supera la capacità. Riduci un investimento e proteggi le sessioni di prova.")
          : sessions && hypotheses
            ? trio("Observa si la primera acción se entiende y qué respuesta espera la persona en ese momento.","Observe whether the first action is understood and which feedback the player expects at that moment.","Osserva se la prima azione è chiara e quale feedback si aspetta la persona in quel momento.")
            : trio("Reserva una sesión y define una hipótesis observable sobre recorrido o respuesta visual.","Schedule a session and define an observable hypothesis about onboarding or feedback.","Prenota una sessione e definisci un’ipotesi osservabile sul percorso o sul feedback.")
      };
    }
  }
};
