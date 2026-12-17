// Step 11: Inference
window.LESSONS.push({
  id: 'memory-math',
  step: 11,
  title: 'Memory math: why GPUs wait',
  summary: 'Ana chats with a 7B model on one H100: every token streams all 14 GB of weights from memory, so one user gets at most ~240 tokens/s, and batching users shares that read.',
  nodes: [
    { id: 'hbm', label: 'GPU memory', sub: '80 GB · 14 GB of weights', kind: 'infra', tag: 'HBM', icon: 'memory', x: 140, y: 270, w: 230 },
    { id: 'cores', label: 'GPU cores', sub: 'do the math', kind: 'infra', icon: 'gpu', x: 520, y: 270, w: 180 },
    { id: 'ana', label: 'Ana', sub: 'waits for each token', kind: 'user', icon: 'user', x: 830, y: 130, w: 200 },
    { id: 'others', label: '15 more users', sub: 'chatting at once', kind: 'user', icon: 'users', x: 830, y: 420, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'h-c', from: 'hbm', to: 'cores', label: '3.35 TB/s' },
    { id: 'c-a', from: 'cores', to: 'ana', label: 'token', appear: 3 },
    { id: 'c-o', from: 'cores', to: 'others', label: '15 tokens', appear: 4 },
  ],
  steps: [
    {
      title: 'The model lives in GPU memory',
      text: [
        'Ana chats with the 7B model running on one H100. Its 7 billion weights, 2 bytes each, fill 14 GB of the GPU\'s 80 GB.',
        'That fast memory next to the chip is <b>HBM</b> (high-bandwidth memory). The cores can only compute on what it sends them.',
      ],
      focus: ['hbm', 'cores'],
      states: { hbm: 'pulse' },
      metrics: [{ label: 'Weights', value: '14 GB', tone: 'info' }, { label: 'GPU memory', value: '80 GB', tone: 'info' }],
    },
    {
      title: 'Every token reads every weight',
      text: [
        'To produce one token, all 32 layers run, so every one of the 14 GB of weights must travel to the cores once.',
        'The H100\'s <b>memory bandwidth</b> is 3.35 TB/s. 14 GB ÷ 3.35 TB/s ≈ 4.2 ms, just to move the numbers.',
      ],
      focus: ['hbm', 'cores', 'h-c'],
      flows: [{ edge: 'h-c', label: '14 GB', duration: 2.4 }],
      metrics: [{ label: 'Bandwidth', value: '3.35 TB/s', tone: 'info' }, { label: 'Read time', value: '≈ 4.2 ms', tone: 'warn' }],
    },
    {
      title: 'The math is the quick part',
      text: [
        'The arithmetic is about 2 operations per weight: 14 billion per token. At roughly 1,000 trillion operations per second, that takes about 0.014 ms.',
        'So the cores sit idle over 99% of the time, waiting for data. Generation is <b>memory-bound</b>.',
      ],
      focus: ['cores', 'hbm', 'h-c'],
      flows: [{ edge: 'h-c', label: 'still loading…', tone: 'warn', duration: 2.4 }],
      states: { cores: 'warn' },
      subs: { cores: 'idle, waiting' },
      metrics: [{ label: 'Math', value: '≈ 0.014 ms', tone: 'good' }, { label: 'Memory', value: '≈ 4.2 ms', tone: 'bad' }],
      takeaway: 'For one user, moving weights costs ~300× more time than the math.',
    },
    {
      title: 'A speed limit for one user',
      text: [
        'One token per 4.2 ms means at most about 240 tokens per second for Ana, however fast the cores are.',
        'This token-by-token phase is <b>decode</b>. Real servers land below the limit, but the limit is set by bandwidth ÷ model size.',
      ],
      focus: ['hbm', 'cores', 'ana', 'h-c', 'c-a'],
      flows: [
        { edge: 'h-c', label: '14 GB' },
        { edge: 'c-a', label: '1 token', tone: 'good', delay: 1.6 },
      ],
      subs: { cores: 'do the math', ana: '≤ 240 tokens/s' },
      states: { ana: 'warn' },
      metrics: [{ label: 'Per token', value: '≈ 4.2 ms', tone: 'warn' }, { label: 'Max speed', value: '≈ 240 tok/s', tone: 'warn' }],
    },
    {
      title: 'Batching shares the read',
      text: [
        'Serve 16 users together: the weights are read once, then used for 16 tokens. The math grows to about 0.22 ms, still far below 4.2 ms.',
        'With <b>batching</b>, each user keeps ~240 tokens/s and the GPU makes about 3,800 tokens/s in total. See <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching">KV cache and continuous batching</a>.',
      ],
      focus: ['hbm', 'cores', 'ana', 'others', 'h-c', 'c-a', 'c-o'],
      flows: [
        { edge: 'h-c', label: '14 GB, once' },
        { edge: 'c-a', label: '1 token', tone: 'good', delay: 1.6 },
        { edge: 'c-o', label: '15 tokens', tone: 'good', delay: 1.6 },
      ],
      subs: { cores: 'busy for 16 users' },
      states: { cores: 'good', ana: 'good', others: 'good' },
      metrics: [{ label: 'Users', value: '16', tone: 'info' }, { label: 'Total', value: '≈ 3,800 tok/s', tone: 'good' }],
      takeaway: 'One weight read, many tokens: that is why servers batch.',
    },
  ],
  quiz: [
    {
      q: 'The same 7B model is shrunk to 4 bits per weight (3.5 GB) on the same H100. Roughly how long does one token take for a single user?',
      options: ['≈ 4.2 ms', '≈ 1 ms', '≈ 17 ms', '≈ 0.01 ms'],
      answer: 1,
      why: 'Decode time ≈ bytes read ÷ bandwidth: 3.5 GB ÷ 3.35 TB/s ≈ 1 ms, so up to ~950 tokens/s.',
    },
    {
      q: 'A team buys a GPU with twice the compute but the same memory bandwidth. What happens to one user\'s tokens per second?',
      options: [
        'It roughly doubles',
        'It barely changes',
        'It halves',
      ],
      answer: 1,
      why: 'Single-user decode is memory-bound: the cores already wait for weights, so faster math does not help.',
    },
  ],
  readMore: [
    { title: 'Optimizing LLMs for Speed and Memory', url: 'https://huggingface.co/docs/transformers/main/en/llm_tutorial_optimization' },
  ],
});

