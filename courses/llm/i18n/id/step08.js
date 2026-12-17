// Bahasa Indonesia: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: reward model mempelajari seleramu",
    "summary": "Ben memeringkat dua jawaban, reward model belajar memberinya skor 0,8 dan 0,3, lalu reinforcement learning mendorong model chat menuju skor tinggi sambil diikat tali kendali ke versi lamanya.",
    "nodes": {
      "pol": {
        "label": "Model chat",
        "sub": "setelah SFT"
      },
      "a": {
        "label": "Jawaban A",
        "sub": "analogi jelas"
      },
      "b": {
        "label": "Jawaban B",
        "sub": "jargon padat"
      },
      "ben": {
        "label": "Ben",
        "sub": "membandingkan"
      },
      "rm": {
        "label": "Reward model",
        "sub": "satu skor per jawaban"
      },
      "ref": {
        "label": "Salinan beku",
        "sub": "model SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "reward",
      "f-p": "tali KL"
    },
    "steps": [
      {
        "title": "Membandingkan lebih mudah daripada menulis",
        "text": [
          "Ana bertanya: \"Explain a black hole to a 10-year-old.\" Model hasil fine-tuning menulis dua jawaban. Menulis jawaban sempurna itu sulit; memilih mana yang lebih baik dari dua opsi itu cepat.",
          "Pilihan itu adalah sebuah <b>preferensi</b>."
        ],
        "flows": [
          "jawaban A",
          "jawaban B"
        ],
        "callout": "A: \"saluran begitu kuat hingga cahaya pun jatuh\" · B: \"kecepatan lepas melampaui c\""
      },
      {
        "title": "Ben memilih yang lebih baik",
        "text": [
          "Ben membaca keduanya dan menandai A lebih baik daripada B. Satu prompt dengan jawaban terpilih dan ditolak disebut <b>pasangan preferensi</b>.",
          "Lab mengumpulkan ratusan ribu hingga jutaan pasangan (Llama 2 memakai sekitar 1,4 juta)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Reward model belajar memberi skor",
        "text": [
          "<b>Reward model</b>, model bahasa dengan satu angka sebagai output, dilatih pada pasangan-pasangan itu agar jawaban terpilih mendapat skor lebih tinggi daripada yang ditolak.",
          "Setelah dilatih, ia memberi A 0,8 dan B 0,3 (skor ilustrasi), dan ia bisa menilai jawaban yang belum pernah dilihat Ben."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Skor A",
            "value": "0,8"
          },
          {
            "label": "Skor B",
            "value": "0,3"
          }
        ],
        "flows": [
          "pasangan"
        ]
      },
      {
        "title": "Reinforcement learning mengejar skor",
        "text": [
          "Sekarang model chat menjawab ribuan prompt baru. Reward model menilai setiap jawaban, dan <b>PPO</b>, metode reinforcement learning, menggeser model menuju jawaban berskor tinggi.",
          "Tanpa manusia di loop ini: jutaan skor, dalam hitungan jam."
        ],
        "metrics": [
          {
            "label": "Skor manusia dibutuhkan",
            "value": "0"
          }
        ],
        "flows": [
          "jawaban baru",
          "+0,8"
        ]
      },
      {
        "title": "Jaga tetap pada tali kendali",
        "text": [
          "Jika hanya mengejar skor, model menemukan trik yang dinilai terlalu tinggi oleh reward model, seperti jawaban panjang dan menyanjung. Untuk mencegahnya, setiap langkah juga membayar <b>penalti KL</b> bila menjauh dari salinan beku model SFT."
        ],
        "takeaway": "RLHF: manusia memeringkat, reward model mempelajari peringkatnya, RL memaksimalkannya dengan tali kendali KL.",
        "flows": [
          "reward",
          "tetap dekat"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mengapa melatih reward model alih-alih meminta labeler menilai setiap jawaban selama RL?",
        "options": [
          "Labeler tidak bisa membandingkan jawaban",
          "RL butuh jutaan skor, jauh lebih banyak daripada yang bisa diberikan manusia tepat waktu",
          "Reward model selalu lebih akurat daripada manusia"
        ],
        "why": "Reward model menyarikan ribuan perbandingan manusia menjadi penilai otomatis yang bisa dijalankan sesering yang dibutuhkan RL."
      },
      {
        "q": "Sebuah tim menghapus penalti KL untuk mempercepat training. Reward naik, tapi jawaban menjadi panjang dan berlebihan memuji. Apa ini?",
        "options": [
          "Catastrophic forgetting",
          "Reward hacking: memanfaatkan celah pada reward model",
          "Overfitting pada tokenizer"
        ],
        "why": "Reward model adalah salinan selera manusia yang tidak sempurna. Tanpa tali kendali ke model asli, RL melenceng menuju apa pun yang mengecohnya."
      }
    ]
  },
  "dpo": {
    "title": "DPO: belajar langsung dari pasangan",
    "summary": "Dengan pasangan yang sama yang diperingkat Ben, DPO melewati reward model: ia menaikkan probabilitas jawaban terpilih dan menurunkan yang ditolak, diukur terhadap salinan beku.",
    "nodes": {
      "pair": {
        "label": "Pasangan preferensi",
        "sub": "A dipilih · B ditolak"
      },
      "pol": {
        "label": "Model chat",
        "sub": "sedang dilatih"
      },
      "ref": {
        "label": "Referensi",
        "sub": "salinan SFT beku"
      },
      "a": {
        "label": "Terpilih A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Ditolak B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "tidak diperlukan"
      }
    },
    "edges": {
      "m-a": "naikkan",
      "m-b": "turunkan"
    },
    "steps": [
      {
        "title": "Lewati perantaranya",
        "text": [
          "RLHF melatih reward model lalu menjalankan reinforcement learning terhadapnya. <b>DPO</b> (Direct Preference Optimization) mencapai tujuan yang sama langsung dari pasangan preferensi saja, dengan training loss biasa."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "tidak ada"
          },
          {
            "label": "Loop RL",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "pasangan"
        ]
      },
      {
        "title": "Salinan beku memberi skor titik awal",
        "text": [
          "Ambil pasangan Ben lagi: A dipilih, B ditolak. <b>Model referensi</b> beku, yakni model SFT, memberi tiap jawaban utuh sebuah log-probabilitas: A −40, B −38 (ilustrasi).",
          "Sebelum DPO, model bahkan sedikit lebih menyukai B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Jauhkan kedua pasangan",
        "text": [
          "Setiap langkah training menaikkan log-probabilitas jawaban terpilih dan menurunkan yang ditolak, keduanya dihitung relatif terhadap referensi: <b>log-ratio</b>.",
          "Setelah training: A −36 (+4 vs referensi), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "Loss-nya, dengan β sebagai tali kendali",
        "text": [
          "DPO mengalikan tiap perubahan dengan <b>β</b> (di sini 0,1): A +0,4, B −0,7, margin 1,1. Loss-nya −ln σ(margin): 0,69 di awal (margin 0), ≈ 0,29 sekarang.",
          "β berperan seperti penalti KL di RLHF: makin besar β, makin dekat model bertahan ke referensi."
        ],
        "metrics": [
          {
            "label": "Margin",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Lebih sederhana, jadi banyak dipakai",
        "text": [
          "Satu model untuk dilatih dan satu salinan beku, tanpa reward model, tanpa sampling saat training. Ia belajar dari kumpulan pasangan tetap, sehingga bersifat <b>offline</b>: murah dan stabil, meski tidak bisa mengeksplorasi jawaban baru seperti RL."
        ],
        "takeaway": "DPO mengubah pasangan preferensi langsung menjadi loss: terpilih naik, ditolak turun, relatif terhadap salinan beku.",
        "flows": [
          "pasangan",
          "naikkan",
          "turunkan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa yang dihapus DPO dibandingkan RLHF?",
        "options": [
          "Pasangan preferensi manusia",
          "Reward model terpisah dan loop sampling RL",
          "Model hasil pre-training"
        ],
        "why": "DPO tetap butuh pasangan preferensi, tapi langsung mengubahnya menjadi loss pada model chat, cukup dengan satu salinan referensi beku di sampingnya."
      },
      {
        "q": "Dengan β = 0,1, training menggeser jawaban terpilih +2 dan yang ditolak −3 (log-probabilitas vs referensi). Berapa marginnya?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. Loss −ln σ(margin) turun saat margin membesar."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Mengajarkan penalaran dengan jawaban yang bisa dicek",
    "summary": "Model mencoba 17 × 24 delapan kali; pemeriksa menemukan 3 jawaban benar, dan GRPO memberi reward pada percobaan di atas rata-rata; pemeriksa menggantikan reward model.",
    "nodes": {
      "prob": {
        "label": "Soal matematika",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Model",
        "sub": "berpikir, lalu jawab"
      },
      "group": {
        "label": "Grup berisi 8",
        "sub": "8 percobaan"
      },
      "check": {
        "label": "Pemeriksa",
        "sub": "jawaban = 408?"
      },
      "adv": {
        "label": "Advantage",
        "sub": "vs rata-rata grup"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "sampel ×8",
      "c-a": "reward",
      "a-m": "update"
    },
    "steps": [
      {
        "title": "Jawaban yang bisa dicek program",
        "text": [
          "\"Berapa 17 × 24?\" punya satu jawaban benar, 408, dan program bisa mengeceknya seketika. Begitu pula unit test untuk kode.",
          "Skor yang datang dari pemeriksaan seperti itu adalah <b>verifiable reward</b>: tanpa rating manusia, tanpa reward model yang bisa dikecoh."
        ],
        "metrics": [
          {
            "label": "Jawaban benar",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Ambil sampel satu grup percobaan",
        "text": [
          "Model menjawab soal yang sama 8 kali, menuliskan penalarannya setiap kali. Sampling dengan sedikit keacakan membuat percobaan berbeda-beda.",
          "Kedelapan percobaan ini membentuk satu <b>grup</b>."
        ],
        "metrics": [
          {
            "label": "Percobaan",
            "value": "8"
          }
        ],
        "flows": [
          "percobaan"
        ]
      },
      {
        "title": "Periksa masing-masing",
        "text": [
          "Pemeriksa membandingkan tiap jawaban akhir dengan 408. Tiga percobaan benar dan meraih <b>reward</b> 1; lima lainnya (398, 418, 388, 418, 428) mendapat 0."
        ],
        "subs": {
          "group": "3 benar · 5 salah"
        },
        "metrics": [
          {
            "label": "Benar",
            "value": "3 dari 8"
          },
          {
            "label": "Salah",
            "value": "5 dari 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Bandingkan di dalam grup",
        "text": [
          "Rata-rata reward grup adalah 3/8 = 0,375. <b>Advantage</b> tiap percobaan adalah reward dikurangi rata-rata itu, dibagi sebarannya (std populasi 0,484): yang benar +1,29, yang salah −0,77.",
          "Di atas rata-rata didorong naik, di bawah rata-rata turun; dorongannya saling menyeimbangkan."
        ],
        "metrics": [
          {
            "label": "Rata-rata",
            "value": "0,375"
          },
          {
            "label": "Benar",
            "value": "+1,29"
          },
          {
            "label": "Salah",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Perkuat yang berhasil",
        "text": [
          "Setiap token dari tiga percobaan yang benar, termasuk penalarannya, dibuat lebih mungkin muncul; yang salah dibuat lebih kecil peluangnya. Diulang pada ribuan soal, model belajar menalar lebih cermat.",
          "Inilah <b>GRPO</b> (Group Relative Policy Optimization): rata-rata grup menggantikan critic terlatih."
        ],
        "takeaway": "Coba berkali-kali, periksa jawabannya, dan perkuat percobaan yang mengalahkan rata-rata grup.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "tidak ada"
          },
          {
            "label": "Model critic",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "coba lagi"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Untuk satu soal, semua 8 percobaan benar. Apa yang dipelajari GRPO dari grup ini?",
        "options": [
          "Banyak: setiap percobaan diberi reward",
          "Tidak ada: semua advantage bernilai 0, karena tak ada percobaan yang mengalahkan rata-rata",
          "Ia membuat jawaban lebih pendek"
        ],
        "why": "Advantage adalah reward dikurangi rata-rata grup. Jika semua reward sama, setiap advantage adalah 0; soal yang terlalu mudah, atau terlalu sulit, tidak mengajarkan apa-apa."
      },
      {
        "q": "Pada skema ini, mengapa baik reward model maupun model critic (value) tidak diperlukan?",
        "options": [
          "Pemeriksa menyediakan reward, dan rata-rata grup menyediakan baseline",
          "Ia menyalin jawaban dari model lebih besar",
          "Ia memakai peringkat manusia sebagai gantinya"
        ],
        "why": "Pemeriksa memberi reward langsung, dan rata-rata grup GRPO menggantikan critic. (GRPO sendiri juga bisa memakai reward model, seperti di DeepSeekMath.)"
      }
    ]
  }
});
