// Português (Brasil): lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "Em \"The animal didn't cross the street because it was tired\", a palavra \"it\" faz uma pergunta, cada palavra anterior oferece um rótulo e a melhor combinação entrega seu significado.",
    "nodes": {
      "sent": {
        "label": "A frase",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "palavra 2"
      },
      "street": {
        "label": "street",
        "sub": "palavra 6"
      },
      "it": {
        "label": "it",
        "sub": "palavra 8: qual dos dois?"
      },
      "mats": {
        "label": "Três matrizes aprendidas",
        "sub": "vetor × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" precisa saber o que significa",
        "text": [
          "Sozinho, \"it\" pode ser o animal ou a rua. Para ser útil, o vetor dele precisa puxar significado de uma palavra anterior.",
          "Então \"it\" envia uma <b>query</b>: um vetor que diz o que ele procura, algo como \"algo que pode estar cansado\"."
        ],
        "subs": {
          "it": "query: quem estava cansado?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Cada palavra anterior oferece uma key",
        "text": [
          "Cada palavra anterior tem uma <b>key</b>: um vetor que anuncia o que ela é. Grosso modo, \"animal\" diz \"um ser vivo\" e \"street\" diz \"um lugar\".",
          "Keys ainda não são respostas, só rótulos para comparar."
        ],
        "subs": {
          "animal": "key: um ser vivo",
          "street": "key: um lugar"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query encontra key: um score de afinidade",
        "text": [
          "A query é comparada com cada key, gerando um número por palavra: o <b>score</b> de afinidade. Neste exemplo, \"animal\" marca 8 e \"street\" marca 1.",
          "Um score alto quer dizer \"esta palavra tem o que eu preciso\"."
        ],
        "labels": {
          "q-a": "score 8",
          "q-s": "score 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "O vencedor entrega seu value",
        "text": [
          "Cada palavra também tem um <b>value</b>: o conteúdo que ela entrega quando escolhida. \"animal\" venceu, então quase todo o value dele flui para \"it\".",
          "Agora o vetor de \"it\" carrega \"o animal, que estava cansado\"."
        ],
        "takeaway": "Query: o que eu preciso. Key: o que eu ofereço. Value: o que eu entrego.",
        "subs": {
          "it": "it ≈ o animal, cansado"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Mude uma palavra, mude o vencedor",
        "text": [
          "Agora a frase termina com \"because it was too wide\" (larga demais). A query de \"it\" muda para \"algo que pode ser largo\". As keys continuam iguais.",
          "Desta vez \"street\" marca 7 e \"animal\" marca 1, então o value da rua flui para dentro. A attention é <b>dependente do contexto</b>: nenhuma lista de palavras fica fixa antes."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ a rua, larga"
        },
        "labels": {
          "q-a": "score 1",
          "q-s": "score 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Os três vêm do mesmo vetor",
        "text": [
          "Query, key e value não ficam guardados em lugar nenhum. O vetor de cada token é multiplicado por três matrizes aprendidas, uma <b>projeção</b> para cada, para criá-los na hora.",
          "No nosso modelo 7B, cada attention head gera uma query, uma key e um value de 128 números por token."
        ],
        "takeaway": "O treino aprende as matrizes; queries, keys e values são calculados na hora para cada texto.",
        "metrics": [
          {
            "label": "Por head",
            "value": "128 números cada"
          },
          {
            "label": "Matrizes",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Em \"Ana gave Ben the book because he asked\", a key de qual palavra deve combinar melhor com a query de \"he\"?",
        "options": [
          "\"book\", o substantivo mais próximo",
          "\"Ben\", uma pessoa do sexo masculino mencionada antes",
          "\"asked\", a palavra seguinte",
          "\"he\" só pode prestar atenção a si mesmo"
        ],
        "why": "\"he\" faz uma query por uma pessoa do sexo masculino; \"Ben\" oferece isso na sua key. A attention combina por conteúdo, não por distância."
      },
      {
        "q": "De onde vêm a query, a key e o value de um token?",
        "options": [
          "São consultados numa tabela fixa por palavra",
          "O vetor atual dele é multiplicado por três matrizes aprendidas",
          "O tokenizer atribui esses valores",
          "São copiados do token anterior"
        ],
        "why": "Eles são calculados na hora a partir do vetor do token com as matrizes aprendidas Wq, Wk e Wv, então dependem do contexto."
      }
    ]
  },
  "attention-weights": {
    "title": "Scores viram pesos",
    "summary": "Quatro scores de afinidade para \"it\" passam por divisão, softmax e soma ponderada, com todos os números à vista para você conferir.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "Novo \"it\"",
        "sub": "mistura ponderada dos values"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Produtos escalares dão scores brutos",
        "text": [
          "A query de \"it\" é comparada com cada key por um <b>produto escalar</b>: multiplique os dois vetores número a número e some tudo. Direções parecidas dão números grandes.",
          "Scores ilustrativos, com vetores de d = 4 números: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "score 1",
          "animal": "score 6",
          "street": "score 2",
          "itself": "score 3"
        },
        "metrics": [
          {
            "label": "Tamanho d da head",
            "value": "4 (exemplo)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Divida por √d",
        "text": [
          "Divida cada score por √d = √4 = 2: 0,5, 3, 1, 1,5. Com vetores maiores os produtos escalares crescem, e scores enormes deixariam o próximo passo tudo-ou-nada.",
          "Essa <b>escala</b> mantém os números sob controle. No nosso modelo 7B, d = 128, então ele divide por √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Head real: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: pesos que somam 1",
        "text": [
          "O <b>softmax</b> eleva e a cada score (1,65, 20,09, 2,72, 4,48) e divide cada um pelo total, 28,93.",
          "Pesos: 0,057, 0,694, 0,094, 0,155. Todos positivos, somam 1, e a melhor combinação leva a maior parte."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Total",
            "value": "28,93"
          },
          {
            "label": "Soma dos pesos",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Misture os values por esses pesos",
        "text": [
          "Multiplique o vetor value de cada palavra pelo peso dela e some tudo: uma <b>soma ponderada</b>.",
          "O novo vetor de \"it\" é 0,694 animal, 0,155 ele mesmo, 0,094 street, 0,057 The. Quase todo animal, com um pouco do resto."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "De \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Todo token, de uma vez",
        "text": [
          "Todo token faz o mesmo com cada token que pode ver, tudo de uma vez: uma grande tabela de scores, um softmax por linha, uma soma ponderada por token.",
          "Tokens prestando atenção ao próprio texto de onde vieram é <b>self-attention</b>. É só multiplicar, somar e softmax, o que GPUs fazem rápido."
        ],
        "takeaway": "Scores → ÷√d → softmax → pesos que somam 1 → soma ponderada dos values.",
        "metrics": [
          {
            "label": "Passos",
            "value": "dot · ÷√d · softmax · soma"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Três scores escalados são 2, 2 e 2. Quais pesos de attention o softmax devolve?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Cerca de 0,33 cada",
          "0,5, 0,25, 0,25"
        ],
        "why": "O softmax transforma scores iguais em pesos iguais, e os pesos sempre somam 1, então cada um fica com 1/3."
      },
      {
        "q": "Por que dividir os produtos escalares por √d antes do softmax?",
        "options": [
          "Para os pesos somarem 1",
          "Vetores longos geram produtos escalares grandes, o que faria o softmax pôr quase todo o peso num só token",
          "Para economizar memória",
          "Para esconder tokens futuros"
        ],
        "why": "O softmax de scores muito grandes fica quase one-hot, e os gradientes somem. Escalar por √d mantém os scores numa faixa em que o aprendizado funciona."
      }
    ]
  },
  "causal-mask": {
    "title": "Proibido espiar o futuro",
    "summary": "Uma frase de treino dá 5 testes de próximo token de uma vez, mas só se cada posição for impedida de ver as palavras depois dela.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "chuta \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "chuta \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "chuta \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "chuta \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "chuta \" Paris\""
      },
      "legend": {
        "label": "Colunas: The · capital · of · France · is",
        "sub": "■ pode olhar · □ bloqueado"
      },
      "rule": {
        "label": "A máscara",
        "sub": "score de token futuro → −∞, então o softmax dá peso 0"
      }
    },
    "edges": {
      "peek": "espia"
    },
    "steps": [
      {
        "title": "Uma frase, cinco testes",
        "text": [
          "Texto de treino: \"The capital of France is Paris\". Cada posição é um teste: depois de \"The\", adivinhe \" capital\"; depois de \"capital\", adivinhe \" of\"; e assim por diante.",
          "Isso é <b>previsão do próximo token</b>, e uma frase dá 5 testes de uma vez."
        ],
        "metrics": [
          {
            "label": "Testes de uma frase",
            "value": "5"
          }
        ]
      },
      {
        "title": "Sem regra, ele cola",
        "text": [
          "Se \"capital\" puder olhar para todos os tokens, ele olha para o próximo token \" of\" e copia. A loss de treino cai para quase 0, e o modelo não aprende nada útil.",
          "Ver a resposta durante o treino é um <b>vazamento</b>. Ao escrever texto de verdade, a próxima palavra ainda não existe."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Loss de treino",
            "value": "≈ 0"
          },
          {
            "label": "Útil?",
            "value": "não"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Bloqueie todo token posterior",
        "text": [
          "Antes do softmax, coloque o score de todo token posterior em −∞. e^−∞ = 0, então esses tokens recebem peso 0 e seus values nunca chegam.",
          "Essa é a <b>máscara causal</b>: cada posição vê só a si mesma e as anteriores."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Scores futuros",
            "value": "−∞ → peso 0"
          }
        ]
      },
      {
        "title": "Um triângulo de olhares permitidos",
        "text": [
          "A linha 1 vê 1 token, a linha 2 vê 2, até a linha 5 ver todos os 5. São 1 + 2 + 3 + 4 + 5 = 15 das 25 células.",
          "As células permitidas formam um <b>triângulo inferior</b>; as outras 10 ficam bloqueadas."
        ],
        "metrics": [
          {
            "label": "Permitidas",
            "value": "15 de 25"
          },
          {
            "label": "Bloqueadas",
            "value": "10"
          }
        ]
      },
      {
        "title": "Testes honestos, tudo em uma passada",
        "text": [
          "Com a máscara, todos os 5 testes rodam <b>em paralelo</b> numa única passada, e nenhum pode colar. O treino bate com o uso real, onde só existem tokens anteriores.",
          "Na geração vale a mesma regra: \" Paris\" é calculado a partir dos 5 tokens antes dele."
        ],
        "takeaway": "A máscara causal permite treinar todas as posições numa passada sem ver a resposta.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Testes por passada",
            "value": "5"
          },
          {
            "label": "Loss de treino",
            "value": "honesta"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma sequência de treino tem 1.000 tokens. Com a máscara causal, quantos testes de próximo token uma passada dá?",
        "options": [
          "1, só o último token",
          "Cerca de 1.000, um por posição",
          "1.000.000, um por par de tokens",
          "32, um por camada"
        ],
        "why": "Cada posição prevê o token seguinte, e a máscara mantém cada teste honesto, então uma passada pontua cerca de 1.000 previsões."
      },
      {
        "q": "Alguém remove a máscara causal do treino de um modelo. A loss de treino cai rápido, mas a geração sai sem sentido. Por quê?",
        "options": [
          "O learning rate ficou alto demais",
          "Cada posição conseguia ver o token que devia prever, então aprendeu a copiar em vez de prever",
          "O vocabulário diminuiu",
          "O softmax parou de somar 1"
        ],
        "why": "Sem a máscara, a resposta vaza pela attention. Na geração não há token futuro para copiar, então o atalho aprendido falha."
      }
    ]
  },
  "multi-head": {
    "title": "Várias heads, várias perguntas",
    "summary": "O modelo 7B divide a attention em 32 heads de 128 números. Três delas olham para \"The capital of France is\" por motivos diferentes, ao mesmo tempo.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "a palavra logo antes"
      },
      "h2": {
        "label": "Head 2",
        "sub": "o que está sendo pedido"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", combinado",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Uma pergunta só não basta",
        "text": [
          "Para prever o que vem depois de \"is\", o modelo precisa de vários fatos ao mesmo tempo: a palavra logo antes, o que está sendo pedido, qual país.",
          "Por isso a attention roda como 32 <b>heads</b>, cada uma projetando os 4.096 números para 128 com suas próprias matrizes de query, key e value."
        ],
        "metrics": [
          {
            "label": "Heads",
            "value": "32"
          },
          {
            "label": "Cada uma",
            "value": "128 números"
          },
          {
            "label": "Total",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: a palavra logo antes",
        "text": [
          "A head 1 quase sempre coloca seu peso no token anterior. A partir de \"is\", ela olha para \"France\".",
          "Heads assim, uma <b>previous-token head</b>, aparecem em quase todo modelo treinado."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: o que está sendo pedido",
        "text": [
          "A head 2 a partir de \"is\" olha três palavras para trás, até \"capital\": o tipo de coisa que a resposta precisa ser.",
          "Cada head se <b>especializa</b> no treino: ninguém atribui as perguntas, elas surgem porque baixam a loss."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, e mais 29, ao mesmo tempo",
        "text": [
          "Em \" France\", a head 3 liga de volta a \"capital\": capital da França. Todas as 32 heads rodam em paralelo, <b>cada uma nos seus</b> 128 números.",
          "Essas três são simplificadas; heads reais são mais bagunçadas e muitas fazem vários papéis."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Junte as respostas de volta",
        "text": [
          "Cada head devolve 128 números. Colocados lado a lado, eles se <b>concatenam</b> de volta em 32 × 128 = 4.096, e mais uma matriz aprendida mistura tudo.",
          "Agora o vetor em \"is\" carrega \"uma capital, da França, vem a seguir\": pronto para \" Paris\"."
        ],
        "takeaway": "Muitas heads pequenas fazem perguntas diferentes em paralelo; suas respostas se juntam em um vetor.",
        "metrics": [
          {
            "label": "Heads × tamanho",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo tem tamanho oculto de 2.048 e 16 heads. Quantos números tem a query de cada head?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "O tamanho oculto é dividido igualmente entre as heads: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Por que usar 32 heads de 128 em vez de uma head de 4.096?",
        "options": [
          "Uma head grande é lenta demais para calcular",
          "Uma head dá um só conjunto de pesos por token, então só segue uma relação por vez; várias heads seguem várias",
          "Heads são necessárias para bloquear tokens futuros",
          "Cada head cuida de uma das 32 camadas"
        ],
        "why": "Um único softmax só espalha um padrão de atenção. Heads separadas permitem ao token olhar para a palavra anterior, o sujeito e mais, tudo de uma vez."
      }
    ]
  }
});
