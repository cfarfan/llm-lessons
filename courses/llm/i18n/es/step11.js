// Español: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Matemática de memoria: por qué espera la GPU",
    "summary": "Ana chatea con un modelo 7B en una H100: cada token lee los 14 GB de pesos desde memoria, así que un usuario obtiene como mucho ~240 tokens/s, y agrupar usuarios comparte esa lectura.",
    "nodes": {
      "hbm": {
        "label": "Memoria GPU",
        "sub": "80 GB · 14 GB de pesos",
        "tag": "HBM"
      },
      "cores": {
        "label": "Núcleos GPU",
        "sub": "calculan"
      },
      "ana": {
        "label": "Ana",
        "sub": "espera cada token"
      },
      "others": {
        "label": "15 usuarios más",
        "sub": "chateando a la vez"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 tokens"
    },
    "steps": [
      {
        "title": "El modelo vive en la memoria de la GPU",
        "text": [
          "Ana chatea con el modelo 7B en una H100. Sus 7 mil millones de pesos, de 2 bytes cada uno, ocupan 14 GB de los 80 GB de la GPU.",
          "Esa memoria rápida pegada al chip es <b>HBM</b> (memoria de alto ancho de banda). Los núcleos solo calculan sobre lo que ella les envía."
        ],
        "metrics": [
          {
            "label": "Pesos",
            "value": "14 GB"
          },
          {
            "label": "Memoria GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Cada token lee todos los pesos",
        "text": [
          "Para producir un token corren las 32 capas, así que los 14 GB completos de pesos deben viajar una vez a los núcleos.",
          "El <b>ancho de banda de memoria</b> de la H100 es 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms, solo por mover los números."
        ],
        "metrics": [
          {
            "label": "Ancho banda",
            "value": "3,35 TB/s"
          },
          {
            "label": "Tiempo lectura",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "El cálculo es la parte rápida",
        "text": [
          "La aritmética son unas 2 operaciones por peso: 14 mil millones por token. A unos 1.000 billones de operaciones por segundo, eso toma cerca de 0,014 ms.",
          "Así que los núcleos pasan más del 99% del tiempo ociosos esperando datos. Generar está <b>limitado por memoria</b>."
        ],
        "takeaway": "Para un usuario, mover los pesos cuesta ~300× más tiempo que el cálculo.",
        "subs": {
          "cores": "esperando"
        },
        "metrics": [
          {
            "label": "Cálculo",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Memoria",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "aún cargando…"
        ]
      },
      {
        "title": "Un límite de velocidad para un usuario",
        "text": [
          "Un token cada 4,2 ms significa como máximo unos 240 tokens por segundo para Ana, sin importar qué tan rápidos sean los núcleos.",
          "Esta fase token a token es el <b>decode</b>. Los servidores reales quedan por debajo del límite, pero el techo lo marca ancho de banda ÷ tamaño del modelo."
        ],
        "subs": {
          "cores": "calculan",
          "ana": "≤ 240 tokens/s"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Vel. máx.",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "El batching comparte la lectura",
        "text": [
          "Atiende a 16 usuarios juntos: los pesos se leen una vez y se usan para 16 tokens. El cálculo sube a unos 0,22 ms, aún muy por debajo de 4,2 ms.",
          "Con <b>batching</b>, cada usuario mantiene ~240 tokens/s y la GPU produce unos 3.800 tokens/s en total. Ver <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache y continuous batching</a>."
        ],
        "takeaway": "Una lectura de pesos, muchos tokens: por eso los servidores usan batching.",
        "subs": {
          "cores": "ocupados con 16"
        },
        "metrics": [
          {
            "label": "Usuarios",
            "value": "16"
          },
          {
            "label": "Total",
            "value": "≈ 3.800 tok/s"
          }
        ],
        "flows": [
          "14 GB, una vez",
          "1 token",
          "15 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El mismo modelo 7B se reduce a 4 bits por peso (3,5 GB) en la misma H100. ¿Cuánto tarda más o menos un token para un solo usuario?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Tiempo de decode ≈ bytes leídos ÷ ancho de banda: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, es decir, hasta ~950 tokens/s."
      },
      {
        "q": "Un equipo compra una GPU con el doble de cómputo pero el mismo ancho de banda de memoria. ¿Qué pasa con los tokens por segundo de un usuario?",
        "options": [
          "Se duplican aproximadamente",
          "Apenas cambian",
          "Se reducen a la mitad"
        ],
        "why": "El decode para un usuario está limitado por memoria: los núcleos ya esperan los pesos, así que calcular más rápido no ayuda."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Menos bits por peso",
    "summary": "Una fila de pesos del modelo 7B se redondea a 8 y luego a 4 bits: el modelo baja de 14 GB a 7 GB y a 3,5 GB, hasta que un peso atípico arruina el redondeo.",
    "nodes": {
      "row": {
        "label": "Pesos de 16 bits",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Escala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Enteros 8 bits",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Reconstruidos",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Enteros 4 bits",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Arreglos",
        "sub": "grupos chicos · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ escala",
      "s-8": "redondea",
      "8-r": "× escala",
      "s-4": "redondea",
      "4-r": "× escala"
    },
    "steps": [
      {
        "title": "Hoy cada peso usa 16 bits",
        "text": [
          "Aquí hay 4 de los 7 mil millones de pesos del modelo 7B. Cada uno se guarda en 16 bits (2 bytes), así que el modelo ocupa 14 GB.",
          "Los bits por peso son su <b>precisión</b>. Menos bits: archivo más chico y menos bytes que leer por token."
        ],
        "metrics": [
          {
            "label": "Bits por peso",
            "value": "16"
          },
          {
            "label": "Tamaño",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Pásalos a niveles de 8 bits",
        "text": [
          "8 bits dan 256 niveles; usamos de −127 a 127. Elige una <b>escala</b> para que el peso mayor caiga en 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Divide cada peso por la escala y redondea: 16, −69, 127, −8. Guarda esos enteros más esa única escala."
        ],
        "metrics": [
          {
            "label": "Niveles",
            "value": "256"
          },
          {
            "label": "Escala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Multiplica de vuelta al calcular",
        "text": [
          "Al ejecutar, multiplica cada entero por la escala para <b>descuantizar</b>: 0,123, −0,532, 0,980, −0,062. Cada error es menor a 0,004.",
          "El modelo ahora ocupa 7 GB y responde casi igual que antes."
        ],
        "metrics": [
          {
            "label": "Error máx.",
            "value": "< 0,004"
          },
          {
            "label": "Tamaño",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Baja a 4 bits",
        "text": [
          "<b>4 bits</b> solo tienen 16 niveles (−8 a 7). Escala = 0,98 ÷ 7 = 0,14, y la fila pasa a 1, −4, 7, 0.",
          "Reconstruida: 0,14, −0,56, 0,98, 0. Los errores suben a 0,06, pero el modelo ocupa 3,5 GB y suele perder poca calidad."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Niveles",
            "value": "16"
          },
          {
            "label": "Error máx.",
            "value": "0,06"
          },
          {
            "label": "Tamaño",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, redond.",
          "× 0,14"
        ]
      },
      {
        "title": "Un valor atípico arruina la fila",
        "text": [
          "Ahora supón que el tercer peso es 9,8, diez veces más grande. Los modelos reales tienen algunos <b>valores atípicos</b> así, y sí importan.",
          "La escala salta a 9,8 ÷ 7 = 1,4, y 0,12, −0,53 y −0,06 se redondean a 0. Tres pesos simplemente desaparecen."
        ],
        "takeaway": "Un solo peso grande fija la escala y los pequeños se redondean a cero.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Escala",
            "value": "1,4"
          },
          {
            "label": "Pesos perdidos",
            "value": "3 de 4"
          }
        ],
        "flows": [
          "¡9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Cómo manejar los valores atípicos",
        "text": [
          "Soluciones: dar a cada grupo pequeño de pesos (digamos 128) su propia escala, para que un valor atípico solo afecte a su grupo.",
          "Métodos como <b>GPTQ</b> y AWQ van más allá: protegen los pesos más importantes y corrigen errores de redondeo sobre la marcha. Así funcionan los formatos de 4 bits de llama.cpp."
        ],
        "takeaway": "La mitad de bits: la mitad de memoria y la mitad de tiempo de lectura por token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "una cada 128 pesos",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16 bits",
            "value": "14 GB"
          },
          {
            "label": "8 bits",
            "value": "7 GB"
          },
          {
            "label": "4 bits",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "escala grupo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo 13B se guarda en 16 bits. ¿Cuánta memoria necesitan aproximadamente sus pesos en 4 bits?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 mil millones × 0,5 bytes = 6,5 GB. En 16 bits serían 26 GB; en 8 bits, 13 GB."
      },
      {
        "q": "Un grupo de pesos se cuantiza a 4 bits y casi todos quedan en 0. ¿Cuál es la causa más probable?",
        "options": [
          "Los pesos ya eran cero",
          "Un peso muy grande fijó la escala y los pequeños se redondearon a cero",
          "4 bits solo pueden guardar cero y uno"
        ],
        "why": "La escala sigue al mayor valor absoluto. Un valor atípico hace los pasos tan grandes que los pesos comunes desaparecen; grupos chicos o métodos conscientes de atípicos lo arreglan."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Un modelo chico borrador, el grande revisa",
    "summary": "Un modelo borrador diminuto adivina 4 tokens de la respuesta de Ana; el 7B revisa los 4 en una sola pasada, acepta 3 y corrige el 4.º: 4 tokens en 5,4 ms en vez de 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Modelo borrador",
        "sub": "0,5B · 0,3 ms por token"
      },
      "big": {
        "label": "Modelo 7B",
        "sub": "14 GB · 4,2 ms por pasada"
      },
      "guess": {
        "label": "Borrador",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Revisión",
        "sub": "1 pasada, 4 posiciones"
      },
      "out": {
        "label": "Resp. de Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "los 4 juntos",
      "b-c": "compara",
      "c-o": "acepta"
    },
    "steps": [
      {
        "title": "Una pasada lenta por token",
        "text": [
          "El modelo 7B está escribiendo la respuesta de Ana. Cada pasada lee los 14 GB de pesos y da un token: unos 4,2 ms.",
          "Este bucle uno tras otro es <b>decodificación autorregresiva</b>. Cuatro tokens toman 4 pasadas: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Por token",
            "value": "4,2 ms"
          },
          {
            "label": "4 tokens",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Un modelo diminuto se adelanta",
        "text": [
          "Un <b>modelo borrador</b>, aquí de 0,5B parámetros (1 GB), se adelanta y adivina los siguientes 4 tokens: \" Paris\", \".\", \" It\", \" has\".",
          "Es mucho menos listo, pero 14 veces más pequeño: 4 conjeturas toman unos 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Tiempo borrador",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "El modelo grande revisa los 4 a la vez",
        "text": [
          "El modelo 7B lee las 4 conjeturas en una sola pasada y calcula, en cada posición, qué token habría elegido él.",
          "Como el decode está limitado por memoria, revisar 4 posiciones cuesta casi los mismos 4,2 ms que generar 1. Esto es la <b>verificación</b>."
        ],
        "metrics": [
          {
            "label": "Pasadas 7B",
            "value": "1"
          },
          {
            "label": "Tiempo",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 tokens",
          "Paris . It is"
        ]
      },
      {
        "title": "Quédate con lo que ambos coinciden",
        "text": [
          "Ambos coinciden en \" Paris\", \".\" y \" It\". En la 4.ª posición el modelo 7B quiere \" is\", no \" has\".",
          "Conserva el <b>prefijo aceptado</b> (3 tokens), descarta \" has\" y añade \" is\" del 7B. Esa pasada dio 4 tokens."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Aceptados",
            "value": "3 de 4"
          },
          {
            "label": "Tokens ganados",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Misma respuesta, tres veces más rápido",
        "text": [
          "4 tokens tomaron 1,2 + 4,2 = 5,4 ms en vez de 16,8 ms, unas 3× más rápido. Cada token conservado lo eligió el 7B, así que el texto es idéntico al de sin borrador (con muestreo: la misma distribución).",
          "Esto es <b>decodificación especulativa</b>. Compensa cuando el borrador acierta bien; si falla, solo se pierde su pequeño costo."
        ],
        "takeaway": "Adivina barato, verifica en una pasada grande, quédate con el prefijo coincidente.",
        "metrics": [
          {
            "label": "Antes",
            "value": "16,8 ms"
          },
          {
            "label": "Después",
            "value": "5,4 ms"
          },
          {
            "label": "Aceleración",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "adivina",
          "revisa",
          "compara",
          "+4 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El modelo borrador falla casi siempre en el primer token. ¿Qué ocurre?",
        "options": [
          "La salida empeora, porque se cuelan tokens del borrador",
          "La salida queda igual, pero hay poca o ninguna aceleración",
          "Se salta el modelo grande para ahorrar tiempo"
        ],
        "why": "Solo se conservan tokens con los que el grande coincide, así que la calidad no cambia. Con pocos aciertos, cada pasada grande sigue dando cerca de un token, más el costo del borrador."
      },
      {
        "q": "¿Por qué puede el modelo 7B revisar 4 tokens del borrador casi por el precio de generar 1?",
        "options": [
          "Se salta la mitad de sus capas al revisar",
          "Una pasada está limitada por leer los pesos, y una lectura sirve para las 4 posiciones",
          "El modelo borrador hace la revisión",
          "Revisar usa una copia más chica de los pesos"
        ],
        "why": "El decode está limitado por memoria: cargar 14 GB domina el tiempo. Una vez cargados, calcular 4 posiciones en vez de 1 añade muy poco."
      }
    ]
  }
});
