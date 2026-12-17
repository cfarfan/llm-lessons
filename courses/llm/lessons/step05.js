// Step 5: Pre-training
window.LESSONS.push({
  id: 'web-data-cleaning',
  step: 5,
  title: 'From the web to training data',
  summary: 'The lab crawls 100 web pages and keeps about 15: language, quality and duplicate filters throw most of the web away before a single token is trained on.',
  nodes: [
    { id: 'web', label: 'Web crawl', sub: '100 pages', kind: 'external', icon: 'globe', x: 110, y: 100, w: 170 },
    { id: 'ext', label: 'Extract', sub: 'HTML → text', kind: 'service', icon: 'scissors', x: 355, y: 100, w: 170 },
    { id: 'lang', label: 'Language', sub: 'keep English', kind: 'service', icon: 'filter', x: 600, y: 100, w: 170, appear: 1 },
    { id: 'qual', label: 'Quality', sub: 'rules + classifier', kind: 'service', icon: 'gauge', x: 845, y: 100, w: 170, appear: 2 },
    { id: 'dedup', label: 'Dedup', sub: 'near-copies out', kind: 'service', icon: 'merge', x: 845, y: 430, w: 170, appear: 3 },
    { id: 'pii', label: 'Personal data', sub: 'emails, phones', kind: 'service', icon: 'mask', x: 600, y: 430, w: 170, appear: 4 },
    { id: 'tok', label: 'Tokenize', sub: 'text → ids', kind: 'service', icon: 'token', x: 355, y: 430, w: 170, appear: 5 },
    { id: 'out', label: 'Training set', sub: '15 pages left', kind: 'data', icon: 'database', x: 110, y: 430, w: 170, appear: 5 },
    { id: 'bin', label: 'Thrown away', sub: '0 pages', kind: 'metric', icon: 'cross', x: 480, y: 265, w: 190, appear: 1 },
  ],
  edges: [
    { id: 'w-e', from: 'web', to: 'ext' },
    { id: 'e-l', from: 'ext', to: 'lang', appear: 1 },
    { id: 'l-q', from: 'lang', to: 'qual', appear: 2 },
    { id: 'q-d', from: 'qual', to: 'dedup', label: '30 pages', appear: 3 },
    { id: 'd-p', from: 'dedup', to: 'pii', appear: 4 },
    { id: 'p-t', from: 'pii', to: 'tok', appear: 5 },
    { id: 't-o', from: 'tok', to: 'out', appear: 5 },
    { id: 'l-b', from: 'lang', to: 'bin', dashed: true, appear: 1 },
    { id: 'q-b', from: 'qual', to: 'bin', dashed: true, appear: 2 },
    { id: 'd-b', from: 'dedup', to: 'bin', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'Crawl, then strip the HTML',
      text: [
        'The lab starts from a <b>web crawl</b> such as Common Crawl, billions of pages saved as raw HTML. Follow 100 of them (illustrative numbers).',
        'First the text is extracted: menus, ads, scripts and footers are cut away.',
      ],
      focus: ['web', 'ext', 'w-e'],
      flows: [{ edge: 'w-e', label: '100 pages', count: 3 }],
      metrics: [{ label: 'Pages', value: '100', tone: 'info' }],
    },
    {
      title: 'Keep the right languages',
      text: [
        'A fast <b>language identifier</b> labels every page. For an English-first model, 45 of the 100 pages are other languages and are set aside.',
      ],
      focus: ['ext', 'lang', 'bin', 'e-l', 'l-b'],
      flows: [{ edge: 'e-l', label: '100' }, { edge: 'l-b', label: '45 other', tone: 'bad', delay: 1.0 }],
      subs: { lang: '55 English', bin: '45 pages' },
      metrics: [{ label: 'Pages left', value: '55', tone: 'info' }],
    },
    {
      title: 'Drop the junk',
      text: [
        'Rules and a <b>quality classifier</b> remove spam, word lists, broken text and pages that are mostly boilerplate. 25 more pages go.',
        'This step decides more of the model\'s quality than any other.',
      ],
      focus: ['lang', 'qual', 'bin', 'l-q', 'q-b'],
      flows: [{ edge: 'l-q', label: '55' }, { edge: 'q-b', label: '25 junk', tone: 'bad', delay: 1.0 }],
      subs: { qual: '30 good pages', bin: '70 pages' },
      states: { qual: 'good' },
      metrics: [{ label: 'Pages left', value: '30', tone: 'info' }],
    },
    {
      title: 'Remove the near-copies',
      text: [
        'The same article, license or product page appears on thousands of sites. <b>Near-duplicate</b> detection (MinHash) keeps one copy. Here half of the 30 pages are copies.',
        'Repeated text wastes compute and gets memorized word for word.',
      ],
      focus: ['qual', 'dedup', 'bin', 'q-d', 'd-b'],
      flows: [{ edge: 'q-d', label: '30' }, { edge: 'd-b', label: '15 copies', tone: 'bad', delay: 1.0 }],
      subs: { dedup: '15 unique pages', bin: '85 pages' },
      metrics: [{ label: 'Pages left', value: '15', tone: 'warn' }, { label: 'Thrown away', value: '85', tone: 'bad' }],
    },
    {
      title: 'Mask personal data',
      text: [
        'Pages can contain email addresses, phone numbers and IP addresses. These <b>PII</b> (personally identifiable information) are replaced with placeholders, so the model cannot learn and repeat them.',
      ],
      focus: ['dedup', 'pii', 'd-p'],
      flows: [{ edge: 'd-p', label: '15' }],
      states: { pii: 'good' },
      callout: { node: 'pii', text: 'ana@example.com → [EMAIL]', below: true },
    },
    {
      title: 'Tokenize, at web scale',
      text: [
        'Finally the text becomes token ids. Done for real, this is <b>FineWeb</b>: 96 Common Crawl snapshots filtered into about 15 trillion tokens, the same order as Llama 3\'s ~15 trillion.',
      ],
      focus: ['pii', 'tok', 'out', 'p-t', 't-o'],
      flows: [{ edge: 'p-t', label: 'text' }, { edge: 't-o', label: 'token ids', tone: 'good', delay: 1.0 }],
      states: { out: 'good' },
      metrics: [{ label: 'Kept', value: '15 of 100', tone: 'good' }, { label: 'FineWeb', value: '~15 T tokens', tone: 'info' }],
      takeaway: 'Most of the web is thrown away. What is left is cleaner, not just smaller.',
    },
  ],
  quiz: [
    {
      q: 'One cooking recipe was copied onto 2,000 websites in the crawl. Why remove all but one copy?',
      options: [
        'Recipes are not allowed in training data',
        'The model would spend compute on it 2,000 times and tend to memorize it word for word',
        'Duplicates make the tokenizer slower',
      ],
      answer: 1,
      why: 'Deduplication saves compute and reduces memorization; seeing the same text once teaches nearly as much as seeing it 2,000 times.',
    },
    {
      q: 'Lab A trains on 2 trillion unfiltered tokens; lab B on 1 trillion well-filtered tokens, with the same compute. Which usually scores better?',
      options: ['Lab A: more data always wins', 'Lab B: quality filtering usually beats raw size', 'They score the same'],
      answer: 1,
      why: 'Datasets like FineWeb show that careful filtering and deduplication raise benchmark scores at the same training budget.',
    },
  ],
  readMore: [
    { title: 'FineWeb', url: 'https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1' },
    { title: 'RedPajama v2', url: 'https://www.together.ai/blog/redpajama-data-v2' },
  ],
});
