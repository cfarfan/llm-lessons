// Step 4: The transformer
window.LESSONS.push({
  id: 'residual-stream',
  step: 4,
  title: 'The residual stream',
  summary: 'Follow the token " France" up a 7B model: its 4,096-number vector is a running stream that 32 blocks read from and add to, never replace.',
  groups: [
    { id: 'blk', label: 'one block (repeated ×32)', x: 290, y: 20, w: 330, h: 500 },
  ],
  nodes: [
    { id: 'tok', label: '" France"', sub: 'token id 4881', kind: 'data', icon: 'token', x: 135, y: 270, w: 180 },
    { id: 'stream', label: 'Residual stream', sub: '4,096 numbers', kind: 'data', icon: 'vectors', x: 455, y: 270, w: 200 },
    { id: 'attn', label: 'Attention', sub: 'looks at earlier tokens', kind: 'model', icon: 'eye', x: 455, y: 90, w: 210, appear: 1 },
    { id: 'mlp', label: 'MLP', sub: 'per-token network', kind: 'model', icon: 'brain', x: 455, y: 455, w: 210, appear: 3 },
    { id: 'top', label: 'Top of stack', sub: 'after block 32', kind: 'model', icon: 'layers', x: 820, y: 270, w: 200, appear: 4 },
    { id: 'rule', label: 'Each block', sub: 'x = x + Attention(x) · x = x + MLP(x)', kind: 'note', x: 790, y: 450, w: 280, appear: 4 },
  ],
  edges: [
    { id: 't-s', from: 'tok', to: 'stream', label: 'embed' },
    { id: 's-a', from: 'stream', to: 'attn', label: 'read', bend: -45, appear: 1 },
    { id: 'a-s', from: 'attn', to: 'stream', label: 'add', bend: -45, appear: 2 },
    { id: 's-m', from: 'stream', to: 'mlp', bend: -45, appear: 3 },
    { id: 'm-s', from: 'mlp', to: 'stream', bend: -45, appear: 3 },
    { id: 's-t', from: 'stream', to: 'top', appear: 4 },
  ],
  steps: [
    {
      title: 'One vector per token',
      text: [
        'Ana typed "The capital of France is". The token " France" (id 4881) becomes a vector of 4,096 numbers.',
        'That vector is the token\'s <b>residual stream</b>: one running copy that travels up all 32 blocks of the model.',
      ],
      focus: ['tok', 'stream', 't-s'],
      flows: [{ edge: 't-s' }],
      metrics: [{ label: 'Numbers per token', value: '4,096', tone: 'info' }, { label: 'Blocks', value: '32', tone: 'info' }],
    },
    {
      title: 'Attention reads the stream',
      text: [
        'The first part of a block, attention, <b>reads</b> the stream. It looks back at the other tokens and notices that " France" follows " capital of".',
        'Reading does not change the stream: attention works on its own copy.',
      ],
      focus: ['stream', 'attn', 's-a'],
      flows: [{ edge: 's-a', label: 'copy' }],
      states: { attn: 'pulse' },
    },
    {
      title: '...and adds its result back',
      text: [
        'Attention\'s output, also 4,096 numbers, is added to the stream, number by number. The old vector is kept; the context is laid on top.',
        'This add-back is the <b>residual connection</b>.',
      ],
      focus: ['stream', 'attn', 'a-s'],
      flows: [{ edge: 'a-s', label: '+ context', tone: 'good' }],
      subs: { stream: '" France" + context' },
      callout: { node: 'stream', text: 'x = x + Attention(x)', below: true },
    },
    {
      title: 'The MLP does the same',
      text: [
        'The second part of the block, the <b>MLP</b>, also reads the stream and adds its own result. The next lesson shows what it adds: stored facts.',
        'That is one block: two reads, two additions.',
      ],
      focus: ['stream', 'mlp', 's-m', 'm-s'],
      flows: [{ edge: 's-m', label: 'copy' }, { edge: 'm-s', label: '+ facts', tone: 'good', delay: 1.2 }],
      subs: { stream: '+ context + facts' },
      metrics: [{ label: 'Additions per block', value: '2', tone: 'info' }],
    },
    {
      title: '32 blocks, one stream',
      text: [
        'The same shape repeats 32 times, each block with its own weights. By the top, 64 results (32 attention + 32 MLP) have been added to the one stream.',
        'Each <b>block</b> edits; none starts over.',
      ],
      focus: ['stream', 'top', 'rule', 's-t', 'blk'],
      flows: [{ edge: 's-t', label: 'block 32 done', tone: 'good' }],
      states: { top: 'good' },
      metrics: [{ label: 'Blocks', value: '32', tone: 'info' }, { label: 'Additions', value: '64', tone: 'good' }],
    },
    {
      title: 'Why add instead of replace',
      text: [
        'If a block has nothing useful to say, it adds almost zero and the stream passes through unchanged. The token itself is never lost.',
        'In training, the error signal also flows straight down this <b>shortcut</b>, which is what makes a 32-block stack trainable.',
      ],
      focus: ['tok', 'stream', 'top', 't-s', 's-t'],
      flows: [{ edge: 't-s', label: '" France"' }, { edge: 's-t', label: 'still there', tone: 'good', delay: 0.8 }],
      states: { stream: 'good' },
      takeaway: 'Every sublayer reads the stream and adds to it. Nothing overwrites it.',
    },
  ],
  quiz: [
    {
      q: 'In a 32-block model, you set block 12\'s MLP output to all zeros. What enters block 13?',
      options: [
        'A vector of all zeros, so the rest of the model gets nothing',
        'The stream as it was after block 12\'s attention; only the MLP\'s addition is missing',
        'The original token embedding, as if blocks 1–12 never ran',
        'Nothing: the model cannot run without that output',
      ],
      answer: 1,
      why: 'The MLP\'s result is added to the stream. Adding zero leaves the stream as it was, so everything earlier blocks wrote is still there.',
    },
    {
      q: 'Why does each block add to the stream instead of replacing it?',
      options: [
        'To use less GPU memory',
        'So attention can see future tokens',
        'So earlier information survives and the training signal can flow straight down a deep stack',
      ],
      answer: 2,
      why: 'The add-back keeps a direct path from bottom to top: information is kept on the way up, and gradients pass on the way down.',
    },
  ],
  readMore: [
    { title: 'Let\'s build GPT: from scratch, in code', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' },
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});
