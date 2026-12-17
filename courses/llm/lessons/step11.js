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
