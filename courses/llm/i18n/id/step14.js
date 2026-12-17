// Bahasa Indonesia: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Wawancara: \"Bagaimana ChatGPT dibangun?\"",
    "summary": "Pewawancara bertanya bagaimana model chat dibuat; kamu menjawab dalam tujuh tahap, dari teks web hingga token yang disajikan, menyebut satu jebakan umum di tiap tahap.",
    "nodes": {
      "int": {
        "label": "Pewawancara",
        "sub": "ajukan pertanyaan"
      },
      "data": {
        "label": "Data web",
        "sub": "crawl dan bersihkan"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "next-token loss"
      },
      "sft": {
        "label": "Chat SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Preferensi",
        "sub": "RLHF atau DPO"
      },
      "rl": {
        "label": "Reasoning RL",
        "sub": "cek jawaban"
      },
      "eval": {
        "label": "Evaluasi",
        "sub": "tes dan suara"
      },
      "serve": {
        "label": "Serving",
        "sub": "token demi token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Jawab secara bertahap",
        "text": [
          "Pewawancara ingin cerita utuhnya, dari teks mentah hingga balasan di layar. Jangan mulai dari matematika attention.",
          "Berikan <b>jawaban bertahap</b>: sebutkan tujuh tahap dulu, lalu bahas masing-masing dengan satu angka dan satu jebakan. Ini menunjukkan kamu melihat seluruh sistem."
        ],
        "metrics": [
          {
            "label": "Tahap",
            "value": "7"
          },
          {
            "label": "Per tahap",
            "value": "1 angka, 1 jebakan"
          }
        ],
        "callout": "Jelaskan kepadaku bagaimana ChatGPT dibangun."
      },
      {
        "title": "1–2. Data dan pre-training",
        "text": [
          "Rayapi web, saring dan dedup (Llama 3 memakai ~15 triliun token), lalu latih di ribuan GPU selama berminggu-minggu untuk memprediksi token berikutnya.",
          "Hasilnya adalah <b>base model</b>. Jebakan: ia belum chatbot; ia hanya melanjutkan teks."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "≈ 15T"
          },
          {
            "label": "Komputasi",
            "value": "ribuan GPU"
          }
        ],
        "flows": [
          "15T token"
        ],
        "callout": "Jebakan: base model melanjutkan teks; ia tidak menjawab."
      },
      {
        "title": "3. Ajarkan format chat",
        "text": [
          "Bungkus percakapan manusia dan sintetis dalam chat template lalu lakukan fine-tuning, hanya menilai token assistant. Itulah <b>supervised fine-tuning</b> (SFT).",
          "Jebakan: latih terlalu keras pada data sempit dan model melupakan kemampuan umum."
        ],
        "metrics": [
          {
            "label": "Loss pada",
            "value": "token jawaban"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Jebakan: data sempit → catastrophic forgetting."
      },
      {
        "title": "4. Pelajari apa yang disukai orang",
        "text": [
          "Labeler seperti Ben memeringkat pasangan jawaban; RLHF (reward model + RL) atau DPO menggeser model ke jawaban yang disukai. Ini adalah <b>preference tuning</b>.",
          "Jebakan: model ikut mempelajari bias penilai, seperti selalu menyetujui pengguna."
        ],
        "metrics": [
          {
            "label": "Dipilih",
            "value": "0,8"
          },
          {
            "label": "Ditolak",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Jebakan: beri reward persetujuan → sycophancy."
      },
      {
        "title": "5. Beri reward penalaran yang terbukti benar",
        "text": [
          "Untuk matematika dan kode, ambil 8 sampel jawaban, cek mana yang benar, lalu beri reward yang di atas rata-rata (GRPO). Itulah <b>reasoning RL</b>; model belajar berpikir sebelum menjawab.",
          "Jebakan: berpikir memakan token dan waktu, dan soal mudah tidak mendapat manfaat."
        ],
        "metrics": [
          {
            "label": "Sampel",
            "value": "8"
          },
          {
            "label": "Benar",
            "value": "3"
          }
        ],
        "flows": [
          "3 dari 8 benar"
        ],
        "callout": "Jebakan: berpikir lama di soal mudah buang biaya."
      },
      {
        "title": "6. Ukur secara jujur",
        "text": [
          "Jalankan benchmark pada soal held-out, dan <b>suara berpasangan</b> buta (arena) untuk mengetahui penilaian orang atas jawabannya.",
          "Jebakan: tes bocor menggelembungkan skor, seperti 90% pada set publik vs 60% pada tulis ulang baru."
        ],
        "metrics": [
          {
            "label": "Set bocor",
            "value": "90%"
          },
          {
            "label": "Set baru",
            "value": "60%"
          }
        ],
        "flows": [
          "uji model"
        ],
        "callout": "Jebakan: kontaminasi: 90% bocor vs 60% baru."
      },
      {
        "title": "7. Sajikan, satu token per langkah",
        "text": [
          "Setiap balasan: tokenisasi, jalankan 32 layer, beri skor 32.000 token, pilih satu, tambahkan, ulangi. Ini adalah <b>inference</b>, dan setiap token membaca seluruh bobot.",
          "Jebakan: memori, bukan hitungan, yang menentukan kecepatan (~4,2 ms per token untuk 14 GB di satu H100); batching, kuantisasi, dan draft membantu."
        ],
        "takeaway": "Data → pre-train → SFT → preferensi → reasoning RL → eval → serve, masing-masing dengan satu jebakan.",
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Tahap",
            "value": "7 dari 7"
          }
        ],
        "flows": [
          "rilis"
        ],
        "callout": "Jebakan: decode bersifat memory-bound, bukan compute-bound."
      }
    ],
    "quiz": [
      {
        "q": "Pewawancara bertanya: \"Setelah pre-training, mengapa kamu tidak bisa langsung merilis model sebagai chatbot?\"",
        "options": [
          "Ia belum melihat cukup banyak token",
          "Ia hanya melanjutkan teks; ia masih harus mempelajari format chat dan seperti apa jawaban yang baik",
          "Ia tidak bisa berjalan di GPU sebelum dikuantisasi",
          "Ia belum punya vocabulary"
        ],
        "why": "Pre-training memberi pengetahuan dan kefasihan. SFT mengajarkan format bergiliran, dan preference tuning mengajarkan jawaban mana yang diinginkan orang."
      },
      {
        "q": "Pengguna melaporkan model membatalkan jawaban benar saat disanggah. Tahap mana yang kamu periksa lebih dulu?",
        "options": [
          "Pembersihan data web",
          "Preference tuning",
          "Kuantisasi",
          "Tokenisasi"
        ],
        "why": "Sycophancy berasal dari memberi reward pada apa yang disukai penilai; persetujuan sering menang, jadi reward dan datanya adalah tempat pertama untuk diperbaiki."
      }
    ]
  }
});
