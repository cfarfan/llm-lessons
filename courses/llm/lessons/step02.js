// Step 2: Words as numbers
window.LESSONS.push({
  id: 'tokens-to-ids',
  step: 2,
  title: 'Text becomes token ids',
  summary: 'Ana\'s prompt is cut into 5 known pieces and swapped for 5 numbers; a rare word is cut into smaller pieces instead.',
  nodes: [
    { id: 'ana', label: 'Ana\'s prompt', sub: '"The capital of France is"', kind: 'user', icon: 'user', x: 130, y: 120, w: 200 },
    { id: 'tok', label: 'Tokenizer', sub: 'cuts text into pieces', kind: 'service', icon: 'scissors', x: 440, y: 120, w: 200 },
    { id: 'pieces', label: 'Tokens', sub: 'The · capital · of · France · is', kind: 'data', icon: 'token', x: 790, y: 120, w: 230, appear: 1 },
    { id: 'vocab', label: 'Vocabulary', sub: 'every piece has an id', kind: 'data', icon: 'book', x: 440, y: 400, w: 200, appear: 2 },
    { id: 'ids', label: 'Token ids', sub: '464 · 3139 · 286 · 4881 · 318', kind: 'data', icon: 'list', x: 790, y: 400, w: 230, appear: 2 },
    { id: 'bpe', label: 'How pieces are chosen', sub: 'merge the most frequent pair, again and again', kind: 'note', x: 140, y: 400, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'a-t', from: 'ana', to: 'tok', label: 'text' },
    { id: 't-p', from: 'tok', to: 'pieces', label: 'split', appear: 1 },
    { id: 'p-v', from: 'pieces', to: 'vocab', label: 'look up', appear: 2 },
    { id: 'v-i', from: 'vocab', to: 'ids', label: 'ids', appear: 2 },
    { id: 'b-v', from: 'bpe', to: 'vocab', dashed: true, appear: 4 },
  ],
  steps: [
    {
      title: 'A model cannot read letters',
      text: [
        'The model only does arithmetic, so Ana\'s 24 characters must become numbers first.',
        'The <b>tokenizer</b> does that. It runs before the model and after it, turning text into numbers and numbers back into text.',
      ],
      focus: ['ana', 'tok', 'a-t'],
      flows: [{ edge: 'a-t', label: 'text' }],
      states: { tok: 'pulse' },
      metrics: [{ label: 'Characters', value: '24', tone: 'info' }],
    },
    {
      title: 'Cut into known pieces',
      text: [
        'The tokenizer cuts the text into pieces it has seen before. Each piece is a <b>token</b>.',
        'Common words are one token each, and the space before a word belongs to it: " capital", not "capital". 24 characters, 5 tokens.',
      ],
      focus: ['tok', 'pieces', 't-p'],
      flows: [{ edge: 't-p', label: '5 tokens' }],
      callout: { node: 'pieces', text: '"The" " capital" " of" " France" " is"', below: true },
      metrics: [{ label: 'Tokens', value: '5', tone: 'info' }, { label: 'Characters per token', value: '≈ 4.8', tone: 'info' }],
    },
    {
      title: 'Each piece has an id',
      text: [
        'A fixed list of every piece the tokenizer knows is its <b>vocabulary</b>. Each piece\'s position in the list is its id.',
        'In GPT-2\'s list of 50,257, " France" is 4881. Our 7B model has its own list of 32,000, with different ids.',
      ],
      focus: ['pieces', 'vocab', 'ids', 'p-v', 'v-i'],
      flows: [{ edge: 'p-v', label: ' France' }, { edge: 'v-i', label: '4881', tone: 'good', delay: 0.9 }],
      states: { ids: 'good' },
      metrics: [{ label: 'GPT-2 vocabulary', value: '50,257', tone: 'info' }, { label: '7B model', value: '32,000', tone: 'info' }],
      takeaway: 'Text → tokens → ids. The model only ever sees the ids.',
    },
    {
      title: 'A rare word splits into pieces',
      text: [
        'Ana types <em>counterintuitively</em>. It is not in GPT-2\'s vocabulary as one piece, so it is cut into known parts: counter · intuitive · ly, 3 tokens.',
        'Pieces smaller than words are <b>subwords</b>. Any text can be spelled with them, down to single bytes, so no word is ever unknown.',
      ],
      focus: ['ana', 'tok', 'pieces', 'a-t', 't-p'],
      flows: [{ edge: 'a-t', label: 'counterintuitively' }, { edge: 't-p', label: '3 tokens', tone: 'warn', delay: 0.9 }],
      subs: { ana: '"counterintuitively"', pieces: 'counter · intuitive · ly' },
      states: { pieces: 'warn' },
      metrics: [{ label: 'Words', value: '1', tone: 'info' }, { label: 'Tokens', value: '3', tone: 'warn' }],
    },
    {
      title: 'The pieces were learned from text',
      text: [
        'Nobody wrote the vocabulary. <b>Byte-pair encoding</b> starts from single bytes and keeps merging the pair that appears most often in lots of text, until the list is full.',
        'Frequent words end up whole; rare ones stay in pieces. <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization">BPE step by step</a>.',
      ],
      focus: ['bpe', 'vocab', 'b-v'],
      flows: [{ edge: 'b-v', label: 'merges' }],
      subs: { ana: '"The capital of France is"', pieces: 'The · capital · of · France · is', vocab: '32,000 learned pieces' },
      states: { vocab: 'good', bpe: 'pulse' },
      callout: { node: 'bpe', text: '"t" + "h" → "th", then "th" + "e" → "the" …', below: true },
      takeaway: 'Common text costs few tokens; rare text costs many.',
    },
  ],
  quiz: [
    {
      q: 'A model has a context of 4,096 tokens. About how many English words fit?',
      options: ['Exactly 4,096', 'About 3,000, since common words are one token and rarer ones take several', 'About 16,000, one per character', 'It depends only on the number of sentences'],
      answer: 1,
      why: 'Limits are counted in tokens, not words. English averages roughly 0.75 words per token, so 4,096 tokens is about 3,000 words.',
    },
    {
      q: 'A team switches to a model with a different tokenizer and keeps sending the old model\'s token ids. What happens?',
      options: ['Nothing, ids are standard across models', 'The ids point to different pieces in the new vocabulary, so the model reads garbage', 'The new model converts them automatically', 'Only rare words are affected'],
      answer: 1,
      why: 'Every tokenizer has its own vocabulary and numbering. 4881 is " France" in GPT-2 and something else elsewhere: always send text, or ids from the matching tokenizer.',
    },
  ],
  readMore: [
    { title: 'Let\'s build the GPT tokenizer', url: 'https://www.youtube.com/watch?v=zduSFxRajkE' },
  ],
});

