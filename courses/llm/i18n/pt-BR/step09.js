// Português (Brasil): lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Tokens de pensamento são memória de trabalho",
    "summary": "Ana pede 17 × 24: respondendo de supetão o modelo erra, escrevendo passo a passo ele chega a 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pede uma conta"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "32 camadas por token"
      },
      "direct": {
        "label": "Resposta direta",
        "sub": "sem passos escritos"
      },
      "pad": {
        "label": "Rascunho",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Resposta final",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "direto",
      "m-p": "escreve",
      "p-m": "relê",
      "m-f": "resposta"
    },
    "steps": [
      {
        "title": "Mesmo trabalho para cada token",
        "text": [
          "Ana pergunta ao modelo de chat: \"Quanto é 17 × 24?\" O modelo gera um token por vez.",
          "Cada token recebe exatamente um <b>forward pass</b>: as mesmas 32 camadas, a mesma quantidade de conta, seja o token \"o\" ou a parte difícil de uma conta."
        ],
        "metrics": [
          {
            "label": "Camadas por token",
            "value": "32"
          },
          {
            "label": "Pergunta",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Responder direto dá errado",
        "text": [
          "Se precisar responder na hora, o modelo tem que fazer a multiplicação inteira dentro das passadas do primeiro ou dos dois primeiros tokens da resposta.",
          "Esse <b>orçamento fixo</b> não basta aqui: ele escreve 418, que parece certo mas está errado."
        ],
        "subs": {
          "direct": "418 (errado)"
        },
        "metrics": [
          {
            "label": "Resposta",
            "value": "418"
          },
          {
            "label": "Correto",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Escreva os passos em vez disso",
        "text": [
          "Agora o modelo escreve a conta antes: \"17 × 20 = 340\". Esse raciocínio escrito é uma <b>cadeia de pensamento</b>.",
          "Cada passo é pequeno o bastante para acertar em poucas passadas, e cada token escrito compra mais um forward pass."
        ],
        "metrics": [
          {
            "label": "Passo 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Tokens escritos são lidos de volta",
        "text": [
          "Cada token novo presta atenção a todos os anteriores, então \"340\" continua disponível enquanto o modelo calcula \"17 × 4 = 68\".",
          "O texto que ele escreveu funciona como <b>memória de trabalho</b>: resultados parciais ficam na página, não espremidos numa passada."
        ],
        "takeaway": "O que o modelo escreve, ele consegue ler de novo no próximo token.",
        "subs": {
          "pad": "340 e 68"
        },
        "metrics": [
          {
            "label": "Passo 1",
            "value": "340"
          },
          {
            "label": "Passo 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Mais tokens, mais computação, resposta certa",
        "text": [
          "Somar os dois resultados guardados, 340 + 68, dá 408. Certo.",
          "Esses <b>tokens de pensamento</b> extras custam tempo, mas deixam o modelo gastar mais computação numa pergunta difícil e guardar resultados parciais."
        ],
        "takeaway": "Tokens de pensamento trocam tempo por computação e memória.",
        "metrics": [
          {
            "label": "Direto",
            "value": "418 ✗"
          },
          {
            "label": "Passo a passo",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo erra \"Quanto é 38 × 46?\" quando mandam responder só o número, e acerta quando pode mostrar a conta. Por quê?",
        "options": [
          "Mostrar a conta deixa o forward pass de cada token maior",
          "Cada passo escrito soma forward passes e mantém resultados parciais no texto que ele relê",
          "Mostrar a conta liga uma calculadora embutida",
          "A resposta só com o número usa um modelo menor"
        ],
        "why": "A computação por token é fixa. Mais tokens significam mais passadas, e os passos escritos ficam no contexto como memória de trabalho."
      }
    ]
  },
  "test-time-compute": {
    "title": "Gastar mais na hora da resposta",
    "summary": "O mesmo modelo ganha mais tokens de pensamento ou mais tentativas: um problema difícil sobe de 20% para 78% de acerto, um fácil fica onde estava e a conta cresce.",
    "nodes": {
      "easy": {
        "label": "Pergunta fácil",
        "sub": "capital da França?",
        "tag": "Ana pergunta"
      },
      "hard": {
        "label": "Pergunta difícil",
        "sub": "geometria olímpica",
        "tag": "Ana pergunta"
      },
      "model": {
        "label": "Mesmo modelo",
        "sub": "pensa 0 tokens"
      },
      "vote": {
        "label": "Voto da maioria",
        "sub": "resposta mais comum"
      },
      "eacc": {
        "label": "Fácil: acerta",
        "sub": "95% das vezes"
      },
      "hacc": {
        "label": "Difícil: acerta",
        "sub": "20% das vezes"
      },
      "rule": {
        "label": "Gaste onde compensa",
        "sub": "fácil: responda já · difícil: pense"
      }
    },
    "edges": {
      "m-e": "resposta",
      "m-h": "resposta"
    },
    "steps": [
      {
        "title": "Duas perguntas, sem pensar",
        "text": [
          "Ana faz duas perguntas ao mesmo modelo e deixa responder na hora. Na fácil ele acerta 95% das vezes; num problema difícil de geometria, 20%.",
          "Quantos tokens ele pode pensar antes é seu <b>orçamento de pensamento</b>. Aqui é zero. (Todos os números da curva nesta lição são ilustrativos.)"
        ],
        "metrics": [
          {
            "label": "Tokens de pensamento",
            "value": "0"
          },
          {
            "label": "Difícil certa",
            "value": "20%"
          }
        ],
        "flows": [
          "fácil",
          "difícil",
          "Paris",
          "chute"
        ]
      },
      {
        "title": "Pense 1.000 tokens antes",
        "text": [
          "Agora cada resposta pode vir depois de 1.000 tokens de pensamento. A pergunta difícil salta para 45%; a fácil mal se mexe, de 95% para 96%.",
          "Computação gasta na hora de responder, não no treino, se chama <b>test-time compute</b>."
        ],
        "subs": {
          "model": "pensa 1.000 tokens",
          "eacc": "96% das vezes",
          "hacc": "45% das vezes"
        },
        "metrics": [
          {
            "label": "Tokens de pensamento",
            "value": "1.000"
          },
          {
            "label": "Difícil certa",
            "value": "45%"
          },
          {
            "label": "Espera",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "difícil",
          "1.000 tokens"
        ]
      },
      {
        "title": "Dez vezes mais, ganho menor",
        "text": [
          "Com 10.000 tokens a pergunta difícil chega a 70%. Dez vezes mais tokens compraram mais 25 pontos, quando os primeiros 1.000 já tinham comprado 25.",
          "Essa curva que achata são <b>retornos decrescentes</b>. No máximo 240 tokens/s, Ana agora espera pelo menos 42 segundos."
        ],
        "subs": {
          "model": "pensa 10.000 tokens",
          "hacc": "70% das vezes"
        },
        "metrics": [
          {
            "label": "Tokens de pensamento",
            "value": "10.000"
          },
          {
            "label": "Difícil certa",
            "value": "70%"
          },
          {
            "label": "Espera",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "difícil",
          "10.000 tokens"
        ]
      },
      {
        "title": "Ou pergunte 8 vezes e vote",
        "text": [
          "Outro jeito de gastar: amostre 8 respostas e fique com a mais comum. Respostas erradas se espalham; certas tendem a concordar.",
          "Esse <b>voto da maioria</b> eleva a pergunta difícil para 78%, com 8 amostras de 10.000 tokens cada: 8 vezes mais tokens."
        ],
        "subs": {
          "hacc": "78% das vezes"
        },
        "metrics": [
          {
            "label": "Amostras",
            "value": "8"
          },
          {
            "label": "Difícil certa",
            "value": "78%"
          },
          {
            "label": "Tokens",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 respostas",
          "5 de 8 batem"
        ]
      },
      {
        "title": "Gaste onde compensa",
        "text": [
          "Pensar 10.000 tokens sobre a capital da França continua dando 96%, a um custo muito maior.",
          "Por isso modelos de raciocínio usam um <b>orçamento adaptativo</b>: respondem perguntas fáceis na hora e pensam longo só nas difíceis. Muitas APIs deixam você definir o esforço."
        ],
        "takeaway": "Pensar mais ajuda problemas difíceis, custa tempo e dinheiro, e não faz nada pelos fáceis.",
        "subs": {
          "model": "orçamento por pergunta",
          "eacc": "95%, sem pensar"
        },
        "metrics": [
          {
            "label": "Fácil, 0 tokens",
            "value": "95%"
          },
          {
            "label": "Fácil, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "fácil",
          "Paris, já"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um bot de suporte responde \"Qual o horário de funcionamento?\" com o esforço de raciocínio no máximo. O que muda?",
        "options": [
          "As respostas ficam muito mais precisas",
          "Pouco ganho de precisão, mas respostas mais lentas e caras",
          "O modelo aprende melhor o horário para a próxima vez",
          "Nada: tokens de pensamento são grátis"
        ],
        "why": "Test-time compute compensa em problemas difíceis. Uma consulta simples já sai certa, então pensar a mais só soma latência e custo de tokens."
      },
      {
        "q": "Por que escolher a mais comum de 8 respostas amostradas vence pegar uma única amostra num problema difícil de matemática?",
        "options": [
          "As 8 amostras têm a média calculada num número melhor",
          "Respostas erradas tendem a divergir entre si, enquanto certas tendem a concordar",
          "Amostrar 8 vezes retreina o modelo"
        ],
        "why": "Erros se espalham por várias respostas erradas; caminhos corretos de raciocínio convergem no mesmo resultado, então a votação favorece o acerto."
      }
    ]
  }
});
