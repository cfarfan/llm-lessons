// Step 0: Start
window.LESSONS.push({
  id: 'one-prompt-journey',
  step: 0,
  title: 'One prompt, one token',
  summary: 'Ana types "The capital of France is" and follows it through the whole machine until " Paris" comes out and the loop starts again.',
  nodes: [
    { id: 'ana', label: 'Ana\'s prompt', sub: '"The capital of France is"', kind: 'user', icon: 'user', x: 130, y: 100, w: 200 },
    { id: 'tok', label: 'Tokenizer', sub: '5 tokens → 5 ids', kind: 'service', icon: 'scissors', x: 430, y: 100, w: 190, appear: 1 },
    { id: 'emb', label: 'Embeddings', sub: '5 × 4,096 numbers', kind: 'data', icon: 'vectors', x: 790, y: 100, w: 210, appear: 2 },
    { id: 'layers', label: '32 layers', sub: 'mix the 5 vectors', kind: 'model', icon: 'layers', x: 790, y: 290, w: 210, appear: 3 },
    { id: 'scores', label: 'Scores', sub: 'one per vocab token: 32,000', kind: 'metric', icon: 'chart', x: 790, y: 450, w: 210, appear: 4 },
    { id: 'pick', label: 'Pick one', sub: '" Paris" (0.92)', kind: 'service', icon: 'target', x: 430, y: 450, w: 190, appear: 5 },
  ],
  edges: [
    { id: 'a-t', from: 'ana', to: 'tok', label: 'text', appear: 1 },
    { id: 't-e', from: 'tok', to: 'emb', label: 'ids', appear: 2 },
    { id: 'e-l', from: 'emb', to: 'layers', label: 'vectors', appear: 3 },
    { id: 'l-s', from: 'layers', to: 'scores', label: 'last vector', appear: 4 },
    { id: 's-p', from: 'scores', to: 'pick', label: 'probabilities', appear: 5 },
    { id: 'p-a', from: 'pick', to: 'ana', label: 'append', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'Ana types five words',
      text: [
        'Ana types <em>The capital of France is</em> and presses enter. A large language model does one thing with it: it guesses the <b>next token</b>, a small piece of text.',
        'Follow the prompt through the machine, box by box.',
      ],
      focus: ['ana'],
      states: { ana: 'pulse' },
      metrics: [{ label: 'Words typed', value: '5', tone: 'info' }],
    },
    {
      title: 'Text becomes token ids',
      text: [
        'A model cannot read letters. The <b>tokenizer</b> cuts the text into pieces it knows and swaps each for a number.',
        'Ana\'s prompt becomes 5 tokens: The, capital, of, France, is.',
      ],
      focus: ['ana', 'tok', 'a-t'],
      flows: [{ edge: 'a-t', label: 'text' }],
      callout: { node: 'tok', text: 'GPT-2 ids: 464 · 3139 · 286 · 4881 · 318', below: true },
      metrics: [{ label: 'Tokens', value: '5', tone: 'info' }],
    },
    {
      title: 'Each id becomes a list of numbers',
      text: [
        'Each id picks a row from a table. The row is an <b>embedding</b>: 4,096 numbers that stand for the token.',
        'Now the prompt is 5 lists of 4,096 numbers, 20,480 numbers in all. From here on, it is all arithmetic.',
      ],
      focus: ['tok', 'emb', 't-e'],
      flows: [{ edge: 't-e', label: '5 ids' }],
      metrics: [{ label: 'Numbers per token', value: '4,096', tone: 'info' }, { label: 'For 5 tokens', value: '20,480', tone: 'info' }],
    },
    {
      title: '32 layers mix the tokens',
      text: [
        'The vectors pass through 32 <b>layers</b>. In each one, every token looks at the earlier tokens and pulls in what it needs, then gets reworked.',
        'By the top, the vector at <em>is</em> carries "a capital city, of France, comes next".',
      ],
      focus: ['emb', 'layers', 'e-l'],
      flows: [{ edge: 'e-l', label: '5 vectors' }],
      states: { layers: 'pulse' },
      metrics: [{ label: 'Layers', value: '32', tone: 'info' }, { label: 'Parameters', value: '7 billion', tone: 'info' }],
    },
    {
      title: 'One score for every token it knows',
      text: [
        'Only the last vector is used. It is turned into one score for each of the 32,000 tokens in the vocabulary, and the scores into <b>probabilities</b> that add up to 1.',
        '" Paris" gets 0.92, " the" 0.03, " a" 0.02, " located" 0.01 (illustrative numbers).',
      ],
      focus: ['layers', 'scores', 'l-s'],
      flows: [{ edge: 'l-s', label: 'last vector' }],
      subs: { scores: 'Paris 0.92 · the 0.03 · a 0.02' },
      metrics: [{ label: 'Vocabulary', value: '32,000', tone: 'info' }, { label: 'p(" Paris")', value: '0.92', tone: 'good' }],
    },
    {
      title: 'Pick, append, repeat',
      text: [
        'The model picks " Paris" and appends it. The prompt is now 6 tokens, and the whole trip runs again to get the next one.',
        'One token per trip, until a stop token or a length limit. Generating text this way is called <b>autoregressive</b>.',
      ],
      focus: ['scores', 'pick', 'ana', 's-p', 'p-a'],
      flows: [{ edge: 's-p', label: '0.92' }, { edge: 'p-a', label: ' Paris', tone: 'good', delay: 1.0 }],
      states: { pick: 'good', ana: 'good' },
      subs: { ana: '"The capital of France is Paris"' },
      metrics: [{ label: 'Tokens now', value: '6', tone: 'good' }, { label: 'Tokens per trip', value: '1', tone: 'info' }],
      takeaway: 'An LLM is a loop: text in, one token out, append, repeat.',
    },
  ],
  quiz: [
    {
      q: 'Ana asks for a 300-token answer. Roughly how many trips through the 32 layers does the model make to write it?',
      options: ['1, the whole answer comes out at once', 'About 32, one per layer', 'About 300, one per token', 'About 32,000, one per vocabulary token'],
      answer: 2,
      why: 'Each trip produces one token, which is appended before the next trip. A 300-token answer needs about 300 trips.',
    },
    {
      q: 'Where does the model\'s choice of " Paris" actually happen?',
      options: ['The tokenizer looks it up in a table of facts', 'The last vector becomes probabilities over all 32,000 tokens and one is picked', 'The embedding of " France" already contains the word " Paris"', 'The 32 layers each vote for one word'],
      answer: 1,
      why: 'Only the final step chooses: scores for the whole vocabulary become probabilities, and the next token is picked from them.',
    },
  ],
  readMore: [
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
    { title: 'Visual intro to Transformers', url: 'https://www.youtube.com/watch?v=wjZofJX0v4M' },
  ],
});

