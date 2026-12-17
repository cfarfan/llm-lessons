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

window.LESSONS.push({
  id: 'mlp-stores-facts',
  step: 4,
  title: 'The MLP: where facts live',
  summary: 'Attention tells " France" it sits after "capital of"; the MLP then works on that one token, spots the pattern and adds a "Paris" direction to the stream.',
  nodes: [
    { id: 'in', label: 'Stream in', sub: '" France" + context', kind: 'data', icon: 'vectors', x: 140, y: 270, w: 210 },
    { id: 'up', label: 'Detectors', sub: '4,096 → 11,008', kind: 'model', icon: 'search', x: 470, y: 100, w: 220, appear: 1 },
    { id: 'down', label: 'Write back', sub: '11,008 → 4,096', kind: 'model', icon: 'edit', x: 470, y: 440, w: 220, appear: 3 },
    { id: 'out', label: 'Stream out', sub: 'same 4,096 numbers', kind: 'data', icon: 'vectors', x: 815, y: 270, w: 210, appear: 3 },
    { id: 'pred', label: 'Next token', sub: '" Paris" 0.92', kind: 'model', icon: 'sparkles', x: 815, y: 90, w: 210, appear: 5 },
  ],
  edges: [
    { id: 'i-u', from: 'in', to: 'up', label: '4,096', appear: 1 },
    { id: 'u-d', from: 'up', to: 'down', appear: 3 },
    { id: 'd-o', from: 'down', to: 'out', label: '4,096', appear: 3 },
    { id: 'i-o', from: 'in', to: 'out', label: 'kept', dashed: true, appear: 3 },
    { id: 'o-p', from: 'out', to: 'pred', label: 'later blocks', appear: 5 },
  ],
  steps: [
    {
      title: 'Context is in, knowledge is not',
      text: [
        'In the running prompt, attention has already told the token " France" that it follows "The capital of". The stream now says <em>which</em> question is being asked.',
        'It does not hold the answer yet. Next comes the block\'s <b>MLP</b>, which works on each token on its own.',
      ],
      focus: ['in'],
      states: { in: 'pulse' },
      callout: { node: 'in', text: 'knows: " France" follows "The capital of"', below: true },
      metrics: [{ label: 'Stream size', value: '4,096', tone: 'info' }],
    },
    {
      title: 'Widen: 11,008 detectors',
      text: [
        'The MLP first multiplies the 4,096 numbers by a matrix that widens them to 11,008. Each of those numbers is a <b>detector</b>: it scores how well the stream matches one learned pattern.',
      ],
      focus: ['in', 'up', 'i-u'],
      flows: [{ edge: 'i-u', label: '4,096 in' }],
      subs: { up: '11,008 pattern scores' },
      metrics: [{ label: 'In', value: '4,096', tone: 'info' }, { label: 'Detectors', value: '11,008', tone: 'info' }],
    },
    {
      title: 'Most stay silent, a few fire',
      text: [
        'An <b>activation</b> (a bend, like ReLU) silences weak scores. For " France" in this context, a few detectors fire strongly, say the one tuned to "capital of + France".',
        'The rest stay near zero, so they add nothing.',
      ],
      focus: ['up'],
      states: { up: 'good' },
      subs: { up: 'a few fire, most ≈ 0' },
      callout: { node: 'up', text: 'fires: "capital of" + "France"', below: true },
    },
    {
      title: 'Write back: add a "Paris" direction',
      text: [
        'A second matrix shrinks 11,008 back to 4,096. Each firing detector adds its own direction to the stream; this one adds a direction that means "Paris".',
        'The input is <b>kept</b> on the residual path; the MLP only adds.',
      ],
      focus: ['up', 'down', 'out', 'in', 'u-d', 'd-o', 'i-o'],
      flows: [
        { edge: 'u-d', label: 'fired', tone: 'good' },
        { edge: 'd-o', label: '+ "Paris"', tone: 'good', delay: 1.0 },
        { edge: 'i-o', label: 'input', delay: 0.4 },
      ],
      subs: { out: '+ "Paris" direction' },
      states: { out: 'good' },
    },
    {
      title: 'A giant lookup table',
      text: [
        'Read it as a <b>key-value memory</b>: each detector is a key (a pattern), its write-back direction is the value. Llama-style blocks have 3 matrices of 4,096 × 11,008 here: 135 million weights each block, 4.3 billion over 32 blocks.',
        'That is about two-thirds of the whole model.',
      ],
      focus: ['up', 'down', 'u-d'],
      subs: { up: 'keys: 11,008 patterns', down: 'values: what to add' },
      metrics: [{ label: 'MLP weights / block', value: '135 M', tone: 'info' }, { label: 'All 32 blocks', value: '4.3 B of ~7 B', tone: 'warn' }],
    },
    {
      title: 'Later blocks use the fact',
      text: [
        'Higher up, attention copies the "Paris" signal over to the last token, " is". At the top, the model predicts " Paris" with probability 0.92.',
        'Attention moves information <b>between tokens</b>; the MLP adds knowledge inside one.',
      ],
      focus: ['out', 'pred', 'o-p'],
      flows: [{ edge: 'o-p', label: '"Paris"', tone: 'good' }],
      states: { pred: 'good' },
      metrics: [{ label: 'p(" Paris")', value: '0.92', tone: 'good' }],
      takeaway: 'Attention gathers context; the MLP looks up what it knows and adds it.',
    },
  ],
  quiz: [
    {
      q: 'Researchers want to change the model so it believes the Eiffel Tower is in Rome. Where should they look first?',
      options: [
        'The tokenizer\'s vocabulary',
        'The MLP weights in the blocks where the fact gets recalled',
        'The causal mask',
        'The final softmax',
      ],
      answer: 1,
      why: 'Facts like this are mostly stored as key-value patterns in MLP weights; editing methods such as ROME change a few MLP weights to rewrite one fact.',
    },
    {
      q: 'What does the MLP do that attention cannot?',
      options: [
        'Look at earlier tokens',
        'Add stored knowledge to one token\'s vector, without looking at other tokens',
        'Pick the next token',
      ],
      answer: 1,
      why: 'Attention is the only part that mixes tokens. The MLP works on each token separately and adds what its weights have memorized.',
    },
  ],
  readMore: [
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
    { title: 'Let\'s build GPT: from scratch, in code', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' },
  ],
});
