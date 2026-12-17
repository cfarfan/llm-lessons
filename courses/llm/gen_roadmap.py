#!/usr/bin/env python3
"""Build courses/llm/roadmap.js from the LLM Course README (https://github.com/mlabonne/llm-course, Apache-2.0).

Usage: python3 -I courses/llm/gen_roadmap.py /path/to/llm-course/README.md > courses/llm/roadmap.js

Step titles, phases and intros below are original. Reading lists are picked from the README's resource lists by
section and link title, so the README stays the source of every link; a missing link stops the script.
"""
import json, re, sys

SECTIONS = {
    'math': '1. Mathematics for Machine Learning', 'nn': '3. Neural Networks', 'nlp': '4. Natural Language Processing (NLP)',
    'arch': '1. The LLM Architecture', 'pre': '2. Pre-Training Models', 'data': '3. Post-Training Datasets',
    'sft': '4. Supervised Fine-Tuning', 'pref': '5. Preference Alignment', 'eval': '6. Evaluation',
    'quant': '7. Quantization', 'trends': '8. New Trends', 'run': '1. Running LLMs', 'infer': '6. Inference optimization',
}

STEPS = [
    ('Start', 'Start', [
        'An LLM reads your words as numbers, pushes them through a stack of layers and picks one next token. Then it does it again.',
        '• Everything else in this course is one part of that loop, or how its numbers were learned.',
        '• No math beyond multiplying and adding is needed.'],
     [('arch', 'LLM Visualization'), ('arch', 'Visual intro to Transformers')]),
    ('Neural networks', 'The machine', [
        'A neural network is a big function made of simple parts: multiply, add, bend. Training nudges its numbers until its answers get better.',
        '• Loss says how wrong the answer is; the gradient says which way to nudge each number.',
        '• Backpropagation finds that direction for billions of numbers at once.'],
     [('nn', '3Blue1Brown - But what is a Neural Network?'), ('nn', 'freeCodeCamp - Deep Learning Crash Course'),
      ('nn', 'Fast.ai - Practical Deep Learning'), ('math', '3Blue1Brown - The Essence of Linear Algebra')]),
    ('Words as numbers', 'The machine', [
        'A model cannot read letters. Text is cut into tokens, each token becomes an id, and each id becomes a long list of numbers.',
        '• Words used in similar ways end up with similar vectors.',
        '• Older models read one token at a time and forgot the start of long sentences.'],
     [('arch', 'tokenization'), ('nlp', 'Lena Voita - Word Embeddings'), ('nlp', 'Jay Alammar - The Illustration Word2Vec'),
      ('nlp', "colah's blog - Understanding LSTM Networks")]),
    ('Attention', 'The machine', [
        'Attention lets every token look back at the earlier tokens and pull in what it needs, all at once instead of one by one.',
        '• Each token asks a question (query) and every earlier token offers a label (key) and content (value).',
        '• Many heads look for different things at the same time.'],
     [('arch', 'Attention? Attention!'), ('arch', 'Visual intro to Transformers'), ('arch', 'LLM Visualization')]),
    ('The transformer', 'The machine', [
        'A transformer stacks the same block dozens of times: attention, then a small network per token, each adding its result to a running stream.',
        '• Positions are mixed in so word order counts.',
        '• At the top, scores for every token in the vocabulary pick the next one.'],
     [('arch', 'nanoGPT'), ('arch', 'Decoding Strategies in LLMs'), ('arch', 'LLM Visualization')]),
    ('Pre-training', 'How it is made', [
        'Pre-training shows the model trillions of tokens of text and asks one thing again and again: guess the next token.',
        '• The data is filtered and deduplicated first; quality matters as much as size.',
        '• The work is split across thousands of GPUs for weeks.'],
     [('pre', 'FineWeb'), ('pre', 'RedPajama v2'), ('pre', 'Parallel training'), ('pre', 'OLMo 2')]),
    ('Chat data', 'How it is made', [
        'A pre-trained model continues text; it does not answer. To make an assistant, you first need examples of conversations.',
        '• Special tokens mark who is speaking.',
        '• Many examples are now written by other models, then filtered.'],
     [('data', 'Chat Template'), ('data', 'LLM Datasets'), ('data', 'Auto-Evol'), ('data', 'Semhash')]),
    ('Fine-tuning', 'How it is made', [
        'Supervised fine-tuning trains the model on those conversations, so it learns the shape of a good answer.',
        '• Only the answer tokens are graded, not the question.',
        '• Train too hard on a narrow set and it forgets what it knew.'],
     [('sft', 'TRL'), ('sft', 'Fine-tune Llama 3.1 Ultra-Efficiently with Unsloth'), ('sft', 'LoRA insights')]),
    ('Alignment', 'How it is made', [
        'People can rank two answers more easily than write a perfect one. Preference training turns those rankings into a better model.',
        '• RLHF trains a reward model first; DPO learns from the pairs directly.',
        '• With a checkable answer, reinforcement learning can teach reasoning.'],
     [('pref', 'Illustrating RLHF'), ('pref', 'Direct Preference Optimization'), ('pref', 'GRPO'),
      ('pref', 'LLM Training: RLHF and Its Alternatives')]),
    ('Reasoning', 'How it is made', [
        'Reasoning models write a long chain of thought before the answer. Those tokens are working memory, and more of them can mean better answers.',
        '• Thinking costs time and tokens at answer time.',
        '• Some problems gain a lot from it; simple ones do not.'],
     [('trends', 'Scaling test-time compute'), ('pref', 'GRPO'), ('pref', 'Fine-tune with GRPO')]),
    ('Evaluation', 'How it is made', [
        'How good is a model? Benchmarks, perplexity and human votes each answer a different version of that question.',
        '• A model that saw the test during training scores too high.',
        '• Head-to-head votes rank chatbots the way chess ranks players.'],
     [('eval', 'LLM evaluation guidebook'), ('eval', 'Language Model Evaluation Harness'), ('eval', 'Chatbot Arena'),
      ('eval', 'Open LLM Leaderboard')]),
    ('Inference', 'Running it', [
        'Running a model means moving all its numbers through memory for every token. Memory, not math, is usually the limit.',
        '• Fewer bits per number shrink the model with little loss.',
        '• A small model can draft tokens for the big one to check.'],
     [('quant', 'Introduction to quantization'), ('quant', 'llama.cpp'), ('infer', 'Optimizing LLMs for Speed and Memory'),
      ('infer', 'Assisted Generation')]),
    ('Why it fails', 'Running it', [
        'Many odd mistakes follow from how the model was built: it sees tokens, not letters; it learned up to a date; it was rewarded for pleasing people.',
        '• Knowing the cause tells you how to work around it.'],
     [('arch', 'tokenization'), ('pref', 'Illustrating RLHF'), ('eval', 'LLM evaluation guidebook')]),
    ('Look inside', 'Running it', [
        'Researchers can now find directions inside the model that stand for ideas, and models can read images by turning them into tokens too.',
        '• Turning a direction up or down changes what the model says.'],
     [('trends', 'Intuitive Explanation of SAEs'), ('trends', 'Large Multimodal Models'), ('trends', 'CLIP')]),
    ('Interview', 'Running it', [
        'Put it together: explain how a chat model is built and how it answers, from raw web text to the token on your screen.'],
     [('arch', 'nanoGPT'), ('pref', 'Illustrating RLHF'), ('arch', 'LLM Visualization')]),
]

