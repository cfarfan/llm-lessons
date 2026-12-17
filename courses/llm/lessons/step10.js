// Step 10: Evaluation
window.LESSONS.push({
  id: 'benchmarks-and-contamination',
  step: 10,
  title: 'Benchmarks, and how they leak',
  summary: 'A new model scores 90% on a public math benchmark, then 60% on a fresh rewrite of the same questions: the test had leaked into its training data.',
  nodes: [
    { id: 'bench', label: 'Math benchmark', sub: '1,000 questions + answers', kind: 'data', icon: 'list', x: 150, y: 110, w: 220 },
    { id: 'web', label: 'Web crawl', sub: 'training text', kind: 'data', icon: 'globe', x: 150, y: 440, w: 220, appear: 1 },
    { id: 'model', label: 'New model', sub: 'from the lab', kind: 'model', icon: 'brain', x: 480, y: 270, w: 190 },
    { id: 'score', label: 'Score', sub: '90% on the benchmark', kind: 'metric', icon: 'gauge', x: 810, y: 270, w: 210 },
    { id: 'fresh', label: 'Fresh rewrite', sub: 'same skills, new wording', kind: 'data', icon: 'edit', x: 480, y: 460, w: 210, appear: 3 },
  ],
  edges: [
    { id: 'b-m', from: 'bench', to: 'model', label: 'questions' },
    { id: 'm-s', from: 'model', to: 'score', label: 'graded' },
    { id: 'b-w', from: 'bench', to: 'web', label: 'posted online', dashed: true, appear: 1 },
    { id: 'w-m', from: 'web', to: 'model', label: 'trained on', appear: 2 },
    { id: 'f-m', from: 'fresh', to: 'model', label: 'new test', appear: 3 },
  ],
  steps: [
    {
      title: 'A fixed test with known answers',
      text: [
        'A <b>benchmark</b> is a fixed set of questions with known answers: here 1,000 math problems. Every lab runs it and gets a comparable number.',
        'The lab\'s new model answers them and a script checks each answer. It scores 90% (illustrative numbers).',
      ],
      focus: ['bench', 'model', 'score', 'b-m', 'm-s'],
      flows: [
        { edge: 'b-m', label: '1,000 Qs' },
        { edge: 'm-s', label: 'answers', tone: 'good', delay: 1.2 },
      ],
      states: { score: 'good' },
      metrics: [{ label: 'Questions', value: '1,000', tone: 'info' }, { label: 'Score', value: '90%', tone: 'good' }],
    },
    {
      title: 'The test is public',
      text: [
        'The benchmark was published years ago. Its questions, with worked answers, now sit in papers, GitHub repos and forum posts.',
        'Anything public ends up in the web crawl. That is a <b>leak</b>: the exam is lying around where students study.',
      ],
      focus: ['bench', 'web', 'b-w'],
      flows: [{ edge: 'b-w', label: 'Q + answer', tone: 'warn' }],
      states: { web: 'warn' },
      subs: { web: 'contains the test' },
      metrics: [{ label: 'Score', value: '90%', tone: 'good' }],
    },
    {
      title: 'The model studied the exam',
      text: [
        'The lab pre-trains on that crawl, so the model has read many test questions next to their answers.',
        'Test data inside the training data is <b>contamination</b>. The model can recall answers instead of solving the problems, and the score no longer says which.',
      ],
      focus: ['web', 'model', 'w-m', 'score'],
      flows: [{ edge: 'w-m', label: 'memorized', tone: 'bad' }],
      states: { model: 'warn', score: 'warn' },
      subs: { score: '90%, but why?' },
      metrics: [{ label: 'Score', value: '90%?', tone: 'warn' }],
    },
    {
      title: 'A fresh rewrite tells the truth',
      text: [
        'Rewrite the same 1,000 problems with new numbers and wording: same skills, same difficulty, never online.',
        'On this <b>held-out</b> version the model scores 60%. Thirty points of the old score were memory, not math.',
      ],
      focus: ['fresh', 'model', 'score', 'f-m', 'm-s'],
      flows: [
        { edge: 'f-m', label: 'new Qs' },
        { edge: 'm-s', label: 'answers', tone: 'bad', delay: 1.2 },
      ],
      states: { score: 'bad' },
      subs: { score: '60% on the rewrite' },
      metrics: [{ label: 'Leaked set', value: '90%', tone: 'warn' }, { label: 'Fresh set', value: '60%', tone: 'bad' }, { label: 'Gap', value: '30 pts', tone: 'bad' }],
      takeaway: 'A big drop on a rewrite means the model saw the test.',
    },
    {
      title: 'Keep the test out of training',
      text: [
        'Labs fight this with <b>decontamination</b>: search the training text for test questions (long matching word runs) and delete them.',
        'Evaluators also keep private test sets and write new questions after a model\'s training date.',
      ],
      focus: ['web', 'bench', 'b-w', 'fresh', 'model', 'w-m'],
      flows: [{ edge: 'w-m', label: 'clean text', tone: 'good' }],
      states: { web: 'good', fresh: 'good' },
      subs: { web: 'test questions removed' },
      labels: { 'b-w': 'filtered out' },
      metrics: [{ label: 'Trust a score if', value: 'test unseen', tone: 'good' }],
      takeaway: 'A benchmark only measures skill while the model has not seen it.',
    },
  ],
  quiz: [
    {
      q: 'A model scores 95% on a coding benchmark published in 2021 and 55% on a new one written last month at the same level. What is the most likely reason?',
      options: [
        'The new benchmark is harder by chance',
        'The 2021 benchmark leaked into the training data',
        'The model got worse since 2021',
        'Coding benchmarks are always noisy',
      ],
      answer: 1,
      why: 'Same skill, same level, big gap: the old test was probably on the web and in the training data, so part of the 95% is recall.',
    },
    {
      q: 'You want to know if a 90% score is real. What is the cheapest strong check?',
      options: [
        'Run the same benchmark again',
        'Score it on a rewritten version of the questions the model cannot have seen',
        'Ask the model whether it saw the test',
      ],
      answer: 1,
      why: 'Rerunning repeats the same contamination, and the model cannot reliably report what it trained on. A fresh, unseen version measures the skill.',
    },
  ],
  readMore: [
    { title: 'LLM evaluation guidebook', url: 'https://huggingface.co/spaces/OpenEvals/evaluation-guidebook' },
    { title: 'Open LLM Leaderboard', url: 'https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard' },
  ],
});

