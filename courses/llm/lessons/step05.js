// Step 5: Pre-training
window.LESSONS.push({
  id: 'web-data-cleaning',
  step: 5,
  title: 'From the web to training data',
  summary: 'The lab crawls 100 web pages and keeps about 15: language, quality and duplicate filters throw most of the web away before a single token is trained on.',
  nodes: [
    { id: 'web', label: 'Web crawl', sub: '100 pages', kind: 'external', icon: 'globe', x: 110, y: 100, w: 170 },
    { id: 'ext', label: 'Extract', sub: 'HTML → text', kind: 'service', icon: 'scissors', x: 355, y: 100, w: 170 },
    { id: 'lang', label: 'Language', sub: 'keep English', kind: 'service', icon: 'filter', x: 600, y: 100, w: 170, appear: 1 },
    { id: 'qual', label: 'Quality', sub: 'rules + classifier', kind: 'service', icon: 'gauge', x: 845, y: 100, w: 170, appear: 2 },
    { id: 'dedup', label: 'Dedup', sub: 'near-copies out', kind: 'service', icon: 'merge', x: 845, y: 430, w: 170, appear: 3 },
    { id: 'pii', label: 'Personal data', sub: 'emails, IPs', kind: 'service', icon: 'mask', x: 600, y: 430, w: 170, appear: 4 },
    { id: 'tok', label: 'Tokenize', sub: 'text → ids', kind: 'service', icon: 'token', x: 355, y: 430, w: 170, appear: 5 },
    { id: 'out', label: 'Training set', sub: '15 pages left', kind: 'data', icon: 'database', x: 110, y: 430, w: 170, appear: 5 },
    { id: 'bin', label: 'Thrown away', sub: '0 pages', kind: 'metric', icon: 'cross', x: 480, y: 265, w: 190, appear: 1 },
  ],
  edges: [
    { id: 'w-e', from: 'web', to: 'ext' },
    { id: 'e-l', from: 'ext', to: 'lang', appear: 1 },
    { id: 'l-q', from: 'lang', to: 'qual', appear: 2 },
    { id: 'q-d', from: 'qual', to: 'dedup', label: '30 pages', appear: 3 },
    { id: 'd-p', from: 'dedup', to: 'pii', appear: 4 },
    { id: 'p-t', from: 'pii', to: 'tok', appear: 5 },
    { id: 't-o', from: 'tok', to: 'out', appear: 5 },
    { id: 'l-b', from: 'lang', to: 'bin', dashed: true, appear: 1 },
    { id: 'q-b', from: 'qual', to: 'bin', dashed: true, appear: 2 },
    { id: 'd-b', from: 'dedup', to: 'bin', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'Crawl, then strip the HTML',
      text: [
        'The lab starts from a <b>web crawl</b> such as Common Crawl, billions of pages saved as raw HTML. Follow 100 of them (illustrative numbers).',
        'First the text is extracted: menus, ads, scripts and footers are cut away.',
      ],
      focus: ['web', 'ext', 'w-e'],
      flows: [{ edge: 'w-e', label: '100 pages', count: 3 }],
      metrics: [{ label: 'Pages', value: '100', tone: 'info' }],
    },
    {
      title: 'Keep the right languages',
      text: [
        'A fast <b>language identifier</b> labels every page. For an English-first model, 45 of the 100 pages are other languages and are set aside.',
      ],
      focus: ['ext', 'lang', 'bin', 'e-l', 'l-b'],
      flows: [{ edge: 'e-l', label: '100' }, { edge: 'l-b', label: '45 other', tone: 'bad', delay: 1.0 }],
      subs: { lang: '55 English', bin: '45 pages' },
      metrics: [{ label: 'Pages left', value: '55', tone: 'info' }],
    },
    {
      title: 'Drop the junk',
      text: [
        'Rules and a <b>quality classifier</b> remove spam, word lists, broken text and pages that are mostly boilerplate. 25 more pages go.',
        'FineWeb found this step among the biggest levers on model quality.',
      ],
      focus: ['lang', 'qual', 'bin', 'l-q', 'q-b'],
      flows: [{ edge: 'l-q', label: '55' }, { edge: 'q-b', label: '25 junk', tone: 'bad', delay: 1.0 }],
      subs: { qual: '30 good pages', bin: '70 pages' },
      states: { qual: 'good' },
      metrics: [{ label: 'Pages left', value: '30', tone: 'info' }],
    },
    {
      title: 'Remove the near-copies',
      text: [
        'The same article, license or product page appears on thousands of sites. <b>Near-duplicate</b> detection (MinHash) keeps one copy. Here half of the 30 pages are copies.',
        'Repeated text wastes compute and gets memorized word for word.',
      ],
      focus: ['qual', 'dedup', 'bin', 'q-d', 'd-b'],
      flows: [{ edge: 'q-d', label: '30' }, { edge: 'd-b', label: '15 copies', tone: 'bad', delay: 1.0 }],
      subs: { dedup: '15 unique pages', bin: '85 pages' },
      metrics: [{ label: 'Pages left', value: '15', tone: 'warn' }, { label: 'Thrown away', value: '85', tone: 'bad' }],
    },
    {
      title: 'Mask personal data',
      text: [
        'Pages can contain email and IP addresses. These <b>PII</b> (personally identifiable information) are replaced with placeholders, so the model cannot learn and repeat them.',
      ],
      focus: ['dedup', 'pii', 'd-p'],
      flows: [{ edge: 'd-p', label: '15' }],
      states: { pii: 'good' },
      callout: { node: 'pii', text: 'ana@example.com → [EMAIL]', below: true },
    },
    {
      title: 'Tokenize, at web scale',
      text: [
        'Finally the text becomes token ids. Done for real, this is <b>FineWeb</b>: 96 Common Crawl snapshots filtered into about 15 trillion tokens, the same order as Llama 3\'s ~15 trillion.',
      ],
      focus: ['pii', 'tok', 'out', 'p-t', 't-o'],
      flows: [{ edge: 'p-t', label: 'text' }, { edge: 't-o', label: 'token ids', tone: 'good', delay: 1.0 }],
      states: { out: 'good' },
      metrics: [{ label: 'Kept', value: '15 of 100', tone: 'good' }, { label: 'FineWeb', value: '~15 T tokens', tone: 'info' }],
      takeaway: 'Most of the web is thrown away. What is left is cleaner, not just smaller.',
    },
  ],
  quiz: [
    {
      q: 'One cooking recipe was copied onto 2,000 websites in the crawl. Why remove all but one copy?',
      options: [
        'Recipes are not allowed in training data',
        'The model would spend compute on it 2,000 times and tend to memorize it word for word',
        'Duplicates make the tokenizer slower',
      ],
      answer: 1,
      why: 'Deduplication saves compute and reduces memorization; seeing the same text once teaches nearly as much as seeing it 2,000 times.',
    },
    {
      q: 'Lab A trains on 2 trillion unfiltered tokens; lab B on 1 trillion well-filtered tokens, with the same compute. Which usually scores better?',
      options: ['Lab A: more data always wins', 'Lab B: quality filtering usually beats raw size', 'They score the same'],
      answer: 1,
      why: 'Datasets like FineWeb show that careful filtering and deduplication raise benchmark scores at the same training budget.',
    },
  ],
  readMore: [
    { title: 'FineWeb', url: 'https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1' },
    { title: 'RedPajama v2', url: 'https://www.together.ai/blog/redpajama-data-v2' },
  ],
});

