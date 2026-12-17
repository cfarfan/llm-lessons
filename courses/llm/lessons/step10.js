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
        'The lab\'s new model answers them and a script checks each answer. It scores 90%.',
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
