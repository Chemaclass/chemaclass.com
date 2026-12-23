+++
title = "Idealismo vs Pragmatismo"
description = "Hacer las cosas bien contra sacarlas adelante. Lo que cuestan TDD, pair programming e IA en la práctica, y cómo elijo con un deadline encima."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "leadership" ]
[extra]
tldr = "Los libros describen la versión ideal de cada práctica, y tu código recibe la que te dio tiempo a hacer. Tests primero cuando puedas, después cuando no, y ten claro qué atajos tomaste."
subtitle = "Hacerlo bien y sacarlo adelante"
static_thumbnail = "/images/blog/2026-03-01/cover.webp"
series = "ai"
series_order = 4
related_posts = [
  "blog/2021-08-01-test-driven-development.md",
  "blog/2024-03-28-effective-pair-programming.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2020-08-16-advance-web-application-architecture.md",
  "readings/2018-06-04-clean-architecture.md",
  "readings/2016-05-01-clean-code.md",
]
+++

Crees en la arquitectura limpia, los tests exhaustivos y los procesos disciplinados. También subiste un fix feo a las 11 de la noche el mes pasado, porque el sistema estaba caído y los usuarios esperaban.

Ambas cosas eres tú. Este trabajo necesita al idealista y al pragmático, y te toca elegir cuál lidera en cada momento.

<!-- more -->

## Cada lado falla sin el otro

