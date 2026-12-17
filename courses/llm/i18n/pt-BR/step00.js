// Português (Brasil): lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Um prompt, um token",
    "summary": "Ana digita \"The capital of France is\" e acompanha o texto pela máquina inteira até sair \" Paris\" e o loop recomeçar.",
    "nodes": {
      "ana": {
        "label": "Prompt da Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 tokens → 5 ids"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "5 × 4.096 números"
      },
      "layers": {
        "label": "32 camadas",
        "sub": "misturam os 5 vetores"
      },
      "scores": {
        "label": "Scores",
        "sub": "um por token: 32.000"
      },
      "pick": {
        "label": "Escolher um",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "texto",
      "t-e": "ids",
      "e-l": "vetores",
      "l-s": "último vetor",
      "s-p": "probabilidades",
      "p-a": "anexar"
    },
    "steps": [
      {
        "title": "Ana digita cinco palavras",
        "text": [
          "Ana digita <em>The capital of France is</em> e aperta enter. Um grande modelo de linguagem faz uma única coisa com isso: adivinha o <b>próximo token</b>, um pedacinho de texto.",
          "Acompanhe o prompt pela máquina, caixa por caixa."
        ],
        "metrics": [
          {
            "label": "Palavras digitadas",
            "value": "5"
          }
        ]
      },
      {
        "title": "Texto vira ids de token",
        "text": [
          "Um modelo não consegue ler letras. O <b>tokenizer</b> corta o texto em pedaços que ele conhece e troca cada um por um número.",
          "O prompt da Ana vira 5 tokens: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          }
        ],
        "flows": [
          "texto"
        ],
        "callout": "IDs do GPT-2: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Cada id vira uma lista de números",
        "text": [
          "Cada id escolhe uma linha de uma tabela. A linha é um <b>embedding</b>: 4.096 números que representam o token.",
          "Agora o prompt são 5 listas de 4.096 números, 20.480 números ao todo. Daqui em diante, é tudo aritmética."
        ],
        "metrics": [
          {
            "label": "Números por token",
            "value": "4.096"
          },
          {
            "label": "Para 5 tokens",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 ids"
        ]
      },
      {
        "title": "32 camadas misturam os tokens",
        "text": [
          "Os vetores passam por 32 <b>camadas</b>. Em cada uma, todo token olha para os tokens anteriores e puxa o que precisa, depois é retrabalhado.",
          "No topo, o vetor de <em>is</em> carrega \"uma capital, da França, vem a seguir\"."
        ],
        "metrics": [
          {
            "label": "Camadas",
            "value": "32"
          },
          {
            "label": "Parâmetros",
            "value": "7 bilhões"
          }
        ],
        "flows": [
          "5 vetores"
        ]
      },
      {
        "title": "Um score para cada token que ele conhece",
        "text": [
          "Só o último vetor é usado. Ele vira um score para cada um dos 32.000 tokens do vocabulário, e os scores viram <b>probabilidades</b> que somam 1.",
          "\" Paris\" recebe 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (números ilustrativos)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabulário",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "último vetor"
        ]
      },
      {
        "title": "Escolher, anexar, repetir",
        "text": [
          "O modelo escolhe \" Paris\" e o anexa. O prompt agora tem 6 tokens, e a viagem inteira roda de novo para obter o próximo.",
          "Um token por viagem, até um token de parada ou um limite de tamanho. Gerar texto assim se chama <b>autorregressivo</b>."
        ],
        "takeaway": "Um LLM é um loop: entra texto, sai um token, anexa, repete.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Tokens agora",
            "value": "6"
          },
          {
            "label": "Tokens por viagem",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana pede uma resposta de 300 tokens. Mais ou menos quantas viagens pelas 32 camadas o modelo faz para escrevê-la?",
        "options": [
          "1, a resposta inteira sai de uma vez",
          "Cerca de 32, uma por camada",
          "Cerca de 300, uma por token",
          "Cerca de 32.000, uma por token do vocabulário"
        ],
        "why": "Cada viagem produz um token, que é anexado antes da próxima viagem. Uma resposta de 300 tokens precisa de cerca de 300 viagens."
      },
      {
        "q": "Onde a escolha de \" Paris\" pelo modelo realmente acontece?",
        "options": [
          "O tokenizer consulta numa tabela de fatos",
          "O último vetor vira probabilidades sobre todos os 32.000 tokens e um é escolhido",
          "O embedding de \" France\" já contém a palavra \" Paris\"",
          "As 32 camadas votam cada uma em uma palavra"
        ],
        "why": "Só o passo final escolhe: scores para todo o vocabulário viram probabilidades, e o próximo token é escolhido a partir delas."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Um modelo são só números",
    "summary": "Um modelo 7B é um arquivo de 14 GB com 7 bilhões de números. O mesmo código com números aleatórios balbucia; com números treinados diz \" Paris\".",
    "nodes": {
      "w": {
        "label": "Arquivo de pesos",
        "sub": "7.000.000.000 números"
      },
      "code": {
        "label": "Código do modelo",
        "sub": "algumas centenas de linhas"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Saída",
        "sub": "próximo token"
      },
      "lab": {
        "label": "O laboratório",
        "sub": "milhares de GPUs"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "carrega",
      "c-o": "token",
      "l-w": "ajusta"
    },
    "steps": [
      {
        "title": "Baixe um modelo, ganhe um arquivo",
        "text": [
          "Baixe um modelo \"7B\" e você recebe um arquivão. Lá dentro há 7 bilhões de números chamados <b>pesos</b> (ou parâmetros).",
          "Sem palavras, sem fatos, sem regras escritas por ninguém. Só números."
        ],
        "metrics": [
          {
            "label": "Pesos",
            "value": "7 bilhões"
          }
        ]
      },
      {
        "title": "Cada número ocupa 2 bytes",
        "text": [
          "Cada peso é guardado como um número de 16 bits: 2 bytes. 7 bilhões × 2 bytes = 14 GB, por isso os arquivos de modelo são tão grandes.",
          "Pense em cada peso como um <b>botão giratório</b> numa mesa de som gigante."
        ],
        "subs": {
          "w": "7 bilhões de botões · 14 GB"
        },
        "metrics": [
          {
            "label": "Bytes por peso",
            "value": "2"
          },
          {
            "label": "Tamanho do arquivo",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Pouco código transforma os botões em respostas",
        "text": [
          "O <b>código do modelo</b> é curto: algumas centenas de linhas que multiplicam e somam os números do prompt com os pesos.",
          "É o mesmo para todo modelo com esse formato. O código diz como calcular; os pesos decidem o que sai."
        ],
        "metrics": [
          {
            "label": "Código",
            "value": "~ 300 linhas"
          },
          {
            "label": "Pesos",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Botões aleatórios: bobagem",
        "text": [
          "Coloque todos os 7 bilhões de botões em valores aleatórios e rode o mesmo código. Ana recebe texto sem sentido.",
          "É onde todo modelo começa: <b>inicialização aleatória</b>. O código está certo; os números ainda não significam nada."
        ],
        "subs": {
          "w": "valores aleatórios"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 em 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "O treino só muda os números",
        "text": [
          "O laboratório mostra ao modelo trilhões de tokens de texto. Depois de cada batch, cada botão é ajustado um pouquinho na direção de palpites melhores.",
          "Isso é o <b>treino</b>. Ele nunca escreve código nem regras; só muda os 7 bilhões de números."
        ],
        "subs": {
          "w": "treinado em 2 trilhões de tokens"
        },
        "metrics": [
          {
            "label": "Texto de treino",
            "value": "2 trilhões de tokens"
          },
          {
            "label": "Computação",
            "value": "GPUs × semanas"
          }
        ],
        "flows": [
          "ajuste"
        ]
      },
      {
        "title": "Botões treinados: Paris",
        "text": [
          "Mesmo código, mesmo prompt, números novos. Agora a saída é \" Paris\" com probabilidade 0,92.",
          "Então um <b>modelo</b> é código mais pesos, e nos pesos mora tudo o que ele aprendeu. Troque o arquivo e você troca o modelo."
        ],
        "takeaway": "Mesmo código, números diferentes, modelo diferente. O treino só muda os números.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Duas empresas lançam modelos 7B que usam exatamente o mesmo código de modelo. Por que eles podem se comportar de forma totalmente diferente?",
        "options": [
          "Uma delas deve ter mudado o código em segredo",
          "Os pesos delas diferem, porque foram treinados com dados diferentes",
          "Um arquivo tem 14 GB e o outro tem 7 GB",
          "Eles usam tokenizers diferentes; os pesos não importam"
        ],
        "why": "O comportamento mora nos pesos. A mesma arquitetura com dados de treino diferentes gera números diferentes e, portanto, um modelo diferente."
      },
      {
        "q": "Um modelo de 13 bilhões de parâmetros é guardado com 2 bytes por peso. Qual é o tamanho aproximado do arquivo?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 bilhões de pesos × 2 bytes = 26 bilhões de bytes ≈ 26 GB. Parâmetros × bytes por parâmetro dá o tamanho."
      }
    ]
  }
});
