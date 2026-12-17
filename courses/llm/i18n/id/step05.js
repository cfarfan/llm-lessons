// Bahasa Indonesia: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Dari web menjadi data training",
    "summary": "Lab merayapi 100 halaman web dan hanya menyimpan sekitar 15: filter bahasa, kualitas, dan duplikat membuang sebagian besar web sebelum satu token pun dilatih.",
    "nodes": {
      "web": {
        "label": "Web crawl",
        "sub": "100 halaman"
      },
      "ext": {
        "label": "Ekstrak",
        "sub": "HTML → teks"
      },
      "lang": {
        "label": "Bahasa",
        "sub": "simpan Inggris"
      },
      "qual": {
        "label": "Kualitas",
        "sub": "aturan + classifier"
      },
      "dedup": {
        "label": "Dedup",
        "sub": "buang duplikat mirip"
      },
      "pii": {
        "label": "Data pribadi",
        "sub": "email, IP"
      },
      "tok": {
        "label": "Tokenisasi",
        "sub": "teks → ID"
      },
      "out": {
        "label": "Set training",
        "sub": "15 halaman tersisa"
      },
      "bin": {
        "label": "Dibuang",
        "sub": "0 halaman"
      }
    },
    "edges": {
      "q-d": "30 halaman"
    },
    "steps": [
      {
        "title": "Rayapi, lalu kupas HTML-nya",
        "text": [
          "Lab mulai dari <b>web crawl</b> seperti Common Crawl, miliaran halaman tersimpan sebagai HTML mentah. Ikuti 100 di antaranya (angka ilustrasi).",
          "Pertama teks diekstrak: menu, iklan, skrip, dan footer dipotong."
        ],
        "metrics": [
          {
            "label": "Halaman",
            "value": "100"
          }
        ],
        "flows": [
          "100 halaman"
        ]
      },
      {
        "title": "Simpan bahasa yang tepat",
        "text": [
          "<b>Pengenal bahasa</b> cepat melabeli setiap halaman. Untuk model berbahasa Inggris utama, 45 dari 100 halaman berbahasa lain lalu disisihkan."
        ],
        "subs": {
          "lang": "55 Inggris",
          "bin": "45 halaman"
        },
        "metrics": [
          {
            "label": "Halaman tersisa",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 lainnya"
        ]
      },
      {
        "title": "Buang sampah",
        "text": [
          "Aturan dan <b>quality classifier</b> menyingkirkan spam, daftar kata, teks rusak, dan halaman yang sebagian besar boilerplate. 25 halaman lagi dibuang.",
          "FineWeb menemukan langkah ini sebagai salah satu pengungkit terbesar bagi kualitas model."
        ],
        "subs": {
          "qual": "30 halaman bagus",
          "bin": "70 halaman"
        },
        "metrics": [
          {
            "label": "Halaman tersisa",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 sampah"
        ]
      },
      {
        "title": "Singkirkan salinan mirip",
        "text": [
          "Artikel, lisensi, atau halaman produk yang sama muncul di ribuan situs. Deteksi <b>near-duplicate</b> (MinHash) hanya menyimpan satu salinan. Di sini separuh dari 30 halaman adalah salinan.",
          "Teks berulang memboroskan komputasi dan dihafal kata demi kata."
        ],
        "subs": {
          "dedup": "15 halaman unik",
          "bin": "85 halaman"
        },
        "metrics": [
          {
            "label": "Halaman tersisa",
            "value": "15"
          },
          {
            "label": "Dibuang",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 salinan"
        ]
      },
      {
        "title": "Samarkan data pribadi",
        "text": [
          "Halaman bisa memuat alamat email dan IP. <b>PII</b> (personally identifiable information) ini diganti placeholder agar model tidak mempelajari dan mengulanginya."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenisasi dalam skala web",
        "text": [
          "Akhirnya teks menjadi ID token. Dikerjakan sungguhan, inilah <b>FineWeb</b>: 96 snapshot Common Crawl disaring menjadi sekitar 15 triliun token, sekelas dengan ~15 triliun milik Llama 3."
        ],
        "takeaway": "Sebagian besar web dibuang. Yang tersisa lebih bersih, bukan sekadar lebih kecil.",
        "metrics": [
          {
            "label": "Disimpan",
            "value": "15 dari 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 T token"
          }
        ],
        "flows": [
          "teks",
          "ID token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Satu resep masakan disalin ke 2.000 situs web dalam crawl. Mengapa menghapus semuanya kecuali satu salinan?",
        "options": [
          "Resep tidak boleh masuk data training",
          "Model akan menghabiskan komputasi 2.000 kali untuknya dan cenderung menghafalnya kata demi kata",
          "Duplikat membuat tokenizer lebih lambat"
        ],
        "why": "Deduplikasi menghemat komputasi dan mengurangi hafalan mentah; melihat teks yang sama sekali mengajarkan hampir sebanyak melihatnya 2.000 kali."
      },
      {
        "q": "Lab A melatih dengan 2 triliun token tanpa saring; lab B dengan 1 triliun token tersaring baik, dengan komputasi sama. Mana yang biasanya berskor lebih tinggi?",
        "options": [
          "Lab A: data lebih banyak selalu menang",
          "Lab B: penyaringan kualitas biasanya mengalahkan ukuran mentah",
          "Skornya sama"
        ],
        "why": "Dataset seperti FineWeb menunjukkan penyaringan dan deduplikasi yang cermat menaikkan skor benchmark pada anggaran training yang sama."
      }
    ]
  },
  "next-token-loss": {
    "title": "Satu-satunya pelajaran: tebak token berikutnya",
    "summary": "Tiap token berikutnya dalam \"The capital of France is Paris\" adalah satu tes, dinilai dengan −ln dari probabilitas yang diberikan model: 4,6 pada 0,01; 0,08 pada 0,92.",
    "nodes": {
      "text": {
        "label": "Teks training",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Model 7B",
        "sub": "sedang dilatih"
      },
      "pred": {
        "label": "Tebakannya setelah \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(token benar)"
      },
      "all": {
        "label": "Satu teks, 5 tes",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "baca",
      "m-p": "tebak",
      "p-l": "skor",
      "l-m": "gradien"
    },
    "steps": [
      {
        "title": "Sembunyikan kata berikutnya, lalu tebak",
        "text": [
          "Pre-training punya satu tugas: <b>prediksi token berikutnya</b>. Model membaca \"The capital of France is\" dan harus memberi probabilitas ke tiap satu dari 32.000 token untuk apa yang muncul berikutnya.",
          "Teksnya sendiri menyimpan jawabannya: \" Paris\". Tidak butuh label."
        ],
        "metrics": [
          {
            "label": "Pilihan",
            "value": "32.000"
          },
          {
            "label": "Jawaban benar",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 token",
          "32.000 prob"
        ]
      },
      {
        "title": "Di awal: 0,01 untuk jawaban benar",
        "text": [
          "Di awal training model hanya memberi \" Paris\" 0,01. <b>Loss</b> adalah −ln dari probabilitas untuk token yang benar: −ln 0,01 ≈ 4,6.",
          "Probabilitas kecil pada jawaban benar berarti loss besar."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Geser setiap bobot",
        "text": [
          "Backpropagation menemukan <b>gradien</b>: ke arah mana tiap dari 7 miliar bobot harus bergerak agar \" Paris\" sedikit lebih mungkin. Satu langkah kecil diambil.",
          "Setiap bobot bergeser sedikit; tidak ada satu bobot pun yang \"menyimpan\" jawabannya."
        ],
        "subs": {
          "model": "bobot digeser"
        },
        "flows": [
          "geser 7M bobot"
        ]
      },
      {
        "title": "Belakangan: 0,92, dan loss kecil",
        "text": [
          "Setelah banyak <b>langkah training</b> pada banyak teks, model memberi \" Paris\" 0,92. Sekarang loss-nya −ln 0,92 ≈ 0,08.",
          "Loss baru mencapai 0 jika model yakin dan benar, sehingga ia terus terdorong menuju token yang benar."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "sedang dilatih"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Setiap posisi adalah satu tes",
        "text": [
          "Lintasan yang sama menilai setiap posisi sekaligus: 6 token memberi 5 tebakan, masing-masing dinilai dengan cara sama. Causal mask mencegah tiap tebakan melihat jawabannya.",
          "Inilah pembelajaran <b>self-supervised</b>: teks menilai dirinya sendiri."
        ],
        "metrics": [
          {
            "label": "Tes per lintasan",
            "value": "5"
          }
        ],
        "flows": [
          "6 token"
        ]
      },
      {
        "title": "Triliunan tes kecil",
        "text": [
          "Model Llama 2 7B melihat 2 triliun token, jadi kira-kira 2 triliun tes seperti ini. Rata-rata loss dalam satu batch adalah <b>kurva training</b> yang diamati lab terus turun."
        ],
        "takeaway": "Pre-training adalah satu pertanyaan yang diajukan triliunan kali: apa berikutnya?",
        "subs": {
          "loss": "rata-rata batch"
        },
        "metrics": [
          {
            "label": "Token dilihat",
            "value": "2 triliun"
          },
          {
            "label": "Tugas",
            "value": "token berikut"
          }
        ],
        "flows": [
          "batch",
          "update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model memberi token berikutnya yang benar probabilitas 0,5. Berapa loss untuk posisi itu (logaritma natural)?",
        "options": [
          "0,5",
          "sekitar 0,69",
          "1,0",
          "sekitar 4,6"
        ],
        "why": "Loss = −ln p(benar) = −ln 0,5 ≈ 0,69. Nilainya 0 hanya saat p = 1 dan tumbuh cepat saat p turun (4,6 pada 0,01)."
      },
      {
        "q": "Satu dokumen training punya 1.000 token. Berapa banyak tebakan token berikutnya yang dinilai dalam satu forward pass?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Setiap posisi kecuali yang terakhir memprediksi token setelahnya, semuanya paralel berkat causal mask."
      }
    ]
  },
  "scaling-laws": {
    "title": "Lebih besar, lebih banyak data, lebih banyak komputasi",
    "summary": "Loss turun secara terprediksi mengikuti ukuran, data, dan komputasi: lab merencanakan run 7B dari run kecil, dan melihat mengapa Llama 2 memakai 2 triliun token, bukan 140 miliar.",
    "nodes": {
      "small": {
        "label": "Run kecil",
        "sub": "jauh lebih murah"
      },
      "law": {
        "label": "Scaling law",
        "sub": "loss vs komputasi"
      },
      "big": {
        "label": "Run besar",
        "sub": "loss diprediksi"
      },
      "n": {
        "label": "Parameter N",
        "sub": "7 miliar"
      },
      "d": {
        "label": "Token D",
        "sub": "? token"
      },
      "c": {
        "label": "Komputasi",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Aturan Chinchilla",
        "sub": "~20 token per parameter"
      }
    },
    "edges": {
      "s-l": "tarik garis",
      "l-b": "prediksi",
      "c-b": "anggaran"
    },
    "steps": [
      {
        "title": "Run kecil memprediksi yang besar",
        "text": [
          "Sebelum menghabiskan jutaan dolar, lab melatih sederetan model kecil dan memplot loss akhirnya terhadap komputasi yang dipakai. Titik-titiknya jatuh pada kurva mulus.",
          "Kurva itu adalah <b>scaling law</b>: perpanjang garisnya, dan kamu tahu loss run besar sebelum dimulai."
        ],
        "metrics": [
          {
            "label": "Biaya run kecil",
            "value": "jauh lebih murah"
          }
        ],
        "flows": [
          "loss",
          "perkiraan"
        ]
      },
      {
        "title": "Tiga kenop, satu anggaran",
        "text": [
          "Training memakan sekitar 6 FLOPs per parameter per token: <b>komputasi</b> ≈ 6 × N × D. Model 7B pada 2 triliun token butuh 6 × 7×10⁹ × 2×10¹² = 8,4×10²² operasi.",
          "Lebih banyak parameter atau lebih banyak token sama-sama menurunkan loss, dan keduanya memakan komputasi."
        ],
        "subs": {
          "d": "2 triliun"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 miliar"
          },
          {
            "label": "D",
            "value": "2 triliun"
          },
          {
            "label": "Komputasi",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7 M",
          "2 T",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "Keseimbangan compute-optimal",
        "text": [
          "Untuk anggaran tetap, studi Chinchilla dari DeepMind menemukan loss terendah pada sekitar 20 token training per parameter. Keseimbangan itu disebut <b>compute-optimal</b>.",
          "Untuk 7 miliar parameter: 7M × 20 = 140 miliar token."
        ],
        "subs": {
          "d": "140 M, optimal"
        },
        "metrics": [
          {
            "label": "Token / parameter",
            "value": "20"
          },
          {
            "label": "D optimal",
            "value": "140 M"
          }
        ],
        "callout": "7 M × 20 = 140 M token"
      },
      {
        "title": "Llama 2 melatih 14× melampauinya, dengan sengaja",
        "text": [
          "Llama 2 7B melihat 2 triliun token, sekitar 14× dari \"optimum\" 140 miliar (≈ 286 per parameter). Training lebih mahal, tetapi hasilnya model yang lebih baik pada ukuran kecil yang sama.",
          "Model kecil murah dijalankan untuk jutaan pengguna: <b>biaya inference</b> lebih penting daripada biaya training."
        ],
        "subs": {
          "d": "2 T, 14× lipat",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimal",
            "value": "140 M"
          },
          {
            "label": "Llama 2",
            "value": "2 T"
          },
          {
            "label": "Rasio",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 T",
          "7B lebih baik"
        ]
      },
      {
        "title": "Mulus, tapi tiap langkah butuh 10× lebih mahal",
        "text": [
          "Kurvanya mengikuti power law: setiap 10× komputasi menurunkan loss dengan fraksi yang kira-kira sama, sehingga tiap peningkatan makin kecil dan berbiaya 10× lipat. Inilah <b>diminishing returns</b>, dan alasan run frontier butuh ribuan GPU selama berminggu-minggu."
        ],
        "takeaway": "Loss dapat diprediksi dari N, D, dan komputasi, jadi lab merencanakan run besar dari run kecil.",
        "subs": {
          "law": "power law"
        },
        "flows": [
          "10× komputasi",
          "kenaikan kecil"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Memakai aturan ~20 token per parameter, kira-kira berapa banyak token yang compute-optimal untuk model 70B?",
        "options": [
          "140 miliar",
          "1,4 triliun",
          "14 triliun",
          "70 miliar"
        ],
        "why": "70 miliar × 20 = 1,4 triliun token. (Chinchilla sendiri adalah 70B yang dilatih pada 1,4 triliun.)"
      },
      {
        "q": "Mengapa lab melatih model 7B pada 2 triliun token, jauh melampaui 140 miliar yang compute-optimal?",
        "options": [
          "Karena aturan itu tidak berlaku untuk model kecil",
          "Untuk mendapat model lebih baik pada ukuran yang tetap murah dilayani",
          "Karena lebih banyak token membuat training lebih murah"
        ],
        "why": "Compute-optimal hanya meminimalkan biaya training. Jika jutaan orang akan memakainya, training ekstra pada model kecil terbayar lewat inference yang lebih murah."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Membagi training ke banyak GPU",
    "summary": "Melatih model 7B butuh 112 GB dan 8,4×10²² operasi: terlalu besar dan terlalu lambat untuk satu GPU, jadi lab membagi matriks, layer, dan data ke 1.024 GPU.",
    "nodes": {
      "batch": {
        "label": "Data training",
        "sub": "2 triliun token"
      },
      "one": {
        "label": "Satu H100",
        "sub": "memori 80 GB"
      },
      "s1": {
        "label": "Server 1",
        "sub": "8 GPU bagi tiap matriks"
      },
      "s2": {
        "label": "Server 2",
        "sub": "layer 9–16"
      },
      "s3": {
        "label": "Server 3",
        "sub": "layer 17–24"
      },
      "s4": {
        "label": "Server 4",
        "sub": "layer 25–32"
      },
      "copies": {
        "label": "Salinan 2–32",
        "sub": "model sama, data lain"
      },
      "ar": {
        "label": "Rata-rata gradien",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradien",
      "c-a": "gradien"
    },
    "steps": [
      {
        "title": "Satu GPU: terlalu kecil, terlalu lambat",
        "text": [
          "Training butuh sekitar 16 byte per parameter (bobot, gradien, state optimizer): 7M × 16 = 112 GB. Satu H100 punya 80 GB, jadi model <b>tidak muat</b>.",
          "Dan 8,4×10²² operasi pada asumsi 400 triliun per detik (sekitar 40% dari puncak ~1.000 triliun H100) akan memakan sekitar 6,7 tahun di satu GPU."
        ],
        "metrics": [
          {
            "label": "Dibutuhkan",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Satu GPU",
            "value": "≈ 6,7 tahun"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Belah tiap matriks: tensor parallel",
        "text": [
          "<b>Tensor parallelism</b> memotong setiap matriks bobot menjadi 8 irisan, satu per GPU di satu server. Tiap GPU menghitung irisannya lalu saling bertukar hasil di setiap layer.",
          "Itu butuh tautan sangat cepat, jadi tetap di dalam satu server. Memori per GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU · 14 GB tiap GPU"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "Per GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Bagi layer-nya: pipeline parallel",
        "text": [
          "<b>Pipeline parallelism</b> memberi 8 dari 32 layer ke masing-masing dari 4 server. Satu batch dipecah menjadi micro-batch yang bergerak sepanjang jalur seperti lini perakitan, sehingga keempatnya tetap sibuk.",
          "Tiap GPU kini menyimpan 112 ÷ 32 = 3,5 GB state, menyisakan ruang untuk aktivasi."
        ],
        "subs": {
          "s1": "layer 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Per GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Gandakan semuanya: data parallel",
        "text": [
          "<b>Data parallelism</b> menjalankan 32 salinan dari susunan 32 GPU itu, masing-masing pada data berbeda. Setelah tiap langkah, mereka merata-ratakan gradiennya (all-reduce), sehingga setiap salinan melakukan pembaruan yang sama."
        ],
        "metrics": [
          {
            "label": "Salinan",
            "value": "32"
          },
          {
            "label": "Pembaruan sama",
            "value": "semua salinan"
          }
        ],
        "flows": [
          "gradien",
          "gradien"
        ]
      },
      {
        "title": "1.024 GPU: hitungan hari alih-alih tahun",
        "text": [
          "Bersama-sama itulah <b>3D parallelism</b>: 8 × 4 × 32 = 1.024 GPU. Dengan penskalaan ideal, 6,7 tahun ÷ 1.024 ≈ 2,4 hari.",
          "Run nyata kehilangan waktu karena komunikasi dan GPU rusak. Model frontier memakai ribuan GPU selama berminggu-minggu."
        ],
        "takeaway": "Belah matriks di dalam server, bagi layer antar server, dan bagi data antar salinan.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1.024"
          },
          {
            "label": "Waktu ideal",
            "value": "≈ 2,4 hari"
          }
        ],
        "flows": [
          "batch",
          "gradien",
          "gradien"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jenis paralelisme mana yang butuh tautan tercepat, sehingga dipertahankan di dalam satu server?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "GPU tensor-parallel bertukar hasil parsial di dalam setiap layer, berkali-kali per langkah; salinan data-parallel hanya bertukar gradien sekali per langkah."
      },
      {
        "q": "Dalam data parallelism, apa yang dipertukarkan para salinan setelah setiap langkah training?",
        "options": [
          "Data training mereka",
          "Gradien mereka, yang dirata-ratakan",
          "Tidak ada: tiap salinan melatih modelnya sendiri"
        ],
        "why": "Merata-ratakan gradien (all-reduce) memberi setiap salinan pembaruan yang sama, sehingga tetap menjadi satu model identik yang dilatih pada lebih banyak data."
      }
    ]
  }
});
