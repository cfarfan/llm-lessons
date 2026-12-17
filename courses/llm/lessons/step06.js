// Step 6: Chat data
window.LESSONS.push({
  id: 'chat-template-special-tokens',
  step: 6,
  title: 'How a chat becomes one text',
  summary: 'Ana\'s chat is wrapped in special tokens that mark who speaks; the model sees one token sequence and learns to stop at the end-of-turn token.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'asks a question', kind: 'user', icon: 'user', x: 120, y: 110, w: 170 },
    { id: 'app', label: 'Chat app', sub: 'a list of messages', kind: 'app', icon: 'chat', x: 120, y: 420, w: 170 },
    { id: 'tmpl', label: 'Chat template', sub: 'adds special tokens', kind: 'service', icon: 'code', x: 470, y: 265, w: 200, appear: 1 },
    { id: 'seq', label: 'One sequence', sub: 'all turns in a row', kind: 'data', icon: 'list', x: 815, y: 110, w: 200, appear: 1 },
    { id: 'model', label: 'Chat model', sub: 'continues the text', kind: 'model', icon: 'sparkles', x: 815, y: 420, w: 200, appear: 3 },
  ],
  edges: [
    { id: 'a-p', from: 'ana', to: 'app', label: 'types' },
    { id: 'p-t', from: 'app', to: 'tmpl', label: 'messages', appear: 1 },
    { id: 't-s', from: 'tmpl', to: 'seq', label: 'tokens', appear: 1 },
    { id: 's-m', from: 'seq', to: 'model', label: 'reads', appear: 3 },
    { id: 'm-p', from: 'model', to: 'app', label: 'answer', appear: 4 },
  ],
  steps: [
    {
      title: 'A chat is a list of messages',
      text: [
        'Ana types "What is the capital of France?". The app stores it as a message with a <b>role</b>: system (setup), user (Ana) or assistant (the model).',
        'But a model has no idea what a "message" is. It only reads tokens.',
      ],
      focus: ['ana', 'app', 'a-p'],
      flows: [{ edge: 'a-p', label: 'question' }],
      callout: { node: 'app', text: '{ role: "user", content: "What is the capital of France?" }' },
      metrics: [{ label: 'Roles', value: '3', tone: 'info' }, { label: 'Messages', value: '1', tone: 'info' }],
    },
    {
      title: 'The template flattens it',
      text: [
        'A <b>chat template</b> turns the list into one text. Each message is wrapped in markers that say who is speaking and where the turn ends.',
        'This format (ChatML) wraps every turn in &lt;|im_start|&gt; … &lt;|im_end|&gt;.',
      ],
      focus: ['app', 'tmpl', 'seq', 'p-t', 't-s'],
      flows: [{ edge: 'p-t', label: 'messages' }, { edge: 't-s', label: 'one text', delay: 1.0 }],
      callout: { node: 'seq', text: '<|im_start|>user What is the capital of France?<|im_end|>', below: true },
    },
    {
      title: 'Markers are special tokens',
      text: [
        'Each marker is one <b>special token</b>: a reserved id added to the vocabulary that never shows up in web text, so it cannot be confused with normal words.',
        'Two per turn: one to open it, one to close it.',
      ],
      focus: ['tmpl', 'seq', 't-s'],
      flows: [{ edge: 't-s', label: '<|im_start|>', tone: 'info' }, { edge: 't-s', label: '<|im_end|>', tone: 'info', delay: 0.8 }],
      states: { seq: 'pulse' },
      metrics: [{ label: 'Special tokens per turn', value: '2', tone: 'info' }],
    },
    {
      title: 'Open the assistant\'s turn, and let it continue',
      text: [
        'The app ends the text with an opened assistant turn: &lt;|im_start|&gt;assistant. This is the <b>generation prompt</b>.',
        'The model does what it always does: predict the next token. Here the likeliest continuation is an answer.',
      ],
      focus: ['seq', 'model', 's-m'],
      flows: [{ edge: 's-m', label: '… assistant' }],
      subs: { seq: 'ends: …assistant' },
      metrics: [{ label: 'Sequences the model sees', value: '1', tone: 'info' }],
    },
    {
      title: 'It stops at the end-of-turn token',
      text: [
        'The model writes "The capital of France is Paris." and then produces &lt;|im_end|&gt;. The app watches for this <b>end-of-turn token</b>, stops generating and shows the answer.',
        'Stopping there is learned, from thousands of example chats that end the same way.',
      ],
      focus: ['model', 'app', 'm-p'],
      flows: [{ edge: 'm-p', label: '… Paris.', tone: 'good' }, { edge: 'm-p', label: '<|im_end|>', tone: 'info', delay: 1.0 }],
      states: { model: 'good', app: 'good' },
      callout: { node: 'model', text: 'The capital of France is Paris.<|im_end|>', below: true },
    },
    {
      title: 'Wrong template, odd behavior',
      text: [
        'Feed the model a different format from the one it was trained on and it may never emit its end token, keep writing, even invent Ana\'s next question. That is a <b>template mismatch</b>.',
        'Libraries read the right template from the model\'s files, so use it.',
      ],
      focus: ['tmpl', 'model', 's-m', 'm-p'],
      flows: [{ edge: 'm-p', label: 'User: and Spain?', tone: 'bad' }],
      states: { tmpl: 'bad', model: 'warn' },
      subs: { tmpl: 'wrong format' },
      takeaway: 'Roles become special tokens; the model sees one text and stops at its end-of-turn token.',
    },
  ],
  quiz: [
    {
      q: 'After a fine-tune, your model answers and then keeps going: "User: thanks! Assistant: you\'re welcome…". What is the most likely cause?',
      options: [
        'The model is too small',
        'Inference uses a different chat template, so the end-of-turn token is never produced or never watched for',
        'The temperature is too low',
      ],
      answer: 1,
      why: 'The model learned to close its turn with one specific token in one format. A different format, or a stop rule on the wrong token, lets it run on.',
    },
    {
      q: 'Why does a chat model need special tokens at all?',
      options: [
        'Because the model only reads one token sequence, so roles and turn ends must be written into it',
        'To make the text shorter',
        'Because web text has no punctuation',
      ],
      answer: 0,
      why: 'There is no separate "message" input. Who speaks and where a turn ends must be marked inside the sequence, with ids that ordinary text never uses.',
    },
  ],
  readMore: [
    { title: 'Chat Template', url: 'https://huggingface.co/docs/transformers/main/en/chat_templating' },
  ],
});