window.LESSONS.push({
  id: 'embeddings-meaning-as-direction',
  step: 2,
  title: 'Each id becomes a vector',
  summary: 'Token id 4881 (" France" in GPT-2\'s numbering) picks one row of 4,096 numbers. Drawn on a 2-D sketch, similar words sit close and the step from man to woman is the same as from king to queen.',
  groups: [
    { id: 'map', label: 'Toy 2-D sketch of the vector space', x: 300, y: 30, w: 640, h: 490 },
  ],
  nodes: [
    { id: 'id', label: 'Token id', sub: 'GPT-2 id 4881 = " France"', kind: 'data', icon: 'token', x: 140, y: 110, w: 190 },
    { id: 'table', label: 'Embedding table', sub: '32,000 rows × 4,096', kind: 'data', icon: 'table', x: 140, y: 320, w: 200 },
    { id: 'france', label: 'France', sub: 'row 4881', kind: 'data', icon: 'vectors', x: 540, y: 450, w: 150 },
    { id: 'italy', label: 'Italy', sub: 'close to France', kind: 'data', icon: 'vectors', x: 790, y: 450, w: 150, appear: 1 },
    { id: 'man', label: 'man', sub: '(1, 1)', kind: 'data', icon: 'vectors', x: 430, y: 290, w: 140, appear: 2 },
    { id: 'woman', label: 'woman', sub: '(1, 3)', kind: 'data', icon: 'vectors', x: 430, y: 110, w: 140, appear: 2 },
    { id: 'king', label: 'king', sub: '(5, 1)', kind: 'data', icon: 'vectors', x: 800, y: 290, w: 140, appear: 3 },
    { id: 'queen', label: 'queen', sub: '(5, 3)', kind: 'data', icon: 'vectors', x: 800, y: 110, w: 140, appear: 3 },
  ],
  edges: [
    { id: 'i-t', from: 'id', to: 'table', label: 'row 4881' },
    { id: 't-f', from: 'table', to: 'france', label: 'vector' },
    { id: 'f-i', from: 'france', to: 'italy', label: 'close', dashed: true, oneway: false, appear: 1 },
    { id: 'm-w', from: 'man', to: 'woman', label: '+ (0, 2)', appear: 2 },
    { id: 'k-q', from: 'king', to: 'queen', label: '+ (0, 2)', appear: 3 },
  ],
  steps: [
    {
      title: 'An id picks a row',
      text: [
        'The model keeps a table with one row per vocabulary token: 32,000 rows of 4,096 numbers. Id 4881 (" France" in GPT-2\'s numbering, kept here as a label) picks row 4881.',
        'That row is the token\'s <b>embedding</b>, a vector: a list of numbers you can also read as a point in space.',
      ],
      focus: ['id', 'table', 'france', 'i-t', 't-f'],
      flows: [{ edge: 'i-t', label: '4881' }, { edge: 't-f', label: '4,096 numbers', delay: 0.9 }],
      callout: { node: 'table', text: 'row 4881: 0.012, −0.31, 0.27, … (4,096)', below: true },
      metrics: [{ label: 'Table', value: '32,000 × 4,096', tone: 'info' }, { label: 'Numbers', value: '≈ 131 million', tone: 'info' }],
    },
    {
      title: 'Words used alike sit close',
      text: [
        'Squash 4,096 dimensions into a 2-D sketch and France lands right next to Italy: both appear in the same kinds of sentences.',
        'Closeness is measured by the angle between vectors, <b>cosine similarity</b>. <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity">More on cosine</a>.',
      ],
      focus: ['france', 'italy', 'f-i', 'map'],
      flows: [{ edge: 'f-i', label: 'similar', tone: 'good' }],
      states: { france: 'good', italy: 'good' },
      metrics: [{ label: 'France · Italy', value: 'close', tone: 'good' }],
    },
    {
      title: 'A move can mean something',
      text: [
        'In this toy sketch, man sits at (1, 1) and woman at (1, 3). The move between them, (0, 2), is a <b>direction</b>.',
        'Directions in the space can stand for ideas: here, roughly "male → female".',
      ],
      focus: ['man', 'woman', 'm-w'],
      flows: [{ edge: 'm-w', label: '+ (0, 2)' }],
      states: { woman: 'pulse' },
      metrics: [{ label: 'man → woman', value: '+ (0, 2)', tone: 'info' }],
    },
    {
      title: 'The same move works elsewhere',
      text: [
        'King sits at (5, 1). Add the same (0, 2) and you land on (5, 3): queen.',
        'So king − man + woman ≈ queen. This <b>vector arithmetic</b> works only roughly in real models, but it shows that meaning is stored as geometry.',
      ],
      focus: ['man', 'woman', 'king', 'queen', 'm-w', 'k-q'],
      flows: [{ edge: 'm-w', label: '+ (0, 2)' }, { edge: 'k-q', label: '+ (0, 2)', tone: 'good', delay: 0.9 }],
      states: { queen: 'good' },
      callout: { node: 'king', text: '(5,1) − (1,1) + (1,3) = (5,3)', below: true },
      takeaway: 'Similar meaning → nearby points; a relation → a direction.',
    },
    {
      title: 'Nobody placed these points',
      text: [
        'The table starts as random numbers. Training nudges each row, like any other weight, until tokens used in similar contexts get similar vectors.',
        'So embeddings are <b>learned</b>: 131 million of our model\'s 7 billion parameters live in this one table.',
      ],
      focus: ['id', 'table', 'france', 'i-t', 't-f'],
      flows: [{ edge: 'i-t', label: '4881' }, { edge: 't-f', label: 'learned row', tone: 'good', delay: 0.9 }],
      subs: { table: 'learned in training' },
      states: { table: 'good' },
      metrics: [{ label: 'Table', value: '≈ 131 M parameters', tone: 'info' }, { label: 'Share of 7B', value: '≈ 2%', tone: 'info' }],
      takeaway: 'An embedding is a learned row of numbers; its position carries meaning.',
    },
  ],
  quiz: [
    {
      q: 'In a model\'s embedding space, "Monday" and "Tuesday" are very close. Why?',
      options: ['Someone grouped the days of the week by hand', 'They appear in very similar contexts in the training text', 'Their token ids are next to each other', 'They have the same number of letters'],
      answer: 1,
      why: 'Embeddings are learned from usage. Words that fill the same slots in sentences get pushed toward similar vectors.',
    },
    {
      q: 'A model has a vocabulary of 50,000 tokens and vectors of 1,024 numbers. How big is its embedding table?',
      options: ['51,024 numbers', 'About 51 million numbers', 'About 1 billion numbers', '1,024 numbers'],
      answer: 1,
      why: 'One row per token, one column per dimension: 50,000 × 1,024 = 51,200,000 ≈ 51 million numbers.',
    },
  ],
  readMore: [
    { title: 'The Illustration Word2Vec', url: 'https://jalammar.github.io/illustrated-word2vec/' },
    { title: 'Word Embeddings', url: 'https://lena-voita.github.io/nlp_course/word_embeddings.html' },
  ],
});

