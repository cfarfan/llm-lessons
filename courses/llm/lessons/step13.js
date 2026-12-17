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
        'A <b>sparse autoencoder</b> is a small extra network trained to rewrite each vector as a sum of a few directions from a big dictionary, here 65,536 (illustrative; Anthropic\'s largest had 34 million), and rebuild it.',
        '"Sparse" means only a handful, about 50 here (real ones: a few hundred), are active for any one token.',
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
        'On "The capital of France is" it stays at 0 (numbers illustrative).',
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
        'Now add that feature\'s direction back into the activation, clamped at 10× its highest normal value, on every token. This is <b>steering</b>.',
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

window.LESSONS.push({
  id: 'images-as-patches',
  step: 13,
  title: 'Images become tokens too',
  summary: 'Ana sends a 224 × 224 photo: it becomes 196 patch tokens that the same transformer reads next to her question.',
  nodes: [
    { id: 'photo', label: 'Ana\'s photo', sub: '224 × 224 pixels', kind: 'data', tag: 'image', icon: 'eye', x: 130, y: 110, w: 210 },
    { id: 'q', label: 'Question', sub: '"Which city is this?"', kind: 'data', tag: 'text', icon: 'chat', x: 470, y: 110, w: 230 },
    { id: 'patches', label: 'Patches', sub: '14 × 14 = 196', kind: 'data', icon: 'table', x: 130, y: 300, w: 210, appear: 1 },
    { id: 'enc', label: 'Vision encoder', sub: 'a ViT, often CLIP', kind: 'model', icon: 'eye', x: 470, y: 300, w: 230, appear: 2 },
    { id: 'proj', label: 'Projector', sub: '→ 4,096 numbers each', kind: 'service', icon: 'merge', x: 470, y: 460, w: 230, appear: 3 },
    { id: 'llm', label: '7B model', sub: 'the same transformer', kind: 'model', icon: 'brain', x: 820, y: 300, w: 200 },
    { id: 'ans', label: 'Answer', sub: '" Paris"', kind: 'data', icon: 'answer', x: 820, y: 460, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'p-pa', from: 'photo', to: 'patches', label: 'cut 16 × 16', appear: 1 },
    { id: 'pa-e', from: 'patches', to: 'enc', label: '196 patches', appear: 2 },
    { id: 'e-pr', from: 'enc', to: 'proj', appear: 3 },
    { id: 'pr-l', from: 'proj', to: 'llm', appear: 3 },
    { id: 'q-l', from: 'q', to: 'llm', label: 'text tokens' },
    { id: 'l-a', from: 'llm', to: 'ans', appear: 4 },
  ],
  steps: [
    {
      title: 'A photo and a question',
      text: [
        'Ana sends a photo of a tall iron tower and asks: "Which city is this?" The 7B model only reads token vectors of 4,096 numbers.',
        'A model that takes images (or audio) as well as text is <b>multimodal</b>. The trick is to make the image look like tokens.',
      ],
      focus: ['photo', 'q', 'llm', 'q-l'],
      flows: [{ edge: 'q-l', label: 'Which city…' }],
      states: { photo: 'pulse' },
      metrics: [{ label: 'Image', value: '224 × 224 px', tone: 'info' }, { label: 'Model reads', value: 'tokens only', tone: 'warn' }],
    },
    {
      title: 'Cut the image into squares',
      text: [
        'Slice the photo into squares of 16 × 16 pixels. 224 ÷ 16 = 14, so you get a 14 × 14 grid: 196 squares.',
        'Each square is a <b>patch</b>: 16 × 16 pixels × 3 colours = 768 numbers. Patches play the role words play in text.',
      ],
      focus: ['photo', 'patches', 'p-pa'],
      flows: [{ edge: 'p-pa', label: '196 patches' }],
      metrics: [{ label: 'Grid', value: '14 × 14', tone: 'info' }, { label: 'Patches', value: '196', tone: 'good' }, { label: 'Numbers each', value: '768', tone: 'info' }],
    },
    {
      title: 'Turn each patch into a vector',
      text: [
        'A <b>vision encoder</b>, a transformer for images (ViT), reads all 196 patches and gives each a vector that knows about its neighbours.',
        'It is often trained with CLIP, matching millions of images to their captions, so its vectors already carry meaning like "iron tower".',
      ],
      focus: ['patches', 'enc', 'pa-e'],
      flows: [{ edge: 'pa-e', label: '196 × 768' }],
      states: { enc: 'pulse' },
      subs: { patches: '196 patch vectors' },
    },
    {
      title: 'Make them the size of word vectors',
      text: [
        'A small <b>projector</b> maps each patch vector to 4,096 numbers, exactly the size of the 7B model\'s word embeddings.',
        'To the language model, these 196 vectors now look like 196 more tokens.',
      ],
      focus: ['enc', 'proj', 'llm', 'e-pr', 'pr-l'],
      flows: [
        { edge: 'e-pr', label: '196 vectors' },
        { edge: 'pr-l', label: '196 × 4,096', tone: 'info', delay: 1.0 },
      ],
      metrics: [{ label: 'Image tokens', value: '196', tone: 'good' }, { label: 'Size each', value: '4,096', tone: 'info' }],
    },
    {
      title: 'One sequence, one transformer',
      text: [
        'The 196 image tokens and the question\'s text tokens form <b>one sequence</b>. Attention lets "city" look at the tower\'s patches, and the model writes " Paris".',
        'More on vision-language models: <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm">multimodal models in the FDE course</a>.',
      ],
      focus: ['proj', 'q', 'llm', 'ans', 'pr-l', 'q-l', 'l-a'],
      flows: [
        { edge: 'pr-l', label: 'image', tone: 'info' },
        { edge: 'q-l', label: 'text' },
        { edge: 'l-a', label: ' Paris', tone: 'good', delay: 1.4 },
      ],
      states: { ans: 'good' },
      metrics: [{ label: 'Sequence', value: '196 image + text', tone: 'info' }, { label: 'Answer', value: '" Paris"', tone: 'good' }],
      takeaway: 'Cut, encode, project: an image becomes tokens the same transformer can read.',
    },
  ],
  quiz: [
    {
      q: 'A model cuts images into 16 × 16 patches. How many image tokens does a 336 × 336 picture become?',
      options: ['196', '441', '576', '21'],
      answer: 1,
      why: '336 ÷ 16 = 21 patches per side, and 21 × 21 = 441 image tokens.',
    },
    {
      q: 'Why is the projector needed between the vision encoder and the language model?',
      options: [
        'To compress the image into one token',
        'To turn each patch vector into the size and space the language model\'s token vectors use',
        'To translate the image into English words',
      ],
      answer: 1,
      why: 'The language model only accepts vectors shaped like its own embeddings (4,096 numbers here); the projector learns that mapping.',
    },
  ],
  readMore: [
    { title: 'Large Multimodal Models', url: 'https://huyenchip.com/2023/10/10/multimodal.html' },
    { title: 'CLIP', url: 'https://openai.com/research/clip' },
  ],
});
