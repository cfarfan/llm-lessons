// Português (Brasil): lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Texto vira ids de token",
    "summary": "O prompt da Ana é cortado em 5 pedaços conhecidos e trocado por 5 números; uma palavra rara é cortada em pedaços menores.",
    "nodes": {
      "ana": {
        "label": "Prompt da Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "corta o texto em pedaços"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabulário",
        "sub": "cada pedaço tem um id"
      },
      "ids": {
        "label": "IDs de token",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Como os pedaços nascem",
        "sub": "junte o par mais frequente, várias vezes"
      }
    },
    "edges": {
      "a-t": "texto",
      "t-p": "dividir",
      "p-v": "consultar",
      "v-i": "ids"
    },
    "steps": [
      {
        "title": "Um modelo não consegue ler letras",
        "text": [
          "O modelo só faz aritmética, então os 24 caracteres da Ana precisam virar números primeiro.",
          "O <b>tokenizer</b> faz isso. Ele roda antes e depois do modelo, transformando texto em números e números de volta em texto."
        ],
        "metrics": [
          {
            "label": "Caracteres",
            "value": "24"
          }
        ],
        "flows": [
          "texto"
        ]
      },
      {
        "title": "Cortar em pedaços conhecidos",
        "text": [
          "O tokenizer corta o texto em pedaços que já viu antes. Cada pedaço é um <b>token</b>.",
          "Palavras comuns são um token cada, e o espaço antes da palavra pertence a ela: \" capital\", não \"capital\". 24 caracteres, 5 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          },
          {
            "label": "Caracteres por token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 tokens"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Cada pedaço tem um id",
        "text": [
          "A lista fixa de todos os pedaços que o tokenizer conhece é o seu <b>vocabulário</b>. A posição de cada pedaço na lista é o seu id.",
          "Na lista de 50.257 do GPT-2, \" France\" é 4881. Nosso modelo 7B tem sua própria lista de 32.000, com ids diferentes."
        ],
        "takeaway": "Texto → tokens → ids. O modelo só vê os ids.",
        "metrics": [
          {
            "label": "Vocabulário GPT-2",
            "value": "50.257"
          },
          {
            "label": "Modelo 7B",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Uma palavra rara se divide em pedaços",
        "text": [
          "Ana digita <em>counterintuitively</em>. Ela não está no vocabulário do GPT-2 como um pedaço só, então é cortada em partes conhecidas: counter · intuitive · ly, 3 tokens.",
          "Pedaços menores que palavras são <b>subwords</b>. Qualquer texto pode ser soletrado com eles, até bytes isolados, então nenhuma palavra é desconhecida."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Palavras",
            "value": "1"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 tokens"
        ]
      },
      {
        "title": "Os pedaços foram aprendidos de texto",
        "text": [
          "Ninguém escreveu o vocabulário. O <b>Byte-pair encoding</b> começa de bytes isolados e vai juntando o par que mais aparece em muito texto, até a lista encher.",
          "Palavras frequentes ficam inteiras; as raras ficam em pedaços. Veja <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">Como texto vira tokens: Byte Pair Encoding</a>."
        ],
        "takeaway": "Texto comum custa poucos tokens; texto raro custa muitos.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 pedaços aprendidos"
        },
        "flows": [
          "merges"
        ],
        "callout": "\"t\" + \"h\" → \"th\", depois \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Um modelo tem contexto de 4.096 tokens. Mais ou menos quantas palavras em inglês cabem?",
        "options": [
          "Exatamente 4.096",
          "Cerca de 3.000, já que palavras comuns são um token e as mais raras levam vários",
          "Cerca de 16.000, um por caractere",
          "Depende só do número de frases"
        ],
        "why": "Limites são contados em tokens, não em palavras. O inglês tem em média cerca de 0,75 palavra por token, então 4.096 tokens dão cerca de 3.000 palavras."
      },
      {
        "q": "Um time troca para um modelo com outro tokenizer e continua enviando os ids de token do modelo antigo. O que acontece?",
        "options": [
          "Nada, os ids são padrão entre modelos",
          "Os ids apontam para pedaços diferentes no novo vocabulário, então o modelo lê lixo",
          "O modelo novo converte automaticamente",
          "Só palavras raras são afetadas"
        ],
        "why": "Cada tokenizer tem seu próprio vocabulário e numeração. 4881 é \" France\" no GPT-2 e outra coisa em outro modelo: envie sempre texto, ou ids do tokenizer certo."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Cada id vira um vetor",
    "summary": "O token id 4881 (\" France\" na numeração do GPT-2) escolhe uma linha de 4.096 números. Num esboço 2D, palavras parecidas ficam perto e o passo de man a woman é o mesmo de king a queen.",
    "nodes": {
      "id": {
        "label": "Token id",
        "sub": "GPT-2 id 4881 = \" France\""
      },
      "table": {
        "label": "Tabela de embedding",
        "sub": "32.000 linhas × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "linha 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "perto de France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "linha 4881",
      "t-f": "vetor",
      "f-i": "perto",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Esboço 2D simples do espaço vetorial"
    },
    "steps": [
      {
        "title": "Um id escolhe uma linha",
        "text": [
          "O modelo guarda uma tabela com uma linha por token do vocabulário: 32.000 linhas de 4.096 números. O id 4881 (\" France\" na numeração do GPT-2, mantido aqui como rótulo) escolhe a linha 4881.",
          "Essa linha é o <b>embedding</b> do token, um vetor: uma lista de números que você também pode ler como um ponto no espaço."
        ],
        "metrics": [
          {
            "label": "Tabela",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Números",
            "value": "≈ 131 milhões"
          }
        ],
        "flows": [
          "4881",
          "4.096 números"
        ],
        "callout": "linha 4881: 0,012, −0,31, 0,27, … (4.096)"
      },
      {
        "title": "Palavras usadas igual ficam perto",
        "text": [
          "Esprema 4.096 dimensões num esboço 2D e France cai bem ao lado de Italy: ambas aparecem nos mesmos tipos de frase.",
          "A proximidade é medida pelo ângulo entre vetores, a <b>similaridade de cosseno</b>. Veja <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Embeddings e similaridade de cosseno</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "perto"
          }
        ],
        "flows": [
          "parecidos"
        ]
      },
      {
        "title": "Um deslocamento pode ter significado",
        "text": [
          "Neste esboço simples, man fica em (1, 1) e woman em (1, 3). O deslocamento entre eles, (0, 2), é uma <b>direção</b>.",
          "Direções no espaço podem representar ideias: aqui, grosso modo, \"masculino → feminino\"."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "O mesmo deslocamento funciona em outro lugar",
        "text": [
          "King fica em (5, 1). Some o mesmo (0, 2) e você cai em (5, 3): queen.",
          "Logo, king − man + woman ≈ queen. Essa <b>aritmética vetorial</b> funciona só de forma aproximada em modelos reais, mas mostra que o significado fica guardado como geometria."
        ],
        "takeaway": "Significado parecido → pontos próximos; uma relação → uma direção.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Ninguém posicionou esses pontos",
        "text": [
          "A tabela começa com números aleatórios. O treino ajusta cada linha, como qualquer outro peso, até tokens usados em contextos parecidos ganharem vetores parecidos.",
          "Portanto embeddings são <b>aprendidos</b>: 131 milhões dos 7 bilhões de parâmetros do nosso modelo vivem nesta única tabela."
        ],
        "takeaway": "Um embedding é uma linha aprendida de números; sua posição carrega significado.",
        "subs": {
          "table": "aprendida no treino"
        },
        "metrics": [
          {
            "label": "Tabela",
            "value": "≈ 131 M parâmetros"
          },
          {
            "label": "Fatia dos 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "linha aprendida"
        ]
      }
    ],
    "quiz": [
      {
        "q": "No espaço de embeddings de um modelo, \"Monday\" e \"Tuesday\" ficam muito perto. Por quê?",
        "options": [
          "Alguém agrupou os dias da semana à mão",
          "Eles aparecem em contextos muito parecidos no texto de treino",
          "Os ids de token deles são vizinhos",
          "Eles têm o mesmo número de letras"
        ],
        "why": "Embeddings são aprendidos pelo uso. Palavras que ocupam os mesmos espaços nas frases são empurradas para vetores parecidos."
      },
      {
        "q": "Um modelo tem vocabulário de 50.000 tokens e vetores de 1.024 números. Qual é o tamanho da tabela de embeddings?",
        "options": [
          "51.024 números",
          "Cerca de 51 milhões de números",
          "Cerca de 1 bilhão de números",
          "1.024 números"
        ],
        "why": "Uma linha por token, uma coluna por dimensão: 50.000 × 1.024 = 51.200.000 ≈ 51 milhões de números."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Por que ler uma palavra por vez falhou",
    "summary": "Um modelo antigo lê uma frase de 20 palavras uma por uma e já esqueceu o sujeito quando chega ao verbo.",
    "nodes": {
      "w2": {
        "label": "Palavra 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Memória 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Memória 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Memória 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Palavra 20",
        "sub": "\"are\" ou \"is\"?"
      },
      "sent": {
        "label": "A frase",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "grava",
      "m2-10": "8 palavras",
      "m10-19": "9 palavras",
      "m19-v": "chute",
      "att": "olhar atrás"
    },
    "steps": [
      {
        "title": "O verbo depende da palavra 2",
        "text": [
          "Para escrever a palavra 20 corretamente, um modelo precisa lembrar a palavra 2: \"keys\" está no plural, então o verbo é \"are\", não \"is\".",
          "Uma ligação entre palavras distantes é uma <b>dependência de longo alcance</b>. A linguagem é cheia delas."
        ],
        "metrics": [
          {
            "label": "Distância",
            "value": "18 palavras"
          }
        ]
      },
      {
        "title": "Uma palavra por vez, uma memória",
        "text": [
          "Uma rede recorrente (RNN) lê a palavra 1, depois a 2, depois a 3, atualizando uma memória de tamanho fixo após cada uma. Essa memória é o <b>hidden state</b>.",
          "\"keys\" é gravada com força na palavra 2."
        ],
        "metrics": [
          {
            "label": "\"keys\" na memória",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "memória"
        ]
      },
      {
        "title": "Cada palavra nova sobrescreve um pouco",
        "text": [
          "A memória tem o mesmo tamanho qualquer que seja a frase, então cada nova palavra empurra conteúdo antigo para fora. Digamos que 80% sobreviva a cada palavra (número ilustrativo): após 8 palavras, sobra 0,8⁸ ≈ 17% de \"keys\".",
          "Versões com portas chamadas <b>LSTMs</b> preservam mais, mas textos longos ainda desbotam."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" na memória",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 por palavra"
        ]
      },
      {
        "title": "Na palavra 20, o sujeito sumiu",
        "text": [
          "Após 17 atualizações, sobram só 0,8¹⁷ ≈ 2%. Os substantivos mais próximos são \"house\" e \"winter\", então o modelo escreve \"is\". Errado.",
          "O treino não consegue corrigir fácil: a culpa que volta 18 passos encolhe do mesmo jeito, o <b>vanishing gradient</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (errado)"
        },
        "metrics": [
          {
            "label": "\"keys\" na memória",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "apagando",
          "\"is\""
        ]
      },
      {
        "title": "E ainda é lento",
        "text": [
          "A palavra 20 não pode começar até a 19 terminar. Uma frase de 20 palavras são 20 passos em fila, e um texto de 4.096 tokens são 4.096 passos.",
          "Esse trabalho <b>sequencial</b> deixa uma GPU, feita para fazer milhares de coisas de uma vez, quase ociosa."
        ],
        "metrics": [
          {
            "label": "Passos em fila",
            "value": "20"
          },
          {
            "label": "Ao mesmo tempo",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "A solução: olhar direto para trás",
        "text": [
          "E se a palavra 20 pudesse olhar direto para cada palavra anterior em vez de um resumo apagado? Isso é <b>attention</b>: \"are\" encontra \"keys\" em um salto.",
          "Todas as posições podem fazer isso ao mesmo tempo, o que combina com GPUs. O próximo passo do curso é todo sobre isso."
        ],
        "takeaway": "Uma memória contínua desbota e roda em fila; a attention olha direto para trás e em paralelo.",
        "subs": {
          "verb": "\"are\" (certo)"
        },
        "metrics": [
          {
            "label": "Saltos até palavra 2",
            "value": "1"
          },
          {
            "label": "Em paralelo",
            "value": "todas as 20"
          }
        ],
        "flows": [
          "olhar atrás"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma RNN precisa resumir um contrato de 2.000 palavras. Qual parte tem mais chance de errar?",
        "options": [
          "O último parágrafo",
          "Detalhes das primeiras páginas, quando chegar ao fim",
          "Nada: a memória dela cresce com o texto",
          "Só os números"
        ],
        "why": "A memória dela tem tamanho fixo e é sobrescrita palavra por palavra, então detalhes iniciais desbotam mais até o fim."
      },
      {
        "q": "Além de esquecer, por que RNNs eram difíceis de treinar em datasets enormes?",
        "options": [
          "Elas precisam de dados rotulados",
          "Cada palavra espera a anterior, então o trabalho não pode ser espalhado pelos muitos núcleos de uma GPU",
          "Elas não conseguem usar gradientes",
          "Elas só funcionam em palavras curtas"
        ],
        "why": "Passos sequenciais não podem rodar ao mesmo tempo. A attention processa todas as posições em paralelo, por isso os transformers conseguiram escalar."
      }
    ]
  }
});
