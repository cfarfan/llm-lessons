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
        'Ana types <em>unbelievably</em>. It is not in the vocabulary as one piece, so it is cut into known parts, for example un · believ · ably: 3 tokens.',
        'Pieces smaller than words are <b>subwords</b>. Any text can be spelled with them, down to single bytes, so no word is ever unknown.',
      ],
      focus: ['ana', 'tok', 'pieces', 'a-t', 't-p'],
      flows: [{ edge: 'a-t', label: 'unbelievably' }, { edge: 't-p', label: '3 tokens', tone: 'warn', delay: 0.9 }],
      subs: { ana: '"unbelievably"', pieces: 'un · believ · ably' },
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
