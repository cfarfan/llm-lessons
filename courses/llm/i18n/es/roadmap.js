// Español: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Inicio",
      "phase": "Inicio",
      "intro": [
        "Un LLM lee tus palabras como números, las pasa por una pila de capas y elige un siguiente token. Luego lo vuelve a hacer.",
        "• Todo lo demás en este curso es una parte de ese bucle, o cómo se aprendieron sus números.",
        "• No necesitas más matemáticas que multiplicar y sumar."
      ]
    },
    "step-1": {
      "title": "Redes neuronales",
      "phase": "La máquina",
      "intro": [
        "Una red neuronal es una función grande hecha de piezas simples: multiplicar, sumar, doblar. El entrenamiento ajusta sus números hasta que sus respuestas mejoran.",
        "• La pérdida dice qué tan equivocada está la respuesta; el gradiente dice en qué dirección mover cada número.",
        "• La retropropagación calcula esa dirección para miles de millones de números a la vez."
      ]
    },
    "step-2": {
      "title": "Palabras como números",
      "phase": "La máquina",
      "intro": [
        "Un modelo no puede leer letras. El texto se corta en tokens, cada token se convierte en un id y cada id en una larga lista de números.",
        "• Las palabras que se usan de forma parecida terminan con vectores parecidos.",
        "• Los modelos antiguos leían un token a la vez y olvidaban el inicio de las frases largas."
      ]
    },
    "step-3": {
      "title": "Atención",
      "phase": "La máquina",
      "intro": [
        "La atención permite que cada token mire hacia atrás a los tokens anteriores y traiga lo que necesita, todo a la vez en lugar de uno por uno.",
        "• Cada token hace una pregunta (query) y cada token anterior ofrece una etiqueta (key) y un contenido (value).",
        "• Múltiples cabezas buscan cosas distintas al mismo tiempo."
      ]
    },
    "step-4": {
      "title": "El transformer",
      "phase": "La máquina",
      "intro": [
        "Un transformer apila el mismo bloque docenas de veces: atención, luego una pequeña red por token, y cada uno suma su resultado a un flujo continuo.",
        "• Las posiciones se mezclan para que el orden de las palabras importe.",
        "• Arriba, los puntajes de cada token del vocabulario eligen el siguiente."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Cómo se construye",
      "intro": [
        "El pre-training muestra al modelo billones de tokens de texto y le pide una sola cosa una y otra vez: adivinar el siguiente token.",
        "• Los datos se filtran y deduplican primero; la calidad importa tanto como el tamaño.",
        "• El trabajo se reparte entre miles de GPUs durante semanas."
      ]
    },
    "step-6": {
      "title": "Datos de chat",
      "phase": "Cómo se construye",
      "intro": [
        "Un modelo preentrenado continúa texto; no responde. Para hacer un asistente, primero necesitas ejemplos de conversaciones.",
        "• Tokens especiales marcan quién está hablando.",
        "• Muchos ejemplos ahora los escriben otros modelos y luego se filtran."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Cómo se construye",
      "intro": [
        "El supervised fine-tuning entrena al modelo con esas conversaciones para que aprenda la forma de una buena respuesta.",
        "• Solo se califican los tokens de la respuesta, no la pregunta.",
        "• Si entrenas demasiado con un conjunto estrecho, olvida lo que ya sabía."
      ]
    },
    "step-8": {
      "title": "Alineación",
      "phase": "Cómo se construye",
      "intro": [
        "Es más fácil para las personas ordenar dos respuestas que escribir una perfecta. El entrenamiento por preferencias convierte esos rankings en un mejor modelo.",
        "• RLHF entrena primero un reward model; DPO aprende directamente de los pares.",
        "• Con una respuesta verificable, el aprendizaje por refuerzo puede enseñar a razonar."
      ]
    },
    "step-9": {
      "title": "Razonamiento",
      "phase": "Cómo se construye",
      "intro": [
        "Los modelos de razonamiento escriben una cadena de pensamiento larga antes de responder. Esos tokens son memoria de trabajo, y más tokens pueden dar mejores respuestas.",
        "• Pensar cuesta tiempo y tokens al responder.",
        "• Algunos problemas ganan mucho con esto; los simples, no."
      ]
    },
    "step-10": {
      "title": "Evaluación",
      "phase": "Cómo se construye",
      "intro": [
        "¿Qué tan bueno es un modelo? Los benchmarks, la perplexity y los votos humanos responden versiones distintas de esa pregunta.",
        "• Un modelo que vio el examen durante el entrenamiento saca una nota demasiado alta.",
        "• Los votos cara a cara ordenan chatbots igual que el ajedrez ordena jugadores."
      ]
    },
    "step-11": {
      "title": "Inferencia",
      "phase": "Cómo se ejecuta",
      "intro": [
        "Ejecutar un modelo significa mover todos sus números por memoria en cada token. La memoria, no las matemáticas, suele ser el límite.",
        "• Menos bits por número encogen el modelo con poca pérdida.",
        "• Un modelo pequeño puede redactar borradores de tokens para que el grande los verifique."
      ]
    },
    "step-12": {
      "title": "Por qué falla",
      "phase": "Cómo se ejecuta",
      "intro": [
        "Muchos errores raros vienen de cómo se construyó el modelo: ve tokens, no letras; aprendió hasta una fecha; fue premiado por agradar a la gente.",
        "• Conocer la causa te dice cómo rodear el problema."
      ]
    },
    "step-13": {
      "title": "Mirar por dentro",
      "phase": "Cómo se ejecuta",
      "intro": [
        "Ahora los investigadores encuentran direcciones dentro del modelo que representan ideas, y los modelos pueden leer imágenes convirtiéndolas también en tokens.",
        "• Subir o bajar una dirección cambia lo que dice el modelo."
      ]
    },
    "step-14": {
      "title": "Entrevista",
      "phase": "Cómo se ejecuta",
      "intro": [
        "Únelo todo: explica cómo se construye un modelo de chat y cómo responde, desde texto crudo de la web hasta el token en tu pantalla."
      ]
    }
  }
});
