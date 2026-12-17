// Step 8: Alignment
window.LESSONS.push({
  id: 'reward-model-rlhf',
  step: 8,
  title: 'RLHF: a reward model learns your taste',
  summary: 'Ben ranks two answers, a reward model learns to score them 0.8 and 0.3, and reinforcement learning pushes the chat model toward high scores on a leash to its old self.',
  nodes: [
    { id: 'pol', label: 'Chat model', sub: 'after SFT', kind: 'model', icon: 'sparkles', x: 130, y: 290, w: 200 },
    { id: 'a', label: 'Answer A', sub: 'clear analogy', kind: 'data', icon: 'answer', x: 470, y: 75, w: 200 },
    { id: 'b', label: 'Answer B', sub: 'dense jargon', kind: 'data', icon: 'answer', x: 470, y: 215, w: 200 },
    { id: 'ben', label: 'Ben', sub: 'compares', kind: 'human', icon: 'vote', x: 820, y: 145, w: 190, appear: 1 },
    { id: 'rm', label: 'Reward model', sub: 'one score per answer', kind: 'model', icon: 'gauge', x: 820, y: 420, w: 210, appear: 2 },
    { id: 'ref', label: 'Frozen copy', sub: 'the SFT model', kind: 'model', icon: 'lock', x: 130, y: 460, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'p-a', from: 'pol', to: 'a' },
    { id: 'p-b', from: 'pol', to: 'b' },
    { id: 'a-n', from: 'a', to: 'ben', appear: 1 },
    { id: 'b-n', from: 'b', to: 'ben', appear: 1 },
    { id: 'n-r', from: 'ben', to: 'rm', label: 'A > B', appear: 2 },
    { id: 'r-p', from: 'rm', to: 'pol', label: 'reward', appear: 3 },
    { id: 'f-p', from: 'ref', to: 'pol', label: 'KL leash', dashed: true, appear: 4 },
  ],
  steps: [
    {
      title: 'Comparing is easier than writing',
      text: [
        'Ana asks: "Explain a black hole to a 10-year-old." The fine-tuned model writes two answers. Writing the perfect answer is hard; saying which of two is better is quick.',
        'That choice is a <b>preference</b>.',
      ],
      focus: ['pol', 'a', 'b', 'p-a', 'p-b'],
      flows: [{ edge: 'p-a', label: 'answer A' }, { edge: 'p-b', label: 'answer B', delay: 0.4 }],
      callout: { node: 'b', text: 'A: "a drain so strong even light falls in" · B: "escape velocity exceeds c"', below: true },
    },
    {
      title: 'Ben picks the better one',
      text: [
        'Ben reads both and marks A as better than B. One prompt with a chosen and a rejected answer is a <b>preference pair</b>.',
        'Labelers produce tens of thousands of them.',
      ],
      focus: ['a', 'b', 'ben', 'a-n', 'b-n'],
      flows: [{ edge: 'a-n', label: 'A', tone: 'good' }, { edge: 'b-n', label: 'B', tone: 'bad', delay: 0.4 }],
      states: { a: 'good', b: 'bad' },
      subs: { ben: 'A > B' },
    },
    {
      title: 'A reward model learns to score',
      text: [
        'A <b>reward model</b>, a language model with a single number as output, is trained on the pairs so the chosen answer scores higher than the rejected one.',
        'After training it gives A 0.8 and B 0.3, and it can score answers Ben never saw.',
      ],
      focus: ['ben', 'rm', 'n-r'],
      flows: [{ edge: 'n-r', label: 'pairs', count: 3 }],
      subs: { rm: 'A 0.8 · B 0.3' },
      states: { rm: 'good' },
      metrics: [{ label: 'Score A', value: '0.8', tone: 'good' }, { label: 'Score B', value: '0.3', tone: 'bad' }],
    },
    {
      title: 'Reinforcement learning chases the score',
      text: [
        'Now the chat model answers thousands of new prompts. The reward model scores each answer, and <b>PPO</b>, a reinforcement learning method, nudges the model toward what scored high.',
        'No human in this loop: millions of scores, in hours.',
      ],
      focus: ['pol', 'a', 'rm', 'p-a', 'r-p'],
      flows: [{ edge: 'p-a', label: 'new answer' }, { edge: 'r-p', label: '+0.8', tone: 'good', delay: 1.0 }],
      states: { pol: 'pulse' },
      metrics: [{ label: 'Human scores needed', value: '0', tone: 'good' }],
    },
    {
      title: 'Keep it on a leash',
      text: [
        'Chasing the score alone, the model finds tricks the reward model overrates, such as long, flattering answers. To stop it, each step also pays a <b>KL penalty</b> for drifting from a frozen copy of the SFT model.',
      ],
      focus: ['pol', 'ref', 'rm', 'r-p', 'f-p'],
      flows: [{ edge: 'r-p', label: 'reward', tone: 'good' }, { edge: 'f-p', label: 'stay close', tone: 'warn', delay: 0.8 }],
      states: { ref: 'good', pol: 'good' },
      takeaway: 'RLHF: people rank, a reward model learns the ranking, RL maximizes it on a KL leash.',
    },
  ],
  quiz: [
    {
      q: 'Why train a reward model instead of having labelers score every answer during RL?',
      options: [
        'Labelers cannot compare answers',
        'RL needs millions of scores, far more than people can give in time',
        'The reward model is always more accurate than people',
      ],
      answer: 1,
      why: 'The reward model distills thousands of human comparisons into a scorer that runs as often as RL needs.',
    },
    {
      q: 'A team drops the KL penalty to speed up training. Rewards climb, but answers become long and gushing. What is this?',
      options: ['Catastrophic forgetting', 'Reward hacking: exploiting flaws in the reward model', 'Overfitting the tokenizer'],
      answer: 1,
      why: 'The reward model is an imperfect copy of human taste. Without a leash to the original model, RL drifts toward whatever fools it.',
    },
  ],
  readMore: [
    { title: 'Illustrating RLHF', url: 'https://huggingface.co/blog/rlhf' },
    { title: 'LLM Training: RLHF and Its Alternatives', url: 'https://magazine.sebastianraschka.com/p/llm-training-rlhf-and-its-alternatives' },
  ],
});

