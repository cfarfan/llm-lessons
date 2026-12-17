// Bahasa Indonesia: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Token berpikir adalah memori kerja",
    "summary": "Ana menanyakan 17 × 24: jika langsung dijawab sekali jalan model salah, tapi jika ditulis langkah demi langkah ia mencapai 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tanya hitungan"
      },
      "model": {
        "label": "Model chat",
        "sub": "32 layer per token"
      },
      "direct": {
        "label": "Jawaban langsung",
        "sub": "tanpa langkah tertulis"
      },
      "pad": {
        "label": "Kertas coretan",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Jawaban akhir",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "langsung",
      "m-p": "tulis",
      "p-m": "baca lagi",
      "m-f": "jawaban"
    },
    "steps": [
      {
        "title": "Kerja yang sama untuk setiap token",
        "text": [
          "Ana bertanya ke model chat: \"Berapa 17 × 24?\" Model membuat satu token pada satu waktu.",
          "Setiap token mendapat tepat satu <b>forward pass</b>: 32 layer yang sama, jumlah hitungan yang sama, baik token itu \"the\" maupun bagian tersulit dari sebuah hitungan."
        ],
        "metrics": [
          {
            "label": "Layer per token",
            "value": "32"
          },
          {
            "label": "Pertanyaan",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Menjawab langsung sering salah",
        "text": [
          "Jika diminta menjawab langsung, model harus menyelesaikan seluruh perkalian dalam lintasan untuk satu atau dua token pertama jawaban.",
          "<b>Anggaran tetap</b> itu tidak cukup di sini: ia menulis 418, yang terlihat meyakinkan tapi salah."
        ],
        "subs": {
          "direct": "418 (salah)"
        },
        "metrics": [
          {
            "label": "Jawaban",
            "value": "418"
          },
          {
            "label": "Benar",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Tulis langkah-langkahnya dulu",
        "text": [
          "Sekarang model menuliskan cara kerjanya dulu: \"17 × 20 = 340\". Penalaran tertulis ini adalah <b>chain of thought</b>.",
          "Tiap langkah cukup kecil untuk benar dalam beberapa lintasan, dan setiap token tertulis membeli satu forward pass tambahan."
        ],
        "metrics": [
          {
            "label": "Langkah 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Token yang ditulis dibaca kembali",
        "text": [
          "Setiap token baru memperhatikan semua token sebelumnya, jadi \"340\" tetap tersedia sementara model menghitung \"17 × 4 = 68\".",
          "Teks yang ditulisnya berperan sebagai <b>memori kerja</b>: hasil parsial tersimpan di halaman, tidak dipadatkan ke dalam satu lintasan."
        ],
        "takeaway": "Apa yang ditulis model bisa ia baca kembali pada token berikutnya.",
        "subs": {
          "pad": "340 dan 68"
        },
        "metrics": [
          {
            "label": "Langkah 1",
            "value": "340"
          },
          {
            "label": "Langkah 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Lebih banyak token, lebih banyak komputasi, jawaban benar",
        "text": [
          "Menjumlahkan dua hasil tersimpan, 340 + 68, menghasilkan 408. Benar.",
          "<b>Token berpikir</b> tambahan ini memakan waktu, tetapi memungkinkan model mencurahkan lebih banyak komputasi untuk soal sulit dan menyimpan hasil parsialnya."
        ],
        "takeaway": "Token berpikir menukar waktu dengan komputasi dan memori.",
        "metrics": [
          {
            "label": "Langsung",
            "value": "418 ✗"
          },
          {
            "label": "Ditulis",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah model menjawab \"Berapa 38 × 46?\" salah saat diminta hanya menulis angkanya, tapi benar saat boleh menuliskan caranya. Mengapa?",
        "options": [
          "Menulis cara kerja membuat forward pass tiap token lebih besar",
          "Tiap langkah tertulis menambah forward pass dan menyimpan hasil parsial di teks yang dibaca kembali",
          "Menulis cara kerja menyalakan kalkulator bawaan",
          "Jawaban angka saja memakai model lebih kecil"
        ],
        "why": "Komputasi per token itu tetap. Lebih banyak token berarti lebih banyak lintasan, dan langkah tertulis bertahan di konteks sebagai memori kerja."
      }
    ]
  },
  "test-time-compute": {
    "title": "Belanjakan lebih banyak saat menjawab",
    "summary": "Model yang sama mendapat lebih banyak token berpikir atau percobaan: soal sulit naik dari 20% ke 78% benar, soal mudah tetap di tempatnya, dan tagihannya membengkak.",
    "nodes": {
      "easy": {
        "label": "Soal mudah",
        "sub": "ibu kota Prancis?",
        "tag": "Ana bertanya"
      },
      "hard": {
        "label": "Soal sulit",
        "sub": "geometri olimpiade",
        "tag": "Ana bertanya"
      },
      "model": {
        "label": "Model sama",
        "sub": "berpikir 0 token"
      },
      "vote": {
        "label": "Voting mayoritas",
        "sub": "jawaban tersering"
      },
      "eacc": {
        "label": "Mudah: benar",
        "sub": "95% dari waktu"
      },
      "hacc": {
        "label": "Sulit: benar",
        "sub": "20% dari waktu"
      },
      "rule": {
        "label": "Belanja di tempat tepat",
        "sub": "mudah: jawab langsung · sulit: pikir"
      }
    },
    "edges": {
      "m-e": "jawaban",
      "m-h": "jawaban"
    },
    "steps": [
      {
        "title": "Dua pertanyaan, tanpa berpikir",
        "text": [
          "Ana memberi satu model dua pertanyaan dan memintanya langsung menjawab. Pada soal mudah ia benar 95%; pada soal geometri sulit, 20%.",
          "Berapa banyak token yang boleh dipikirkannya dulu adalah <b>anggaran berpikir</b>. Di sini nol. (Semua angka kurva di pelajaran ini bersifat ilustrasi.)"
        ],
        "metrics": [
          {
            "label": "Token berpikir",
            "value": "0"
          },
          {
            "label": "Sulit benar",
            "value": "20%"
          }
        ],
        "flows": [
          "mudah",
          "sulit",
          "Paris",
          "tebak"
        ]
      },
      {
        "title": "Berpikir 1.000 token dulu",
        "text": [
          "Sekarang tiap jawaban boleh didahului 1.000 token berpikir. Soal sulit melonjak ke 45%; soal mudah hampir tak bergerak, 95% ke 96%.",
          "Komputasi yang dibelanjakan saat menjawab, bukan saat training, disebut <b>test-time compute</b>."
        ],
        "subs": {
          "model": "berpikir 1.000 token",
          "eacc": "96% dari waktu",
          "hacc": "45% dari waktu"
        },
        "metrics": [
          {
            "label": "Token berpikir",
            "value": "1.000"
          },
          {
            "label": "Sulit benar",
            "value": "45%"
          },
          {
            "label": "Tunggu",
            "value": "≈ 4 dtk"
          }
        ],
        "flows": [
          "sulit",
          "1.000 token"
        ]
      },
      {
        "title": "Sepuluh kali lebih banyak, kenaikan lebih kecil",
        "text": [
          "Pada 10.000 token soal sulit mencapai 70%. Sepuluh kali lipat token membeli 25 poin tambahan, sama dengan yang dibeli 1.000 token pertama.",
          "Kurva yang melandai itu adalah <b>diminishing returns</b>. Pada kecepatan terbaik 240 token/dtk, Ana kini menunggu setidaknya 42 detik."
        ],
        "subs": {
          "model": "berpikir 10.000 token",
          "hacc": "70% dari waktu"
        },
        "metrics": [
          {
            "label": "Token berpikir",
            "value": "10.000"
          },
          {
            "label": "Sulit benar",
            "value": "70%"
          },
          {
            "label": "Tunggu",
            "value": "≈ 42 dtk"
          }
        ],
        "flows": [
          "sulit",
          "10.000 token"
        ]
      },
      {
        "title": "Atau tanya 8 kali lalu voting",
        "text": [
          "Cara lain membelanjakan komputasi: ambil 8 sampel jawaban dan pilih yang paling sering muncul. Jawaban salah menyebar; jawaban benar cenderung sepakat.",
          "<b>Majority voting</b> ini mengangkat soal sulit ke 78%, dengan 8 sampel masing-masing 10.000 token: 8 kali jumlah token."
        ],
        "subs": {
          "hacc": "78% dari waktu"
        },
        "metrics": [
          {
            "label": "Sampel",
            "value": "8"
          },
          {
            "label": "Sulit benar",
            "value": "78%"
          },
          {
            "label": "Token",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 jawaban",
          "5 dari 8 sepakat"
        ]
      },
      {
        "title": "Belanjakan di tempat yang sepadan",
        "text": [
          "Berpikir 10.000 token tentang ibu kota Prancis tetap memberi 96%, dengan biaya jauh lebih mahal.",
          "Jadi model penalaran memakai <b>anggaran adaptif</b>: jawab soal mudah langsung dan berpikir panjang hanya pada soal sulit. Banyak API membiarkanmu mengatur tingkat usahanya."
        ],
        "takeaway": "Berpikir lebih lama membantu soal sulit, memakan waktu dan biaya, dan tidak berguna untuk soal mudah.",
        "subs": {
          "model": "anggaran per soal",
          "eacc": "95%, tanpa berpikir"
        },
        "metrics": [
          {
            "label": "Mudah, 0 token",
            "value": "95%"
          },
          {
            "label": "Mudah, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "mudah",
          "Paris, sekarang"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bot support menjawab \"Jam berapa kalian buka?\" dengan tingkat penalaran disetel maksimal. Apa yang berubah?",
        "options": [
          "Jawaban menjadi jauh lebih akurat",
          "Sedikit sekali peningkatan akurasi, tetapi balasan lebih lambat dan lebih mahal",
          "Model mempelajari jam buka lebih baik untuk lain kali",
          "Tidak ada: token berpikir gratis"
        ],
        "why": "Test-time compute sepadan untuk soal sulit. Pencarian mudah sudah benar sejak awal, jadi berpikir ekstra hanya menambah latensi dan biaya token."
      },
      {
        "q": "Mengapa memilih jawaban tersering dari 8 sampel mengalahkan satu sampel saja pada soal matematika sulit?",
        "options": [
          "Kedelapan sampel dirata-ratakan menjadi satu angka lebih baik",
          "Jawaban salah cenderung berbeda-beda satu sama lain, sedangkan jawaban benar cenderung sama",
          "Mengambil 8 sampel melatih ulang model"
        ],
        "why": "Kesalahan menyebar ke banyak jawaban salah; jalur penalaran yang benar mengerucut ke hasil yang sama, sehingga voting memenangkan hasil itu."
      }
    ]
  }
});
