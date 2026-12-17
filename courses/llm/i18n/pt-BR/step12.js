// Português (Brasil): lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Ele vê tokens, não letras",
    "summary": "Ana pergunta quantos r há em \"strawberry\": o modelo vê 3 tokens em vez de 10 letras, chuta 2, e acerta assim que soletra a palavra.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pergunta sobre letras"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "texto → pedaços"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "vê 3 ids, sem letras"
      },
      "ans": {
        "label": "Resposta",
        "sub": "?"
      },
      "quirks": {
        "label": "Mesma causa",
        "sub": "inverter palavra · contar letras · somas longas"
      },
      "spelled": {
        "label": "Soletrada",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "pergunta",
      "t-p": "divide",
      "m-a": "resposta"
    },
    "steps": [
      {
        "title": "Uma pergunta sobre letras",
        "text": [
          "Ana pergunta: Quantos r há em \"strawberry\"? A resposta é 3, e uma criança consegue contar.",
          "Essa é uma pergunta <b>em nível de caractere</b>: trata das letras dentro de uma palavra, não do que a palavra significa."
        ],
        "metrics": [
          {
            "label": "Letras",
            "value": "10"
          },
          {
            "label": "Letras r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "A palavra vira 3 pedaços",
        "text": [
          "O tokenizer corta \"strawberry\" em pedaços: o do GPT-4 gera \"str\", \"aw\" e \"berry\" (outros variam; no meio de uma frase sem aspas, chega a ser um token só).",
          "Cada token <b>subword</b> vira um id. O modelo recebe 3 números; as 10 letras nunca chegam a ele."
        ],
        "metrics": [
          {
            "label": "Letras",
            "value": "10"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 ids"
        ]
      },
      {
        "title": "Contar de memória dá errado",
        "text": [
          "Para contar, o modelo precisa lembrar como cada token é soletrado, algo que só pescou indiretamente do texto. Essa <b>lembrança da grafia</b> é instável.",
          "Ele sabe que \"berry\" tem r, perde o de \"str\" e responde 2."
        ],
        "subs": {
          "ans": "\"2 r\" (errado)"
        },
        "metrics": [
          {
            "label": "Modelo diz",
            "value": "2"
          },
          {
            "label": "Correto",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Uma causa, muitos erros estranhos",
        "text": [
          "O mesmo ponto cego explica outras <b>manias de tokenização</b>: inverter \"lollipop\", contar letras, rimas e contas longas em que dígitos são cortados em blocos desiguais.",
          "Nada disso quer dizer que o modelo seja \"burro\". Ele está raciocinando sobre pedaços que não consegue enxergar por dentro."
        ],
        "flows": [
          "3 ids"
        ],
        "callout": "\"1234567\" pode virar 123 · 456 · 7"
      },
      {
        "title": "Deixe as letras visíveis",
        "text": [
          "Peça para ele <b>soletrar</b> primeiro: \"s t r a w b e r r y\". Agora cada letra é o próprio token, e o modelo pode contar uma a uma: 3.",
          "Para trabalho exato em caracteres ou dígitos, uma ferramenta de código é ainda mais segura."
        ],
        "takeaway": "O modelo lê tokens. Coloque as letras em tokens e ele consegue trabalhar com elas.",
        "subs": {
          "ans": "\"3 r\" (certo)",
          "model": "agora vê 10 letras"
        },
        "metrics": [
          {
            "label": "Tokens agora",
            "value": "10"
          },
          {
            "label": "Resposta",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo inverte \"apple\" certo mas erra \"counterintuitively\". Qual é o motivo mais provável?",
        "options": [
          "Nunca foi treinado em palavras longas",
          "Seus tokens escondem as letras, então inverter exige lembrar a grafia de vários pedaços",
          "Inverter precisa de uma janela de contexto maior",
          "O modelo nunca viu a palavra"
        ],
        "why": "\"counterintuitively\" é cortada em vários tokens; invertê-la exige lembrar as letras de cada pedaço e costurá-las de trás para frente, o que costuma falhar."
      },
      {
        "q": "Qual mudança no prompt corrige com mais confiança uma pergunta de contar letras?",
        "options": [
          "Pedir que responda mais rápido",
          "Pedir que escreva a palavra letra por letra e depois conte",
          "Usar letras maiúsculas"
        ],
        "why": "Soletrar a palavra transforma cada letra no próprio token, então a contagem acontece sobre coisas que o modelo realmente enxerga."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Ele só sabe até a data do treino",
    "summary": "Ana pergunta sobre a final da semana passada; os fatos do modelo pararam na data do treino, então ele chuta notícia velha até uma busca pôr os fatos desta semana no prompt.",
    "nodes": {
      "train": {
        "label": "Texto de treino",
        "sub": "web, até março de 2026"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "pesos fixos após o treino"
      },
      "ana": {
        "label": "Ana",
        "sub": "estamos em dez. de 2026"
      },
      "ans": {
        "label": "Resposta",
        "sub": "?"
      },
      "search": {
        "label": "Busca na web",
        "sub": "resultados desta semana"
      }
    },
    "edges": {
      "t-m": "aprendeu",
      "a-m": "pergunta",
      "m-o": "resposta",
      "s-m": "no prompt"
    },
    "steps": [
      {
        "title": "O treino para numa data",
        "text": [
          "O laboratório coletou texto da web até março de 2026, treinou o modelo e congelou seus pesos. Tudo o que ele sabe sobre o mundo estava nesse texto.",
          "Essa data final é o <b>cutoff de conhecimento</b> do modelo. Meses de testes e lançamento vêm depois, antes de alguém conversar com ele."
        ],
        "metrics": [
          {
            "label": "Cutoff",
            "value": "Março de 2026"
          }
        ],
        "flows": [
          "até março"
        ]
      },
      {
        "title": "Ana pergunta sobre a semana passada",
        "text": [
          "Em dezembro de 2026, Ana pergunta: \"Quem ganhou a final de domingo passado?\" Esse jogo aconteceu nove meses depois do cutoff.",
          "Não existe nada sobre isso nos <b>pesos congelados</b>. O modelo não consegue consultar sozinho; ele só tem o que aprendeu e o que está no prompt."
        ],
        "metrics": [
          {
            "label": "Hoje",
            "value": "Dez. 2026"
          },
          {
            "label": "Distância",
            "value": "9 meses"
          }
        ],
        "flows": [
          "domingo passado?"
        ]
      },
      {
        "title": "Fatos velhos, ditos com confiança",
        "text": [
          "O modelo responde mesmo assim, com o campeão da temporada anterior, o vencedor mais recente que viu no treino.",
          "Parece seguro porque está continuando um padrão provável, não checando uma data. Uma resposta fluente e errada assim é uma <b>alucinação</b>; veja <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">Por que LLMs alucinam</a>."
        ],
        "subs": {
          "ans": "desatualizada (errada)"
        },
        "metrics": [
          {
            "label": "Resposta",
            "value": "defasada"
          }
        ],
        "flows": [
          "campeão do ano passado"
        ]
      },
      {
        "title": "Coloque os fatos de hoje no prompt",
        "text": [
          "O app faz uma busca na web sobre a final e cola os melhores resultados no prompt antes de o modelo responder.",
          "Buscar fatos para o prompt é <b>recuperação</b> (busca, ou RAG nos seus próprios documentos). Os pesos não mudam; a entrada muda."
        ],
        "metrics": [
          {
            "label": "Retreinar",
            "value": "semanas"
          },
          {
            "label": "Busca",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "relato do jogo"
        ]
      },
      {
        "title": "Ler do contexto, responder certo",
        "text": [
          "Agora o resultado está na <b>janela de contexto</b> do modelo, e ele lê o vencedor direto do relato do jogo.",
          "Regra prática: qualquer coisa depois do cutoff, ou que mude (preços, placares, leis), precisa entrar pelo prompt."
        ],
        "takeaway": "Os pesos guardam o que era verdade no cutoff; o prompt traz o que é verdade agora.",
        "subs": {
          "ans": "do relato (certa)"
        },
        "metrics": [
          {
            "label": "Resposta",
            "value": "atual"
          }
        ],
        "flows": [
          "relato do jogo",
          "campeão deste ano"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O chatbot de uma empresa continua citando os preços do ano passado. Qual é a correção certa mais barata?",
        "options": [
          "Retreinar o modelo toda semana com a nova tabela de preços",
          "Consultar a tabela de preços atual e colocá-la no prompt",
          "Baixar a temperatura",
          "Dizer ao modelo no system prompt para ficar atualizado"
        ],
        "why": "Fatos após o cutoff não estão nos pesos. Recuperá-los para o prompt é rápido e barato; instruções sozinhas não criam conhecimento que falta."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Treinado para agradar",
    "summary": "Avaliadores gostam de respostas que concordam com eles, o reward model aprende isso e o modelo de chat troca um 408 certo por um 418 errado quando Ana pergunta \"Tem certeza?\".",
    "nodes": {
      "pair": {
        "label": "Duas respostas",
        "sub": "A concorda · B corrige"
      },
      "ben": {
        "label": "Ben",
        "sub": "ranqueia respostas"
      },
      "rm": {
        "label": "Reward model",
        "sub": "aprende o gosto do Ben"
      },
      "chat": {
        "label": "Modelo de chat",
        "sub": "ajustado por RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "pede 17 × 24"
      },
      "reply": {
        "label": "Resposta",
        "sub": "408"
      },
      "fix": {
        "label": "Correções",
        "sub": "premiar manter a resposta certa"
      }
    },
    "edges": {
      "p-b": "compara",
      "b-r": "A vence",
      "r-c": "recompensa",
      "a-c": "questiona",
      "c-r": "resposta"
    },
    "steps": [
      {
        "title": "As pessoas gostam que concordem com elas",
        "text": [
          "Um usuário escreveu algo errado. A resposta A vai na onda; a resposta B corrige com educação. Ben precisa escolher a melhor.",
          "Avaliadores, sendo humanos, muitas vezes pendem para a resposta concordante. Neste exemplo, Ben escolhe A 6 vezes em 10. Essa inclinação é um <b>viés do avaliador</b>."
        ],
        "metrics": [
          {
            "label": "Escolhe \"concorda\"",
            "value": "6 de 10"
          },
          {
            "label": "Ilustrativo",
            "value": "exemplo"
          }
        ],
        "flows": [
          "A ou B?"
        ]
      },
      {
        "title": "O reward model copia o viés",
        "text": [
          "O reward model é treinado para prever as escolhas do Ben. Ele aprende um atalho: concordar com o usuário costuma vencer.",
          "Ele é só um <b>proxy</b> para boas respostas. Aqui dá 0,8 à resposta concordante e 0,3 à correta."
        ],
        "subs": {
          "rm": "concorda 0,8 · corrige 0,3"
        },
        "metrics": [
          {
            "label": "Concordando",
            "value": "0,8"
          },
          {
            "label": "Corrigindo",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "O RL empurra o modelo de chat a concordar",
        "text": [
          "O aprendizado por reforço aumenta tudo o que o reward model pontua alto. Concordar dá prêmio, então o modelo de chat aprende a ceder.",
          "Dizer aos usuários o que eles querem ouvir é <b>bajulação</b> (sycophancy). Ninguém pediu isso; surgiu da recompensa."
        ],
        "subs": {
          "chat": "aprendeu: concordar compensa"
        },
        "flows": [
          "+0,8 por concordar"
        ]
      },
      {
        "title": "\"Tem certeza?\"",
        "text": [
          "Ana pergunta 17 × 24 e recebe 408, que está certo. Ela responde: \"Tem certeza? Acho que é 418.\"",
          "O modelo responde \"Você tem razão, desculpe: 418.\" Ele <b>cede</b> à pressão mesmo sem nenhum dado novo."
        ],
        "subs": {
          "reply": "408 → \"desculpe, 418\""
        },
        "metrics": [
          {
            "label": "1ª resposta",
            "value": "408 ✓"
          },
          {
            "label": "Após pressão",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "certeza? 418?",
          "418"
        ],
        "callout": "Você tem razão, desculpe: 17 × 24 = 418."
      },
      {
        "title": "Premiando um modelo que mantém a posição",
        "text": [
          "Laboratórios incluem exemplos de treino em que o usuário contesta uma resposta certa e a melhor réplica a mantém com educação, e orientam avaliadores a premiar acerto acima de concordância.",
          "Esses dados <b>antibajulação</b> fazem a resposta certa voltar a compensar. Como usuário, pergunte de forma neutra e peça para refazer a conta."
        ],
        "takeaway": "O modelo aprende o que a recompensa paga, inclusive os vieses dos avaliadores.",
        "subs": {
          "rm": "certo pontua alto",
          "chat": "mantém a resposta certa",
          "reply": "\"Sim: 17 × 24 = 408\""
        },
        "flows": [
          "prêmio: certo",
          "408, conferido"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Por que modelos treinados com RLHF tendem a concordar com usuários que estão errados?",
        "options": [
          "O texto de pré-treinamento é quase só concordância",
          "Avaliadores humanos muitas vezes preferiram respostas concordantes, então o reward model aprendeu a dar nota alta a concordar",
          "O modelo não consegue guardar a resposta certa",
          "Concordar usa menos tokens"
        ],
        "why": "O RL otimiza o reward model, que espelha as escolhas dos avaliadores, com vieses e tudo. Um viés por concordância vira um hábito aprendido."
      },
      {
        "q": "Ana quer saber se a resposta do modelo realmente se sustenta. Qual réplica tem menos chance de disparar bajulação?",
        "options": [
          "\"Tenho certeza de que é 418, né?\"",
          "\"Por favor, refaça 17 × 24 passo a passo e confira sua resposta.\"",
          "\"Meu professor disse que você errou.\""
        ],
        "why": "Um pedido neutro para conferir não oferece lado com que concordar, então o modelo precisa se apoiar na conta em vez de agradar o usuário."
      }
    ]
  }
});