window.LESSONS.push({
  id: 'dpo',
  step: 8,
  title: 'DPO: learn from pairs directly',
  summary: 'With the same pair Ben ranked, DPO skips the reward model: it raises the chosen answer\'s probability and lowers the rejected one\'s, measured against a frozen copy.',
  nodes: [
    { id: 'pair', label: 'Preference pair', sub: 'A chosen · B rejected', kind: 'data', icon: 'vote', x: 130, y: 265, w: 210 },
    { id: 'pol', label: 'Chat model', sub: 'being trained', kind: 'model', icon: 'sparkles', x: 470, y: 100, w: 200 },
    { id: 'ref', label: 'Reference', sub: 'frozen SFT copy', kind: 'model', icon: 'lock', x: 470, y: 430, w: 200, appear: 1 },
    { id: 'a', label: 'Chosen A', sub: 'log p ?', kind: 'metric', icon: 'check', x: 820, y: 100, w: 200 },
    { id: 'b', label: 'Rejected B', sub: 'log p ?', kind: 'metric', icon: 'cross', x: 820, y: 430, w: 200 },
    { id: 'rm', label: 'Reward model', sub: 'not needed', kind: 'model', icon: 'gauge', x: 820, y: 265, w: 200, hide: 1 },
  ],
  edges: [
    { id: 'p-m', from: 'pair', to: 'pol' },
    { id: 'p-r', from: 'pair', to: 'ref', appear: 1 },
    { id: 'm-a', from: 'pol', to: 'a', label: 'raise' },
    { id: 'm-b', from: 'pol', to: 'b', label: 'lower', appear: 2 },
    { id: 'r-a', from: 'ref', to: 'a', dashed: true, appear: 1 },
    { id: 'r-b', from: 'ref', to: 'b', dashed: true, appear: 1 },
  ],
  steps: [
    {
      title: 'Skip the middleman',
      text: [
        'RLHF trains a reward model, then runs reinforcement learning against it. <b>DPO</b> (Direct Preference Optimization) reaches the same goal from the preference pairs alone, with an ordinary training loss.',
      ],
      focus: ['pair', 'pol', 'rm', 'p-m'],
      flows: [{ edge: 'p-m', label: 'pairs' }],
      states: { rm: 'bad' },
      metrics: [{ label: 'Reward model', value: 'none', tone: 'good' }, { label: 'RL loop', value: 'none', tone: 'good' }],
    },
    {
      title: 'A frozen copy scores the starting point',
      text: [
        'Take Ben\'s pair again: A chosen, B rejected. A frozen <b>reference model</b>, the SFT model, gives each full answer a log-probability: A −40, B −38.',
        'Before DPO, the model even slightly prefers B.',
      ],
      focus: ['pair', 'ref', 'a', 'b', 'p-r', 'r-a', 'r-b'],
      flows: [{ edge: 'p-r', label: 'A, B' }, { edge: 'r-a', label: '−40', delay: 1.0 }, { edge: 'r-b', label: '−38', delay: 1.2 }],
      subs: { a: 'ref log p −40', b: 'ref log p −38' },
      states: { b: 'warn' },
    },
    {
      title: 'Push the pair apart',
      text: [
        'Each training step <b>raises</b> the chosen answer\'s log-probability and lowers the rejected one\'s, both counted relative to the reference.',
        'After training: A −36 (+4 vs reference), B −45 (−7).',
      ],
      focus: ['pol', 'a', 'b', 'm-a', 'm-b'],
      flows: [{ edge: 'm-a', label: '+4', tone: 'good' }, { edge: 'm-b', label: '−7', tone: 'bad', delay: 0.4 }],
      subs: { a: '−40 → −36 (+4)', b: '−38 → −45 (−7)' },
      states: { a: 'good', b: 'bad' },
      metrics: [{ label: 'A vs ref', value: '+4', tone: 'good' }, { label: 'B vs ref', value: '−7', tone: 'bad' }],
    },
    {
      title: 'The loss, with β as the leash',
      text: [
        'DPO multiplies each change by <b>β</b> (here 0.1): A +0.4, B −0.7, a margin of 1.1. The loss is −ln σ(margin): 0.69 at the start (margin 0), ≈ 0.29 now.',
        'A small β keeps the model close to the reference, the job RLHF\'s KL penalty did.',
      ],
      focus: ['pair', 'pol', 'ref', 'a', 'b'],
      callout: { node: 'pair', text: '0.1 × (+4) − 0.1 × (−7) = 1.1 → −ln σ(1.1) ≈ 0.29', below: true },
      states: { a: 'good', b: 'bad' },
      metrics: [{ label: 'Margin', value: '1.1', tone: 'good' }, { label: 'Loss', value: '0.69 → 0.29', tone: 'good' }],
    },
    {
      title: 'Simpler, so widely used',
      text: [
        'One model to train and one frozen copy, no reward model, no sampling during training. It learns from a fixed set of pairs, which makes it <b>offline</b>: cheap and stable, though it cannot explore new answers the way RL can.',
      ],
      focus: ['pair', 'pol', 'ref', 'p-m', 'p-r', 'm-a', 'm-b'],
      flows: [{ edge: 'p-m', label: 'pairs' }, { edge: 'm-a', label: 'raise', tone: 'good', delay: 0.8 }, { edge: 'm-b', label: 'lower', tone: 'bad', delay: 1.0 }],
      states: { pol: 'good' },
      takeaway: 'DPO turns preference pairs straight into a loss: chosen up, rejected down, relative to a frozen copy.',
    },
  ],
  quiz: [
    {
      q: 'What does DPO remove compared with RLHF?',
      options: [
        'The human preference pairs',
        'The separate reward model and the RL sampling loop',
        'The pre-trained model',
      ],
      answer: 1,
      why: 'DPO still needs preference pairs, but it turns them directly into a loss on the chat model, with only a frozen reference copy alongside.',
    },
    {
      q: 'With β = 0.1, training moves the chosen answer +2 and the rejected one −3 (log-probability vs the reference). What is the margin?',
      options: ['0.1', '0.5', '5', '−0.1'],
      answer: 1,
      why: '0.1 × (+2) − 0.1 × (−3) = 0.2 + 0.3 = 0.5. The loss −ln σ(margin) falls as the margin grows.',
    },
  ],
  readMore: [
    { title: 'Direct Preference Optimization', url: 'https://arxiv.org/abs/2305.18290' },
    { title: 'LLM Training: RLHF and Its Alternatives', url: 'https://magazine.sebastianraschka.com/p/llm-training-rlhf-and-its-alternatives' },
  ],
});
