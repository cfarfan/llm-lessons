// Bahasa Indonesia: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmark, dan bagaimana ia bocor",
    "summary": "Model baru meraih 90% pada benchmark matematika publik, lalu 60% pada penulisan ulang soal yang sama: ujiannya telah bocor ke data training.",
    "nodes": {
      "bench": {
        "label": "Benchmark mat",
        "sub": "1.000 soal + jawaban"
      },
      "web": {
        "label": "Web crawl",
        "sub": "teks training"
      },
      "model": {
        "label": "Model baru",
        "sub": "dari lab"
      },
      "score": {
        "label": "Skor",
        "sub": "90% di benchmark"
      },
      "fresh": {
        "label": "Tulis ulang baru",
        "sub": "skill sama, kalimat baru"
      }
    },
    "edges": {
      "b-m": "soal",
      "m-s": "dinilai",
      "b-w": "diunggah online",
      "w-m": "dilatih",
      "f-m": "tes baru"
    },
    "steps": [
      {
        "title": "Tes tetap dengan jawaban diketahui",
        "text": [
          "<b>Benchmark</b> adalah kumpulan soal tetap dengan jawaban diketahui: di sini 1.000 soal matematika. Setiap lab menjalankannya dan mendapat angka yang bisa dibandingkan.",
          "Model baru lab menjawabnya dan skrip memeriksa tiap jawaban. Skornya 90% (angka ilustrasi)."
        ],
        "metrics": [
          {
            "label": "Soal",
            "value": "1.000"
          },
          {
            "label": "Skor",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 soal",
          "jawaban"
        ]
      },
      {
        "title": "Tesnya bersifat publik",
        "text": [
          "Benchmark itu dipublikasikan bertahun-tahun lalu. Soal-soalnya, lengkap dengan pembahasan, kini ada di makalah, repo GitHub, dan forum.",
          "Apa pun yang publik berakhir di web crawl. Itu adalah <b>kebocoran</b>: soal ujian tergeletak di tempat murid belajar."
        ],
        "subs": {
          "web": "memuat soal tes"
        },
        "metrics": [
          {
            "label": "Skor",
            "value": "90%"
          }
        ],
        "flows": [
          "soal + jawaban"
        ]
      },
      {
        "title": "Model mempelajari soal ujiannya",
        "text": [
          "Lab melakukan pre-training pada crawl itu, sehingga model sudah membaca banyak soal tes berdampingan dengan jawabannya.",
          "Data tes di dalam data training adalah <b>kontaminasi</b>. Model bisa mengingat jawabannya alih-alih menyelesaikan soal, dan skor tak lagi membedakan keduanya."
        ],
        "subs": {
          "score": "90%, tapi mengapa?"
        },
        "metrics": [
          {
            "label": "Skor",
            "value": "90%?"
          }
        ],
        "flows": [
          "hafalan"
        ]
      },
      {
        "title": "Penulisan ulang baru mengungkap kebenaran",
        "text": [
          "Tulis ulang 1.000 soal yang sama dengan angka dan kalimat baru: kemampuan sama, tingkat kesulitan sama, belum pernah online.",
          "Pada versi <b>held-out</b> ini model hanya meraih 60%. Tiga puluh poin dari skor lama adalah ingatan, bukan matematika."
        ],
        "takeaway": "Penurunan tajam pada penulisan ulang berarti model pernah melihat tesnya.",
        "subs": {
          "score": "60% pada tulis ulang"
        },
        "metrics": [
          {
            "label": "Set bocor",
            "value": "90%"
          },
          {
            "label": "Set baru",
            "value": "60%"
          },
          {
            "label": "Selisih",
            "value": "30 poin"
          }
        ],
        "flows": [
          "soal baru",
          "jawaban"
        ]
      },
      {
        "title": "Jauhkan tes dari data training",
        "text": [
          "Lab melawannya dengan <b>dekontaminasi</b>: cari soal tes di teks training (rangkaian kata panjang yang cocok) lalu hapus.",
          "Evaluator juga menyimpan set tes privat dan menulis soal baru setelah tanggal training model."
        ],
        "takeaway": "Benchmark hanya mengukur kemampuan selama model belum pernah melihatnya.",
        "subs": {
          "web": "soal tes dihapus"
        },
        "labels": {
          "b-w": "disaring keluar"
        },
        "metrics": [
          {
            "label": "Percaya skor jika",
            "value": "tes tak terlihat"
          }
        ],
        "flows": [
          "teks bersih"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model meraih 95% pada benchmark coding terbitan 2021 dan 55% pada benchmark baru bulan lalu di level sama. Apa alasan paling mungkin?",
        "options": [
          "Benchmark baru lebih sulit secara kebetulan",
          "Benchmark 2021 bocor ke dalam data training",
          "Model memburuk sejak 2021",
          "Benchmark coding selalu penuh noise"
        ],
        "why": "Kemampuan sama, level sama, selisih besar: tes lama kemungkinan ada di web dan data training, jadi sebagian dari 95% adalah hafalan."
      },
      {
        "q": "Kamu ingin tahu apakah skor 90% itu nyata. Apa pemeriksaan kuat yang paling murah?",
        "options": [
          "Jalankan benchmark yang sama lagi",
          "Nilai pada versi tulis ulang soal yang tidak mungkin pernah dilihat model",
          "Tanya model apakah ia pernah melihat tesnya"
        ],
        "why": "Menjalankan ulang mengulangi kontaminasi yang sama, dan model tidak bisa melaporkan dengan andal apa yang dilatih padanya. Versi baru yang belum dilihat mengukur kemampuan asli."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: seberapa terkejut modelnya",
    "summary": "Base model membaca teks held-out yang belum pernah dilatih padanya: rata-rata loss 1,386 per token menjadi perplexity 4, seragu memilih di antara 4 pilihan setara.",
    "nodes": {
      "text": {
        "label": "Teks held-out",
        "sub": "tak pernah dilatih"
      },
      "model": {
        "label": "Model A",
        "sub": "base model"
      },
      "probs": {
        "label": "p(token benar)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Rata-rata loss",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Model B",
        "sub": "base model"
      },
      "note": {
        "label": "Bukan skor chat",
        "sub": "tak ukur kegunaan"
      }
    },
    "edges": {
      "t-m": "baca",
      "m-p": "tebak",
      "p-l": "−ln, rata2",
      "l-p": "e^loss",
      "t-b": "teks sama",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Nilai setiap tebakan pada teks baru",
        "text": [
          "Beri base model teks yang tidak pernah dilatih padanya lalu cek, di tiap posisi, berapa probabilitas yang diberikannya pada token yang benar-benar muncul berikutnya.",
          "Di sini empat posisi mendapat 0,5; 0,5; 0,125; dan 0,125. Probabilitas rendah berarti model kaget: <b>kejutan</b> tinggi."
        ],
        "metrics": [
          {
            "label": "Posisi",
            "value": "4"
          },
          {
            "label": "p terendah",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 token",
          "p = 0,5; 0,125…"
        ]
      },
      {
        "title": "Ubah tebakan menjadi satu loss",
        "text": [
          "Loss tiap posisi adalah −ln p, sama seperti pre-training: 0,693; 0,693; 2,079; dan 2,079. Totalnya 5,545.",
          "Dibagi 4 posisi, hasilnya <b>rata-rata loss</b> (cross-entropy) sebesar 1,386 per token."
        ],
        "subs": {
          "loss": "1,386 per token"
        },
        "metrics": [
          {
            "label": "Jumlah loss",
            "value": "5,545"
          },
          {
            "label": "Rata-rata",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Balikkan logaritmanya",
        "text": [
          "Pangkatkan e dengan rata-rata loss: <code>e^1.386 = 4.0</code>. Angka itu adalah <b>perplexity</b>.",
          "Informasinya sama dengan loss, dalam skala yang mudah dibayangkan orang."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Rata-rata loss",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Apa arti \"4\"",
        "text": [
          "Perplexity 4 berarti rata-rata model seragu seolah memilih di antara 4 token yang sama besar kemungkinannya.",
          "Bayangkan sebagai <b>faktor percabangan</b> model. Model sempurna berskor 1; model yang menebak acak dari 32.000 token berskor 32.000. Makin rendah makin baik."
        ],
        "takeaway": "Perplexity = e^(rata-rata loss): jumlah pilihan setara yang dirasakan model.",
        "subs": {
          "ppl": "4,0: seperti 4 pilihan setara"
        },
        "metrics": [
          {
            "label": "Sempurna",
            "value": "1"
          },
          {
            "label": "Model ini",
            "value": "4,0"
          },
          {
            "label": "Tebak acak",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Bandingkan model pada teks yang sama",
        "text": [
          "Model B membaca teks yang sama dan rata-rata loss-nya 1,792: perplexity <code>e^1.792 = 6.0</code>. Model A memprediksi teks ini lebih baik.",
          "Perbandingan hanya adil dengan teks sama dan <b>tokenizer sama</b>: tokenizer dengan token lebih panjang punya tebakan lebih sedikit tapi lebih sulit."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "4,0"
          },
          {
            "label": "Model B",
            "value": "6,0"
          }
        ],
        "flows": [
          "4 token sama",
          "6,0"
        ]
      },
      {
        "title": "Apa yang tidak bisa ia beri tahu",
        "text": [
          "Perplexity mengukur seberapa baik model memprediksi teks. Ia tidak mengukur apakah jawaban chat membantu, benar, atau aman.",
          "Setelah alignment, model chat sering punya perplexity <em>lebih tinggi</em> pada teks web namun jauh lebih berguna. Pakai untuk <b>base model</b>; nilai model chat dengan tes lain."
        ],
        "takeaway": "Perplexity lebih rendah = prediksi token berikutnya lebih baik, bukan asisten lebih baik.",
        "metrics": [
          {
            "label": "Cocok untuk",
            "value": "base model"
          },
          {
            "label": "Bukan untuk",
            "value": "kualitas chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pada teks held-out dan tokenizer yang sama, model X punya perplexity 8 dan model Y punya perplexity 5. Apa yang bisa kamu simpulkan?",
        "options": [
          "X lebih baik: angka lebih tinggi berarti pengetahuan lebih banyak",
          "Y memprediksi teks ini lebih baik",
          "Y pasti menjadi chatbot yang lebih membantu",
          "Tidak ada: perplexity tidak pernah bisa dibandingkan"
        ],
        "why": "Perplexity lebih rendah berarti lebih sedikit terkejut pada token berikutnya yang benar. Ia tidak mengatakan apa pun secara langsung soal kegunaan chat."
      },
      {
        "q": "Rata-rata loss sebuah model pada suatu teks adalah ln 2 ≈ 0,693. Berapa perplexity-nya?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity adalah e pangkat rata-rata loss, dan e^(ln 2) = 2: seragu lemparan koin antara dua token."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: orang memilih, rating mengikuti",
    "summary": "Ana membandingkan dua jawaban anonim dan memilih yang kurang diunggulkan: Model B (1.200) mengalahkan Model A (1.250), dan rating keduanya bergeser 18 poin.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tanya, baca, pilih"
      },
      "arena": {
        "label": "Arena",
        "sub": "sembunyikan nama"
      },
      "a": {
        "label": "Model A",
        "sub": "rating 1.250"
      },
      "b": {
        "label": "Model B",
        "sub": "rating 1.200"
      },
      "board": {
        "label": "Papan peringkat",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "suara"
    },
    "steps": [
      {
        "title": "Prompt sama, dua model tersembunyi",
        "text": [
          "Ana mengetik prompt ke Arena. Arena mengirimnya ke dua model acak dan menyembunyikan mana yang mana.",
          "<b>Perbandingan buta</b> ini mencegah nama merek memengaruhi pilihan."
        ],
        "subs": {
          "a": "tampil \"Asisten 1\"",
          "b": "tampil \"Asisten 2\""
        },
        "metrics": [
          {
            "label": "Nama tampil",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana memilih jawaban yang lebih baik",
        "text": [
          "Kedua jawaban muncul berdampingan. Ana merasa Asisten 2 lebih baik lalu mengkliknya.",
          "Satu <b>suara berpasangan</b> hanya menyatakan \"yang ini mengalahkan yang itu\", yang mudah dinilai siapa saja."
        ],
        "flows": [
          "jawaban 1",
          "jawaban 2",
          "2 lebih baik"
        ],
        "callout": "Jawaban 2 lebih jelas. Suara: 2"
      },
      {
        "title": "Rating memprediksi sebaliknya",
        "text": [
          "Nama dibuka: Asisten 2 adalah Model B, rating 1.200, melawan Model A di 1.250 (rating ilustrasi). Selisih 50 poin berarti A diperkirakan menang 57%.",
          "Perkiraan itu adalah <b>skor harapan</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> untuk A, 0,43 untuk B."
        ],
        "subs": {
          "a": "rating 1.250",
          "b": "rating 1.200"
        },
        "metrics": [
          {
            "label": "Harapan A",
            "value": "57%"
          },
          {
            "label": "Harapan B",
            "value": "43%"
          }
        ]
      },
      {
        "title": "Suara menggeser kedua rating",
        "text": [
          "Pembaruan <b>rating Elo</b> menggeser tiap model sebesar K × (hasil − harapan). Dengan K = 32: B naik 32 × (1 − 0,43) ≈ 18, A turun sama besar.",
          "Papan: B 1.218, A 1.232 (K = 32 bersifat ilustrasi). Arena masa kini menghitung ulang semua suara sekaligus dengan model Bradley–Terry; skala sama, logika sama."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "rating 1.232",
          "b": "rating 1.218"
        },
        "metrics": [
          {
            "label": "Model B",
            "value": "+18"
          },
          {
            "label": "Model A",
            "value": "−18"
          }
        ],
        "flows": [
          "B menang"
        ]
      },
      {
        "title": "Kejutan lebih berbobot",
        "text": [
          "Andaikan A menang sesuai perkiraan, ia hanya naik 32 × (1 − 0,57) ≈ 14. Hasil yang sudah diduga rating memberi sedikit informasi baru.",
          "<b>Kejutan (upset)</b>, saat model berating lebih rendah menang, menggeser rating lebih banyak. Menang melawan model kuat lebih bernilai daripada melawan yang lemah."
        ],
        "takeaway": "Perubahan rating = K × (hasil − harapan): kejutan mendorong pembaruan.",
        "metrics": [
          {
            "label": "Kejutan (B menang)",
            "value": "±18"
          },
          {
            "label": "Terduga (A menang)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Jutaan suara, satu peringkat",
        "text": [
          "Setelah jutaan suara pada prompt nyata, rating mengendap menjadi papan peringkat yang sulit dimenangkan dengan menghafal tes.",
          "Titik lemahnya adalah <b>bias gaya</b>: pemilih cenderung menyukai jawaban panjang, percaya diri, dan rapi, meski jawaban singkat lebih benar. Arena kini menyediakan peringkat terkontrol-gaya untuk mengoreksinya."
        ],
        "takeaway": "Arena memeringkat apa yang disukai orang, yang dekat tetapi tidak sama dengan apa yang benar.",
        "metrics": [
          {
            "label": "Prompt",
            "value": "pengguna nyata"
          },
          {
            "label": "Waspadai",
            "value": "bias gaya"
          }
        ],
        "flows": [
          "suara",
          "update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model berating 1.400 mengalahkan model berating 1.100. Seberapa besar rating keduanya bergeser?",
        "options": [
          "Banyak, karena selisihnya besar",
          "Sangat sedikit, karena hasilnya sudah diperkirakan",
          "Tidak bergeser sama sekali: hanya kejutan yang mengubah rating",
          "Persis K poin masing-masing"
        ],
        "why": "Dengan selisih 300 poin, unggulan diperkirakan menang sekitar 85%, jadi K × (1 − 0,85) adalah perubahan kecil."
      },
      {
        "q": "Mengapa Arena menyembunyikan nama model sampai setelah memilih?",
        "options": [
          "Untuk menghemat ruang layar",
          "Agar orang menilai jawabannya, bukan mereknya",
          "Karena model-modelnya tidak punya nama"
        ],
        "why": "Nama yang dikenal membias suara ke model terkenal; pasangan buta membuat suara mengukur jawabannya sendiri."
      }
    ]
  }
});
