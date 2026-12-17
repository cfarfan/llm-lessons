// Step 1: Neural networks
window.LESSONS.push({
  id: 'neuron-weighted-sum',
  step: 1,
  title: 'One neuron: multiply, add, bend',
  summary: 'A toy neuron with 3 inputs and 4 numbers of its own: you can do every sum in your head, and see what a weight and a bias are.',
  nodes: [
    { id: 'i1', label: 'Input 1', sub: 'x₁ = 2', kind: 'data', icon: 'list', x: 110, y: 110, w: 160 },
    { id: 'i2', label: 'Input 2', sub: 'x₂ = 1', kind: 'data', icon: 'list', x: 110, y: 270, w: 160 },
    { id: 'i3', label: 'Input 3', sub: 'x₃ = 3', kind: 'data', icon: 'list', x: 110, y: 430, w: 160 },
    { id: 'sum', label: 'Weighted sum', sub: 'inputs × weights', kind: 'service', icon: 'sum', x: 410, y: 270, w: 200 },
    { id: 'relu', label: 'ReLU', sub: 'max(0, z)', kind: 'service', icon: 'trend', x: 650, y: 270, w: 140, appear: 3 },
    { id: 'out', label: 'Output', sub: '?', kind: 'metric', icon: 'gauge', x: 860, y: 270, w: 140, appear: 3 },
  ],
  edges: [
    { id: 'i1-s', from: 'i1', to: 'sum', label: '2' },
    { id: 'i2-s', from: 'i2', to: 'sum', label: '1' },
    { id: 'i3-s', from: 'i3', to: 'sum', label: '3' },
    { id: 's-r', from: 'sum', to: 'relu', appear: 3 },
    { id: 'r-o', from: 'relu', to: 'out', appear: 3 },
  ],
  steps: [
    {
      title: 'Three numbers come in',
      text: [
        'Every neural network, a 7B model included, is built from one tiny part: the <b>neuron</b>.',
        'This one receives three numbers: 2, 1 and 3. Its job is to turn them into one number.',
      ],
      focus: ['i1', 'i2', 'i3', 'sum', 'i1-s', 'i2-s', 'i3-s'],
      flows: [{ edge: 'i1-s', label: '2' }, { edge: 'i2-s', label: '1' }, { edge: 'i3-s', label: '3' }],
      metrics: [{ label: 'Inputs', value: '2, 1, 3', tone: 'info' }],
    },
    {
      title: 'Multiply each by its weight',
      text: [
        'Each input has a <b>weight</b> that says how much it counts: 0.5, −1 and 0.25. A negative weight pushes the result down.',
        '2 × 0.5 = 1, 1 × −1 = −1, 3 × 0.25 = 0.75.',
      ],
      focus: ['i1', 'i2', 'i3', 'sum', 'i1-s', 'i2-s', 'i3-s'],
      flows: [{ edge: 'i1-s', label: '1' }, { edge: 'i2-s', label: '−1', tone: 'bad' }, { edge: 'i3-s', label: '0.75' }],
      labels: { 'i1-s': '× 0.5', 'i2-s': '× −1', 'i3-s': '× 0.25' },
      subs: { sum: '1 − 1 + 0.75' },
      metrics: [{ label: 'Weights', value: '0.5, −1, 0.25', tone: 'info' }],
    },
    {
      title: 'Add them, plus a bias',
      text: [
        'Add the three products, then add one more number of the neuron\'s own, the <b>bias</b> (here 0.5). It shifts the result up or down whatever the inputs are.',
        '1 − 1 + 0.75 + 0.5 = 1.25.',
      ],
      focus: ['sum'],
      states: { sum: 'pulse' },
      subs: { sum: '1 − 1 + 0.75 + 0.5 = 1.25' },
      metrics: [{ label: 'Bias', value: '0.5', tone: 'info' }, { label: 'Sum', value: '1.25', tone: 'info' }],
    },
    {
      title: 'Bend: negatives become zero',
      text: [
        'Last, an <b>activation</b> bends the result. The most common one, ReLU, keeps positive numbers and turns negative ones into 0.',
        '1.25 is positive, so it passes. The neuron outputs 1.25: it "fires".',
      ],
      focus: ['sum', 'relu', 'out', 's-r', 'r-o'],
      flows: [{ edge: 's-r', label: '1.25' }, { edge: 'r-o', label: '1.25', tone: 'good', delay: 0.9 }],
      subs: { out: '1.25' },
      states: { out: 'good' },
      metrics: [{ label: 'Output', value: '1.25', tone: 'good' }],
      takeaway: 'A neuron: multiply, add, bend.',
    },
    {
      title: 'Other inputs: it stays silent',
      text: [
        'Now the inputs are 0, 3 and 1. 0 − 3 + 0.25 + 0.5 = −2.25. ReLU turns it into 0.',
        'The neuron stays <b>silent</b>: this pattern is not the one it looks for. A neuron is a tiny detector.',
      ],
      focus: ['i1', 'i2', 'i3', 'sum', 'relu', 'out', 'i1-s', 'i2-s', 'i3-s', 's-r', 'r-o'],
      flows: [{ edge: 'i2-s', label: '−3', tone: 'bad' }, { edge: 's-r', label: '−2.25', tone: 'bad', delay: 0.8 }, { edge: 'r-o', label: '0', delay: 1.6 }],
      subs: { i1: 'x₁ = 0', i2: 'x₂ = 3', i3: 'x₃ = 1', sum: '0 − 3 + 0.25 + 0.5 = −2.25', out: '0' },
      states: { out: 'bad' },
      metrics: [{ label: 'Sum', value: '−2.25', tone: 'bad' }, { label: 'Output', value: '0', tone: 'bad' }],
    },
    {
      title: 'Learning means changing the 4 numbers',
      text: [
        'This neuron owns 4 <b>parameters</b>: 3 weights and 1 bias. Change one and it detects something else: set weight 2 to 0 and the same inputs give 0.75.',
        'Training picks these numbers. A 7B model is 7 billion of them.',
      ],
      focus: ['i2', 'sum', 'relu', 'out', 'i2-s', 's-r', 'r-o'],
      flows: [{ edge: 'i2-s', label: '0' }, { edge: 's-r', label: '0.75', delay: 0.8 }, { edge: 'r-o', label: '0.75', tone: 'good', delay: 1.6 }],
      labels: { 'i2-s': '× 0' },
      subs: { sum: '0 + 0 + 0.25 + 0.5 = 0.75', out: '0.75' },
      states: { out: 'good', sum: 'pulse' },
      metrics: [{ label: 'This neuron', value: '4 parameters', tone: 'info' }, { label: 'A 7B model', value: '7 billion', tone: 'info' }],
      takeaway: 'Weights and biases are the parameters; training only changes them.',
    },
  ],
  quiz: [
    {
      q: 'A neuron has weights 1 and 2, bias −4, and ReLU. The inputs are 1 and 1. What does it output?',
      options: ['−1', '0', '3', '7'],
      answer: 1,
      why: '1 × 1 + 1 × 2 − 4 = −1. ReLU turns any negative sum into 0, so the neuron outputs 0.',
    },
    {
      q: 'What does the bias let a neuron do that the weights alone cannot?',
      options: ['Shift its output up or down even when every input is 0', 'Remember the previous input', 'Make its output always positive', 'Choose which inputs to read'],
      answer: 0,
      why: 'With all inputs at 0 the weighted sum is 0 whatever the weights are. The bias moves the threshold at which the neuron starts to fire.',
    },
  ],
  readMore: [
    { title: 'But what is a Neural Network?', url: 'https://www.youtube.com/watch?v=aircAruvnKk' },
  ],
});