window.LESSONS.push({
  id: 'perplexity',
  step: 10,
  title: 'Perplexity: how surprised the model is',
  summary: 'A base model reads a held-out text it never trained on: its average loss of 1.386 per token becomes a perplexity of 4, as unsure as picking among 4 equal choices.',
  nodes: [
    { id: 'text', label: 'Held-out text', sub: 'never seen in training', kind: 'data', icon: 'file', x: 130, y: 200, w: 210 },
    { id: 'model', label: 'Model A', sub: 'base model', kind: 'model', icon: 'brain', x: 400, y: 200, w: 170 },
    { id: 'probs', label: 'p(true next token)', sub: '0.5 · 0.5 · 0.125 · 0.125', kind: 'data', icon: 'scatter', x: 730, y: 90, w: 270 },
    { id: 'loss', label: 'Average loss', sub: '?', kind: 'metric', icon: 'sum', x: 760, y: 260, w: 210, appear: 1 },
    { id: 'ppl', label: 'Perplexity', sub: '?', kind: 'metric', icon: 'gauge', x: 760, y: 430, w: 210, appear: 2 },
    { id: 'modelb', label: 'Model B', sub: 'base model', kind: 'model', icon: 'brain', x: 400, y: 410, w: 170, appear: 4 },
    { id: 'note', label: 'Not a chat score', sub: 'says nothing on helpfulness', kind: 'note', x: 130, y: 440, w: 200, appear: 5 },
  ],
  edges: [
    { id: 't-m', from: 'text', to: 'model', label: 'read' },
    { id: 'm-p', from: 'model', to: 'probs', label: 'guesses' },
    { id: 'p-l', from: 'probs', to: 'loss', label: '−ln, average', appear: 1 },
    { id: 'l-p', from: 'loss', to: 'ppl', label: 'e^loss', appear: 2 },
    { id: 't-b', from: 'text', to: 'modelb', label: 'same text', appear: 4 },
    { id: 'b-p', from: 'modelb', to: 'ppl', label: 'loss 1.792', appear: 4 },
  ],
  steps: [
    {
      title: 'Score every guess on unseen text',
      text: [
        'Give a base model a text it never trained on and check, at each position, what probability it gave the token that really came next.',
        'Here four positions get 0.5, 0.5, 0.125 and 0.125. A low probability means the model was caught off guard: high <b>surprise</b>.',
      ],
      focus: ['text', 'model', 'probs', 't-m', 'm-p'],
      flows: [
        { edge: 't-m', label: '4 tokens' },
        { edge: 'm-p', label: 'p = 0.5, 0.125…', tone: 'info', delay: 1.2 },
      ],
      metrics: [{ label: 'Positions', value: '4', tone: 'info' }, { label: 'Lowest p', value: '0.125', tone: 'warn' }],
    },
    {
      title: 'Turn guesses into one loss',
      text: [
        'Each position\'s loss is −ln p, as in pre-training: 0.693, 0.693, 2.079 and 2.079. They add up to 5.545.',
        'Divided by 4 positions, that is an <b>average loss</b> (cross-entropy) of 1.386 per token.',
      ],
      focus: ['probs', 'loss', 'p-l'],
      flows: [{ edge: 'p-l', label: '5.545 / 4', tone: 'info' }],
      subs: { loss: '1.386 per token' },
      metrics: [{ label: 'Sum of losses', value: '5.545', tone: 'info' }, { label: 'Average', value: '1.386', tone: 'info' }],
    },
    {
      title: 'Undo the log',
      text: [
        'Raise e to the power of the average loss: <code>e^1.386 = 4.0</code>. That number is the <b>perplexity</b>.',
        'Same information as the loss, on a scale people can picture.',
      ],
      focus: ['loss', 'ppl', 'l-p'],
      flows: [{ edge: 'l-p', label: 'e^1.386', tone: 'good' }],
      subs: { ppl: '4.0' },
      states: { ppl: 'good' },
      metrics: [{ label: 'Average loss', value: '1.386', tone: 'info' }, { label: 'Perplexity', value: '4.0', tone: 'good' }],
    },
    {
      title: 'What "4" means',
      text: [
        'Perplexity 4 means the model is, on average, as unsure as if it were choosing among 4 equally likely tokens.',
        'Think of it as the model\'s <b>branching factor</b>. A perfect model scores 1; a model guessing at random over 32,000 tokens scores 32,000. Lower is better.',
      ],
      focus: ['ppl', 'probs'],
      subs: { ppl: '4.0: like 4 equal choices' },
      states: { ppl: 'pulse' },
      metrics: [{ label: 'Perfect', value: '1', tone: 'good' }, { label: 'This model', value: '4.0', tone: 'good' }, { label: 'Random guess', value: '32,000', tone: 'bad' }],
      takeaway: 'Perplexity = e^(average loss): the number of equal choices the model feels it has.',
    },
    {
      title: 'Compare models on the same text',
      text: [
        'Model B reads the same text and averages a loss of 1.792: perplexity <code>e^1.792 = 6.0</code>. Model A predicts this text better.',
        'The comparison is fair only with the same text and the <b>same tokenizer</b>: a tokenizer with longer tokens has fewer, harder guesses.',
      ],
      focus: ['text', 'modelb', 'ppl', 't-b', 'b-p'],
      flows: [
        { edge: 't-b', label: 'same 4 tokens' },
        { edge: 'b-p', label: '6.0', tone: 'warn', delay: 1.2 },
      ],
      subs: { ppl: 'A: 4.0 · B: 6.0' },
      states: { ppl: 'good', modelb: 'warn' },
      metrics: [{ label: 'Model A', value: '4.0', tone: 'good' }, { label: 'Model B', value: '6.0', tone: 'warn' }],
    },
    {
      title: 'What it cannot tell you',
      text: [
        'Perplexity measures how well a model predicts text. It does not measure whether chat answers are helpful, true or safe.',
        'After alignment, a chat model often has <em>higher</em> perplexity on web text yet is far more useful. Use it for <b>base models</b>; judge chat models with other tests.',
      ],
      focus: ['note', 'ppl'],
      states: { note: 'warn' },
      metrics: [{ label: 'Good for', value: 'base models', tone: 'good' }, { label: 'Not for', value: 'chat quality', tone: 'bad' }],
      takeaway: 'Lower perplexity = better next-token prediction, not a better assistant.',
    },
  ],
  quiz: [
    {
      q: 'On the same held-out text with the same tokenizer, model X has perplexity 8 and model Y has perplexity 5. What can you say?',
      options: [
        'X is better: a higher number means more knowledge',
        'Y predicts this text better',
        'Y will be the more helpful chatbot',
        'Nothing: perplexities are never comparable',
      ],
      answer: 1,
      why: 'Lower perplexity means less surprise at the true next tokens. It says nothing direct about chat helpfulness.',
    },
    {
      q: 'A model\'s average loss on a text is ln 2 ≈ 0.693. What is its perplexity?',
      options: ['0.693', '2', '1.386', '0.5'],
      answer: 1,
      why: 'Perplexity is e to the average loss, and e^(ln 2) = 2: as unsure as a coin flip between two tokens.',
    },
  ],
  readMore: [
    { title: 'LLM evaluation guidebook', url: 'https://huggingface.co/spaces/OpenEvals/evaluation-guidebook' },
    { title: 'Language Model Evaluation Harness', url: 'https://github.com/EleutherAI/lm-evaluation-harness' },
  ],
});

