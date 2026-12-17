// Step 7: Fine-tuning
window.LESSONS.push({
  id: 'sft-loss-on-answers',
  step: 7,
  title: 'Fine-tuning grades only the answer',
  summary: 'Supervised fine-tuning uses the same next-token loss as pre-training, but on a templated chat the 12 prompt tokens are masked, so only the 8 answer tokens are graded.',
  nodes: [
    { id: 'ex', label: 'One chat example', sub: '20 tokens', kind: 'data', icon: 'chat', x: 130, y: 265, w: 200 },
    { id: 'prompt', label: 'Prompt tokens', sub: 'template + question', kind: 'data', icon: 'user', x: 480, y: 100, w: 220, appear: 1 },
    { id: 'ans', label: 'Answer tokens', sub: 'answer + end token', kind: 'data', icon: 'answer', x: 480, y: 430, w: 220, appear: 1 },
    { id: 'loss', label: 'Loss', sub: 'next-token, −ln p', kind: 'metric', icon: 'gauge', x: 820, y: 265, w: 200 },
  ],
  edges: [
    { id: 'e-l', from: 'ex', to: 'loss', label: 'all 20', hide: 1 },
    { id: 'e-p', from: 'ex', to: 'prompt', label: '12', appear: 1 },
    { id: 'e-a', from: 'ex', to: 'ans', label: '8', appear: 1 },
    { id: 'p-l', from: 'prompt', to: 'loss', label: 'masked', dashed: true, appear: 2 },
    { id: 'a-l', from: 'ans', to: 'loss', label: 'graded', appear: 3 },
  ],
  steps: [
    {
      title: 'Same loss, new data',
      text: [
        '<b>Supervised fine-tuning</b> (SFT) trains the pre-trained model on chat examples like the ones from the last step. The objective is unchanged: predict each next token, loss −ln p.',
        'One example: Ana\'s question and its answer in the chat template, 20 tokens.',
      ],
      focus: ['ex', 'loss', 'e-l'],
      flows: [{ edge: 'e-l', label: '20 tokens' }],
      metrics: [{ label: 'Tokens', value: '20', tone: 'info' }, { label: 'Objective', value: 'next token', tone: 'info' }],
    },
    {
      title: 'Two kinds of tokens',
      text: [
        '12 tokens are the prompt: special tokens plus "What is the capital of France?". 8 are the <b>assistant tokens</b>: "The capital of France is Paris." plus the end-of-turn token.',
        'Only one of these is what the model should learn to write.',
      ],
      focus: ['ex', 'prompt', 'ans', 'e-p', 'e-a'],
      flows: [{ edge: 'e-p', label: '12 prompt' }, { edge: 'e-a', label: '8 answer', tone: 'good', delay: 0.4 }],
      metrics: [{ label: 'Prompt', value: '12', tone: 'info' }, { label: 'Answer', value: '8', tone: 'good' }],
    },
    {
      title: 'Mask the prompt',
      text: [
        'The prompt positions are given a <b>loss mask</b>: their label is set to −100, which PyTorch\'s loss skips. The model still reads them as context, but is never graded on them.',
      ],
      focus: ['prompt', 'loss', 'p-l'],
      flows: [{ edge: 'p-l', label: 'ignored', tone: 'info' }],
      subs: { prompt: 'read, not graded' },
      states: { prompt: 'warn' },
      callout: { node: 'prompt', text: 'labels: −100 × 12', below: true },
    },
    {
      title: 'Grade the answer, including the stop',
      text: [
        'The loss is averaged over the 8 answer tokens only: 8 of 20 positions count. The last of them is the end-of-turn token, so the model also <b>learns to stop</b>.',
      ],
      focus: ['ans', 'loss', 'a-l'],
      flows: [{ edge: 'a-l', label: '8 graded', tone: 'good' }],
      subs: { loss: 'mean over 8 tokens' },
      states: { ans: 'good', loss: 'good' },
      metrics: [{ label: 'Graded', value: '8 of 20', tone: 'good' }, { label: 'Share', value: '40%', tone: 'info' }],
    },
    {
      title: 'Why not grade the question too?',
      text: [
        'Grading the prompt would spend training on <b>imitating the user</b>: guessing what people ask, not how to answer. With the mask, every gradient goes into the assistant\'s behavior.',
        'Same next-token loss as pre-training; only the graded positions changed.',
      ],
      focus: ['prompt', 'ans', 'loss', 'p-l', 'a-l'],
      flows: [{ edge: 'a-l', label: 'answer', tone: 'good' }],
      states: { ans: 'good', prompt: 'warn' },
      takeaway: 'SFT = next-token loss on chats, with the prompt masked so only the answer is learned.',
    },
  ],
  quiz: [
    {
      q: 'A training chat has 300 prompt tokens and 50 answer tokens. With the prompt masked, how many positions add to the loss?',
      options: ['350', '300', '50', '1'],
      answer: 2,
      why: 'Only the assistant\'s tokens are graded. The 300 prompt tokens are still read as context, but their labels are ignored.',
    },
    {
      q: 'Your data pipeline accidentally masks the end-of-turn token along with the prompt. What will you likely see?',
      options: [
        'Answers that do not stop and run on',
        'Shorter answers',
        'No change at all',
      ],
      answer: 0,
      why: 'The model only learns to emit the end token if that position is graded. Masked, it never learns when to stop.',
    },
  ],
  readMore: [
    { title: 'TRL', url: 'https://huggingface.co/docs/trl/en/index' },
    { title: 'Fine-tune Llama 3.1 Ultra-Efficiently with Unsloth', url: 'https://huggingface.co/blog/mlabonne/sft-llama3' },
  ],
});
