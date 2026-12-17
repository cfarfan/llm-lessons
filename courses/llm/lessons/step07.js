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
        'Counted simply (newlines ignored), 12 tokens are the prompt: special tokens plus "What is the capital of France?". 8 are the <b>assistant tokens</b>: "The capital of France is Paris." plus the end-of-turn token.',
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

window.LESSONS.push({
  id: 'catastrophic-forgetting',
  step: 7,
  title: 'Learn a little, forget a lot',
  summary: 'The lab fine-tunes its chat model hard on legal contracts: law scores jump, coding collapses. A lower learning rate, mixed-in general data and LoRA adapters keep both.',
  nodes: [
    { id: 'base', label: 'Chat model', sub: 'law 55% · code 60%', kind: 'model', icon: 'sparkles', x: 130, y: 110, w: 210 },
    { id: 'legal', label: 'Legal data', sub: '50,000 contracts', kind: 'data', icon: 'scale', x: 130, y: 420, w: 210 },
    { id: 'ft', label: 'Fine-tune', sub: 'high LR · 3 epochs', kind: 'service', icon: 'wrench', x: 470, y: 265, w: 210 },
    { id: 'out', label: 'Legal model', sub: 'not trained yet', kind: 'model', icon: 'scale', x: 815, y: 110, w: 210 },
    { id: 'mix', label: 'General data', sub: '20% of each batch', kind: 'data', icon: 'code', x: 470, y: 460, w: 210, appear: 3 },
    { id: 'lora', label: 'LoRA adapters', sub: 'small, trainable', kind: 'model', icon: 'plug', x: 815, y: 420, w: 210, appear: 4 },
  ],
  edges: [
    { id: 'b-f', from: 'base', to: 'ft', label: 'weights' },
    { id: 'l-f', from: 'legal', to: 'ft', label: 'contracts' },
    { id: 'f-o', from: 'ft', to: 'out', appear: 1 },
    { id: 'm-f', from: 'mix', to: 'ft', label: 'code, chat', appear: 3 },
    { id: 'a-o', from: 'lora', to: 'out', label: 'added on', appear: 4 },
  ],
  steps: [
    {
      title: 'A law firm wants a legal expert',
      text: [
        'The lab fine-tunes its chat model on 50,000 contracts for a law firm. Before training, it scores 55% on a legal test and 60% on a coding test (illustrative scores).',
        'This is <b>domain fine-tuning</b>: more training, on a narrow kind of text.',
      ],
      focus: ['base', 'legal', 'ft', 'b-f', 'l-f'],
      flows: [{ edge: 'b-f', label: '7B weights' }, { edge: 'l-f', label: 'contracts', delay: 0.4 }],
      metrics: [{ label: 'Law', value: '55%', tone: 'info' }, { label: 'Code', value: '60%', tone: 'info' }],
    },
    {
      title: 'Law up, code gone',
      text: [
        'Trained hard (high learning rate, 3 passes over only legal text), the law score jumps to 80%. The coding score falls to 25%.',
        'Losing old skills while learning a narrow new one is <b>catastrophic forgetting</b>.',
      ],
      focus: ['ft', 'out', 'f-o'],
      flows: [{ edge: 'f-o', label: 'new weights', tone: 'warn' }],
      subs: { out: 'law 80% · code 25%' },
      states: { out: 'bad' },
      metrics: [{ label: 'Law', value: '55% → 80%', tone: 'good' }, { label: 'Code', value: '60% → 25%', tone: 'bad' }],
    },
    {
      title: 'Every skill lives in the same weights',
      text: [
        'There is no separate "coding part". All skills are spread over the same 7 billion <b>shared weights</b>. Gradients from contracts only pull them toward contracts, and nothing pulls back toward code.',
      ],
      focus: ['legal', 'ft', 'out', 'l-f', 'f-o'],
      flows: [{ edge: 'l-f', label: 'only law', tone: 'warn' }, { edge: 'f-o', label: 'code overwritten', tone: 'bad', delay: 1.0 }],
      states: { ft: 'warn', out: 'bad' },
    },
    {
      title: 'Fix 1 and 2: gentler steps, mixed data',
      text: [
        'Train again with a 10× lower learning rate and one pass, and fill 20% of every batch with general data, code included. Mixing old kinds of data back in is called <b>replay</b>.',
        'Now law reaches 77% and code holds at 52%.',
      ],
      focus: ['mix', 'legal', 'ft', 'out', 'm-f', 'l-f', 'f-o'],
      flows: [{ edge: 'l-f', label: '80% law' }, { edge: 'm-f', label: '20% general', tone: 'info', delay: 0.4 }, { edge: 'f-o', label: 'balanced', tone: 'good', delay: 1.2 }],
      subs: { ft: 'low LR · 1 epoch', out: 'law 77% · code 52%' },
      states: { out: 'warn' },
      metrics: [{ label: 'Law', value: '77%', tone: 'good' }, { label: 'Code', value: '52%', tone: 'warn' }],
    },
    {
      title: 'Fix 3: freeze the base, train an adapter',
      text: [
        '<b>LoRA</b> freezes all original weights and trains two thin matrices beside each big one. At rank 16, a 4,096 × 4,096 matrix (16.8 M weights) gets 2 × 4,096 × 16 = 131,072 new ones: 0.8%.',
        'Code stays at 59%; the FDE course shows <a href="https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu">LoRA on one GPU</a>.',
      ],
      focus: ['lora', 'out', 'base', 'a-o'],
      flows: [{ edge: 'a-o', label: '+0.8% weights', tone: 'good' }],
      subs: { base: 'frozen', out: 'law 76% · code 59%' },
      states: { out: 'good', lora: 'good' },
      metrics: [{ label: 'Trainable', value: '0.8%', tone: 'good' }, { label: 'Law', value: '76%', tone: 'good' }, { label: 'Code', value: '59%', tone: 'good' }],
      takeaway: 'Train gently, mix in general data, or train only an adapter: new skill, old skills kept.',
    },
  ],
  quiz: [
    {
      q: 'After fine-tuning a support bot on 20,000 of your tickets, it can no longer write simple SQL it handled before. What happened?',
      options: ['Hallucination', 'Catastrophic forgetting', 'The context window overflowed', 'Tokenization changed'],
      answer: 1,
      why: 'Narrow training moved shared weights away from skills the tickets never exercised. Mixing in general data or using LoRA prevents it.',
    },
    {
      q: 'Which change best protects general skills while adding a legal specialty?',
      options: [
        'Raise the learning rate so training finishes sooner',
        'Train more epochs on the legal data',
        'Train a LoRA adapter and mix some general data into each batch',
      ],
      answer: 2,
      why: 'LoRA leaves the base weights untouched, and replayed general data keeps pulling the model back toward its old skills.',
    },
  ],
  readMore: [
    { title: 'LoRA insights', url: 'https://lightning.ai/pages/community/lora-insights/' },
    { title: 'TRL', url: 'https://huggingface.co/docs/trl/en/index' },
  ],
});
