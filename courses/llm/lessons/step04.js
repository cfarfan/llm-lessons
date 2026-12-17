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
    { id: 'tok', label: '" France"', sub: 'GPT-2 id 4881', kind: 'data', icon: 'token', x: 135, y: 270, w: 180 },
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
        'Ana typed "The capital of France is". The token " France" (GPT-2 id 4881) becomes a vector of 4,096 numbers.',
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
    { id: 'pred', label: 'Next token', sub: '" Paris" 0.92', kind: 'data', icon: 'sparkles', x: 815, y: 90, w: 210, appear: 5 },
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
        'Read it as a <b>key-value memory</b>: each detector is a key (a pattern), its write-back direction is the value. Llama\'s gated MLP (SwiGLU) has 3 matrices of 4,096 × 11,008: 135 million weights per block, 4.3 billion over 32 blocks.',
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

window.LESSONS.push({
  id: 'layer-norm',
  step: 4,
  title: 'Keeping numbers in range',
  summary: 'Small growth compounds over 32 layers until fp16 numbers overflow; a normalization before each sublayer rescales what it reads to size 1.',
  nodes: [
    { id: 'vin', label: 'Stream vector', sub: 'size 1', kind: 'data', icon: 'vectors', x: 140, y: 270, w: 220 },
    { id: 'stack', label: '32 layers', sub: 'no norm: each ×3', kind: 'model', icon: 'layers', x: 470, y: 110, w: 220 },
    { id: 'boom', label: 'Size at the top', sub: 'layer 11: 177,147', kind: 'metric', icon: 'gauge', x: 800, y: 110, w: 220, appear: 1 },
    { id: 'norm', label: 'RMSNorm', sub: 'divide by the size', kind: 'model', icon: 'scale', x: 470, y: 420, w: 220, appear: 3 },
    { id: 'sub', label: 'Attention or MLP', sub: 'input of size 1', kind: 'model', icon: 'eye', x: 800, y: 420, w: 220, appear: 3 },
  ],
  edges: [
    { id: 'v-s', from: 'vin', to: 'stack', label: 'no norm' },
    { id: 's-b', from: 'stack', to: 'boom', appear: 1 },
    { id: 'v-n', from: 'vin', to: 'norm', appear: 3 },
    { id: 'n-u', from: 'norm', to: 'sub', label: 'size 1', appear: 3 },
  ],
  steps: [
    {
      title: 'Each layer can change the scale',
      text: [
        'Measure a vector by its <b>size</b>: the root mean square (RMS) of its numbers. A token\'s vector enters the stack with size 1.',
        'Now suppose every layer happens to make it 3 times bigger. Small, but it compounds.',
      ],
      focus: ['vin', 'stack', 'v-s'],
      flows: [{ edge: 'v-s', label: 'size 1' }],
      metrics: [{ label: 'Start size', value: '1', tone: 'info' }, { label: 'Per layer', value: '×3', tone: 'warn' }],
    },
    {
      title: 'Growth that compounds explodes',
      text: [
        'After 10 layers the size is 3¹⁰ = 59,049. After 11 it is 177,147, past 65,504, the largest number fp16 (half precision) can hold.',
        'The values become infinity and training breaks. This is an <b>exploding</b> activation.',
      ],
      focus: ['stack', 'boom', 's-b'],
      flows: [{ edge: 's-b', label: '177,147', tone: 'bad' }],
      states: { boom: 'bad' },
      metrics: [{ label: 'Layer 11', value: '177,147', tone: 'bad' }, { label: 'fp16 max', value: '65,504', tone: 'info' }],
    },
    {
      title: '...and shrinking fades to nothing',
      text: [
        'The opposite is just as bad. If each layer halves the size, after 32 layers it is 0.5³² ≈ 0.0000000002.',
        'The signal <b>vanishes</b> into rounding noise, and the top of the stack sees almost nothing.',
      ],
      focus: ['stack', 'boom', 's-b'],
      flows: [{ edge: 's-b', label: '≈ 0', tone: 'warn' }],
      subs: { stack: 'no norm: each ×0.5', boom: 'layer 32: 0.0000000002' },
      states: { boom: 'warn' },
      metrics: [{ label: 'Per layer', value: '×0.5', tone: 'warn' }, { label: 'Layer 32', value: '2 × 10⁻¹⁰', tone: 'bad' }],
    },
    {
      title: 'Normalize before each sublayer',
      text: [
        'The fix: before attention or the MLP reads the stream, <b>normalize</b> a copy. Llama uses RMSNorm: divide every number by the vector\'s RMS.',
        'Toy vector [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9.',
      ],
      focus: ['vin', 'norm', 'sub', 'v-n', 'n-u'],
      flows: [{ edge: 'v-n', label: 'RMS 9' }, { edge: 'n-u', label: 'RMS 1', tone: 'good', delay: 1.0 }],
      subs: { vin: '[6, 12, −12, 0], RMS 9' },
      states: { sub: 'good' },
      callout: { node: 'norm', text: '÷ 9 → [0.67, 1.33, −1.33, 0]', below: true },
    },
    {
      title: 'Any size in, size 1 out',
      text: [
        'A vector 3 times smaller, [2, 4, −4, 0] with RMS 3, comes out exactly the same: [0.67, 1.33, −1.33, 0]. The direction survives; the scale is gone.',
        'Then each of the 4,096 numbers is multiplied by a learned <b>gain</b>, so the model can still choose its own scale.',
      ],
      focus: ['vin', 'norm', 'sub', 'v-n', 'n-u'],
      flows: [{ edge: 'v-n', label: 'RMS 3', tone: 'info' }, { edge: 'n-u', label: 'RMS 1', tone: 'good', delay: 1.0 }],
      subs: { vin: '[2, 4, −4, 0], RMS 3', norm: '÷ RMS, then × gain' },
      states: { sub: 'good' },
      metrics: [{ label: 'Gains per norm', value: '4,096', tone: 'info' }],
    },
    {
      title: '65 small norms keep 32 layers steady',
      text: [
        'In Llama-2-7B a norm sits before every attention and every MLP, plus one at the top: 32 × 2 + 1 = 65. This <b>pre-norm</b> layout is what modern LLMs use.',
        'Together they hold only 65 × 4,096 = 266,240 weights, a rounding error next to 7 billion.',
      ],
      focus: ['norm', 'sub', 'stack', 'boom', 'n-u', 's-b'],
      states: { norm: 'good', sub: 'good', stack: 'good', boom: 'good' },
      subs: { norm: '65 norms in the model', stack: 'every sublayer reads size 1', boom: 'final norm: size 1 at the top' },
      labels: { 'v-s': 'with norms' },
      metrics: [{ label: 'Norms', value: '65', tone: 'good' }, { label: 'Their weights', value: '266,240', tone: 'info' }],
      takeaway: 'Rescale what every sublayer reads, and a 32-layer stack stays trainable.',
    },
  ],
  quiz: [
    {
      q: 'RMSNorm (gain 1) receives [3, 6, −6, 0]. What does it output?',
      options: ['[3, 6, −6, 0]', '[0.67, 1.33, −1.33, 0]', '[0.5, 1, −1, 0]', '[0.33, 0.67, −0.67, 0]'],
      answer: 1,
      why: 'RMS = √((9 + 36 + 36 + 0) / 4) = √20.25 = 4.5, and each number ÷ 4.5 gives the same direction at size 1.',
    },
    {
      q: 'Your 48-layer model\'s loss turns into NaN after a few hundred steps in fp16. What is the likeliest culprit?',
      options: [
        'The vocabulary is too small',
        'Activations growing layer after layer until they overflow, e.g. a missing or misplaced normalization',
        'The causal mask lets tokens see the future',
      ],
      answer: 1,
      why: 'Growth compounds over depth; past 65,504 an fp16 value becomes infinity and then NaN. Normalization before each sublayer prevents it.',
    },
  ],
  readMore: [
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
    { title: 'Let\'s build GPT: from scratch, in code', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' },
  ],
});

window.LESSONS.push({
  id: 'positions-rope',
  step: 4,
  title: 'Word order: rotating positions',
  summary: 'Attention on its own cannot tell "dog bites man" from "man bites dog"; RoPE turns each query and key by an angle set by its position, so scores depend on distance.',
  nodes: [
    { id: 'sa', label: 'Sentence A', sub: '"dog bites man"', kind: 'data', icon: 'letter', x: 140, y: 120, w: 210, hide: 1 },
    { id: 'sb', label: 'Sentence B', sub: '"man bites dog"', kind: 'data', icon: 'letter', x: 140, y: 400, w: 210, hide: 1 },
    { id: 'att', label: 'Attention', sub: 'no positions', kind: 'model', icon: 'eye', x: 480, y: 260, w: 200, hide: 1 },
    { id: 'same', label: 'Result', sub: 'same score at any distance', kind: 'metric', icon: 'alert', x: 810, y: 260, w: 210, hide: 1 },
    { id: 'k', label: 'Key', sub: 'position 2', kind: 'data', icon: 'key', x: 120, y: 120, w: 190, appear: 1 },
    { id: 'q', label: 'Query', sub: 'position 7', kind: 'data', icon: 'search', x: 120, y: 400, w: 190, appear: 1 },
    { id: 'rope', label: 'RoPE', sub: 'turn: position × 10°', kind: 'model', icon: 'clock', x: 480, y: 260, w: 210, appear: 1 },
    { id: 'dot', label: 'Dot product', sub: 'the attention score', kind: 'metric', icon: 'sum', x: 825, y: 260, w: 200, appear: 2 },
  ],
  edges: [
    { id: 'a-t', from: 'sa', to: 'att', hide: 1 },
    { id: 'b-t', from: 'sb', to: 'att', hide: 1 },
    { id: 't-s', from: 'att', to: 'same', hide: 1 },
    { id: 'k-r', from: 'k', to: 'rope', label: 'pos 2', appear: 1 },
    { id: 'q-r', from: 'q', to: 'rope', label: 'pos 7', appear: 1 },
    { id: 'r-d', from: 'rope', to: 'dot', label: 'compare', appear: 2 },
  ],
  steps: [
    {
      title: 'Attention alone ignores order',
      text: [
        '"dog bites man" and "man bites dog" use the same three token vectors. Without positions, the score between two tokens is the same whether they are 1 or 2 words apart.',
        'On its own, attention is <b>order-blind</b>: it compares contents, not places.',
      ],
      focus: ['sa', 'sb', 'att', 'same', 'a-t', 'b-t', 't-s'],
      flows: [
        { edge: 'a-t', label: 'dog, bites, man' },
        { edge: 'b-t', label: 'man, bites, dog', delay: 0.4 },
        { edge: 't-s', label: 'same', tone: 'bad', delay: 1.4 },
      ],
      states: { same: 'bad' },
      metrics: [{ label: 'Meaning', value: 'opposite', tone: 'warn' }, { label: 'Scores', value: 'same at any distance', tone: 'bad' }],
    },
    {
      title: 'Turn each vector by its position',
      text: [
        '<b>RoPE</b> (rotary position embedding) splits each 128-number query and key into 64 pairs and treats each pair as an arrow on a dial.',
        'It turns the arrow by position × an angle. With a toy 10° per position, the key at position 2 turns 20° and the query at position 7 turns 70°.',
      ],
      focus: ['k', 'q', 'rope', 'k-r', 'q-r'],
      flows: [{ edge: 'k-r', label: 'turn 20°' }, { edge: 'q-r', label: 'turn 70°', delay: 0.4 }],
      subs: { k: 'position 2: 20°', q: 'position 7: 70°' },
      metrics: [{ label: 'Pairs per head', value: '64', tone: 'info' }, { label: 'Toy angle', value: '10° / position', tone: 'info' }],
    },
    {
      title: 'Only the gap counts',
      text: [
        'The dot product of two arrows depends on the angle between them: 70° − 20° = 50°, which is (7 − 2) × 10°.',
        'So the score sees the <b>relative position</b>, 5 tokens back, not the absolute one.',
      ],
      focus: ['rope', 'dot', 'r-d'],
      flows: [{ edge: 'r-d', label: '50° apart', tone: 'good' }],
      subs: { dot: 'set by the 50° gap' },
      states: { dot: 'good' },
      callout: { node: 'dot', text: '70° − 20° = 50° = 5 × 10°', below: true },
    },
    {
      title: 'Same distance, same score',
      text: [
        'Move both tokens 100 places later, to positions 102 and 107. They turn 1,020° and 1,070°, still 50° apart, so the score is the <b>same</b>.',
        'A pattern learned as "look 5 back" works anywhere in the 4,096-token context.',
      ],
      focus: ['k', 'q', 'rope', 'dot', 'k-r', 'q-r', 'r-d'],
      flows: [
        { edge: 'k-r', label: '1,020°', tone: 'info' },
        { edge: 'q-r', label: '1,070°', tone: 'info', delay: 0.4 },
        { edge: 'r-d', label: '50° apart', tone: 'good', delay: 1.4 },
      ],
      subs: { k: 'pos 102: 1,020°', q: 'pos 107: 1,070°' },
      labels: { 'k-r': 'pos 102', 'q-r': 'pos 107' },
      states: { dot: 'good' },
      metrics: [{ label: 'Gap', value: '5 tokens', tone: 'good' }, { label: 'Score', value: 'unchanged', tone: 'good' }],
    },
    {
      title: '64 dials at 64 speeds',
      text: [
        'In the real model each pair turns at its own <b>frequency</b>. The fastest turns about 57° per position and tracks the word next door; the slowest turns only about 27° across all 4,096 positions and tracks far distances.',
        'RoPE adds no weights; it turns queries and keys, never values.',
      ],
      focus: ['rope', 'dot', 'r-d'],
      subs: { rope: '64 pairs, 64 speeds' },
      states: { rope: 'good', dot: 'good' },
      metrics: [{ label: 'Fastest pair', value: '57° / position', tone: 'info' }, { label: 'Slowest pair', value: '27° in 4,096', tone: 'info' }, { label: 'Extra weights', value: '0', tone: 'good' }],
      takeaway: 'Rotate queries and keys by position, and every score knows how far apart two tokens are.',
    },
  ],
  quiz: [
    {
      q: 'With RoPE, a query at position 30 looks at a key at position 25. The same two tokens later sit at 1,030 and 1,025. How do the two attention scores compare?',
      options: [
        'The later one is smaller, because the positions are bigger',
        'They are the same, because only the 5-token gap matters',
        'The later one is larger, because it has turned further',
        'RoPE cannot handle positions above 1,024',
      ],
      answer: 1,
      why: 'Both vectors turn by an extra 1,000 × angle, so the angle between them, and the dot product, stays the same.',
    },
    {
      q: 'What does RoPE change inside attention?',
      options: [
        'It adds a learned position vector to every token embedding',
        'It turns the queries and keys by an angle set by their position',
        'It reorders the tokens before attention',
      ],
      answer: 1,
      why: 'RoPE rotates queries and keys only; the values and the embeddings are untouched, and it has no weights of its own.',
    },
  ],
  readMore: [
    { title: 'Let\'s build GPT: from scratch, in code', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' },
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});

window.LESSONS.push({
  id: 'logits-to-next-token',
  step: 4,
  title: 'From the last vector to the next token',
  summary: 'The vector at " is" becomes 32,000 scores, softmax turns them into probabilities, " Paris" gets 0.92 and is picked, appended, and the loop runs again.',
  nodes: [
    { id: 'last', label: 'Last vector', sub: '" is" · block 32', kind: 'data', icon: 'vectors', x: 115, y: 120, w: 180 },
    { id: 'unemb', label: 'Unembedding', sub: '4,096 × 32,000', kind: 'model', icon: 'table', x: 470, y: 120, w: 190, appear: 1 },
    { id: 'logits', label: 'Logits', sub: '32,000 scores', kind: 'data', icon: 'chart', x: 830, y: 120, w: 190, appear: 1 },
    { id: 'soft', label: 'Softmax', sub: 'probabilities, sum 1', kind: 'service', icon: 'sum', x: 830, y: 400, w: 190, appear: 2 },
    { id: 'pick', label: 'Pick', sub: 'one token', kind: 'service', icon: 'dice', x: 470, y: 400, w: 190, appear: 3 },
    { id: 'next', label: 'Next token', sub: '" Paris" · GPT-2 id 6342', kind: 'data', icon: 'token', x: 115, y: 400, w: 180, appear: 5 },
  ],
  edges: [
    { id: 'l-u', from: 'last', to: 'unemb', appear: 1 },
    { id: 'u-g', from: 'unemb', to: 'logits', appear: 1 },
    { id: 'g-s', from: 'logits', to: 'soft', label: 'exp, divide', appear: 2 },
    { id: 's-p', from: 'soft', to: 'pick', appear: 3 },
    { id: 'p-n', from: 'pick', to: 'next', appear: 5 },
    { id: 'n-l', from: 'next', to: 'last', label: 'append, run again', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'Only the last position predicts',
      text: [
        'Ana\'s prompt "The capital of France is" has 5 tokens, and each has its own stream. To guess what comes next, the model uses the stream at the <b>last position</b>, " is", after all 32 blocks.',
      ],
      focus: ['last'],
      states: { last: 'pulse' },
      metrics: [{ label: 'Prompt tokens', value: '5', tone: 'info' }, { label: 'Vector', value: '4,096 numbers', tone: 'info' }],
    },
    {
      title: 'One score per vocabulary token',
      text: [
        'The vector is normalized once more, then multiplied by the unembedding matrix, 4,096 × 32,000 = 131 million weights. Out comes one score per token in the vocabulary: a <b>logit</b>.',
        'A higher logit means "fits better here". Logits can be any number, even negative.',
      ],
      focus: ['last', 'unemb', 'logits', 'l-u', 'u-g'],
      flows: [{ edge: 'l-u', label: '4,096' }, { edge: 'u-g', label: '32,000 logits', delay: 1.0 }],
      callout: { node: 'logits', text: 'toy: " Paris" 12.0 · " the" 8.6 · " a" 8.2 · " located" 7.5', below: true },
      metrics: [{ label: 'Vocabulary', value: '32,000', tone: 'info' }, { label: 'Matrix', value: '131 M weights', tone: 'info' }],
    },
    {
      title: 'Softmax makes probabilities',
      text: [
        '<b>Softmax</b> raises e to each logit and divides by the total, so all 32,000 values are positive and add up to 1.',
        'A gap of 3.4 between " Paris" and " the" becomes a ratio of e³·⁴ ≈ 30: 0.92 against 0.03 (rounded).',
      ],
      focus: ['logits', 'soft', 'g-s'],
      flows: [{ edge: 'g-s', label: 'probabilities' }],
      subs: { soft: '" Paris" 0.92' },
      callout: { node: 'soft', text: '" Paris" 0.92 · " the" 0.03 · " a" 0.02 · " located" 0.01 · rest 0.02', below: true },
      metrics: [{ label: 'p(" Paris")', value: '0.92', tone: 'good' }, { label: 'Total', value: '1.00', tone: 'info' }],
    },
    {
      title: 'Pick: take the top, or roll the dice',
      text: [
        'Greedy decoding always takes the top token. <b>Sampling</b> draws one at random by probability: " Paris" 92 times in 100, something else 8 times.',
        'The FDE course covers the <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling">sampling strategies</a> (top-k, top-p) in depth.',
      ],
      focus: ['soft', 'pick', 's-p'],
      flows: [
        { edge: 's-p', label: '" Paris"', tone: 'good' },
        { edge: 's-p', label: '" the"', tone: 'warn', delay: 1.2 },
      ],
      subs: { pick: '" Paris" 92 in 100' },
      states: { pick: 'good' },
    },
    {
      title: 'Temperature reshapes the odds',
      text: [
        'Before softmax, the logits are divided by the <b>temperature</b> T. At T = 0.5 the gaps double and " Paris" rises to 0.998.',
        'At T = 2 the gaps halve: " Paris" drops and long shots win more often. Low T for facts and code, higher T for variety.',
      ],
      focus: ['logits', 'soft', 'pick', 'g-s', 's-p'],
      flows: [{ edge: 'g-s', label: '÷ T' }, { edge: 's-p', label: '" Paris"', tone: 'good', delay: 1.0 }],
      subs: { soft: 'T = 0.5 → 0.998', pick: '" Paris" 998 in 1,000' },
      metrics: [{ label: 'T = 1', value: '0.92', tone: 'info' }, { label: 'T = 0.5', value: '0.998', tone: 'good' }, { label: 'T = 2', value: 'lower', tone: 'warn' }],
    },
    {
      title: 'Append, and run again',
      text: [
        '" Paris" (GPT-2 id 6342) is appended. The prompt is now 6 tokens, and the whole stack runs again to pick token 7.',
        'One token per full pass: that loop is <b>autoregressive</b> generation.',
      ],
      focus: ['pick', 'next', 'last', 'p-n', 'n-l'],
      flows: [{ edge: 'p-n', label: '" Paris"', tone: 'good' }, { edge: 'n-l', label: '6 tokens', delay: 1.0 }],
      subs: { last: '6 tokens now', soft: 'probabilities, sum 1' },
      states: { next: 'good' },
      metrics: [{ label: 'Prompt tokens', value: '6', tone: 'good' }],
      takeaway: 'Last vector → 32,000 logits → softmax → pick one → append → repeat.',
    },
  ],
  quiz: [
    {
      q: 'Token A\'s logit is 2.3 higher than token B\'s (e²·³ ≈ 10). At temperature 1, how do their probabilities compare?',
      options: [
        'A is about 2.3 times as likely as B',
        'A is about 10 times as likely as B',
        'A\'s probability is 2.3 points higher',
        'It cannot be known without the other 31,998 logits',
      ],
      answer: 1,
      why: 'Softmax divides both by the same total, so the ratio of two probabilities is e raised to their logit gap, whatever the other logits are.',
    },
    {
      q: 'A code-completion tool should give the same, most likely completion every time. What setting fits?',
      options: ['Temperature 2', 'Temperature near 0 (or greedy decoding)', 'A larger vocabulary'],
      answer: 1,
      why: 'Low temperature widens the gaps until the top token takes nearly all the probability; greedy decoding takes it outright.',
    },
  ],
  readMore: [
    { title: 'Decoding Strategies in LLMs', url: 'https://mlabonne.github.io/blog/posts/2023-06-07-Decoding_strategies.html' },
    { title: 'LLM Visualization', url: 'https://bbycroft.net/llm' },
  ],
});
