// Português (Brasil): lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Da web aos dados de treino",
    "summary": "O laboratório coleta 100 páginas da web e fica com cerca de 15: filtros de idioma, qualidade e duplicatas jogam fora quase toda a web antes de treinar um único token.",
    "nodes": {
      "web": {
        "label": "Coleta da web",
        "sub": "100 páginas"
      },
      "ext": {
        "label": "Extrair",
        "sub": "HTML → texto"
      },
      "lang": {
        "label": "Idioma",
        "sub": "manter inglês"
      },
      "qual": {
        "label": "Qualidade",
        "sub": "regras + classificador"
      },
      "dedup": {
        "label": "Dedup",
        "sub": "quase-cópias fora"
      },
      "pii": {
        "label": "Dados pessoais",
        "sub": "e-mails, IPs"
      },
      "tok": {
        "label": "Tokenizar",
        "sub": "texto → ids"
      },
      "out": {
        "label": "Conjunto de treino",
        "sub": "15 páginas restantes"
      },
      "bin": {
        "label": "Descartado",
        "sub": "0 páginas"
      }
    },
    "edges": {
      "q-d": "30 páginas"
    },
    "steps": [
      {
        "title": "Coletar e limpar o HTML",
        "text": [
          "O laboratório parte de uma <b>coleta da web</b> como o Common Crawl, bilhões de páginas salvas em HTML bruto. Acompanhe 100 delas (números ilustrativos).",
          "Primeiro o texto é extraído: menus, anúncios, scripts e rodapés são cortados."
        ],
        "metrics": [
          {
            "label": "Páginas",
            "value": "100"
          }
        ],
        "flows": [
          "100 páginas"
        ]
      },
      {
        "title": "Manter os idiomas certos",
        "text": [
          "Um <b>identificador de idioma</b> rápido rotula cada página. Para um modelo focado em inglês, 45 das 100 páginas são de outros idiomas e ficam de fora."
        ],
        "subs": {
          "lang": "55 em inglês",
          "bin": "45 páginas"
        },
        "metrics": [
          {
            "label": "Páginas restantes",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 outros"
        ]
      },
      {
        "title": "Descartar o lixo",
        "text": [
          "Regras e um <b>classificador de qualidade</b> removem spam, listas de palavras, texto quebrado e páginas que são quase só texto padrão. Mais 25 páginas saem.",
          "O FineWeb descobriu que esse passo é uma das maiores alavancas na qualidade do modelo."
        ],
        "subs": {
          "qual": "30 páginas boas",
          "bin": "70 páginas"
        },
        "metrics": [
          {
            "label": "Páginas restantes",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 lixo"
        ]
      },
      {
        "title": "Remover as quase-cópias",
        "text": [
          "O mesmo artigo, licença ou página de produto aparece em milhares de sites. A detecção de <b>quase-duplicatas</b> (MinHash) mantém uma cópia. Aqui metade das 30 páginas são cópias.",
          "Texto repetido desperdiça computação e acaba decorado palavra por palavra."
        ],
        "subs": {
          "dedup": "15 páginas únicas",
          "bin": "85 páginas"
        },
        "metrics": [
          {
            "label": "Páginas restantes",
            "value": "15"
          },
          {
            "label": "Descartadas",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 cópias"
        ]
      },
      {
        "title": "Mascarar dados pessoais",
        "text": [
          "Páginas podem conter e-mails e endereços IP. Esses <b>PII</b> (dados pessoais identificáveis) são trocados por marcadores, para o modelo não aprender nem repetir esses dados."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenizar, em escala da web",
        "text": [
          "Por fim o texto vira ids de token. Feito de verdade, isso é o <b>FineWeb</b>: 96 capturas do Common Crawl filtradas em cerca de 15 trilhões de tokens, na mesma ordem dos ~15 trilhões do Llama 3."
        ],
        "takeaway": "Quase toda a web é jogada fora. O que sobra é mais limpo, não só menor.",
        "metrics": [
          {
            "label": "Mantidas",
            "value": "15 de 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 T tokens"
          }
        ],
        "flows": [
          "texto",
          "ids de token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma receita de cozinha foi copiada em 2.000 sites na coleta. Por que remover todas menos uma cópia?",
        "options": [
          "Receitas não são permitidas em dados de treino",
          "O modelo gastaria computação nela 2.000 vezes e tenderia a decorá-la palavra por palavra",
          "Duplicatas deixam o tokenizer mais lento"
        ],
        "why": "A deduplicação economiza computação e reduz a memorização; ver o mesmo texto uma vez ensina quase o mesmo que vê-lo 2.000 vezes."
      },
      {
        "q": "O lab A treina em 2 trilhões de tokens sem filtro; o lab B em 1 trilhão bem filtrado, com a mesma computação. Qual costuma pontuar melhor?",
        "options": [
          "Lab A: mais dados sempre vencem",
          "Lab B: filtragem de qualidade costuma vencer tamanho bruto",
          "Pontuam igual"
        ],
        "why": "Datasets como o FineWeb mostram que filtragem cuidadosa e deduplicação elevam as notas em benchmarks com o mesmo orçamento de treino."
      }
    ]
  },
  "next-token-loss": {
    "title": "A única lição: adivinhar o próximo token",
    "summary": "Cada próximo token em \"The capital of France is Paris\" é um teste, pontuado por −ln da probabilidade dada pelo modelo: 4,6 com 0,01; 0,08 com 0,92.",
    "nodes": {
      "text": {
        "label": "Texto de treino",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Modelo 7B",
        "sub": "em treino"
      },
      "pred": {
        "label": "Chute após \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(token real)"
      },
      "all": {
        "label": "Um texto, 5 testes",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "lê",
      "m-p": "chuta",
      "p-l": "nota",
      "l-m": "gradiente"
    },
    "steps": [
      {
        "title": "Esconda a próxima palavra e adivinhe",
        "text": [
          "O pré-treinamento tem uma única tarefa: <b>previsão do próximo token</b>. O modelo lê \"The capital of France is\" e precisa dar uma probabilidade a cada um dos 32.000 tokens para o que vem a seguir.",
          "O próprio texto traz a resposta: \" Paris\". Nenhum rótulo é necessário."
        ],
        "metrics": [
          {
            "label": "Opções",
            "value": "32.000"
          },
          {
            "label": "Resposta real",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 tokens",
          "32.000 probs"
        ]
      },
      {
        "title": "No início: 0,01 para a resposta certa",
        "text": [
          "No começo do treino o modelo dá só 0,01 a \" Paris\". A <b>loss</b> é −ln da probabilidade dada ao token real: −ln 0,01 ≈ 4,6.",
          "Pouca probabilidade na resposta certa significa loss alta."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Ajuste cada peso",
        "text": [
          "O backpropagation acha o <b>gradiente</b>: como cada um dos 7 bilhões de pesos deve se mover para deixar \" Paris\" um pouco mais provável. Um passo pequeno é dado.",
          "Todo peso muda um pouquinho; nenhum peso isolado \"guarda\" a resposta."
        ],
        "subs": {
          "model": "pesos ajustados"
        },
        "flows": [
          "ajusta 7B pesos"
        ]
      },
      {
        "title": "Depois: 0,92, e uma loss baixa",
        "text": [
          "Após muitos desses <b>passos de treino</b> em muitos textos, o modelo dá 0,92 a \" Paris\". Agora a loss é −ln 0,92 ≈ 0,08.",
          "A loss só chega a 0 se o modelo tiver certeza e acertar, então ela continua empurrando na direção do token real."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "em treino"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Toda posição é um teste",
        "text": [
          "A mesma passada pontua todas as posições de uma vez: 6 tokens dão 5 chutes, cada um avaliado igual. A máscara causal impede cada chute de ver sua resposta.",
          "Isso é aprendizado <b>autossupervisionado</b>: o texto corrige a si mesmo."
        ],
        "metrics": [
          {
            "label": "Testes por passada",
            "value": "5"
          }
        ],
        "flows": [
          "6 tokens"
        ]
      },
      {
        "title": "Trilhões de pequenos testes",
        "text": [
          "O modelo Llama 2 de 7B viu 2 trilhões de tokens, ou seja, cerca de 2 trilhões desses testes. A loss média de um batch é a <b>curva de treino</b> que o laboratório acompanha cair."
        ],
        "takeaway": "O pré-treinamento é uma única pergunta feita trilhões de vezes: o que vem a seguir?",
        "subs": {
          "loss": "média do batch"
        },
        "metrics": [
          {
            "label": "Tokens vistos",
            "value": "2 trilhões"
          },
          {
            "label": "Tarefa",
            "value": "próximo token"
          }
        ],
        "flows": [
          "batch",
          "atualiza"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O modelo dá probabilidade 0,5 ao próximo token real. Qual é a loss dessa posição (log natural)?",
        "options": [
          "0,5",
          "cerca de 0,69",
          "1,0",
          "cerca de 4,6"
        ],
        "why": "Loss = −ln p(real) = −ln 0,5 ≈ 0,69. Só é 0 em p = 1 e cresce rápido conforme p cai (4,6 em 0,01)."
      },
      {
        "q": "Um documento de treino tem 1.000 tokens. Quantos chutes de próximo token uma passada avalia?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Toda posição menos a última prevê o token seguinte, tudo em paralelo graças à máscara causal."
      }
    ]
  },
  "scaling-laws": {
    "title": "Maior, mais dados, mais computação",
    "summary": "A loss cai de forma previsível com tamanho, dados e computação: o lab planeja um treino 7B a partir de menores e entende por que o Llama 2 usou 2 trilhões de tokens, não 140 bilhões.",
    "nodes": {
      "small": {
        "label": "Treinos pequenos",
        "sub": "muito mais baratos"
      },
      "law": {
        "label": "Scaling law",
        "sub": "loss vs computação"
      },
      "big": {
        "label": "Treino grande",
        "sub": "loss prevista"
      },
      "n": {
        "label": "Parâmetros N",
        "sub": "7 bilhões"
      },
      "d": {
        "label": "Tokens D",
        "sub": "? tokens"
      },
      "c": {
        "label": "Computação",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Regra Chinchilla",
        "sub": "~20 tokens por parâmetro"
      }
    },
    "edges": {
      "s-l": "ajustar reta",
      "l-b": "prever",
      "c-b": "orçamento"
    },
    "steps": [
      {
        "title": "Treinos pequenos preveem o grande",
        "text": [
          "Antes de gastar milhões, o laboratório treina uma escada de modelos pequenos e plota a loss final contra a computação usada. Os pontos caem numa curva suave.",
          "Essa curva é uma <b>scaling law</b>: estenda-a e você sabe a loss do treino grande antes mesmo de começar."
        ],
        "metrics": [
          {
            "label": "Custo dos pequenos",
            "value": "bem menor"
          }
        ],
        "flows": [
          "losses",
          "previsão"
        ]
      },
      {
        "title": "Três botões, um orçamento",
        "text": [
          "Treinar custa cerca de 6 FLOPs por parâmetro por token: <b>computação</b> ≈ 6 × N × D. Um modelo 7B em 2 trilhões de tokens exige 6 × 7×10⁹ × 2×10¹² = 8,4×10²² operações.",
          "Mais parâmetros ou mais tokens reduzem a loss, e ambos custam computação."
        ],
        "subs": {
          "d": "2 trilhões"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 bilhões"
          },
          {
            "label": "D",
            "value": "2 trilhões"
          },
          {
            "label": "Computação",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7 B",
          "2 T",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "O equilíbrio ótimo de computação",
        "text": [
          "Para um orçamento fixo, o estudo Chinchilla da DeepMind achou a menor loss em cerca de 20 tokens de treino por parâmetro. Esse equilíbrio se chama <b>compute-optimal</b>.",
          "Para 7 bilhões de parâmetros: 7B × 20 = 140 bilhões de tokens."
        ],
        "subs": {
          "d": "140 B, ótimo"
        },
        "metrics": [
          {
            "label": "Tokens / parâmetro",
            "value": "20"
          },
          {
            "label": "D ótimo",
            "value": "140 B"
          }
        ],
        "callout": "7 B × 20 = 140 B tokens"
      },
      {
        "title": "Llama 2 treinou 14× além, de propósito",
        "text": [
          "O Llama 2 7B viu 2 trilhões de tokens, cerca de 14× o \"ótimo\" de 140 bilhões (≈ 286 por parâmetro). O treino custa mais, mas o resultado é um modelo melhor no mesmo tamanho pequeno.",
          "Um modelo pequeno é barato de rodar para milhões de usuários: o <b>custo de inferência</b> importa mais que o de treino."
        ],
        "subs": {
          "d": "2 T, 14× mais",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Ótimo",
            "value": "140 B"
          },
          {
            "label": "Llama 2",
            "value": "2 T"
          },
          {
            "label": "Razão",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 T",
          "7B melhor"
        ]
      },
      {
        "title": "Suave, mas cada passo custa 10× mais",
        "text": [
          "A curva é uma lei de potência: cada 10× mais computação reduz a loss pela mesma fração aproximada, então cada ganho é menor que o anterior e custa 10× mais. Isso são <b>retornos decrescentes</b>, e por isso treinos de fronteira usam milhares de GPUs por semanas."
        ],
        "takeaway": "A loss é previsível a partir de N, D e computação, então labs planejam treinos grandes usando pequenos.",
        "subs": {
          "law": "lei de potência"
        },
        "flows": [
          "10× computação",
          "ganho menor"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pela regra de ~20 tokens por parâmetro, quantos tokens são compute-optimal para um modelo 70B?",
        "options": [
          "140 bilhões",
          "1,4 trilhão",
          "14 trilhões",
          "70 bilhões"
        ],
        "why": "70 bilhões × 20 = 1,4 trilhão de tokens. (O próprio Chinchilla era 70B treinado em 1,4 trilhão.)"
      },
      {
        "q": "Por que um lab treinaria um modelo 7B em 2 trilhões de tokens, muito além dos 140 bilhões compute-optimal?",
        "options": [
          "Porque a regra não se aplica a modelos pequenos",
          "Para ter um modelo melhor num tamanho que continua barato de servir",
          "Porque mais tokens deixam o treino mais barato"
        ],
        "why": "Compute-optimal minimiza só o custo de treino. Se milhões vão usar o modelo, treinar a mais um modelo pequeno se paga na inferência mais barata."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Dividindo o treino entre GPUs",
    "summary": "Treinar o modelo 7B exige 112 GB e 8,4×10²² operações: grande e lento demais para uma GPU, então o lab divide matrizes, camadas e dados entre 1.024 GPUs.",
    "nodes": {
      "batch": {
        "label": "Dados de treino",
        "sub": "2 trilhões de tokens"
      },
      "one": {
        "label": "Uma H100",
        "sub": "80 GB de memória"
      },
      "s1": {
        "label": "Servidor 1",
        "sub": "8 GPUs dividem cada matriz"
      },
      "s2": {
        "label": "Servidor 2",
        "sub": "camadas 9–16"
      },
      "s3": {
        "label": "Servidor 3",
        "sub": "camadas 17–24"
      },
      "s4": {
        "label": "Servidor 4",
        "sub": "camadas 25–32"
      },
      "copies": {
        "label": "Cópias 2–32",
        "sub": "mesmo modelo, outros dados"
      },
      "ar": {
        "label": "Média de gradientes",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradientes",
      "c-a": "gradientes"
    },
    "steps": [
      {
        "title": "Uma GPU: pequena e lenta demais",
        "text": [
          "O treino precisa de cerca de 16 bytes por parâmetro (pesos, gradientes, estado do otimizador): 7B × 16 = 112 GB. Uma H100 tem 80 GB, então o modelo <b>não cabe</b>.",
          "E 8,4×10²² operações a supostos 400 trilhões por segundo (cerca de 40% do pico de ~1.000 trilhões da H100) levariam cerca de 6,7 anos numa GPU."
        ],
        "metrics": [
          {
            "label": "Necessário",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Uma GPU",
            "value": "≈ 6,7 anos"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Divida cada matriz: tensor parallel",
        "text": [
          "O <b>paralelismo de tensor</b> fatia cada matriz de pesos em 8 pedaços, um por GPU do servidor. Cada GPU calcula sua fatia e troca resultados em cada camada.",
          "Isso exige links muito rápidos, então fica dentro de um servidor. Memória por GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPUs · 14 GB cada"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "8"
          },
          {
            "label": "Por GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Divida as camadas: pipeline parallel",
        "text": [
          "O <b>paralelismo de pipeline</b> entrega 8 das 32 camadas a cada um de 4 servidores. Um batch é fatiado em micro-batches que avançam pela linha como numa fábrica, mantendo os 4 ocupados.",
          "Cada GPU agora guarda 112 ÷ 32 = 3,5 GB de estado, sobrando espaço para ativações."
        ],
        "subs": {
          "s1": "camadas 1–8"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Por GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Copie tudo: data parallel",
        "text": [
          "O <b>paralelismo de dados</b> roda 32 cópias desse conjunto de 32 GPUs, cada uma em dados diferentes. Após cada passo elas fazem a média dos gradientes (um all-reduce), então toda cópia faz a mesma atualização."
        ],
        "metrics": [
          {
            "label": "Cópias",
            "value": "32"
          },
          {
            "label": "Mesma atualização",
            "value": "todas as cópias"
          }
        ],
        "flows": [
          "gradientes",
          "gradientes"
        ]
      },
      {
        "title": "1.024 GPUs: dias em vez de anos",
        "text": [
          "Juntos formam o <b>paralelismo 3D</b>: 8 × 4 × 32 = 1.024 GPUs. Com escala ideal, 6,7 anos ÷ 1.024 ≈ 2,4 dias.",
          "Treinos reais perdem tempo com comunicação e GPUs com falha. Modelos de fronteira usam milhares de GPUs por semanas."
        ],
        "takeaway": "Divida as matrizes dentro do servidor, as camadas entre servidores e os dados entre cópias.",
        "metrics": [
          {
            "label": "GPUs",
            "value": "1.024"
          },
          {
            "label": "Tempo ideal",
            "value": "≈ 2,4 dias"
          }
        ],
        "flows": [
          "batch",
          "gradientes",
          "gradientes"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual tipo de paralelismo precisa dos links mais rápidos e, por isso, fica dentro de um servidor?",
        "options": [
          "Paralelismo de dados",
          "Paralelismo de tensor",
          "Paralelismo de pipeline"
        ],
        "why": "GPUs em tensor-parallel trocam resultados parciais dentro de toda camada, várias vezes por passo; cópias em data-parallel só trocam gradientes uma vez por passo."
      },
      {
        "q": "No paralelismo de dados, o que as cópias trocam após cada passo de treino?",
        "options": [
          "Seus dados de treino",
          "Seus gradientes, cuja média é calculada",
          "Nada: cada cópia treina seu próprio modelo"
        ],
        "why": "Fazer a média dos gradientes (all-reduce) dá a toda cópia a mesma atualização, mantendo um único modelo idêntico treinado em mais dados."
      }
    ]
  }
});
