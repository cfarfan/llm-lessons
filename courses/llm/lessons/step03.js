// Step 3: Attention
window.LESSONS.push({
  id: 'query-key-value',
  step: 3,
  title: 'Query, key, value',
  summary: 'In "The animal didn\'t cross the street because it was tired", the word "it" asks a question, every earlier word offers a label, and the best match hands over its meaning.',
  nodes: [
    { id: 'sent', label: 'The sentence', sub: 'The animal didn\'t cross the street because it was tired', kind: 'note', x: 480, y: 60, w: 760 },
    { id: 'animal', label: 'animal', sub: 'word 2', kind: 'data', icon: 'token', x: 160, y: 210, w: 210 },
    { id: 'street', label: 'street', sub: 'word 6', kind: 'data', icon: 'token', x: 160, y: 470, w: 210 },
    { id: 'it', label: 'it', sub: 'word 8: which one?', kind: 'data', icon: 'token', x: 790, y: 340, w: 230 },
    { id: 'mats', label: 'Three learned matrices', sub: 'vector × Wq → query · × Wk → key · × Wv → value', kind: 'note', x: 790, y: 175, w: 260, appear: 5 },
  ],
  edges: [
    { id: 'q-a', from: 'it', to: 'animal', label: 'query', bend: -40 },
    { id: 'q-s', from: 'it', to: 'street', label: 'query', bend: 40 },
    { id: 'v-a', from: 'animal', to: 'it', label: 'value', bend: -40, appear: 3, hide: 4 },
    { id: 'v-s', from: 'street', to: 'it', label: 'value', bend: 40, appear: 4 },
    { id: 'm-i', from: 'mats', to: 'it', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: '"it" needs to know what it means',
      text: [
        'On its own, "it" could mean the animal or the street. To be useful, its vector must pull in meaning from an earlier word.',
        'So "it" sends out a <b>query</b>: a vector that says what it is looking for, roughly "something that can be tired".',
      ],
      focus: ['sent', 'it', 'animal', 'street', 'q-a', 'q-s'],
      flows: [{ edge: 'q-a', label: 'query' }, { edge: 'q-s', label: 'query' }],
      subs: { it: 'query: what was tired?' },
      states: { it: 'pulse' },
    },
    {
      title: 'Every earlier word offers a key',
      text: [
        'Each earlier word has a <b>key</b>: a vector that advertises what it is. Roughly, "animal" says "a living thing" and "street" says "a place".',
        'Keys are not answers yet, just labels to match against.',
      ],
      focus: ['animal', 'street', 'it', 'q-a', 'q-s'],
      flows: [{ edge: 'q-a', label: 'key', reverse: true, tone: 'info' }, { edge: 'q-s', label: 'key', reverse: true, tone: 'info' }],
      subs: { animal: 'key: a living thing', street: 'key: a place' },
    },
    {
      title: 'Query meets key: a match score',
      text: [
        'The query is compared with each key, giving one number per word: the match <b>score</b>. In this toy, "animal" scores 8 and "street" scores 1.',
        'A high score means "this word has what I need".',
      ],
      focus: ['animal', 'street', 'it', 'q-a', 'q-s'],
      labels: { 'q-a': 'score 8', 'q-s': 'score 1' },
      states: { animal: 'good' },
      metrics: [{ label: 'animal', value: '8', tone: 'good' }, { label: 'street', value: '1', tone: 'info' }],
    },
    {
      title: 'The winner hands over its value',
      text: [
        'Each word also has a <b>value</b>: the content it gives when picked. "animal" won, so mostly its value flows into "it".',
        'Now the vector for "it" carries "the animal, which was tired".',
      ],
      focus: ['animal', 'it', 'v-a'],
      flows: [{ edge: 'v-a', label: 'animal', tone: 'good' }],
      subs: { it: 'it ≈ the animal, tired' },
      states: { it: 'good', animal: 'good' },
      takeaway: 'Query: what I need. Key: what I offer. Value: what I give.',
    },
    {
      title: 'Change one word, change the match',
      text: [
        'Now the sentence ends "because it was too wide". The query from "it" changes to "something that can be wide". The keys stay the same.',
        'This time "street" scores 7 and "animal" 1, so the street\'s value flows in. Attention is <b>context-dependent</b>: no word list is fixed in advance.',
      ],
      focus: ['sent', 'street', 'it', 'animal', 'v-s', 'q-a', 'q-s'],
      flows: [{ edge: 'v-s', label: 'street', tone: 'good' }],
      labels: { 'q-a': 'score 1', 'q-s': 'score 7' },
      subs: { sent: 'The animal didn\'t cross the street because it was too wide', it: 'it ≈ the street, wide' },
      states: { street: 'good', it: 'good' },
      metrics: [{ label: 'animal', value: '1', tone: 'info' }, { label: 'street', value: '7', tone: 'good' }],
    },
    {
      title: 'All three come from the same vector',
      text: [
        'Query, key and value are not stored anywhere. Each token\'s vector is multiplied by three learned matrices, one <b>projection</b> each, to make them on the spot.',
        'In our 7B model, each attention head makes a query, key and value of 128 numbers per token.',
      ],
      focus: ['mats', 'it', 'm-i'],
      flows: [{ edge: 'm-i', label: 'q · k · v' }],
      states: { mats: 'pulse' },
      metrics: [{ label: 'Per head', value: '128 numbers each', tone: 'info' }, { label: 'Matrices', value: 'Wq · Wk · Wv', tone: 'info' }],
      takeaway: 'Training learns the matrices; the queries, keys and values are computed fresh for every text.',
    },
  ],
  quiz: [
    {
      q: 'In "Ana gave Ben the book because he asked", which word\'s key should best match the query from "he"?',
      options: ['"book", the nearest noun', '"Ben", a male person mentioned earlier', '"asked", the next word', '"he" can only attend to itself'],
      answer: 1,
      why: '"he" queries for a male person; "Ben" offers that in its key. Attention matches by content, not by distance.',
    },
    {
      q: 'Where do a token\'s query, key and value come from?',
      options: ['They are looked up in a fixed table per word', 'Its current vector is multiplied by three learned matrices', 'The tokenizer assigns them', 'They are copied from the previous token'],
      answer: 1,
      why: 'They are computed on the spot from the token\'s vector with the learned matrices Wq, Wk and Wv, so they depend on context.',
    },
  ],
  readMore: [
    { title: 'Attention? Attention!', url: 'https://lilianweng.github.io/posts/2018-06-24-attention/' },
    { title: 'Visual intro to Transformers', url: 'https://www.youtube.com/watch?v=wjZofJX0v4M' },
  ],
});
