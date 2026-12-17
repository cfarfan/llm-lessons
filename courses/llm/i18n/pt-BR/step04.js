// Português (Brasil): lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "O residual stream",
    "summary": "Acompanhe o token \" France\" subindo num modelo 7B: seu vetor de 4.096 números é um fluxo contínuo que 32 blocos leem e somam, nunca substituem.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2 id 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 números"
      },
      "attn": {
        "label": "Attention",
        "sub": "olha tokens anteriores"
      },
      "mlp": {
        "label": "MLP",
        "sub": "rede por token"
      },
      "top": {
        "label": "Topo da pilha",
        "sub": "após o bloco 32"
      },
      "rule": {
        "label": "Cada bloco",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "lê",
      "a-s": "soma"
    },
    "groups": {
      "blk": "um bloco (repetido ×32)"
    },
    "steps": [
      {
        "title": "Um vetor por token",
        "text": [
          "Ana digitou \"The capital of France is\". O token \" France\" (GPT-2 id 4881) vira um vetor de 4.096 números.",
          "Esse vetor é o <b>residual stream</b> do token: uma cópia contínua que sobe por todos os 32 blocos do modelo."
        ],
        "metrics": [
          {
            "label": "Números por token",
            "value": "4.096"
          },
          {
            "label": "Blocos",
            "value": "32"
          }
        ]
      },
      {
        "title": "A attention lê o stream",
        "text": [
          "A primeira parte de um bloco, a attention, <b>lê</b> o stream. Ela olha para os outros tokens e nota que \" France\" vem depois de \" capital of\".",
          "Ler não muda o stream: a attention trabalha numa cópia própria."
        ],
        "flows": [
          "cópia"
        ]
      },
      {
        "title": "...e soma o resultado de volta",
        "text": [
          "A saída da attention, também de 4.096 números, é somada ao stream, número por número. O vetor antigo continua lá; o contexto entra por cima.",
          "Essa soma de volta é a <b>conexão residual</b>."
        ],
        "subs": {
          "stream": "\" France\" + contexto"
        },
        "flows": [
          "+ contexto"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "O MLP faz o mesmo",
        "text": [
          "A segunda parte do bloco, o <b>MLP</b>, também lê o stream e soma o próprio resultado. A próxima lição mostra o que ele soma: fatos guardados.",
          "Isso é um bloco: duas leituras, duas somas."
        ],
        "subs": {
          "stream": "+ contexto + fatos"
        },
        "metrics": [
          {
            "label": "Somas por bloco",
            "value": "2"
          }
        ],
        "flows": [
          "cópia",
          "+ fatos"
        ]
      },
      {
        "title": "32 blocos, um stream",
        "text": [
          "O mesmo formato se repete 32 vezes, cada bloco com seus próprios pesos. No topo, 64 resultados (32 attention + 32 MLP) foram somados a um único stream.",
          "Cada <b>bloco</b> edita; nenhum começa do zero."
        ],
        "metrics": [
          {
            "label": "Blocos",
            "value": "32"
          },
          {
            "label": "Somas",
            "value": "64"
          }
        ],
        "flows": [
          "bloco 32 ok"
        ]
      },
      {
        "title": "Por que somar em vez de substituir",
        "text": [
          "Se um bloco não tem nada útil a dizer, ele soma quase zero e o stream passa intacto. O token em si nunca se perde.",
          "No treino, o sinal de erro também desce direto por esse <b>atalho</b>, que é o que torna uma pilha de 32 blocos treinável."
        ],
        "takeaway": "Toda subcamada lê o stream e soma a ele. Nada sobrescreve.",
        "flows": [
          "\" France\"",
          "ainda lá"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Num modelo de 32 blocos, você zera a saída do MLP do bloco 12. O que entra no bloco 13?",
        "options": [
          "Um vetor de zeros, então o resto do modelo não recebe nada",
          "O stream como estava depois da attention do bloco 12; só falta a soma do MLP",
          "O embedding original do token, como se os blocos 1–12 não tivessem rodado",
          "Nada: o modelo não consegue rodar sem essa saída"
        ],
        "why": "O resultado do MLP é somado ao stream. Somar zero deixa o stream como estava, então tudo o que os blocos anteriores escreveram continua lá."
      },
      {
        "q": "Por que cada bloco soma ao stream em vez de substituí-lo?",
        "options": [
          "Para usar menos memória de GPU",
          "Para a attention ver tokens futuros",
          "Para informações anteriores sobreviverem e o sinal de treino fluir direto numa pilha funda"
        ],
        "why": "A soma de volta mantém um caminho direto de baixo até em cima: a informação se preserva na subida e os gradientes passam na descida."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "O MLP: onde moram os fatos",
    "summary": "A attention avisa \" France\" que ele vem após \"capital of\"; o MLP trabalha só nesse token, reconhece o padrão e soma uma direção \"Paris\" ao stream.",
    "nodes": {
      "in": {
        "label": "Stream entra",
        "sub": "\" France\" + contexto"
      },
      "up": {
        "label": "Detectores",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Escreve de volta",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Stream sai",
        "sub": "mesmos 4.096 números"
      },
      "pred": {
        "label": "Próximo token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "mantido",
      "o-p": "blocos acima"
    },
    "steps": [
      {
        "title": "Contexto entrou, conhecimento ainda não",
        "text": [
          "No prompt em andamento, a attention já avisou o token \" France\" de que ele vem após \"The capital of\". O stream agora diz <em>qual</em> pergunta foi feita.",
          "Ele ainda não tem a resposta. A seguir vem o <b>MLP</b> do bloco, que trabalha em cada token separadamente."
        ],
        "metrics": [
          {
            "label": "Tamanho do stream",
            "value": "4.096"
          }
        ],
        "callout": "sabe: \" France\" segue \"The capital of\""
      },
      {
        "title": "Alargar: 11.008 detectores",
        "text": [
          "O MLP primeiro multiplica os 4.096 números por uma matriz que os alarga para 11.008. Cada um desses números é um <b>detector</b>: ele pontua o quanto o stream bate com um padrão aprendido."
        ],
        "subs": {
          "up": "11.008 scores de padrão"
        },
        "metrics": [
          {
            "label": "Entrada",
            "value": "4.096"
          },
          {
            "label": "Detectores",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 entram"
        ]
      },
      {
        "title": "Quase todos ficam quietos, poucos disparam",
        "text": [
          "Uma <b>ativação</b> (uma curva, como ReLU) silencia scores fracos. Para \" France\" neste contexto, poucos detectores disparam forte, como o ajustado para \"capital of + France\".",
          "O resto fica perto de zero, então não soma nada."
        ],
        "subs": {
          "up": "poucos disparam, maioria ≈ 0"
        },
        "callout": "dispara: \"capital of\" + \"France\""
      },
      {
        "title": "Escrever de volta: somar a direção \"Paris\"",
        "text": [
          "Uma segunda matriz encolhe 11.008 de volta para 4.096. Cada detector que disparou soma sua própria direção ao stream; este soma uma direção que significa \"Paris\".",
          "A entrada é <b>mantida</b> no caminho residual; o MLP só soma."
        ],
        "subs": {
          "out": "+ direção \"Paris\""
        },
        "flows": [
          "disparou",
          "+ \"Paris\"",
          "entrada"
        ]
      },
      {
        "title": "Uma tabela gigante de consulta",
        "text": [
          "Leia isso como uma <b>memória chave-valor</b>: cada detector é uma chave (um padrão), a direção escrita de volta é o valor. O MLP com porta (SwiGLU) do Llama tem 3 matrizes de 4.096 × 11.008: 135 milhões de pesos por bloco, 4,3 bilhões nos 32 blocos.",
          "Isso dá cerca de dois terços do modelo inteiro."
        ],
        "subs": {
          "up": "chaves: 11.008 padrões",
          "down": "valores: o que somar"
        },
        "metrics": [
          {
            "label": "Pesos MLP / bloco",
            "value": "135 M"
          },
          {
            "label": "Nos 32 blocos",
            "value": "4,3 B de ~7 B"
          }
        ]
      },
      {
        "title": "Blocos acima usam o fato",
        "text": [
          "Mais acima, a attention copia o sinal \"Paris\" para o último token, \" is\". No topo, o modelo prevê \" Paris\" com probabilidade 0,92.",
          "A attention move informação <b>entre tokens</b>; o MLP adiciona conhecimento dentro de um só."
        ],
        "takeaway": "A attention reúne contexto; o MLP consulta o que sabe e soma.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pesquisadores querem alterar o modelo para que ele ache que a Torre Eiffel fica em Roma. Onde devem olhar primeiro?",
        "options": [
          "No vocabulário do tokenizer",
          "Nos pesos do MLP dos blocos em que o fato é recuperado",
          "Na máscara causal",
          "No softmax final"
        ],
        "why": "Fatos assim ficam guardados sobretudo como padrões chave-valor nos pesos do MLP; métodos de edição como o ROME alteram poucos pesos do MLP para reescrever um fato."
      },
      {
        "q": "O que o MLP faz que a attention não consegue?",
        "options": [
          "Olhar para tokens anteriores",
          "Adicionar conhecimento guardado ao vetor de um token, sem olhar outros tokens",
          "Escolher o próximo token"
        ],
        "why": "A attention é a única parte que mistura tokens. O MLP trabalha em cada token isolado e soma o que seus pesos memorizaram."
      }
    ]
  },
  "layer-norm": {
    "title": "Mantendo os números na faixa",
    "summary": "Pequeno crescimento se acumula em 32 camadas até estourar fp16; uma normalização antes de cada subcamada reescala o que ela lê para tamanho 1.",
    "nodes": {
      "vin": {
        "label": "Vetor do stream",
        "sub": "tamanho 1"
      },
      "stack": {
        "label": "32 camadas",
        "sub": "sem norm: cada ×3"
      },
      "boom": {
        "label": "Tamanho no topo",
        "sub": "camada 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "divide pelo tamanho"
      },
      "sub": {
        "label": "Attention ou MLP",
        "sub": "entrada de tamanho 1"
      }
    },
    "edges": {
      "v-s": "sem norm",
      "n-u": "tamanho 1"
    },
    "steps": [
      {
        "title": "Cada camada pode mudar a escala",
        "text": [
          "Meça um vetor pelo seu <b>tamanho</b>: a raiz da média dos quadrados (RMS) de seus números. O vetor de um token entra na pilha com tamanho 1.",
          "Agora suponha que cada camada acabe deixando o vetor 3 vezes maior. Pouco, mas se acumula."
        ],
        "metrics": [
          {
            "label": "Tamanho inicial",
            "value": "1"
          },
          {
            "label": "Por camada",
            "value": "×3"
          }
        ],
        "flows": [
          "tamanho 1"
        ]
      },
      {
        "title": "Crescimento acumulado explode",
        "text": [
          "Após 10 camadas, o tamanho é 3¹⁰ = 59.049. Após 11 é 177.147, acima de 65.504, o maior número que fp16 (meia precisão) comporta.",
          "Os valores viram infinito e o treino quebra. Isso é uma ativação <b>explodindo</b>."
        ],
        "metrics": [
          {
            "label": "Camada 11",
            "value": "177.147"
          },
          {
            "label": "Máx. fp16",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...e encolher some até virar nada",
        "text": [
          "O oposto é tão ruim quanto. Se cada camada reduz o tamanho à metade, após 32 camadas sobra 0,5³² ≈ 0,0000000002.",
          "O sinal <b>desaparece</b> em ruído de arredondamento, e o topo da pilha quase não enxerga nada."
        ],
        "subs": {
          "stack": "sem norm: cada ×0,5",
          "boom": "camada 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Por camada",
            "value": "×0,5"
          },
          {
            "label": "Camada 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normalize antes de cada subcamada",
        "text": [
          "A solução: antes de a attention ou o MLP lerem o stream, <b>normalize</b> uma cópia. O Llama usa RMSNorm: divide cada número pela RMS do vetor.",
          "Vetor exemplo [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67, 1,33, −1,33, 0]"
      },
      {
        "title": "Qualquer tamanho entra, tamanho 1 sai",
        "text": [
          "Um vetor 3 vezes menor, [2, 4, −4, 0] com RMS 3, sai exatamente igual: [0,67, 1,33, −1,33, 0]. A direção sobrevive; a escala some.",
          "Depois cada um dos 4.096 números é multiplicado por um <b>ganho</b> aprendido, para o modelo ainda escolher sua escala."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, depois × ganho"
        },
        "metrics": [
          {
            "label": "Ganhos por norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 norms pequenas mantêm 32 camadas estáveis",
        "text": [
          "No Llama-2-7B há uma norm antes de cada attention e de cada MLP, mais uma no topo: 32 × 2 + 1 = 65. Esse arranjo <b>pre-norm</b> é o que LLMs modernos usam.",
          "Juntas elas guardam só 65 × 4.096 = 266.240 pesos, quase nada perto de 7 bilhões."
        ],
        "takeaway": "Reescale o que cada subcamada lê e uma pilha de 32 camadas continua treinável.",
        "subs": {
          "norm": "65 norms no modelo",
          "stack": "toda subcamada lê tamanho 1",
          "boom": "norm final: tamanho 1 no topo"
        },
        "labels": {
          "v-s": "com norms"
        },
        "metrics": [
          {
            "label": "Norms",
            "value": "65"
          },
          {
            "label": "Pesos delas",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "A RMSNorm (ganho 1) recebe [3, 6, −6, 0]. O que ela devolve?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67, 1,33, −1,33, 0]",
          "[0,5, 1, −1, 0]",
          "[0,33, 0,67, −0,67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, e cada número ÷ 4,5 dá a mesma direção em tamanho 1."
      },
      {
        "q": "A loss do seu modelo de 48 camadas vira NaN após algumas centenas de steps em fp16. Qual é o culpado mais provável?",
        "options": [
          "O vocabulário é pequeno demais",
          "Ativações crescendo camada após camada até estourar, ex. normalização ausente ou mal posicionada",
          "A máscara causal deixa tokens verem o futuro"
        ],
        "why": "O crescimento se acumula com a profundidade; acima de 65.504 um valor fp16 vira infinito e depois NaN. Normalizar antes de cada subcamada evita isso."
      }
    ]
  },
  "positions-rope": {
    "title": "Ordem das palavras: girando posições",
    "summary": "Sozinha, a attention não distingue \"dog bites man\" de \"man bites dog\"; o RoPE gira cada query e key num ângulo dado pela posição, então os scores dependem da distância.",
    "nodes": {
      "sa": {
        "label": "Frase A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Frase B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "sem posições"
      },
      "same": {
        "label": "Resultado",
        "sub": "mesmo score a qualquer distância"
      },
      "k": {
        "label": "Key",
        "sub": "posição 2"
      },
      "q": {
        "label": "Query",
        "sub": "posição 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "giro: posição × 10°"
      },
      "dot": {
        "label": "Produto escalar",
        "sub": "o score de attention"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "comparar"
    },
    "steps": [
      {
        "title": "A attention sozinha ignora a ordem",
        "text": [
          "\"dog bites man\" e \"man bites dog\" usam os mesmos três vetores de token. Sem posições, o score entre dois tokens é o mesmo estejam a 1 ou 2 palavras de distância.",
          "Por si só, a attention é <b>cega à ordem</b>: compara conteúdo, não lugares."
        ],
        "metrics": [
          {
            "label": "Sentido",
            "value": "oposto"
          },
          {
            "label": "Scores",
            "value": "iguais a qualquer distância"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "iguais"
        ]
      },
      {
        "title": "Gire cada vetor pela posição",
        "text": [
          "O <b>RoPE</b> (rotary position embedding) divide cada query e key de 128 números em 64 pares e trata cada par como uma seta num mostrador.",
          "Ele gira a seta por posição × um ângulo. Num exemplo de 10° por posição, a key na posição 2 gira 20° e a query na posição 7 gira 70°."
        ],
        "subs": {
          "k": "posição 2: 20°",
          "q": "posição 7: 70°"
        },
        "metrics": [
          {
            "label": "Pares por head",
            "value": "64"
          },
          {
            "label": "Ângulo exemplo",
            "value": "10° / posição"
          }
        ],
        "flows": [
          "gira 20°",
          "gira 70°"
        ]
      },
      {
        "title": "Só a distância conta",
        "text": [
          "O produto escalar de duas setas depende do ângulo entre elas: 70° − 20° = 50°, que é (7 − 2) × 10°.",
          "Assim o score enxerga a <b>posição relativa</b>, 5 tokens atrás, não a absoluta."
        ],
        "subs": {
          "dot": "definido pelos 50°"
        },
        "flows": [
          "50° entre si"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Mesma distância, mesmo score",
        "text": [
          "Mova os dois tokens 100 posições adiante, para 102 e 107. Eles giram 1.020° e 1.070°, ainda a 50° um do outro, então o score é o <b>mesmo</b>.",
          "Um padrão aprendido como \"olhe 5 atrás\" funciona em qualquer ponto do contexto de 4.096 tokens."
        ],
        "subs": {
          "k": "pos 102: 1.020°",
          "q": "pos 107: 1.070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Distância",
            "value": "5 tokens"
          },
          {
            "label": "Score",
            "value": "inalterado"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° entre si"
        ]
      },
      {
        "title": "64 mostradores em 64 velocidades",
        "text": [
          "No modelo real, cada par gira na própria <b>frequência</b>. O mais rápido gira cerca de 57° por posição e acompanha a palavra vizinha; o mais lento gira só cerca de 27° em todas as 4.096 posições e acompanha longas distâncias.",
          "O RoPE não adiciona pesos; ele gira queries e keys, nunca values."
        ],
        "takeaway": "Gire queries e keys pela posição, e todo score sabe a distância entre dois tokens.",
        "subs": {
          "rope": "64 pares, 64 velocidades"
        },
        "metrics": [
          {
            "label": "Par mais rápido",
            "value": "57° / posição"
          },
          {
            "label": "Par mais lento",
            "value": "27° em 4.096"
          },
          {
            "label": "Pesos extras",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Com RoPE, uma query na posição 30 olha para uma key na posição 25. Mais tarde os mesmos tokens ficam em 1.030 e 1.025. Como os dois scores de attention se comparam?",
        "options": [
          "O posterior é menor, porque as posições são maiores",
          "São iguais, porque só importa a distância de 5 tokens",
          "O posterior é maior, porque girou mais",
          "O RoPE não lida com posições acima de 1.024"
        ],
        "why": "Ambos os vetores giram 1.000 × ângulo a mais, então o ângulo entre eles, e o produto escalar, continuam iguais."
      },
      {
        "q": "O que o RoPE muda dentro da attention?",
        "options": [
          "Soma um vetor de posição aprendido a cada embedding de token",
          "Gira as queries e keys por um ângulo definido pela posição delas",
          "Reordena os tokens antes da attention"
        ],
        "why": "O RoPE gira só queries e keys; values e embeddings ficam intactos, e ele não tem pesos próprios."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Do último vetor ao próximo token",
    "summary": "O vetor de \" is\" vira 32.000 scores, o softmax transforma em probabilidades, \" Paris\" leva 0,92 e é escolhido, anexado, e o loop roda de novo.",
    "nodes": {
      "last": {
        "label": "Último vetor",
        "sub": "\" is\" · bloco 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logits",
        "sub": "32.000 scores"
      },
      "soft": {
        "label": "Softmax",
        "sub": "probabilidades, soma 1"
      },
      "pick": {
        "label": "Escolher",
        "sub": "um token"
      },
      "next": {
        "label": "Próximo token",
        "sub": "\" Paris\" · GPT-2 id 6342"
      }
    },
    "edges": {
      "g-s": "exp, divide",
      "n-l": "anexa, roda de novo"
    },
    "steps": [
      {
        "title": "Só a última posição prevê",
        "text": [
          "O prompt da Ana \"The capital of France is\" tem 5 tokens, cada um com seu stream. Para adivinhar o que vem a seguir, o modelo usa o stream da <b>última posição</b>, \" is\", após todos os 32 blocos."
        ],
        "metrics": [
          {
            "label": "Tokens do prompt",
            "value": "5"
          },
          {
            "label": "Vetor",
            "value": "4.096 números"
          }
        ]
      },
      {
        "title": "Um score por token do vocabulário",
        "text": [
          "O vetor é normalizado mais uma vez e multiplicado pela matriz de unembedding, 4.096 × 32.000 = 131 milhões de pesos. Sai um score por token do vocabulário: um <b>logit</b>.",
          "Um logit maior significa \"encaixa melhor aqui\". Logits podem ser qualquer número, até negativos."
        ],
        "metrics": [
          {
            "label": "Vocabulário",
            "value": "32.000"
          },
          {
            "label": "Matriz",
            "value": "131 M pesos"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logits"
        ],
        "callout": "exemplo: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "O softmax gera probabilidades",
        "text": [
          "O <b>softmax</b> eleva e a cada logit e divide pelo total, então todos os 32.000 valores ficam positivos e somam 1.",
          "Uma diferença de 3,4 entre \" Paris\" e \" the\" vira uma razão de e³·⁴ ≈ 30: 0,92 contra 0,03 (arredondado)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Total",
            "value": "1,00"
          }
        ],
        "flows": [
          "probabilidades"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · resto 0,02"
      },
      {
        "title": "Escolher: pegar o do topo ou rolar os dados",
        "text": [
          "Greedy decoding pega sempre o token do topo. O <b>sampling</b> sorteia um conforme a probabilidade: \" Paris\" 92 vezes em 100, outro 8 vezes.",
          "O curso de FDE cobre estratégias de sampling (top-k, top-p) em profundidade em <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">Como um LLM escreve, um token por vez</a>."
        ],
        "subs": {
          "pick": "\" Paris\" 92 em 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "A temperatura remodela as chances",
        "text": [
          "Antes do softmax, os logits são divididos pela <b>temperatura</b> T. Em T = 0,5 as diferenças dobram e \" Paris\" sobe para 0,998.",
          "Em T = 2 as diferenças caem pela metade: \" Paris\" cai e azarões vencem mais vezes. T baixo para fatos e código, T mais alto para variedade."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 em 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "menor"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Anexe e rode de novo",
        "text": [
          "\" Paris\" (GPT-2 id 6342) é anexado. O prompt agora tem 6 tokens, e a pilha inteira roda de novo para escolher o token 7.",
          "Um token por passada completa: esse loop é geração <b>autorregressiva</b>."
        ],
        "takeaway": "Último vetor → 32.000 logits → softmax → escolher um → anexar → repetir.",
        "subs": {
          "last": "6 tokens agora",
          "soft": "probabilidades, soma 1"
        },
        "metrics": [
          {
            "label": "Tokens do prompt",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O logit do token A é 2,3 maior que o do token B (e²·³ ≈ 10). Em temperatura 1, como suas probabilidades se comparam?",
        "options": [
          "A é cerca de 2,3 vezes mais provável que B",
          "A é cerca de 10 vezes mais provável que B",
          "A probabilidade de A é 2,3 pontos maior",
          "Não dá para saber sem os outros 31.998 logits"
        ],
        "why": "O softmax divide ambos pelo mesmo total, então a razão entre duas probabilidades é e elevado à diferença dos logits, sejam quais forem os outros logits."
      },
      {
        "q": "Uma ferramenta de autocompletar código deve dar sempre a mesma continuação, a mais provável. Qual configuração serve?",
        "options": [
          "Temperatura 2",
          "Temperatura perto de 0 (ou greedy decoding)",
          "Um vocabulário maior"
        ],
        "why": "Temperatura baixa amplia as diferenças até o token do topo levar quase toda a probabilidade; greedy decoding o pega direto."
      }
    ]
  }
});
