// Português (Brasil): lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Um neurônio: multiplicar, somar, curvar",
    "summary": "Um neurônio simples com 3 entradas e 4 números próprios: você faz toda conta de cabeça e vê o que são peso e bias.",
    "nodes": {
      "i1": {
        "label": "Entrada 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Entrada 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Entrada 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Soma ponderada",
        "sub": "entradas × pesos"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Saída",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Três números entram",
        "text": [
          "Toda rede neural, inclusive um modelo 7B, é feita de uma peça minúscula: o <b>neurônio</b>.",
          "Este recebe três números: 2, 1 e 3. O trabalho dele é transformar os três em um único número."
        ],
        "metrics": [
          {
            "label": "Entradas",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Multiplique cada um pelo seu peso",
        "text": [
          "Cada entrada tem um <b>peso</b> que diz o quanto ela conta: 0,5, −1 e 0,25. Um peso negativo empurra o resultado para baixo.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Pesos",
            "value": "0,5, −1, 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Some tudo, mais um bias",
        "text": [
          "Some os três produtos e depois some mais um número do próprio neurônio, o <b>bias</b> (aqui 0,5). Ele desloca o resultado para cima ou para baixo, sejam quais forem as entradas.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Soma",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Curve: negativos viram zero",
        "text": [
          "Por fim, uma <b>ativação</b> curva o resultado. A mais comum, ReLU, mantém números positivos e transforma negativos em 0.",
          "1,25 é positivo, então passa. O neurônio devolve 1,25: ele \"dispara\"."
        ],
        "takeaway": "Um neurônio: multiplicar, somar, curvar.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Saída",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Outras entradas: ele fica em silêncio",
        "text": [
          "Agora as entradas são 0, 3 e 1. 0 − 3 + 0,25 + 0,5 = −2,25. A ReLU transforma isso em 0.",
          "O neurônio fica em <b>silêncio</b>: este não é o padrão que ele procura. Um neurônio é um pequeno detector."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Soma",
            "value": "−2,25"
          },
          {
            "label": "Saída",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Aprender significa mudar os 4 números",
        "text": [
          "Este neurônio possui 4 <b>parâmetros</b>: 3 pesos e 1 bias. Mude um e ele detecta outra coisa: coloque o peso 2 em 0 e as entradas 0, 3, 1 agora dão 0,75.",
          "O treino escolhe esses números. Um modelo 7B tem 7 bilhões deles."
        ],
        "takeaway": "Pesos e biases são os parâmetros; o treino só muda eles.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Este neurônio",
            "value": "4 parâmetros"
          },
          {
            "label": "Um modelo 7B",
            "value": "7 bilhões"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um neurônio tem pesos 1 e 2, bias −4 e ReLU. As entradas são 1 e 1. O que ele devolve?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. A ReLU transforma qualquer soma negativa em 0, então o neurônio devolve 0."
      },
      {
        "q": "O que o bias permite a um neurônio fazer que os pesos sozinhos não conseguem?",
        "options": [
          "Deslocar a saída para cima ou para baixo mesmo quando todas as entradas são 0",
          "Lembrar a entrada anterior",
          "Deixar a saída sempre positiva",
          "Escolher quais entradas ler"
        ],
        "why": "Com todas as entradas em 0, a soma ponderada é 0 quaisquer que sejam os pesos. O bias move o limiar em que o neurônio começa a disparar."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Camadas empilham neurônios",
    "summary": "Uma rede de 41 parâmetros lê avaliações curtas e aprende que \"not\" inverte \"great\" e \"bad\", algo que nenhuma camada só de somas consegue fazer.",
    "nodes": {
      "in": {
        "label": "Avaliação",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Camada 1",
        "sub": "4 neurônios"
      },
      "l2": {
        "label": "Camada 2",
        "sub": "4 neurônios"
      },
      "out": {
        "label": "Saída",
        "sub": "1 neurônio"
      },
      "rule": {
        "label": "Só somas simples",
        "sub": "×2 depois ×3 é só ×6: empilhar não muda nada"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neurônios lado a lado formam uma camada",
        "text": [
          "Uma avaliação vira 3 números: contém \"not\", \"great\", \"bad\"? Quatro neurônios leem os mesmos 3 números, cada um com seus próprios pesos.",
          "Lado a lado eles formam uma <b>camada</b>: entram 3 números, saem 4. 3 × 4 pesos + 4 biases = 16 parâmetros."
        ],
        "subs": {
          "l1": "4 neurônios · 16 params"
        },
        "metrics": [
          {
            "label": "Camada 1",
            "value": "16 parâmetros"
          }
        ],
        "flows": [
          "3 números"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "A próxima camada lê a anterior",
        "text": [
          "A camada 2 lê os 4 números da camada 1, não a avaliação. Digamos que um neurônio da camada 1 dispare em \"great\" e outro em \"not\". Um neurônio da camada 2 pode disparar só quando os dois disparam: \"not great\".",
          "Camadas entre entrada e saída são <b>camadas ocultas</b>: features construídas a partir de features."
        ],
        "subs": {
          "l2": "4 neurônios · 20 params"
        },
        "metrics": [
          {
            "label": "Camada 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 números"
        ],
        "callout": "dispara em \"not\" E \"great\""
      },
      {
        "title": "Entrada à saída em uma passada",
        "text": [
          "Um neurônio de saída transforma esses 4 números em um score: 0,1, então \"not great\" é negativo.",
          "Camadas em sequência assim formam uma <b>rede</b>. A nossa tem 16 + 20 + 5 = 41 parâmetros."
        ],
        "subs": {
          "out": "score 0,1 · negativo"
        },
        "metrics": [
          {
            "label": "Parâmetros",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 números",
          "0,1"
        ]
      },
      {
        "title": "Sem a curva, camadas colapsam",
        "text": [
          "Sem uma curva, toda camada é só multiplicar e somar. Multiplique por 2, depois por 3: isso é multiplicar uma vez por 6. Qualquer pilha dessas camadas equivale a uma só.",
          "Uma camada <b>linear</b> não consegue aprender \"not\": \"great\" precisa pontuar alto mas \"not great\" baixo, \"bad\" baixo mas \"not bad\" alto. O peso de \"not\" precisaria ser negativo e positivo ao mesmo tempo."
        ],
        "subs": {
          "out": "\"not bad\" deu 0,1 também"
        },
        "metrics": [
          {
            "label": "Camadas sem curva",
            "value": "= 1 camada"
          }
        ]
      },
      {
        "title": "Com a curva, profundidade compensa",
        "text": [
          "Coloque ReLU depois de cada neurônio e toda camada pode ligar e desligar features, então empilhar constrói regras de verdade. \"not bad\" agora marca 0,9.",
          "Muitas camadas em sequência é <b>deep learning</b>. Nosso modelo 7B empilha 32 camadas grandes."
        ],
        "takeaway": "Camadas constroem features sobre features, mas só com uma curva entre elas.",
        "subs": {
          "out": "\"not bad\" 0,9 · positivo",
          "rule": "com ReLU entre camadas, cada uma cria novas formas"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um colega empilha 10 camadas mas esquece todas as funções de ativação. O que ele obtém?",
        "options": [
          "Uma rede 10 vezes mais esperta que uma camada",
          "Algo não mais capaz do que uma única camada",
          "Uma rede que não pode ser treinada de jeito nenhum",
          "Uma rede que só devolve 0"
        ],
        "why": "Multiplicar e somar seguido de multiplicar e somar continua sendo um único multiplicar e somar. Sem uma curva entre elas, as camadas colapsam em uma só."
      },
      {
        "q": "Uma camada tem 10 entradas e 5 neurônios. Quantos parâmetros ela tem?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Cada um dos 5 neurônios tem 10 pesos e 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss e o passo ladeira abaixo",
    "summary": "Um modelo de um peso chuta 6 quando a resposta é 10. Meça o erro, ache para que lado girar o peso e dê um passo pequeno.",
    "nodes": {
      "x": {
        "label": "Entrada",
        "sub": "x = 2"
      },
      "m": {
        "label": "Modelo",
        "sub": "chute = w × x · w = 3"
      },
      "g": {
        "label": "Chute",
        "sub": "6"
      },
      "t": {
        "label": "Resposta real",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradiente",
        "sub": "inclinação da loss vs w"
      }
    },
    "edges": {
      "l-gr": "inclinação",
      "gr-m": "ajustar w"
    },
    "steps": [
      {
        "title": "Um chute e a resposta certa",
        "text": [
          "O menor modelo possível: um peso, w = 3. Ele multiplica a entrada por w. Para x = 2 ele chuta 6.",
          "O exemplo de treino diz que a resposta é 10. Essa resposta certa conhecida é o <b>target</b>."
        ],
        "metrics": [
          {
            "label": "Chute",
            "value": "6"
          },
          {
            "label": "Target",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: um número para \"o quanto errou\"",
        "text": [
          "Subtraia e eleve ao quadrado: (6 − 10)² = 16. Esse número é a <b>loss</b>. Zero significa perfeito; maior significa pior.",
          "Elevar ao quadrado deixa todo erro positivo e pune erros grandes com mais força."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Para que lado é a descida?",
        "text": [
          "O <b>gradiente</b> é a inclinação da loss conforme w muda. Aqui é −16: aumentar w um pouco baixa a loss cerca de 16 vezes mais.",
          "O gradiente aponta ladeira acima, então damos um passo para o outro lado."
        ],
        "subs": {
          "grad": "inclinação = −16 · subir w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradiente",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "inclinação = 4 × (2w − 10) = −16"
      },
      {
        "title": "Um pequeno passo ladeira abaixo",
        "text": [
          "Novo w = w antigo − <b>learning rate</b> × gradiente. Com taxa de 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Agora o chute é 9,2 e a loss é (9,2 − 10)² = 0,64. Um passo levou de 16 para 0,64."
        ],
        "takeaway": "Dê passos contra o gradiente, um pouco de cada vez.",
        "subs": {
          "m": "chute = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Passo grande demais passa do ponto",
        "text": [
          "Volte para w = 3 e use uma taxa de 0,3: 3 + 0,3 × 16 = 7,8. O chute salta para 15,6.",
          "A loss é (15,6 − 10)² = 31,36, pior do que começou. Passar direto do fundo é <b>overshooting</b>."
        ],
        "subs": {
          "m": "chute = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Repita: gradient descent",
        "text": [
          "De volta à taxa de 0,1 e w = 4,6. Próximo gradiente: −3,2, então w = 4,92, chute 9,84, loss 0,03. Cada passo encolhe o erro.",
          "Chutar, medir, dar um passo, repetir: <b>gradient descent</b>. Treinar um modelo 7B é esse loop, com 7 bilhões de botões girados juntos. Veja <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">Como uma rede neural aprende</a>."
        ],
        "takeaway": "Treinar = medir a loss, seguir o gradiente ladeira abaixo, repetir.",
        "subs": {
          "m": "chute = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "inclinação = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "A loss de treino sobe e desce e piora com o tempo em vez de cair. Qual é a correção inicial mais provável?",
        "options": [
          "Aumentar o learning rate para escapar mais rápido",
          "Diminuir o learning rate",
          "Remover a função de loss",
          "Adicionar mais camadas"
        ],
        "why": "Uma loss que quica e cresce é o padrão de overshooting: cada passo salta além do fundo. Passos menores resolvem."
      },
      {
        "q": "O gradiente de um peso é +5. Para que lado o gradient descent deve mover esse peso?",
        "options": [
          "Para cima, seguindo o gradiente",
          "Para baixo, contra o gradiente",
          "Deixar como está, o gradiente é positivo então está bom",
          "Definir como 5"
        ],
        "why": "O gradiente aponta ladeira acima: aumentar o peso aumentaria a loss. O gradient descent dá o passo no sentido oposto."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: a culpa flui para trás",
    "summary": "Uma rede simples de duas camadas devolve 6 em vez de 10. Uma passada para trás entrega a cada peso sua parte da culpa, usando só os números da ida.",
    "nodes": {
      "x": {
        "label": "Entrada",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Camada 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Camada 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Regra da cadeia",
        "sub": "culpa que chega × o que o peso tocou"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Ida: 2 → 3 → 6",
        "text": [
          "Dois pesos, a = 1,5 e b = 2. A entrada 2 vira h = 3, depois y = 6. O target é 10, então a loss é 16.",
          "Rodar os números da entrada até a loss é o <b>forward pass</b>. Guarde esses números: a volta precisa deles."
        ],
        "metrics": [
          {
            "label": "Saída",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Comece na loss",
        "text": [
          "Como a loss muda se y mexer? Sua <b>derivada</b> é 2 × (6 − 10) = −8: aumente y um pouquinho e a loss cai cerca de 8 vezes mais.",
          "Esse −8 é a culpa na saída. Ela viaja de volta pelas setas."
        ],
        "metrics": [
          {
            "label": "Culpa em y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "A camada 2 divide a culpa",
        "text": [
          "O peso b multiplicou h = 3, então a culpa dele é −8 × 3 = −24. A culpa passada adiante para h é −8 × b = −16.",
          "Multiplicar culpas elo por elo é a <b>regra da cadeia</b>."
        ],
        "subs": {
          "l2": "b = 2 · culpa −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Culpa de b",
            "value": "−24"
          },
          {
            "label": "Culpa em h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "A camada 1 recebe sua parte",
        "text": [
          "O peso a multiplicou x = 2, então a culpa dele é −16 × 2 = −32.",
          "Mandar a culpa da loss de volta até a primeira camada é o <b>backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · culpa −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Culpa de a",
            "value": "−32"
          },
          {
            "label": "Culpa de b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Todo peso dá o passo junto",
        "text": [
          "Com learning rate de 0,01: a = 1,5 + 0,32 = 1,82 e b = 2 + 0,24 = 2,24. Agora y = 2 × 1,82 × 2,24 ≈ 8,15 e a loss ≈ 3,41.",
          "Um <b>backward pass</b> custa cerca de duas vezes um forward pass e entrega a culpa a todos os 7 bilhões de pesos de uma vez."
        ],
        "takeaway": "Ida para obter a loss, volta para culpar cada peso, depois ajuste todos.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Numa cadeia x → (× a) → h → (× b) → y, de quais números o backprop precisa para calcular a culpa de a?",
        "options": [
          "Só da loss",
          "Da culpa em y, do peso b e da entrada x",
          "Só do próprio peso a",
          "Da culpa de b e nada mais"
        ],
        "why": "A regra da cadeia multiplica elo por elo: culpa em y × b dá a culpa em h, e × x dá a culpa de a. Por isso os números do forward pass são guardados."
      },
      {
        "q": "Por que um passo de treino custa aproximadamente três forward passes de computação?",
        "options": [
          "O modelo roda três vezes para votar",
          "Um forward pass mais um backward pass que custa cerca de dois",
          "Cada camada é calculada três vezes por precisão",
          "O otimizador relê os dados de treino três vezes"
        ],
        "why": "O backward pass faz cerca do dobro do trabalho do forward pass (culpa tanto para os pesos quanto para as entradas de cada camada), então um passo dá cerca de 1 + 2 = 3."
      }
    ]
  }
});
