// Português (Brasil): lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Conta de memória: por que GPUs esperam",
    "summary": "Ana conversa com um modelo 7B numa H100: cada token lê todos os 14 GB de pesos da memória, então um usuário recebe no máximo ~240 tokens/s, e agrupar usuários em batch divide essa leitura.",
    "nodes": {
      "hbm": {
        "label": "Memória da GPU",
        "sub": "80 GB · 14 GB de pesos",
        "tag": "HBM"
      },
      "cores": {
        "label": "Núcleos da GPU",
        "sub": "fazem a conta"
      },
      "ana": {
        "label": "Ana",
        "sub": "espera cada token"
      },
      "others": {
        "label": "Mais 15 usuários",
        "sub": "conversando juntos"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 tokens"
    },
    "steps": [
      {
        "title": "O modelo mora na memória da GPU",
        "text": [
          "Ana conversa com o modelo 7B rodando numa H100. Seus 7 bilhões de pesos, 2 bytes cada, ocupam 14 GB dos 80 GB da GPU.",
          "Essa memória rápida ao lado do chip é a <b>HBM</b> (memória de alta largura de banda). Os núcleos só calculam sobre o que ela envia."
        ],
        "metrics": [
          {
            "label": "Pesos",
            "value": "14 GB"
          },
          {
            "label": "Memória GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Cada token lê todos os pesos",
        "text": [
          "Para produzir um token, todas as 32 camadas rodam, então cada um dos 14 GB de pesos precisa viajar até os núcleos uma vez.",
          "A <b>largura de banda de memória</b> da H100 é 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms, só para mover os números."
        ],
        "metrics": [
          {
            "label": "Largura de banda",
            "value": "3,35 TB/s"
          },
          {
            "label": "Tempo de leitura",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "A matemática é a parte rápida",
        "text": [
          "A aritmética dá cerca de 2 operações por peso: 14 bilhões por token. A cerca de 1.000 trilhões de operações por segundo, isso leva uns 0,014 ms.",
          "Assim os núcleos ficam ociosos mais de 99% do tempo, esperando dados. A geração é <b>limitada por memória</b> (memory-bound)."
        ],
        "takeaway": "Para um usuário, mover pesos leva ~300× mais tempo do que a conta.",
        "subs": {
          "cores": "ociosos, esperando"
        },
        "metrics": [
          {
            "label": "Conta",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Memória",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "carregando…"
        ]
      },
      {
        "title": "Um limite de velocidade para um usuário",
        "text": [
          "Um token a cada 4,2 ms significa no máximo cerca de 240 tokens por segundo para a Ana, por mais rápidos que sejam os núcleos.",
          "Essa fase token a token é o <b>decode</b>. Servidores reais ficam abaixo do limite, mas o teto é largura de banda ÷ tamanho do modelo."
        ],
        "subs": {
          "cores": "fazem a conta",
          "ana": "≤ 240 tokens/s"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Velocidade máx.",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "O batching compartilha a leitura",
        "text": [
          "Atenda 16 usuários juntos: os pesos são lidos uma vez e usados para 16 tokens. A conta sobe para uns 0,22 ms, ainda muito abaixo de 4,2 ms.",
          "Com <b>batching</b>, cada usuário mantém ~240 tokens/s e a GPU produz cerca de 3.800 tokens/s no total. Veja <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">Servindo muitos usuários: memória do KV cache, paged attention e continuous batching</a>."
        ],
        "takeaway": "Uma leitura de pesos, muitos tokens: é por isso que servidores fazem batch.",
        "subs": {
          "cores": "ocupados p/ 16 usuários"
        },
        "metrics": [
          {
            "label": "Usuários",
            "value": "16"
          },
          {
            "label": "Total",
            "value": "≈ 3.800 tok/s"
          }
        ],
        "flows": [
          "14 GB, 1×",
          "1 token",
          "15 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O mesmo modelo 7B é reduzido para 4 bits por peso (3,5 GB) na mesma H100. Mais ou menos quanto leva um token para um único usuário?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Tempo de decode ≈ bytes lidos ÷ largura de banda: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, ou até ~950 tokens/s."
      },
      {
        "q": "Um time compra uma GPU com o dobro de computação, mas a mesma largura de banda de memória. O que acontece com os tokens por segundo de um usuário?",
        "options": [
          "Praticamente dobra",
          "Mal muda",
          "Cai pela metade"
        ],
        "why": "O decode para um usuário é limitado por memória: os núcleos já ficam esperando os pesos, então fazer contas mais rápido não ajuda."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Menos bits por peso",
    "summary": "Uma linha de pesos do modelo 7B é arredondada para 8 e depois 4 bits: o modelo encolhe de 14 GB para 7 GB e 3,5 GB, até que um peso outlier estraga o arredondamento.",
    "nodes": {
      "row": {
        "label": "Pesos de 16 bits",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Escala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Inteiros de 8 bits",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Pesos reconstruídos",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Inteiros de 4 bits",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Soluções",
        "sub": "grupos pequenos · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ escala",
      "s-8": "arredonda",
      "8-r": "× escala",
      "s-4": "arredonda",
      "4-r": "× escala"
    },
    "steps": [
      {
        "title": "Todo peso hoje tem 16 bits",
        "text": [
          "Aqui estão 4 dos 7 bilhões de pesos do modelo 7B. Cada um é guardado em 16 bits (2 bytes), então o modelo tem 14 GB.",
          "O número de bits por peso é sua <b>precisão</b>. Menos bits: arquivo menor e menos bytes para ler por token."
        ],
        "metrics": [
          {
            "label": "Bits por peso",
            "value": "16"
          },
          {
            "label": "Tamanho do modelo",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Mapeie para níveis de 8 bits",
        "text": [
          "8 bits dão 256 níveis; usamos −127 a 127. Escolha uma <b>escala</b> para o maior peso cair em 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Divida cada peso pela escala e arredonde: 16, −69, 127, −8. Guarde esses inteiros mais a única escala."
        ],
        "metrics": [
          {
            "label": "Níveis",
            "value": "256"
          },
          {
            "label": "Escala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Multiplique de volta ao calcular",
        "text": [
          "Na hora de rodar, multiplique cada inteiro pela escala para <b>desquantizar</b>: 0,123, −0,532, 0,980, −0,062. Todo erro fica abaixo de 0,004.",
          "O modelo agora ocupa 7 GB e responde quase exatamente como antes."
        ],
        "metrics": [
          {
            "label": "Erro máx.",
            "value": "< 0,004"
          },
          {
            "label": "Tamanho do modelo",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Desça para 4 bits",
        "text": [
          "<b>4 bits</b> têm só 16 níveis (−8 a 7). Escala = 0,98 ÷ 7 = 0,14, e a linha vira 1, −4, 7, 0.",
          "Reconstruída: 0,14, −0,56, 0,98, 0. Os erros sobem para 0,06, mas o modelo tem 3,5 GB e costuma perder pouca qualidade."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Níveis",
            "value": "16"
          },
          {
            "label": "Erro máx.",
            "value": "0,06"
          },
          {
            "label": "Tamanho do modelo",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, arred.",
          "× 0,14"
        ]
      },
      {
        "title": "Um outlier estraga a linha",
        "text": [
          "Agora suponha que o terceiro peso seja 9,8, dez vezes o valor anterior. Modelos reais têm alguns desses <b>outliers</b>, e eles importam.",
          "A escala salta para 9,8 ÷ 7 = 1,4, e 0,12, −0,53 e −0,06 viram todos 0. Três pesos simplesmente sumiram."
        ],
        "takeaway": "Um único peso grande dita a escala, e pesos pequenos arredondam para zero.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Escala",
            "value": "1,4"
          },
          {
            "label": "Pesos perdidos",
            "value": "3 de 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Lidando com os outliers",
        "text": [
          "Soluções: dê a cada grupo pequeno de pesos (digamos 128) sua própria escala, para um outlier estragar só o seu grupo.",
          "Métodos como <b>GPTQ</b> e AWQ vão além: protegem os pesos mais importantes e corrigem erros de arredondamento no caminho. Escalas por grupo são como funcionam os formatos de 4 bits do llama.cpp."
        ],
        "takeaway": "Metade dos bits, metade da memória, metade do tempo de leitura por token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "uma a cada 128 pesos",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16 bits",
            "value": "14 GB"
          },
          {
            "label": "8 bits",
            "value": "7 GB"
          },
          {
            "label": "4 bits",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "escala p/ grupo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um modelo 13B é guardado em 16 bits. Cerca de quanta memória seus pesos precisam em 4 bits?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 bilhões × 0,5 byte = 6,5 GB. Em 16 bits seriam 26 GB, em 8 bits 13 GB."
      },
      {
        "q": "Um grupo de pesos é quantizado para 4 bits e quase todos viram 0. Qual é a causa mais provável?",
        "options": [
          "Os pesos já eram todos zero",
          "Um peso muito grande ditou a escala, fazendo os pequenos arredondarem para zero",
          "4 bits só conseguem guardar zero e um"
        ],
        "why": "A escala segue o maior valor absoluto. Um outlier deixa cada degrau tão grosso que pesos comuns somem; grupos menores ou métodos atentos a outliers resolvem."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Um modelo pequeno rascunha, o grande confere",
    "summary": "Um modelo rascunho minúsculo chuta 4 tokens da resposta da Ana; o modelo 7B confere os 4 numa passada, mantém 3 e corrige o 4º: 4 tokens em 5,4 ms em vez de 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Modelo rascunho",
        "sub": "0,5B · 0,3 ms por token"
      },
      "big": {
        "label": "Modelo 7B",
        "sub": "14 GB · 4,2 ms por passada"
      },
      "guess": {
        "label": "Chute do rascunho",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Checagem",
        "sub": "1 passada, 4 posições"
      },
      "out": {
        "label": "Resposta da Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "os 4 de uma vez",
      "b-c": "compara",
      "c-o": "mantém"
    },
    "steps": [
      {
        "title": "Uma passada lenta por token",
        "text": [
          "A resposta da Ana está sendo escrita pelo modelo 7B. Cada passada lê todos os 14 GB de pesos e devolve um token: cerca de 4,2 ms.",
          "Esse loop um após o outro é <b>decodificação autorregressiva</b>. Quatro tokens levam 4 passadas: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Por token",
            "value": "4,2 ms"
          },
          {
            "label": "4 tokens",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Um modelo minúsculo chuta adiante",
        "text": [
          "Um <b>modelo rascunho</b>, aqui de 0,5B parâmetros (1 GB), corre na frente e chuta os próximos 4 tokens: \" Paris\", \".\", \" It\", \" has\".",
          "Ele é bem menos esperto, mas é 14 vezes menor: 4 chutes levam cerca de 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Tempo rascunho",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "O modelo grande confere os 4 de uma vez",
        "text": [
          "O modelo 7B lê os 4 chutes numa única passada e calcula, em cada posição, o token que ele teria escolhido.",
          "Como o decode é limitado por memória, conferir 4 posições custa quase os mesmos 4,2 ms que gerar 1. Isso é <b>verificação</b>."
        ],
        "metrics": [
          {
            "label": "Passadas grandes",
            "value": "1"
          },
          {
            "label": "Tempo",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 tokens",
          "Paris . It is"
        ]
      },
      {
        "title": "Mantenha o que ambos concordam",
        "text": [
          "Os modelos concordam em \" Paris\", \".\" e \" It\". Na 4ª posição o modelo 7B quer \" is\", não \" has\".",
          "Fique com o <b>prefixo aceito</b> (3 tokens), descarte \" has\" e adicione o \" is\" do próprio 7B. Essa passada rendeu 4 tokens."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Aceitos",
            "value": "3 de 4"
          },
          {
            "label": "Tokens ganhos",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Mesma resposta, três vezes mais rápido",
        "text": [
          "4 tokens levaram 1,2 + 4,2 = 5,4 ms em vez de 16,8 ms, cerca de 3× mais rápido. Todo token mantido foi escolhido pelo 7B, então o texto é idêntico ao sem rascunho (com sampling: mesma distribuição).",
          "Isso é <b>speculative decoding</b>. Compensa quando o rascunho acerta bem; chutes errados desperdiçam só o custo pequeno do rascunho."
        ],
        "takeaway": "Chute barato, verifique numa passada grande, fique com o prefixo aceito.",
        "metrics": [
          {
            "label": "Antes",
            "value": "16,8 ms"
          },
          {
            "label": "Depois",
            "value": "5,4 ms"
          },
          {
            "label": "Ganho",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "chuta",
          "confere",
          "compara",
          "+4 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O modelo rascunho erra logo no primeiro token quase toda vez. O que acontece?",
        "options": [
          "A saída piora, porque tokens do rascunho escapam",
          "A saída fica igual, mas há pouco ou nenhum ganho de velocidade",
          "O modelo grande é pulado para ganhar tempo"
        ],
        "why": "Só tokens com que o modelo grande concorda são mantidos, então a qualidade nunca muda. Com poucos tokens aceitos, cada passada grande ainda rende cerca de um token, mais o custo do rascunho."
      },
      {
        "q": "Por que o modelo 7B consegue conferir 4 tokens de rascunho quase pelo preço de gerar 1?",
        "options": [
          "Ele pula metade das camadas ao conferir",
          "Uma passada é limitada por ler os pesos, e uma leitura serve para todas as 4 posições",
          "O modelo rascunho faz a checagem",
          "Conferir usa uma cópia menor dos pesos"
        ],
        "why": "O decode é limitado por memória: carregar 14 GB domina. Uma vez carregados, calcular 4 posições em vez de 1 acrescenta pouco tempo."
      }
    ]
  }
});
