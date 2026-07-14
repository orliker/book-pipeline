// El Creador — Arco I · El Niño de Nébira
// Contenido íntegro y fiel del texto original. NO se reescribe la novela.
// Cada capítulo lleva una "energía" (tema mágico) que tiñe la decoración.
// Temas: ether | vacio | luz | sombra | gravedad | memoria

const P = (...paras) => paras;

module.exports = {
  titlePage: {
    title: "EL CREADOR",
    arc: "Arco I",
    subtitle: "El Niño de Nébira",
    theme: "vacio",
  },

  // Mapa de adaptación (tabla) — se conserva como material de referencia.
  adaptation: {
    theme: "memoria",
    intro:
      "Este primer libro conserva un equivalente aproximado de 110 episodios potenciales de manhwa, pero el enfoque sigue siendo orgánico: cada secuencia recibe el espacio que necesita para respirar.",
    rows: [
      ["Bloque 1 · Epis. 1–12", "Sueño inicial, Kaela, la silla de Orien, Nébira y construcción emocional de la casa."],
      ["Bloque 2 · Epis. 13–24", "Maira, Teren, faroles, primeros patrones de Ether y promesa muda."],
      ["Bloque 3 · Epis. 25–40", "Crecimiento de Alex, accidente de Ether, tormenta y decisión de probar."],
      ["Bloque 4 · Epis. 41–56", "Prueba regional, salida de Nébira, internado y fundamentos de la Primera Ley."],
      ["Bloque 5 · Epis. 57–72", "Anomalía de afinidad, Melisa, cartas a Kaela y primer precio del Vacío."],
      ["Bloque 6 · Epis. 73–90", "Llegada a la Academia, choque de clases, Kael Varent y desapariciones pequeñas."],
      ["Bloque 7 · Epis. 91–110", "Bóveda, Atlas del Creador, primera Marca verdadera y cierre del primer libro."],
    ],
  },

  blocks: [
    // ------------------------------------------------------------------ PARTE I
    {
      type: "part",
      theme: "ether",
      label: "Parte I",
      title: "La casa junto al mar",
      subtitle: "Infancia, Nébira, Kaela, el sueño y la primera promesa.",
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 1", title: "El lugar donde nada caía",
      subtitle: "Edad de Alex: 5 años. Episodios equivalentes: 1-4.",
      body: P(
        "Alex aprendió el miedo antes de aprender a escribir su nombre. No fue por hambre, aunque la conocía. En Nébira el hambre no entraba en las casas como una bestia grande, sino como una visita educada que nadie había invitado y que, aun así, terminaba sentándose a la mesa. Se escondía en la sopa cuando Kaela añadía demasiada agua. Se escondía en la precisión con la que partía el pan. Se escondía en los silencios, cuando su madre contaba monedas con la mandíbula apretada y fingía que él no estaba mirando. El primer miedo de Alex vino de un sueño. En el sueño no había cielo. Tampoco suelo. Había placas inmensas flotando sobre una blancura rota, como si el mundo hubiera sido un plato hermoso antes de caer de las manos de un dios. Algunas superficies parecían mármol. Otras parecían agua quieta. Otras no parecían nada, y eso era lo peor: estaban hechas de ausencia. Alex caminaba porque su cuerpo recordaba caminar, pero cada paso ocurría sobre algo que no estaba allí. Veía líneas suspendidas en el aire, finas y azuladas, quebradas en medio de una forma que su mente no alcanzaba a terminar. No sabía leer, pero entendía que aquello estaba escrito. No con palabras. Con leyes. A lo lejos, una figura permanecía al final de un puente incompleto. No era alta ni baja. No era hombre ni mujer. Parecía estar hecha de la distancia entre las cosas. Alex quiso llamarla, pero ninguna palabra sobrevivía en aquel lugar. Entonces la voz habló desde todas partes: “No crees nada, niño. Todavía no sabes cuánto cuesta existir”. Alex despertó con la boca llena de sal. La casa olía a madera húmeda, a humo viejo y a sopa demasiado aguada. Afuera, Nébira respiraba con el sonido del mar chocando contra muelles pobres. Sobre una caja junto al colchón estaban sus lentes, un poco grandes para su cara y con una raya fina en uno de los cristales. Se los puso y el mundo recuperó bordes. La mesa. La silla vacía de Orien. Kaela dormida junto a una factura arrugada. Y en su propia mano, apagándose poco a poco, una grieta negra y violeta bajo la piel. No dolía. Eso fue lo que más miedo le dio."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 2", title: "Kaela despierta tarde",
      body: P(
        "Kaela no parecía una mujer joven cuando estaba despierta. Parecía una costa azotada demasiados años por el mismo mar. Tenía el cabello oscuro casi siempre recogido a medias, algunas hebras escapándose para pegarse a sus mejillas, y unos ojos intensos que parecían debatirse entre la fatiga y la vigilancia. Dormida, en cambio, se le borraba parte de la dureza, y Alex veía por un instante a la mujer que tal vez había existido antes de que el dinero faltara, antes de que Orien se fuera, antes de que todo costara tanto.",
        "La madre abrió los ojos como si el día le hubiera arrojado una piedra. Miró el cuchillo bajo su mano, la factura, la olla apagada y, por último, a Alex. No gritó. Solo le preguntó si llevaba rato despierto. Alex mintió y dijo que no. Kaela lo conocía suficiente como para notar la mentira, pero dejó pasar el detalle. Tenía otras guerras. Se levantó con movimientos secos, remojó pan duro en agua caliente y lo llamó desayuno con una seriedad que le prohibía a la comida sentirse humillada. Cuando Alex intentó contarle el sueño, Kaela siguió removiendo la olla antes de responder. Dijo que la cabeza inventa cosas cuando uno duerme con el estómago medio vacío. Lo dijo sin crueldad, pero con el cansancio de quien no puede permitirse misticismos a primera hora. Luego, al girarse, vio la cara del niño y bajó el tono. Le acomodó un mechón rebelde sobre la frente, justo por encima de las gafas. “Si vuelve, me lo cuentas mejor. Pero primero te me lavas la cara”. No era ternura fácil. Era Kaela haciendo espacio como podía."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 3", title: "La silla de Orien",
      body: P(
        "La silla de Orien seguía en la casa como si la ausencia necesitara mueble propio. No era una silla especial. La madera crujía y una pata estaba apenas más corta que las otras, de modo que siempre había que apoyarla bien para que no cojease. Aun así, nadie se sentaba allí. No porque Kaela hubiera impuesto una regla, sino porque el hueco se imponía solo. Hasta con cinco años, Alex había entendido que algunas cosas se vuelven sagradas no por hermosas, sino por incómodas. Orien se había ido años atrás. Alex no recordaba el momento exacto, y eso le producía una frustración que todavía no sabía nombrar. Recordaba una voz amplia, unas manos capaces de arreglar redes viejas y una risa que aparecía sobre todo fuera de casa, donde el peso de las facturas no alcanzaba a morderle. Después, solo recordaba menos. Una sombra. Un nombre que hacía tensarse la mandíbula de Kaela. La certeza de que había otra vida donde él no estaba. Esa mañana, mientras comían el desayuno aguado, Alex miró la silla más tiempo del habitual. Kaela lo notó. No le dijo que dejara de hacerlo. Simplemente colocó una taza vacía encima del asiento y siguió comiendo. El gesto fue pequeño, pero Alex lo entendió: a veces cubrir una herida es más soportable que coserla de una vez."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 4", title: "Nébira, costa de pobres",
      body: P(
        "Nébira nunca había sido una ciudad bonita en el sentido que usan los viajeros. No tenía plazas de piedra pulida ni mercados que olieran a especias caras. Tenía muelles torcidos, tejados cansados, ropa secándose al viento y callejones donde el mar dejaba una película de sal sobre las paredes. Pero para Alex la ciudad tenía una belleza que no sabía explicar. El amanecer sobre las casas bajas. El sonido de los remos golpeando agua negra antes del sol. El modo en que las gaviotas se peleaban por restos con el mismo orgullo con el que los adultos defendían su dignidad. Kaela lo envió a por pan de verdad, o lo más parecido que se pudiera pagar ese día. Alex salió con una bolsa de tela remendada y la percepción demasiado despierta. Los lentes volvían el mundo más preciso y más agotador a la vez. Veía las grietas de las paredes, la humedad trepando por la piedra y hasta los hilos de ciertas redes secándose en las puertas. Le gustaba mirar así. Sentía, aunque no habría sabido decirlo, que entender los detalles podía volver el mundo menos injusto. En el camino vio de nuevo símbolos gastados en un viejo arco de piedra, a un lado del callejón que subía hacia la colina. No parecían letras normales. Eran líneas finas, curvas detenidas, pequeños nudos geométricos que la ciudad llevaba años tratando como decoración rota. Alex se detuvo un poco más que otras veces. Extendió la mano, rozó la piedra y sintió un cosquilleo subirle por los dedos. Por un instante, una línea azul muy tenue siguió el patrón del muro y volvió a apagarse. Nadie más pareció notarlo. Él sí. Desde ese día supo que iba a volver."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 5", title: "Un niño que mira demasiado",
      body: P(
        "Alex no era un niño especialmente obediente, aunque tampoco era de los que rompen cosas por gusto. Lo suyo era peor: preguntaba. Preguntaba para qué servía una cuerda torcida de cierto modo y no de otro. Por qué algunas tablas aguantaban la humedad y otras se hinchaban enseguida. Qué tenían ciertos faroles de la plaza que los hacían brillar incluso cuando el aceite era poco. La mayoría de los adultos respondía con evasivas o con fastidio. “Porque sí” era una de las frases que más odiaba. En la panadería le fiaron media hogaza y una rebanada más por compasión o cansancio. Al salir, un muchacho mayor lo llamó gafotas y le preguntó si las gafas también servían para ver cuándo volvería su padre. Alex apretó los dientes. No contestó de inmediato. Su silencio no era cobardía, sino cálculo. Luego respondió que, si las usara el muchacho, quizá le ayudarían a encontrar cerebro. No fue una gran victoria; acabó esquivando un empujón y una carcajada general. Pero aprendió algo importante: el ingenio podía comprarle segundos cuando la fuerza aún no estaba de su parte. Al llegar a casa, Kaela vio la harina manchando el borde de la bolsa y entendió que había pasado algo. No lo interrogó. Solo le dijo que la próxima vez agarrara la bolsa por arriba. Alex quiso protestar, decirle que lo importante no era la bolsa sino la humillación, pero se contuvo. Kaela ya había tenido bastante con el día y él todavía no sabía cómo pedir consuelo sin sentir que estaba perdiendo."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 6", title: "Sopa, facturas y silencio",
      body: P(
        "Esa noche la sopa olía mejor de lo que sabía. Kaela había conseguido verduras blandas y un hueso viejo para darle al agua la idea de una comida completa. Mientras removía la olla, contaba en voz baja. No números redondos, sino restos de dinero, plazos, favores, días. Alex escuchaba desde la mesa con esa atención suya que rozaba la intromisión. Cuando Kaela se dio cuenta, levantó la vista. “No me arreglas nada mirándome así”. “Tal vez sí”, respondió él, demasiado serio para su edad. Kaela soltó una risa breve, seca, casi incrédula. Después le dijo que comiera antes de que se enfriara. En ese intercambio pequeño había una verdad que ninguno articuló: Alex ya no era un niño pasivo dentro de la casa. Era una conciencia extra, un ojo nuevo sobre la escasez. Y Kaela no sabía si aquello le aliviaba o le daba más miedo. Cuando se fueron a dormir, el sonido del mar llenó los huecos del cuarto. Alex volvió a mirar su mano. No había marca visible. Aun así, la sensación de grieta seguía ahí, como un pensamiento que aún no sabe volverse idea."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 7", title: "La mujer del puesto azul",
      body: P(
        "Los días en Nébira tenían una forma circular de repetirse. Aun así, siempre había pequeños desvíos, y uno de ellos era la mujer del puesto azul. Vendía botones, cordeles, dedales, agujas sueltas, restos de tela y algún objeto inútil que ella conseguía describir como indispensable. Se llamaba Maira y tenía el tipo de mirada que parecía haber envejecido al mismo tiempo en dos direcciones distintas: una por la calle, otra por dentro. A Alex le caía bien porque no lo trataba como si fuera tonto solo por ser niño. Maira fue la primera en explicarle que algunos de los faroles de la plaza funcionaban con cápsulas de Ether pobre. No era magia de grandes señores ni nada así, sino residuos de matrices viejas reacondicionados por artesanos de ciudades mejores. Alex se quedó pegado a la palabra: Ether. Maira se la dejó repetir como si se tratara de una fruta nueva en la boca. Le contó que había gente capaz de dibujar leyes pequeñas sobre metal, piedra o cristal para que ciertas cosas hicieran más de lo que parecía posible. “Como engañar al mundo, pero sin mentirle”, resumió ella. Alex pasó el resto del día pensando en esa frase. No le pareció un engaño. Le pareció una conversación con la realidad, como si el mundo tuviera costuras y hubiera personas capaces de encontrarlas. Esa noche, mientras Kaela cosía una manga rota, Alex imaginó líneas invisibles por todas partes: en la aguja, en la lámpara, en el cuenco de barro. Por primera vez sintió que su obsesión por entender las cosas tal vez tuviera un lugar en alguna parte del mundo."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 8", title: "El farol roto",
      body: P(
        "No fue un acontecimiento grande. Uno de los faroles del callejón dejó de encender. A nadie le cambió la vida, salvo a un anciano que se quejó de tropezar más de la cuenta y a Alex, que vio en aquella pequeña avería una posibilidad inmensa. Esperó a que no hubiera demasiada gente, se acercó y observó el poste de hierro con una minuciosidad casi insolente. Encontró un compartimento diminuto, una cavidad para una cápsula gastada y, debajo, algo parecido a un dibujo hecho de líneas y ángulos. Era sucio, áspero, pobre. Pero estaba ahí. Alex no entendió la geometría. Sin embargo, sí entendió que no era aleatoria. Metió el dedo y siguió una de las líneas. El metal estaba frío, luego tibio, luego frío otra vez. Sintió un zumbido suave detrás de los ojos, como cuando una idea importante empuja desde muy lejos. El farol parpadeó una vez. Dos. Se encendió durante tres segundos y se volvió a apagar. Alex retrocedió, más feliz que asustado. No lo había arreglado. Pero le había respondido. Cuando le contó el episodio a Maira, ella lo miró con más atención de la que él esperaba. Le preguntó exactamente qué había tocado y cómo lo había hecho. Después le pidió que no lo repitiera delante de cualquiera. “Las cosas pequeñas también dan miedo a la gente correcta”, dijo. Alex no entendió del todo, aunque guardó la advertencia igual. Fue la primera vez que alguien trató una rareza suya como un hecho serio."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 9", title: "Kaela en días malos",
      body: P(
        "El carácter de Kaela no funcionaba como una tormenta repentina, sino como el clima de una costa rota: a veces el aire estaba en calma; a veces el viento subía despacio hasta volver insoportable cualquier puerta; a veces la lluvia llegaba después de horas en que el cielo ya venía avisando. Los días malos no la transformaban en otra persona. Solo dejaban más visible el borde afilado de todo lo que ya arrastraba. Ese día encontró menos trabajo del esperado y volvió con el orgullo herido, que en ella siempre dolía casi lo mismo que el hambre. La olla hirvió de más, una taza se rompió y Alex cometió el error pequeño de preguntar si necesitaba ayuda. Kaela respondió con una brusquedad demasiado grande para esa pregunta. No le gritó de inmediato. Le pidió espacio. Luego el cansancio acumulado hizo el resto: lo acusó de mirar demasiado, de escuchar demasiado, de querer entender cosas que no podía arreglar. Cada frase cayó como una piedra cuidadosamente escogida. Alex no lloró delante de ella. Se quedó quieto, con las gafas ligeramente torcidas y el pecho endurecido por dentro. Más tarde, cuando el cuarto estaba oscuro, Kaela se sentó junto a su cama. No pidió perdón con grandes palabras. Le arregló la manta, le rozó el cabello de la frente y le dijo que el mundo a veces la encontraba ya cansada. Él asintió sin decir que a él también. Ese tipo de amor, duro y remendado, fue el primero que conoció."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 10", title: "La feria de redes",
      body: P(
        "Una vez al mes, la plaza baja de Nébira se llenaba de más ruido del habitual. No era una gran feria, pero para la ciudad bastaba. Redes, anzuelos, sal, fruta de mala calidad, piezas de hierro, música torpe y un par de puestos que llegaban de otros pueblos. Kaela odiaba las aglomeraciones, así que Alex fue con el pretexto de comprar cordel. Lo que en realidad buscaba era ver, oler, escuchar. Aprender cómo funcionaba el movimiento de tanta gente reunida. En uno de los puestos vendían pequeñas placas de cobre con marcas geométricas. El hombre las llamaba protectores de bolsillo y juraba que absorbían la humedad o mantenían calientes los dedos. La mayoría eran fraude o superstición cara, pero una de ellas sí tenía una matriz tenue, casi muerta. Alex lo notó antes de entender por qué lo notaba. La compró con dinero que no podía permitirse gastar y luego pasó medio día sintiéndose culpable y fascinado a la vez. Por la noche la dejó sobre la mesa, bajo la luz mínima de la lámpara. Las líneas se hicieron apenas visibles, como venas muy finas de un azul pálido. No logró activarla, pero descubrió otra cosa: cuando la miraba demasiado tiempo, su propia mano parecía querer imitar la geometría. El mundo, por primera vez, no solo se dejaba observar. Empezaba a invitarlo a responder."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 11", title: "La primera vez que dibujó una ley",
      body: P(
        "Alex llevaba días copiando patrones en un trozo de carbón y unas hojas usadas por un lado. No sabía si estaba dibujando bien; tampoco sabía qué significaba hacerlo bien. Solo intuía que ciertas líneas querían encontrarse y que otras rechazaban el contacto. Maira lo descubrió agachado tras un puesto, la lengua apenas asomando por pura concentración, y en vez de reírse le preguntó si entendía lo que estaba haciendo. Alex fue honesto: no. Pero sentía cuándo un dibujo estaba muerto y cuándo le vibraba un poco en la cabeza. Maira lo llevó a la trastienda de un artesano viejo que reparaba faroles y cerraduras imbuidas. El hombre se llamaba Teren y tenía manos tan curtidas que parecían hechas para sostener metal y decepciones. Miró los dibujos de Alex, gruñó algo sobre niños entrometidos y le dijo que la mayoría de la gente traza símbolos. Muy pocos perciben ritmo. “Las leyes también tienen respiración”, explicó. Aquella frase se le quedó a Alex pegada al cuerpo. Teren le dejó repetir un patrón sencillo sobre una lámina gastada. No se activó. Ni la segunda vez. Ni la quinta. A la séptima, una línea respondió con un brillo tan tímido que cualquiera habría dudado de haberlo visto. Alex no dudó. Supo, con la violencia tranquila de las certezas profundas, que acababa de abrir una puerta de la que ya no iba a retroceder."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 12", title: "El mar bajo la lluvia",
      body: P(
        "Hubo una tarde en que Nébira entera pareció hecha de plomo mojado. Llovía con una constancia sin drama, suficiente para volver resbaladizo el muelle y gris la conversación de los adultos. Alex fue hasta la baranda de madera vieja y se quedó mirando cómo el agua golpeaba el mar, como si una forma de agua estuviera discutiendo con otra. Le gustaba pensar allí. El mundo, visto desde el borde, parecía menos definitivo. Pensó en Orien, aunque no quería. Pensó en Kaela, en la factura arrugada, en los faroles con Ether pobre, en las placas de cobre, en las líneas de sus dibujos. Pensó en que la gente adulta vivía demasiado cerca de la resignación. Y pensó, con una seriedad impropia y perfectamente suya, que si el mundo estaba construido de leyes, entonces debía haber leyes mal hechas. No solo mágicas. También humanas. La idea no era aún una rebelión. Era una intuición moral naciendo en silencio. Esa noche soñó otra vez con el lugar roto. Esta vez la figura del puente no habló. Solo levantó una mano. Detrás de ella, por un instante, apareció algo parecido a un círculo de matrices incompletas, como un libro abierto por alguien que había olvidado el idioma. Alex se despertó con el nombre de Nébira en la boca y la sensación de que, de algún modo imposible, la ciudad estaba conectada con cosas muchísimo más grandes."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 13", title: "Un apellido que pesa",
      body: P(
        "En la escuela básica de la costa, más improvisada que oficial, los nombres se usaban como armas pequeñas. Los hijos de pescadores repetían los apellidos de comerciantes como si probarlos en la lengua les diera rango. Los hijos de comerciantes, a su vez, pronunciaban el de Alex con una lástima ofensiva. No porque su apellido fuera ridículo, sino porque se había quedado pequeño sin Orien sosteniéndolo. A los niños les basta notar una grieta para decidir que por ahí debe entrar el cuchillo. Alex respondió como respondía casi siempre: observando antes de hablar. Descubrió que la gente poderosa en pequeño repite gestos de los poderosos en grande. Se paran con más espacio. Se ríen sin mirar a quien hieren. Confunden crueldad con jerarquía. Un día, después de una burla particularmente torpe, Alex le dijo a uno de los muchachos que tener apellido no equivalía a tener peso. “Las piedras también tienen nombre y se hunden igual”. La frase le costó un castigo leve y una enemistad duradera. Le dejó, además, una satisfacción secreta."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 14", title: "Maira habla de la Academia",
      body: P(
        "Maira fue la primera en pronunciar el nombre completo: Academia de la Primera Ley. Lo hizo como quien habla de un puerto al que jamás llegará un barco pobre sin ayuda del clima. Dijo que allí estudiaban quienes podían aprender el arte grande del Ether: nobles, herederos, talentos excepcionales, becados rarísimos y monstruos educados para parecer jóvenes decentes. Alex quiso disimular el interés, pero el interés lo delató todo. La idea de una institución dedicada no a pescar, vender o sobrevivir, sino a entender y escribir leyes del mundo, lo atravesó entera. Esa noche hizo preguntas hasta que Maira le mandó callar riéndose. ¿Cuánto costaba? ¿Cómo se entraba? ¿Qué enseñaban primero? ¿Las matrices nacían de fórmulas o de intuición? ¿Podía alguien pobre estudiar allí? Maira respondió lo que sabía y lo que no con el mismo tono práctico. Sí, era posible. No, no era fácil. Y sí, la mayoría de la gente moría sin acercarse ni un dedo a semejante posibilidad. Alex regresó a casa con una decisión todavía informe pero durísima. No sabía cómo iba a salir de Nébira. No sabía si el sueño del lugar roto tenía algo que ver con él. No sabía si la grieta de su mano era un don, un error o una enfermedad sin nombre. Pero empezó a saber otra cosa: no iba a aceptar que su vida quedara limitada por el tamaño de las calles en que había nacido."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 15", title: "La promesa muda",
      body: P(
        "Esa noche, mientras Kaela dormía con un brazo sobre los ojos, Alex se sentó en el suelo junto a la ventana. El viento traía olor a sal y a madera húmeda. Sobre las rodillas tenía la lámina gastada en la que Teren le había dejado practicar. Tocó el patrón tenue y dejó que la yema de sus dedos siguiera el ritmo sin forzarlo. No activó nada. No era el punto. El punto era otro: por primera vez hizo una promesa que no dependía de nadie más. No la dijo en voz alta. No porque temiera romperla, sino porque temía volverla ridícula antes de tiempo. Se prometió que iba a entender. La ciudad. El Ether. La ausencia de Orien. La dureza de Kaela. Las leyes pequeñas y las grandes. El sueño. La grieta. Todo. Iba a desarmar el mundo y volver a montarlo dentro de su cabeza aunque tardara años. El mar siguió golpeando los muelles. La casa siguió siendo pobre. Pero la vida de Alex acababa de adquirir dirección."
      ),
    },

    // ------------------------------------------------------------------ PARTE II
    {
      type: "part",
      theme: "sombra",
      label: "Parte II",
      title: "El niño sin afinidad clara",
      subtitle: "Aprendizaje, costo del talento y decisión de salir.",
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 16", title: "Años de orilla y astillas",
      body: P(
        "Los años entre la niñez temprana y la adolescencia no pasaron como una sola línea. Se fueron acumulando en capas: una estación de lluvia tras otra, un invierno húmedo, un verano de pescado escaso, un otoño con facturas peores. Alex creció estirándose a tirones, volviéndose más hueso primero y luego más ágil. Los lentes se renovaron una sola vez, gracias a un favor que Kaela tardó meses en aceptar. El cabello negro se le volvió más rebelde a medida que crecía; las ondas se transformaron en rizos suaves que rara vez obedecían al peine. Lo importante, sin embargo, ocurrió por dentro. Alex no dejó de mirar. Aprendió a ayudar a Teren en reparaciones menores, a limpiar faroles, a ordenar piezas y, de vez en cuando, a completar trazos simples de matrices de calor o conservación. El maestro no lo llamaba alumno. Lo llamaba problema útil. Era su forma de afecto. Maira seguía alimentando la imaginación del muchacho con historias a medio terminar sobre ciudades donde la luz obedecía mejor y los puentes parecían negar la gravedad."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 17", title: "Teren y la respiración del metal",
      body: P(
        "Teren nunca se sentaba a enseñar con la solemnidad de los sabios de historias viejas. Enseñaba corrigiendo gestos. Si Alex apretaba demasiado el punzón, Teren le golpeaba los nudillos. Si respiraba al ritmo equivocado, le repetía que una línea muerta nace de una mano tensa. Si preguntaba tres cosas seguidas, el viejo respondía una y media. Aun así, con él Alex aprendió más que con cualquiera. Aprendió a escuchar el metal, a distinguir cuándo una superficie quería recibir ley y cuándo apenas aguantaba el peso de la humedad. “No dibujas encima”, decía Teren. “Convences”. Alex se obsesionó con esa palabra. Convencer implicaba conversación, resistencia, argumento. De repente, la magia dejó de parecerle espectáculo y pasó a parecerle negociación. Quizá por eso el Vacío lo desconcertaba tanto: no se sentía como una negociación, sino como un límite que negaba el derecho mismo a la discusión. El niño, ya entrando en la adolescencia, empezó a entender que no todas las fuerzas de ese mundo iban a hablarle del mismo modo."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 18", title: "Kaela y las buenas semanas",
      body: P(
        "También existían buenas semanas, y Alex habría considerado una injusticia adulta olvidarlas por completo. Había días en que Kaela volvía con trabajo suficiente, cocinaba algo que realmente sabía a comida y permitía que el aire de la casa se aflojara. En esas noches, si el cansancio no le mordía demasiado los hombros, contaba historias de una Nébira algo menos pobre, de fiestas de verano junto al mar, de una vez en que Orien tocó un laúd prestado horriblemente mal y aun así logró que ella riera tanto que se le salieron las lágrimas.",
        "Esos relatos eran valiosos por dos razones. Primero, porque demostraban que la dureza de Kaela no había existido siempre del mismo modo. Segundo, porque le enseñaban a Alex que su madre podía amar sin suavizarse. No le decía cosas dulces porque no era su lenguaje preferido. Pero a veces le acomodaba las gafas con las dos manos, le servía la porción más grande o le dejaba la manta mejor metida en los pies. En la economía afectiva de esa casa, aquello era abundancia."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 19", title: "Primer accidente de Ether",
      body: P(
        "El primer accidente serio ocurrió cuando Alex tenía alrededor de nueve años y demasiada confianza en sus progresos. Teren se había ausentado del taller unos minutos. Maira conversaba al fondo. Sobre la mesa había una matriz incompleta de mantenimiento térmico para un recipiente de barro. Sencilla. Segura, si se seguían los pasos correctos. Alex creyó conocerlos. Corrigió una línea con un trazo más elegante del que la pieza pedía y añadió un pequeño nudo de unión inspirado en un patrón que había visto en el arco viejo de la colina. La reacción fue inmediata y nada grandiosa: el cuenco se enfrió primero, se cubrió de una fina escarcha ridícula y luego explotó en tres pedazos. No hubo fuego ni catástrofe, pero el susto le dejó los dedos entumecidos. Teren regresó justo a tiempo para ver la cara del muchacho y entenderlo todo. No lo felicitó por el intento, ni lo llamó genio incomprendido. Le hizo recoger hasta el último fragmento. Después le explicó, con una paciencia rara en él, que la elegancia sin comprensión produce ruina pulida. Alex no olvidó la frase. Tampoco el orgullo herido."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 20", title: "El puente de la colina",
      body: P(
        "La colina norte de Nébira tenía un puente de piedra pequeña que a nadie impresionaba. Para Alex, en cambio, se convirtió en santuario privado. Le recordaba al puente incompleto del sueño, aunque en la realidad ese puente sí llevaba a alguna parte: a un camino de hierba mala, algunas casas más pobres todavía y un ángulo desde el cual se veía toda la costa. Alex subía allí cuando necesitaba pensar sin el ruido de la casa, del taller o de los niños del barrio. Un atardecer, mientras el cielo se iba oxidando sobre el agua, sintió otra vez el impulso de seguir líneas invisibles. No llevaba punzón ni metal. Solo el dedo. Lo alzó en el aire y, sin tocar nada, trazó una curva sencilla, luego una unión, luego un cierre. Durante medio segundo el aire respondió con una vibración leve y una luz tan tenue que podría haber sido imaginación. Pero no lo fue. Alex se quedó inmóvil, la respiración suspendida. Había hecho algo sin soporte. Muy pequeño. Casi nada. Aun así, era una puerta nueva."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 21", title: "Rumores sobre aptitud",
      body: P(
        "Las ciudades pequeñas producen dos cosas con facilidad: escasez y rumores. Tardó poco en circular la idea de que el hijo de Kaela tenía cierta mano rara con las cosas del Ether. Algunos lo exageraban. Otros lo ridiculizaban. Otros, los más peligrosos, empezaron a prestar atención. Maira y Teren se tomaron el asunto con más seriedad de la que Alex entendía. Le dijeron que no debía mostrar lo que hacía por simple necesidad de impresionar. “No todo ojo que mira quiere verte crecer”, advirtió Maira. Alex aceptó la regla a medias. Nunca había sido especialmente bueno acatando lo que no comprendía del todo. Sin embargo, notó que ambos adultos estaban asustados de una forma que no tenía que ver con él rompiendo otro cuenco. Eso bastó para que guardara mayor discreción. Empezó a escribir sus propios patrones en trozos de papel que luego quemaba. No por misticismo, sino por instinto. Saber algo valioso y seguir siendo pobre era una combinación extraña; empezaba a parecerse demasiado a un farol encendido en mitad de la niebla."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 22", title: "Días de escuela, noches de taller",
      body: P(
        "La adolescencia temprana de Alex quedó dividida en dos ritmos. De día seguía cumpliendo con una educación básica que le resultaba insuficiente y a veces insultante. De noche, cuando Kaela pensaba que descansaba o leía lo poco que tenían, repasaba matrices, rehacía patrones y observaba la lógica de objetos cotidianos. El muchacho que para algunos vecinos solo era raro y respondón estaba construyendo, sin saberlo, una disciplina interna durísima. También desarrolló humor. No un humor luminoso, sino uno rápido, defensivo, afilado, que usaba para no volverse todo rabia. Esa cualidad lo volvió más soportable para quienes lo apreciaban y más irritante para quienes querían verlo humillado. Kaela a veces le pedía que no hablara con la misma cara con la que pensaba. Alex respondía que, si lo intentaba, acabaría mordiéndose por dentro. Kaela no sabía si reírse o preocuparse."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 23", title: "Nébira y los de arriba",
      body: P(
        "Con el tiempo, Alex comenzó a notar que incluso dentro de Nébira había niveles de altura social. No hacían falta castillos. Bastaba con una calle ligeramente más ancha, una casa con dos ventanas en vez de una, un techo que no gotease y una cena donde el pan apareciera sin cálculo. Algunos hijos de comerciantes o administradores portuarios trataban a los demás con la convicción heredada de que el mérito tiene genealogía. Alex los observaba con esa atención intensa suya, como si estudiara una matriz mal grabada. De esas observaciones nació otra obsesión paralela: el poder social como sistema. ¿Quién decidía qué era importante? ¿Por qué una familia hablaba más alto y se la escuchaba como si fuera ley? ¿Qué tenía que ver el dinero con la autoridad, y qué tenía que ver el apellido con la moral? No podía formularlo todavía en términos refinados, pero su mente ya estaba entrenándose en algo más amplio que la magia. Aprendía a leer estructuras. Aquello sería crucial más adelante."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 24", title: "La visita del inspector menor",
      body: P(
        "Un inspector menor de rutas y suministros llegó a Nébira y nadie lo habría recordado si no fuera porque llevaba una pieza con matriz noble visible en el broche del abrigo. Alex lo vio desde lejos y sintió una mezcla casi dolorosa de fascinación y enojo. El broche no era especialmente hermoso, pero estaba bien hecho de una manera que en la costa solo podía parecer insulto. Las líneas de Ether respiraban con claridad, sin el jadeo pobre de los faroles reacondicionados. El muchacho se acercó más de la cuenta para mirar y el funcionario lo apartó con una impaciencia limpia, como si retirar un niño curioso no mereciera siquiera molestia. Kaela intervino antes de que la situación creciera. De camino a casa, le dijo a Alex que los ojos demasiado abiertos podían meterlo en problemas. Él respondió que los problemas ya lo conocían aunque no los mirase. Kaela no lo desmintió. Esa noche, sin embargo, se quedó observándolo más de la cuenta, como si viera venir una separación imposible de evitar."
      ),
    },

    {
      type: "chapter", theme: "gravedad",
      num: "Capítulo 25", title: "La matriz en la tormenta",
      body: P(
        "Una tormenta seria azotó Nébira ese invierno. El techo aguantó por poco. Parte del barrio bajo perdió luz y varios faroles se apagaron a la vez. Teren salió a ayudar en reparaciones de emergencia y arrastró a Alex consigo, más por utilidad que por permiso. Trabajaron con las manos frías, el agua metiéndose por las mangas y vecinos maldiciendo al cielo. Alex vio por primera vez una red de mantenimiento de barrio: pequeñas matrices conectadas de forma precaria para sostener alumbrado, calor mínimo y una bomba de agua caprichosa. Cuando una de las conexiones colapsó, Teren no llegó a tiempo a cerrar el circuito. Alex sí. No pensó. Vio la lógica antes de formularla, dibujó un cierre improvisado con tiza de herrero sobre una placa húmeda y, durante unos segundos, la red respondió. Solo lo suficiente para salvar la bomba y varios faroles. Teren lo miró después con una expresión en la que cabían orgullo y temor a la vez. Nadie en la calle entendió bien qué había ocurrido. El viejo sí. Maira también. Y Kaela, cuando lo supo, comprendió que ya no bastaba con esperar a que la rareza pasara sola."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 26", title: "La noche de la discusión grande",
      body: P(
        "Kaela esperó a que la lluvia aflojara para hablar. No lo hizo con histeria ni con ternura excesiva. Se sentó frente a Alex, apoyó los codos en la mesa y le preguntó cuántas cosas llevaba tiempo escondiéndole. El muchacho dudó un instante y luego fue menos mentiroso de lo habitual. Le habló del farol, de los dibujos, de Teren, de la lámina, de la tormenta. No mencionó todo, pero lo suficiente. Kaela lo escuchó con la cara cada vez más quieta, que en ella era un signo claro de agitación profunda. Cuando terminó, la madre no lo felicitó. Le preguntó si entendía lo que significa destacar siendo pobre. Alex dijo que tal vez no del todo. Kaela entonces le explicó, con una claridad dura, que el talento llama a la puerta de la oportunidad, sí, pero también a la de la explotación, el control y la envidia. Le contó historias de gente útil absorbida por sistemas que luego la escupieron distinta. No trataba de apagarlo. Trataba de que entendiera el precio. Alex, con las manos aún finas sobre la mesa, sintió por primera vez que crecer quizá implicaba volverse visible de un modo irreversible."
      ),
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 27", title: "La decisión de probar",
      body: P(
        "Días después, Maira llevó a casa una noticia que agitó todo. Cada cierto tiempo, un evaluador asociado a redes académicas menores recorría puertos y ciudades de bajo interés buscando aptitudes notables que pudieran derivarse a becas regionales. No era la Academia de la Primera Ley todavía, pero sí una grieta en la pared. Teren creyó que Alex debía presentarse. Kaela no estuvo de acuerdo de inmediato. La discusión no fue entre personas que se odian, sino entre adultos que temen perder lo poco que aman de maneras distintas. Alex escuchó desde el otro cuarto con el corazón golpeándole las costillas. Quería la oportunidad con una intensidad casi dolorosa. Y a la vez temía lo que implicaba. La idea de salir de Nébira lo seducía y lo traicionaba al mismo tiempo. Esa ciudad pobre seguía siendo todo lo que conocía: el mar, la casa, Kaela, la silla vacía, Teren, Maira. Sin embargo, cuando por fin le preguntaron qué quería, respondió sin vacilar. Quería probar. No porque se creyera destinado a algo grandioso, sino porque ya no soportaba la idea de vivir sin saber si había una puerta abierta para él."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 28", title: "El sueño del puente cambia",
      body: P(
        "La noche posterior a esa decisión, el sueño regresó transformado. El lugar roto seguía sin cielo y sin suelo. Las placas seguían flotando. Pero la figura del puente ya no estaba tan lejos. Alex pudo distinguir mejor la silueta: una presencia envuelta en sombras suaves, atravesada por líneas que parecían más antiguas que el concepto mismo de escritura. A su alrededor giraban fragmentos de matrices incompletas y algo parecido a páginas de piedra finísima. Esta vez la voz no dijo la frase de siempre. Dijo: “Todo nombre es una puerta. Aprende qué no debe abrirse sin precio”. Luego el puente se quebró más adelante, como si le mostrara un camino y una advertencia en el mismo gesto. Alex despertó con el pecho acelerado, la palma ardiente y la sensación de que la decisión de presentarse a la prueba no había sido solo suya. Eso lo irritó. Quería elegir. No ser llevado. El conflicto entre destino y voluntad, todavía sin nombre, acababa de entrar en su vida."
      ),
    },

    {
      type: "chapter", theme: "gravedad",
      num: "Capítulo 29", title: "Un cuerpo que cambia",
      body: P(
        "La práctica del Ether no hizo a Alex fuerte de golpe, pero sí lo volvió más consciente del cuerpo. Aprendió a respirar de un modo distinto, a sostener la concentración sin tensar hombros, a caminar mejor para distribuir peso mientras trazaba. Teren le enseñó ejercicios simples con herramientas, baldes y cuerdas, no como entrenamiento heroico, sino como preparación para no romperse por torpeza. Alex empezó a ensanchar un poco los hombros, a endurecer los antebrazos y a moverse con más precisión. Nunca se convirtió en niño musculoso de fantasía. Se volvió funcional. Kaela notó el cambio antes que él. Un día, al verlo cargar agua sin perder medio cubo por el camino, dijo apenas: “Te estás haciendo largo”. Era su manera de reconocer un crecimiento. Alex quiso reírse y hacerse el indiferente, pero sintió una alegría pequeña y ridícula. La aprobación en esa casa no se regalaba. Por eso pesaba tanto."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 30", title: "Antes del examen",
      body: P(
        "El día previo a la prueba regional, Nébira parecía la misma de siempre. Eso desconcertó a Alex. Esperaba que el mundo se inclinara un poco, que el mar respirara distinto, que el barrio entendiera de algún modo la importancia del momento. Nada de eso ocurrió. Maira regateó con un pescador como cualquier otro día. Teren discutió con una bisagra. Kaela salió a trabajar. El mundo, para su fastidio y su alivio, siguió siendo mundo. Esa noche cenaron mejor de lo habitual: Kaela había guardado durante semanas algo de dinero para comprar una pieza de pescado decente. No lo anunció como celebración. Simplemente lo puso en la mesa. Mientras comían, Alex entendió que aquello era una bendición en el idioma de su madre. Después, cuando ya estaba acostado, Kaela entró y le dejó sobre la caja de sus cosas un paño limpio para los lentes. “Para que no vayas por ahí viendo torcido”. La frase sonó casi burlona. El gesto, en cambio, valía una oración."
      ),
    },

    // ----------------------------------------------------------------- PARTE III
    {
      type: "part",
      theme: "vacio",
      label: "Parte III",
      title: "La puerta de la Primera Ley",
      subtitle: "Internado, anomalía, Melisa y primer precio del Vacío.",
    },

    {
      type: "chapter", theme: "ether",
      num: "Capítulo 31", title: "La prueba regional",
      subtitle: "Etapa de Alex: adolescencia temprana. La puerta de salida de Nébira se abre.",
      body: P(
        "La prueba se realizó en un edificio administrativo más digno de lo que Nébira solía permitirse. No era majestuoso, pero sí lo bastante limpio como para que Alex se sintiera fuera de lugar con la ropa remendada y los zapatos rehabilitados demasiadas veces. Había otros jóvenes, algunos de puertos vecinos, otros de pequeños pueblos del interior. Unos parecían seguros por entrenamiento; otros, por apellido. Alex se sintió ambas cosas y ninguna. Llevaba en el cuerpo demasiada costa como para fingir serenidad total. La primera parte de la evaluación era simple en apariencia: identificar patrones, completar secuencias y percibir errores en matrices básicas. Alex respiró mejor allí que en cualquier saludo social. Las formas le resultaban honestas. Si una unión estaba mal, estaba mal. Si un cierre respiraba bien, se veía. Notó, además, que no solo detectaba fallas obvias, sino vacíos extraños, lugares donde una estructura parecía tener un hueco que no pertenecía a la pieza sino a otra cosa. Lo inquietó, aunque no dijo nada. Ya había aprendido a guardar ciertas rarezas. En la segunda parte, un evaluador de túnica sobria le entregó una placa neutra y pidió un trazo mínimo de activación. Alex apoyó el punzón, dejó bajar la respiración y siguió el ritmo como Teren le había enseñado. El primer trazo fue correcto. El segundo, mejor. El tercero rozó un borde de perfección pobre, de esas que no dependen de lujo, sino de precisión y hambre. Varios aspirantes lo hicieron bien. Alex hizo una cosa más peligrosa: la placa le respondió de un modo que parecía más profundo de lo necesario."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 32", title: "El hueco dentro de la placa",
      body: P(
        "Cuando la matriz se encendió, el evaluador esperaba un brillo simple, funcional, nada más. Alex también. En lugar de eso, la estructura vibró con una nota extra, como si la placa hubiera recordado otro diseño debajo del visible. El muchacho lo sintió antes de entenderlo. Sin querer, siguió una línea que no estaba allí para nadie más. La luz se tensó, se apagó y durante un segundo dejó en el aire una pequeña grieta negra, tan fugaz que muchos dudaron haberla visto. Alex sí la vio. También vio el rostro del evaluador mudar de rutina a preocupación. El hombre no detuvo la prueba. Pero cambió el tipo de preguntas, el tono y la manera de mirar al chico de Nébira. Al final, le pidió que esperara fuera. Alex obedeció con el pulso alto. En el corredor olía a papel seco y barniz viejo. Podía escuchar apenas fragmentos de voces detrás de la puerta: “compatibilidad”… “informe aparte”… “no solo aptitud”. Cuando salió, el evaluador le dijo que recibirían noticias. Ni felicitación, ni sonrisa. Eso fue peor. La incertidumbre, Alex aprendería después, es uno de los instrumentos preferidos de las instituciones."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 33", title: "Nébira no sabe despedirse",
      body: P(
        "La noticia llegó semanas después: Alex había sido aceptado en una etapa preparatoria vinculada a redes académicas mayores. No era todavía la entrada gloriosa a la Academia de la Primera Ley, pero sí el primer paso real fuera de la costa. Nébira reaccionó como reaccionan los lugares pequeños ante el ascenso improbable de uno de los suyos: con orgullo, recelo, exageración y comentarios imbéciles. De pronto el hijo de Kaela valía como ejemplo o amenaza dependiendo de quién estuviera hablando. Kaela recibió la carta con el rostro quieto. La leyó dos veces. Luego se sentó en la silla que nunca era de Orien, como si el equilibrio de la casa hubiera cedido un poco bajo sus pies. No lloró. Tampoco sonrió enseguida. Alex comprendió entonces que crecer no consistía solo en irse, sino en obligar a quienes se quedan a soportar la forma de esa ausencia futura. La idea le apretó el pecho con una culpa nueva. Los días previos a la partida estuvieron llenos de preparativos humildes: remendar mejor una camisa, ajustar una correa de bolso, reunir unas pocas monedas, despedirse de Teren y Maira sin teatralidad excesiva. Nébira no sabía despedirse con elegancia. Sabía hacerlo con pan envuelto en tela, silencios largos y consejos prácticos."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 34", title: "La última caminata con Kaela",
      body: P(
        "La víspera del viaje, Kaela y Alex caminaron hasta el muelle viejo al atardecer. No iban a comprar nada. No había encargo. Solo caminaron. El mar estaba inquieto, pero no furioso. El cielo parecía de metal lavado. Kaela llevaba los brazos cruzados y esa manera suya de avanzar como si discutiera con el suelo. Alex, a su lado, ya no parecía el niño de cinco años que apenas levantaba la mirada. Seguía siendo delgado, aún estaba creciendo, pero la atención intensa de sus ojos detrás de las gafas le daba una gravedad rara. Fue Kaela quien habló primero. Le dijo que no permitiera que la gente bien vestida confundiera su pobreza con falta de valor. Le dijo que escuchar era útil, pero callarse siempre no lo era. Le dijo que aprender costaba, y que destacar costaba todavía más. “No te van a regalar un lugar. Si te lo ofrecen demasiado fácil, sospecha”. Alex asintió una a una a esas verdades. Luego, con más dificultad, preguntó si ella quería que se quedara. Kaela miró el agua antes de responder. “Quiero que vivas más que esta costa”. Era lo más cercano a una bendición que sabía pronunciar."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 35", title: "Salir",
      body: P(
        "El día de la partida, la casa amaneció más pequeña de lo habitual. Alex guardó sus pocas cosas: ropa, cuaderno, la lámina vieja donde practicó sus primeros trazos, un punzón de baja calidad que Teren le había regalado y el paño limpio para los lentes. Maira le dejó una bolsita con botones y dos piezas raras “por si un día aprendes a hablar con el metal mejor que conmigo”. Teren solo le estrechó el hombro y dijo que no volviera idiota. En los labios del viejo, eso equivalía a afecto profundo. Kaela no fue efusiva en el muelle. Le corrigió la postura del bolso, le enderezó el cuello de la camisa y le dijo que comiera cuando hubiera comida. Después lo abrazó con una fuerza seca, breve y total. Alex olía sal, tela gastada y el perfume casi inexistente de su casa. Cuando se separaron, vio que la mirada de Kaela estaba dura porque blanda no le sobreviviría. Subió al transporte sin dramatismo porque, si empezaba, tal vez no pararía. Desde la cubierta, mientras Nébira se empequeñecía, sintió por primera vez que el mundo podía ser demasiado grande y que, aun así, quería pertenecerle."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 36", title: "El internado menor",
      body: P(
        "La etapa preparatoria se impartía en un internado académico de menor rango, a medio camino entre una escuela estricta y una estación de clasificación social. El edificio era sobrio, más funcional que noble, con dormitorios largos, aulas frías y talleres donde el olor a metal, tinta y aceite desplazaba por fin al del mar. Para Alex, aquello ya era otro universo. Había estudiantes con mejor ropa, mejor modulación de voz y menos costumbre de esconder la vergüenza. Su condición de becado costero le ganó atención inmediata. Algunas miradas fueron curiosas; otras, condescendientes. Alex respondió como sabía: observando primero, hablando después y dejando que el humor lo defendiera de convertirse demasiado rápido en blanco fácil. Su capacidad para percibir patrones le abrió un hueco académico. Su origen, en cambio, le cerró varios sociales. Era un precio que ya esperaba pagar."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 37", title: "El primer maestro serio",
      body: P(
        "El preceptor Halden no se parecía a Teren en casi nada, salvo en la poca tolerancia a la tontería. Delgado, preciso y con voz de hoja bien afilada, enseñaba fundamentos de Ether como si estuviera vacunando a la clase contra el error elegante. Explicó por primera vez con claridad que el sistema mágico descansaba sobre la Gramática Primordial: un conjunto antiguo de relaciones y principios mediante los cuales las leyes del mundo podían ser entendidas, simplificadas o grabadas parcialmente en soportes. Los hechizos no eran caprichos. Eran sintaxis de poder. Alex sintió una electricidad íntima al escuchar esas palabras. Sintaxis. Relaciones. Soportes. Todo encajaba con su forma de pensar. No se trataba de lanzar magia porque sí. Se trataba de comprender estructura. De conversar con la realidad usando reglas que podían dibujarse, modularse y pagar. Pagarse, sobre todo. Halden fue cuidadoso en ese punto. Toda ley invocada exigía coste: fatiga, calor, memoria, atención, materiales, compatibilidad. Nada valioso era gratis. Alex recordó entonces la voz del sueño y una parte profunda de sí respondió con miedo reverente."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 38", title: "Lo que no encajaba en Alex",
      body: P(
        "Cuanto más avanzaban las clases, más evidente se volvía una anomalía. Alex destacaba en lectura de estructuras, en corrección de patrones y en invocaciones pequeñas. Pero cuando se intentaba clasificar su afinidad principal, las respuestas resultaban turbias. No era simplemente fuego, agua, luz o gravedad. No era ausencia de talento. Era, peor para las instituciones, una respuesta que no encajaba del todo en ninguna cuadrícula cómoda. Un ejercicio de percepción avanzada terminó con Alex observando un círculo de práctica que, para otros estudiantes, solo brillaba de forma normal. Él, en cambio, notaba que ciertas líneas parecían sostenerse sobre pequeños vacíos que no habían sido dibujados. Como si la matriz dependiera de algo que faltaba. Halden percibió su desconcierto y lo citó después de clase. No lo acusó de nada. Solo le hizo preguntas precisas y demasiado suaves. Alex salió de esa conversación comprendiendo que su rareza ya no podía esconderse mucho más."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 39", title: "Un nombre: Melisa",
      body: P(
        "Antes de conocerla, Alex oyó hablar de Melisa. Siempre ocurría así con las personas criadas para existir también como símbolo. Unos la describían como heredera brillante. Otros, como estudiante de alto rango con afinidad de luz y educación impecable. Otros, con menos cariño, como la clase de joven a la que el mundo le aparta obstáculos antes de que aprenda a nombrarlos. Alex acumuló esas versiones con recelo. Las personas definidas por rumor suelen llegar empeoradas. La vio por primera vez en un patio interior donde la luz de la tarde se quedaba un poco más tiempo de lo normal. No llevaba vestido ceremonial ni corona ridícula. Llevaba uniforme académico, sobriedad y una presencia imposible de reducir a simple belleza. Su manera de mirar sugería entrenamiento, inteligencia y una clase peculiar de soledad. Alex no sintió flechazo inmediato. Sintió interés. Melisa tampoco parecía impresionada por los demás. Eso, más que cualquier otra cosa, le llamó la atención."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 40", title: "Conversación de pasillo",
      body: P(
        "El primer intercambio entre ambos no fue grandioso. Ocurrió a la salida de una sala de estudio cuando Alex, cargando demasiados materiales, dejó caer una caja de placas marcadas. Varias se deslizaron por el pasillo. Melisa, que pasaba por allí con dos compañeros, fue la única que se agachó a ayudar en vez de limitarse a mirar el desastre. Sus manos eran precisas. Reordenó las piezas por tipo antes de devolvérselas, gesto mínimo que Alex notó enseguida. No era alguien que tocara el caos sin clasificarlo. “Tus cierres están bien trazados”, dijo al ver una de las placas de práctica. Alex respondió que era casi un insulto llamar “bien” a algo apenas aceptable. Ella alzó una ceja, divertida por la exigencia. No intercambiaron mucho más. Sin embargo, al separarse, ambos se quedaron con la sensación rara de haber identificado en el otro una forma de atención similar. El tipo de mente que no se conforma con superficie."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 41", title: "Rivalidades pequeñas",
      body: P(
        "No todo en el internado giraba alrededor de intuiciones místicas o futuros grandiosos. También había mezquindades ordinarias. Compañeros que insinuaban que Alex había entrado por compasión costera. Otros que odiaban su habilidad para corregir errores sin actuar sumiso al hacerlo. Algunos profesores menores desconfiaban de su tono demasiado directo. Alex aprendió a navegar esas aguas con una mezcla de ironía, trabajo y distancia selectiva. Le habría gustado decir que no le afectaba. Sería mentira. Sí le afectaba. Solo que prefería convertir la rabia en avance."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 42", title: "Luz ajena, sombra propia",
      body: P(
        "Una de las demostraciones de clase exigía que estudiantes con afinidad de luz o soporte estabilizaran estructuras de observación. Melisa participó y Alex vio por primera vez su magia en acción. No era un resplandor vulgar. Era un tejido de claridad, orden y elegancia, como si los trazos entendieran dónde debían estar antes de ser dibujados. La escena le despertó dos emociones contradictorias: admiración y una envidia limpia, no venenosa. Ella encajaba. Él no. Y sin embargo, sospechaba que su forma torcida de no encajar también ocultaba algo necesario."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 43", title: "El evaluador vuelve",
      body: P(
        "El mismo hombre que había supervisado parte de la prueba regional reapareció en el internado para revisar expedientes particulares. Cuando vio a Alex, su atención fue demasiado exacta para ser casual. Lo hizo ejecutar patrones, percibir resonancias y tocar una pequeña placa sellada con restricciones. Alex obedeció, midiendo cada reacción. La placa respondió a los demás con comportamientos previsibles. Con él, se apagó de golpe y dejó un hilo de sombra violácea en el borde. El evaluador lo tapó enseguida. Actuó como si no hubiera ocurrido. Eso confirmó lo contrario."
      ),
    },

    {
      type: "chapter", theme: "memoria",
      num: "Capítulo 44", title: "Cartas a Nébira",
      body: P(
        "Alex empezó a escribirle a Kaela. No todos los días. No todo lo que pasaba. Las cartas eran un campo de negociación entre la verdad y la protección. Le hablaba del frío del edificio, de lo extraño que era comer a horas exactas, de ciertos profesores, del sonido del patio al amanecer. No le contaba cada humillación ni cada rareza de su afinidad. Kaela respondía con menos palabras de las que seguramente sentía. A veces solo informaba: consiguió trabajo, Maira preguntó por ti, Teren dice que no olvides respirar al trazar. Otras, sin decirlo, extrañaba."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 45", title: "El sueño pronuncia un nombre",
      body: P(
        "El lugar roto volvió cuando Alex ya empezaba a acostumbrarse a otros horarios, otros corredores y otras jerarquías. Esta vez la figura del puente habló menos enigmáticamente. Dijo un nombre que sonó a piedra vieja y cuchillo enterrado: “Vaeryn”. Alex intentó repetirlo dentro del sueño. Al hacerlo, varias líneas del espacio se quebraron y una sensación de frío le trepó por la espalda. No era un nombre que debiera usarse sin comprensión. Cuando despertó, aún lo recordaba, pero como si estuviera cubierto de niebla."
      ),
    },

    // ----------------------------------------------------------------- PARTE IV
    {
      type: "part",
      theme: "luz",
      label: "Parte IV",
      title: "El Atlas del Creador",
      subtitle: "Academia, rivalidad, bóvedas y la primera Marca verdadera.",
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 46", title: "Hacia la Primera Ley",
      body: P(
        "Los mejores estudiantes del internado preparatorio podían aspirar a una evaluación superior para ingresar a la Academia de la Primera Ley. Era una puerta estrecha, no una promesa. Cuando llegó el momento, Alex ya no era el muchacho recién salido de Nébira que miraba todo con hambre desnuda. Seguía mirando así por dentro, pero había ganado técnica, disciplina y una capa fina de control. Lo bastante como para no parecer un accidente con gafas. Lo bastante como para empezar a ser peligroso para sistemas que prefieren obediencia clara. Su candidatura dividió opiniones. Halden la defendía con frialdad profesional. Otros la respaldaban por resultados. Algunos, en cambio, consideraban arriesgado impulsar a un talento cuya afinidad seguía tan poco clasificada. Melisa, enterada de la discusión, no intervino públicamente. Aun así, el modo en que lo observó después de una práctica le dejó a Alex la sospecha de que seguía su recorrido más de lo que ella admitía."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 47", title: "Examen de acceso mayor",
      body: P(
        "La evaluación de acceso mayor no medía solo capacidad técnica. Medía carácter, control, observación y compatibilidad con estructuras más complejas. Alex entró con la memoria de Kaela, Teren y Maira como un peso bueno en el pecho. Le fue bien en análisis, mejor en corrección de matrices y casi demasiado bien en una prueba de resonancia donde debía identificar el defecto mínimo dentro de un tejido de Ether de luz y gravedad. El problema llegó al final: un módulo cerrado destinado a observar reacción ante una estructura antigua parcialmente sellada. Cuando Alex tocó el soporte, sintió el hueco. No el defecto, sino el hueco detrás del defecto. En lugar de forzar el flujo como haría cualquier estudiante con sentido común, instintivamente negó la premisa que sostenía la falla. El sello no se rompió. Se silenció. Durante un instante insoportable, toda la sala quedó sin sonido, como si la realidad hubiera inhalado. Luego el mundo regresó de golpe. Alex cayó de rodillas, con dolor detrás de los ojos y un recuerdo simple —el color exacto del pañuelo de Kaela aquella mañana en el muelle— escapándosele sin dejar rastro."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 48", title: "Coste",
      body: P(
        "Los sanadores hablaron de sobrecarga. Los evaluadores hablaron de reacción anómala. Alex habló poco. Estaba más afectado por la pérdida mínima que por el desmayo. Había olvidado algo pequeño y querido. No una gran verdad. Un detalle. Y comprendió con escalofrío que el precio del Vacío quizá no sería siempre sangre o agotamiento, sino sustracción. Sustracción de sentido. De memoria. De continuidad. Aquello volvía su afinidad más poderosa y más aterradora de lo que habría deseado.",
        "Halden fue uno de los pocos que le habló con honestidad. Le dijo que no debía romantizar lo que había ocurrido. Un poder que cobra de esa manera exige disciplina moral, no solo técnica. Alex asintió con la cabeza pesada. Ya no quería poder por exhibición ni por deseo adolescente de escapar. Empezaba a entenderlo como responsabilidad peligrosa."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 49", title: "La carta de aceptación",
      body: P(
        "La carta llegó semanas después, sellada con discreción más que con pompa. Alex fue aceptado en la Academia de la Primera Ley bajo observación especial. No era el tipo de triunfo limpio con el que fantasean los niños. Traía cláusulas, miradas, interés institucional y una nota implícita de inquietud. Aun así, era una puerta abierta. Alex sostuvo el documento con las manos un poco temblorosas y pensó en Nébira, en Maira diciendo que la mayoría muere sin acercarse ni un dedo a semejante posibilidad. Él sí se había acercado. Y ya no había vuelta simple."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 50", title: "Melisa sin ceremonia",
      body: P(
        "Antes de partir a la Academia central, Melisa buscó a Alex en la biblioteca menor. No llevaba escolta visible. Se sentó frente a él como si el gesto no fuera extraordinario y le preguntó si estaba contento. La pregunta parecía sencilla, pero ambos entendieron la capa escondida. Alex respondió que sí, aunque no del todo del modo en que había imaginado. Ella asintió. Dijo que las instituciones importantes rara vez conceden alegría simple; conceden poder mezclado con deuda. Alex la miró durante un segundo más largo y pensó que aquella chica, criada para la luz, conocía sombras bastante serias. La conversación avanzó por caminos inesperadamente honestos. Hablaron del internado, de profesores, de la costumbre ajena de tratar a las personas como categorías antes que como individuos. Melisa no coqueteó. Alex tampoco. Hicieron algo más difícil y más prometedor: se reconocieron como dos inteligencias desconfiadas tratando de medir el mundo sin dejar que el mundo las usara del todo."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 51", title: "La Academia de la Primera Ley",
      subtitle: "Etapa de Alex: ingreso a la Academia de la Primera Ley.",
      body: P(
        "La llegada a la Academia central fue uno de esos momentos en que la imaginación pierde una pequeña batalla. Alex la había pensado inmensa. Lo era. La había pensado bella. Lo era, pero de un modo que rozaba la amenaza. Torres limpias, patios que parecían haber sido diseñados según proporciones secretas, puentes donde la gravedad obedecía con una elegancia casi ofensiva, salones donde las luces no solo iluminaban: argumentaban. Todo transmitía una idea nítida: aquí el conocimiento es prestigio, poder y frontera.",
        "Alex entró con la sensación incómoda de ser una nota disonante dentro de una sinfonía demasiado segura de sí misma. Y, al mismo tiempo, con una emoción tan intensa que casi dolía. El hijo de Kaela, el muchacho de lentes gastados y cabello rebelde, había llegado. No para pertenecer sin fricción, sino para empezar a alterar la estructura desde dentro."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 52", title: "Becado",
      body: P(
        "La palabra becado sonaba distinta allí. En Nébira habría significado oportunidad. En la Academia significaba oportunidad, sí, pero también excepción. Y la excepción siempre se convierte en espectáculo para alguien. Algunos estudiantes lo medían por su ropa. Otros por su apellido pequeño. Otros por el simple hecho de que un talento sin cuna resultara irritante. Alex percibió la jerarquía antes de que nadie se la explicara. No necesitó mucho tiempo para comprender que el campo de batalla del conocimiento venía unido a un campo de batalla social."
      ),
    },

    {
      type: "chapter", theme: "luz",
      num: "Capítulo 53", title: "Kael Varent",
      body: P(
        "Kael Varent hizo su aparición pública del modo en que aparecen quienes han sido educados para dominar salas sin levantar la voz. Alto, limpio, de sonrisa contenida y seguridad heredada, representaba la clase de joven que parece haber aprendido antes a ocupar el espacio que a dudar de sí mismo. Su afinidad de luz estructurada y control social impecable lo convertían en favorito natural de profesores, alumnos y observadores. Alex identificó de inmediato el peligro: no era un bruto. Era un sistema humano con rostro bien compuesto. El primer cruce entre ambos consistió en una cortesía que ya contenía dientes. Kael preguntó por Nébira con el tono de quien podría preguntar por un insecto interesante. Alex respondió con una educación tan exacta que rozó la insolencia. Varias personas entendieron la tensión antes de que terminara el saludo. La rivalidad, sin declararse, había empezado."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 54", title: "Bóvedas y subsuelos",
      body: P(
        "La Academia enseñaba hacia arriba y escondía hacia abajo. Esa impresión se le metió a Alex desde los primeros recorridos. Había archivos, alas cerradas, accesos que los alumnos comunes ni notaban y una distribución espacial demasiado precisa para ser inocente. Melisa le confirmó, sin confirmar del todo, que existían bóvedas antiguas vinculadas a materiales históricos y matrices que no se mostraban en clase. Alex sintió de inmediato la llamada del misterio. No por rebeldía adolescente, aunque algo de eso también había. Sino porque su intuición ya estaba entrenada para sospechar de las zonas que la institución prefiere volver invisibles."
      ),
    },

    {
      type: "chapter", theme: "gravedad",
      num: "Capítulo 55", title: "El taller mayor",
      body: P(
        "El taller mayor de matrices y armaduras fue uno de los lugares que más profundamente lo afectaron. Allí comprendió con nitidez lo que la saga quería que el lector entendiera: armas y armaduras no eran simplemente metal armado. Eran arte arcano. Las piezas colgaban, reposaban o se ensamblaban como si cada una contuviera una idea hecha materia. Había placas cuya geometría obligaba a la mirada a seguir cierto ritmo, guanteletes con líneas de soporte finísimas y espadas donde el grabado no decoraba: pensaba. Alex quedó inmóvil ante una hoja ceremonial en reparación. Sintió la misma mezcla de belleza, deseo y respeto que otros podrían sentir ante una obra sagrada. Allí decidió otra cosa para sí: no solo quería usar poder. Quería crear cosas a la altura de él. Entenderlas desde dentro. Ese impulso creador era tan constitutivo de su identidad como el propio Vacío."
      ),
    },

    {
      type: "chapter", theme: "sombra",
      num: "Capítulo 56", title: "Desapariciones pequeñas",
      body: P(
        "No fue una gran conspiración presentada con tambores. Fue una suma de ausencias menores. Un alumno becado que dejó de verse. Otro del que se dijo que había sido reasignado. Un ayudante de taller sobre cuyo nombre nadie parecía detenerse dos veces. Alex, precisamente por su costumbre de observar sistemas, detectó la irregularidad antes de tener pruebas. La Academia funcionaba demasiado bien como para que sus huecos fueran accidentales. Algo o alguien estaba aprendiendo a ocultar personas dentro de la excelencia institucional."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 57", title: "La bóveda responde",
      body: P(
        "La primera vez que Alex se acercó a una zona sellada, no fue por valentía cinematográfica, sino por coincidencia y curiosidad. Una pared lateral del archivo antiguo tenía patrones tan discretos que casi parecían grietas de piedra. Cuando pasó junto a ella, la marca de su mano ardió leve y varias líneas del muro respondieron con un resplandor casi invisible. No se abrió nada. No apareció música de destino. Solo una certeza fría: la bóveda lo había notado. Alex se apartó con el pulso alterado y la convicción profunda de que la historia acababa de cambiar de escala."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 58", title: "Atlas",
      body: P(
        "El objeto no cayó del cielo ni fue entregado con solemnidad. Llegó al relato como llegan las cosas verdaderamente inquietantes: desde un espacio donde no debía haber nada accesible. Persiguiendo la reacción de la pared y una secuencia de resonancias, Alex terminó ante un pequeño receptáculo olvidado. Dentro descansaba un volumen de apariencia imposible, más cercano a una arquitectura cerrada que a un libro común. Sus superficies parecían piedra, metal y memoria combinadas. Al tocarlo, Alex no oyó una voz con claridad, pero sí un pensamiento ajeno rozándole la mente como una página que se negara a permanecer quieta. No abrió el Atlas del Creador del todo. No podía. Aun así, una frase parcial se le grabó detrás de los ojos: “Lo que fue escrito también fue amputado”. El muchacho retrocedió, casi sin aire. Comprendió varias cosas a la vez: su sueño no mentía, la Academia escondía más de lo que enseñaba y el Vacío que llevaba dentro no era una rareza aislada. Era una llave, o una herida, o ambas."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 59", title: "La primera Marca verdadera",
      body: P(
        "El contacto con el Atlas le dejó la primera Marca de Ether plenamente visible. No permanente todo el tiempo, pero sí real. Una delicada grieta de líneas oscuras y violetas apareció desde la base de la palma hasta rozar la muñeca, como un dibujo que el cuerpo no había pedido. Dolía poco. Cansaba más de lo que dolía. Y le dejó un precio inquietante: al intentar recordar un detalle pequeño de su infancia, la imagen se le devolvió incompleta, como una ventana empañada. Alex no cayó en pánico. Aún no. Pero por primera vez entendió que avanzar en esa ruta podía costarle partes de sí mismo. Esa verdad no lo hizo retroceder. Lo hizo más serio."
      ),
    },

    {
      type: "chapter", theme: "vacio",
      num: "Capítulo 60", title: "El niño de Nébira ya no cabe en Nébira",
      body: P(
        "El cierre del primer arco no necesitaba una gran batalla final para quedar completo. Necesitaba una comprensión: Alex ya no podía volver a ser solamente el niño que salió de la costa con una bolsa remendada y una promesa muda. Seguía siendo hijo de Kaela, seguía llevando el mar en la respiración, seguía ajustándose los lentes cuando pensaba demasiado. Pero ahora también era estudiante de la Primera Ley, anomalía observada, portador de una marca, poseedor de un artefacto imposible y parte de un conflicto que venía de antes de su nacimiento. Esa noche, en su cuarto de la Academia, abrió la ventana y dejó que el aire frío le tocara la cara. Muy lejos, Nébira seguía existiendo. Kaela dormiría a esa hora con una factura cerca y el orgullo mal colocado sobre el cansancio. Maira quizás estaría cerrando cajas. Teren probablemente habría maldecido a un aprendiz inútil. Alex apoyó la mano marcada sobre el alféizar y miró un cielo que ya no podía considerar simple. “Voy a entender”, murmuró. No como promesa ingenua, sino como elección consciente. Detrás de sus ojos, el Atlas respiró. Y el mundo, apenas, respondió."
      ),
    },
  ],
};
