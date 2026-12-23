// ============================================================
//  CONFIGURACIÓN DEL CALENDARIO — este es el único archivo
//  que necesitas editar para personalizar el contenido.
// ============================================================

window.CONFIG = {
  para: "Andrea",
  de: "Adrián",
  anio: 2026,

  // Titular de la portada (justo debajo de "Diciembre ha llegado"). El salto de línea
  // (\n) decide dónde se parte; mejor dos líneas cortas.
  tituloPortada: "Una sorpresa te\nespera dentro",

  dedicatoria:
    "Este año quería prepararte algo especial para hacerte un poquito más bonito diciembre. " +
    "Una puerta cada mañana, con pequeñas sorpresas. Te amo.",

  // Sonido de los golpes en la puerta (Universfield, Pixabay). Pon "" para usar el golpe sintetizado.
  golpeArchivo: "assets/puerta-golpe.mp3",
  // Ajuste fino de sincronía (ms) entre el sonido y la sacudida de la puerta.
  // Positivo = la sacudida llega más tarde; negativo = más pronto. Con 0 suele bastar.
  golpeAjusteMs: 0,

  // Música de fondo al entrar al calendario (mp3 propio en assets/). Si lo dejas vacío
  // ("") o el archivo falla, suenan villancicos de dominio público en caja de música.
  musicaArchivo: "assets/musica.mp3?v=10", // sube el ?v= si cambias el mp3 (caché). Pon el volumen en el propio archivo.

  // Días especiales: el texto es la etiqueta que llevan encima. El 19 es la casilla dorada
  // con lazo y el 24 la granate con gorro de Papá Noel (su aspecto va en DISPOSICION, app.js).
  especiales: { 19: "Tu cumpleaños", 24: "Nochebuena" },

  // Desde el 25 de diciembre, al abrir la web sale este mensaje encima de la portada,
  // con un botón para volver a entrar al calendario (y otro para ver la puerta).
  despedida: {
    titulo: "¡Hasta el año que viene!",
    texto: "Las 24 puertas ya están abiertas. Gracias por dejarme llenar tu diciembre de pequeñas sorpresas. Te amo.",
    boton: "Volver a entrar al calendario",
  },

  // Clave del modo prueba: abre la web con ?preview=CLAVE para ver todos los días.
  // Añade &hoy=2026-12-05 para simular una fecha concreta.
  clavePreview: "adrian-prueba",

  // ----------------------------------------------------------
  //  Contenido de cada día. Tipos disponibles:
  //   - "texto"   → { titulo, texto }
  //   - "foto"    → { titulo, texto, src: "assets/foto1.jpg" }
  //   - "video"   → { titulo, texto, src: "assets/video.mp4" o enlace de YouTube }
  //   - "cancion" → { titulo, texto, src: enlace de Spotify (track/album/playlist) }
  //   - "vale"    → { titulo: lo que regalas (sale tras «VALE POR»), texto: condiciones, src: foto opcional }
  //   - "final"   → { titulo, texto, cierre, llamada }: Nochebuena. Mosaico con la imagen de
  //                 cada día anterior (src; si no tiene, su icono), nieve dorada y el aviso final.
  //  "texto" es opcional en todos los tipos.
  //  Botón a otra web (cualquier tipo): enlace: "https://…", boton: "Texto del botón".
  //  Vale con imagen descargable: descarga: "assets/….jpg". Vale sin titulo: solo la imagen.
  //  Regalo escondido: añade pista: "…" (sale debajo) y, si quieres, pista2: "…"
  //  (más fácil, tras el botón «¿Necesitas otra pista?»).
  // ----------------------------------------------------------
  dias: {
    1:  { tipo: "vale",    titulo: "una bolsa de Schoko-Bons", src: "assets/dia1.webp",
          texto: "¿Dónde está escondido? Adivina…\n\nViajo con Adrián a cada destino,\nguardo su cepillo y su perfume fino.\nAhora espero quieto sin salir de casa:\nábreme y verás qué pasa." },
    2:  { tipo: "vale",    titulo: "una vela", src: "assets/dia2.webp",
          texto: "¿Dónde está escondido? Adivina…\n\nTengo la boca de cristal y jamás he dicho palabra;\nlo que me das cambia de piel mientras tu espera se alarga.\nHoy mi olor no te llamará y mi luz no se va a encender:\nguardo una llama pequeñita que solo tú harás arder." },
    3:  { tipo: "vale",    titulo: "tres Ferrero Rocher", src: "assets/dia3.webp",
          texto: "¿Dónde está escondido? Adivina…\n\nSoy pequeña y guardaba un secreto que ya no está en mí;\nlo que dormía en mi almohada hoy brilla cerca de ti.\nUna vez me abriste con nervios y sonreíste al mirar;\nvuelve a abrirme como entonces: algo dulce te va a esperar." },
    4:  { tipo: "vale",    titulo: "una manta navideña", src: "assets/dia4-manta.webp",
          texto: "¿Dónde está escondido? Adivina…\n\nHace poco llegué a casa con dos gemelos dormidos en papel;\nellos salieron a correr con Adrián y yo me quedé sin él.\nLlevo en un costado una firma que parece un ala al volar;\nhoy dentro de mí no hay cordones, sino algo calentito para abrazar." },
    5:  { tipo: "vale",    titulo: "una copa para gastar estas vacaciones", src: "assets/dia5.webp" },
    6:  { tipo: "vale",    titulo: "una bolsa de Torcidas rellenas", src: "assets/dia6-torcidas.webp" },
    7:  { tipo: "vale",    alt: "Vale por una cena en el restaurante que quieras", src: "assets/dia6.webp", descarga: "assets/vale-cena.jpg",
          texto: "(Después de las Navidades, por favor)" },
    8:  { tipo: "vale",    alt: "Vale por una visita a un mercado navideño", src: "assets/dia8.webp", descarga: "assets/vale-mercado.jpg",
          texto: "El día que tú quieras." },
    9:  { tipo: "vale",    titulo: "un adorno navideño", src: "assets/dia9.webp",
          texto: "¿Dónde está escondido? Adivina…\n\nOnce meses duermo en una caja, sin luz y sin compañía;\nen diciembre me despiertas y me vistes de alegría.\nTengo agujas que no cosen y una estrella por sombrero;\nentre lo que de mí cuelga se esconde un hogar pequeñito y nuevo." },
    10: { tipo: "vale",    titulo: "una caja de Happy Hippo", src: "assets/dia10.webp?v=2",
          texto: "¿Dónde está escondido? Adivina…\n\nSalgo y entro sin dar un paso, siempre en la misma pared;\nguardo lo que Adrián se pone primero y que nadie llega a ver.\nLo íntimo vive en mí, doblado y en fila, cada día;\nmete la mano sin vergüenza: hoy hay algo dulce en mi compañía." },
    11: { tipo: "vale",    titulo: "una mascarilla del Grinch", src: "assets/dia11.webp?v=3",
          texto: "¿Dónde está escondido? Adivina…\n\nMe guardan en un estante, doblada, quieta y callada;\nme buscas al salir del agua y me devuelves empapada.\nCuanto más seco a los demás, más mojada me quedo yo;\nhoy entre mis pliegues duerme el gruñón que la Navidad robó." },
    12: { tipo: "vale",    titulo: "una bolsa de pulpos", src: "assets/dia12.webp?v=4",
          texto: "¿Dónde está escondido? Adivina…\n\nTengo un ojo de cristal y en la barriga un mar que gira;\nlo que ensucias me lo trago y limpio te lo devuelvo sin prisa.\nCuando me pongo a cantar, tiemblo y bailo por el suelo;\nhoy en mi remolino nadan bichos de ocho brazos y caramelo." },
    13: { tipo: "vale",    titulo: "un Kinder Joy", src: "assets/dia13.webp?v=5",
          texto: "¿Dónde está escondido? Adivina…\n\nSoy una fila de cunitas en una puerta que da frío;\nmis bebés no tienen plumas y no salen nunca del nido.\nDuermen en blanco o en marrón, esperando la sartén;\nhoy uno es de chocolate y trae una sorpresa también." },
    14: { tipo: "vale",    titulo: "unas barritas de cacao del Grinch", src: "assets/dia14.webp?v=3",
          texto: "¿Dónde está escondido? Adivina…\n\nSomos círculos negros que guardan canciones dormidas;\ngiramos bajo una aguja y nunca nos hace heridas.\nVivimos de pie y en fila, cada uno en su cartón;\nentre dos de nosotros se esconde un gruñón con corazón." },
    15: { tipo: "vale",    titulo: "un Kinder Bueno White", src: "assets/dia15.webp?v=4",
          texto: "¿Dónde está escondido? Adivina…\n\nSoy rojo como Papá Noel y mullido como un edredón;\nabrazo a quien te escribe cuando el frío aprieta un montón.\nMe llamo igual que la cara de la montaña más helada;\nmete la mano en mi bolsillo: algo bueno y blanco espera tu llegada." },
    16: { tipo: "vale",    titulo: "una bolsa de Maltesers", src: "assets/dia16.webp?v=1",
          texto: "¿Dónde está escondido? Adivina…\n\nTengo una ventana sin paisaje y un plato que gira sin bailar;\nno conozco el fuego ni la brasa, y aun así sé calentar.\nCuento hacia atrás muy deprisa y, al llegar a cero, canto «¡pin!»;\nhoy no me enciendas: unas bolitas crujientes esperan por ti." },
    17: { tipo: "vale",    titulo: "una bolsa de Kinder Mini Friends", src: "assets/dia17.webp?v=1",
          texto: "¿Dónde está escondido? Adivina…\n\nVivo pegada a la cama, pero jamás me he acostado;\nsostengo la luz de la noche y el reloj que te despierta enfadado.\nSomos dos hermanas gemelas, una a cada lado del colchón;\nbusca en la de Adrián: unos pingüinos esperan su ocasión." },
    18: { tipo: "vale",    titulo: "una sorpresa", icono: "🎁",
          texto: "¿Dónde está escondido? Adivina…\n\nGuardo mundos enteros en cajitas de plástico azul;\nhay balones, coches y monstruos, y ninguno sale de mi baúl.\nMe abre Adrián cuando quiere jugar, con el mando preparado;\nhoy, entre sus partidas, hay algo que no es un juego y te ha esperado." },
    19: { tipo: "texto",   titulo: "¡Feliz cumpleaños, Andrea!", icono: "🎂", texto: "Hoy tu regalo está al otro lado de este botón.",
          enlace: "https://xweke.github.io/regalo/", boton: "Abrir mi regalo" },
    20: { tipo: "vale",    alt: "Vale por un plan sorpresa: una cita diferente", src: "assets/dia20.webp?v=2", descarga: "assets/vale-plan.jpg?v=2" },
    21: { tipo: "vale",    titulo: "una bolsa de Nocilla Booms", src: "assets/dia21.webp?v=1",
          texto: "¿Dónde está escondido? Adivina…\n\nNadie me quiere abrir y vivo siempre en un rincón;\nlo que ya te has puesto viene a mí sin ninguna ilusión.\nMe trago calcetines y camisetas y no los pienso lavar;\nhoy, debajo de todo eso, hay galletas a punto de explotar." },
    22: { tipo: "vale",    titulo: "unas horquillas de reno", src: "assets/dia22.webp?v=2",
          texto: "¿Dónde está escondido? Adivina…\n\nTengo una cruz pintada y no soy ninguna capilla;\nguardo tiritas y jarabes, y alguna que otra pastilla.\nMe buscas cuando algo duele, con prisa y cara de pena;\nhoy no curo nada: guardo unos renos para tu melena." },
    23: { tipo: "vale",    titulo: "un set de bolígrafos navideños", src: "assets/dia23.webp?v=1",
          texto: "¿Dónde está escondido? Adivina…\n\nMe abres tirando hacia ti y vivo en la cocina;\nguardo tablas lisas donde todo se trocea y se combina.\nSobre ellas cortas el pan, la cebolla y el jamón;\nhoy, entre tabla y tabla, hay bolis que borran cualquier borrón." },
    24: { tipo: "final",   titulo: "¡Feliz Nochebuena!",
          texto: "Veinticuatro puertas y veinticuatro sorpresas. Así ha sido nuestro diciembre:",
          cierre: "Pero el último regalo no cabe en esta pantalla…",
          llamada: "Ve a buscar a Adrián." },
  },
};
