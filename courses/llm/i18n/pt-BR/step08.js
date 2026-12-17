// Português (Brasil): lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: um reward model aprende seu gosto",
    "summary": "Ben compara duas respostas, um reward model aprende a dar 0,8 e 0,3 a elas, e o aprendizado por reforço empurra o modelo de chat para notas altas numa coleira ligada à sua versão anterior.",
    "nodes": {
      "pol": {
        "label": "Modelo de chat",
        "sub": "após o SFT"
      },
      "a": {
        "label": "Resposta A",
        "sub": "analogia clara"
      },
      "b": {
        "label": "Resposta B",
        "sub": "jargão denso"
      },
      "ben": {
        "label": "Ben",
        "sub": "compara"
      },
      "rm": {
        "label": "Reward model",
        "sub": "uma nota por resposta"
      },
      "ref": {
        "label": "Cópia congelada",
        "sub": "o modelo SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "recompensa",
      "f-p": "coleira KL"
    },
    "steps": [
      {
        "title": "Comparar é mais fácil do que escrever",
        "text": [
          "Ana pergunta: \"Explique um buraco negro para uma criança de 10 anos.\" O modelo com fine-tuning escreve duas respostas. Escrever a resposta perfeita é difícil; dizer qual das duas é melhor é rápido.",
          "Essa escolha é uma <b>preferência</b>."
        ],
        "flows": [
          "resposta A",
          "resposta B"
        ],
        "callout": "A: \"um ralo tão forte que até a luz cai\" · B: \"velocidade de escape excede c\""
      },
      {
        "title": "Ben escolhe a melhor",
        "text": [
          "Ben lê as duas e marca A como melhor que B. Um prompt com uma resposta escolhida e uma rejeitada é um <b>par de preferência</b>.",
          "Laboratórios coletam de centenas de milhares a milhões deles (o Llama 2 usou cerca de 1,4 milhão)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Um reward model aprende a dar nota",
        "text": [
          "Um <b>reward model</b>, um modelo de linguagem com um único número na saída, é treinado nos pares para que a resposta escolhida pontue mais que a rejeitada.",
          "Depois do treino ele dá 0,8 para A e 0,3 para B (notas ilustrativas), e consegue pontuar respostas que o Ben nunca viu."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Nota A",
            "value": "0,8"
          },
          {
            "label": "Nota B",
            "value": "0,3"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "O aprendizado por reforço persegue a nota",
        "text": [
          "Agora o modelo de chat responde a milhares de prompts novos. O reward model pontua cada resposta, e o <b>PPO</b>, um método de aprendizado por reforço, empurra o modelo na direção do que pontuou alto.",
          "Nenhum humano neste loop: milhões de notas, em horas."
        ],
        "metrics": [
          {
            "label": "Notas humanas necessárias",
            "value": "0"
          }
        ],
        "flows": [
          "nova resposta",
          "+0,8"
        ]
      },
      {
        "title": "Mantenha-o na coleira",
        "text": [
          "Perseguindo só a nota, o modelo acha truques que o reward model superestima, como respostas longas e bajuladoras. Para impedir isso, cada passo também paga uma <b>penalidade KL</b> por se afastar de uma cópia congelada do modelo SFT."
        ],
        "takeaway": "RLHF: pessoas ranqueiam, um reward model aprende o ranking, o RL o maximiza preso a uma coleira KL.",
        "flows": [
          "recompensa",
          "ficar perto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Por que treinar um reward model em vez de pedir que anotadores pontuem toda resposta durante o RL?",
        "options": [
          "Anotadores não conseguem comparar respostas",
          "O RL precisa de milhões de notas, muito mais do que pessoas conseguem dar a tempo",
          "O reward model é sempre mais preciso que pessoas"
        ],
        "why": "O reward model destila milhares de comparações humanas num avaliador que roda quantas vezes o RL precisar."
      },
      {
        "q": "Um time tira a penalidade KL para acelerar o treino. As recompensas sobem, mas as respostas ficam longas e melosas. O que é isso?",
        "options": [
          "Esquecimento catastrófico",
          "Reward hacking: explorar falhas no reward model",
          "Overfitting do tokenizer"
        ],
        "why": "O reward model é uma cópia imperfeita do gosto humano. Sem coleira para o modelo original, o RL deriva para o que quer que o engane."
      }
    ]
  },
  "dpo": {
    "title": "DPO: aprender direto dos pares",
    "summary": "Com o mesmo par que o Ben ranqueou, o DPO dispensa o reward model: sobe a probabilidade da resposta escolhida e baixa a da rejeitada, medidas contra uma cópia congelada.",
    "nodes": {
      "pair": {
        "label": "Par de preferência",
        "sub": "A escolhida · B rejeitada"
      },
      "pol": {
        "label": "Modelo de chat",
        "sub": "em treino"
      },
      "ref": {
        "label": "Referência",
        "sub": "cópia SFT congelada"
      },
      "a": {
        "label": "Escolhida A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Rejeitada B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "não precisa"
      }
    },
    "edges": {
      "m-a": "sobe",
      "m-b": "desce"
    },
    "steps": [
      {
        "title": "Pule o intermediário",
        "text": [
          "O RLHF treina um reward model e depois roda aprendizado por reforço contra ele. O <b>DPO</b> (Direct Preference Optimization) chega ao mesmo objetivo só com os pares de preferência, usando uma loss de treino comum."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "nenhum"
          },
          {
            "label": "Loop de RL",
            "value": "nenhum"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "Uma cópia congelada marca o ponto de partida",
        "text": [
          "Pegue de novo o par do Ben: A escolhida, B rejeitada. Um <b>modelo de referência</b> congelado, o modelo SFT, dá a cada resposta completa uma log-probabilidade: A −40, B −38 (ilustrativas).",
          "Antes do DPO, o modelo até prefere levemente B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Afaste o par",
        "text": [
          "Cada passo de treino aumenta a log-probabilidade da resposta escolhida e diminui a da rejeitada, ambas medidas em relação à referência: o <b>log-ratio</b>.",
          "Depois do treino: A −36 (+4 vs referência), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "A loss, com β como coleira",
        "text": [
          "O DPO multiplica cada mudança por <b>β</b> (aqui 0,1): A +0,4, B −0,7, uma margem de 1,1. A loss é −ln σ(margem): 0,69 no início (margem 0), ≈ 0,29 agora.",
          "β faz o papel da penalidade KL do RLHF: quanto maior β, mais perto da referência o modelo fica."
        ],
        "metrics": [
          {
            "label": "Margem",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Mais simples, por isso muito usado",
        "text": [
          "Um modelo para treinar e uma cópia congelada, sem reward model, sem amostragem durante o treino. Ele aprende de um conjunto fixo de pares, o que o torna <b>offline</b>: barato e estável, embora não explore respostas novas como o RL."
        ],
        "takeaway": "O DPO transforma pares de preferência direto numa loss: escolhida sobe, rejeitada desce, frente a uma cópia congelada.",
        "flows": [
          "pares",
          "sobe",
          "desce"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O que o DPO remove em comparação com o RLHF?",
        "options": [
          "Os pares de preferência humanos",
          "O reward model separado e o loop de amostragem do RL",
          "O modelo pré-treinado"
        ],
        "why": "O DPO ainda precisa de pares de preferência, mas os transforma diretamente numa loss no modelo de chat, com apenas uma cópia de referência congelada ao lado."
      },
      {
        "q": "Com β = 0,1, o treino move a resposta escolhida em +2 e a rejeitada em −3 (log-probabilidade vs referência). Qual é a margem?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. A loss −ln σ(margem) cai conforme a margem cresce."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Ensinando raciocínio com respostas verificáveis",
    "summary": "O modelo tenta 17 × 24 oito vezes; um verificador acha 3 acertos, e o GRPO recompensa as tentativas acima da média; o verificador substitui o reward model.",
    "nodes": {
      "prob": {
        "label": "Problema de mat.",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Modelo",
        "sub": "pensa, depois responde"
      },
      "group": {
        "label": "Grupo de 8",
        "sub": "8 tentativas"
      },
      "check": {
        "label": "Verificador",
        "sub": "resposta = 408?"
      },
      "adv": {
        "label": "Vantagem",
        "sub": "vs média do grupo"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "amostrar ×8",
      "c-a": "recompensas",
      "a-m": "atualiza"
    },
    "steps": [
      {
        "title": "Uma resposta que um programa pode checar",
        "text": [
          "\"Quanto é 17 × 24?\" tem uma resposta certa, 408, e um programa confere na hora. Um teste unitário de código também.",
          "Uma nota vinda de uma checagem assim é uma <b>recompensa verificável</b>: sem avaliação humana, sem reward model para enganar."
        ],
        "metrics": [
          {
            "label": "Resposta real",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Amostre um grupo de tentativas",
        "text": [
          "O modelo responde ao mesmo problema 8 vezes, escrevendo seu raciocínio em cada uma. Amostrar com alguma aleatoriedade faz as tentativas variarem.",
          "Essas 8 tentativas formam um <b>grupo</b>."
        ],
        "metrics": [
          {
            "label": "Tentativas",
            "value": "8"
          }
        ],
        "flows": [
          "tentativa"
        ]
      },
      {
        "title": "Verifique cada uma",
        "text": [
          "O verificador compara cada resposta final com 408. Três tentativas acertam e ganham <b>recompensa</b> 1; as outras cinco (398, 418, 388, 418, 428) ganham 0."
        ],
        "subs": {
          "group": "3 certas · 5 erradas"
        },
        "metrics": [
          {
            "label": "Certas",
            "value": "3 de 8"
          },
          {
            "label": "Erradas",
            "value": "5 de 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Compare dentro do grupo",
        "text": [
          "A recompensa média do grupo é 3/8 = 0,375. A <b>vantagem</b> de cada tentativa é sua recompensa menos essa média, dividida pela dispersão (desvio padrão populacional 0,484): certas +1,29, erradas −0,77.",
          "Acima da média é empurrado para cima, abaixo da média para baixo; os empurrões se cancelam."
        ],
        "metrics": [
          {
            "label": "Média",
            "value": "0,375"
          },
          {
            "label": "Certas",
            "value": "+1,29"
          },
          {
            "label": "Erradas",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Reforce o que funcionou",
        "text": [
          "Cada token das três tentativas certas, incluindo o raciocínio, fica mais provável; os das erradas ficam menos prováveis. Repetido em milhares de problemas, o modelo aprende a raciocinar com mais cuidado.",
          "Isso é <b>GRPO</b> (Group Relative Policy Optimization): a média do grupo substitui um modelo crítico aprendido."
        ],
        "takeaway": "Tente várias vezes, verifique as respostas e reforce as tentativas acima da média do grupo.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "nenhum"
          },
          {
            "label": "Modelo crítico",
            "value": "nenhum"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "próxima"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Para um problema, todas as 8 tentativas acertam. O que o GRPO aprende desse grupo?",
        "options": [
          "Muito: cada tentativa é recompensada",
          "Nada: todas as vantagens são 0, porque nenhuma tentativa supera a média",
          "Deixa as respostas mais curtas"
        ],
        "why": "A vantagem é a recompensa menos a média do grupo. Se todas as recompensas são iguais, toda vantagem é 0; problemas fáceis demais, ou difíceis demais, não ensinam nada."
      },
      {
        "q": "Nesse arranjo, por que não precisa nem de reward model nem de modelo crítico (value)?",
        "options": [
          "Um verificador fornece a recompensa, e a média do grupo fornece a linha de base",
          "Ele copia respostas de um modelo maior",
          "Ele usa rankings humanos no lugar"
        ],
        "why": "O verificador dá a recompensa direto, e a média do grupo no GRPO substitui o crítico. (O próprio GRPO também pode usar reward model, como no DeepSeekMath.)"
      }
    ]
  }
});
