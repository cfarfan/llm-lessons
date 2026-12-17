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

window.LESSONS.push({
  id: 'test-time-compute',
  step: 9,
  title: 'Spend more at answer time',
  summary: 'The same model gets more thinking tokens or more tries: a hard problem climbs from 20% to 78% right, an easy one stays where it was, and the bill grows.',
  nodes: [
    { id: 'easy', label: 'Easy question', sub: 'capital of France?', kind: 'data', tag: 'Ana asks', icon: 'question', x: 130, y: 110, w: 200 },
    { id: 'hard', label: 'Hard question', sub: 'olympiad geometry', kind: 'data', tag: 'Ana asks', icon: 'question', x: 130, y: 430, w: 200 },
    { id: 'model', label: 'Same model', sub: 'thinks 0 tokens', kind: 'model', icon: 'brain', x: 420, y: 270, w: 200 },
    { id: 'vote', label: 'Majority vote', sub: 'most common answer', kind: 'service', icon: 'vote', x: 640, y: 460, w: 180, appear: 3 },
    { id: 'eacc', label: 'Easy: right', sub: '95% of the time', kind: 'metric', icon: 'gauge', x: 830, y: 110, w: 190 },
    { id: 'hacc', label: 'Hard: right', sub: '20% of the time', kind: 'metric', icon: 'gauge', x: 840, y: 270, w: 170 },
    { id: 'rule', label: 'Spend where it pays', sub: 'easy: answer now · hard: think', kind: 'note', x: 480, y: 90, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'e-m', from: 'easy', to: 'model' },
    { id: 'h-m', from: 'hard', to: 'model' },
    { id: 'm-e', from: 'model', to: 'eacc', label: 'answer' },
    { id: 'm-h', from: 'model', to: 'hacc', label: 'answer', hide: 3 },
    { id: 'm-v', from: 'model', to: 'vote', appear: 3 },
    { id: 'v-h', from: 'vote', to: 'hacc', appear: 3 },
  ],
  steps: [
    {
      title: 'Two questions, no thinking',
      text: [
        'Ana asks one model two questions and lets it answer at once. On the easy one it is right 95% of the time; on a hard geometry problem, 20%.',
        'How many tokens it may think first is its <b>thinking budget</b>. Here it is zero. (All curve numbers in this lesson are illustrative.)',
      ],
      focus: ['easy', 'hard', 'model', 'eacc', 'hacc', 'e-m', 'h-m', 'm-e', 'm-h'],
      flows: [
        { edge: 'e-m', label: 'easy' },
        { edge: 'h-m', label: 'hard', delay: 0.3 },
        { edge: 'm-e', label: 'Paris', tone: 'good', delay: 1.4 },
        { edge: 'm-h', label: 'guess', tone: 'bad', delay: 1.7 },
      ],
      states: { hacc: 'bad', eacc: 'good' },
      metrics: [{ label: 'Thinking tokens', value: '0', tone: 'info' }, { label: 'Hard right', value: '20%', tone: 'bad' }],
    },
    {
      title: 'Think 1,000 tokens first',
      text: [
        'Now each answer may follow 1,000 thinking tokens. The hard question jumps to 45%; the easy one barely moves, 95% to 96%.',
        'Compute spent while answering, not while training, is called <b>test-time compute</b>.',
      ],
      focus: ['model', 'hard', 'hacc', 'h-m', 'm-h'],
      flows: [
        { edge: 'h-m', label: 'hard' },
        { edge: 'm-h', label: '1,000 tokens', tone: 'warn', delay: 1.0 },
      ],
      subs: { model: 'thinks 1,000 tokens', eacc: '96% of the time', hacc: '45% of the time' },
      states: { hacc: 'warn' },
      metrics: [{ label: 'Thinking tokens', value: '1,000', tone: 'info' }, { label: 'Hard right', value: '45%', tone: 'warn' }, { label: 'Wait', value: '≈ 4 s', tone: 'info' }],
    },
    {
      title: 'Ten times more, smaller gain',
      text: [
        'At 10,000 tokens the hard question reaches 70%. Ten times the tokens bought 25 more points, where the first 1,000 bought 25 too.',
        'That flattening curve is <b>diminishing returns</b>. At best 240 tokens/s, Ana now waits at least 42 seconds.',
      ],
      focus: ['model', 'hard', 'hacc', 'h-m', 'm-h'],
      flows: [
        { edge: 'h-m', label: 'hard' },
        { edge: 'm-h', label: '10,000 tokens', tone: 'good', delay: 1.0 },
      ],
      subs: { model: 'thinks 10,000 tokens', hacc: '70% of the time' },
      states: { hacc: 'good' },
      metrics: [{ label: 'Thinking tokens', value: '10,000', tone: 'info' }, { label: 'Hard right', value: '70%', tone: 'good' }, { label: 'Wait', value: '≈ 42 s', tone: 'warn' }],
    },
    {
      title: 'Or ask 8 times and vote',
      text: [
        'Another way to spend: sample 8 answers and keep the most common one. Wrong answers scatter; right ones tend to agree.',
        'This <b>majority voting</b> lifts the hard question to 78%, with 8 samples of 10,000 tokens each: 8 times the tokens.',
      ],
      focus: ['model', 'vote', 'hacc', 'm-v', 'v-h'],
      flows: [
        { edge: 'm-v', label: '8 answers', count: 3 },
        { edge: 'v-h', label: '5 of 8 agree', tone: 'good', delay: 1.4 },
      ],
      subs: { hacc: '78% of the time' },
      states: { hacc: 'good', vote: 'pulse' },
      metrics: [{ label: 'Samples', value: '8', tone: 'info' }, { label: 'Hard right', value: '78%', tone: 'good' }, { label: 'Tokens', value: '8 ×', tone: 'warn' }],
    },
    {
      title: 'Spend it where it pays',
      text: [
        'Thinking 10,000 tokens about the capital of France still gives 96%, at a far higher cost.',
        'So reasoning models use an <b>adaptive budget</b>: answer easy questions at once and think long only on hard ones. Many APIs let you set the effort.',
      ],
      focus: ['easy', 'model', 'eacc', 'rule', 'm-e', 'e-m'],
      flows: [
        { edge: 'e-m', label: 'easy' },
        { edge: 'm-e', label: 'Paris, now', tone: 'good', delay: 1.0 },
      ],
      subs: { model: 'budget per question', eacc: '95%, no thinking' },
      states: { eacc: 'good', hacc: 'good' },
      metrics: [{ label: 'Easy, 0 tokens', value: '95%', tone: 'good' }, { label: 'Easy, 10,000', value: '96%', tone: 'warn' }],
      takeaway: 'More thinking helps hard problems, costs time and money, and does nothing for easy ones.',
    },
  ],
  quiz: [
    {
      q: 'A support bot answers "What are your opening hours?" with the reasoning effort set to maximum. What changes?',
      options: [
        'Answers get much more accurate',
        'Little accuracy gain, but slower and more expensive replies',
        'The model learns the hours better for next time',
        'Nothing: thinking tokens are free',
      ],
      answer: 1,
      why: 'Test-time compute pays off on hard problems. An easy lookup is already right, so extra thinking only adds latency and token cost.',
    },
    {
      q: 'Why does picking the most common of 8 sampled answers beat taking one sample on a hard math problem?',
      options: [
        'The 8 samples are averaged into one better number',
        'Wrong answers tend to differ from each other, while right ones tend to agree',
        'Sampling 8 times retrains the model',
      ],
      answer: 1,
      why: 'Errors scatter across many wrong answers; correct reasoning paths converge on the same result, so the vote favors it.',
    },
  ],
  readMore: [
    { title: 'Scaling test-time compute', url: 'https://huggingface.co/spaces/HuggingFaceH4/blogpost-scaling-test-time-compute' },
  ],
});
