// Português (Brasil): lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Entrevista: \"Como o ChatGPT foi feito?\"",
    "summary": "Um entrevistador pergunta como se constrói um modelo de chat; você responde em sete etapas, do texto da web aos tokens servidos, citando uma armadilha comum em cada uma.",
    "nodes": {
      "int": {
        "label": "Entrevistador",
        "sub": "faz a pergunta"
      },
      "data": {
        "label": "Dados da web",
        "sub": "coleta e limpeza"
      },
      "pre": {
        "label": "Pré-treinamento",
        "sub": "loss de próximo token"
      },
      "sft": {
        "label": "Chat SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Preferências",
        "sub": "RLHF ou DPO"
      },
      "rl": {
        "label": "RL de raciocínio",
        "sub": "checar respostas"
      },
      "eval": {
        "label": "Avaliação",
        "sub": "testes e votos"
      },
      "serve": {
        "label": "Serving",
        "sub": "token por token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Responda em etapas",
        "text": [
          "O entrevistador quer a história inteira, do texto bruto à resposta na tela. Não comece pelas contas da attention.",
          "Dê uma <b>resposta em etapas</b>: cite as sete etapas primeiro e depois passe por cada uma com um número e uma armadilha. Isso mostra que você enxerga o sistema inteiro."
        ],
        "metrics": [
          {
            "label": "Etapas",
            "value": "7"
          },
          {
            "label": "Por etapa",
            "value": "1 número, 1 armadilha"
          }
        ],
        "callout": "Me explique como o ChatGPT foi construído."
      },
      {
        "title": "1–2. Dados e pré-treinamento",
        "text": [
          "Colete a web, filtre e dedupliche (o Llama 3 usou ~15 trilhões de tokens), depois treine em milhares de GPUs por semanas para prever o próximo token.",
          "O resultado é um <b>modelo base</b>. Armadilha: ele ainda não é um chatbot; só continua texto."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "≈ 15T"
          },
          {
            "label": "Computação",
            "value": "milhares de GPUs"
          }
        ],
        "flows": [
          "15T tokens"
        ],
        "callout": "Armadilha: modelo base continua texto; não responde."
      },
      {
        "title": "3. Ensine o formato de chat",
        "text": [
          "Envolva conversas humanas e sintéticas num chat template e faça fine-tuning, avaliando só os tokens do assistente. Isso é <b>fine-tuning supervisionado</b> (SFT).",
          "Armadilha: treine forte demais em dados estreitos e o modelo esquece habilidades gerais."
        ],
        "metrics": [
          {
            "label": "Loss em",
            "value": "tokens da resposta"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Armadilha: dados estreitos → esquecimento catastrófico."
      },
      {
        "title": "4. Aprenda o que as pessoas preferem",
        "text": [
          "Anotadores como o Ben ranqueiam pares de respostas; RLHF (reward model + RL) ou DPO empurram o modelo para as preferidas. Isso é <b>ajuste por preferência</b>.",
          "Armadilha: o modelo aprende também os vieses dos avaliadores, como concordar com o usuário."
        ],
        "metrics": [
          {
            "label": "Escolhida",
            "value": "0,8"
          },
          {
            "label": "Rejeitada",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Armadilha: premiar concordância → bajulação."
      },
      {
        "title": "5. Premie raciocínio que passa no teste",
        "text": [
          "Para matemática e código, amostre 8 respostas, confira quais acertam e recompense as acima da média (GRPO). Isso é <b>RL de raciocínio</b>; modelos aprendem a pensar antes de responder.",
          "Armadilha: pensar custa tokens e tempo, e perguntas fáceis não ganham nada."
        ],
        "metrics": [
          {
            "label": "Amostras",
            "value": "8"
          },
          {
            "label": "Certas",
            "value": "3"
          }
        ],
        "flows": [
          "3 de 8 certas"
        ],
        "callout": "Armadilha: pensar longo em pergunta fácil desperdiça dinheiro."
      },
      {
        "title": "6. Meça de forma honesta",
        "text": [
          "Rode benchmarks em questões reservadas e <b>votos em par</b> às cegas (uma arena) para saber como pessoas avaliam as respostas.",
          "Armadilha: uma prova vazada infla as notas, como 90% num conjunto público contra 60% numa reescrita nova."
        ],
        "metrics": [
          {
            "label": "Conjunto vazado",
            "value": "90%"
          },
          {
            "label": "Conjunto novo",
            "value": "60%"
          }
        ],
        "flows": [
          "testar"
        ],
        "callout": "Armadilha: contaminação: 90% vazado vs 60% novo."
      },
      {
        "title": "7. Sirva, um token por vez",
        "text": [
          "Cada resposta: tokenizar, rodar 32 camadas, pontuar 32.000 tokens, escolher um, anexar, repetir. Isso é <b>inferência</b>, e cada token lê todos os pesos.",
          "Armadilha: memória, não conta, define a velocidade (~4,2 ms por token para 14 GB numa H100); batching, quantização e rascunhos ajudam."
        ],
        "takeaway": "Dados → pré-treino → SFT → preferências → RL de raciocínio → eval → serving, com uma armadilha cada.",
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Etapas",
            "value": "7 de 7"
          }
        ],
        "flows": [
          "publicar"
        ],
        "callout": "Armadilha: decode é limitado por memória, não por conta."
      }
    ],
    "quiz": [
      {
        "q": "O entrevistador pergunta: \"Depois do pré-treinamento, por que você não pode lançar o modelo como chatbot?\"",
        "options": [
          "Ele ainda não viu tokens suficientes",
          "Ele só continua texto; ainda precisa aprender o formato de chat e como são boas respostas",
          "Ele não roda em GPUs até ser quantizado",
          "Ele ainda não tem vocabulário"
        ],
        "why": "O pré-treinamento dá conhecimento e fluência. O SFT ensina o formato de turnos, e o ajuste por preferência ensina quais respostas as pessoas querem."
      },
      {
        "q": "Usuários relatam que o modelo abandona respostas certas quando é contestado. Qual etapa você olha primeiro?",
        "options": [
          "Limpeza de dados da web",
          "Ajuste por preferência",
          "Quantização",
          "Tokenização"
        ],
        "why": "A bajulação vem de recompensar o que os avaliadores preferem; concordar costuma vencer, então a recompensa e os dados dela são o primeiro lugar para corrigir."
      }
    ]
  }
});