window.LESSONS.push({
  id: 'instruction-and-synthetic-data',
  step: 6,
  title: 'Where conversations come from',
  summary: 'Ben writes 1,000 example chats by hand; a generator model turns them into 100,000 more, and filters throw half away before anything is used for training.',
  nodes: [
    { id: 'ben', label: 'Ben', sub: 'writes by hand', kind: 'human', icon: 'edit', x: 120, y: 100, w: 190 },
    { id: 'seed', label: 'Seed set', sub: '1,000 human chats', kind: 'data', icon: 'file', x: 120, y: 420, w: 190 },
    { id: 'gen', label: 'Generator model', sub: 'writes new chats', kind: 'model', icon: 'sparkles', x: 470, y: 260, w: 210, appear: 1 },
    { id: 'raw', label: 'Synthetic chats', sub: '100,000 raw', kind: 'data', icon: 'database', x: 820, y: 100, w: 200, appear: 2 },
    { id: 'filt', label: 'Filters', sub: 'dedupe · judge · check', kind: 'service', icon: 'filter', x: 820, y: 420, w: 200, appear: 3 },
    { id: 'final', label: 'Training set', sub: '51,000 chats', kind: 'data', icon: 'database', x: 470, y: 460, w: 210, appear: 4 },
  ],
  edges: [
    { id: 'b-s', from: 'ben', to: 'seed', label: 'writes' },
    { id: 's-g', from: 'seed', to: 'gen', label: 'examples', appear: 1 },
    { id: 'g-r', from: 'gen', to: 'raw', appear: 2 },
    { id: 'r-f', from: 'raw', to: 'filt', label: '100,000', appear: 3 },
    { id: 'f-t', from: 'filt', to: 'final', label: '50,000 kept', appear: 4 },
    { id: 's-t', from: 'seed', to: 'final', label: '1,000', appear: 4 },
  ],
  steps: [
    {
      title: 'Humans write the first examples',
      text: [
        'To teach a model to answer, the lab needs <b>instruction data</b>: prompts paired with ideal answers. Ben, a labeler, writes them by hand.',
        'Illustrative numbers: at about 20 minutes each, 1,000 good examples take Ben some 333 hours.',
      ],
      focus: ['ben', 'seed', 'b-s'],
      flows: [{ edge: 'b-s', label: 'prompt + answer' }],
      states: { ben: 'pulse' },
      metrics: [{ label: 'Per example', value: '~20 min', tone: 'warn' }, { label: '1,000 examples', value: '≈ 333 h', tone: 'bad' }],
    },
    {
      title: 'A model learns the pattern from the seed',
      text: [
        'Those 1,000 chats become a seed. A strong generator model is shown a few of them and asked for new ones on other topics, in the same style.',
        'Text written by a model for training another one is <b>synthetic data</b>.',
      ],
      focus: ['seed', 'gen', 's-g'],
      flows: [{ edge: 's-g', label: '5 examples', count: 2 }],
      states: { gen: 'pulse' },
    },
    {
      title: '100,000 chats in hours',
      text: [
        'The generator writes 100,000 chats, 100× the seed, in hours instead of months. It can also make prompts harder on purpose, adding steps and constraints: <b>instruction evolution</b> (Auto-Evol does this automatically).',
      ],
      focus: ['gen', 'raw', 'g-r'],
      flows: [{ edge: 'g-r', label: 'new chats', count: 3 }],
      metrics: [{ label: 'Raw chats', value: '100,000', tone: 'info' }, { label: 'vs seed', value: '100×', tone: 'good' }],
    },
    {
      title: 'Filter hard: half goes',
      text: [
        'Raw output repeats itself and contains mistakes. Near-duplicates are removed (Semhash), checkable answers are checked (run the code, verify the math), and a judge model scores the rest: <b>LLM-as-a-judge</b>.',
        'Here 50,000 of 100,000 are thrown away.',
      ],
      focus: ['raw', 'filt', 'r-f'],
      flows: [{ edge: 'r-f', label: '100,000' }],
      subs: { filt: '50,000 removed' },
      states: { filt: 'warn' },
      metrics: [{ label: 'Removed', value: '50,000', tone: 'bad' }, { label: 'Kept', value: '50,000', tone: 'good' }],
    },
    {
      title: 'The final mix',
      text: [
        'The training set is the 1,000 human chats plus 50,000 filtered synthetic ones: 51,000. Ben\'s examples still set the bar and are used to spot-check the rest.',
        'A model copies its generator\'s mistakes, so <b>quality beats quantity</b>.',
      ],
      focus: ['seed', 'filt', 'final', 'f-t', 's-t'],
      flows: [{ edge: 'f-t', label: '50,000', tone: 'good' }, { edge: 's-t', label: '1,000', tone: 'good', delay: 0.4 }],
      states: { final: 'good' },
      metrics: [{ label: 'Human', value: '1,000', tone: 'info' }, { label: 'Synthetic', value: '50,000', tone: 'info' }, { label: 'Total', value: '51,000', tone: 'good' }],
      takeaway: 'Humans seed, models multiply, filters decide what is good enough to learn from.',
    },
  ],
  quiz: [
    {
      q: 'Your generator wrote 40,000 math word problems with answers, and it is wrong about 10% of the time. Which filter helps most?',
      options: [
        'Remove near-duplicate problems',
        'Recompute each answer with a calculator or solver and drop the ones that disagree',
        'Keep everything: more data always helps',
      ],
      answer: 1,
      why: 'When an answer can be checked mechanically, check it. Deduplication does not catch wrong answers, and training on 4,000 wrong ones teaches mistakes.',
    },
    {
      q: 'If a model can write 100,000 chats in hours, why does the lab still pay people like Ben?',
      options: [
        'Models cannot write in a chat format',
        'Human examples seed the style, set the quality bar and catch the generator\'s blind spots',
        'Laws require that training data be human-written',
      ],
      answer: 1,
      why: 'Synthetic data inherits the generator\'s errors and habits. Human-written and human-checked examples anchor what a good answer looks like.',
    },
  ],
  readMore: [
    { title: 'LLM Datasets', url: 'https://github.com/mlabonne/llm-datasets' },
    { title: 'Auto-Evol', url: 'https://arxiv.org/abs/2406.00770' },
    { title: 'Semhash', url: 'https://github.com/MinishLab/semhash' },
  ],
});