window.LESSONS.push({
  id: 'what-a-model-is',
  step: 0,
  title: 'A model is just numbers',
  summary: 'A 7B model is a 14 GB file of 7 billion numbers. The same code with random numbers babbles; with trained numbers it says " Paris".',
  nodes: [
    { id: 'w', label: 'Weights file', sub: '7,000,000,000 numbers', kind: 'data', icon: 'file', x: 450, y: 440, w: 220 },
    { id: 'code', label: 'Model code', sub: 'a few hundred lines', kind: 'service', icon: 'code', x: 450, y: 250, w: 220, appear: 2 },
    { id: 'ana', label: 'Ana', sub: '"The capital of France is"', kind: 'user', icon: 'user', x: 140, y: 250, w: 200, appear: 2 },
    { id: 'out', label: 'Output', sub: 'next token', kind: 'metric', icon: 'answer', x: 800, y: 250, w: 200, appear: 2 },
    { id: 'lab', label: 'The lab', sub: 'thousands of GPUs', kind: 'infra', icon: 'gpu', x: 800, y: 440, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'a-c', from: 'ana', to: 'code', label: 'prompt', appear: 2 },
    { id: 'w-c', from: 'w', to: 'code', label: 'loads', appear: 2 },
    { id: 'c-o', from: 'code', to: 'out', label: 'token', appear: 2 },
    { id: 'l-w', from: 'lab', to: 'w', label: 'nudges', appear: 4 },
  ],
  steps: [
    {
      title: 'Download a model, get a file',
      text: [
        'Download a "7B" model and you get one big file. Inside are 7 billion numbers called <b>weights</b> (or parameters).',
        'No words, no facts, no rules written by anyone. Just numbers.',
      ],
      focus: ['w'],
      states: { w: 'pulse' },
      metrics: [{ label: 'Weights', value: '7 billion', tone: 'info' }],
    },
    {
      title: 'Each number takes 2 bytes',
      text: [
        'Each weight is stored as a 16-bit number: 2 bytes. 7 billion × 2 bytes = 14 GB, which is why model files are so big.',
        'Think of each weight as one <b>dial</b> on a giant mixing board.',
      ],
      focus: ['w'],
      subs: { w: '7 billion dials · 14 GB' },
      callout: { node: 'w', text: '0.0132, -0.4107, 0.2290, …' },
      metrics: [{ label: 'Bytes each', value: '2', tone: 'info' }, { label: 'File size', value: '14 GB', tone: 'info' }],
    },
    {
      title: 'Small code turns the dials into answers',
      text: [
        'The <b>model code</b> is short: a few hundred lines that multiply and add the prompt\'s numbers with the weights.',
        'It is the same for every model of this shape. The code says how to compute; the weights decide what comes out.',
      ],
      focus: ['ana', 'code', 'w', 'out', 'a-c', 'w-c', 'c-o'],
      flows: [{ edge: 'w-c', label: '14 GB' }, { edge: 'a-c', label: 'prompt', delay: 0.4 }, { edge: 'c-o', label: 'token', delay: 1.2 }],
      metrics: [{ label: 'Code', value: '~ 300 lines', tone: 'info' }, { label: 'Weights', value: '14 GB', tone: 'info' }],
    },
    {
      title: 'Random dials: gibberish',
      text: [
        'Set all 7 billion dials to random values and run the same code. Ana gets nonsense back.',
        'This is where every model starts: <b>random initialization</b>. The code is fine; the numbers mean nothing yet.',
      ],
      focus: ['ana', 'code', 'w', 'out', 'a-c', 'w-c', 'c-o'],
      flows: [{ edge: 'a-c', label: 'prompt' }, { edge: 'c-o', label: 'zq', tone: 'bad', delay: 0.9 }],
      subs: { w: 'random values' },
      states: { out: 'bad', w: 'warn' },
      callout: { node: 'out', text: '"…is zq lamp ownership 77"', below: true },
      metrics: [{ label: 'p(" Paris")', value: '≈ 1 in 32,000', tone: 'bad' }],
    },
    {
      title: 'Training only changes the numbers',
      text: [
        'The lab shows the model trillions of tokens of text. After each batch, every dial is nudged a tiny bit toward better guesses.',
        'That is <b>training</b>. It never writes code or rules; it only changes the 7 billion numbers.',
      ],
      focus: ['lab', 'w', 'l-w'],
      flows: [{ edge: 'l-w', label: 'nudge', count: 3 }],
      states: { lab: 'pulse' },
      subs: { w: 'trained on 2 trillion tokens' },
      metrics: [{ label: 'Training text', value: '2 trillion tokens', tone: 'info' }, { label: 'Compute', value: 'GPUs × weeks', tone: 'warn' }],
    },
    {
      title: 'Trained dials: Paris',
      text: [
        'Same code, same prompt, new numbers. Now the output is " Paris" with probability 0.92.',
        'So a <b>model</b> is code plus weights, and the weights are where everything it learned lives. Swap the file and you swap the model.',
      ],
      focus: ['ana', 'code', 'w', 'out', 'a-c', 'w-c', 'c-o'],
      flows: [{ edge: 'w-c', label: '14 GB' }, { edge: 'a-c', label: 'prompt', delay: 0.4 }, { edge: 'c-o', label: ' Paris', tone: 'good', delay: 1.2 }],
      states: { out: 'good', w: 'good' },
      subs: { out: '" Paris" (0.92)' },
      metrics: [{ label: 'p(" Paris")', value: '0.92', tone: 'good' }],
      takeaway: 'Same code, different numbers, different model. Training only changes the numbers.',
    },
  ],
  quiz: [
    {
      q: 'Two companies release 7B models that use the exact same model code. Why can they behave completely differently?',
      options: ['One of them must have changed the code secretly', 'Their weights differ, because they were trained on different data', 'One file is 14 GB and the other is 7 GB', 'They use different tokenizers; the weights do not matter'],
      answer: 1,
      why: 'Behavior lives in the weights. Same architecture with different training data gives different numbers, and so a different model.',
    },
    {
      q: 'A 13-billion-parameter model is stored with 2 bytes per weight. About how big is the file?',
      options: ['13 GB', '26 GB', '6.5 GB', '2 GB'],
      answer: 1,
      why: '13 billion weights × 2 bytes = 26 billion bytes ≈ 26 GB. Parameters × bytes per parameter gives the size.',
    },
  ],
  readMore: [
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});
