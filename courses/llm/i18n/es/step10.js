// Español: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmarks y cómo se filtran",
    "summary": "Un modelo nuevo saca 90% en un benchmark público de matemáticas, pero 60% en una reescritura nueva de las mismas preguntas: el examen se había filtrado en sus datos de entrenamiento.",
    "nodes": {
      "bench": {
        "label": "Benchmark mate.",
        "sub": "1.000 preguntas + respuestas"
      },
      "web": {
        "label": "Rastreo web",
        "sub": "texto entren."
      },
      "model": {
        "label": "Modelo nuevo",
        "sub": "del laboratorio"
      },
      "score": {
        "label": "Puntaje",
        "sub": "90% en el benchmark"
      },
      "fresh": {
        "label": "Reescritura",
        "sub": "misma habilidad, nuevo texto"
      }
    },
    "edges": {
      "b-m": "preguntas",
      "m-s": "calificado",
      "b-w": "publicado",
      "w-m": "entrenado",
      "f-m": "nuevo test"
    },
    "steps": [
      {
        "title": "Un examen fijo con respuestas conocidas",
        "text": [
          "Un <b>benchmark</b> es un conjunto fijo de preguntas con respuestas conocidas: aquí, 1.000 problemas de matemáticas. Cada laboratorio lo ejecuta y obtiene un número comparable.",
          "El modelo nuevo responde y un script revisa cada respuesta. Saca 90% (números ilustrativos)."
        ],
        "metrics": [
          {
            "label": "Preguntas",
            "value": "1.000"
          },
          {
            "label": "Puntaje",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 preg.",
          "respuestas"
        ]
      },
      {
        "title": "El examen es público",
        "text": [
          "El benchmark se publicó hace años. Sus preguntas, con soluciones paso a paso, ahora están en artículos, repos de GitHub y foros.",
          "Todo lo público termina en el rastreo web. Eso es una <b>filtración</b>: el examen anda tirado donde estudian los alumnos."
        ],
        "subs": {
          "web": "contiene el test"
        },
        "metrics": [
          {
            "label": "Puntaje",
            "value": "90%"
          }
        ],
        "flows": [
          "preg. + resp."
        ]
      },
      {
        "title": "El modelo estudió el examen",
        "text": [
          "El laboratorio preentrena con ese rastreo, así que el modelo leyó muchas preguntas del test junto a sus respuestas.",
          "Tener datos de prueba dentro del entrenamiento es <b>contaminación</b>. El modelo puede recordar respuestas en vez de resolver problemas, y el puntaje ya no distingue qué pasó."
        ],
        "subs": {
          "score": "90%, ¿por qué?"
        },
        "metrics": [
          {
            "label": "Puntaje",
            "value": "¿90%?"
          }
        ],
        "flows": [
          "memorizado"
        ]
      },
      {
        "title": "Una reescritura nueva dice la verdad",
        "text": [
          "Reescribe los mismos 1.000 problemas con otros números y redacción: mismas habilidades, misma dificultad, nunca publicados.",
          "En esta versión <b>reservada</b> el modelo saca 60%. Treinta puntos del puntaje anterior eran memoria, no matemáticas."
        ],
        "takeaway": "Una caída grande al reescribir significa que el modelo vio el examen.",
        "subs": {
          "score": "60% en reescritura"
        },
        "metrics": [
          {
            "label": "Set filtrado",
            "value": "90%"
          },
          {
            "label": "Set nuevo",
            "value": "60%"
          },
          {
            "label": "Brecha",
            "value": "30 pts"
          }
        ],
        "flows": [
          "otras preg.",
          "respuestas"
        ]
      },
      {
        "title": "Mantén el test fuera del entrenamiento",
        "text": [
          "Los laboratorios combaten esto con <b>descontaminación</b>: buscan preguntas del test en el texto de entrenamiento (secuencias largas de palabras iguales) y las borran.",
          "Quienes evalúan también guardan sets privados y escriben preguntas nuevas después de la fecha de entrenamiento del modelo."
        ],
        "takeaway": "Un benchmark solo mide habilidad mientras el modelo no lo haya visto.",
        "subs": {
          "web": "test eliminado"
        },
        "labels": {
          "b-w": "filtrado"
        },
        "metrics": [
          {
            "label": "Confía si",
            "value": "test no visto"
          }
        ],
        "flows": [
          "texto limpio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo saca 95% en un benchmark de programación publicado en 2021 y 55% en uno nuevo del mes pasado del mismo nivel. ¿Cuál es la razón más probable?",
        "options": [
          "El nuevo benchmark es más difícil por azar",
          "El benchmark de 2021 se filtró en los datos de entrenamiento",
          "El modelo empeoró desde 2021",
          "Los benchmarks de código siempre tienen mucho ruido"
        ],
        "why": "Misma habilidad, mismo nivel y gran brecha: es probable que el test viejo estuviera en la web y en el entrenamiento, así que parte del 95% es memoria."
      },
      {
        "q": "Quieres saber si un puntaje de 90% es real. ¿Cuál es la prueba sólida más barata?",
        "options": [
          "Ejecutar el mismo benchmark otra vez",
          "Evaluarlo con una versión reescrita de las preguntas que el modelo no pudo ver",
          "Preguntarle al modelo si vio el examen"
        ],
        "why": "Repetirlo repite la misma contaminación, y el modelo no puede decir con fiabilidad con qué entrenó. Una versión nueva y no vista mide la habilidad."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: qué tan sorprendido está el modelo",
    "summary": "Un modelo base lee un texto reservado con el que nunca entrenó: su pérdida promedio de 1,386 por token se vuelve una perplexity de 4, tan incierto como elegir entre 4 opciones iguales.",
    "nodes": {
      "text": {
        "label": "Texto reservado",
        "sub": "no visto al entrenar"
      },
      "model": {
        "label": "Modelo A",
        "sub": "modelo base"
      },
      "probs": {
        "label": "p(siguiente real)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Pérdida media",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Modelo B",
        "sub": "modelo base"
      },
      "note": {
        "label": "No mide chat",
        "sub": "no dice si es útil"
      }
    },
    "edges": {
      "t-m": "lee",
      "m-p": "predice",
      "p-l": "−ln, media",
      "l-p": "e^pérdida",
      "t-b": "mismo texto",
      "b-p": "pérd. 1,792"
    },
    "steps": [
      {
        "title": "Califica cada predicción en texto no visto",
        "text": [
          "Dale a un modelo base un texto con el que nunca entrenó y mira, en cada posición, qué probabilidad dio al token que realmente seguía.",
          "Aquí cuatro posiciones reciben 0,5, 0,5, 0,125 y 0,125. Una probabilidad baja significa que lo tomó por sorpresa: alta <b>sorpresa</b>."
        ],
        "metrics": [
          {
            "label": "Posiciones",
            "value": "4"
          },
          {
            "label": "Menor p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 tokens",
          "p = 0,5, 0,125…"
        ]
      },
      {
        "title": "Convierte las predicciones en una pérdida",
        "text": [
          "La pérdida de cada posición es −ln p, igual que en el pre-training: 0,693, 0,693, 2,079 y 2,079. Suman 5,545.",
          "Dividido entre 4 posiciones, eso da una <b>pérdida promedio</b> (entropía cruzada) de 1,386 por token."
        ],
        "subs": {
          "loss": "1,386 por token"
        },
        "metrics": [
          {
            "label": "Suma de pérdidas",
            "value": "5,545"
          },
          {
            "label": "Promedio",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Deshaz el logaritmo",
        "text": [
          "Eleva e a la pérdida promedio: <code>e^1,386 = 4,0</code>. Ese número es la <b>perplexity</b>.",
          "Es la misma información que la pérdida, en una escala fácil de imaginar."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Pérdida media",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Qué significa \"4\"",
        "text": [
          "Una perplexity de 4 significa que el modelo está, en promedio, tan inseguro como si eligiera entre 4 tokens igual de probables.",
          "Piénsalo como el <b>factor de ramificación</b> del modelo. Un modelo perfecto saca 1; uno que adivina al azar entre 32.000 tokens saca 32.000. Menor es mejor."
        ],
        "takeaway": "Perplexity = e^(pérdida media): cuántas opciones iguales siente tener el modelo.",
        "subs": {
          "ppl": "4,0: como 4 opciones"
        },
        "metrics": [
          {
            "label": "Perfecto",
            "value": "1"
          },
          {
            "label": "Este modelo",
            "value": "4,0"
          },
          {
            "label": "Al azar",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Compara modelos en el mismo texto",
        "text": [
          "El Modelo B lee el mismo texto y promedia una pérdida de 1,792: perplexity <code>e^1,792 = 6,0</code>. El Modelo A predice mejor este texto.",
          "La comparación solo es justa con el mismo texto y el <b>mismo tokenizador</b>: uno con tokens más largos hace menos predicciones, pero más difíciles."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Modelo A",
            "value": "4,0"
          },
          {
            "label": "Modelo B",
            "value": "6,0"
          }
        ],
        "flows": [
          "mismos 4 tokens",
          "6,0"
        ]
      },
      {
        "title": "Lo que no te puede decir",
        "text": [
          "La perplexity mide qué tan bien predice texto un modelo. No mide si las respuestas de chat son útiles, verdaderas o seguras.",
          "Tras la alineación, un modelo de chat suele tener <em>mayor</em> perplexity en texto web, pero es mucho más útil. Úsala para <b>modelos base</b>; juzga los de chat con otras pruebas."
        ],
        "takeaway": "Menor perplexity = mejor predicción del siguiente token, no mejor asistente.",
        "metrics": [
          {
            "label": "Sirve para",
            "value": "modelos base"
          },
          {
            "label": "No sirve para",
            "value": "calidad de chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "En el mismo texto reservado y con el mismo tokenizador, el modelo X tiene perplexity 8 y el modelo Y tiene perplexity 5. ¿Qué puedes afirmar?",
        "options": [
          "X es mejor: un número más alto significa más conocimiento",
          "Y predice mejor este texto",
          "Y será un chatbot más útil",
          "Nada: las perplexities nunca son comparables"
        ],
        "why": "Menor perplexity significa menos sorpresa ante los tokens reales. No dice nada directo sobre qué tan útil será en chat."
      },
      {
        "q": "La pérdida promedio de un modelo en un texto es ln 2 ≈ 0,693. ¿Cuál es su perplexity?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "La perplexity es e elevado a la pérdida media, y e^(ln 2) = 2: tan incierto como lanzar una moneda entre dos tokens."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: la gente vota, el ranking se ajusta",
    "summary": "Ana compara dos respuestas anónimas y elige al menos favorito: el Modelo B (1.200) vence al Modelo A (1.250), y ambos puntajes se mueven 18 puntos.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pregunta, lee, vota"
      },
      "arena": {
        "label": "Arena",
        "sub": "oculta los nombres"
      },
      "a": {
        "label": "Modelo A",
        "sub": "Elo 1.250"
      },
      "b": {
        "label": "Modelo B",
        "sub": "Elo 1.200"
      },
      "board": {
        "label": "Ranking",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "voto"
    },
    "steps": [
      {
        "title": "Mismo prompt, dos modelos ocultos",
        "text": [
          "Ana escribe un prompt en la Arena. Esta lo envía a dos modelos elegidos al azar y oculta cuál es cuál.",
          "Esta <b>comparación a ciegas</b> evita que la marca influya en el voto."
        ],
        "subs": {
          "a": "visto como \"Asistente 1\"",
          "b": "visto como \"Asistente 2\""
        },
        "metrics": [
          {
            "label": "Nombres visibles",
            "value": "ninguno"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana elige la mejor respuesta",
        "text": [
          "Ambas respuestas aparecen lado a lado. Ana cree que el Asistente 2 es mejor y hace clic en él.",
          "Un <b>voto por pares</b> solo dice \"este le ganó a aquel\", algo fácil de juzgar para cualquier persona."
        ],
        "flows": [
          "resp. 1",
          "resp. 2",
          "2 es mejor"
        ],
        "callout": "La respuesta 2 es más clara. Voto: 2"
      },
      {
        "title": "Los puntajes predecían lo contrario",
        "text": [
          "Se revelan los nombres: el Asistente 2 era el Modelo B, con 1.200 puntos, contra el Modelo A con 1.250 (puntajes ilustrativos). Una brecha de 50 puntos significaba que se esperaba que A ganara el 57% de las veces.",
          "Ese pronóstico es el <b>puntaje esperado</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0,57</code> para A, 0,43 para B."
        ],
        "subs": {
          "a": "Elo 1.250",
          "b": "Elo 1.200"
        },
        "metrics": [
          {
            "label": "Esperado A",
            "value": "57%"
          },
          {
            "label": "Esperado B",
            "value": "43%"
          }
        ]
      },
      {
        "title": "El voto mueve ambos puntajes",
        "text": [
          "Una actualización de <b>Elo</b> mueve cada modelo en K × (resultado − esperado). Con K = 32: B gana 32 × (1 − 0,43) ≈ 18, y A pierde lo mismo.",
          "Tabla: B 1.218, A 1.232 (K = 32 es ilustrativo). Hoy la Arena ajusta todos los votos a la vez con un modelo Bradley–Terry; misma escala, misma lógica."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "Elo 1.232",
          "b": "Elo 1.218"
        },
        "metrics": [
          {
            "label": "Modelo B",
            "value": "+18"
          },
          {
            "label": "Modelo A",
            "value": "−18"
          }
        ],
        "flows": [
          "gana B"
        ]
      },
      {
        "title": "Las sorpresas valen más",
        "text": [
          "Si A hubiera ganado como se esperaba, solo ganaría 32 × (1 − 0,57) ≈ 14. Un resultado previsible enseña poco.",
          "Una <b>sorpresa</b> —cuando gana el de menor puntaje— mueve más la tabla. Ganar a modelos fuertes vale más que ganar a débiles."
        ],
        "takeaway": "Cambio de puntaje = K × (real − esperado): la sorpresa impulsa el ajuste.",
        "metrics": [
          {
            "label": "Sorpresa (gana B)",
            "value": "±18"
          },
          {
            "label": "Esperado (gana A)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Millones de votos, un solo ranking",
        "text": [
          "Con millones de votos sobre prompts reales, los puntajes forman un ranking difícil de ganar memorizando un examen.",
          "Su punto débil es el <b>sesgo de estilo</b>: la gente suele preferir respuestas más largas, seguras y bien formateadas, aunque una corta sea más correcta. La Arena ofrece ahora un ranking controlado por estilo para corregirlo."
        ],
        "takeaway": "La Arena ordena lo que la gente prefiere, que se acerca a lo correcto, pero no es lo mismo.",
        "metrics": [
          {
            "label": "Prompts",
            "value": "usuarios reales"
          },
          {
            "label": "Ojo con",
            "value": "sesgo de estilo"
          }
        ],
        "flows": [
          "voto",
          "ajuste"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo con 1.400 puntos vence a uno con 1.100. ¿Cuánto se mueven sus puntajes?",
        "options": [
          "Mucho, porque la brecha es grande",
          "Muy poco, porque el resultado era esperado",
          "Nada: solo las sorpresas cambian los puntajes",
          "Exactamente K puntos cada uno"
        ],
        "why": "Con 300 puntos de brecha se esperaba que el favorito ganara cerca del 85% de las veces, así que K × (1 − 0,85) es un cambio pequeño."
      },
      {
        "q": "¿Por qué la Arena oculta los nombres de los modelos hasta después de votar?",
        "options": [
          "Para ahorrar espacio en pantalla",
          "Para que la gente juzgue las respuestas y no la marca",
          "Porque los modelos no tienen nombre"
        ],
        "why": "Conocer los nombres sesga el voto hacia marcas famosas; los pares a ciegas hacen que el voto mida la respuesta."
      }
    ]
  }
});
