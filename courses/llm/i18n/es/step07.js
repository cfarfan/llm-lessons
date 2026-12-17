// Español: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "El fine-tuning solo califica la respuesta",
    "summary": "El supervised fine-tuning usa la misma pérdida del siguiente token que el pre-training, pero en un chat con plantilla los 12 tokens del prompt se enmascaran y solo se califican los 8 de la respuesta.",
    "nodes": {
      "ex": {
        "label": "Un chat ejemplo",
        "sub": "20 tokens"
      },
      "prompt": {
        "label": "Tokens prompt",
        "sub": "plantilla + pregunta"
      },
      "ans": {
        "label": "Tokens resp.",
        "sub": "respuesta + fin"
      },
      "loss": {
        "label": "Pérdida",
        "sub": "sig. token, −ln p"
      }
    },
    "edges": {
      "e-l": "los 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "ignorados",
      "a-l": "calificados"
    },
    "steps": [
      {
        "title": "Misma pérdida, nuevos datos",
        "text": [
          "El <b>supervised fine-tuning</b> (SFT) entrena el modelo preentrenado con ejemplos de chat como los del paso anterior. El objetivo no cambia: predecir cada siguiente token, pérdida −ln p.",
          "Un ejemplo: la pregunta de Ana y su respuesta dentro del chat template, 20 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "20"
          },
          {
            "label": "Objetivo",
            "value": "siguiente token"
          }
        ],
        "flows": [
          "20 tokens"
        ]
      },
      {
        "title": "Dos clases de tokens",
        "text": [
          "Contando de forma simple (sin saltos de línea), 12 tokens son el prompt: tokens especiales más \"What is the capital of France?\". 8 son los <b>tokens del asistente</b>: \"The capital of France is Paris.\" más el token de fin de turno.",
          "Solo uno de estos dos grupos es lo que el modelo debe aprender a escribir."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Respuesta",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 respuesta"
        ]
      },
      {
        "title": "Enmascara el prompt",
        "text": [
          "Las posiciones del prompt llevan una <b>máscara de pérdida</b>: su etiqueta se pone en −100, que la pérdida de PyTorch ignora. El modelo las sigue leyendo como contexto, pero nunca se le califica por ellas."
        ],
        "subs": {
          "prompt": "se lee, sin nota"
        },
        "flows": [
          "ignorado"
        ],
        "callout": "labels: −100 × 12"
      },
      {
        "title": "Califica la respuesta, incluido el fin",
        "text": [
          "La pérdida se promedia solo sobre los 8 tokens de la respuesta: cuentan 8 de las 20 posiciones. El último es el token de fin de turno, así que el modelo también <b>aprende a parar</b>."
        ],
        "subs": {
          "loss": "media de 8 tokens"
        },
        "metrics": [
          {
            "label": "Calificados",
            "value": "8 de 20"
          },
          {
            "label": "Parte",
            "value": "40%"
          }
        ],
        "flows": [
          "8 calificados"
        ]
      },
      {
        "title": "¿Por qué no calificar también la pregunta?",
        "text": [
          "Calificar el prompt gastaría entrenamiento en <b>imitar al usuario</b>: adivinar qué pregunta la gente, no cómo responder. Con la máscara, todo el gradiente va a la conducta del asistente.",
          "Misma pérdida del siguiente token que en pre-training; solo cambiaron las posiciones calificadas."
        ],
        "takeaway": "SFT = pérdida del siguiente token en chats, con el prompt enmascarado para aprender solo la respuesta.",
        "flows": [
          "respuesta"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un chat de entrenamiento tiene 300 tokens de prompt y 50 de respuesta. Con el prompt enmascarado, ¿cuántas posiciones suman a la pérdida?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Solo se califican los tokens del asistente. Los 300 tokens del prompt se leen como contexto, pero sus etiquetas se ignoran."
      },
      {
        "q": "Tu pipeline de datos enmascara por error el token de fin de turno junto con el prompt. ¿Qué verás probablemente?",
        "options": [
          "Respuestas que no paran y siguen de largo",
          "Respuestas más cortas",
          "Ningún cambio"
        ],
        "why": "El modelo solo aprende a emitir el token de fin si esa posición se califica. Enmascarado, nunca aprende cuándo parar."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Aprende un poco, olvida mucho",
    "summary": "El laboratorio hace fine-tuning fuerte en contratos legales: sube en derecho, se desploma en código. Una tasa de aprendizaje baja, datos generales mezclados y adaptadores LoRA conservan ambos.",
    "nodes": {
      "base": {
        "label": "Modelo de chat",
        "sub": "ley 55% · código 60%"
      },
      "legal": {
        "label": "Datos legales",
        "sub": "50.000 contratos"
      },
      "ft": {
        "label": "Fine-tuning",
        "sub": "LR alto · 3 épocas"
      },
      "out": {
        "label": "Modelo legal",
        "sub": "aún sin entrenar"
      },
      "mix": {
        "label": "Datos generales",
        "sub": "20% de cada lote"
      },
      "lora": {
        "label": "Adaptadores LoRA",
        "sub": "chicos, entrenables"
      }
    },
    "edges": {
      "b-f": "pesos",
      "l-f": "contratos",
      "m-f": "código, chat",
      "a-o": "añadidos"
    },
    "steps": [
      {
        "title": "Un bufete quiere un experto legal",
        "text": [
          "El laboratorio hace fine-tuning a su modelo de chat con 50.000 contratos para un bufete. Antes de entrenar, saca 55% en un test legal y 60% en uno de código (notas ilustrativas).",
          "Esto es <b>fine-tuning de dominio</b>: más entrenamiento, sobre un tipo estrecho de texto."
        ],
        "metrics": [
          {
            "label": "Derecho",
            "value": "55%"
          },
          {
            "label": "Código",
            "value": "60%"
          }
        ],
        "flows": [
          "7B pesos",
          "contratos"
        ]
      },
      {
        "title": "Sube derecho, desaparece código",
        "text": [
          "Entrenado fuerte (tasa de aprendizaje alta, 3 pasadas solo sobre texto legal), derecho sube a 80%. Código cae a 25%.",
          "Perder habilidades antiguas al aprender una nueva y estrecha es el <b>olvido catastrófico</b>."
        ],
        "subs": {
          "out": "ley 80% · código 25%"
        },
        "metrics": [
          {
            "label": "Derecho",
            "value": "55% → 80%"
          },
          {
            "label": "Código",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "pesos nuevos"
        ]
      },
      {
        "title": "Cada habilidad vive en los mismos pesos",
        "text": [
          "No existe una \"parte de código\" separada. Todas las habilidades se reparten en los mismos 7.000 millones de <b>pesos compartidos</b>. Los gradientes de contratos solo tiran hacia contratos y nada tira de vuelta hacia el código."
        ],
        "flows": [
          "solo ley",
          "código borrado"
        ]
      },
      {
        "title": "Solución 1 y 2: pasos suaves, datos mezclados",
        "text": [
          "Entrena otra vez con una tasa de aprendizaje 10× menor y una sola pasada, y llena un 20% de cada lote con datos generales, código incluido. Mezclar datos antiguos de vuelta se llama <b>replay</b>.",
          "Ahora derecho llega a 77% y código aguanta en 52%."
        ],
        "subs": {
          "ft": "LR bajo · 1 época",
          "out": "ley 77% · código 52%"
        },
        "metrics": [
          {
            "label": "Derecho",
            "value": "77%"
          },
          {
            "label": "Código",
            "value": "52%"
          }
        ],
        "flows": [
          "80% ley",
          "20% general",
          "equilibrado"
        ]
      },
      {
        "title": "Solución 3: congela la base, entrena un adaptador",
        "text": [
          "<b>LoRA</b> congela todos los pesos originales y entrena dos matrices delgadas junto a cada matriz grande. Con rango 16, una matriz de 4.096 × 4.096 (16,8 M de pesos) añade 2 × 4.096 × 16 = 131.072 nuevos: un 0,8%.",
          "Código se mantiene en 59%; el curso de FDE muestra <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA en una sola GPU</a>."
        ],
        "takeaway": "Entrena suave, mezcla datos generales o entrena solo un adaptador: nueva habilidad sin perder las viejas.",
        "subs": {
          "base": "congelado",
          "out": "ley 76% · código 59%"
        },
        "metrics": [
          {
            "label": "Entrenables",
            "value": "0,8%"
          },
          {
            "label": "Derecho",
            "value": "76%"
          },
          {
            "label": "Código",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% pesos"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tras hacer fine-tuning a un bot de soporte con 20.000 de tus tickets, ya no sabe escribir SQL sencillo que antes resolvía. ¿Qué pasó?",
        "options": [
          "Alucinación",
          "Olvido catastrófico",
          "Se desbordó la ventana de contexto",
          "Cambió la tokenización"
        ],
        "why": "El entrenamiento estrecho movió los pesos compartidos lejos de habilidades que los tickets nunca ejercitaron. Mezclar datos generales o usar LoRA lo evita."
      },
      {
        "q": "¿Qué cambio protege mejor las habilidades generales al añadir una especialidad legal?",
        "options": [
          "Subir la tasa de aprendizaje para terminar antes",
          "Entrenar más épocas con los datos legales",
          "Entrenar un adaptador LoRA y mezclar algo de datos generales en cada lote"
        ],
        "why": "LoRA deja intactos los pesos base, y los datos generales en replay siguen tirando del modelo hacia sus habilidades previas."
      }
    ]
  }
});