El **idealismo** es código limpio, comportamiento testeado, entendimiento compartido y diseño con principios. Cuando lo dejas de lado, cada atajo facilita el siguiente, y acabas manteniendo un sistema que preferirías no tocar. La mala calidad del software costó a las empresas estadounidenses [2,41 billones de dólares en 2022](https://web.archive.org/web/20240110163603/https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/), con la deuda técnica como uno de los factores principales.

El **pragmatismo** es trabajar con deadlines, información incompleta, recursos limitados y requisitos que cambian. Cuando lo dejas de lado, pasas semanas perfeccionando una abstracción que el negocio abandonó hace dos sprints.

Solo con idealismo, escribes código bonito que nadie usa. Solo con pragmatismo, entregas algo que funciona hoy y se desmorona más adelante.

## TDD: el beneficio y el coste

Creo en el [desarrollo guiado por tests](/es/blog/test-driven-development/): escribes un test que falla, haces que pase y luego limpias el código. Me obliga a decidir qué quiero antes de construirlo, y puedo refactorizar el resultado con confianza.

Un [estudio en cuatro equipos de Microsoft e IBM](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf) midió el beneficio y el coste. Con TDD, la densidad de defectos bajó entre un 40% y un 90%, y el tiempo de desarrollo subió entre un 15% y un 35%.

{% <deep_dive title="Más sobre el estudio"> %}

El [estudio](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf) cubrió cuatro equipos: tres en Microsoft (Windows, MSN, Visual Studio) y uno en IBM que trabajaba en drivers de dispositivo. Cada equipo TDD se comparó con un equipo similar en el mismo producto, con los mismos lenguajes y herramientas, bajo el mismo manager senior. La única diferencia era TDD.

El equipo de IBM vio una reducción del 40% en densidad de defectos. Los equipos de Microsoft oscilaron entre el 60% y el 90%. Como señaló Nagappan, uno de los autores, "en un ciclo de desarrollo de 12 meses, un 35 por ciento son otros cuatro meses, lo cual es enorme." Aun así, todos los managers lo consideraron rentable, porque el ahorro en mantenimiento después del lanzamiento compensaba de sobra.

Los equipos adoptaron TDD de forma voluntaria. Eso puede explicar parte del resultado, porque aplicas mejor una práctica cuando la has elegido tú.

{% </deep_dive> %}

El coste es mayor cuando exploras. En un dominio nuevo, antes de conocer las abstracciones correctas, escribir los tests primero es como dibujar el mapa de un sitio que no has visto. A veces necesitas código desechable para entender el problema.

{% <deep_dive title="Cuando test-first se encuentra con lo desconocido"> %}

TDD funciona mejor cuando puedes decir _"sé lo que esto debe hacer y lo especificaré primero."_ Cuando lo único que puedes decir es _"aún no estoy seguro de lo que debe hacer,"_ escribe los tests después, o sáltatelos mientras exploras.

Cuando entiendas el problema, vuelve y escribe los tests, para que lo que aprendiste se quede en el código. Llegas al ideal por un camino más largo.

Como comenté en [TDD vs BDD](/es/blog/tdd-vs-bdd/), la fuerza de TDD es su ciclo de feedback, y necesitas saber qué feedback buscas. Mientras lo averiguas, forzar el ciclo puede frenarte más de lo que ayuda.

{% </deep_dive> %}

El idealista dice _"siempre tests primero."_ El pragmático dice _"testea cuando tenga sentido."_ Yo escribo los tests primero cuando puedo y después cuando no, y en los dos casos los tests se escriben.

## Pair programming: el ideal y el overhead

El [pair programming](/es/blog/effective-pair-programming/) es una de las mejores prácticas que un equipo puede adoptar. Dos personas trabajan en un problema y se revisan el código sobre la marcha. El conocimiento se reparte, y cada uno ve lo que al otro se le escapa.

También tiene un coste. Los dos necesitáis las mismas horas libres, el mismo foco y un nivel de energía parecido. En un equipo repartido en varias zonas horarias, las horas en común ya son pocas. Si las llenas de pairing, queda poco espacio para el trabajo individual profundo. Algunos problemas salen mejor con una persona concentrada tres horas que con dos a medio gas durante seis.

{% <deep_dive title="Patrones de pairing y sus trade-offs"> %}

Hay varios patrones de pairing, como Driver-Navigator, Ping-Pong o Tourist Guide, y cada uno encaja en un contexto distinto.

También hay hábitos que arruinan una sesión. El Socio Silencioso deja que el otro haga todo el trabajo. El Dictador no suelta el teclado. El Par Filosófico pasa la sesión entera debatiendo nombres y no escribe código.

El pairing funciona mejor cuando las dos personas están involucradas, el problema gana con dos puntos de vista y la sesión tiene un alcance claro. Si falta una de esas cosas, estás haciendo pairing por costumbre.

Las [pull requests y el pair programming](/es/blog/pull-request-vs-pair-prog/) pueden convivir en el mismo equipo. A veces basta con una revisión asíncrona, y a veces necesitas hablarlo en tiempo real. Depende del problema, las personas y el momento.

{% </deep_dive> %}

Haces pairing para construir entendimiento compartido y detectar errores pronto. Si otro enfoque te da eso en tu contexto, úsalo.

![Un túnel excavado en piedra que se abre a un camino de tierra entre olivos](/images/blog/2026-03-01/middle.webp)

## IA: de escéptico a líder de escuadrón

Hace un año era escéptico con los asistentes de código con IA. De una herramienta que no entiende la arquitectura ni le importa el mantenimiento esperaba código que impresiona y se deteriora rápido. Escribí sobre ello en [La IA te da velocidad, no calidad](/es/blog/ai-gives-you-speed-not-quality/).

Esa preocupación la sigo teniendo. Desde entonces, las herramientas han mejorado, y yo las uso de otra manera.

### Otros ingenieros se resisten, y lo entiendo

Las reacciones de otros ingenieros me sorprenden más que la tecnología: miedo, escepticismo, rechazo total. Yo también estuve ahí. Pasas años dominando algo, y ahora una máquina hace una parte. Eso se siente personal. Pero aferrarte a cómo eran las cosas no va a proteger el oficio, y va a frenar tu propio crecimiento.

### Trato a los agentes como un equipo

Puedes usar la IA como un autocompletado mejor, con un asistente, un chat y un flujo de código. Yo empecé a tratar a los agentes como un equipo. Uno piensa en la arquitectura, otro escribe el primer borrador, otro lo revisa y detecta bugs, y otro escribe tests. Cuando [colaboran](/es/blog/build-your-own-team-of-agents/), tengo el código antes y mejor estructurado.

La IA escribe mucho código en segundos. No le importan la legibilidad, los casos borde ni cómo se verá el código en seis meses. Eres tú quien tiene que hacerse cargo de ese código, entenderlo y quedarse a gusto al subirlo a producción.

Antes pensaba que la IA no podía escribir código limpio. Luego lo probé a mi manera, con [contexto adecuado](/es/blog/mcp-giving-your-ai-agent-the-right-context/), reglas, convenciones, roles especializados y puertas de calidad. Con ese setup, puede escribir buen código. A veces necesita varias iteraciones, pero nosotros también, y la IA no se cansa entre una y otra. El resultado suele ser mejor que lo que yo escribiría solo y con prisa.

Nada de esto funciona si no sabes cómo es una buena arquitectura. Tienes que haber leído los libros, probado cosas, fallado y aprendido qué significa una decisión de diseño para tu proyecto. Con esa experiencia, notas cuándo la IA se equivoca. Sin ella, recibes basura con aspecto convincente y no te das cuenta.

### La IA me deja mantener mis ideales con un deadline

La IA me hizo más idealista. TDD y pair programming competían con los deadlines, y ahora ya no tienen por qué.

Me gusta practicar TDD, y hace poco probé un agente dedicado para ayudarme con los tests. Es sorprendentemente bueno. Mi [coach de TDD](/es/blog/build-your-own-team-of-agents/) guía el ciclo red-green-refactor, y un explorer lee el código antes de que yo lo toque. También tengo un revisor de código limpio, un arquitecto de dominio, un revisor de React y un agente que mantiene la documentación.

Si añado lógica sin un test, el agente de TDD lo detecta. El 100% de cobertura era un objetivo que ponías en una retro y abandonabas para el tercer sprint. Con un agente que lo exige, el proyecto lo mantiene.

Sigo haciendo pairing con personas en los temas complejos. Esa conversación tiene una profundidad que la IA no alcanza, sobre todo cuando un trade-off pide experiencia y criterio. En el día a día, siempre tengo un agente con el que hacer pairing. Le lanzo ideas, cuestiono un enfoque, repaso casos borde y exploro un diseño antes de comprometerme con él.

Cuando los deadlines apretaban, yo dejaba el TDD. Con este setup, lo mantengo.

{% <deep_dive title="Mi setup"> %}

Uso Claude para todo. [Claude Code](/es/blog/inside-the-claude-folder/) con Opus o Sonnet escribe el código: lee el proyecto, sigue las convenciones, ejecuta los tests y abre los PRs. Para hacer brainstorming, discutir arquitectura y redactar documentación, uso la app de Claude y Claude como coworker. Dentro de mi IDE me basta con los plugins que ya tengo. Probé Copilot y Cursor, y no son para mí.

Un agente que sigue mis comandos de TDD y un chat sobre patrones de diseño son dos flujos distintos, y uso los dos.

Claude, Codex, Gemini y otros tienen productos parecidos, y mejoran cada mes. Esa competencia nos viene bien como usuarios. A día de hoy, Claude Code parece la opción más fuerte para mi forma de trabajar. Pero no le guardo lealtad a una marca. Si Anthropic dejara de avanzar y un competidor fuera claramente mejor, cambiaría sin dudar.

{% </deep_dive> %}

Me equivoqué con la IA como se equivocan a menudo los idealistas. La medí contra el código perfecto y me pareció insuficiente. La comparación realista es el mismo equipo escribiendo el mismo código imperfecto, más despacio.

Todavía es pronto, y los ingenieros que aprendan a liderar agentes tendrán ventaja sobre los que compitan contra ellos.

## Ten claro qué atajos tomaste

TDD, pairing e IA siguen el mismo patrón. La versión ideal está en los libros, y la pragmática está en tu código, escrita bajo presión. Necesitas las dos.

La próxima vez que subas un fix a las 11 de la noche, sabrás qué atajos tomaste, por qué, y a qué tienes que volver.

![Ramas de olivo cargadas de aceitunas negras, con el sol entre las hojas](/images/blog/2026-03-01/footer.webp)