def links_by_section(md):
    out, cur = {}, None
    for line in md.splitlines():
        m = re.match(r'#{3} (.+)', line)
        if m: cur = m.group(1).strip(); out.setdefault(cur, {}); continue
        if line.startswith('## '): cur = None
        if cur:
            for t, u in re.findall(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', line):
                out[cur].setdefault(t, u)
    return out

def main():
    md = open(sys.argv[1], encoding='utf-8').read()
    found = links_by_section(md)
    steps = []
    for n, (title, phase, intro, picks) in enumerate(STEPS):
        links = []
        for sec, t in picks:
            u = found[SECTIONS[sec]][t]   # KeyError = the README changed: update the pick
            name = t.split(' - ', 1)[-1] if ' - ' in t else t
            if t == 'tokenization': name = "Let's build the GPT tokenizer"
            if t == 'nanoGPT': name = "Let's build GPT: from scratch, in code"
            links.append({'title': name, 'url': u, 'video': bool(re.search(r'youtube\.com|youtu\.be', u))})
        steps.append({'id': f'step-{n}', 'number': n, 'title': title, 'phase': phase, 'intro': intro, 'links': links})
    print('// How LLMs Work: steps. Reading lists come from the LLM Course by Maxime Labonne')
    print('// (https://github.com/mlabonne/llm-course), licensed Apache-2.0; see NOTICE. Step titles, phases and intros')
    print('// are original. Generated by courses/llm/gen_roadmap.py; lessons in lessons/ are original.')
    print('window.ROADMAP = ' + json.dumps({'source': 'https://github.com/mlabonne/llm-course', 'steps': steps}, indent=1, ensure_ascii=False) + ';')
    print(f'{len(steps)} steps, {sum(len(s["links"]) for s in steps)} links', file=sys.stderr)

main()
