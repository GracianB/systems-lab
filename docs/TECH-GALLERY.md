# Galería tecnológica de Systems Lab

## Base y alcance

La rama parte de main en 267f59c. Se revisaron el sitio publicado, los siete productos, el catálogo estático, el buscador transversal, las preferencias, la matriz de navegadores, el build y los presupuestos. La portada, el catálogo, las demos, el buscador y sus URLs conservan sus responsabilidades. No se incorporan motores de otros proyectos.

El cristal de The Showroom V1, commit d3ab43f, es referencia visual. El atlas muestra un cristal programado con una malla 3D y centra la apertura en cuatro destinos reales. La mesa de decisiones reutiliza la idea de perspectivas y utiliza los títulos, descripciones, capacidades y enlaces públicos de las fichas del catálogo. Los ejercicios son modelos deterministas con datos ficticios. El de automatización modela borradores, revisión y capacidad y no ejecuta acciones de soporte. La vista de cada ejercicio muestra su efecto frente a la configuración inicial.

El torus de la mesa es geometría 3D proyectada sobre Canvas, ajustable por teclado con el control de ángulo. Solo solicita frames al cambiar el ángulo o el tamaño, limita la densidad de renderizado y omite la interpolación con movimiento reducido. La portada proyecta y ordena por profundidad las caras de una superficie toroidal. El cian, el carbón y las superficies claras usan la paleta del sitio; el violeta queda en las caras del cristal. La cámara responde a foco y puntero y deja de solicitar frames al asentarse.

## Modo entrevista

- **90 segundos.** Dos casos a partir de la perspectiva activa y reloj que se puede pausar.
- **5 minutos.** Cuatro casos con preguntas de entrevista, resultados del escenario sintético y reloj pausado a demanda.
- **Exploración libre.** Los cuatro casos sin reloj. Las flechas, los botones y Escape operan dentro del diálogo.

El reloj orienta el ritmo. Al vencer, el visitante conserva el control del avance. Las decisiones permanecen en la pestaña y los simuladores no llaman a servicios externos. La portada, el catálogo, el buscador y esta experiencia se localizan en ES, EN e IT. Las demos enlazadas mantienen sus idiomas y opciones originales.

## Verificación y operación

Abrir dist/index.html o ejecutar el servidor de distribución del repositorio después de node tools/build.mjs. Para producción se conserva el workflow de Pages existente. Usar npm ci, npm run check y npm run test:browser en un entorno con los navegadores instalados. Las pruebas nuevas cubren los cuatro modelos y ejecutan el recorrido, la selección por ángulo, las traducciones, los cambios de alcance y el análisis axe de la mesa en Playwright.