window.LESSONS.push({
  id: 'arena-elo',
  step: 10,
  title: 'Arena: people vote, ratings follow',
  summary: 'Ana compares two anonymous answers and picks the underdog: Model B (1,200) beats Model A (1,250), and both ratings move by 18 points.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'asks, reads, votes', kind: 'user', icon: 'user', x: 100, y: 270, w: 160 },
    { id: 'arena', label: 'Arena', sub: 'hides the names', kind: 'service', icon: 'scale', x: 420, y: 270, w: 180 },
    { id: 'a', label: 'Model A', sub: 'rating 1,250', kind: 'model', icon: 'sparkles', x: 690, y: 100, w: 220 },
    { id: 'b', label: 'Model B', sub: 'rating 1,200', kind: 'model', icon: 'sparkles', x: 690, y: 440, w: 220 },
    { id: 'board', label: 'Leaderboard', sub: 'A 1,250 · B 1,200', kind: 'metric', icon: 'rank', x: 840, y: 270, w: 190, appear: 2 },
  ],
  edges: [
    { id: 'n-r', from: 'ana', to: 'arena', both: true },
    { id: 'r-a', from: 'arena', to: 'a', both: true },
    { id: 'r-b', from: 'arena', to: 'b', both: true },
    { id: 'r-d', from: 'arena', to: 'board', label: 'vote', appear: 2 },
  ],
  steps: [
    {
      title: 'Same prompt, two hidden models',
      text: [
        'Ana types a prompt into the Arena. It sends it to two models picked at random and hides which is which.',
        'This <b>blind comparison</b> stops brand names from swaying the vote.',
      ],
      focus: ['ana', 'arena', 'a', 'b', 'n-r', 'r-a', 'r-b'],
      flows: [
        { edge: 'n-r', label: 'prompt' },
        { edge: 'r-a', label: 'prompt', delay: 1.0 },
        { edge: 'r-b', label: 'prompt', delay: 1.0 },
      ],
      subs: { a: 'shown as "Assistant 1"', b: 'shown as "Assistant 2"' },
      metrics: [{ label: 'Names shown', value: 'none', tone: 'info' }],
    },
    {
      title: 'Ana picks the better answer',
      text: [
        'Both answers appear side by side. Ana thinks Assistant 2 is better and clicks it.',
        'One <b>pairwise vote</b> says only "this one beat that one", which is easy for any person to judge.',
      ],
      focus: ['ana', 'arena', 'a', 'b', 'n-r', 'r-a', 'r-b'],
      flows: [
        { edge: 'r-a', label: 'answer 1', reverse: true },
        { edge: 'r-b', label: 'answer 2', reverse: true },
        { edge: 'n-r', label: '2 is better', tone: 'good', delay: 1.4 },
      ],
      states: { b: 'good' },
      callout: { node: 'ana', text: 'Answer 2 is clearer. Vote: 2', below: true },
    },
    {
      title: 'Ratings predicted the opposite',
      text: [
        'Unmasked: Assistant 2 was Model B, rated 1,200, against Model A at 1,250 (illustrative ratings). A 50-point gap meant A was expected to win 57% of the time.',
        'That forecast is the <b>expected score</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> for A, 0.43 for B.',
      ],
      focus: ['a', 'b', 'board'],
      subs: { a: 'rating 1,250', b: 'rating 1,200' },
      states: { a: 'pulse' },
      metrics: [{ label: 'A expected', value: '57%', tone: 'info' }, { label: 'B expected', value: '43%', tone: 'info' }],
    },
    {
      title: 'The vote moves both ratings',
      text: [
        'An <b>Elo rating</b> update moves each model by K × (result − expected). With K = 32: B gains 32 × (1 − 0.43) ≈ 18, A loses the same.',
        'Board: B 1,218, A 1,232 (K = 32 is illustrative). Today\'s Arena refits all votes at once with a Bradley–Terry model instead; same scale, same logic.',
      ],
      focus: ['arena', 'board', 'r-d'],
      flows: [{ edge: 'r-d', label: 'B wins', tone: 'good' }],
      subs: { board: 'A 1,232 · B 1,218', a: 'rating 1,232', b: 'rating 1,218' },
      states: { board: 'good', b: 'good', a: 'warn' },
      metrics: [{ label: 'Model B', value: '+18', tone: 'good' }, { label: 'Model A', value: '−18', tone: 'bad' }],
    },
    {
      title: 'Surprises count more',
      text: [
        'Had A won, as expected, it would gain only 32 × (1 − 0.57) ≈ 14. A result the ratings saw coming teaches them little.',
        'An <b>upset</b>, the lower-rated model winning, moves ratings more. Wins against strong models are worth more than wins against weak ones.',
      ],
      focus: ['a', 'b', 'board'],
      states: { b: 'good', board: 'pulse' },
      metrics: [{ label: 'Upset (B wins)', value: '±18', tone: 'warn' }, { label: 'Expected (A wins)', value: '±14', tone: 'info' }],
      takeaway: 'Rating change = K × (actual − expected): surprise drives the update.',
    },
    {
      title: 'Millions of votes, one ranking',
      text: [
        'Over millions of votes on real prompts, the ratings settle into a leaderboard that is hard to win by memorizing a test.',
        'Its weak spot is <b>style bias</b>: voters tend to prefer longer, confident, well-formatted answers, even when a short one is more correct. The Arena now offers a style-controlled ranking to correct for it.',
      ],
      focus: ['ana', 'arena', 'board', 'n-r', 'r-d'],
      flows: [
        { edge: 'n-r', label: 'vote', count: 3 },
        { edge: 'r-d', label: 'update', tone: 'good', count: 3, delay: 1.0 },
      ],
      states: { board: 'good' },
      metrics: [{ label: 'Prompts', value: 'real users', tone: 'good' }, { label: 'Watch for', value: 'style bias', tone: 'warn' }],
      takeaway: 'Arena ranks what people prefer, which is close to, but not the same as, what is correct.',
    },
  ],
  quiz: [
    {
      q: 'A model rated 1,400 beats a model rated 1,100. How much do their ratings move?',
      options: [
        'A lot, because the gap is big',
        'Very little, because the result was expected',
        'Not at all: only upsets change ratings',
        'Exactly K points each',
      ],
      answer: 1,
      why: 'With a 300-point gap the favourite was expected to win about 85% of the time, so K × (1 − 0.85) is a small change.',
    },
    {
      q: 'Why does the Arena hide model names until after the vote?',
      options: [
        'To save screen space',
        'So people judge the answers, not the brand',
        'Because the models have no names',
      ],
      answer: 1,
      why: 'Known names bias votes toward famous models; blind pairs make the vote measure the answer itself.',
    },
  ],
  readMore: [
    { title: 'Chatbot Arena', url: 'https://lmarena.ai/' },
    { title: 'LLM evaluation guidebook', url: 'https://huggingface.co/spaces/OpenEvals/evaluation-guidebook' },
  ],
});
