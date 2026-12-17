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

window.LESSONS.push({
  id: 'attention-weights',
  step: 3,
  title: 'Scores become weights',
  summary: 'Four match scores for "it" go through divide, softmax and a weighted sum, with every number shown so you can check it.',
  nodes: [
    { id: 'the', label: 'The', sub: 'key · value', kind: 'data', icon: 'token', x: 150, y: 85, w: 200 },
    { id: 'animal', label: 'animal', sub: 'key · value', kind: 'data', icon: 'token', x: 150, y: 210, w: 200 },
    { id: 'street', label: 'street', sub: 'key · value', kind: 'data', icon: 'token', x: 150, y: 335, w: 200 },
    { id: 'itself', label: 'it', sub: 'key · value', kind: 'data', icon: 'token', x: 150, y: 460, w: 200 },
    { id: 'out', label: 'New "it"', sub: 'weighted mix of values', kind: 'data', icon: 'merge', x: 800, y: 300, w: 220 },
    { id: 'rule', label: 'Attention', sub: 'softmax(q·k ÷ √d) × values', kind: 'note', x: 800, y: 110, w: 260, appear: 4 },
  ],
  edges: [
    { id: 't-o', from: 'the', to: 'out', label: '1' },
    { id: 'a-o', from: 'animal', to: 'out', label: '6' },
    { id: 's-o', from: 'street', to: 'out', label: '2' },
    { id: 'i-o', from: 'itself', to: 'out', label: '3' },
  ],
  steps: [
    {
      title: 'Dot products give raw scores',
      text: [
        'The query from "it" is compared with each key by a <b>dot product</b>: multiply the two vectors number by number and add it all up. Similar directions give big numbers.',
        'Toy scores, with vectors of d = 4 numbers: The 1, animal 6, street 2, it 3.',
      ],
      focus: ['the', 'animal', 'street', 'itself', 'out', 't-o', 'a-o', 's-o', 'i-o'],
      subs: { the: 'score 1', animal: 'score 6', street: 'score 2', itself: 'score 3' },
      states: { animal: 'pulse' },
      callout: { node: 'animal', text: 'q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6', below: true },
      metrics: [{ label: 'Head size d', value: '4 (toy)', tone: 'info' }],
    },
    {
      title: 'Divide by √d',
      text: [
        'Divide every score by √d = √4 = 2: 0.5, 3, 1, 1.5. With longer vectors dot products grow larger, and huge scores would make the next step all-or-nothing.',
        'This <b>scaling</b> keeps them tame. In our 7B model d = 128, so it divides by √128 ≈ 11.3.',
      ],
      focus: ['the', 'animal', 'street', 'itself', 't-o', 'a-o', 's-o', 'i-o'],
      labels: { 't-o': '0.5', 'a-o': '3', 's-o': '1', 'i-o': '1.5' },
      subs: { the: '1 ÷ 2 = 0.5', animal: '6 ÷ 2 = 3', street: '2 ÷ 2 = 1', itself: '3 ÷ 2 = 1.5' },
      metrics: [{ label: '√d', value: '2', tone: 'info' }, { label: 'Real head: √128', value: '≈ 11.3', tone: 'info' }],
    },
    {
      title: 'Softmax: weights that add up to 1',
      text: [
        '<b>Softmax</b> raises e to each score (1.65, 20.09, 2.72, 4.48), then divides each by their total, 28.93.',
        'Weights: 0.057, 0.694, 0.094, 0.155. All positive, they add up to 1, and the best match gets most of it.',
      ],
      focus: ['the', 'animal', 'street', 'itself', 't-o', 'a-o', 's-o', 'i-o'],
      labels: { 't-o': '0.057', 'a-o': '0.694', 's-o': '0.094', 'i-o': '0.155' },
      subs: { the: 'e^0.5 = 1.65 → 0.057', animal: 'e^3 = 20.09 → 0.694', street: 'e^1 = 2.72 → 0.094', itself: 'e^1.5 = 4.48 → 0.155' },
      states: { animal: 'good' },
      metrics: [{ label: 'Total', value: '28.93', tone: 'info' }, { label: 'Weights sum', value: '1.000', tone: 'good' }],
    },
    {
      title: 'Mix the values by those weights',
      text: [
        'Multiply each word\'s value vector by its weight and add them up: a <b>weighted sum</b>.',
        'The new vector for "it" is 0.694 animal, 0.155 itself, 0.094 street, 0.057 The. Mostly animal, with a little of the rest.',
      ],
      focus: ['the', 'animal', 'street', 'itself', 'out', 't-o', 'a-o', 's-o', 'i-o'],
      flows: [
        { edge: 'a-o', label: '0.694 × v', tone: 'good', size: 1.4 },
        { edge: 'i-o', label: '0.155 × v', delay: 0.3 },
        { edge: 's-o', label: '0.094 × v', delay: 0.5 },
        { edge: 't-o', label: '0.057 × v', delay: 0.7 },
      ],
      subs: { out: '≈ 69% animal' },
      states: { out: 'good' },
      metrics: [{ label: 'From "animal"', value: '69%', tone: 'good' }],
    },
    {
      title: 'Every token, all at once',
      text: [
        'Every token does the same with every token it may see, all in one go: one big table of scores, one softmax per row, one weighted sum per token.',
        'Tokens attending to the same text they come from is <b>self-attention</b>. It is just multiply, add and softmax, which GPUs do fast.',
      ],
      focus: ['rule', 'out', 'the', 'animal', 'street', 'itself'],
      flows: [
        { edge: 't-o', label: 'The' },
        { edge: 'a-o', label: 'animal', tone: 'good', delay: 0.2 },
        { edge: 's-o', label: 'street', delay: 0.4 },
        { edge: 'i-o', label: 'it', delay: 0.6 },
      ],
      states: { rule: 'pulse', out: 'good' },
      metrics: [{ label: 'Steps', value: 'dot · ÷√d · softmax · sum', tone: 'info' }],
      takeaway: 'Scores → ÷√d → softmax → weights that add to 1 → weighted sum of values.',
    },
  ],
  quiz: [
    {
      q: 'Three scaled scores are 2, 2 and 2. What attention weights does softmax give?',
      options: ['2, 2, 2', '1, 0, 0', 'About 0.33 each', '0.5, 0.25, 0.25'],
      answer: 2,
      why: 'Softmax turns equal scores into equal weights, and weights always add up to 1, so each gets 1/3.',
    },
    {
      q: 'Why divide the dot products by √d before softmax?',
      options: ['To make the weights add up to 1', 'Long vectors give large dot products, which would push softmax to put almost all weight on one token', 'To save memory', 'To hide future tokens'],
      answer: 1,
      why: 'Softmax of very large scores is nearly one-hot, and its gradients vanish. Scaling by √d keeps scores in a range where learning works.',
    },
  ],
  readMore: [
    { title: 'Attention? Attention!', url: 'https://lilianweng.github.io/posts/2018-06-24-attention/' },
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});
