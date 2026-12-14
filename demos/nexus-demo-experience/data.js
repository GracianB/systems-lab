window.TONY_DATA = {
 "schema": "nexus.tony-demo-data.v1",
 "note": "synthetic demonstration data — no real clients, results or prices",
 "cs_accounts": [
  {
   "id": "acc-alfa",
   "name": "Alfa (sintética)",
   "arr_eur": 48000,
   "health": 82,
   "tickets_30d": 3,
   "usage_trend_pct": 6,
   "days_since_login": 2,
   "risk": 18.0
  },
  {
   "id": "acc-beta",
   "name": "Beta (sintética)",
   "arr_eur": 120000,
   "health": 34,
   "tickets_30d": 14,
   "usage_trend_pct": -22,
   "days_since_login": 19,
   "risk": 84.6
  },
  {
   "id": "acc-gamma",
   "name": "Gamma (sintética)",
   "arr_eur": 36500,
   "health": 58,
   "tickets_30d": 7,
   "usage_trend_pct": -4,
   "days_since_login": 9,
   "risk": 46.5
  },
  {
   "id": "acc-delta",
   "name": "Delta (sintética)",
   "arr_eur": 210000,
   "health": 71,
   "tickets_30d": 5,
   "usage_trend_pct": 3,
   "days_since_login": 4,
   "risk": 29.7
  },
  {
   "id": "acc-epsilon",
   "name": "Épsilon (sintética)",
   "arr_eur": 89000,
   "health": 22,
   "tickets_30d": 21,
   "usage_trend_pct": -35,
   "days_since_login": 31,
   "risk": 100.0
  },
  {
   "id": "acc-zeta",
   "name": "Zeta (sintética)",
   "arr_eur": 15400,
   "health": 49,
   "tickets_30d": 9,
   "usage_trend_pct": -8,
   "days_since_login": 12,
   "risk": 60.5
  }
 ],
 "pricing_plans": [
  {
   "id": "basic",
   "name": "Basic",
   "current_price": 29,
   "competitor_price": 32,
   "cost": 7,
   "base_customers": 4200
  },
  {
   "id": "pro",
   "name": "Pro",
   "current_price": 99,
   "competitor_price": 109,
   "cost": 31,
   "base_customers": 1150
  },
  {
   "id": "enterprise",
   "name": "Enterprise",
   "current_price": 399,
   "competitor_price": 379,
   "cost": 165,
   "base_customers": 96
  }
 ],
 "pricing_baseline": [
  {
   "id": "basic",
   "name": "Basic",
   "current_price": 29,
   "competitor_price": 32,
   "cost": 7,
   "base_customers": 4200,
   "simulated_price": 29.0,
   "demand_factor": 1.0,
   "customers": 4200.0,
   "revenue": 121800,
   "gross_margin_pct": 75.9,
   "gross_profit": 92400
  },
  {
   "id": "pro",
   "name": "Pro",
   "current_price": 99,
   "competitor_price": 109,
   "cost": 31,
   "base_customers": 1150,
   "simulated_price": 99.0,
   "demand_factor": 1.0,
   "customers": 1150.0,
   "revenue": 113850,
   "gross_margin_pct": 68.7,
   "gross_profit": 78200
  },
  {
   "id": "enterprise",
   "name": "Enterprise",
   "current_price": 399,
   "competitor_price": 379,
   "cost": 165,
   "base_customers": 96,
   "simulated_price": 399.0,
   "demand_factor": 1.0,
   "customers": 96.0,
   "revenue": 38304,
   "gross_margin_pct": 58.6,
   "gross_profit": 22464
  }
 ],
 "bi_series": [
  {
   "month": 1,
   "mrr": 80630.6,
   "growth_pct": 1.37,
   "churn_pct": 3.04,
   "tickets": 303
  },
  {
   "month": 2,
   "mrr": 78856.73,
   "growth_pct": 1.65,
   "churn_pct": 3.85,
   "tickets": 275
  },
  {
   "month": 3,
   "mrr": 77634.45,
   "growth_pct": 1.77,
   "churn_pct": 3.32,
   "tickets": 271
  },
  {
   "month": 4,
   "mrr": 76469.93,
   "growth_pct": 1.25,
   "churn_pct": 2.75,
   "tickets": 265
  },
  {
   "month": 5,
   "mrr": 75881.11,
   "growth_pct": 2.57,
   "churn_pct": 3.34,
   "tickets": 252
  },
  {
   "month": 6,
   "mrr": 75016.07,
   "growth_pct": 1.55,
   "churn_pct": 2.69,
   "tickets": 194
  },
  {
   "month": 7,
   "mrr": 73245.69,
   "growth_pct": 1.26,
   "churn_pct": 3.62,
   "tickets": 317
  },
  {
   "month": 8,
   "mrr": 73274.99,
   "growth_pct": 2.72,
   "churn_pct": 2.68,
   "tickets": 316
  },
  {
   "month": 9,
   "mrr": 72359.05,
   "growth_pct": 1.61,
   "churn_pct": 2.86,
   "tickets": 269
  },
  {
   "month": 10,
   "mrr": 70940.81,
   "growth_pct": 1.8,
   "churn_pct": 3.76,
   "tickets": 265
  },
  {
   "month": 11,
   "mrr": 70068.24,
   "growth_pct": 1.61,
   "churn_pct": 2.84,
   "tickets": 270
  },
  {
   "month": 12,
   "mrr": 68877.08,
   "growth_pct": 1.3,
   "churn_pct": 3.0,
   "tickets": 301
  }
 ],
 "processes": [
  {
   "id": "triage",
   "name": "Triage de tickets de soporte",
   "volume_month": 1800,
   "manual_minutes": 9,
   "deterministic_minutes": 0.4,
   "deterministic_touch_rate": 0.22,
   "ai_minutes_incl_review": 2.8,
   "ai_touch_rate": 0.08,
   "volume": 1800,
   "manual_cost": 7560,
   "deterministic_cost": 1999,
   "ai_cost": 2957,
   "saving_deterministic_pct": 73.6,
   "saving_ai_pct": 60.9,
   "manual_hours": 270.0,
   "assumption": "minutes and touch-rates are scenario inputs chosen by the visitor"
  },
  {
   "id": "onboarding-docs",
   "name": "Documentación de onboarding",
   "volume_month": 140,
   "manual_minutes": 55,
   "deterministic_minutes": 3,
   "deterministic_touch_rate": 0.35,
   "ai_minutes_incl_review": 14,
   "ai_touch_rate": 0.12,
   "volume": 140,
   "manual_cost": 3593,
   "deterministic_cost": 1454,
   "ai_cost": 1346,
   "saving_deterministic_pct": 59.5,
   "saving_ai_pct": 62.5,
   "manual_hours": 128.3,
   "assumption": "minutes and touch-rates are scenario inputs chosen by the visitor"
  },
  {
   "id": "pricing-reports",
   "name": "Informes de pricing semanales",
   "volume_month": 48,
   "manual_minutes": 110,
   "deterministic_minutes": 6,
   "deterministic_touch_rate": 0.1,
   "ai_minutes_incl_review": 25,
   "ai_touch_rate": 0.05,
   "volume": 48,
   "manual_cost": 2464,
   "deterministic_cost": 381,
   "ai_cost": 683,
   "saving_deterministic_pct": 84.5,
   "saving_ai_pct": 72.3,
   "manual_hours": 88.0,
   "assumption": "minutes and touch-rates are scenario inputs chosen by the visitor"
  }
 ],
 "executive": [
  {
   "company": "HR Cloudtools (empresa sintética)",
   "id": "co-hr",
   "segment": "B2B SaaS",
   "top_service": "customer_success",
   "fit_signals": [
    "churn",
    "onboarding",
    "soporte"
   ],
   "proposal": "# Propuesta customer success — HR Cloudtools (empresa sintética)\n\nDocumento de trabajo generado desde las señales aportadas; sin datos inventados.\n\n## Contexto (señales aportadas por la empresa)\n\n- Segmento detectado: B2B SaaS (evidencia: saas, suscripción, b2b, empresas).\n- Señal registrada: «churn en el segmento pyme».\n- Señal registrada: «onboarding lento detectado por soporte».\n- Señal registrada: «buscan pricing por valor».\n- Señal de ajuste (customer_success): churn, onboarding, soporte\n\n## Hipótesis a validar (no son hechos)\n\nLas siguientes afirmaciones son hipótesis de trabajo derivadas de las señales anteriores. La primera conversación existe para confirmarlas o descartarlas; no se presenta ninguna cifra como resultado.\n\n- Hipótesis: existe fricción en «cancelaciones tras el primer trimestre».\n- Hipótesis: existe fricción en «soporte desbordado en horas punta».\n\n## Piloto propuesto\n\nPiloto de 3 semanas: mapa del ciclo de vida, 3 saludes de cuenta medibles y plan de onboarding de un cohorte.\n\n## Entregables\n\n- Mapa de ciclo de vida y riesgos\n- Playbook de onboarding v1\n- Tablero de salud (3 métricas acordadas)\n\n## Métricas de éxito\n\nSe acuerdan ANTES del piloto (línea base + objetivo + ventana de medición). Sin métrica acordada no hay piloto.\n\n## Inversión\n\n[a acordar tras validar alcance] — no se presupuesta sin las hipótesis confirmadas.\n\n## Próximos pasos\n\n- Llamada de validación de 30 min (hipótesis sí/no).\n- Si hay encaje: alcance del piloto por escrito y aprobación humana antes de empezar.\n- Nada se envía ni se compromete sin esa aprobación.\n",
   "portfolio_top": [
    "chloe",
    "omar",
    "nexus"
   ]
  },
  {
   "company": "ShopScale (empresa sintética)",
   "id": "co-shop",
   "segment": "SaaS",
   "top_service": "automation",
   "fit_signals": [
    "manual",
    "operaciones",
    "workflow",
    "procesos"
   ],
   "proposal": "# Propuesta automation — ShopScale (empresa sintética)\n\nDocumento de trabajo generado desde las señales aportadas; sin datos inventados.\n\n## Contexto (señales aportadas por la empresa)\n\n- Segmento detectado: SaaS (evidencia: suscripción, b2b).\n- Señal registrada: «packaging de planes poco claro».\n- Señal registrada: «operaciones manuales en workflows».\n- Señal registrada: «descuentos inconsistentes».\n- Señal de ajuste (automation): manual, operaciones, workflow, procesos\n\n## Hipótesis a validar (no son hechos)\n\nLas siguientes afirmaciones son hipótesis de trabajo derivadas de las señales anteriores. La primera conversación existe para confirmarlas o descartarlas; no se presenta ninguna cifra como resultado.\n\n- Hipótesis: existe fricción en «muchos tickets por dudas de planes».\n- Hipótesis: existe fricción en «procesos manuales repetitivos».\n\n## Piloto propuesto\n\nPiloto de 2–3 semanas: automatizar UN flujo repetitivo de principio a fin, medido antes/después.\n\n## Entregables\n\n- Mapa del flujo actual\n- Automatización v1 en producción\n- Medición antes/después\n\n## Métricas de éxito\n\nSe acuerdan ANTES del piloto (línea base + objetivo + ventana de medición). Sin métrica acordada no hay piloto.\n\n## Inversión\n\n[a acordar tras validar alcance] — no se presupuesta sin las hipótesis confirmadas.\n\n## Próximos pasos\n\n- Llamada de validación de 30 min (hipótesis sí/no).\n- Si hay encaje: alcance del piloto por escrito y aprobación humana antes de empezar.\n- Nada se envía ni se compromete sin esa aprobación.\n",
   "portfolio_top": [
    "omar",
    "chloe",
    "nexus"
   ]
  },
  {
   "company": "FinOps Enterprise (empresa sintética)",
   "id": "co-fin",
   "segment": "B2B SaaS",
   "top_service": "ai",
   "fit_signals": [
    "llm",
    "copiloto",
    "automatización de soporte"
   ],
   "proposal": "# Propuesta ai — FinOps Enterprise (empresa sintética)\n\nDocumento de trabajo generado desde las señales aportadas; sin datos inventados.\n\n## Contexto (señales aportadas por la empresa)\n\n- Segmento detectado: B2B SaaS (evidencia: saas, enterprise, empresas).\n- Señal registrada: «automatización de soporte».\n- Señal registrada: «copiloto con llm en evaluación».\n- Señal registrada: «integraciones por API».\n- Señal de ajuste (ai): llm, copiloto, automatización de soporte\n\n## Hipótesis a validar (no son hechos)\n\nLas siguientes afirmaciones son hipótesis de trabajo derivadas de las señales anteriores. La primera conversación existe para confirmarlas o descartarlas; no se presenta ninguna cifra como resultado.\n\n- Hipótesis: existe fricción en «tiempos de respuesta del soporte enterprise».\n- Hipótesis: existe fricción en «documentación dispersa».\n\n## Piloto propuesto\n\nPiloto de 3 semanas: caso de uso único de IA con evaluación de calidad fijada antes de construir nada.\n\n## Entregables\n\n- Caso de uso y criterios de evaluación\n- Prototipo evaluable\n- Informe de calidad y riesgos\n\n## Métricas de éxito\n\nSe acuerdan ANTES del piloto (línea base + objetivo + ventana de medición). Sin métrica acordada no hay piloto.\n\n## Inversión\n\n[a acordar tras validar alcance] — no se presupuesta sin las hipótesis confirmadas.\n\n## Próximos pasos\n\n- Llamada de validación de 30 min (hipótesis sí/no).\n- Si hay encaje: alcance del piloto por escrito y aprobación humana antes de empezar.\n- Nada se envía ni se compromete sin esa aprobación.\n",
   "portfolio_top": [
    "omar",
    "chloe",
    "nexus"
   ]
  },
  {
   "company": "Tienda Barrio (empresa sintética)",
   "id": "co-retail",
   "segment": "SaaS",
   "top_service": null,
   "fit_signals": [],
   "proposal": "",
   "portfolio_top": [
    "chloe",
    "nexus",
    "ohana"
   ]
  }
 ],
 "portfolio_projects": [
  {
   "id": "systems-lab",
   "name": "SYSTEMS LAB",
   "role": "Portfolio tecnológico",
   "tags": [
    "portfolio",
    "data",
    "automation",
    "ai",
    "engineering"
   ],
   "evidence_refs": [
    "D:\\GitHub\\systems-lab",
    "ATLAS: systems-lab"
   ],
   "demonstrable": [
    "laboratorio/portfolio de sistemas enlazado desde ENDGAME"
   ]
  },
  {
   "id": "chloe",
   "name": "CHLOE",
   "role": "Inteligencia e-commerce",
   "tags": [
    "ecommerce",
    "pricing",
    "customer_success",
    "analytics"
   ],
   "evidence_refs": [
    "ATLAS: chloe-omar",
    "Chloe-Omar/DEMOS-CHLOE-OMAR.md"
   ],
   "demonstrable": [
    "demos profesionales personalizadas de e-commerce"
   ]
  },
  {
   "id": "omar",
   "name": "OMAR",
   "role": "Inteligencia empresarial",
   "tags": [
    "enterprise",
    "automation",
    "ai",
    "operations",
    "customer_success"
   ],
   "evidence_refs": [
    "ATLAS: chloe-omar",
    "Chloe-Omar/INVESTIGACION-OMAR.md"
   ],
   "demonstrable": [
    "demostraciones empresariales personalizadas"
   ]
  },
  {
   "id": "ohana",
   "name": "OHANA",
   "role": "Entretenimiento interactivo",
   "tags": [
    "entertainment",
    "interactive",
    "product",
    "engineering"
   ],
   "evidence_refs": [
    "ATLAS: ohana",
    "project-ohana (ramas/PRs)"
   ],
   "demonstrable": [
    "experiencias y simulaciones interactivas con disciplina de ramas/PRs"
   ]
  },
  {
   "id": "yoga-universe",
   "name": "YOGA UNIVERSE",
   "role": "Bienestar (MANDALA)",
   "tags": [
    "wellness",
    "product",
    "consumer",
    "local_ai"
   ],
   "evidence_refs": [
    "ATLAS: yoga-universe",
    "yoga-instructor-lotus224 (hub local)"
   ],
   "demonstrable": [
    "app local de práctica/diario con guía de uso determinista"
   ]
  },
  {
   "id": "nexus",
   "name": "NEXUS",
   "role": "Orquestación e interoperabilidad",
   "tags": [
    "orchestration",
    "automation",
    "ai",
    "federation",
    "data",
    "engineering"
   ],
   "evidence_refs": [
    "ATLAS: nexus/cortex/mirai",
    "OPERACION-MATRIX (candidata)"
   ],
   "demonstrable": [
    "federación de agentes con autoridad única (CORTEX), relevo de contexto y journal anclado"
   ]
  }
 ],
 "related_by_experience": {
  "cs": [
   "nexus",
   "omar"
  ],
  "pricing": [
   "chloe",
   "nexus"
  ],
  "bi": [
   "systems-lab",
   "nexus"
  ],
  "auto": [
   "omar",
   "nexus"
  ],
  "exec": [
   "systems-lab",
   "chloe",
   "omar",
   "nexus"
  ]
 }
};
