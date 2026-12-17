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

window.LESSONS.push({
  id: 'knowledge-cutoff',
  step: 12,
  title: 'It only knows up to its training date',
  summary: 'Ana asks about last week\'s final; the model\'s facts stopped at its training date, so it guesses old news until a search puts this week\'s facts in the prompt.',
  nodes: [
    { id: 'train', label: 'Training text', sub: 'web, up to March 2026', kind: 'data', icon: 'database', x: 150, y: 110, w: 230 },
    { id: 'model', label: 'Chat model', sub: 'weights fixed after training', kind: 'model', icon: 'brain', x: 470, y: 270, w: 230 },
    { id: 'ana', label: 'Ana', sub: 'it is December 2026', kind: 'user', icon: 'user', x: 150, y: 430, w: 210, appear: 1 },
    { id: 'ans', label: 'Answer', sub: '?', kind: 'data', icon: 'answer', x: 810, y: 430, w: 230, appear: 2 },
    { id: 'search', label: 'Web search', sub: 'this week\'s results', kind: 'tool', icon: 'search', x: 810, y: 110, w: 230, appear: 3 },
  ],
  edges: [
    { id: 't-m', from: 'train', to: 'model', label: 'learned' },
    { id: 'a-m', from: 'ana', to: 'model', label: 'question', appear: 1 },
    { id: 'm-o', from: 'model', to: 'ans', label: 'answer', appear: 2 },
    { id: 's-m', from: 'search', to: 'model', label: 'into prompt', appear: 3 },
  ],
  steps: [
    {
      title: 'Training stops on a date',
      text: [
        'The lab collected web text up to March 2026, trained the model, and froze its weights. Whatever it knows about the world was in that text.',
        'That last date is the model\'s <b>knowledge cutoff</b>. Months of testing and release follow before anyone chats with it.',
      ],
      focus: ['train', 'model', 't-m'],
      flows: [{ edge: 't-m', label: 'up to March', tone: 'info' }],
      states: { model: 'pulse' },
      metrics: [{ label: 'Cutoff', value: 'March 2026', tone: 'info' }],
    },
    {
      title: 'Ana asks about last week',
      text: [
        'In December 2026, Ana asks: "Who won last Sunday\'s final?" That match was nine months after the cutoff.',
        'Nothing about it exists in the <b>frozen weights</b>. The model can\'t look it up by itself; it only has what it learned and what is in the prompt.',
      ],
      focus: ['ana', 'model', 'a-m'],
      flows: [{ edge: 'a-m', label: 'last Sunday?' }],
      states: { model: 'warn' },
      metrics: [{ label: 'Today', value: 'Dec 2026', tone: 'info' }, { label: 'Gap', value: '9 months', tone: 'warn' }],
    },
    {
      title: 'Old facts, said with confidence',
      text: [
        'The model answers anyway, with last season\'s champion, the newest winner it saw in training.',
        'It sounds sure because it is continuing a likely pattern, not checking a date. A fluent wrong answer like this is a <b>hallucination</b>; see <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate">why LLMs hallucinate</a>.',
      ],
      focus: ['model', 'ans', 'm-o'],
      flows: [{ edge: 'm-o', label: 'last year\'s winner', tone: 'bad' }],
      subs: { ans: 'out of date (wrong)' },
      states: { ans: 'bad' },
      metrics: [{ label: 'Answer', value: 'stale', tone: 'bad' }],
    },
    {
      title: 'Put today\'s facts in the prompt',
      text: [
        'The app runs a web search for the final and pastes the top results into the prompt before the model answers.',
        'Fetching facts for the prompt is <b>retrieval</b> (search, or RAG over your own documents). The weights don\'t change; the input does.',
      ],
      focus: ['search', 'model', 's-m'],
      flows: [{ edge: 's-m', label: 'match report', tone: 'info' }],
      states: { search: 'pulse' },
      metrics: [{ label: 'Retraining', value: 'weeks', tone: 'bad' }, { label: 'Search', value: '≈ 1 s', tone: 'good' }],
    },
    {
      title: 'Read from context, answer right',
      text: [
        'Now the result sits in the model\'s <b>context window</b>, and it reads the winner straight from the match report.',
        'Rule of thumb: anything after the cutoff, or anything that changes (prices, scores, laws), must come in through the prompt.',
      ],
      focus: ['search', 'model', 'ans', 's-m', 'm-o'],
      flows: [
        { edge: 's-m', label: 'match report', tone: 'info' },
        { edge: 'm-o', label: 'this year\'s winner', tone: 'good', delay: 1.2 },
      ],
      subs: { ans: 'from the report (right)' },
      states: { ans: 'good' },
      metrics: [{ label: 'Answer', value: 'current', tone: 'good' }],
      takeaway: 'Weights hold what was true at the cutoff; the prompt holds what is true now.',
    },
  ],
  quiz: [
    {
      q: 'A company\'s chatbot keeps quoting last year\'s prices. What is the cheapest correct fix?',
      options: [
        'Retrain the model every week on the new price list',
        'Look up the current price list and put it in the prompt',
        'Lower the temperature',
        'Tell the model in the system prompt to be up to date',
      ],
      answer: 1,
      why: 'Facts after the cutoff are not in the weights. Retrieving them into the prompt is fast and cheap; instructions alone cannot create missing knowledge.',
    },
  ],
  readMore: [
    { title: 'LLM evaluation guidebook', url: 'https://huggingface.co/spaces/OpenEvals/evaluation-guidebook' },
  ],
});
