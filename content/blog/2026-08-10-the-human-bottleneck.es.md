+++
title = "El Cuello de Botella Humano"
description = "Los agentes de IA entregan más rápido de lo que puedes revisar. Decide qué cambios necesitan toda tu atención y haz que el resto sea seguro sin ella."
draft = false
[taxonomies]
tags = [ "ai", "software", "leadership", "agile" ]
[extra]
tldr = "Los agentes entregan más rápido de lo que puedes revisar. Reserva la revisión completa para seguridad, acciones irreversibles y codebases nuevos, haz que lo demás sea fácil de deshacer y da autonomía a los agentes que se la han ganado."
subtitle = "Cómo elegir a qué dedicas tu atención"
static_thumbnail = "/images/blog/2026-08-10/cover.webp"
series = "ai"
series_order = 9
related_posts = [
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2025-04-12-ship-show-ask.md",
]
related_readings = [
  "readings/2021-05-28-peopleware.md",
  "readings/2020-04-03-high-output-management.md",
  "readings/2021-09-12-turn-the-ship-around.md",
]
+++

Mi agente [OpenClaw](https://openclaw.ai), [Sauron](https://sauronbot.github.io/about/), corre varios agentes de programación en paralelo. Uno revisa la calidad del código, otro se encarga de las integraciones y otro escribe tests. Abren PRs, se revisan entre ellos y me avisan cuando hay que decidir algo. Toda decisión importante sigue pasando por mí, así que ahora la parte más lenta del sistema soy yo.

Puedo añadir más [agentes](/es/blog/build-your-own-team-of-agents/). No puedo añadir más de mí, así que tengo que elegir a qué dedico mi atención.

<!-- more -->

## Cuando revisas todo, empiezas a leer por encima

La mayoría de equipos trata la revisión humana como una puerta: nada avanza hasta que lo aprueba una persona. Tenía sentido cuando los humanos escribían el código. Tiene menos cuando los agentes producen diez PRs mientras te tomas el café de la mañana.

Tu instinto es revisarlos todos. Cuando lo intentas, empiezas a leer por encima. Dejas de detectar problemas reales y clicas "approve" en piloto automático.

Escribí sobre un problema relacionado en [La IA Te Da Velocidad, No Calidad](/es/blog/ai-gives-you-speed-not-quality/). El marrón se movió de escribir código a revisarlo.

## Deja actuar a los agentes mientras miras

Puedes dejar que los agentes actúen sin esperar una aprobación, siempre que puedas observar e intervenir. El nombre de esto es _human-on-the-loop_.

Un piloto trabaja así. El avión vuela solo la mayor parte del tiempo, y el piloto toma el control cuando los instrumentos muestran que algo va mal. Los instrumentos son lo que lo hace seguro, y para tus agentes son las alertas que configures. Sin ellas, no sabrás cuándo mirar.

El caso de los pilotos también muestra el riesgo. La FAA, la autoridad de aviación de Estados Unidos, lo llama [dependencia de la automatización](https://www.faa.gov/sites/faa.gov/files/MayJun2025.pdf): los pilotos que dependen de la automatización durante demasiado tiempo pueden perder las destrezas manuales que necesitan en una emergencia. A los desarrolladores nos puede pasar lo mismo.

Así que practica a propósito. Lee diffs que no tienes que leer. Repasa los cambios en la terminal. Pídele al agente que explique su razonamiento antes de mergear.

## Cuatro casos siguen necesitando una revisión completa

- **Código de seguridad.** Flujos de login, API keys, checks de permisos: cualquier sitio donde un error da acceso a quien no debería tenerlo.
- **Acciones que no se pueden deshacer.** Migraciones de base de datos, borrado de datos, transferencias de dinero, mensajes enviados a usuarios.
- **Un codebase nuevo.** En tu primer mes estás aprendiendo el terreno, y leer por encima diez PRs al día no te lo va a enseñar.
- **Cambios que exigen un responsable.** Si una política o regulación exige que una persona apruebe el cambio, un agente no puede asumir esa responsabilidad.

Dales toda tu atención.

## Reducir lo que necesita revisión

Para todo lo demás, cambia el trabajo para que menos cosas te necesiten desde el principio.

**Haz que reintentar una operación sea seguro.** Si un job de sync puede correr dos veces sin romper nada, no tienes que aprobar cada ejecución.

**Haz los cambios fáciles de deshacer.** Usa feature flags, despliega primero para un grupo pequeño y asegúrate de poder hacer rollback en segundos. Así apruebas un experimento que puedes parar.

**Deja que el build cace los errores.** Automatiza los checks que puede hacer una máquina. En este sitio, `check-assets.py` rompe el build cuando una página apunta a un fichero que no existe. Sin él, podría renombrar `search.js` y publicar todas las páginas con la búsqueda rota. En una revisión se puede pasar por alto, pero el build lo caza.

**Muestra mejor contexto para revisar.** Pide un resumen junto al diff: qué cambió, por qué, qué se probó y qué podría salir mal. Tiene que nombrar los riesgos reales. "Sin breaking changes, pero este fichero tocó una interfaz pública" te dice dónde mirar.

## Corta el trabajo en porciones finas

Los agentes no discuten el alcance. Pides un buscador y te llega una capa de caché, un sistema de configuración y tres interfaces que nadie pidió.

Escriben el código que pediste y luego el que suponen que necesitarás más adelante. La regla contra eso es vieja, [YAGNI](/es/blog/london-vs-chicago/) ("no lo vas a necesitar"), y los agentes la rompen a velocidad de máquina. Te toca revisar y mantener cada línea de más.

Jina Yoon [señala la causa](https://newsletter.posthog.com/p/software-factories): un agente al que le pasas un ticket recibe las restricciones técnicas y nada del problema, así que supone. En PostHog, qué construir lo deciden los ingenieros, no los PMs. Yo defiendo lo mismo, porque no puedes diseñar bien un sistema sin entender el problema que resuelve.

La solución también es vieja. Corta el trabajo en _vertical slices_: un camino fino de la pantalla a la base de datos que un usuario pueda usar. Si construyes la capa de repositorios esta semana y los controladores el mes que viene, nada llega a producción hasta que se mergea el último PR gordo. Entonces te toca revisar un mes de suposiciones de golpe, y eso es [waterfall](/es/blog/what-is-waterfall/) en una caja más pequeña.

Tú decides qué construir y cuánto. El cómo déjaselo al agente.

## Deja que los agentes se ganen su autonomía

Onboardea a un agente como a un desarrollador junior. Revisa todo al principio, y revisa menos según demuestre buen criterio.

Básate en datos. Cuenta cuántas veces el cambio de un agente se revierte o causa un bug, por área de código. Si sus actualizaciones de dependencias siempre están bien pero sus cambios de auth dan problemas, confía en él para lo primero y sigue revisando lo segundo.

Los agentes también pueden revisarse entre ellos antes de que tú veas el código, para que el tuyo sea el último check.

## La responsabilidad y el aprendizaje siguen siendo humanos

Este enfoque deja dos cosas que tienen que resolver las personas.

**La alerta de las 3am.** Cuando un agente entrega un bug, la alerta va a un humano. El sistema es tuyo, y tú pones las reglas que dejan que el código llegue a producción.

**Cómo crecen los juniors.** Arreglar lint, actualizar dependencias y añadir cobertura de tests daba a los juniors una forma segura de aprender el codebase. Si los agentes se quedan con ese trabajo, reemplázalo a propósito, con mentoría, walkthroughs de arquitectura y exposición guiada a incidentes de producción.

## Gasta la atención que ahorras

Dedícala a decisiones de arquitectura, dirección de producto, confianza del cliente y respuesta a incidentes.

[Ship, Show, Ask](/es/blog/ship-show-ask/) siempre fue sobre ajustar la atención al riesgo. Podías saltártelo cuando había poco que revisar. Con agentes que producen diez PRs por hora, no puedes.

Abre tus últimos diez PRs mergeados y marca aquellos en los que tu revisión cambió algo. Sigue revisando ese tipo de cambios, y busca la forma de que los demás sean seguros sin ti.

![Un camino de grava que se adentra en el bosque, junto a una valla metálica](/images/blog/2026-08-10/footer.webp)
