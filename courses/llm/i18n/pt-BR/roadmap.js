// Português (Brasil): roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Começo",
      "phase": "Começo",
      "intro": [
        "Um LLM lê suas palavras como números, passa tudo por uma pilha de camadas e escolhe o próximo token. Depois faz isso de novo.",
        "• Todo o resto deste curso é uma parte desse loop, ou como os números dele foram aprendidos.",
        "• Não é preciso mais matemática do que multiplicar e somar."
      ]
    },
    "step-1": {
      "title": "Redes neurais",
      "phase": "A máquina",
      "intro": [
        "Uma rede neural é uma grande função feita de peças simples: multiplicar, somar, curvar. O treino ajusta seus números até as respostas melhorarem.",
        "• A loss diz o quanto a resposta errou; o gradiente diz para que lado ajustar cada número.",
        "• O backpropagation encontra essa direção para bilhões de números de uma vez."
      ]
    },
    "step-2": {
      "title": "Palavras como números",
      "phase": "A máquina",
      "intro": [
        "Um modelo não consegue ler letras. O texto é cortado em tokens, cada token vira um id e cada id vira uma longa lista de números.",
        "• Palavras usadas de formas parecidas acabam com vetores parecidos.",
        "• Modelos antigos liam um token por vez e esqueciam o começo de frases longas."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "A máquina",
      "intro": [
        "A attention permite que cada token olhe para os tokens anteriores e puxe o que precisa, tudo de uma vez em vez de um por um.",
        "• Cada token faz uma pergunta (query) e cada token anterior oferece um rótulo (key) e um conteúdo (value).",
        "• Várias heads procuram coisas diferentes ao mesmo tempo."
      ]
    },
    "step-4": {
      "title": "O transformer",
      "phase": "A máquina",
      "intro": [
        "Um transformer empilha o mesmo bloco dezenas de vezes: attention e depois uma pequena rede por token, cada uma somando seu resultado a um fluxo contínuo.",
        "• As posições entram na conta para que a ordem das palavras importe.",
        "• No topo, scores para cada token do vocabulário escolhem o próximo."
      ]
    },
    "step-5": {
      "title": "Pré-treinamento",
      "phase": "Como é feito",
      "intro": [
        "O pré-treinamento mostra ao modelo trilhões de tokens de texto e pede uma coisa sem parar: adivinhe o próximo token.",
        "• Os dados são filtrados e deduplicados antes; qualidade importa tanto quanto tamanho.",
        "• O trabalho é dividido entre milhares de GPUs por semanas."
      ]
    },
    "step-6": {
      "title": "Dados de chat",
      "phase": "Como é feito",
      "intro": [
        "Um modelo pré-treinado continua texto; ele não responde. Para criar um assistente, você primeiro precisa de exemplos de conversas.",
        "• Tokens especiais marcam quem está falando.",
        "• Muitos exemplos hoje são escritos por outros modelos e depois filtrados."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Como é feito",
      "intro": [
        "O fine-tuning supervisionado treina o modelo nessas conversas para que ele aprenda o formato de uma boa resposta.",
        "• Só os tokens da resposta recebem nota, não os da pergunta.",
        "• Treine forte demais num conjunto estreito e ele esquece o que sabia."
      ]
    },
    "step-8": {
      "title": "Alinhamento",
      "phase": "Como é feito",
      "intro": [
        "As pessoas ranqueiam duas respostas com muito mais facilidade do que escrevem uma perfeita. O treino por preferência transforma esses rankings em um modelo melhor.",
        "• O RLHF treina um reward model primeiro; o DPO aprende direto dos pares.",
        "• Com uma resposta verificável, o aprendizado por reforço pode ensinar raciocínio."
      ]
    },
    "step-9": {
      "title": "Raciocínio",
      "phase": "Como é feito",
      "intro": [
        "Modelos de raciocínio escrevem uma longa cadeia de pensamento antes da resposta. Esses tokens são memória de trabalho, e mais deles podem gerar respostas melhores.",
        "• Pensar custa tempo e tokens na hora da resposta.",
        "• Alguns problemas ganham muito com isso; problemas simples, não."
      ]
    },
    "step-10": {
      "title": "Avaliação",
      "phase": "Como é feito",
      "intro": [
        "Quão bom é um modelo? Benchmarks, perplexity e votos humanos respondem cada um a uma versão diferente dessa pergunta.",
        "• Um modelo que viu o teste durante o treino pontua alto demais.",
        "• Votos frente a frente ranqueiam chatbots do mesmo jeito que o xadrez ranqueia jogadores."
      ]
    },
    "step-11": {
      "title": "Inferência",
      "phase": "Colocando para rodar",
      "intro": [
        "Rodar um modelo significa mover todos os seus números pela memória a cada token. Memória, não conta, costuma ser o limite.",
        "• Menos bits por número encolhem o modelo com pouca perda.",
        "• Um modelo pequeno pode rascunhar tokens para o grande conferir."
      ]
    },
    "step-12": {
      "title": "Por que falha",
      "phase": "Colocando para rodar",
      "intro": [
        "Muitos erros estranhos vêm de como o modelo foi construído: ele vê tokens, não letras; aprendeu até uma data; foi recompensado por agradar pessoas.",
        "• Saber a causa diz como contornar o problema."
      ]
    },
    "step-13": {
      "title": "Olhando por dentro",
      "phase": "Colocando para rodar",
      "intro": [
        "Pesquisadores hoje conseguem achar direções dentro do modelo que representam ideias, e modelos conseguem ler imagens transformando-as em tokens também.",
        "• Aumentar ou diminuir uma direção muda o que o modelo diz."
      ]
    },
    "step-14": {
      "title": "Entrevista",
      "phase": "Colocando para rodar",
      "intro": [
        "Junte tudo: explique como um modelo de chat é construído e como ele responde, do texto bruto da web até o token na sua tela."
      ]
    }
  }
});