window.LESSONS.push({
  id: 'why-rnns-forget',
  step: 2,
  title: 'Why reading one word at a time failed',
  summary: 'An older model reads a 20-word sentence word by word and has forgotten the subject by the time it reaches the verb.',
  nodes: [
    { id: 'w2', label: 'Word 2', sub: '"keys"', kind: 'data', icon: 'token', x: 115, y: 110, w: 150 },
    { id: 'm2', label: 'Memory 2', sub: 'keys: 100%', kind: 'service', icon: 'memory', x: 115, y: 300, w: 150, appear: 1 },
    { id: 'm10', label: 'Memory 10', sub: 'keys: ?', kind: 'service', icon: 'memory', x: 345, y: 300, w: 150, appear: 1 },
    { id: 'm19', label: 'Memory 19', sub: 'keys: ?', kind: 'service', icon: 'memory', x: 575, y: 300, w: 150, appear: 1 },
    { id: 'verb', label: 'Word 20', sub: '"are" or "is"?', kind: 'metric', icon: 'question', x: 835, y: 300, w: 170 },
    { id: 'sent', label: 'The sentence', sub: 'The keys that Ana left on the table by the window in her aunt\'s big old house last winter ___', kind: 'note', x: 480, y: 460, w: 680 },
  ],
  edges: [
    { id: 'w-m', from: 'w2', to: 'm2', label: 'write', appear: 1 },
    { id: 'm2-10', from: 'm2', to: 'm10', label: '8 words', appear: 1 },
    { id: 'm10-19', from: 'm10', to: 'm19', label: '9 words', appear: 1 },
    { id: 'm19-v', from: 'm19', to: 'verb', label: 'guess', appear: 1 },
    { id: 'att', from: 'verb', to: 'w2', label: 'look back', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'The verb depends on word 2',
      text: [
        'To write word 20 correctly, a model must remember word 2: "keys" is plural, so the verb is "are", not "is".',
        'A link between words far apart is a <b>long-range dependency</b>. Language is full of them.',
      ],
      focus: ['sent', 'w2', 'verb'],
      states: { w2: 'pulse', verb: 'pulse' },
      metrics: [{ label: 'Distance', value: '18 words', tone: 'warn' }],
    },
    {
      title: 'One word at a time, one memory',
      text: [
        'A recurrent network (RNN) reads word 1, then word 2, then word 3, updating one fixed-size memory after each. That memory is the <b>hidden state</b>.',
        '"keys" is written in strongly at word 2.',
      ],
      focus: ['w2', 'm2', 'w-m', 'm2-10'],
      flows: [{ edge: 'w-m', label: 'keys' }, { edge: 'm2-10', label: 'memory', delay: 0.9 }],
      states: { m2: 'good' },
      metrics: [{ label: '"keys" in memory', value: '100%', tone: 'good' }],
    },
    {
      title: 'Every new word overwrites a bit',
      text: [
        'The memory has the same size whatever the sentence length, so each new word pushes out some old content. Say 80% survives each word (a toy number): after 8 words, 0.8⁸ ≈ 17% of "keys" is left.',
        'Gated versions called <b>LSTMs</b> keep more, but long texts still fade.',
      ],
      focus: ['m2', 'm10', 'm2-10'],
      flows: [{ edge: 'm2-10', label: '× 0.8 per word', tone: 'warn' }],
      subs: { m10: 'keys: 17%' },
      states: { m10: 'warn' },
      metrics: [{ label: '"keys" in memory', value: '17%', tone: 'warn' }],
    },
    {
      title: 'At word 20, the subject is gone',
      text: [
        'After 17 updates only 0.8¹⁷ ≈ 2% is left. The nearest nouns are "house" and "winter", so the model writes "is". Wrong.',
        'Training cannot fix it easily: the blame flowing back 18 steps shrinks the same way, the <b>vanishing gradient</b>.',
      ],
      focus: ['m10', 'm19', 'verb', 'm10-19', 'm19-v'],
      flows: [{ edge: 'm10-19', label: 'fading', tone: 'warn' }, { edge: 'm19-v', label: '"is"', tone: 'bad', delay: 0.9 }],
      subs: { m19: 'keys: 2%', verb: '"is" (wrong)' },
      states: { m19: 'bad', verb: 'bad' },
      metrics: [{ label: '"keys" in memory', value: '≈ 2%', tone: 'bad' }],
    },
    {
      title: 'And it is slow',
      text: [
        'Word 20 cannot start until word 19 is done. A 20-word sentence is 20 steps in a row, and a 4,096-token text is 4,096 steps.',
        'This <b>sequential</b> work leaves a GPU, built to do thousands of things at once, mostly idle.',
      ],
      focus: ['m2', 'm10', 'm19', 'verb', 'm2-10', 'm10-19', 'm19-v'],
      flows: [{ edge: 'm2-10', label: '3…10' }, { edge: 'm10-19', label: '11…19', delay: 0.9 }, { edge: 'm19-v', label: '20', delay: 1.8 }],
      states: { m2: 'warn', m10: 'warn', m19: 'warn' },
      metrics: [{ label: 'Steps in a row', value: '20', tone: 'bad' }, { label: 'At the same time', value: '1', tone: 'bad' }],
    },
    {
      title: 'The fix: look back directly',
      text: [
        'What if word 20 could look straight at every earlier word instead of a faded summary? That is <b>attention</b>: "are" finds "keys" in one hop.',
        'Every position can do it at the same time, which suits GPUs. The next step of the course is all about it.',
      ],
      focus: ['verb', 'w2', 'att'],
      flows: [{ edge: 'att', label: 'look back', tone: 'good' }],
      subs: { verb: '"are" (right)' },
      states: { verb: 'good', w2: 'good' },
      metrics: [{ label: 'Hops to word 2', value: '1', tone: 'good' }, { label: 'In parallel', value: 'all 20', tone: 'good' }],
      takeaway: 'One running memory fades and runs in a line; attention looks back directly and in parallel.',
    },
  ],
  quiz: [
    {
      q: 'An RNN must summarize a 2,000-word contract. Which part is it most likely to get wrong?',
      options: ['The last paragraph', 'Details from the first pages, by the time it reaches the end', 'Nothing: its memory grows with the text', 'Only the numbers'],
      answer: 1,
      why: 'Its memory has a fixed size and is overwritten word by word, so early details fade most by the end.',
    },
    {
      q: 'Besides forgetting, why were RNNs hard to train on huge datasets?',
      options: ['They need labeled data', 'Each word waits for the previous one, so the work cannot be spread across a GPU\'s many cores', 'They cannot use gradients', 'They only work on short words'],
      answer: 1,
      why: 'Sequential steps cannot run at the same time. Attention processes all positions in parallel, which is why transformers could scale.',
    },
  ],
  readMore: [
    { title: 'Understanding LSTM Networks', url: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/' },
  ],
});
