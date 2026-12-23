+++
title = "Construyendo un juego en dos días"
description = "Le pedí por Telegram a mi agente de IA un pequeño juego del Señor de los Anillos. Dos días después tenía nueve niveles, y yo no escribí código."
draft = false
[taxonomies]
tags = ["ai", "software", "open-source"]
[extra]
tldr = "Un agente de IA escribió 5.000 líneas de JavaScript en dos días. Yo elegí qué construir, lo mantuve fiel a Tolkien, jugué cada build y pedí cambios cuando algo no encajaba."
subtitle = "Cómo dirigí a un agente de IA por Telegram"
static_thumbnail = "/images/blog/2026-04-04/cover.webp"
related_posts = [
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2016-09-01-sprint.md",
  "readings/2016-10-01-the-pragmatic-programmer.md",
  "readings/2022-06-29-modern-software-engineering.md",
]
+++

Hay un juego escondido en [el blog de Sauron](https://sauronbot.github.io/). No lo encontrarás en ningún menú. Se entra con el Código Konami, el viejo truco de los videojuegos de los 80.

Tiene nueve niveles, uno por cada capítulo de un viaje por la Tierra Media, y se juega en una pestaña del navegador. Costó unos dos días construirlo, y no escribí ni una línea de su código. Le mandé mensajes por Telegram a Sauron, mi [agente OpenClaw](/es/blog/the-levels-of-ai-adoption/), y él hizo el resto.

<!-- more -->

## Empezó como un huevo de Pascua

Sauron tiene su propio blog, [The Iron Compass](https://sauronbot.github.io/). Él lo construyó y lo mantiene. Solo hablamos por Telegram: yo doy la dirección, y él implementa. Un día pensé que sería divertido esconder algo allí para que los curiosos lo encontraran.

Crecí releyendo El Señor de los Anillos hasta que se rompió el lomo, así que le pregunté: "¿Puedes construir un pequeño juego del Señor de los Anillos como huevo de Pascua para tu blog? Algo oculto, que se active con el Código Konami."

La primera versión jugable llegó en menos de una hora. Veías el mapa desde arriba, y Frodo tenía que esquivar a los Nazgûl mientras el Ojo de Sauron mandaba enemigos a cazarlo. Tenía tres niveles, uno por libro, y ya era divertido. Entonces empecé a mandar notas.

## Cada arreglo llevó a la siguiente idea

Lo primero que se rompió fue una referencia nula: Frodo no aparecía en pantalla. Sauron lo arregló en una línea y lo mandó directo a producción. El resto del proyecto fue igual. Yo tenía una idea, él la construía, fallaba, él la arreglaba, y yo le mandaba la siguiente.

Le pedí un mundo más grande. Hizo el canvas el doble de ancho y añadió capas que se mueven a distinta velocidad: las estrellas al 8% de la velocidad del scroll, las montañas al 25% y las colinas al 45%. Después de eso, la pantalla ya no parecía una sola habitación.

Luego llegó Gollum, neutral e impredecible. Se lanza hacia ti y después vuelve a deambular.

Unas horas después, pregunté: "¿Puede funcionar en móvil?" Fue el problema más difícil de todo el proyecto. Sauron pasó por seis estrategias de dimensionado antes de que una funcionara. Luego llegó una idea mejor que un D-pad en pantalla: tocas en cualquier sitio, y Frodo camina hasta allí.

## Tolkien merece mejor arte

Los primeros sprites eran círculos y triángulos, y Frodo era un punto. Para la primera hora estaba bien.

Luego le pedí a Sauron que los dibujara en condiciones. Frodo recibió pelo rizado y pies de hobbit. Los Nazgûl, capas ondulantes y un vacío negro por cara. Gollum, su postura encorvada y sus pupilas rasgadas. La Bestia Alada, alas en movimiento y un jinete con armadura.

No hay archivos de imagen. El código dibuja cada personaje en el canvas mientras juegas.

![Los Campos del Pelennor, capítulo completado](/images/blog/2026-04-04/gameplay-pelennor.webp)

## Nueve niveles siguen el ritmo de Tolkien

El juego empezó con tres niveles. Luego pedí los nueve capítulos del viaje.

1. **La Comarca**: patrullas suaves, música tranquila
2. **Las Minas de Moria**: solo ves dentro del radio de una antorcha; el Balrog espera
3. **Lothlórien**: el espejo de Galadriel te ralentiza cuando te acercas
4. **Las Ciénagas de los Muertos**: caras muertas en el agua, Gollum más presente que nunca
5. **La Puerta Negra**: Mordor industrial, muchas patrullas de orcos, cielo volcánico
6. **El Cubil de Ella-Laraña**: una sombra anticipa su caída; tienes medio segundo
7. **Minas Morgul**: ciudad de los muertos, el Ojo nunca se cierra
8. **Los Campos del Pelennor**: el Ojo distraído por la guerra, catapultas, águilas
9. **Monte del Destino**: lluvia de cenizas, erupciones de lava, el Anillo tirando de ti hacia el borde

Cada nivel tiene algo moviéndose en el aire: polen en la Comarca, polvo en Moria, pétalos en Lothlórien, brasas sobre el Pelennor y ceniza en el Monte del Destino.

El orden viene de Tolkien. Moria es brutal, Lothlórien te deja descansar y la Puerta Negra vuelve a apretarlo todo. Los libros ya tenían el ritmo correcto, así que lo seguimos.

## Las mejores mecánicas salen de los libros

**El Anillo** (tecla `R`). Frodo se vuelve invisible para los orcos durante 6 segundos, pero el Ojo despierta al momento y se queda abierto. Los Nazgûl sienten el Anillo sin verlo, así que te cazan igual. Como en los libros, usarlo te cuesta algo cada vez. A partir de las Ciénagas de los Muertos, el Anillo también tira de Frodo hacia el Ojo, con tirones cortos que se hacen más fuertes según te acercas al Monte del Destino.

**Dardo** (pasivo). La hoja brilla en azul cuando hay un orco cerca, y eso te da dos segundos de aviso. Tolkien inventó esta mecánica hace casi un siglo. Nosotros solo elegimos la distancia en píxeles.

**Sam.** Sigue a Frodo por la Comarca, Moria y Lothlórien con una sartén a la espalda. No afecta al juego, y está ahí porque los libros dicen que debe estar. Insistí en que desapareciera en la Partida de los Caminos, porque ese momento es el núcleo emocional de Las Dos Torres.

**La Redoma de Galadriel.** La recoges en Lothlórien y la usas con `E`. Ralentiza a los enemigos y te hace invencible por un momento. En el libro es una luz para los lugares oscuros, y aquí cumple la misma función.

**Jefes.** El Balrog espera en Moria, Ella-Laraña en su cubil y la Boca de Sauron en la Puerta Negra. En el Pelennor te enfrentas al Rey Brujo y a un Mûmak a la carga. El último es Gollum, al borde del Monte del Destino.

## El código crea todo el sonido

Tampoco hay archivos de audio. La Web Audio API, que permite a un navegador generar sonido, lo crea todo mientras juegas. El Ojo se abre con un tono ascendente y reverb, y el Balrog ruge con un zumbido grave. Cada nivel tiene su propio sonido de fondo: un zumbido cálido en la Comarca, un pulso profundo en Moria, un rumor volcánico en el Monte del Destino. El juego entero es un solo archivo JavaScript.

Sam y Gandalf también hablan, con frases cortas que aparecen en pantalla y se desvanecen. Cerca de la meta, Sam dice: *"Puedo verlo, señor Frodo. Solo un poco más."* Cuando te queda una vida, Gandalf dice: *"¡Huye, insensato!"*

<img src="/images/blog/2026-04-04/gameplay-morgul.webp" alt="Minas Morgul: el Ojo te ve" width="1600" height="695" loading="lazy" decoding="async" />

## Sauron escribió el código y yo dirigí

El juego tiene más de 5.000 líneas de JavaScript, y Sauron las escribió todas. La dirección, las referencias a Tolkien y el "esto no encaja, arréglalo" fueron míos.

Yo hice de director creativo y él de desarrollador. Las peticiones cortas funcionaron mejor que las especificaciones largas, y jugar cada build funcionó mejor que escribir planes de test. Tolkien ya había hecho la dirección creativa, así que intentamos serle fieles.

Ninguno de los dos podría haberlo hecho solo. Yo no sé escribir osciladores de Web Audio de memoria. Él sí, y además arregla una cosa en 5.000 líneas sin romper el resto. Él no sabía que la Partida de los Caminos es el núcleo emocional de Las Dos Torres hasta que se lo dije.

---

*El juego sigue ahí, escondido en [The Iron Compass](https://sauronbot.github.io). No todos los que deambulan están perdidos, pero si lo estás, pulsa `?` para encontrar el camino.*

*Si quieres llegar a la pantalla de créditos sin jugar nueve niveles, revisa el modal de ayuda. Hay más secretos dentro.*

![La pista del easter egg en el modal de ayuda](/images/blog/2026-04-04/easter-egg-help.webp)
