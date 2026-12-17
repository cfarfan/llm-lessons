// Español: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Encontrar ideas dentro del modelo",
    "summary": "Un autoencoder disperso divide los 4.096 números de una capa en rasgos legibles; uno se enciende con el puente Golden Gate y subirlo hace que el modelo apenas hable de otra cosa.",
    "nodes": {
      "text": {
        "label": "Entrada",
        "sub": "\"la niebla cubrió el puente\""
      },
      "act": {
        "label": "Activación capa",
        "sub": "4.096 números por token"
      },
      "sae": {
        "label": "Autoenc. disperso",
        "sub": "65.536 rasgos posibles"
      },
      "feat": {
        "label": "Rasgo Golden Gate",
        "sub": "se activa con el puente"
      },
      "out": {
        "label": "Respuesta",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "capa 16",
      "a-s": "divide",
      "s-f": "un rasgo",
      "f-a": "subir",
      "a-o": "siguientes"
    },
    "steps": [
      {
        "title": "Los números están revueltos",
        "text": [
          "Dentro del modelo 7B, digamos en la capa 16, cada token es un vector de 4.096 números. Nos gustaría leer qué está \"pensando\" el modelo.",
          "Pero un número suelto no corresponde a una sola idea: cada uno reacciona a muchas cosas sin relación. Los investigadores llaman a eso <b>polisemántico</b>."
        ],
        "metrics": [
          {
            "label": "Números",
            "value": "4.096"
          },
          {
            "label": "Ideas por número",
            "value": "muchas"
          }
        ],
        "flows": [
          "puente"
        ]
      },
      {
        "title": "Divide el vector en rasgos",
        "text": [
          "Un <b>autoencoder disperso</b> es una pequeña red extra entrenada para reescribir cada vector como suma de unas pocas direcciones de un gran diccionario —aquí 65.536 (ilustrativo; el mayor de Anthropic tenía 34 millones)— y reconstruirlo.",
          "\"Disperso\" significa que solo un puñado, unos 50 aquí (en los reales: unos cientos), se activan para un token dado."
        ],
        "metrics": [
          {
            "label": "Diccionario",
            "value": "65.536"
          },
          {
            "label": "Activos por token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 números"
        ]
      },
      {
        "title": "Un rasgo, una idea",
        "text": [
          "Muchas entradas resultan significar una sola cosa. En el estudio de Anthropic de 2024 sobre Claude 3 Sonnet, un <b>rasgo</b> se encendía con el puente Golden Gate: su nombre, descripciones, \"el puente rojo de San Francisco\".",
          "Con \"La capital de Francia es\" se queda en 0 (números ilustrativos)."
        ],
        "takeaway": "Los rasgos convierten 4.096 números enredados en ideas que puedes nombrar.",
        "subs": {
          "feat": "puente: 0,9 · París: 0"
        },
        "metrics": [
          {
            "label": "Texto puente",
            "value": "0,9"
          },
          {
            "label": "Otro texto",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Súbelo y el modelo cambia",
        "text": [
          "Ahora suma la dirección de ese rasgo de vuelta a la activación, fijado a 10× su valor máximo normal, en cada token. Esto es <b>direccionamiento</b> (steering).",
          "Al preguntarle \"¿Cuál es tu forma física?\", el modelo direccionado respondió que era el puente Golden Gate."
        ],
        "subs": {
          "text": "\"¿Cuál es tu forma física?\"",
          "out": "\"Soy el puente Golden Gate…\""
        },
        "metrics": [
          {
            "label": "Fuerza del rasgo",
            "value": "× 10"
          }
        ],
        "flows": [
          "pregunta",
          "× 10",
          "habla puente"
        ]
      },
      {
        "title": "Por qué mirar por dentro",
        "text": [
          "Leer rasgos muestra qué ideas están activas —por ejemplo, ligadas al engaño o a código inseguro— y el direccionamiento prueba si causan la conducta.",
          "Este campo es la <b>interpretabilidad</b>. Es joven: los diccionarios actuales solo explican una parte de lo que hace un modelo."
        ],
        "takeaway": "Los rasgos dejan leer ideas en el modelo y probarlas subiéndolas o bajándolas.",
        "metrics": [
          {
            "label": "Leer",
            "value": "qué ideas"
          },
          {
            "label": "Dirigir",
            "value": "probar causa"
          }
        ],
        "flows": [
          "leer",
          "nombrar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué usan los investigadores un autoencoder disperso en vez de leer directamente los 4.096 números?",
        "options": [
          "Los números están cifrados",
          "Cada número mezcla muchas ideas; el autoencoder encuentra direcciones que corresponden a una sola idea",
          "Hace que el modelo corra más rápido",
          "Elimina la necesidad de entrenar"
        ],
        "why": "Las neuronas individuales son polisemánticas. Reescribir el vector como pocos rasgos del diccionario da unidades que se activan por un concepto reconocible."
      },
      {
        "q": "Un equipo encuentra un rasgo de \"idioma francés\" y lo sube. ¿Qué espera que pase?",
        "options": [
          "Nada: los rasgos solo describen, no cambian la conducta",
          "El modelo tiende a escribir en francés o sobre Francia",
          "El modelo olvida el inglés para siempre"
        ],
        "why": "Sumar la dirección de un rasgo a las activaciones empuja al modelo hacia esa idea mientras el direccionamiento está activo; los pesos no cambian."
      }
    ]
  },
  "images-as-patches": {
    "title": "Las imágenes también son tokens",
    "summary": "Ana envía una foto de 224 × 224: se convierte en 196 tokens de parches que el mismo transformer lee junto a su pregunta.",
    "nodes": {
      "photo": {
        "label": "Foto de Ana",
        "sub": "224 × 224 píxeles",
        "tag": "imagen"
      },
      "q": {
        "label": "Pregunta",
        "sub": "\"¿Qué ciudad es esta?\"",
        "tag": "texto"
      },
      "patches": {
        "label": "Parches",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Codif. visión",
        "sub": "un ViT, a menudo CLIP"
      },
      "proj": {
        "label": "Proyector",
        "sub": "→ 4.096 números c/u"
      },
      "llm": {
        "label": "Modelo 7B",
        "sub": "el mismo transformer"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "corte 16 × 16",
      "pa-e": "196 parches",
      "q-l": "tokens texto"
    },
    "steps": [
      {
        "title": "Una foto y una pregunta",
        "text": [
          "Ana envía la foto de una torre alta de hierro y pregunta: \"¿Qué ciudad es esta?\" El modelo 7B solo lee vectores de token de 4.096 números.",
          "Un modelo que acepta imágenes (o audio) además de texto es <b>multimodal</b>. El truco es hacer que la imagen parezca tokens."
        ],
        "metrics": [
          {
            "label": "Imagen",
            "value": "224 × 224 px"
          },
          {
            "label": "El modelo lee",
            "value": "solo tokens"
          }
        ],
        "flows": [
          "¿Qué ciudad…"
        ]
      },
      {
        "title": "Corta la imagen en cuadrados",
        "text": [
          "Corta la foto en cuadrados de 16 × 16 píxeles. 224 ÷ 16 = 14, así que tienes una cuadrícula de 14 × 14: 196 cuadrados.",
          "Cada cuadrado es un <b>parche</b>: 16 × 16 píxeles × 3 colores = 768 números. Los parches cumplen el papel de las palabras en el texto."
        ],
        "metrics": [
          {
            "label": "Cuadrícula",
            "value": "14 × 14"
          },
          {
            "label": "Parches",
            "value": "196"
          },
          {
            "label": "Números c/u",
            "value": "768"
          }
        ],
        "flows": [
          "196 parches"
        ]
      },
      {
        "title": "Convierte cada parche en un vector",
        "text": [
          "Un <b>codificador de visión</b>, un transformer para imágenes (ViT), lee los 196 parches y da a cada uno un vector que conoce a sus vecinos.",
          "Suele entrenarse con CLIP, emparejando millones de imágenes con sus descripciones, así que sus vectores ya cargan significado como \"torre de hierro\"."
        ],
        "subs": {
          "patches": "196 vectores parche"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Dales el tamaño de vectores de palabra",
        "text": [
          "Un pequeño <b>proyector</b> lleva cada vector de parche a 4.096 números, justo el tamaño de los embeddings de palabras del modelo 7B.",
          "Para el modelo de lenguaje, estos 196 vectores ahora se ven como 196 tokens más."
        ],
        "metrics": [
          {
            "label": "Tokens imagen",
            "value": "196"
          },
          {
            "label": "Tamaño c/u",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vectores",
          "196 × 4.096"
        ]
      },
      {
        "title": "Una secuencia, un transformer",
        "text": [
          "Los 196 tokens de imagen y los tokens de texto de la pregunta forman <b>una secuencia</b>. La atención deja que \"ciudad\" mire los parches de la torre y el modelo escribe \" Paris\".",
          "Más sobre modelos visión-lenguaje: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">modelos multimodales en el curso FDE</a>."
        ],
        "takeaway": "Cortar, codificar, proyectar: una imagen se vuelve tokens que el mismo transformer lee.",
        "metrics": [
          {
            "label": "Secuencia",
            "value": "196 img + texto"
          },
          {
            "label": "Respuesta",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "imagen",
          "texto",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo corta imágenes en parches de 16 × 16. ¿En cuántos tokens de imagen se convierte una foto de 336 × 336?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 parches por lado, y 21 × 21 = 441 tokens de imagen."
      },
      {
        "q": "¿Por qué hace falta el proyector entre el codificador de visión y el modelo de lenguaje?",
        "options": [
          "Para comprimir la imagen en un solo token",
          "Para llevar cada vector de parche al tamaño y espacio de los vectores de token del modelo de lenguaje",
          "Para traducir la imagen a palabras en inglés"
        ],
        "why": "El modelo de lenguaje solo acepta vectores con la forma de sus propios embeddings (aquí 4.096 números); el proyector aprende esa correspondencia."
      }
    ]
  }
});
