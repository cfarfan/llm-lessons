// Português (Brasil): lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmarks, e como eles vazam",
    "summary": "Um modelo novo marca 90% num benchmark público de matemática, depois 60% numa reescrita nova das mesmas questões: a prova tinha vazado para os dados de treino.",
    "nodes": {
      "bench": {
        "label": "Benchmark de mat.",
        "sub": "1.000 questões + respostas"
      },
      "web": {
        "label": "Coleta da web",
        "sub": "texto de treino"
      },
      "model": {
        "label": "Modelo novo",
        "sub": "do laboratório"
      },
      "score": {
        "label": "Nota",
        "sub": "90% no benchmark"
      },
      "fresh": {
        "label": "Reescrita nova",
        "sub": "mesmo nível, novo texto"
      }
    },
    "edges": {
      "b-m": "questões",
      "m-s": "corrigido",
      "b-w": "publicado",
      "w-m": "treinado em",
      "f-m": "nova prova"
    },
    "steps": [
      {
        "title": "Uma prova fixa com respostas conhecidas",
        "text": [
          "Um <b>benchmark</b> é um conjunto fixo de questões com respostas conhecidas: aqui 1.000 problemas de matemática. Todo laboratório roda o mesmo e obtém um número comparável.",
          "O modelo novo do laboratório responde e um script confere cada resposta. Ele marca 90% (números ilustrativos)."
        ],
        "metrics": [
          {
            "label": "Questões",
            "value": "1.000"
          },
          {
            "label": "Nota",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 Qs",
          "respostas"
        ]
      },
      {
        "title": "A prova é pública",
        "text": [
          "O benchmark foi publicado há anos. Suas questões, com resoluções, hoje estão em artigos, repositórios do GitHub e fóruns.",
          "Tudo o que é público acaba na coleta da web. Isso é um <b>vazamento</b>: a prova está jogada onde os alunos estudam."
        ],
        "subs": {
          "web": "contém a prova"
        },
        "metrics": [
          {
            "label": "Nota",
            "value": "90%"
          }
        ],
        "flows": [
          "Q + resposta"
        ]
      },
      {
        "title": "O modelo estudou a prova",
        "text": [
          "O laboratório faz o pré-treinamento nessa coleta, então o modelo leu muitas questões da prova ao lado das respostas.",
          "Dados de teste dentro dos dados de treino é <b>contaminação</b>. O modelo pode lembrar respostas em vez de resolver problemas, e a nota não diz qual dos dois aconteceu."
        ],
        "subs": {
          "score": "90%, mas por quê?"
        },
        "metrics": [
          {
            "label": "Nota",
            "value": "90%?"
          }
        ],
        "flows": [
          "decorado"
        ]
      },
      {
        "title": "Uma reescrita nova conta a verdade",
        "text": [
          "Reescreva os mesmos 1.000 problemas com novos números e novo texto: mesmas habilidades, mesma dificuldade, nunca publicados.",
          "Nessa versão <b>reservada</b> (held-out), o modelo marca 60%. Trinta pontos da nota antiga eram memória, não matemática."
        ],
        "takeaway": "Uma queda grande numa reescrita mostra que o modelo viu a prova.",
        "subs": {
          "score": "60% na reescrita"
        },
        "metrics": [
          {
            "label": "Conjunto vazado",
            "value": "90%"
          },
          {
            "label": "Conjunto novo",
            "value": "60%"
          },
          {
            "label": "Diferença",
            "value": "30 pts"
          }
        ],
        "flows": [
          "novas Qs",
          "respostas"
        ]
      },
      {
        "title": "Mantenha a prova fora do treino",
        "text": [
          "Laboratórios combatem isso com <b>descontaminação</b>: buscar questões de teste no texto de treino (longas sequências iguais de palavras) e apagá-las.",
          "Avaliadores também mantêm provas privadas e criam questões novas depois da data de treino do modelo."
        ],
        "takeaway": "Um benchmark só mede habilidade enquanto o modelo não o viu.",
        "subs": {
          "web": "questões de teste removidas"
        },
        "labels": {
          "b-w": "filtrado"
        },
        "metrics": [
          {
            "label": "Confie na nota se",
            "value": "prova inédita"
          }
        ],
        "flows": [
          "texto limpo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo marca 95% num benchmark de código publicado em 2021 e 55% num novo criado no mês passado no mesmo nível. Qual é o motivo mais provável?",
        "options": [
          "O benchmark novo é mais difícil por acaso",
          "O benchmark de 2021 vazou para os dados de treino",
          "O modelo piorou desde 2021",
          "Benchmarks de código são sempre ruidosos"
        ],
        "why": "Mesma habilidade, mesmo nível, diferença enorme: a prova antiga provavelmente estava na web e nos dados de treino, então parte dos 95% é memória."
      },
      {
        "q": "Você quer saber se uma nota de 90% é real. Qual é a checagem forte mais barata?",
        "options": [
          "Rodar o mesmo benchmark de novo",
          "Avaliar numa versão reescrita das questões que o modelo não pode ter visto",
          "Perguntar ao modelo se ele viu a prova"
        ],
        "why": "Rodar de novo repete a mesma contaminação, e o modelo não consegue informar com confiança em que foi treinado. Uma versão nova e inédita mede a habilidade."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: o quanto o modelo se surpreende",
    "summary": "Um modelo base lê um texto reservado que nunca viu no treino: sua loss média de 1,386 por token vira perplexity 4, tão incerto quanto escolher entre 4 opções iguais.",
    "nodes": {
      "text": {
        "label": "Texto reservado",
        "sub": "nunca visto no treino"
      },
      "model": {
        "label": "Modelo A",
        "sub": "modelo base"
      },
      "probs": {
        "label": "p(próximo token real)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Loss média",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Modelo B",
        "sub": "modelo base"
      },
      "note": {
        "label": "Não é nota de chat",
        "sub": "não mede utilidade"
      }
    },
    "edges": {
      "t-m": "lê",
      "m-p": "chuta",
      "p-l": "−ln, média",
      "l-p": "e^loss",
      "t-b": "mesmo texto",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Pontue cada chute num texto inédito",
        "text": [
          "Entregue a um modelo base um texto em que ele nunca treinou e veja, em cada posição, qual probabilidade ele deu ao token que realmente veio a seguir.",
          "Aqui quatro posições recebem 0,5, 0,5, 0,125 e 0,125. Probabilidade baixa significa que o modelo foi pego de surpresa: alta <b>surpresa</b>."
        ],
        "metrics": [
          {
            "label": "Posições",
            "value": "4"
          },
          {
            "label": "Menor p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 tokens",
          "p = 0,5, 0,125…"
        ]
      },
      {
        "title": "Transforme chutes numa única loss",
        "text": [
          "A loss de cada posição é −ln p, como no pré-treinamento: 0,693, 0,693, 2,079 e 2,079. A soma dá 5,545.",
          "Dividido por 4 posições, dá uma <b>loss média</b> (entropia cruzada) de 1,386 por token."
        ],
        "subs": {
          "loss": "1,386 por token"
        },
        "metrics": [
          {
            "label": "Soma das losses",
            "value": "5,545"
          },
          {
            "label": "Média",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Desfaça o log",
        "text": [
          "Eleve e à potência da loss média: <code>e^1.386 = 4.0</code>. Esse número é a <b>perplexity</b>.",
          "Mesma informação da loss, numa escala fácil de visualizar."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Loss média",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "O que \"4\" significa",
        "text": [
          "Perplexity 4 quer dizer que o modelo está, em média, tão inseguro quanto ao escolher entre 4 tokens igualmente prováveis.",
          "Pense nisso como o <b>fator de ramificação</b> do modelo. Um modelo perfeito marca 1; um modelo chutando ao acaso entre 32.000 tokens marca 32.000. Menor é melhor."
        ],
        "takeaway": "Perplexity = e^(loss média): quantas opções iguais o modelo sente que tem.",
        "subs": {
          "ppl": "4,0: como 4 opções iguais"
        },
        "metrics": [
          {
            "label": "Perfeito",
            "value": "1"
          },
          {
            "label": "Este modelo",
            "value": "4,0"
          },
          {
            "label": "Chute aleatório",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Compare modelos no mesmo texto",
        "text": [
          "O Modelo B lê o mesmo texto e tem loss média de 1,792: perplexity <code>e^1.792 = 6.0</code>. O Modelo A prevê melhor este texto.",
          "A comparação só é justa com o mesmo texto e o <b>mesmo tokenizer</b>: um tokenizer com tokens mais longos faz menos chutes, e mais difíceis."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Modelo A",
            "value": "4,0"
          },
          {
            "label": "Modelo B",
            "value": "6,0"
          }
        ],
        "flows": [
          "mesmos 4 tokens",
          "6,0"
        ]
      },
      {
        "title": "O que ela não consegue dizer",
        "text": [
          "A perplexity mede o quão bem um modelo prevê texto. Não mede se respostas de chat são úteis, verdadeiras ou seguras.",
          "Depois do alinhamento, um modelo de chat costuma ter perplexity <em>maior</em> em texto da web, mas é muito mais útil. Use para <b>modelos base</b>; julgue modelos de chat com outros testes."
        ],
        "takeaway": "Menor perplexity = melhor previsão do próximo token, não melhor assistente.",
        "metrics": [
          {
            "label": "Boa para",
            "value": "modelos base"
          },
          {
            "label": "Não para",
            "value": "qualidade de chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "No mesmo texto reservado com o mesmo tokenizer, o modelo X tem perplexity 8 e o modelo Y tem perplexity 5. O que dá para dizer?",
        "options": [
          "X é melhor: número maior significa mais conhecimento",
          "Y prevê melhor este texto",
          "Y será o chatbot mais útil",
          "Nada: perplexities nunca são comparáveis"
        ],
        "why": "Perplexity menor significa menos surpresa com os próximos tokens reais. Não diz nada direto sobre utilidade em chat."
      },
      {
        "q": "A loss média de um modelo num texto é ln 2 ≈ 0,693. Qual é a perplexity dele?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity é e elevado à loss média, e e^(ln 2) = 2: tão incerto quanto cara ou coroa entre dois tokens."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: pessoas votam, ratings acompanham",
    "summary": "Ana compara duas respostas anônimas e escolhe a zebra: o Modelo B (1.200) vence o Modelo A (1.250), e ambos os ratings mudam 18 pontos.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pergunta, lê, vota"
      },
      "arena": {
        "label": "Arena",
        "sub": "esconde os nomes"
      },
      "a": {
        "label": "Modelo A",
        "sub": "rating 1.250"
      },
      "b": {
        "label": "Modelo B",
        "sub": "rating 1.200"
      },
      "board": {
        "label": "Ranking",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "voto"
    },
    "steps": [
      {
        "title": "Mesmo prompt, dois modelos ocultos",
        "text": [
          "Ana digita um prompt na Arena. Ela envia o prompt para dois modelos sorteados ao acaso e esconde quem é quem.",
          "Essa <b>comparação às cegas</b> impede que o nome da marca influencie o voto."
        ],
        "subs": {
          "a": "mostrado como \"Assistente 1\"",
          "b": "mostrado como \"Assistente 2\""
        },
        "metrics": [
          {
            "label": "Nomes exibidos",
            "value": "nenhum"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana escolhe a melhor resposta",
        "text": [
          "As duas respostas aparecem lado a lado. Ana acha o Assistente 2 melhor e clica nele.",
          "Um <b>voto em par</b> diz apenas \"este venceu aquele\", algo fácil para qualquer pessoa julgar."
        ],
        "flows": [
          "resposta 1",
          "resposta 2",
          "2 é melhor"
        ],
        "callout": "Resposta 2 é mais clara. Voto: 2"
      },
      {
        "title": "Os ratings previam o oposto",
        "text": [
          "Revelados: o Assistente 2 era o Modelo B, rating 1.200, contra o Modelo A em 1.250 (ratings ilustrativos). Uma diferença de 50 pontos significava que A era esperado para vencer 57% das vezes.",
          "Essa previsão é a <b>pontuação esperada</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> para A, 0,43 para B."
        ],
        "subs": {
          "a": "rating 1.250",
          "b": "rating 1.200"
        },
        "metrics": [
          {
            "label": "Esperado A",
            "value": "57%"
          },
          {
            "label": "Esperado B",
            "value": "43%"
          }
        ]
      },
      {
        "title": "O voto move os dois ratings",
        "text": [
          "Uma atualização de <b>rating Elo</b> move cada modelo em K × (resultado − esperado). Com K = 32: B ganha 32 × (1 − 0,43) ≈ 18, A perde o mesmo.",
          "Ranking: B 1.218, A 1.232 (K = 32 é ilustrativo). A Arena atual ajusta todos os votos de uma vez com um modelo Bradley–Terry; mesma escala, mesma lógica."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "rating 1.232",
          "b": "rating 1.218"
        },
        "metrics": [
          {
            "label": "Modelo B",
            "value": "+18"
          },
          {
            "label": "Modelo A",
            "value": "−18"
          }
        ],
        "flows": [
          "B vence"
        ]
      },
      {
        "title": "Surpresas contam mais",
        "text": [
          "Se A tivesse vencido, como esperado, ganharia só 32 × (1 − 0,57) ≈ 14. Um resultado que os ratings já previam ensina pouco.",
          "Uma <b>zebra</b>, o modelo de menor rating vencendo, move mais os ratings. Vitórias contra modelos fortes valem mais que contra modelos fracos."
        ],
        "takeaway": "Mudança de rating = K × (real − esperado): a surpresa move o placar.",
        "metrics": [
          {
            "label": "Zebra (B vence)",
            "value": "±18"
          },
          {
            "label": "Esperado (A vence)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Milhões de votos, um ranking",
        "text": [
          "Ao longo de milhões de votos em prompts reais, os ratings formam um ranking difícil de vencer decorando uma prova.",
          "Seu ponto fraco é o <b>viés de estilo</b>: votantes tendem a preferir respostas mais longas, confiantes e bem formatadas, mesmo quando uma curta está mais certa. A Arena hoje oferece um ranking com controle de estilo para corrigir isso."
        ],
        "takeaway": "A Arena ranqueia o que as pessoas preferem, o que é próximo, mas não igual, ao que está certo.",
        "metrics": [
          {
            "label": "Prompts",
            "value": "usuários reais"
          },
          {
            "label": "Atenção a",
            "value": "viés de estilo"
          }
        ],
        "flows": [
          "voto",
          "atualiza"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo com rating 1.400 vence um de rating 1.100. Quanto os ratings deles mudam?",
        "options": [
          "Muito, porque a diferença é grande",
          "Muito pouco, porque o resultado já era esperado",
          "Nada: só zebras mudam ratings",
          "Exatamente K pontos cada"
        ],
        "why": "Com 300 pontos de diferença, o favorito era esperado para vencer cerca de 85% das vezes, então K × (1 − 0,85) é uma mudança pequena."
      },
      {
        "q": "Por que a Arena esconde os nomes dos modelos até depois do voto?",
        "options": [
          "Para economizar espaço na tela",
          "Para que as pessoas julguem as respostas, não a marca",
          "Porque os modelos não têm nome"
        ],
        "why": "Nomes conhecidos enviesam votos para modelos famosos; pares às cegas fazem o voto medir a resposta em si."
      }
    ]
  }
});
