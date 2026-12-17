// Bahasa Indonesia: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Residual stream",
    "summary": "Ikuti token \" France\" naik melewati model 7B: vektor 4.096 angkanya adalah aliran berjalan yang dibaca dan ditambah oleh 32 blok, tidak pernah diganti.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "ID GPT-2 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 angka"
      },
      "attn": {
        "label": "Attention",
        "sub": "lihat token sebelumnya"
      },
      "mlp": {
        "label": "MLP",
        "sub": "jaringan per token"
      },
      "top": {
        "label": "Puncak tumpukan",
        "sub": "setelah blok 32"
      },
      "rule": {
        "label": "Tiap blok",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "baca",
      "a-s": "tambah"
    },
    "groups": {
      "blk": "satu blok (diulang ×32)"
    },
    "steps": [
      {
        "title": "Satu vektor per token",
        "text": [
          "Ana mengetik \"The capital of France is\". Token \" France\" (ID GPT-2 4881) menjadi vektor berisi 4.096 angka.",
          "Vektor itu adalah <b>residual stream</b> token tersebut: satu salinan berjalan yang naik melewati semua 32 blok model."
        ],
        "metrics": [
          {
            "label": "Angka per token",
            "value": "4.096"
          },
          {
            "label": "Blok",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention membaca aliran",
        "text": [
          "Bagian pertama dari satu blok, attention, <b>membaca</b> aliran tersebut. Ia menengok ke token lain dan melihat bahwa \" France\" mengikuti \" capital of\".",
          "Membaca tidak mengubah aliran: attention bekerja pada salinannya sendiri."
        ],
        "flows": [
          "salin"
        ]
      },
      {
        "title": "...lalu menambahkan hasilnya kembali",
        "text": [
          "Output attention, juga 4.096 angka, ditambahkan ke aliran, angka demi angka. Vektor lama dipertahankan; konteks ditumpangkan di atasnya.",
          "Penambahan balik ini adalah <b>residual connection</b>."
        ],
        "subs": {
          "stream": "\" France\" + konteks"
        },
        "flows": [
          "+ konteks"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "MLP melakukan hal yang sama",
        "text": [
          "Bagian kedua blok, <b>MLP</b>, juga membaca aliran dan menambahkan hasilnya sendiri. Pelajaran berikutnya menunjukkan apa yang ditambahkannya: fakta tersimpan.",
          "Itulah satu blok: dua pembacaan, dua penambahan."
        ],
        "subs": {
          "stream": "+ konteks + fakta"
        },
        "metrics": [
          {
            "label": "Penambahan per blok",
            "value": "2"
          }
        ],
        "flows": [
          "salin",
          "+ fakta"
        ]
      },
      {
        "title": "32 blok, satu aliran",
        "text": [
          "Bentuk yang sama diulang 32 kali, tiap blok dengan bobot sendiri. Di puncak, 64 hasil (32 attention + 32 MLP) telah ditambahkan ke satu aliran itu.",
          "Setiap <b>blok</b> menyunting; tidak ada yang mulai dari awal."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "32"
          },
          {
            "label": "Penambahan",
            "value": "64"
          }
        ],
        "flows": [
          "blok 32 selesai"
        ]
      },
      {
        "title": "Mengapa menambah alih-alih mengganti",
        "text": [
          "Jika satu blok tidak punya hal berguna untuk ditambahkan, ia menambahkan hampir nol dan aliran lewat tanpa berubah. Token aslinya tidak pernah hilang.",
          "Saat training, sinyal kesalahan juga mengalir lurus turun lewat <b>jalan pintas</b> ini, yang membuat tumpukan 32 blok bisa dilatih."
        ],
        "takeaway": "Setiap sublayer membaca aliran dan menambahkannya. Tidak ada yang menimpanya.",
        "flows": [
          "\" France\"",
          "tetap ada"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pada model 32 blok, kamu menyetel output MLP blok 12 ke nol semua. Apa yang masuk ke blok 13?",
        "options": [
          "Vektor nol semua, jadi sisa model tidak mendapat apa-apa",
          "Aliran sebagaimana adanya setelah attention blok 12; hanya tambahan dari MLP yang hilang",
          "Embedding token asli, seolah blok 1–12 tidak pernah jalan",
          "Tidak ada: model tidak bisa berjalan tanpa output itu"
        ],
        "why": "Hasil MLP ditambahkan ke aliran. Menambah nol membiarkan aliran tetap seperti sebelumnya, jadi semua yang ditulis blok sebelumnya tetap ada."
      },
      {
        "q": "Mengapa tiap blok menambahkan ke aliran alih-alih menggantinya?",
        "options": [
          "Untuk memakai lebih sedikit memori GPU",
          "Agar attention bisa melihat token masa depan",
          "Agar informasi sebelumnya bertahan dan sinyal training bisa mengalir lurus menuruni tumpukan yang dalam"
        ],
        "why": "Penambahan balik menjaga jalur langsung dari bawah ke atas: informasi bertahan saat naik, dan gradien mengalir saat turun."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "MLP: tempat fakta tinggal",
    "summary": "Attention memberi tahu \" France\" bahwa ia berada setelah \"capital of\"; MLP lalu mengolah token itu sendiri, mengenali polanya, dan menambahkan arah \"Paris\" ke aliran.",
    "nodes": {
      "in": {
        "label": "Aliran masuk",
        "sub": "\" France\" + konteks"
      },
      "up": {
        "label": "Detektor",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Tulis balik",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Aliran keluar",
        "sub": "4.096 angka sama"
      },
      "pred": {
        "label": "Token berikut",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "dijaga",
      "o-p": "blok berikut"
    },
    "steps": [
      {
        "title": "Konteks sudah masuk, pengetahuan belum",
        "text": [
          "Pada prompt yang berjalan, attention sudah memberi tahu token \" France\" bahwa ia mengikuti \"The capital of\". Aliran kini menyatakan pertanyaan <em>apa</em> yang sedang diajukan.",
          "Ia belum menyimpan jawabannya. Berikutnya hadir <b>MLP</b> blok tersebut, yang mengolah tiap token secara terpisah."
        ],
        "metrics": [
          {
            "label": "Ukuran aliran",
            "value": "4.096"
          }
        ],
        "callout": "tahu: \" France\" mengikuti \"The capital of\""
      },
      {
        "title": "Perlebar: 11.008 detektor",
        "text": [
          "MLP mula-mula mengalikan 4.096 angka dengan matriks yang melebarkannya menjadi 11.008. Setiap angka itu adalah <b>detektor</b>: ia memberi skor seberapa cocok aliran dengan satu pola terlatih."
        ],
        "subs": {
          "up": "11.008 skor pola"
        },
        "metrics": [
          {
            "label": "Masuk",
            "value": "4.096"
          },
          {
            "label": "Detektor",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 masuk"
        ]
      },
      {
        "title": "Sebagian besar diam, beberapa menyala",
        "text": [
          "Fungsi <b>aktivasi</b> (tekukan, seperti ReLU) membungkam skor lemah. Untuk \" France\" di konteks ini, beberapa detektor menyala kuat, misalnya yang disetel pada \"capital of + France\".",
          "Sisanya tetap dekat nol, jadi tidak menambah apa pun."
        ],
        "subs": {
          "up": "sedikit menyala, sisa ≈ 0"
        },
        "callout": "menyala: \"capital of\" + \"France\""
      },
      {
        "title": "Tulis balik: tambahkan arah \"Paris\"",
        "text": [
          "Matriks kedua menyusutkan 11.008 kembali ke 4.096. Setiap detektor yang menyala menambahkan arahnya sendiri ke aliran; yang ini menambahkan arah bermakna \"Paris\".",
          "Input tetap <b>dijaga</b> di jalur residual; MLP hanya menambahkan."
        ],
        "subs": {
          "out": "+ arah \"Paris\""
        },
        "flows": [
          "menyala",
          "+ \"Paris\"",
          "input"
        ]
      },
      {
        "title": "Tabel pencarian raksasa",
        "text": [
          "Bacalah ini sebagai <b>memori key-value</b>: tiap detektor adalah key (sebuah pola), arah tulis baliknya adalah value. MLP bergerbang Llama (SwiGLU) punya 3 matriks 4.096 × 11.008: 135 juta bobot per blok, 4,3 miliar di 32 blok.",
          "Itu sekitar dua pertiga dari seluruh model."
        ],
        "subs": {
          "up": "key: 11.008 pola",
          "down": "value: yang ditambahkan"
        },
        "metrics": [
          {
            "label": "Bobot MLP / blok",
            "value": "135 jt"
          },
          {
            "label": "Semua 32 blok",
            "value": "4,3 M dari ~7 M"
          }
        ]
      },
      {
        "title": "Blok berikutnya memakai fakta itu",
        "text": [
          "Lebih tinggi lagi, attention menyalin sinyal \"Paris\" ke token terakhir, \" is\". Di puncak, model memprediksi \" Paris\" dengan probabilitas 0,92.",
          "Attention memindahkan informasi <b>antar token</b>; MLP menambahkan pengetahuan di dalam satu token."
        ],
        "takeaway": "Attention mengumpulkan konteks; MLP mencari apa yang diketahuinya lalu menambahkannya.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Peneliti ingin mengubah model agar percaya Menara Eiffel ada di Roma. Di mana mereka sebaiknya mencari lebih dulu?",
        "options": [
          "Vocabulary tokenizer",
          "Bobot MLP di blok-blok tempat fakta itu dipanggil kembali",
          "Causal mask",
          "Softmax terakhir"
        ],
        "why": "Fakta seperti ini sebagian besar tersimpan sebagai pola key-value di bobot MLP; metode penyuntingan seperti ROME mengubah beberapa bobot MLP untuk menulis ulang satu fakta."
      },
      {
        "q": "Apa yang dilakukan MLP yang tidak bisa dilakukan attention?",
        "options": [
          "Melihat token sebelumnya",
          "Menambahkan pengetahuan tersimpan ke vektor satu token tanpa melihat token lain",
          "Memilih token berikutnya"
        ],
        "why": "Attention adalah satu-satunya bagian yang mencampur token. MLP mengolah tiap token terpisah dan menambahkan apa yang dihafalkan bobotnya."
      }
    ]
  },
  "layer-norm": {
    "title": "Menjaga angka tetap dalam rentang",
    "summary": "Pertumbuhan kecil bertumpuk selama 32 layer hingga angka fp16 meluap; normalisasi sebelum tiap sublayer menskalakan ulang yang dibacanya menjadi ukuran 1.",
    "nodes": {
      "vin": {
        "label": "Vektor aliran",
        "sub": "ukuran 1"
      },
      "stack": {
        "label": "32 layer",
        "sub": "tanpa norm: tiap ×3"
      },
      "boom": {
        "label": "Ukuran di puncak",
        "sub": "layer 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "bagi dengan ukuran"
      },
      "sub": {
        "label": "Attention atau MLP",
        "sub": "input ukuran 1"
      }
    },
    "edges": {
      "v-s": "tanpa norm",
      "n-u": "ukuran 1"
    },
    "steps": [
      {
        "title": "Tiap layer bisa mengubah skala",
        "text": [
          "Ukur sebuah vektor dari <b>ukurannya</b>: root mean square (RMS) dari angka-angkanya. Vektor token masuk ke tumpukan dengan ukuran 1.",
          "Sekarang bayangkan tiap layer membuatnya 3 kali lebih besar. Terdengar kecil, tapi bertumpuk."
        ],
        "metrics": [
          {
            "label": "Ukuran awal",
            "value": "1"
          },
          {
            "label": "Per layer",
            "value": "×3"
          }
        ],
        "flows": [
          "ukuran 1"
        ]
      },
      {
        "title": "Pertumbuhan yang bertumpuk meledak",
        "text": [
          "Setelah 10 layer ukurannya 3¹⁰ = 59.049. Setelah 11 menjadi 177.147, melewati 65.504, angka terbesar yang bisa ditampung fp16 (half precision).",
          "Nilainya menjadi tak hingga dan training rusak. Ini adalah aktivasi yang <b>meledak</b>."
        ],
        "metrics": [
          {
            "label": "Layer 11",
            "value": "177.147"
          },
          {
            "label": "Maks fp16",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...dan penyusutan memudar hingga lenyap",
        "text": [
          "Kebalikannya sama buruknya. Jika tiap layer membelah dua ukurannya, setelah 32 layer menjadi 0,5³² ≈ 0,0000000002.",
          "Sinyalnya <b>lenyap</b> ke dalam derau pembulatan, dan puncak tumpukan hampir tak melihat apa-apa."
        ],
        "subs": {
          "stack": "tanpa norm: tiap ×0,5",
          "boom": "layer 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Per layer",
            "value": "×0,5"
          },
          {
            "label": "Layer 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normalisasi sebelum tiap sublayer",
        "text": [
          "Solusinya: sebelum attention atau MLP membaca aliran, <b>normalisasi</b> satu salinannya. Llama memakai RMSNorm: bagi setiap angka dengan RMS vektor tersebut.",
          "Vektor mainan [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0.67, 1.33, −1.33, 0]"
      },
      {
        "title": "Ukuran apa pun masuk, ukuran 1 keluar",
        "text": [
          "Vektor 3 kali lebih kecil, [2, 4, −4, 0] dengan RMS 3, keluar persis sama: [0.67, 1.33, −1.33, 0]. Arahnya bertahan; skalanya hilang.",
          "Lalu masing-masing dari 4.096 angka dikalikan <b>gain</b> terlatih, agar model tetap bisa memilih skalanya sendiri."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, lalu × gain"
        },
        "metrics": [
          {
            "label": "Gain per norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 norm kecil menjaga 32 layer tetap stabil",
        "text": [
          "Di Llama-2-7B satu norm dipasang sebelum tiap attention dan tiap MLP, plus satu di puncak: 32 × 2 + 1 = 65. Susunan <b>pre-norm</b> ini dipakai oleh LLM modern.",
          "Semuanya hanya menampung 65 × 4.096 = 266.240 bobot, sangat kecil dibanding 7 miliar."
        ],
        "takeaway": "Skalakan ulang yang dibaca tiap sublayer, dan tumpukan 32 layer tetap bisa dilatih.",
        "subs": {
          "norm": "65 norm di model",
          "stack": "tiap sublayer baca ukuran 1",
          "boom": "norm akhir: ukuran 1 di puncak"
        },
        "labels": {
          "v-s": "dengan norm"
        },
        "metrics": [
          {
            "label": "Norm",
            "value": "65"
          },
          {
            "label": "Bobotnya",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) menerima [3, 6, −6, 0]. Apa output-nya?",
        "options": [
          "[3, 6, −6, 0]",
          "[0.67, 1.33, −1.33, 0]",
          "[0.5, 1, −1, 0]",
          "[0.33, 0.67, −0.67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, dan setiap angka ÷ 4,5 menghasilkan arah yang sama pada ukuran 1."
      },
      {
        "q": "Loss model 48 layer milikmu berubah menjadi NaN setelah beberapa ratus langkah dalam fp16. Apa penyebab paling mungkin?",
        "options": [
          "Vocabulary terlalu kecil",
          "Aktivasi membesar layer demi layer sampai meluap, misalnya normalisasi hilang atau salah tempat",
          "Causal mask membiarkan token melihat masa depan"
        ],
        "why": "Pertumbuhan bertumpuk sepanjang kedalaman; melewati 65.504 nilai fp16 menjadi tak hingga lalu NaN. Normalisasi sebelum tiap sublayer mencegahnya."
      }
    ]
  },
  "positions-rope": {
    "title": "Urutan kata: memutar posisi",
    "summary": "Attention sendiri tidak bisa membedakan \"dog bites man\" dari \"man bites dog\"; RoPE memutar tiap query dan key dengan sudut sesuai posisinya, sehingga skor bergantung pada jarak.",
    "nodes": {
      "sa": {
        "label": "Kalimat A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Kalimat B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "tanpa posisi"
      },
      "same": {
        "label": "Hasil",
        "sub": "skor sama di jarak berapa pun"
      },
      "k": {
        "label": "Key",
        "sub": "posisi 2"
      },
      "q": {
        "label": "Query",
        "sub": "posisi 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "putar: posisi × 10°"
      },
      "dot": {
        "label": "Dot product",
        "sub": "skor attention"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "bandingkan"
    },
    "steps": [
      {
        "title": "Attention sendiri mengabaikan urutan",
        "text": [
          "\"dog bites man\" dan \"man bites dog\" memakai tiga vektor token yang sama. Tanpa posisi, skor antara dua token sama saja apakah jaraknya 1 atau 2 kata.",
          "Sendirian, attention <b>buta urutan</b>: ia membandingkan isi, bukan letak."
        ],
        "metrics": [
          {
            "label": "Makna",
            "value": "berlawanan"
          },
          {
            "label": "Skor",
            "value": "sama di jarak mana pun"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "sama"
        ]
      },
      {
        "title": "Putar tiap vektor sesuai posisinya",
        "text": [
          "<b>RoPE</b> (rotary position embedding) memecah tiap query dan key 128 angka menjadi 64 pasangan dan memperlakukan tiap pasangan sebagai panah pada jarum jam.",
          "Ia memutar panah sebesar posisi × sudut. Dengan sudut mainan 10° per posisi, key di posisi 2 berputar 20° dan query di posisi 7 berputar 70°."
        ],
        "subs": {
          "k": "posisi 2: 20°",
          "q": "posisi 7: 70°"
        },
        "metrics": [
          {
            "label": "Pasangan per head",
            "value": "64"
          },
          {
            "label": "Sudut mainan",
            "value": "10° / posisi"
          }
        ],
        "flows": [
          "putar 20°",
          "putar 70°"
        ]
      },
      {
        "title": "Hanya selisihnya yang berpengaruh",
        "text": [
          "Dot product dua panah bergantung pada sudut di antara keduanya: 70° − 20° = 50°, yaitu (7 − 2) × 10°.",
          "Jadi skor melihat <b>posisi relatif</b>, 5 token ke belakang, bukan posisi absolutnya."
        ],
        "subs": {
          "dot": "ditentukan selisih 50°"
        },
        "flows": [
          "terpisah 50°"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Jarak sama, skor sama",
        "text": [
          "Geser kedua token 100 tempat lebih belakang, ke posisi 102 dan 107. Keduanya berputar 1.020° dan 1.070°, tetap terpisah 50°, jadi skornya <b>sama</b>.",
          "Pola yang dipelajari sebagai \"lihat 5 langkah ke belakang\" bekerja di mana saja dalam konteks 4.096 token."
        ],
        "subs": {
          "k": "pos 102: 1.020°",
          "q": "pos 107: 1.070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Jarak",
            "value": "5 token"
          },
          {
            "label": "Skor",
            "value": "tidak berubah"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "terpisah 50°"
        ]
      },
      {
        "title": "64 jarum pada 64 kecepatan",
        "text": [
          "Di model nyata, tiap pasangan berputar pada <b>frekuensi</b> sendiri. Yang tercepat berputar sekitar 57° per posisi untuk melacak kata di sebelahnya; yang terlambat hanya sekitar 27° sepanjang 4.096 posisi untuk melacak jarak jauh.",
          "RoPE tidak menambah bobot; ia hanya memutar query dan key, tidak pernah value."
        ],
        "takeaway": "Putar query dan key sesuai posisi, dan setiap skor tahu seberapa jauh jarak dua token.",
        "subs": {
          "rope": "64 pasangan, 64 kecepatan"
        },
        "metrics": [
          {
            "label": "Pasangan tercepat",
            "value": "57° / posisi"
          },
          {
            "label": "Pasangan terlambat",
            "value": "27° dlm 4.096"
          },
          {
            "label": "Bobot tambahan",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dengan RoPE, query di posisi 30 melihat key di posisi 25. Kedua token yang sama nanti berada di 1.030 dan 1.025. Bagaimana perbandingan kedua skor attention-nya?",
        "options": [
          "Yang belakang lebih kecil karena posisinya lebih besar",
          "Sama, karena hanya jarak 5 token yang berpengaruh",
          "Yang belakang lebih besar karena berputar lebih jauh",
          "RoPE tidak bisa menangani posisi di atas 1.024"
        ],
        "why": "Kedua vektor berputar ekstra 1.000 × sudut, sehingga sudut di antara keduanya, dan dot product-nya, tetap sama."
      },
      {
        "q": "Apa yang diubah RoPE di dalam attention?",
        "options": [
          "Ia menambahkan vektor posisi terlatih ke setiap embedding token",
          "Ia memutar query dan key dengan sudut yang ditentukan oleh posisinya",
          "Ia mengurutkan ulang token sebelum attention"
        ],
        "why": "RoPE hanya memutar query dan key; value dan embedding tidak disentuh, dan ia tidak punya bobot sendiri."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Dari vektor terakhir ke token berikutnya",
    "summary": "Vektor pada \" is\" menjadi 32.000 skor, softmax mengubahnya menjadi probabilitas, \" Paris\" mendapat 0,92 lalu dipilih, ditambahkan, dan loop berjalan lagi.",
    "nodes": {
      "last": {
        "label": "Vektor terakhir",
        "sub": "\" is\" · blok 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logit",
        "sub": "32.000 skor"
      },
      "soft": {
        "label": "Softmax",
        "sub": "probabilitas, jumlah 1"
      },
      "pick": {
        "label": "Pilih",
        "sub": "satu token"
      },
      "next": {
        "label": "Token berikut",
        "sub": "\" Paris\" · ID GPT-2 6342"
      }
    },
    "edges": {
      "g-s": "exp, bagi",
      "n-l": "tambah, ulangi"
    },
    "steps": [
      {
        "title": "Hanya posisi terakhir yang memprediksi",
        "text": [
          "Prompt Ana \"The capital of France is\" punya 5 token, masing-masing dengan alirannya sendiri. Untuk menebak apa yang muncul berikutnya, model memakai aliran di <b>posisi terakhir</b>, \" is\", setelah semua 32 blok."
        ],
        "metrics": [
          {
            "label": "Token prompt",
            "value": "5"
          },
          {
            "label": "Vektor",
            "value": "4.096 angka"
          }
        ]
      },
      {
        "title": "Satu skor per token vocabulary",
        "text": [
          "Vektor dinormalisasi sekali lagi, lalu dikalikan matriks unembedding, 4.096 × 32.000 = 131 juta bobot. Keluarlah satu skor per token di vocabulary: sebuah <b>logit</b>.",
          "Logit lebih tinggi berarti \"lebih cocok di sini\". Logit bisa berupa angka apa saja, bahkan negatif."
        ],
        "metrics": [
          {
            "label": "Vocabulary",
            "value": "32.000"
          },
          {
            "label": "Matriks",
            "value": "131 jt bobot"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logit"
        ],
        "callout": "mainan: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax membuat probabilitas",
        "text": [
          "<b>Softmax</b> memangkatkan e dengan setiap logit lalu membagi dengan totalnya, sehingga semua 32.000 nilai positif dan berjumlah 1.",
          "Selisih 3,4 antara \" Paris\" dan \" the\" menjadi rasio e³·⁴ ≈ 30: 0,92 berbanding 0,03 (dibulatkan)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Total",
            "value": "1,00"
          }
        ],
        "flows": [
          "probabilitas"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · sisa 0,02"
      },
      {
        "title": "Pilih: ambil teratas, atau lempar dadu",
        "text": [
          "Greedy decoding selalu mengambil token teratas. <b>Sampling</b> menarik satu secara acak sesuai probabilitas: \" Paris\" 92 kali dari 100, lainnya 8 kali.",
          "Kursus FDE membahas <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">strategi sampling</a> (top-k, top-p) secara mendalam."
        ],
        "subs": {
          "pick": "\" Paris\" 92 dari 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature membentuk ulang peluang",
        "text": [
          "Sebelum softmax, logit dibagi <b>temperature</b> T. Pada T = 0,5 selisih berlipat dua dan \" Paris\" naik ke 0,998.",
          "Pada T = 2 selisih terbelah dua: \" Paris\" turun dan kandidat kecil lebih sering menang. T rendah untuk fakta dan kode, T lebih tinggi untuk variasi."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 dari 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "lebih rendah"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Tambahkan, lalu jalankan lagi",
        "text": [
          "\" Paris\" (ID GPT-2 6342) ditambahkan. Prompt sekarang menjadi 6 token, dan seluruh tumpukan berjalan lagi untuk memilih token ke-7.",
          "Satu token per lintasan penuh: loop itu adalah generasi <b>autoregressive</b>."
        ],
        "takeaway": "Vektor terakhir → 32.000 logit → softmax → pilih satu → tambahkan → ulangi.",
        "subs": {
          "last": "6 token sekarang",
          "soft": "probabilitas, jumlah 1"
        },
        "metrics": [
          {
            "label": "Token prompt",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Logit token A 2,3 lebih tinggi daripada token B (e²·³ ≈ 10). Pada temperature 1, bagaimana perbandingan probabilitas keduanya?",
        "options": [
          "A sekitar 2,3 kali lebih mungkin daripada B",
          "A sekitar 10 kali lebih mungkin daripada B",
          "Probabilitas A lebih tinggi 2,3 poin",
          "Tidak bisa diketahui tanpa 31.998 logit lainnya"
        ],
        "why": "Softmax membagi keduanya dengan total yang sama, jadi rasio dua probabilitas adalah e pangkat selisih logit-nya, berapa pun logit lainnya."
      },
      {
        "q": "Alat pelengkap kode harus memberi pelengkapan yang sama dan paling mungkin setiap kali. Pengaturan mana yang cocok?",
        "options": [
          "Temperature 2",
          "Temperature mendekati 0 (atau greedy decoding)",
          "Vocabulary lebih besar"
        ],
        "why": "Temperature rendah melebarkan selisih hingga token teratas mengambil hampir seluruh probabilitas; greedy decoding langsung mengambilnya."
      }
    ]
  }
});
