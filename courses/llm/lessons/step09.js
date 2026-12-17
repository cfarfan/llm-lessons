// Step 9: Reasoning
window.LESSONS.push({
  id: 'thinking-tokens-as-scratchpad',
  step: 9,
  title: 'Thinking tokens are working memory',
  summary: 'Ana asks for 17 × 24: blurted out in one go the model gets it wrong, written out step by step it reaches 408.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'asks a sum', kind: 'user', icon: 'user', x: 110, y: 270, w: 150 },
    { id: 'model', label: 'Chat model', sub: '32 layers per token', kind: 'model', icon: 'brain', x: 370, y: 270, w: 190 },
    { id: 'direct', label: 'Direct answer', sub: 'no steps written', kind: 'data', icon: 'answer', x: 780, y: 100, w: 210, appear: 1 },
    { id: 'pad', label: 'Scratchpad', sub: '17 × 20 = 340', kind: 'data', icon: 'edit', x: 780, y: 270, w: 210, appear: 2 },
    { id: 'final', label: 'Final answer', sub: '340 + 68 = 408', kind: 'data', icon: 'check', x: 780, y: 440, w: 210, appear: 4 },
  ],
  edges: [
    { id: 'a-m', from: 'ana', to: 'model', label: '17 × 24?' },
    { id: 'm-d', from: 'model', to: 'direct', label: 'blurt', appear: 1 },
    { id: 'm-p', from: 'model', to: 'pad', label: 'write', bend: -45, appear: 2 },
    { id: 'p-m', from: 'pad', to: 'model', label: 'read back', bend: -45, appear: 3 },
    { id: 'm-f', from: 'model', to: 'final', label: 'answer', appear: 4 },
  ],
  steps: [
    {
      title: 'Same work for every token',
      text: [
        'Ana asks the chat model: "What is 17 × 24?" The model makes one token at a time.',
        'Each token gets exactly one <b>forward pass</b>: the same 32 layers, the same amount of math, whether the token is "the" or the hard part of a sum.',
      ],
      focus: ['ana', 'model', 'a-m'],
      flows: [{ edge: 'a-m', label: '17 × 24?' }],
      states: { model: 'pulse' },
      metrics: [{ label: 'Layers per token', value: '32', tone: 'info' }, { label: 'Question', value: '17 × 24', tone: 'info' }],
    },
    {
      title: 'Blurting the answer goes wrong',
      text: [
        'Asked to answer at once, the model must do the whole multiplication inside the passes for the answer\'s first token or two.',
        'That <b>fixed budget</b> is not enough here: it writes 418, which looks right and is wrong.',
      ],
      focus: ['model', 'direct', 'm-d'],
      flows: [{ edge: 'm-d', label: '418', tone: 'bad' }],
      subs: { direct: '418 (wrong)' },
      states: { direct: 'bad' },
      metrics: [{ label: 'Answer', value: '418', tone: 'bad' }, { label: 'Correct', value: '408', tone: 'info' }],
    },
    {
      title: 'Write the steps instead',
      text: [
        'Now the model writes its working first: "17 × 20 = 340". This written reasoning is a <b>chain of thought</b>.',
        'Each step is small enough to get right in a few passes, and every written token buys one more forward pass.',
      ],
      focus: ['model', 'pad', 'm-p'],
      flows: [{ edge: 'm-p', label: '17 × 20 = 340', tone: 'good' }],
      states: { pad: 'good' },
      metrics: [{ label: 'Step 1', value: '340', tone: 'good' }],
    },
    {
      title: 'Written tokens are read back',
      text: [
        'Every new token attends to all earlier ones, so "340" stays available while the model works out "17 × 4 = 68".',
        'The text it wrote acts as <b>working memory</b>: partial results are kept on the page, not squeezed into one pass.',
      ],
      focus: ['model', 'pad', 'm-p', 'p-m'],
      flows: [
        { edge: 'p-m', label: '340', tone: 'info' },
        { edge: 'm-p', label: '17 × 4 = 68', tone: 'good', delay: 1.0 },
      ],
      subs: { pad: '340 and 68' },
      states: { pad: 'good' },
      metrics: [{ label: 'Step 1', value: '340', tone: 'good' }, { label: 'Step 2', value: '68', tone: 'good' }],
      takeaway: 'What the model writes, it can read again on the next token.',
    },
    {
      title: 'More tokens, more compute, right answer',
      text: [
        'Adding the two kept results, 340 + 68, gives 408. Correct.',
        'These extra <b>thinking tokens</b> cost time, but they let the model spend more compute on a hard question and keep its partial results.',
      ],
      focus: ['model', 'pad', 'final', 'p-m', 'm-f'],
      flows: [
        { edge: 'p-m', label: '340 + 68', tone: 'info' },
        { edge: 'm-f', label: '408', tone: 'good', delay: 1.0 },
      ],
      states: { final: 'good', direct: 'bad' },
      metrics: [{ label: 'Direct', value: '418 ✗', tone: 'bad' }, { label: 'Written out', value: '408 ✓', tone: 'good' }],
      takeaway: 'Thinking tokens trade time for compute and memory.',
    },
  ],
  quiz: [
    {
      q: 'A model answers "What is 38 × 46?" wrong when told to reply with only the number, and right when allowed to show its work. Why?',
      options: [
        'Showing work makes each token\'s forward pass bigger',
        'Each written step adds forward passes and keeps partial results in the text it reads back',
        'Showing work switches on a built-in calculator',
        'The number-only answer uses a smaller model',
      ],
      answer: 1,
      why: 'Compute per token is fixed. More tokens means more passes, and the written steps stay in context as working memory.',
    },
  ],
  readMore: [
    { title: 'Scaling test-time compute', url: 'https://huggingface.co/spaces/HuggingFaceH4/blogpost-scaling-test-time-compute' },
  ],
});
