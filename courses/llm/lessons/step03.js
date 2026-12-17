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

window.LESSONS.push({
  id: 'causal-mask',
  step: 3,
  title: 'No peeking at the future',
  summary: 'One training sentence gives 5 next-token tests at once, but only if each position is blocked from seeing the words after it.',
  nodes: [
    { id: 'r1', label: 'The', sub: 'guesses " capital"', kind: 'data', icon: 'token', x: 200, y: 75, w: 240 },
    { id: 'r2', label: 'capital', sub: 'guesses " of"', kind: 'data', icon: 'token', x: 200, y: 180, w: 240 },
    { id: 'r3', label: 'of', sub: 'guesses " France"', kind: 'data', icon: 'token', x: 200, y: 285, w: 240 },
    { id: 'r4', label: 'France', sub: 'guesses " is"', kind: 'data', icon: 'token', x: 200, y: 390, w: 240 },
    { id: 'r5', label: 'is', sub: 'guesses " Paris"', kind: 'data', icon: 'token', x: 200, y: 490, w: 240 },
    { id: 'legend', label: 'Columns: The · capital · of · France · is', sub: '■ may look · □ blocked', kind: 'note', x: 700, y: 90, w: 300, appear: 1 },
    { id: 'rule', label: 'The mask', sub: 'later token\'s score → −∞, so softmax gives it weight 0', kind: 'note', x: 700, y: 330, w: 300, appear: 2 },
  ],
  edges: [
    { id: 'peek', from: 'r2', to: 'r3', label: 'peeks', bend: -90, appear: 1, hide: 2 },
  ],
  steps: [
    {
      title: 'One sentence, five tests',
      text: [
        'Training text: "The capital of France is Paris". Every position is a test: after "The", guess " capital"; after "capital", guess " of"; and so on.',
        'This is <b>next-token prediction</b>, and one sentence gives 5 tests at once.',
      ],
      focus: ['r1', 'r2', 'r3', 'r4', 'r5'],
      metrics: [{ label: 'Tests from one sentence', value: '5', tone: 'good' }],
    },
    {
      title: 'Without a rule, it cheats',
      text: [
        'If "capital" may attend to every token, it can look at the next token " of" and copy it. Training loss drops to almost 0, and the model learns nothing it can use.',
        'Seeing the answer during training is a <b>leak</b>. When writing text for real, the next word does not exist yet.',
      ],
      focus: ['r2', 'r3', 'peek', 'legend'],
      flows: [{ edge: 'peek', label: '" of"', tone: 'bad' }],
      subs: { r1: '■ ■ ■ ■ ■', r2: '■ ■ ■ ■ ■', r3: '■ ■ ■ ■ ■', r4: '■ ■ ■ ■ ■', r5: '■ ■ ■ ■ ■' },
      states: { r2: 'bad' },
      metrics: [{ label: 'Training loss', value: '≈ 0', tone: 'bad' }, { label: 'Useful?', value: 'no', tone: 'bad' }],
    },
    {
      title: 'Block every later token',
      text: [
        'Before softmax, set the score of every later token to −∞. e^−∞ = 0, so those tokens get weight 0 and their values never arrive.',
        'This is the <b>causal mask</b>: each position sees itself and earlier positions only.',
      ],
      focus: ['r1', 'r2', 'r3', 'r4', 'r5', 'legend', 'rule'],
      subs: { r1: '■ □ □ □ □', r2: '■ ■ □ □ □', r3: '■ ■ ■ □ □', r4: '■ ■ ■ ■ □', r5: '■ ■ ■ ■ ■' },
      states: { rule: 'pulse', r2: 'good' },
      metrics: [{ label: 'Later scores', value: '−∞ → weight 0', tone: 'good' }],
    },
    {
      title: 'A triangle of allowed looks',
      text: [
        'Row 1 sees 1 token, row 2 sees 2, up to row 5 sees all 5. That is 1 + 2 + 3 + 4 + 5 = 15 of the 25 cells.',
        'The allowed cells form a <b>lower triangle</b>; the other 10 are blocked.',
      ],
      focus: ['r1', 'r2', 'r3', 'r4', 'r5', 'legend'],
      states: { r1: 'good', r2: 'good', r3: 'good', r4: 'good', r5: 'good' },
      metrics: [{ label: 'Allowed', value: '15 of 25', tone: 'good' }, { label: 'Blocked', value: '10', tone: 'info' }],
    },
    {
      title: 'Honest tests, all in one pass',
      text: [
        'With the mask, all 5 tests run <b>in parallel</b> in a single pass, and none can cheat. Training matches real use, where only earlier tokens exist.',
        'At generation the same rule holds: " Paris" is computed from the 5 tokens before it.',
      ],
      focus: ['r1', 'r2', 'r3', 'r4', 'r5', 'rule'],
      subs: { r5: '■ ■ ■ ■ ■ → " Paris"' },
      states: { r5: 'good', rule: 'good' },
      metrics: [{ label: 'Tests per pass', value: '5', tone: 'good' }, { label: 'Training loss', value: 'honest', tone: 'good' }],
      takeaway: 'The causal mask lets one pass train every position without seeing the answer.',
    },
  ],
  quiz: [
    {
      q: 'A training sequence has 1,000 tokens. With the causal mask, how many next-token tests does one forward pass give?',
      options: ['1, only the last token', 'About 1,000, one per position', '1,000,000, one per pair of tokens', '32, one per layer'],
      answer: 1,
      why: 'Every position predicts the token after it, and the mask keeps each test honest, so one pass scores about 1,000 predictions.',
    },
    {
      q: 'Someone removes the causal mask from a model\'s training. Training loss falls fast, but generation is gibberish. Why?',
      options: ['The learning rate became too high', 'Each position could see the token it had to predict, so it learned to copy instead of predict', 'The vocabulary got smaller', 'Softmax stopped adding up to 1'],
      answer: 1,
      why: 'Without the mask the answer leaks in through attention. At generation there is no future token to copy, so the learned shortcut fails.',
    },
  ],
  readMore: [
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
    { title: 'Attention? Attention!', url: 'https://lilianweng.github.io/posts/2018-06-24-attention/' },
  ],
});