window.LESSONS.push({
  id: 'next-token-loss',
  step: 5,
  title: 'The only lesson: guess the next token',
  summary: 'Each next token in "The capital of France is Paris" is a test, scored by −ln of the probability the model gave it: 4.6 at 0.01, 0.08 at 0.92.',
  nodes: [
    { id: 'text', label: 'Training text', sub: '"The capital of France is Paris"', kind: 'data', icon: 'file', x: 150, y: 110, w: 250 },
    { id: 'model', label: '7B model', sub: 'in training', kind: 'model', icon: 'brain', x: 480, y: 290, w: 190 },
    { id: 'pred', label: 'Its guess after " is"', sub: 'p(" Paris") = ?', kind: 'data', icon: 'chart', x: 815, y: 110, w: 230 },
    { id: 'loss', label: 'Loss', sub: '−ln p(true token)', kind: 'metric', icon: 'gauge', x: 815, y: 430, w: 210, appear: 1 },
    { id: 'all', label: 'One text, 5 tests', sub: 'The→capital · capital→of · of→France · France→is · is→Paris', kind: 'note', x: 175, y: 440, w: 300, appear: 4 },
  ],
  edges: [
    { id: 't-m', from: 'text', to: 'model', label: 'reads' },
    { id: 'm-p', from: 'model', to: 'pred', label: 'guesses' },
    { id: 'p-l', from: 'pred', to: 'loss', label: 'score', appear: 1 },
    { id: 'l-m', from: 'loss', to: 'model', label: 'gradient', dashed: true, appear: 2 },
  ],
  steps: [
    {
      title: 'Hide the next word, then guess',
      text: [
        'Pre-training has one task: <b>next-token prediction</b>. The model reads "The capital of France is" and must give a probability to every one of the 32,000 tokens for what comes next.',
        'The text itself holds the answer: " Paris". No labels needed.',
      ],
      focus: ['text', 'model', 'pred', 't-m', 'm-p'],
      flows: [{ edge: 't-m', label: '5 tokens' }, { edge: 'm-p', label: '32,000 probs', delay: 1.0 }],
      metrics: [{ label: 'Choices', value: '32,000', tone: 'info' }, { label: 'True answer', value: '" Paris"', tone: 'good' }],
    },
    {
      title: 'Early on: 0.01 for the right answer',
      text: [
        'Early in training the model gives " Paris" only 0.01. The <b>loss</b> is −ln of the probability given to the true token: −ln 0.01 ≈ 4.6.',
        'Little probability on the right answer means a big loss.',
      ],
      focus: ['pred', 'loss', 'p-l'],
      flows: [{ edge: 'p-l', label: 'p = 0.01', tone: 'bad' }],
      subs: { pred: 'p(" Paris") = 0.01', loss: '−ln 0.01 ≈ 4.6' },
      states: { loss: 'bad' },
      metrics: [{ label: 'p(" Paris")', value: '0.01', tone: 'bad' }, { label: 'Loss', value: '4.6', tone: 'bad' }],
    },
    {
      title: 'Nudge every weight',
      text: [
        'Backpropagation finds the <b>gradient</b>: how each of the 7 billion weights should move to make " Paris" a little more likely. One small step is taken.',
        'Every weight moves a tiny bit; no single weight "stores" the answer.',
      ],
      focus: ['loss', 'model', 'l-m'],
      flows: [{ edge: 'l-m', label: 'nudge 7B weights', tone: 'info' }],
      states: { model: 'pulse' },
      subs: { model: 'weights nudged' },
    },
    {
      title: 'Later: 0.92, and a small loss',
      text: [
        'After many such <b>training steps</b> on many texts, the model gives " Paris" 0.92. Now the loss is −ln 0.92 ≈ 0.08.',
        'The loss only reaches 0 if the model is certain and right, so it keeps pushing toward the true token.',
      ],
      focus: ['model', 'pred', 'loss', 'm-p', 'p-l'],
      flows: [{ edge: 'm-p', label: '" Paris" 0.92', tone: 'good' }, { edge: 'p-l', label: 'p = 0.92', tone: 'good', delay: 1.0 }],
      subs: { pred: 'p(" Paris") = 0.92', loss: '−ln 0.92 ≈ 0.08', model: 'in training' },
      states: { loss: 'good', pred: 'good' },
      metrics: [{ label: 'p(" Paris")', value: '0.92', tone: 'good' }, { label: 'Loss', value: '0.08', tone: 'good' }],
    },
    {
      title: 'Every position is a test',
      text: [
        'The same pass scores every position at once: 6 tokens give 5 guesses, each graded the same way. The causal mask keeps each guess from seeing its answer.',
        'This is <b>self-supervised</b> learning: the text grades itself.',
      ],
      focus: ['text', 'model', 'all', 't-m'],
      flows: [{ edge: 't-m', label: '6 tokens' }],
      states: { all: 'good' },
      metrics: [{ label: 'Tests per pass', value: '5', tone: 'good' }],
    },
    {
      title: 'Trillions of tiny tests',
      text: [
        'Llama 2\'s 7B model saw 2 trillion tokens, so roughly 2 trillion such tests. The average loss over a batch is the <b>training curve</b> the lab watches go down.',
      ],
      focus: ['model', 'loss', 'l-m', 'p-l'],
      flows: [{ edge: 'p-l', label: 'batch' }, { edge: 'l-m', label: 'update', tone: 'info', delay: 1.2 }],
      subs: { loss: 'batch average' },
      states: { model: 'good' },
      metrics: [{ label: 'Tokens seen', value: '2 trillion', tone: 'info' }, { label: 'Task', value: 'next token', tone: 'good' }],
      takeaway: 'Pre-training is one question asked trillions of times: what comes next?',
    },
  ],
  quiz: [
    {
      q: 'The model gives the true next token a probability of 0.5. What is the loss for that position (natural log)?',
      options: ['0.5', 'about 0.69', '1.0', 'about 4.6'],
      answer: 1,
      why: 'Loss = −ln p(true) = −ln 0.5 ≈ 0.69. It is 0 only at p = 1 and grows fast as p falls (4.6 at 0.01).',
    },
    {
      q: 'A training document has 1,000 tokens. How many next-token guesses does one forward pass grade?',
      options: ['1', '999', '1,000 × 1,000'],
      answer: 1,
      why: 'Every position except the last predicts the token after it, all in parallel thanks to the causal mask.',
    },
  ],
  readMore: [
    { title: 'OLMo 2', url: 'https://allenai.org/olmo' },
    { title: 'FineWeb', url: 'https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1' },
  ],
});

