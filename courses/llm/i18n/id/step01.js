// Bahasa Indonesia: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Satu neuron: kali, tambah, tekuk",
    "summary": "Neuron mainan dengan 3 input dan 4 angka miliknya sendiri: kamu bisa menghitung semuanya di kepala, lalu melihat apa itu bobot dan bias.",
    "nodes": {
      "i1": {
        "label": "Input 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Input 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Input 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Jumlah terbobot",
        "sub": "input × bobot"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Output",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Tiga angka masuk",
        "text": [
          "Setiap jaringan saraf, termasuk model 7B, dibangun dari satu bagian kecil: <b>neuron</b>.",
          "Neuron ini menerima tiga angka: 2, 1, dan 3. Tugasnya mengubah semuanya menjadi satu angka."
        ],
        "metrics": [
          {
            "label": "Input",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Kalikan masing-masing dengan bobotnya",
        "text": [
          "Setiap input punya <b>bobot</b> yang menentukan seberapa besar pengaruhnya: 0,5, −1, dan 0,25. Bobot negatif mendorong hasil turun.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Bobot",
            "value": "0,5; −1; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Jumlahkan, tambah satu bias",
        "text": [
          "Jumlahkan ketiga hasil kali, lalu tambah satu angka milik neuron itu sendiri, yaitu <b>bias</b> (di sini 0,5). Bias menggeser hasil naik atau turun berapa pun input-nya.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Jumlah",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Tekuk: angka negatif menjadi nol",
        "text": [
          "Terakhir, fungsi <b>aktivasi</b> menekuk hasilnya. Yang paling umum, ReLU, mempertahankan angka positif dan mengubah angka negatif menjadi 0.",
          "1,25 positif, jadi lolos. Neuron mengeluarkan 1,25: ia \"menyala\"."
        ],
        "takeaway": "Satu neuron: kali, tambah, tekuk.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Input lain: ia tetap diam",
        "text": [
          "Sekarang input-nya 0, 3, dan 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU mengubahnya menjadi 0.",
          "Neuron tetap <b>diam</b>: pola ini bukan yang ia cari. Neuron adalah detektor kecil."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Jumlah",
            "value": "−2,25"
          },
          {
            "label": "Output",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Belajar berarti mengubah 4 angka itu",
        "text": [
          "Neuron ini memiliki 4 <b>parameter</b>: 3 bobot dan 1 bias. Ubah satu saja dan ia mendeteksi hal lain: setel bobot 2 ke 0 dan input 0, 3, 1 kini menghasilkan 0,75.",
          "Training memilih angka-angka ini. Model 7B berisi 7 miliar angka seperti ini."
        ],
        "takeaway": "Bobot dan bias adalah parameter; training hanya mengubahnya.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Neuron ini",
            "value": "4 parameter"
          },
          {
            "label": "Model 7B",
            "value": "7 miliar"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah neuron punya bobot 1 dan 2, bias −4, dan ReLU. Input-nya 1 dan 1. Apa output-nya?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU mengubah jumlah negatif apa pun menjadi 0, jadi neuron mengeluarkan 0."
      },
      {
        "q": "Apa yang bisa dilakukan bias tetapi tidak bisa dilakukan bobot saja?",
        "options": [
          "Menggeser output naik atau turun bahkan saat semua input bernilai 0",
          "Mengingat input sebelumnya",
          "Membuat output selalu positif",
          "Memilih input mana yang dibaca"
        ],
        "why": "Saat semua input 0, jumlah terbobot selalu 0 berapa pun bobotnya. Bias menggeser ambang batas saat neuron mulai menyala."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Layer menumpuk neuron",
    "summary": "Jaringan 41 parameter membaca ulasan singkat dan belajar bahwa \"not\" membalik \"great\" dan \"bad\", sesuatu yang tak bisa dilakukan satu layer penjumlahan biasa.",
    "nodes": {
      "in": {
        "label": "Ulasan",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Layer 1",
        "sub": "4 neuron"
      },
      "l2": {
        "label": "Layer 2",
        "sub": "4 neuron"
      },
      "out": {
        "label": "Output",
        "sub": "1 neuron"
      },
      "rule": {
        "label": "Jumlah biasa saja",
        "sub": "×2 lalu ×3 sama saja ×6: menumpuk tak menambah apa pun"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neuron berdampingan membentuk layer",
        "text": [
          "Sebuah ulasan diubah menjadi 3 angka: apakah mengandung \"not\", \"great\", \"bad\"? Empat neuron membaca 3 angka yang sama, masing-masing dengan bobot sendiri.",
          "Berdampingan, mereka membentuk <b>layer</b>: 3 angka masuk, 4 keluar. 3 × 4 bobot + 4 bias = 16 parameter."
        ],
        "subs": {
          "l1": "4 neuron · 16 param"
        },
        "metrics": [
          {
            "label": "Layer 1",
            "value": "16 parameter"
          }
        ],
        "flows": [
          "3 angka"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Layer berikutnya membaca layer sebelumnya",
        "text": [
          "Layer 2 membaca 4 angka dari layer 1, bukan ulasannya. Misalkan satu neuron layer 1 menyala pada \"great\" dan satu lagi pada \"not\". Neuron layer 2 bisa menyala hanya saat keduanya menyala: \"not great\".",
          "Layer di antara input dan output adalah <b>hidden layer</b>: fitur yang dibangun dari fitur."
        ],
        "subs": {
          "l2": "4 neuron · 20 param"
        },
        "metrics": [
          {
            "label": "Layer 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 angka"
        ],
        "callout": "menyala saat \"not\" DAN \"great\""
      },
      {
        "title": "Input ke output dalam satu lintasan",
        "text": [
          "Satu neuron output mengubah 4 angka itu menjadi skor: 0,1, sehingga \"not great\" dinilai negatif.",
          "Layer berurutan seperti ini membentuk <b>jaringan</b>. Jaringan kita punya 16 + 20 + 5 = 41 parameter."
        ],
        "subs": {
          "out": "skor 0,1 · negatif"
        },
        "metrics": [
          {
            "label": "Parameter",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 angka",
          "0,1"
        ]
      },
      {
        "title": "Tanpa tekukan, layer-layer melebur",
        "text": [
          "Tanpa tekukan, setiap layer hanyalah kali dan tambah. Kali 2 lalu kali 3: sama saja satu kali 6. Tumpukan layer seperti itu setara dengan satu layer.",
          "Satu layer <b>linear</b> tidak bisa mempelajari \"not\": \"great\" harus berskor tinggi tapi \"not great\" rendah, \"bad\" rendah tapi \"not bad\" tinggi. Bobot pada \"not\" harus negatif sekaligus positif."
        ],
        "subs": {
          "out": "\"not bad\" juga berskor 0,1"
        },
        "metrics": [
          {
            "label": "Layer tanpa tekukan",
            "value": "= 1 layer"
          }
        ]
      },
      {
        "title": "Dengan tekukan, kedalaman berdampak",
        "text": [
          "Pasang ReLU setelah tiap neuron dan setiap layer bisa menyalakan atau mematikan fitur, sehingga penumpukan membangun aturan nyata. \"not bad\" kini berskor 0,9.",
          "Banyak layer berurutan adalah <b>deep learning</b>. Model 7B kita menumpuk 32 layer besar."
        ],
        "takeaway": "Layer membangun fitur dari fitur, tetapi hanya jika ada tekukan di antaranya.",
        "subs": {
          "out": "\"not bad\" 0,9 · positif",
          "rule": "dengan ReLU di antara layer, tiap layer menambah bentuk baru"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Rekan tim menumpuk 10 layer tetapi lupa memasang fungsi aktivasi. Apa yang mereka dapatkan?",
        "options": [
          "Jaringan yang 10 kali lebih pintar dari satu layer",
          "Sesuatu yang kemampuannya tidak lebih dari satu layer saja",
          "Jaringan yang tidak bisa dilatih sama sekali",
          "Jaringan yang hanya mengeluarkan 0"
        ],
        "why": "Kali-dan-tambah diikuti kali-dan-tambah tetap satu kali-dan-tambah. Tanpa tekukan di antaranya, layer-layer itu melebur menjadi satu."
      },
      {
        "q": "Sebuah layer punya 10 input dan 5 neuron. Berapa banyak parameternya?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Setiap dari 5 neuron punya 10 bobot dan 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss dan langkah menuruni bukit",
    "summary": "Model satu bobot menebak 6 saat jawabannya 10. Ukur seberapa salahnya, temukan arah memutar bobot, lalu ambil langkah kecil.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "m": {
        "label": "Model",
        "sub": "tebakan = w × x · w = 3"
      },
      "g": {
        "label": "Tebakan",
        "sub": "6"
      },
      "t": {
        "label": "Jawaban benar",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradien",
        "sub": "kemiringan loss thd w"
      }
    },
    "edges": {
      "l-gr": "kemiringan",
      "gr-m": "geser w"
    },
    "steps": [
      {
        "title": "Satu tebakan dan jawaban yang benar",
        "text": [
          "Model paling kecil: satu bobot, w = 3. Ia mengalikan input dengan w. Untuk x = 2 ia menebak 6.",
          "Contoh training menyatakan jawabannya 10. Jawaban benar yang diketahui itu disebut <b>target</b>."
        ],
        "metrics": [
          {
            "label": "Tebakan",
            "value": "6"
          },
          {
            "label": "Target",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: satu angka untuk \"seberapa salah\"",
        "text": [
          "Kurangkan lalu kuadratkan: (6 − 10)² = 16. Angka itu adalah <b>loss</b>. Nol berarti sempurna; makin besar makin buruk.",
          "Mengkuadratkan membuat setiap selisih positif dan menghukum kesalahan besar lebih keras."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Ke arah mana turun bukit?",
        "text": [
          "<b>Gradien</b> adalah kemiringan loss saat w berubah. Di sini nilainya −16: menaikkan w sedikit menurunkan loss sekitar 16 kali lipatnya.",
          "Gradien menunjuk ke arah naik, jadi kita melangkah ke arah sebaliknya."
        ],
        "subs": {
          "grad": "kemiringan = −16 · naikkan w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradien",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "kemiringan = 4 × (2w − 10) = −16"
      },
      {
        "title": "Satu langkah kecil menuruni bukit",
        "text": [
          "w baru = w lama − <b>learning rate</b> × gradien. Dengan learning rate 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Sekarang tebakannya 9,2 dan loss-nya (9,2 − 10)² = 0,64. Satu langkah menurunkannya dari 16 ke 0,64."
        ],
        "takeaway": "Melangkah berlawanan dengan gradien, sedikit demi sedikit.",
        "subs": {
          "m": "tebakan = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Langkah terlalu besar melampaui titik dasar",
        "text": [
          "Kembali ke w = 3 dan pakai learning rate 0,3: 3 + 0,3 × 16 = 7,8. Tebakannya melonjak ke 15,6.",
          "Loss menjadi (15,6 − 10)² = 31,36, lebih buruk dari awal. Melangkah melewati titik dasar disebut <b>overshooting</b>."
        ],
        "subs": {
          "m": "tebakan = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Ulangi: gradient descent",
        "text": [
          "Kembali ke rate 0,1 dan w = 4,6. Gradien berikutnya: −3,2, jadi w = 4,92, tebakan 9,84, loss 0,03. Setiap langkah mengecilkannya.",
          "Tebak, ukur, langkahkan, ulangi: <b>gradient descent</b>. Melatih model 7B adalah loop ini, dengan 7 miliar kenop diputar sekaligus. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">Versi kursus FDE</a>."
        ],
        "takeaway": "Training = ukur loss, ikuti gradien ke bawah, ulangi.",
        "subs": {
          "m": "tebakan = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "kemiringan = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Training loss naik turun dan makin memburuk alih-alih turun. Apa perbaikan pertama yang paling mungkin?",
        "options": [
          "Naikkan learning rate agar lolos lebih cepat",
          "Turunkan learning rate",
          "Hapus fungsi loss",
          "Tambahkan lebih banyak layer"
        ],
        "why": "Loss yang memantul dan membesar adalah pola overshoot: tiap langkah melompati titik dasar. Langkah yang lebih kecil memperbaikinya."
      },
      {
        "q": "Gradien untuk suatu bobot adalah +5. Ke arah mana gradient descent harus menggeser bobot itu?",
        "options": [
          "Naik, mengikuti gradien",
          "Turun, berlawanan dengan gradien",
          "Biarkan saja, gradiennya positif jadi tidak masalah",
          "Setel ke 5"
        ],
        "why": "Gradien menunjuk ke arah naik: menaikkan bobot akan menaikkan loss. Gradient descent melangkah ke arah sebaliknya."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: kesalahan mengalir mundur",
    "summary": "Jaringan mainan dua layer mengeluarkan 6 alih-alih 10. Satu backward pass memberi tiap bobot bagian kesalahannya, hanya memakai angka dari forward pass.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Layer 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Layer 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Chain rule",
        "sub": "beban masuk × angka yang disentuh bobot"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Forward: 2 → 3 → 6",
        "text": [
          "Dua bobot, a = 1,5 dan b = 2. Input 2 menjadi h = 3, lalu y = 6. Targetnya 10, jadi loss-nya 16.",
          "Menjalankan angka dari input ke loss adalah <b>forward pass</b>. Simpan angkanya: perjalanan pulang membutuhkannya."
        ],
        "metrics": [
          {
            "label": "Output",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Mulai dari loss",
        "text": [
          "Bagaimana loss berubah jika y bergeser? <b>Turunannya</b> adalah 2 × (6 − 10) = −8: naikkan y sedikit dan loss turun sekitar 8 kali lipatnya.",
          "Angka −8 itu adalah beban kesalahan di output. Ia mengalir mundur menyusuri panah."
        ],
        "metrics": [
          {
            "label": "Beban di y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Layer 2 membagi beban kesalahan",
        "text": [
          "Bobot b mengalikan h = 3, jadi bebannya −8 × 3 = −24. Beban yang diteruskan mundur ke h adalah −8 × b = −16.",
          "Mengalikan beban sambungan demi sambungan adalah <b>chain rule</b>."
        ],
        "subs": {
          "l2": "b = 2 · beban −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Beban untuk b",
            "value": "−24"
          },
          {
            "label": "Beban di h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Layer 1 mendapat bagiannya",
        "text": [
          "Bobot a mengalikan x = 2, jadi bebannya −16 × 2 = −32.",
          "Mengirim beban kesalahan dari loss mundur ke layer pertama adalah <b>backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · beban −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Beban untuk a",
            "value": "−32"
          },
          {
            "label": "Beban untuk b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Semua bobot melangkah sekaligus",
        "text": [
          "Dengan learning rate 0,01: a = 1,5 + 0,32 = 1,82 dan b = 2 + 0,24 = 2,24. Sekarang y = 2 × 1,82 × 2,24 ≈ 8,15 dan loss ≈ 3,41.",
          "Satu <b>backward pass</b> memakan biaya sekitar dua kali forward pass dan memberi semua 7 miliar bobot bagian kesalahannya bersamaan."
        ],
        "takeaway": "Forward untuk dapat loss, backward untuk membagi beban ke tiap bobot, lalu geser semuanya.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam rantai x → (× a) → h → (× b) → y, angka mana yang dibutuhkan backprop untuk menghitung beban bagi a?",
        "options": [
          "Hanya loss",
          "Beban di y, bobot b, dan input x",
          "Hanya bobot a itu sendiri",
          "Beban untuk b dan tidak ada yang lain"
        ],
        "why": "Chain rule mengalikan sambungan demi sambungan: beban di y × b menghasilkan beban di h, lalu × x menghasilkan beban untuk a. Itulah mengapa angka forward pass disimpan."
      },
      {
        "q": "Mengapa satu langkah training memakan komputasi sekitar tiga kali forward pass?",
        "options": [
          "Model berjalan tiga kali untuk voting",
          "Satu forward pass, plus backward pass yang biayanya sekitar dua kali lipat",
          "Setiap layer dihitung tiga kali demi akurasi",
          "Optimizer membaca ulang data training tiga kali"
        ],
        "why": "Backward pass mengerjakan sekitar dua kali kerja forward pass (beban untuk bobot sekaligus input tiap layer), jadi satu langkah sekitar 1 + 2 = 3."
      }
    ]
  }
});
