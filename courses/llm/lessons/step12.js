// Step 12: Why it fails
window.LESSONS.push({
  id: 'tokenization-quirks',
  step: 12,
  title: 'It sees tokens, not letters',
  summary: 'Ana asks how many r\'s are in "strawberry": the model sees 3 tokens instead of 10 letters, guesses 2, and gets it right once it spells the word out.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'asks about letters', kind: 'user', icon: 'user', x: 110, y: 110, w: 170 },
    { id: 'tok', label: 'Tokenizer', sub: 'text → pieces', kind: 'service', icon: 'scissors', x: 400, y: 110, w: 190 },
    { id: 'pieces', label: 'Tokens', sub: 'str · aw · berry', kind: 'data', icon: 'token', x: 760, y: 110, w: 240, appear: 1 },
    { id: 'model', label: 'Chat model', sub: 'sees 3 ids, no letters', kind: 'model', icon: 'brain', x: 760, y: 290, w: 240, appear: 1 },
    { id: 'ans', label: 'Answer', sub: '?', kind: 'data', icon: 'answer', x: 400, y: 290, w: 220, appear: 2 },
    { id: 'quirks', label: 'Same cause', sub: 'reverse a word · count letters · long sums', kind: 'note', x: 150, y: 460, w: 240, appear: 3 },
    { id: 'spelled', label: 'Spelled out', sub: 's t r a w b e r r y', kind: 'data', icon: 'list', x: 600, y: 480, w: 280, appear: 4 },
  ],
  edges: [
    { id: 'a-t', from: 'ana', to: 'tok', label: 'question' },
    { id: 't-p', from: 'tok', to: 'pieces', label: 'split', appear: 1 },
    { id: 'p-m', from: 'pieces', to: 'model', appear: 1 },
    { id: 'm-a', from: 'model', to: 'ans', label: 'answer', appear: 2 },
    { id: 'm-s', from: 'model', to: 'spelled', appear: 4 },
    { id: 's-a', from: 'spelled', to: 'ans', appear: 4 },
  ],
  steps: [
    {
      title: 'A question about letters',
      text: [
        'Ana asks: "How many r\'s are in strawberry?" The answer is 3, and a child can count them.',
        'This is a <b>character-level</b> question: it is about the letters inside a word, not about what the word means.',
      ],
      focus: ['ana', 'tok', 'a-t'],
      flows: [{ edge: 'a-t', label: 'strawberry?' }],
      metrics: [{ label: 'Letters', value: '10', tone: 'info' }, { label: 'r\'s', value: '3', tone: 'info' }],
    },
    {
      title: 'The word becomes 3 pieces',
      text: [
        'The tokenizer cuts "strawberry" into pieces such as "str", "aw" and "berry" (the exact split depends on the tokenizer).',
        'Each <b>subword</b> token becomes one id. The model receives 3 numbers; the 10 letters never reach it.',
      ],
      focus: ['tok', 'pieces', 'model', 't-p', 'p-m'],
      flows: [
        { edge: 't-p', label: 'str · aw · berry' },
        { edge: 'p-m', label: '3 ids', tone: 'info', delay: 1.2 },
      ],
      metrics: [{ label: 'Letters', value: '10', tone: 'info' }, { label: 'Tokens', value: '3', tone: 'warn' }],
    },
    {
      title: 'Counting from memory goes wrong',
      text: [
        'To count, the model must remember how each token is spelled, a fact it only picked up indirectly from text. That <b>spelling recall</b> is shaky.',
        'It knows "berry" holds r\'s, loses the one in "str", and answers 2.',
      ],
      focus: ['model', 'ans', 'm-a'],
      flows: [{ edge: 'm-a', label: '2', tone: 'bad' }],
      subs: { ans: '"2 r\'s" (wrong)' },
      states: { ans: 'bad' },
      metrics: [{ label: 'Model says', value: '2', tone: 'bad' }, { label: 'Correct', value: '3', tone: 'info' }],
    },
    {
      title: 'One cause, many odd mistakes',
      text: [
        'The same blind spot explains other <b>tokenization quirks</b>: reversing "lollipop", counting letters, rhymes, and long sums where digits are split into uneven chunks.',
        'None of these mean the model is "dumb". It is reasoning about pieces it cannot see inside.',
      ],
      focus: ['quirks', 'pieces', 'ans'],
      states: { quirks: 'warn', ans: 'bad' },
      callout: { node: 'quirks', text: '"1234567" may split as 123 · 456 · 7' },
      flows: [{ edge: 'p-m', label: '3 ids', tone: 'warn' }],
    },
    {
      title: 'Make the letters visible',
      text: [
        'Ask it to <b>spell it out</b> first: "s t r a w b e r r y". Now each letter is its own token, and the model can count them one by one: 3.',
        'For exact work on characters or digits, a code tool is even safer.',
      ],
      focus: ['model', 'spelled', 'ans', 'm-s', 's-a'],
      flows: [
        { edge: 'm-s', label: 's t r a w…' },
        { edge: 's-a', label: '3', tone: 'good', delay: 1.2 },
      ],
      subs: { ans: '"3 r\'s" (right)', model: 'now sees 10 letters' },
      states: { ans: 'good', spelled: 'good' },
      metrics: [{ label: 'Tokens now', value: '10', tone: 'good' }, { label: 'Answer', value: '3', tone: 'good' }],
      takeaway: 'The model reads tokens. Put the letters into tokens and it can work with them.',
    },
  ],
  quiz: [
    {
      q: 'A model reverses "apple" correctly but gets "unbelievably" wrong. What is the most likely reason?',
      options: [
        'It was never trained on long words',
        'Its tokens hide the letters, so reversing means recalling spellings of several pieces',
        'Reversing needs a bigger context window',
        'The word is not in its vocabulary at all',
      ],
      answer: 1,
      why: '"unbelievably" is split into several tokens; reversing it requires recalling each piece\'s letters and stitching them backwards, which often fails.',
    },
    {
      q: 'What prompt change most reliably fixes a letter-count question?',
      options: [
        'Ask it to answer faster',
        'Ask it to write the word letter by letter, then count',
        'Use capital letters',
      ],
      answer: 1,
      why: 'Spelling the word out turns each letter into its own token, so the counting happens on things the model can actually see.',
    },
  ],
  readMore: [
    { title: 'Let\'s build the GPT tokenizer', url: 'https://www.youtube.com/watch?v=zduSFxRajkE' },
  ],
});