window.LESSONS.push({
  id: 'scaling-laws',
  step: 5,
  title: 'Bigger, more data, more compute',
  summary: 'Loss falls predictably with size, data and compute: the lab plans a 7B run from small ones, and learns why Llama 2 used 2 trillion tokens, not 140 billion.',
  nodes: [
    { id: 'small', label: 'Small runs', sub: 'much cheaper', kind: 'infra', icon: 'flask', x: 130, y: 100, w: 190 },
    { id: 'law', label: 'Scaling law', sub: 'loss vs compute', kind: 'metric', icon: 'trend', x: 470, y: 100, w: 200 },
    { id: 'big', label: 'Big run', sub: 'loss predicted', kind: 'model', icon: 'brain', x: 810, y: 100, w: 200 },
    { id: 'n', label: 'Parameters N', sub: '7 billion', kind: 'model', icon: 'layers', x: 130, y: 300, w: 190, appear: 1 },
    { id: 'd', label: 'Tokens D', sub: '? tokens', kind: 'data', icon: 'database', x: 130, y: 450, w: 190, appear: 1 },
    { id: 'c', label: 'Compute', sub: '6 × N × D FLOPs', kind: 'infra', icon: 'gpu', x: 470, y: 375, w: 200, appear: 1 },
    { id: 'rule', label: 'Chinchilla rule', sub: '~20 tokens per parameter', kind: 'note', x: 810, y: 375, w: 220, appear: 2 },
  ],
  edges: [
    { id: 's-l', from: 'small', to: 'law', label: 'fit a line' },
    { id: 'l-b', from: 'law', to: 'big', label: 'predict' },
    { id: 'n-c', from: 'n', to: 'c', appear: 1 },
    { id: 'd-c', from: 'd', to: 'c', appear: 1 },
    { id: 'c-b', from: 'c', to: 'big', label: 'budget', appear: 1 },
  ],
  steps: [
    {
      title: 'Small runs predict the big one',
      text: [
        'Before spending millions, the lab trains a ladder of small models and plots their final loss against the compute used. The points fall on a smooth curve.',
        'That curve is a <b>scaling law</b>: extend it, and you know the big run\'s loss before it starts.',
      ],
      focus: ['small', 'law', 'big', 's-l', 'l-b'],
      flows: [{ edge: 's-l', label: 'losses', count: 3 }, { edge: 'l-b', label: 'forecast', tone: 'good', delay: 1.2 }],
      states: { law: 'good' },
      metrics: [{ label: 'Small runs cost', value: 'much less', tone: 'good' }],
    },
    {
      title: 'Three knobs, one budget',
      text: [
        'Training costs about 6 FLOPs per parameter per token: <b>compute</b> ≈ 6 × N × D. A 7B model on 2 trillion tokens needs 6 × 7×10⁹ × 2×10¹² = 8.4×10²² operations.',
        'More parameters or more tokens both lower the loss, and both cost compute.',
      ],
      focus: ['n', 'd', 'c', 'n-c', 'd-c', 'c-b', 'big'],
      flows: [{ edge: 'n-c', label: '7 B' }, { edge: 'd-c', label: '2 T', delay: 0.4 }, { edge: 'c-b', label: '8.4×10²² FLOPs', delay: 1.4 }],
      subs: { d: '2 trillion' },
      metrics: [{ label: 'N', value: '7 billion', tone: 'info' }, { label: 'D', value: '2 trillion', tone: 'info' }, { label: 'Compute', value: '8.4×10²² FLOPs', tone: 'warn' }],
    },
    {
      title: 'The compute-optimal balance',
      text: [
        'For a fixed budget, DeepMind\'s Chinchilla study found the lowest loss at about 20 training tokens per parameter. That balance is called <b>compute-optimal</b>.',
        'For 7 billion parameters: 7B × 20 = 140 billion tokens.',
      ],
      focus: ['n', 'd', 'rule'],
      subs: { d: '140 B, optimal' },
      states: { rule: 'good', d: 'good' },
      callout: { node: 'rule', text: '7 B × 20 = 140 B tokens', below: true },
      metrics: [{ label: 'Tokens / parameter', value: '20', tone: 'good' }, { label: 'Optimal D', value: '140 B', tone: 'good' }],
    },
    {
      title: 'Llama 2 trained 14× past it, on purpose',
      text: [
        'Llama 2 7B saw 2 trillion tokens, about 14× the 140 billion "optimum" (≈ 286 per parameter). Training costs more, but the result is a better model at the same small size.',
        'A small model is cheap to run for millions of users: <b>inference cost</b> matters more than training cost.',
      ],
      focus: ['d', 'c', 'big', 'd-c', 'c-b'],
      flows: [{ edge: 'd-c', label: '2 T', tone: 'info' }, { edge: 'c-b', label: 'better 7B', tone: 'good', delay: 1.0 }],
      subs: { d: '2 T, 14× more', big: 'Llama 2 7B' },
      states: { big: 'good', d: 'warn' },
      metrics: [{ label: 'Optimal', value: '140 B', tone: 'info' }, { label: 'Llama 2', value: '2 T', tone: 'warn' }, { label: 'Ratio', value: '≈ 14×', tone: 'warn' }],
    },
    {
      title: 'Smooth, but each step costs 10× more',
      text: [
        'The curve is a power law: every 10× more compute cuts the loss by about the same fraction, so each gain is smaller than the last and costs 10× more. That is <b>diminishing returns</b>, and why frontier runs take thousands of GPUs for weeks.',
      ],
      focus: ['small', 'law', 'big', 'c', 's-l', 'l-b', 'c-b'],
      flows: [{ edge: 'c-b', label: '10× compute', tone: 'warn' }, { edge: 'l-b', label: 'smaller gain', tone: 'info', delay: 1.0 }],
      subs: { law: 'power law' },
      states: { law: 'good' },
      takeaway: 'Loss is predictable from N, D and compute, so labs plan big runs from small ones.',
    },
  ],
  quiz: [
    {
      q: 'Using the ~20 tokens per parameter rule, about how many tokens is compute-optimal for a 70B model?',
      options: ['140 billion', '1.4 trillion', '14 trillion', '70 billion'],
      answer: 1,
      why: '70 billion × 20 = 1.4 trillion tokens. (Chinchilla itself was 70B trained on 1.4 trillion.)',
    },
    {
      q: 'Why would a lab train a 7B model on 2 trillion tokens, far past the 140 billion that is compute-optimal?',
      options: [
        'Because the rule does not apply to small models',
        'To get a better model at a size that stays cheap to serve',
        'Because more tokens make training cheaper',
      ],
      answer: 1,
      why: 'Compute-optimal minimizes training cost only. If millions will use the model, extra training on a small model pays back in cheaper inference.',
    },
  ],
  readMore: [
    { title: 'OLMo 2', url: 'https://allenai.org/olmo' },
    { title: 'Parallel training', url: 'https://www.andrew.cmu.edu/course/11-667/lectures/W10L2%20Scaling%20Up%20Parallel%20Training.pdf' },
  ],
});