window.LESSONS.push({
  id: 'quantization-int8-int4',
  step: 11,
  title: 'Fewer bits per weight',
  summary: 'One row of the 7B model\'s weights is rounded to 8 and then 4 bits: the model shrinks from 14 GB to 7 GB to 3.5 GB, until one outlier weight breaks the rounding.',
  nodes: [
    { id: 'row', label: '16-bit weights', sub: '0.12 · −0.53 · 0.98 · −0.06', kind: 'data', icon: 'table', x: 150, y: 90, w: 250 },
    { id: 'scale', label: 'Scale', sub: '0.98 ÷ 127 ≈ 0.0077', kind: 'tool', icon: 'scale', x: 480, y: 240, w: 200, appear: 1 },
    { id: 'q8', label: '8-bit integers', sub: '16 · −69 · 127 · −8', kind: 'data', icon: 'table', x: 810, y: 90, w: 240, appear: 1 },
    { id: 'rebuilt', label: 'Rebuilt weights', sub: '0.123 · −0.532 · 0.980 · −0.062', kind: 'data', icon: 'layers', x: 400, y: 410, w: 300, appear: 2 },
    { id: 'q4', label: '4-bit integers', sub: '1 · −4 · 7 · 0', kind: 'data', icon: 'table', x: 810, y: 470, w: 240, appear: 3 },
    { id: 'fix', label: 'Fixes', sub: 'small groups · GPTQ · AWQ', kind: 'note', x: 150, y: 250, w: 220, appear: 5 },
  ],
  edges: [
    { id: 'r-s', from: 'row', to: 'scale', label: '÷ scale', appear: 1 },
    { id: 's-8', from: 'scale', to: 'q8', label: 'round', appear: 1 },
    { id: '8-r', from: 'q8', to: 'rebuilt', label: '× scale', appear: 2, hide: 3 },
    { id: 's-4', from: 'scale', to: 'q4', label: 'round', appear: 3 },
    { id: '4-r', from: 'q4', to: 'rebuilt', label: '× scale', appear: 3 },
  ],
  steps: [
    {
      title: 'Every weight is 16 bits today',
      text: [
        'Here are 4 of the 7 billion weights in the 7B model. Each is stored in 16 bits (2 bytes), so the model is 14 GB.',
        'The number of bits per weight is its <b>precision</b>. Fewer bits: a smaller file, and fewer bytes to read per token.',
      ],
      focus: ['row'],
      states: { row: 'pulse' },
      metrics: [{ label: 'Bits per weight', value: '16', tone: 'info' }, { label: 'Model size', value: '14 GB', tone: 'warn' }],
    },
    {
      title: 'Map them onto 8-bit levels',
      text: [
        '8 bits give 256 levels; we use −127 to 127. Pick a <b>scale</b> so the biggest weight lands on 127: 0.98 ÷ 127 ≈ 0.0077.',
        'Divide each weight by the scale and round: 16, −69, 127, −8. Store those integers plus the one scale.',
      ],
      focus: ['row', 'scale', 'q8', 'r-s', 's-8'],
      flows: [
        { edge: 'r-s', label: '0.12 ÷ 0.0077' },
        { edge: 's-8', label: '15.6 → 16', tone: 'info', delay: 1.2 },
      ],
      metrics: [{ label: 'Levels', value: '256', tone: 'info' }, { label: 'Scale', value: '0.0077', tone: 'info' }],
    },
    {
      title: 'Multiply back when computing',
      text: [
        'At run time, multiply each integer by the scale to <b>dequantize</b>: 0.123, −0.532, 0.980, −0.062. Every error is under 0.004.',
        'The model now takes 7 GB and answers almost exactly as before.',
      ],
      focus: ['q8', 'rebuilt', '8-r'],
      flows: [{ edge: '8-r', label: '16 × 0.0077', tone: 'good' }],
      states: { rebuilt: 'good' },
      metrics: [{ label: 'Max error', value: '< 0.004', tone: 'good' }, { label: 'Model size', value: '7 GB', tone: 'good' }],
    },
    {
      title: 'Go down to 4 bits',
      text: [
        '<b>4-bit</b> has only 16 levels (−8 to 7). Scale = 0.98 ÷ 7 = 0.14, and the row becomes 1, −4, 7, 0.',
        'Rebuilt: 0.14, −0.56, 0.98, 0. Errors grow to 0.06, but the model is 3.5 GB and usually loses only a little accuracy.',
      ],
      focus: ['scale', 'q4', 'rebuilt', 's-4', '4-r'],
      flows: [
        { edge: 's-4', label: '÷ 0.14, round' },
        { edge: '4-r', label: '× 0.14', tone: 'warn', delay: 1.2 },
      ],
      subs: { scale: '0.98 ÷ 7 = 0.14', rebuilt: '0.14 · −0.56 · 0.98 · 0' },
      states: { rebuilt: 'warn' },
      metrics: [{ label: 'Levels', value: '16', tone: 'info' }, { label: 'Max error', value: '0.06', tone: 'warn' }, { label: 'Model size', value: '3.5 GB', tone: 'good' }],
    },
    {
      title: 'One outlier ruins the row',
      text: [
        'Now suppose the third weight is 9.8, ten times its old value. Real models have a few such <b>outliers</b>, and they matter.',
        'The scale jumps to 9.8 ÷ 7 = 1.4, and 0.12, −0.53 and −0.06 all round to 0. Three weights are simply gone.',
      ],
      focus: ['row', 'scale', 'q4', 'rebuilt', 'r-s', 's-4', '4-r'],
      flows: [
        { edge: 'r-s', label: '9.8!', tone: 'bad' },
        { edge: '4-r', label: '0 · 0 · 7 · 0', tone: 'bad', delay: 1.2 },
      ],
      subs: { row: '0.12 · −0.53 · 9.8 · −0.06', scale: '9.8 ÷ 7 = 1.4', q4: '0 · 0 · 7 · 0', rebuilt: '0 · 0 · 9.8 · 0' },
      states: { row: 'warn', rebuilt: 'bad' },
      metrics: [{ label: 'Scale', value: '1.4', tone: 'bad' }, { label: 'Weights lost', value: '3 of 4', tone: 'bad' }],
      takeaway: 'A single big weight sets the scale, and small weights round to zero.',
    },
    {
      title: 'Handling the outliers',
      text: [
        'Fixes: give each small group of weights (say 128) its own scale, so an outlier only spoils its group.',
        'Methods like <b>GPTQ</b> and AWQ go further: they protect the most important weights and correct rounding errors as they go. Per-group scales are how llama.cpp\'s 4-bit formats work.',
      ],
      focus: ['fix', 'rebuilt', 'q4', '4-r'],
      flows: [{ edge: '4-r', label: 'group scale', tone: 'good' }],
      subs: { row: '0.12 · −0.53 · 0.98 · −0.06', scale: 'one per 128 weights', q4: '1 · −4 · 7 · 0', rebuilt: '0.14 · −0.56 · 0.98 · 0' },
      states: { fix: 'good', rebuilt: 'good' },
      metrics: [{ label: '16-bit', value: '14 GB', tone: 'info' }, { label: '8-bit', value: '7 GB', tone: 'good' }, { label: '4-bit', value: '3.5 GB', tone: 'good' }],
      takeaway: 'Half the bits, half the memory, half the read time per token.',
    },
  ],
  quiz: [
    {
      q: 'A 13B model is stored in 16 bits. About how much memory do its weights need at 4 bits?',
      options: ['26 GB', '13 GB', '6.5 GB', '3.25 GB'],
      answer: 2,
      why: '13 billion × 0.5 bytes = 6.5 GB. At 16 bits it would be 26 GB, at 8 bits 13 GB.',
    },
    {
      q: 'A group of weights is quantized to 4 bits and almost all of them become 0. What is the most likely cause?',
      options: [
        'The weights were all zero already',
        'One very large weight set the scale, so the small ones rounded to zero',
        '4 bits can only store zero and one',
      ],
      answer: 1,
      why: 'The scale follows the largest absolute value. An outlier makes each step so coarse that ordinary weights vanish; smaller groups or outlier-aware methods fix it.',
    },
  ],
  readMore: [
    { title: 'Introduction to quantization', url: 'https://mlabonne.github.io/blog/posts/Introduction_to_Weight_Quantization.html' },
    { title: 'llama.cpp', url: 'https://github.com/ggerganov/llama.cpp' },
  ],
});

