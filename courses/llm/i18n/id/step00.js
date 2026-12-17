// Bahasa Indonesia: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Satu prompt, satu token",
    "summary": "Ana mengetik \"The capital of France is\" lalu mengikutinya melewati seluruh mesin sampai \" Paris\" keluar dan loop dimulai lagi.",
    "nodes": {
      "ana": {
        "label": "Prompt Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 token → 5 ID"
      },
      "emb": {
        "label": "Embedding",
        "sub": "5 × 4.096 angka"
      },
      "layers": {
        "label": "32 layer",
        "sub": "campur 5 vektor"
      },
      "scores": {
        "label": "Skor",
        "sub": "satu per token vocab: 32.000"
      },
      "pick": {
        "label": "Pilih satu",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "teks",
      "t-e": "ID",
      "e-l": "vektor",
      "l-s": "vektor akhir",
      "s-p": "probabilitas",
      "p-a": "tambahkan"
    },
    "steps": [
      {
        "title": "Ana mengetik lima kata",
        "text": [
          "Ana mengetik <em>The capital of France is</em> lalu menekan enter. Large language model hanya melakukan satu hal dengannya: menebak <b>token berikutnya</b>, sepenggal kecil teks.",
          "Ikuti prompt-nya melewati mesin, kotak demi kotak."
        ],
        "metrics": [
          {
            "label": "Kata diketik",
            "value": "5"
          }
        ]
      },
      {
        "title": "Teks menjadi ID token",
        "text": [
          "Model tidak bisa membaca huruf. <b>Tokenizer</b> memotong teks menjadi potongan yang dikenalnya dan menukar masing-masing dengan angka.",
          "Prompt Ana menjadi 5 token: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          }
        ],
        "flows": [
          "teks"
        ],
        "callout": "ID GPT-2: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Setiap ID menjadi daftar angka",
        "text": [
          "Setiap ID memilih satu baris dari tabel. Baris itu adalah <b>embedding</b>: 4.096 angka yang mewakili token tersebut.",
          "Sekarang prompt-nya adalah 5 daftar berisi 4.096 angka, total 20.480 angka. Mulai dari sini, semuanya adalah aritmetika."
        ],
        "metrics": [
          {
            "label": "Angka per token",
            "value": "4.096"
          },
          {
            "label": "Untuk 5 token",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 ID"
        ]
      },
      {
        "title": "32 layer mencampur token",
        "text": [
          "Vektor-vektor itu melewati 32 <b>layer</b>. Di tiap layer, setiap token melihat token-token sebelumnya dan menarik apa yang dibutuhkannya, lalu diolah ulang.",
          "Di bagian atas, vektor pada <em>is</em> membawa makna \"ibu kota, dari Prancis, muncul berikutnya\"."
        ],
        "metrics": [
          {
            "label": "Layer",
            "value": "32"
          },
          {
            "label": "Parameter",
            "value": "7 miliar"
          }
        ],
        "flows": [
          "5 vektor"
        ]
      },
      {
        "title": "Satu skor untuk setiap token yang dikenal",
        "text": [
          "Hanya vektor terakhir yang dipakai. Ia diubah menjadi satu skor untuk masing-masing dari 32.000 token di vocabulary, lalu skornya menjadi <b>probabilitas</b> yang berjumlah 1.",
          "\" Paris\" mendapat 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (angka ilustrasi)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabulary",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "vektor akhir"
        ]
      },
      {
        "title": "Pilih, tambahkan, ulangi",
        "text": [
          "Model memilih \" Paris\" dan menambahkannya. Prompt sekarang menjadi 6 token, dan seluruh perjalanan berjalan lagi untuk mendapatkan token berikutnya.",
          "Satu token per putaran, sampai token berhenti atau batas panjang tercapai. Menghasilkan teks dengan cara ini disebut <b>autoregressive</b>."
        ],
        "takeaway": "LLM adalah sebuah loop: teks masuk, satu token keluar, tambahkan, ulangi.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Token sekarang",
            "value": "6"
          },
          {
            "label": "Token per putaran",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana meminta jawaban sepanjang 300 token. Kira-kira berapa kali putaran melewati 32 layer yang dilakukan model untuk menulisnya?",
        "options": [
          "1, seluruh jawaban keluar sekaligus",
          "Sekitar 32, satu per layer",
          "Sekitar 300, satu per token",
          "Sekitar 32.000, satu per token vocabulary"
        ],
        "why": "Setiap putaran menghasilkan satu token, yang ditambahkan sebelum putaran berikutnya. Jawaban 300 token butuh sekitar 300 putaran."
      },
      {
        "q": "Di mana pilihan model atas \" Paris\" sebenarnya terjadi?",
        "options": [
          "Tokenizer mencarinya di tabel fakta",
          "Vektor terakhir menjadi probabilitas atas semua 32.000 token dan satu dipilih",
          "Embedding \" France\" sudah berisi kata \" Paris\"",
          "Ke-32 layer masing-masing memilih satu kata"
        ],
        "why": "Hanya langkah terakhir yang memilih: skor untuk seluruh vocabulary menjadi probabilitas, lalu token berikutnya dipilih dari sana."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Model hanyalah kumpulan angka",
    "summary": "Model 7B adalah file 14 GB berisi 7 miliar angka. Kode yang sama dengan angka acak mengoceh; dengan angka terlatih ia menjawab \" Paris\".",
    "nodes": {
      "w": {
        "label": "File bobot",
        "sub": "7.000.000.000 angka"
      },
      "code": {
        "label": "Kode model",
        "sub": "beberapa ratus baris"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Output",
        "sub": "token berikutnya"
      },
      "lab": {
        "label": "Lab",
        "sub": "ribuan GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "muat",
      "c-o": "token",
      "l-w": "geser"
    },
    "steps": [
      {
        "title": "Unduh model, dapat satu file",
        "text": [
          "Unduh model \"7B\" dan kamu mendapat satu file besar. Di dalamnya ada 7 miliar angka yang disebut <b>bobot</b> (atau parameter).",
          "Tidak ada kata, tidak ada fakta, tidak ada aturan yang ditulis siapa pun. Hanya angka."
        ],
        "metrics": [
          {
            "label": "Bobot",
            "value": "7 miliar"
          }
        ]
      },
      {
        "title": "Setiap angka memakan 2 byte",
        "text": [
          "Setiap bobot disimpan sebagai angka 16-bit: 2 byte. 7 miliar × 2 byte = 14 GB, itulah sebabnya file model sangat besar.",
          "Bayangkan setiap bobot sebagai satu <b>kenop</b> pada papan mixer raksasa."
        ],
        "subs": {
          "w": "7 miliar kenop · 14 GB"
        },
        "metrics": [
          {
            "label": "Byte per angka",
            "value": "2"
          },
          {
            "label": "Ukuran file",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Kode kecil mengubah kenop menjadi jawaban",
        "text": [
          "<b>Kode model</b> sangat pendek: beberapa ratus baris yang mengalikan dan menjumlahkan angka-angka prompt dengan bobot.",
          "Kodenya sama untuk setiap model dengan bentuk ini. Kode menentukan cara berhitung; bobot menentukan apa yang keluar."
        ],
        "metrics": [
          {
            "label": "Kode",
            "value": "~ 300 baris"
          },
          {
            "label": "Bobot",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Kenop acak: omong kosong",
        "text": [
          "Setel semua 7 miliar kenop ke nilai acak lalu jalankan kode yang sama. Ana mendapat omong kosong.",
          "Di sinilah setiap model mulai: <b>inisialisasi acak</b>. Kodenya baik-baik saja; angka-angkanya belum berarti apa-apa."
        ],
        "subs": {
          "w": "nilai acak"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 dari 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Training hanya mengubah angkanya",
        "text": [
          "Lab memperlihatkan triliunan token teks kepada model. Setelah setiap batch, tiap kenop digeser sedikit menuju tebakan yang lebih baik.",
          "Itulah <b>training</b>. Ia tidak pernah menulis kode atau aturan; ia hanya mengubah 7 miliar angka tersebut."
        ],
        "subs": {
          "w": "dilatih 2 triliun token"
        },
        "metrics": [
          {
            "label": "Teks training",
            "value": "2 triliun token"
          },
          {
            "label": "Komputasi",
            "value": "GPU × minggu"
          }
        ],
        "flows": [
          "geser"
        ]
      },
      {
        "title": "Kenop terlatih: Paris",
        "text": [
          "Kode sama, prompt sama, angka baru. Sekarang output-nya adalah \" Paris\" dengan probabilitas 0,92.",
          "Jadi <b>model</b> adalah kode plus bobot, dan di bobotlah semua yang dipelajarinya tinggal. Tukar filenya, kamu menukar modelnya."
        ],
        "takeaway": "Kode sama, angka berbeda, model berbeda. Training hanya mengubah angkanya.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dua perusahaan merilis model 7B yang memakai kode model yang persis sama. Mengapa perilakunya bisa sangat berbeda?",
        "options": [
          "Salah satunya pasti diam-diam mengubah kodenya",
          "Bobot mereka berbeda, karena dilatih dengan data yang berbeda",
          "Satu file berukuran 14 GB dan satunya lagi 7 GB",
          "Mereka memakai tokenizer berbeda; bobot tidak berpengaruh"
        ],
        "why": "Perilaku tinggal di bobot. Arsitektur sama dengan data training berbeda menghasilkan angka berbeda, sehingga menjadi model berbeda."
      },
      {
        "q": "Model 13 miliar parameter disimpan dengan 2 byte per bobot. Kira-kira berapa ukuran filenya?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 miliar bobot × 2 byte = 26 miliar byte ≈ 26 GB. Parameter × byte per parameter menghasilkan ukurannya."
      }
    ]
  }
});