window.LESSONS.push({
  id: 'training-across-gpus',
  step: 5,
  title: 'Splitting training across GPUs',
  summary: 'Training the 7B model needs 112 GB and 8.4×10²² operations: too big and too slow for one GPU, so the lab splits the matrices, the layers and the data across 1,024 GPUs.',
  nodes: [
    { id: 'batch', label: 'Training data', sub: '2 trillion tokens', kind: 'data', icon: 'database', x: 120, y: 265, w: 190 },
    { id: 'one', label: 'One H100', sub: '80 GB memory', kind: 'infra', icon: 'gpu', x: 460, y: 265, w: 210, hide: 1 },
    { id: 's1', label: 'Server 1', sub: '8 GPUs share each matrix', kind: 'infra', icon: 'gpu', x: 460, y: 70, w: 230, appear: 1 },
    { id: 's2', label: 'Server 2', sub: 'layers 9–16', kind: 'infra', icon: 'gpu', x: 460, y: 200, w: 230, appear: 2 },
    { id: 's3', label: 'Server 3', sub: 'layers 17–24', kind: 'infra', icon: 'gpu', x: 460, y: 330, w: 230, appear: 2 },
    { id: 's4', label: 'Server 4', sub: 'layers 25–32', kind: 'infra', icon: 'gpu', x: 460, y: 460, w: 230, appear: 2 },
    { id: 'copies', label: 'Copies 2–32', sub: 'same model, other data', kind: 'infra', icon: 'server', x: 815, y: 150, w: 210, appear: 3 },
    { id: 'ar', label: 'Average gradients', sub: 'all-reduce', kind: 'service', icon: 'merge', x: 815, y: 400, w: 210, appear: 3 },
  ],
  edges: [
    { id: 'b-o', from: 'batch', to: 'one', hide: 1 },
    { id: 'b-1', from: 'batch', to: 's1', appear: 1 },
    { id: '1-2', from: 's1', to: 's2', appear: 2 },
    { id: '2-3', from: 's2', to: 's3', appear: 2 },
    { id: '3-4', from: 's3', to: 's4', appear: 2 },
    { id: '4-a', from: 's4', to: 'ar', label: 'gradients', appear: 3 },
    { id: 'c-a', from: 'copies', to: 'ar', label: 'gradients', appear: 3 },
  ],
  steps: [
    {
      title: 'One GPU: too small, too slow',
      text: [
        'Training needs about 16 bytes per parameter (weights, gradients, optimizer state): 7B × 16 = 112 GB. One H100 has 80 GB, so the model <b>does not fit</b>.',
        'And 8.4×10²² operations at an assumed 400 trillion per second (about 40% of the H100\'s ~1,000 trillion peak) would take one GPU about 6.7 years.',
      ],
      focus: ['batch', 'one', 'b-o'],
      flows: [{ edge: 'b-o', label: '112 GB', tone: 'bad' }],
      states: { one: 'bad' },
      metrics: [{ label: 'Needed', value: '112 GB', tone: 'bad' }, { label: 'H100', value: '80 GB', tone: 'info' }, { label: 'One GPU', value: '≈ 6.7 years', tone: 'bad' }],
    },
    {
      title: 'Split each matrix: tensor parallel',
      text: [
        '<b>Tensor parallelism</b> cuts every weight matrix into 8 slices, one per GPU in a server. Each GPU computes its slice and they swap results at every layer.',
        'That needs very fast links, so it stays inside one server. Memory per GPU: 112 ÷ 8 = 14 GB.',
      ],
      focus: ['batch', 's1', 'b-1'],
      flows: [{ edge: 'b-1', label: 'batch' }],
      subs: { s1: '8 GPUs · 14 GB each' },
      states: { s1: 'good' },
      metrics: [{ label: 'GPUs', value: '8', tone: 'info' }, { label: 'Per GPU', value: '14 GB', tone: 'good' }],
    },
    {
      title: 'Split the layers: pipeline parallel',
      text: [
        '<b>Pipeline parallelism</b> gives 8 of the 32 layers to each of 4 servers. A batch is cut into micro-batches that move down the line like an assembly line, so all 4 stay busy.',
        'Each GPU now holds 112 ÷ 32 = 3.5 GB of state, leaving room for activations.',
      ],
      focus: ['s1', 's2', 's3', 's4', '1-2', '2-3', '3-4'],
      flows: [
        { edge: '1-2', label: 'micro-batch 1' },
        { edge: '2-3', label: 'micro-batch 1', delay: 0.8 },
        { edge: '1-2', label: 'micro-batch 2', tone: 'info', delay: 0.8 },
        { edge: '3-4', label: 'micro-batch 1', delay: 1.6 },
      ],
      subs: { s1: 'layers 1–8' },
      metrics: [{ label: 'GPUs', value: '4 × 8 = 32', tone: 'info' }, { label: 'Per GPU', value: '3.5 GB', tone: 'good' }],
    },
    {
      title: 'Copy it all: data parallel',
      text: [
        '<b>Data parallelism</b> runs 32 copies of that 32-GPU setup, each on different data. After each step they average their gradients (an all-reduce), so every copy makes the same update.',
      ],
      focus: ['s4', 'copies', 'ar', '4-a', 'c-a'],
      flows: [{ edge: '4-a', label: 'gradients' }, { edge: 'c-a', label: 'gradients', delay: 0.3 }],
      states: { ar: 'good' },
      metrics: [{ label: 'Copies', value: '32', tone: 'info' }, { label: 'Same update', value: 'all copies', tone: 'good' }],
    },
    {
      title: '1,024 GPUs: days instead of years',
      text: [
        'Together that is <b>3D parallelism</b>: 8 × 4 × 32 = 1,024 GPUs. With ideal scaling, 6.7 years ÷ 1,024 ≈ 2.4 days.',
        'Real runs lose time to communication and failed GPUs. Frontier models use thousands of GPUs for weeks.',
      ],
      focus: ['batch', 's1', 's2', 's3', 's4', 'copies', 'ar', 'b-1', '4-a', 'c-a'],
      flows: [{ edge: 'b-1', label: 'batch' }, { edge: '4-a', label: 'gradients', delay: 0.8 }, { edge: 'c-a', label: 'gradients', delay: 1.0 }],
      states: { s1: 'good', s2: 'good', s3: 'good', s4: 'good', copies: 'good' },
      metrics: [{ label: 'GPUs', value: '1,024', tone: 'info' }, { label: 'Ideal time', value: '≈ 2.4 days', tone: 'good' }],
      takeaway: 'Split the matrices inside a server, the layers across servers, and the data across copies.',
    },
  ],
  quiz: [
    {
      q: 'Which kind of parallelism needs the fastest links, and is therefore kept inside one server?',
      options: ['Data parallelism', 'Tensor parallelism', 'Pipeline parallelism'],
      answer: 1,
      why: 'Tensor-parallel GPUs swap partial results inside every layer, many times per step; data-parallel copies only exchange gradients once per step.',
    },
    {
      q: 'In data parallelism, what do the copies exchange after each training step?',
      options: ['Their training data', 'Their gradients, which are averaged', 'Nothing: each copy trains its own model'],
      answer: 1,
      why: 'Averaging the gradients (all-reduce) gives every copy the same update, so they stay one identical model trained on more data.',
    },
  ],
  readMore: [
    { title: 'Parallel training', url: 'https://www.andrew.cmu.edu/course/11-667/lectures/W10L2%20Scaling%20Up%20Parallel%20Training.pdf' },
    { title: 'OLMo 2', url: 'https://allenai.org/olmo' },
  ],
});
