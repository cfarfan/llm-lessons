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
