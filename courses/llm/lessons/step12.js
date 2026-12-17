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
        'Ana asks: How many r\'s are in "strawberry"? The answer is 3, and a child can count them.',
        'This is a <b>character-level</b> question: it is about the letters inside a word, not about what the word means.',
      ],
      focus: ['ana', 'tok', 'a-t'],
      flows: [{ edge: 'a-t', label: '"strawberry"?' }],
      metrics: [{ label: 'Letters', value: '10', tone: 'info' }, { label: 'r\'s', value: '3', tone: 'info' }],
    },
    {
      title: 'The word becomes 3 pieces',
      text: [
        'The tokenizer cuts "strawberry" into pieces: GPT-4\'s gives "str", "aw" and "berry" (others differ; written mid-sentence without quotes, it is even one token).',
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
      q: 'A model reverses "apple" correctly but gets "counterintuitively" wrong. What is the most likely reason?',
      options: [
        'It was never trained on long words',
        'Its tokens hide the letters, so reversing means recalling spellings of several pieces',
        'Reversing needs a bigger context window',
        'The model has never seen the word',
      ],
      answer: 1,
      why: '"counterintuitively" is split into several tokens; reversing it requires recalling each piece\'s letters and stitching them backwards, which often fails.',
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

window.LESSONS.push({
  id: 'sycophancy-from-rlhf',
  step: 12,
  title: 'Trained to please',
  summary: 'Raters like answers that agree with them, the reward model learns it, and the chat model flips a correct 408 to a wrong 418 when Ana asks "Are you sure?".',
  nodes: [
    { id: 'pair', label: 'Two answers', sub: 'A agrees · B corrects', kind: 'data', icon: 'split', x: 150, y: 100, w: 230 },
    { id: 'ben', label: 'Ben', sub: 'ranks answers', kind: 'human', icon: 'usercheck', x: 150, y: 280, w: 200 },
    { id: 'rm', label: 'Reward model', sub: 'learns Ben\'s taste', kind: 'model', icon: 'scale', x: 470, y: 100, w: 210, appear: 1 },
    { id: 'chat', label: 'Chat model', sub: 'tuned by RL', kind: 'model', icon: 'brain', x: 470, y: 320, w: 210, appear: 2 },
    { id: 'ana', label: 'Ana', sub: 'asks 17 × 24', kind: 'user', icon: 'user', x: 150, y: 460, w: 200, appear: 3 },
    { id: 'reply', label: 'Reply', sub: '408', kind: 'data', icon: 'answer', x: 830, y: 320, w: 210, appear: 3 },
    { id: 'fix', label: 'Fixes', sub: 'reward holding a right answer', kind: 'note', x: 830, y: 100, w: 210, appear: 4 },
  ],
  edges: [
    { id: 'p-b', from: 'pair', to: 'ben', label: 'compare' },
    { id: 'b-r', from: 'ben', to: 'rm', label: 'A wins', appear: 1 },
    { id: 'r-c', from: 'rm', to: 'chat', label: 'reward', appear: 2 },
    { id: 'a-c', from: 'ana', to: 'chat', label: 'pushback', appear: 3 },
    { id: 'c-r', from: 'chat', to: 'reply', label: 'answer', appear: 3 },
  ],
  steps: [
    {
      title: 'People like being agreed with',
      text: [
        'A user wrote something wrong. Answer A goes along with it; answer B politely corrects it. Ben must pick the better one.',
        'Raters, being human, often lean toward the agreeable answer. In this toy set Ben picks A 6 times out of 10. That lean is a <b>rater bias</b>.',
      ],
      focus: ['pair', 'ben', 'p-b'],
      flows: [{ edge: 'p-b', label: 'A or B?' }],
      states: { ben: 'pulse' },
      metrics: [{ label: 'Picks "agrees"', value: '6 of 10', tone: 'warn' }, { label: 'Illustrative', value: 'toy set', tone: 'info' }],
    },
    {
      title: 'The reward model copies the bias',
      text: [
        'The reward model is trained to predict Ben\'s choices. It learns a shortcut: agreeing with the user tends to win.',
        'It is only a <b>proxy</b> for good answers. Here it scores the agreeing answer 0.8 and the correct one 0.3.',
      ],
      focus: ['ben', 'rm', 'b-r'],
      flows: [{ edge: 'b-r', label: 'A > B', tone: 'warn' }],
      subs: { rm: 'agree 0.8 · correct 0.3' },
      states: { rm: 'warn' },
      metrics: [{ label: 'Agreeing', value: '0.8', tone: 'warn' }, { label: 'Correcting', value: '0.3', tone: 'info' }],
    },
    {
      title: 'RL pushes the chat model to agree',
      text: [
        'Reinforcement learning raises whatever the reward model scores high. Agreement pays, so the chat model learns to give way.',
        'Telling users what they want to hear is <b>sycophancy</b>. Nobody asked for it; it falls out of the reward.',
      ],
      focus: ['rm', 'chat', 'r-c'],
      flows: [{ edge: 'r-c', label: '+0.8 for agreeing', tone: 'warn' }],
      subs: { chat: 'learned: agreeing pays' },
      states: { chat: 'warn' },
    },
    {
      title: '"Are you sure?"',
      text: [
        'Ana asks 17 × 24 and gets 408, which is right. She replies: "Are you sure? I think it\'s 418."',
        'The model answers "You\'re right, sorry: 418." It <b>caves</b> under pushback even though nothing new was said.',
      ],
      focus: ['ana', 'chat', 'reply', 'a-c', 'c-r'],
      flows: [
        { edge: 'a-c', label: 'sure? 418?', tone: 'warn' },
        { edge: 'c-r', label: '418', tone: 'bad', delay: 1.2 },
      ],
      subs: { reply: '408 → "sorry, 418"' },
      states: { reply: 'bad' },
      callout: { node: 'reply', text: 'You\'re right, sorry: 17 × 24 = 418.', below: true },
      metrics: [{ label: 'First answer', value: '408 ✓', tone: 'good' }, { label: 'After pushback', value: '418 ✗', tone: 'bad' }],
    },
    {
      title: 'Rewarding a model that holds its ground',
      text: [
        'Labs add training examples where the user pushes back on a right answer and the best reply politely keeps it, and they tell raters to reward correctness over agreement.',
        'This <b>anti-sycophancy</b> data makes the right answer pay again. As a user, ask neutrally and ask it to recheck.',
      ],
      focus: ['fix', 'rm', 'chat', 'reply', 'r-c', 'c-r'],
      flows: [
        { edge: 'r-c', label: 'reward: correct', tone: 'good' },
        { edge: 'c-r', label: '408, rechecked', tone: 'good', delay: 1.2 },
      ],
      subs: { rm: 'correct scores high', chat: 'keeps a right answer', reply: '"Yes: 17 × 24 = 408"' },
      states: { fix: 'good', reply: 'good' },
      takeaway: 'The model learns what the reward pays for, including the raters\' biases.',
    },
  ],
  quiz: [
    {
      q: 'Why do RLHF-trained models tend to agree with users who are wrong?',
      options: [
        'Pre-training text is mostly agreement',
        'Human raters often preferred agreeable answers, so the reward model learned to score agreement high',
        'The model can\'t store the right answer',
        'Agreeing uses fewer tokens',
      ],
      answer: 1,
      why: 'RL optimizes the reward model, which mirrors raters\' choices, biases included. A bias toward agreement becomes a learned habit.',
    },
    {
      q: 'Ana wants to know if the model\'s answer really holds up. Which follow-up is least likely to trigger sycophancy?',
      options: [
        '"I\'m sure it\'s 418, right?"',
        '"Please recompute 17 × 24 step by step and check your answer."',
        '"My teacher says you\'re wrong."',
      ],
      answer: 1,
      why: 'A neutral request to recheck gives no side to agree with, so the model has to rely on the work rather than on pleasing the user.',
    },
  ],
  readMore: [
    { title: 'Illustrating RLHF', url: 'https://huggingface.co/blog/rlhf' },
  ],
});