window.LESSONS.push({
  id: 'multi-head',
  step: 3,
  title: 'Many heads, many questions',
  summary: 'The 7B model splits attention into 32 heads of 128 numbers. Three of them look at "The capital of France is" for different reasons, at the same time.',
  nodes: [
    { id: 'h1', label: 'Head 1', sub: 'the word just before', kind: 'model', icon: 'eye', x: 150, y: 95, w: 200, appear: 1 },
    { id: 'h2', label: 'Head 2', sub: 'what is being asked', kind: 'model', icon: 'eye', x: 400, y: 95, w: 200, appear: 2 },
    { id: 'h3', label: 'Head 3', sub: 'France → capital', kind: 'model', icon: 'eye', x: 650, y: 95, w: 200, appear: 3 },
    { id: 'cat', label: '"is", combined', sub: '32 × 128 = 4,096', kind: 'data', icon: 'merge', x: 840, y: 255, w: 190, appear: 4 },
    { id: 't1', label: 'The', kind: 'data', icon: 'token', x: 95, y: 470, w: 140 },
    { id: 't2', label: 'capital', kind: 'data', icon: 'token', x: 280, y: 470, w: 140 },
    { id: 't3', label: 'of', kind: 'data', icon: 'token', x: 465, y: 470, w: 140 },
    { id: 't4', label: 'France', kind: 'data', icon: 'token', x: 650, y: 470, w: 140 },
    { id: 't5', label: 'is', kind: 'data', icon: 'token', x: 835, y: 470, w: 140 },
  ],
  edges: [
    { id: 'a1', from: 't5', to: 't4', bend: 60, appear: 1 },
    { id: 'a2', from: 't5', to: 't2', bend: 170, appear: 2 },
    { id: 'a3', from: 't4', to: 't2', bend: 105, appear: 3 },
    { id: 'h1-c', from: 'h1', to: 'cat', dashed: true, appear: 4 },
    { id: 'h2-c', from: 'h2', to: 'cat', dashed: true, appear: 4 },
    { id: 'h3-c', from: 'h3', to: 'cat', dashed: true, appear: 4 },
  ],
  steps: [
    {
      title: 'One question is not enough',
      text: [
        'To predict what comes after "is", the model needs several facts at once: the word just before, what is being asked, which country.',
        'So attention runs as 32 <b>heads</b>, each projecting the 4,096 numbers down to 128 with its own query, key and value matrices.',
      ],
      focus: ['t1', 't2', 't3', 't4', 't5'],
      states: { t5: 'pulse' },
      metrics: [{ label: 'Heads', value: '32', tone: 'info' }, { label: 'Each', value: '128 numbers', tone: 'info' }, { label: 'Total', value: '32 × 128 = 4,096', tone: 'info' }],
    },
    {
      title: 'Head 1: the word just before',
      text: [
        'Head 1 almost always puts its weight on the previous token. From "is" it looks at "France".',
        'Heads like this, a <b>previous-token head</b>, show up in nearly every trained model.',
      ],
      focus: ['h1', 't5', 't4', 'a1'],
      flows: [{ edge: 'a1', label: 'France', reverse: true }],
      states: { h1: 'pulse' },
    },
    {
      title: 'Head 2: what is being asked',
      text: [
        'Head 2 from "is" looks back three words to "capital": the thing the answer must be.',
        'Each head <b>specializes</b> during training: nobody assigns the questions, they emerge because they lower the loss.',
      ],
      focus: ['h2', 't5', 't2', 'a2'],
      flows: [{ edge: 'a2', label: 'capital', reverse: true, tone: 'info' }],
      states: { h2: 'pulse' },
    },
    {
      title: 'Head 3, and 29 more, at the same time',
      text: [
        'At " France", head 3 links back to "capital": capital of France. All 32 heads run in parallel, <b>each on its own</b> 128 numbers.',
        'These three are simplified; real heads are messier and many do several jobs.',
      ],
      focus: ['h1', 'h2', 'h3', 't2', 't4', 't5', 'a1', 'a2', 'a3'],
      flows: [{ edge: 'a1', label: 'France', reverse: true }, { edge: 'a2', label: 'capital', reverse: true, tone: 'info', delay: 0.3 }, { edge: 'a3', label: 'capital', reverse: true, tone: 'warn', delay: 0.6 }],
      states: { h3: 'pulse' },
    },
    {
      title: 'Join the answers back together',
      text: [
        'Each head returns 128 numbers. Placed side by side, they <b>concatenate</b> back to 32 × 128 = 4,096, and one more learned matrix mixes them.',
        'Now the vector at "is" carries "a capital, of France, comes next": ready for " Paris".',
      ],
      focus: ['h1', 'h2', 'h3', 'cat', 'h1-c', 'h2-c', 'h3-c'],
      flows: [{ edge: 'h1-c', label: '128' }, { edge: 'h2-c', label: '128', delay: 0.3 }, { edge: 'h3-c', label: '128', delay: 0.6 }],
      states: { cat: 'good' },
      metrics: [{ label: 'Heads × size', value: '32 × 128 = 4,096', tone: 'good' }],
      takeaway: 'Many small heads ask different questions in parallel; their answers are joined into one vector.',
    },
  ],
  quiz: [
    {
      q: 'A model has a hidden size of 2,048 and 16 heads. How many numbers does each head\'s query have?',
      options: ['16', '128', '2,048', '32,768'],
      answer: 1,
      why: 'The hidden size is split evenly across heads: 2,048 ÷ 16 = 128.',
    },
    {
      q: 'Why use 32 heads of 128 instead of one head of 4,096?',
      options: ['One big head is too slow to compute', 'One head gives one set of weights per token, so it can only follow one relation at a time; many heads follow many', 'Heads are needed to block future tokens', 'Each head handles one of 32 layers'],
      answer: 1,
      why: 'A single softmax can only spread one pattern of attention. Separate heads let a token look at the previous word, the subject and more, all at once.',
    },
  ],
  readMore: [
    { title: 'Visual intro to Transformers', url: 'https://www.youtube.com/watch?v=wjZofJX0v4M' },
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});
