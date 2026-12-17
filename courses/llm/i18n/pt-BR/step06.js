// Português (Brasil): lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Como um chat vira um único texto",
    "summary": "O chat da Ana é envolvido em tokens especiais que marcam quem fala; o modelo vê uma sequência de tokens e aprende a parar no token de fim de turno.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "faz uma pergunta"
      },
      "app": {
        "label": "App de chat",
        "sub": "uma lista de mensagens"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "adiciona tokens especiais"
      },
      "seq": {
        "label": "Uma sequência",
        "sub": "todos os turnos em fila"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "continua o texto"
      }
    },
    "edges": {
      "a-p": "digita",
      "p-t": "mensagens",
      "t-s": "tokens",
      "s-m": "lê",
      "m-p": "resposta"
    },
    "steps": [
      {
        "title": "Um chat é uma lista de mensagens",
        "text": [
          "Ana digita \"What is the capital of France?\". O app guarda isso como uma mensagem com um <b>papel</b>: system (configuração), user (Ana) ou assistant (o modelo).",
          "Mas um modelo não faz ideia do que é uma \"mensagem\". Ele só lê tokens."
        ],
        "metrics": [
          {
            "label": "Papéis",
            "value": "3"
          },
          {
            "label": "Mensagens",
            "value": "1"
          }
        ],
        "flows": [
          "pergunta"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "O template achata tudo",
        "text": [
          "Um <b>chat template</b> transforma a lista num único texto. Cada mensagem é envolvida por marcadores que dizem quem está falando e onde o turno termina.",
          "Este formato (ChatML) envolve cada turno em &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "mensagens",
          "um texto"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Marcadores são tokens especiais",
        "text": [
          "Cada marcador é um <b>token especial</b>: um id reservado adicionado ao vocabulário que nunca aparece em texto da web, para não se confundir com palavras normais.",
          "Dois por turno: um para abrir, um para fechar."
        ],
        "metrics": [
          {
            "label": "Tokens especiais / turno",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Abra o turno do assistente e deixe continuar",
        "text": [
          "O app termina o texto com um turno de assistente aberto: &lt;|im_start|&gt;assistant. Esse é o <b>prompt de geração</b>.",
          "O modelo faz o que sempre faz: prevê o próximo token. Aqui a continuação mais provável é uma resposta."
        ],
        "subs": {
          "seq": "termina: …assistant"
        },
        "metrics": [
          {
            "label": "Sequências que o modelo vê",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Ele para no token de fim de turno",
        "text": [
          "O modelo escreve \"The capital of France is Paris.\" e depois produz &lt;|im_end|&gt;. O app vigia esse <b>token de fim de turno</b>, para de gerar e mostra a resposta.",
          "Parar ali é aprendido com milhares de chats de exemplo que terminam do mesmo jeito."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Template errado, comportamento estranho",
        "text": [
          "Entregue ao modelo um formato diferente daquele em que foi treinado e ele pode nunca emitir o token de fim, continuar escrevendo e até inventar a próxima pergunta da Ana. Isso é um <b>descompasso de template</b>.",
          "As bibliotecas leem o template certo dos arquivos do modelo, então use-o."
        ],
        "takeaway": "Papéis viram tokens especiais; o modelo vê um texto e para no token de fim de turno.",
        "subs": {
          "tmpl": "formato errado"
        },
        "flows": [
          "User: e a Espanha?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Depois de um fine-tuning, seu modelo responde e continua: \"User: thanks! Assistant: you're welcome…\". Qual é a causa mais provável?",
        "options": [
          "O modelo é pequeno demais",
          "A inferência usa outro chat template, então o token de fim de turno nunca é gerado ou nunca é vigiado",
          "A temperatura está baixa demais"
        ],
        "why": "O modelo aprendeu a fechar o turno com um token específico num formato específico. Outro formato, ou uma regra de parada no token errado, deixa-o seguir falando."
      },
      {
        "q": "Por que um modelo de chat precisa de tokens especiais?",
        "options": [
          "Porque o modelo só lê uma sequência de tokens, então papéis e fins de turno precisam ser escritos nela",
          "Para deixar o texto mais curto",
          "Porque texto da web não tem pontuação"
        ],
        "why": "Não existe entrada separada para \"mensagem\". Quem fala e onde um turno acaba precisam ser marcados dentro da sequência, com ids que texto comum nunca usa."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "De onde vêm as conversas",
    "summary": "Ben escreve 1.000 chats de exemplo à mão; um modelo gerador transforma isso em mais 100.000, e filtros descartam metade antes de qualquer treino.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "escreve à mão"
      },
      "seed": {
        "label": "Conjunto semente",
        "sub": "1.000 chats humanos"
      },
      "gen": {
        "label": "Modelo gerador",
        "sub": "escreve novos chats"
      },
      "raw": {
        "label": "Chats sintéticos",
        "sub": "100.000 brutos"
      },
      "filt": {
        "label": "Filtros",
        "sub": "dedup · juiz · checar"
      },
      "final": {
        "label": "Conjunto de treino",
        "sub": "51.000 chats"
      }
    },
    "edges": {
      "b-s": "escreve",
      "s-g": "exemplos",
      "r-f": "100.000",
      "f-t": "50.000 mantidos",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Humanos escrevem os primeiros exemplos",
        "text": [
          "Para ensinar um modelo a responder, o laboratório precisa de <b>dados de instrução</b>: prompts pareados com respostas ideais. Ben, um anotador, escreve tudo à mão.",
          "Números ilustrativos: a uns 20 minutos cada, 1.000 bons exemplos levam cerca de 333 horas do Ben."
        ],
        "metrics": [
          {
            "label": "Por exemplo",
            "value": "~20 min"
          },
          {
            "label": "1.000 exemplos",
            "value": "≈ 333 h"
          }
        ],
        "flows": [
          "prompt + resposta"
        ]
      },
      {
        "title": "Um modelo aprende o padrão da semente",
        "text": [
          "Esses 1.000 chats viram uma semente. Um modelo gerador forte vê alguns deles e recebe o pedido de escrever novos sobre outros temas, no mesmo estilo.",
          "Texto escrito por um modelo para treinar outro são <b>dados sintéticos</b>."
        ],
        "flows": [
          "5 exemplos"
        ]
      },
      {
        "title": "100.000 chats em horas",
        "text": [
          "O gerador escreve 100.000 chats, 100× a semente, em horas em vez de meses. Ele também pode deixar os prompts mais difíceis de propósito, somando passos e restrições: <b>evolução de instruções</b> (o Auto-Evol faz isso automaticamente)."
        ],
        "metrics": [
          {
            "label": "Chats brutos",
            "value": "100.000"
          },
          {
            "label": "vs semente",
            "value": "100×"
          }
        ],
        "flows": [
          "novos chats"
        ]
      },
      {
        "title": "Filtre forte: metade sai",
        "text": [
          "A saída bruta se repete e tem erros. Quase-duplicatas são removidas (Semhash), respostas checáveis são verificadas (rodar o código, conferir a conta) e um modelo juiz pontua o resto: <b>LLM-as-a-judge</b>.",
          "Aqui 50.000 de 100.000 vão para o lixo."
        ],
        "subs": {
          "filt": "50.000 removidos"
        },
        "metrics": [
          {
            "label": "Removidos",
            "value": "50.000"
          },
          {
            "label": "Mantidos",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "A mistura final",
        "text": [
          "O conjunto de treino são os 1.000 chats humanos mais 50.000 sintéticos filtrados: 51.000. Os exemplos do Ben ainda definem o padrão e servem para auditar o resto.",
          "Um modelo copia os erros do gerador, então <b>qualidade vence quantidade</b>."
        ],
        "takeaway": "Humanos semeiam, modelos multiplicam, filtros decidem o que presta para aprender.",
        "metrics": [
          {
            "label": "Humanos",
            "value": "1.000"
          },
          {
            "label": "Sintéticos",
            "value": "50.000"
          },
          {
            "label": "Total",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Seu gerador escreveu 40.000 problemas de matemática com respostas, e erra cerca de 10% das vezes. Qual filtro ajuda mais?",
        "options": [
          "Remover problemas quase duplicados",
          "Recalcular cada resposta com calculadora ou solver e descartar as que discordarem",
          "Manter tudo: mais dados sempre ajudam"
        ],
        "why": "Quando uma resposta pode ser checada mecanicamente, cheque. A deduplicação não pega respostas erradas, e treinar em 4.000 erradas ensina erros."
      },
      {
        "q": "Se um modelo escreve 100.000 chats em horas, por que o laboratório ainda paga pessoas como o Ben?",
        "options": [
          "Modelos não conseguem escrever em formato de chat",
          "Exemplos humanos semeiam o estilo, definem o padrão de qualidade e pegam pontos cegos do gerador",
          "Leis exigem que dados de treino sejam escritos por humanos"
        ],
        "why": "Dados sintéticos herdam erros e vícios do gerador. Exemplos escritos e revisados por humanos ancoram o que é uma boa resposta."
      }
    ]
  }
});
