// Step 13: Look inside
window.LESSONS.push({
  id: 'interpretability-features',
  step: 13,
  title: 'Finding ideas inside the model',
  summary: 'A sparse autoencoder splits one layer\'s 4,096 numbers into readable features; one lights up for the Golden Gate Bridge, and turning it up makes the model talk about little else.',
  nodes: [
    { id: 'text', label: 'Input text', sub: '"fog rolled over the bridge"', kind: 'data', icon: 'file', x: 130, y: 100, w: 220 },
    { id: 'act', label: 'Layer activation', sub: '4,096 numbers per token', kind: 'data', icon: 'vectors', x: 480, y: 100, w: 220 },
    { id: 'sae', label: 'Sparse autoencoder', sub: '65,536 possible features', kind: 'tool', icon: 'filter', x: 820, y: 100, w: 220, appear: 1 },
    { id: 'feat', label: 'Golden Gate feature', sub: 'fires on the bridge', kind: 'metric', icon: 'bulb', x: 820, y: 300, w: 220, appear: 2 },
    { id: 'out', label: 'Reply', sub: '…', kind: 'data', icon: 'answer', x: 480, y: 440, w: 300, appear: 3 },
  ],
  edges: [
    { id: 't-a', from: 'text', to: 'act', label: 'layer 16' },
    { id: 'a-s', from: 'act', to: 'sae', label: 'split', appear: 1 },
    { id: 's-f', from: 'sae', to: 'feat', label: 'one feature', appear: 2 },
    { id: 'f-a', from: 'feat', to: 'act', label: 'turn up', bend: 30, appear: 3 },
    { id: 'a-o', from: 'act', to: 'out', label: 'next tokens', appear: 3 },
  ],
  steps: [
    {
      title: 'The numbers are a jumble',
      text: [
        'Inside the 7B model, at say layer 16, each token is a vector of 4,096 numbers. We would like to read off what the model is "thinking".',
        'But single numbers don\'t map to single ideas: each one reacts to many unrelated things. Researchers call that <b>polysemantic</b>.',
      ],
      focus: ['text', 'act', 't-a'],
      flows: [{ edge: 't-a', label: 'bridge' }],
      states: { act: 'warn' },
      metrics: [{ label: 'Numbers', value: '4,096', tone: 'info' }, { label: 'Ideas per number', value: 'many', tone: 'warn' }],
    },
    {
      title: 'Split the vector into features',
      text: [
        'A <b>sparse autoencoder</b> is a small extra network trained to rewrite each vector as a sum of a few directions from a big dictionary, here 65,536, and rebuild it.',
        '"Sparse" means only a handful, about 50 here, are active for any one token.',
      ],
      focus: ['act', 'sae', 'a-s'],
      flows: [{ edge: 'a-s', label: '4,096 numbers' }],
      states: { sae: 'pulse' },
      metrics: [{ label: 'Dictionary', value: '65,536', tone: 'info' }, { label: 'Active per token', value: '≈ 50', tone: 'good' }],
    },
    {
      title: 'One feature, one idea',
      text: [
        'Many entries turn out to mean one thing. In Anthropic\'s 2024 study of Claude 3 Sonnet, one <b>feature</b> fired on the Golden Gate Bridge: its name, descriptions of it, "the red bridge in San Francisco".',
        'On "The capital of France is" it stays at 0.',
      ],
      focus: ['sae', 'feat', 's-f'],
      flows: [{ edge: 's-f', label: '0.9', tone: 'good' }],
      subs: { feat: 'bridge text: 0.9 · Paris: 0' },
      states: { feat: 'good' },
      metrics: [{ label: 'Bridge text', value: '0.9', tone: 'good' }, { label: 'Other text', value: '0', tone: 'info' }],
      takeaway: 'Features turn 4,096 tangled numbers into ideas you can name.',
    },
    {
      title: 'Turn it up and the model changes',
      text: [
        'Now add that feature\'s direction back into the activation at 10× its usual strength, on every token. This is <b>steering</b>.',
        'Asked "What is your physical form?", the steered model answered that it was the Golden Gate Bridge.',
      ],
      focus: ['text', 'feat', 'act', 'out', 't-a', 'f-a', 'a-o'],
      flows: [
        { edge: 't-a', label: 'question' },
        { edge: 'f-a', label: '× 10', tone: 'warn', delay: 0.4 },
        { edge: 'a-o', label: 'bridge talk', tone: 'warn', delay: 1.6 },
      ],
      subs: { text: '"What is your physical form?"', out: '"I am the Golden Gate Bridge…"' },
      states: { out: 'warn', feat: 'pulse' },
      metrics: [{ label: 'Feature strength', value: '× 10', tone: 'warn' }],
    },
    {
      title: 'Why look inside',
      text: [
        'Reading features shows which ideas are active, for example ones linked to deception or unsafe code, and steering tests whether they cause behaviour.',
        'This field is <b>interpretability</b>. It is young: today\'s dictionaries explain only part of what a model does.',
      ],
      focus: ['act', 'sae', 'feat', 'out', 'a-s', 's-f'],
      flows: [
        { edge: 'a-s', label: 'read', tone: 'info' },
        { edge: 's-f', label: 'name', tone: 'good', delay: 1.0 },
      ],
      states: { feat: 'good', sae: 'good' },
      metrics: [{ label: 'Read', value: 'which ideas', tone: 'good' }, { label: 'Steer', value: 'test cause', tone: 'good' }],
      takeaway: 'Features let us read ideas in the model and test them by turning them up or down.',
    },
  ],
  quiz: [
    {
      q: 'Why do researchers use a sparse autoencoder instead of reading the 4,096 numbers directly?',
      options: [
        'The numbers are encrypted',
        'Each number mixes many ideas; the autoencoder finds directions that each match one idea',
        'It makes the model run faster',
        'It removes the need for training',
      ],
      answer: 1,
      why: 'Single neurons are polysemantic. Rewriting the vector as a few dictionary features gives units that each fire for one recognisable concept.',
    },
    {
      q: 'A team finds a "French language" feature and turns it up. What do they expect?',
      options: [
        'Nothing: features only describe, they don\'t change behaviour',
        'The model drifts toward writing French or about France',
        'The model forgets English permanently',
      ],
      answer: 1,
      why: 'Adding a feature\'s direction to the activations pushes the model toward that idea while steering is on; the weights themselves are unchanged.',
    },
  ],
  readMore: [
    { title: 'Intuitive Explanation of SAEs', url: 'https://adamkarvonen.github.io/machine_learning/2024/06/11/sae-intuitions.html' },
  ],
});
