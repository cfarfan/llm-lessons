// Português (Brasil): lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "O fine-tuning avalia só a resposta",
    "summary": "O fine-tuning supervisionado usa a mesma loss de próximo token do pré-treinamento, mas num chat com template os 12 tokens do prompt ficam mascarados, então só os 8 da resposta recebem nota.",
    "nodes": {
      "ex": {
        "label": "Um exemplo de chat",
        "sub": "20 tokens"
      },
      "prompt": {
        "label": "Tokens do prompt",
        "sub": "template + pergunta"
      },
      "ans": {
        "label": "Tokens da resposta",
        "sub": "resposta + token de fim"
      },
      "loss": {
        "label": "Loss",
        "sub": "próximo token, −ln p"
      }
    },
    "edges": {
      "e-l": "todos os 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "mascarado",
      "a-l": "avaliado"
    },
    "steps": [
      {
        "title": "Mesma loss, novos dados",
        "text": [
          "O <b>fine-tuning supervisionado</b> (SFT) treina o modelo pré-treinado em exemplos de chat como os do passo anterior. O objetivo não muda: prever cada próximo token, loss −ln p.",
          "Um exemplo: a pergunta da Ana e sua resposta no chat template, 20 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "20"
          },
          {
            "label": "Objetivo",
            "value": "próximo token"
          }
        ],
        "flows": [
          "20 tokens"
        ]
      },
      {
        "title": "Dois tipos de tokens",
        "text": [
          "Contando de forma simples (ignorando quebras de linha), 12 tokens são o prompt: tokens especiais mais \"What is the capital of France?\". 8 são os <b>tokens do assistente</b>: \"The capital of France is Paris.\" mais o token de fim de turno.",
          "Só um desses dois é o que o modelo deve aprender a escrever."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Resposta",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 resposta"
        ]
      },
      {
        "title": "Mascare o prompt",
        "text": [
          "As posições do prompt recebem uma <b>máscara de loss</b>: seu rótulo vira −100, que a loss do PyTorch ignora. O modelo ainda as lê como contexto, mas nunca recebe nota por elas."
        ],
        "subs": {
          "prompt": "lido, não avaliado"
        },
        "flows": [
          "ignorado"
        ],
        "callout": "labels: −100 × 12"
      },
      {
        "title": "Avalie a resposta, incluindo a parada",
        "text": [
          "A média da loss é calculada só sobre os 8 tokens da resposta: 8 de 20 posições contam. O último deles é o token de fim de turno, então o modelo também <b>aprende a parar</b>."
        ],
        "subs": {
          "loss": "média em 8 tokens"
        },
        "metrics": [
          {
            "label": "Avaliados",
            "value": "8 de 20"
          },
          {
            "label": "Fatia",
            "value": "40%"
          }
        ],
        "flows": [
          "8 avaliados"
        ]
      },
      {
        "title": "Por que não avaliar a pergunta também?",
        "text": [
          "Avaliar o prompt gastaria treino <b>imitando o usuário</b>: adivinhando o que as pessoas perguntam, não como responder. Com a máscara, todo gradiente vai para o comportamento do assistente.",
          "Mesma loss de próximo token do pré-treinamento; só mudaram as posições avaliadas."
        ],
        "takeaway": "SFT = loss de próximo token em chats, com o prompt mascarado para aprender só a resposta.",
        "flows": [
          "resposta"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um chat de treino tem 300 tokens de prompt e 50 de resposta. Com o prompt mascarado, quantas posições entram na loss?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Só os tokens do assistente são avaliados. Os 300 tokens do prompt continuam sendo lidos como contexto, mas seus rótulos são ignorados."
      },
      {
        "q": "Seu pipeline de dados mascara por acidente o token de fim de turno junto com o prompt. O que você provavelmente vai ver?",
        "options": [
          "Respostas que não param e seguem escrevendo",
          "Respostas mais curtas",
          "Nenhuma mudança"
        ],
        "why": "O modelo só aprende a emitir o token de fim se essa posição for avaliada. Mascarada, ele nunca aprende quando parar."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Aprender um pouco, esquecer muito",
    "summary": "O lab faz fine-tuning forte em contratos jurídicos: direito dispara, código desaba. Learning rate menor, dados gerais misturados e adapters LoRA preservam ambos.",
    "nodes": {
      "base": {
        "label": "Modelo de chat",
        "sub": "direito 55% · código 60%"
      },
      "legal": {
        "label": "Dados jurídicos",
        "sub": "50.000 contratos"
      },
      "ft": {
        "label": "Fine-tuning",
        "sub": "LR alto · 3 épocas"
      },
      "out": {
        "label": "Modelo jurídico",
        "sub": "ainda não treinado"
      },
      "mix": {
        "label": "Dados gerais",
        "sub": "20% de cada batch"
      },
      "lora": {
        "label": "Adapters LoRA",
        "sub": "pequenos, treináveis"
      }
    },
    "edges": {
      "b-f": "pesos",
      "l-f": "contratos",
      "m-f": "código, chat",
      "a-o": "somados"
    },
    "steps": [
      {
        "title": "Um escritório quer um especialista jurídico",
        "text": [
          "O laboratório faz fine-tuning do modelo de chat em 50.000 contratos para um escritório de advocacia. Antes do treino, ele marca 55% num teste jurídico e 60% num de código (notas ilustrativas).",
          "Isso é <b>fine-tuning de domínio</b>: mais treino, num tipo estreito de texto."
        ],
        "metrics": [
          {
            "label": "Direito",
            "value": "55%"
          },
          {
            "label": "Código",
            "value": "60%"
          }
        ],
        "flows": [
          "pesos 7B",
          "contratos"
        ]
      },
      {
        "title": "Direito sobe, código some",
        "text": [
          "Treinado forte (learning rate alto, 3 passadas só em texto jurídico), a nota em direito salta para 80%. A de código cai para 25%.",
          "Perder habilidades antigas ao aprender uma nova e estreita é o <b>esquecimento catastrófico</b>."
        ],
        "subs": {
          "out": "direito 80% · código 25%"
        },
        "metrics": [
          {
            "label": "Direito",
            "value": "55% → 80%"
          },
          {
            "label": "Código",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "novos pesos"
        ]
      },
      {
        "title": "Toda habilidade mora nos mesmos pesos",
        "text": [
          "Não existe uma \"parte de código\" separada. Todas as habilidades se espalham pelos mesmos 7 bilhões de <b>pesos compartilhados</b>. Gradientes de contratos só puxam na direção de contratos, e nada puxa de volta para código."
        ],
        "flows": [
          "só direito",
          "código apagado"
        ]
      },
      {
        "title": "Correções 1 e 2: passos suaves, dados misturados",
        "text": [
          "Treine de novo com learning rate 10× menor e uma passada, e preencha 20% de cada batch com dados gerais, incluindo código. Misturar dados antigos de volta se chama <b>replay</b>.",
          "Agora direito chega a 77% e código se mantém em 52%."
        ],
        "subs": {
          "ft": "LR baixo · 1 época",
          "out": "direito 77% · código 52%"
        },
        "metrics": [
          {
            "label": "Direito",
            "value": "77%"
          },
          {
            "label": "Código",
            "value": "52%"
          }
        ],
        "flows": [
          "80% direito",
          "20% geral",
          "equilibrado"
        ]
      },
      {
        "title": "Correção 3: congele a base, treine um adapter",
        "text": [
          "O <b>LoRA</b> congela todos os pesos originais e treina duas matrizes finas ao lado de cada grande. Em rank 16, uma matriz 4.096 × 4.096 (16,8 M pesos) ganha 2 × 4.096 × 16 = 131.072 pesos novos: 0,8%.",
          "Código fica em 59%; o curso de FDE mostra <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA e QLoRA: fine-tuning em uma GPU</a>."
        ],
        "takeaway": "Treine de leve, misture dados gerais ou treine só um adapter: habilidade nova, antigas preservadas.",
        "subs": {
          "base": "congelado",
          "out": "direito 76% · código 59%"
        },
        "metrics": [
          {
            "label": "Treináveis",
            "value": "0,8%"
          },
          {
            "label": "Direito",
            "value": "76%"
          },
          {
            "label": "Código",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% pesos"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Após fazer fine-tuning de um bot de suporte em 20.000 tickets seus, ele não escreve mais SQL simples que fazia antes. O que houve?",
        "options": [
          "Alucinação",
          "Esquecimento catastrófico",
          "A janela de contexto estourou",
          "A tokenização mudou"
        ],
        "why": "O treino estreito afastou pesos compartilhados das habilidades que os tickets nunca exercitaram. Misturar dados gerais ou usar LoRA evita isso."
      },
      {
        "q": "Qual mudança protege melhor as habilidades gerais ao adicionar uma especialidade jurídica?",
        "options": [
          "Aumentar o learning rate para o treino acabar mais cedo",
          "Treinar mais épocas nos dados jurídicos",
          "Treinar um adapter LoRA e misturar alguns dados gerais em cada batch"
        ],
        "why": "O LoRA deixa os pesos base intactos, e os dados gerais em replay continuam puxando o modelo de volta para suas habilidades antigas."
      }
    ]
  }
});