window.LESSONS.push({
  id: 'speculative-decoding',
  step: 11,
  title: 'A small model drafts, the big one checks',
  summary: 'A tiny draft model guesses 4 tokens of Ana\'s answer; the 7B model checks all 4 in one pass, keeps 3 and fixes the 4th: 4 tokens in 5.4 ms instead of 16.8 ms.',
  nodes: [
    { id: 'draft', label: 'Draft model', sub: '0.5B · 0.3 ms per token', kind: 'model', icon: 'zap', x: 140, y: 110, w: 230, appear: 1 },
    { id: 'big', label: '7B model', sub: '14 GB · 4.2 ms per pass', kind: 'model', icon: 'brain', x: 140, y: 430, w: 230 },
    { id: 'guess', label: 'Draft guess', sub: 'Paris · . · It · has', kind: 'data', icon: 'edit', x: 530, y: 110, w: 240, appear: 1 },
    { id: 'check', label: 'Check', sub: 'one pass, 4 positions', kind: 'service', icon: 'check', x: 530, y: 430, w: 240, appear: 2 },
    { id: 'out', label: 'Ana\'s answer', sub: '…France is', kind: 'data', icon: 'answer', x: 820, y: 270, w: 210 },
  ],
  edges: [
    { id: 'b-o', from: 'big', to: 'out', label: '1 token', hide: 1 },
    { id: 'd-g', from: 'draft', to: 'guess', appear: 1 },
    { id: 'g-b', from: 'guess', to: 'big', label: 'all 4 at once', appear: 2 },
    { id: 'b-c', from: 'big', to: 'check', label: 'compare', appear: 2 },
    { id: 'c-o', from: 'check', to: 'out', label: 'keep', appear: 3 },
  ],
  steps: [
    {
      title: 'One slow pass per token',
      text: [
        'Ana\'s answer is being written by the 7B model. Each pass reads all 14 GB of weights and yields one token: about 4.2 ms.',
        'This one-after-another loop is <b>autoregressive decoding</b>. Four tokens take 4 passes: 16.8 ms.',
      ],
      focus: ['big', 'out', 'b-o'],
      flows: [{ edge: 'b-o', label: 'Paris', tone: 'accent', count: 1 }],
      metrics: [{ label: 'Per token', value: '4.2 ms', tone: 'warn' }, { label: '4 tokens', value: '16.8 ms', tone: 'bad' }],
    },
    {
      title: 'A tiny model guesses ahead',
      text: [
        'A <b>draft model</b>, here 0.5B parameters (1 GB), races ahead and guesses the next 4 tokens: " Paris", ".", " It", " has".',
        'It is far less smart, but it is 14 times smaller: 4 guesses take about 1.2 ms.',
      ],
      focus: ['draft', 'guess', 'd-g'],
      flows: [{ edge: 'd-g', label: 'Paris . It has', tone: 'info' }],
      states: { draft: 'pulse' },
      metrics: [{ label: 'Draft time', value: '4 × 0.3 = 1.2 ms', tone: 'good' }],
    },
    {
      title: 'The big model checks all 4 at once',
      text: [
        'The 7B model reads the 4 guesses in a single pass and computes, at every position, the token it would have chosen.',
        'Decoding is memory-bound, so checking 4 positions costs about the same 4.2 ms as making 1. This is <b>verification</b>.',
      ],
      focus: ['guess', 'big', 'check', 'g-b', 'b-c'],
      flows: [
        { edge: 'g-b', label: '4 tokens' },
        { edge: 'b-c', label: 'Paris . It is', tone: 'info', delay: 1.2 },
      ],
      states: { big: 'pulse' },
      metrics: [{ label: 'Big passes', value: '1', tone: 'good' }, { label: 'Time', value: '≈ 4.2 ms', tone: 'info' }],
    },
    {
      title: 'Keep what both agree on',
      text: [
        'The models agree on " Paris", "." and " It". At the 4th position the 7B model wants " is", not " has".',
        'Keep the <b>accepted prefix</b> (3 tokens), drop " has" and add the 7B model\'s own " is". That pass gave 4 tokens.',
      ],
      focus: ['check', 'out', 'c-o'],
      flows: [{ edge: 'c-o', label: 'Paris . It is', tone: 'good' }],
      subs: { check: '✓ ✓ ✓ ✗ → " is"', out: '…France is Paris. It is' },
      states: { check: 'good', out: 'good' },
      metrics: [{ label: 'Accepted', value: '3 of 4', tone: 'good' }, { label: 'Tokens gained', value: '4', tone: 'good' }],
    },
    {
      title: 'Same answer, three times faster',
      text: [
        '4 tokens took 1.2 + 4.2 = 5.4 ms instead of 16.8 ms, about 3× faster. Every kept token is one the 7B model chose, so the text is the same as without the draft (with sampling: the same distribution).',
        'This is <b>speculative decoding</b>. It pays off when the draft guesses well; wrong guesses only waste the draft\'s small cost.',
      ],
      focus: ['draft', 'guess', 'big', 'check', 'out', 'd-g', 'g-b', 'b-c', 'c-o'],
      flows: [
        { edge: 'd-g', label: 'guess', tone: 'info' },
        { edge: 'g-b', label: 'check', delay: 0.8 },
        { edge: 'b-c', label: 'compare', delay: 1.6 },
        { edge: 'c-o', label: '+4 tokens', tone: 'good', delay: 2.4 },
      ],
      states: { out: 'good' },
      metrics: [{ label: 'Before', value: '16.8 ms', tone: 'bad' }, { label: 'After', value: '5.4 ms', tone: 'good' }, { label: 'Speed-up', value: '≈ 3×', tone: 'good' }],
      takeaway: 'Guess cheaply, verify in one big pass, keep the agreed prefix.',
    },
  ],
  quiz: [
    {
      q: 'The draft model is wrong on the very first token almost every time. What happens?',
      options: [
        'The output gets worse, because draft tokens slip through',
        'Output stays the same, but there is little or no speed-up',
        'The big model is skipped to save time',
      ],
      answer: 1,
      why: 'Only tokens the big model agrees with are kept, so quality never changes. With few accepted tokens, each big pass still yields about one token, plus the draft\'s cost.',
    },
    {
      q: 'Why can the 7B model check 4 draft tokens for about the price of generating 1?',
      options: [
        'It skips half its layers when checking',
        'A pass is limited by reading the weights, and one read serves all 4 positions',
        'The draft model does the checking',
        'Checking uses a smaller copy of the weights',
      ],
      answer: 1,
      why: 'Decode is memory-bound: loading 14 GB dominates. Once loaded, computing 4 positions instead of 1 adds little time.',
    },
  ],
  readMore: [
    { title: 'Assisted Generation', url: 'https://huggingface.co/blog/assisted-generation' },
  ],
});
