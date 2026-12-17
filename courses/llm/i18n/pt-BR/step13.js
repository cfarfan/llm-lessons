// Português (Brasil): lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Achando ideias dentro do modelo",
    "summary": "Um sparse autoencoder divide os 4.096 números de uma camada em features legíveis; uma acende para a Ponte Golden Gate, e aumentá-la faz o modelo falar quase só disso.",
    "nodes": {
      "text": {
        "label": "Texto de entrada",
        "sub": "\"névoa cobriu a ponte\""
      },
      "act": {
        "label": "Ativação da camada",
        "sub": "4.096 números por token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 features possíveis"
      },
      "feat": {
        "label": "Feature Golden Gate",
        "sub": "dispara com a ponte"
      },
      "out": {
        "label": "Resposta",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "camada 16",
      "a-s": "divide",
      "s-f": "uma feature",
      "f-a": "aumenta",
      "a-o": "próximos tokens"
    },
    "steps": [
      {
        "title": "Os números são uma mistura",
        "text": [
          "Dentro do modelo 7B, digamos na camada 16, cada token é um vetor de 4.096 números. Gostaríamos de ler o que o modelo está \"pensando\".",
          "Mas números isolados não correspondem a ideias isoladas: cada um reage a muitas coisas sem relação. Pesquisadores chamam isso de <b>polissemântico</b>."
        ],
        "metrics": [
          {
            "label": "Números",
            "value": "4.096"
          },
          {
            "label": "Ideias por número",
            "value": "muitas"
          }
        ],
        "flows": [
          "ponte"
        ]
      },
      {
        "title": "Divida o vetor em features",
        "text": [
          "Um <b>sparse autoencoder</b> é uma pequena rede extra treinada para reescrever cada vetor como soma de poucas direções de um dicionário grande, aqui 65.536 (ilustrativo; o maior da Anthropic tinha 34 milhões), e reconstruí-lo.",
          "\"Sparse\" quer dizer que só um punhado, cerca de 50 aqui (nos reais: algumas centenas), fica ativo para qualquer token."
        ],
        "metrics": [
          {
            "label": "Dicionário",
            "value": "65.536"
          },
          {
            "label": "Ativas por token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 números"
        ]
      },
      {
        "title": "Uma feature, uma ideia",
        "text": [
          "Muitas entradas acabam significando uma única coisa. No estudo de 2024 da Anthropic sobre o Claude 3 Sonnet, uma <b>feature</b> disparava na Ponte Golden Gate: o nome, descrições dela, \"a ponte vermelha em São Francisco\".",
          "Em \"The capital of France is\" ela fica em 0 (números ilustrativos)."
        ],
        "takeaway": "Features transformam 4.096 números embolados em ideias que você pode nomear.",
        "subs": {
          "feat": "texto de ponte: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Texto de ponte",
            "value": "0,9"
          },
          {
            "label": "Outro texto",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Aumente e o modelo muda",
        "text": [
          "Agora some a direção dessa feature de volta à ativação, travada em 10× seu valor normal máximo, em todo token. Isso é <b>steering</b> (direcionamento).",
          "Quando perguntaram \"Qual é a sua forma física?\", o modelo direcionado respondeu que era a Ponte Golden Gate."
        ],
        "subs": {
          "text": "\"Qual é a sua forma física?\"",
          "out": "\"Eu sou a Ponte Golden Gate…\""
        },
        "metrics": [
          {
            "label": "Força da feature",
            "value": "× 10"
          }
        ],
        "flows": [
          "pergunta",
          "× 10",
          "fala da ponte"
        ]
      },
      {
        "title": "Por que olhar por dentro",
        "text": [
          "Ler features mostra quais ideias estão ativas, por exemplo ligadas a engano ou código inseguro, e o steering testa se elas causam o comportamento.",
          "Essa área é a <b>interpretabilidade</b>. Ela é jovem: os dicionários de hoje explicam só parte do que um modelo faz."
        ],
        "takeaway": "Features nos deixam ler ideias no modelo e testá-las aumentando ou diminuindo.",
        "metrics": [
          {
            "label": "Ler",
            "value": "quais ideias"
          },
          {
            "label": "Direcionar",
            "value": "testar causa"
          }
        ],
        "flows": [
          "ler",
          "nomear"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Por que pesquisadores usam um sparse autoencoder em vez de ler os 4.096 números diretamente?",
        "options": [
          "Os números são criptografados",
          "Cada número mistura muitas ideias; o autoencoder acha direções que batem com uma ideia cada",
          "Faz o modelo rodar mais rápido",
          "Elimina a necessidade de treino"
        ],
        "why": "Neurônios isolados são polissemânticos. Reescrever o vetor como poucas features de um dicionário dá unidades que disparam cada uma para um conceito reconhecível."
      },
      {
        "q": "Um time encontra uma feature de \"língua francesa\" e a aumenta. O que eles esperam?",
        "options": [
          "Nada: features só descrevem, não mudam comportamento",
          "O modelo passa a escrever em francês ou sobre a França",
          "O modelo esquece inglês para sempre"
        ],
        "why": "Somar a direção de uma feature às ativações empurra o modelo para aquela ideia enquanto o steering está ligado; os pesos em si não mudam."
      }
    ]
  },
  "images-as-patches": {
    "title": "Imagens também viram tokens",
    "summary": "Ana envia uma foto 224 × 224: ela vira 196 tokens de patch que o mesmo transformer lê ao lado da pergunta dela.",
    "nodes": {
      "photo": {
        "label": "Foto da Ana",
        "sub": "224 × 224 pixels",
        "tag": "imagem"
      },
      "q": {
        "label": "Pergunta",
        "sub": "\"Que cidade é esta?\"",
        "tag": "texto"
      },
      "patches": {
        "label": "Patches",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "um ViT, em geral CLIP"
      },
      "proj": {
        "label": "Projetor",
        "sub": "→ 4.096 números cada"
      },
      "llm": {
        "label": "Modelo 7B",
        "sub": "o mesmo transformer"
      },
      "ans": {
        "label": "Resposta",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "corta 16 × 16",
      "pa-e": "196 patches",
      "q-l": "tokens de texto"
    },
    "steps": [
      {
        "title": "Uma foto e uma pergunta",
        "text": [
          "Ana envia a foto de uma torre alta de ferro e pergunta: \"Que cidade é esta?\" O modelo 7B só lê vetores de token de 4.096 números.",
          "Um modelo que aceita imagens (ou áudio) além de texto é <b>multimodal</b>. O truque é fazer a imagem parecer tokens."
        ],
        "metrics": [
          {
            "label": "Imagem",
            "value": "224 × 224 px"
          },
          {
            "label": "Modelo lê",
            "value": "só tokens"
          }
        ],
        "flows": [
          "Que cidade…"
        ]
      },
      {
        "title": "Corte a imagem em quadrados",
        "text": [
          "Fatie a foto em quadrados de 16 × 16 pixels. 224 ÷ 16 = 14, então você obtém uma grade 14 × 14: 196 quadrados.",
          "Cada quadrado é um <b>patch</b>: 16 × 16 pixels × 3 cores = 768 números. Patches fazem na imagem o papel das palavras no texto."
        ],
        "metrics": [
          {
            "label": "Grade",
            "value": "14 × 14"
          },
          {
            "label": "Patches",
            "value": "196"
          },
          {
            "label": "Números cada",
            "value": "768"
          }
        ],
        "flows": [
          "196 patches"
        ]
      },
      {
        "title": "Transforme cada patch num vetor",
        "text": [
          "Um <b>vision encoder</b>, um transformer para imagens (ViT), lê os 196 patches e dá a cada um um vetor que conhece seus vizinhos.",
          "Muitas vezes ele é treinado com CLIP, ligando milhões de imagens às legendas, então seus vetores já carregam significados como \"torre de ferro\"."
        ],
        "subs": {
          "patches": "196 vetores de patch"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Deixe do tamanho dos vetores de palavra",
        "text": [
          "Um pequeno <b>projetor</b> mapeia cada vetor de patch para 4.096 números, exatamente o tamanho dos embeddings de palavra do modelo 7B.",
          "Para o modelo de linguagem, esses 196 vetores agora parecem só mais 196 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens de imagem",
            "value": "196"
          },
          {
            "label": "Tamanho cada",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vetores",
          "196 × 4.096"
        ]
      },
      {
        "title": "Uma sequência, um transformer",
        "text": [
          "Os 196 tokens de imagem e os tokens de texto da pergunta formam <b>uma sequência</b>. A attention deixa \"cidade\" olhar para os patches da torre, e o modelo escreve \" Paris\".",
          "Mais sobre vision-language models em <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">Como um modelo lê uma foto: vision-language models</a>."
        ],
        "takeaway": "Cortar, codificar, projetar: uma imagem vira tokens que o mesmo transformer consegue ler.",
        "metrics": [
          {
            "label": "Sequência",
            "value": "196 imagem + texto"
          },
          {
            "label": "Resposta",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "imagem",
          "texto",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo corta imagens em patches de 16 × 16. Quantos tokens de imagem uma foto de 336 × 336 vira?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patches por lado, e 21 × 21 = 441 tokens de imagem."
      },
      {
        "q": "Por que o projetor é necessário entre o vision encoder e o modelo de linguagem?",
        "options": [
          "Para comprimir a imagem num único token",
          "Para levar cada vetor de patch ao tamanho e espaço dos vetores de token do modelo de linguagem",
          "Para traduzir a imagem em palavras em inglês"
        ],
        "why": "O modelo de linguagem só aceita vetores no formato dos seus próprios embeddings (4.096 números aqui); o projetor aprende esse mapeamento."
      }
    ]
  }
});
