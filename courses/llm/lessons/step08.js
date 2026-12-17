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
