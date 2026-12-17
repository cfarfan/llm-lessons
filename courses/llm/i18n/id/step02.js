// Bahasa Indonesia: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Teks menjadi ID token",
    "summary": "Prompt Ana dipotong menjadi 5 potongan yang dikenal lalu ditukar dengan 5 angka; kata yang jarang justru dipotong menjadi bagian lebih kecil.",
    "nodes": {
      "ana": {
        "label": "Prompt Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "potong teks jadi bagian"
      },
      "pieces": {
        "label": "Token",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabulary",
        "sub": "tiap potongan punya ID"
      },
      "ids": {
        "label": "ID token",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Cara memilih potongan",
        "sub": "gabung pasangan tersering, berulang kali"
      }
    },
    "edges": {
      "a-t": "teks",
      "t-p": "pecah",
      "p-v": "cari",
      "v-i": "ID"
    },
    "steps": [
      {
        "title": "Model tidak bisa membaca huruf",
        "text": [
          "Model hanya melakukan aritmetika, jadi 24 karakter milik Ana harus menjadi angka lebih dulu.",
          "<b>Tokenizer</b> yang mengerjakannya. Ia berjalan sebelum dan sesudah model, mengubah teks menjadi angka dan angka kembali menjadi teks."
        ],
        "metrics": [
          {
            "label": "Karakter",
            "value": "24"
          }
        ],
        "flows": [
          "teks"
        ]
      },
      {
        "title": "Potong menjadi bagian yang dikenal",
        "text": [
          "Tokenizer memotong teks menjadi bagian yang pernah dilihatnya. Setiap bagian adalah <b>token</b>.",
          "Kata umum menjadi satu token masing-masing, dan spasi di depan kata ikut menempel padanya: \" capital\", bukan \"capital\". 24 karakter, 5 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          },
          {
            "label": "Karakter per token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 token"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Setiap potongan punya ID",
        "text": [
          "Daftar tetap dari semua potongan yang dikenal tokenizer adalah <b>vocabulary</b>-nya. Posisi setiap potongan dalam daftar itu adalah ID-nya.",
          "Dalam daftar GPT-2 berisi 50.257 potongan, \" France\" adalah 4881. Model 7B kita punya daftar sendiri berisi 32.000, dengan ID berbeda."
        ],
        "takeaway": "Teks → token → ID. Model hanya pernah melihat ID-nya.",
        "metrics": [
          {
            "label": "Vocabulary GPT-2",
            "value": "50.257"
          },
          {
            "label": "Model 7B",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Kata jarang terpecah menjadi beberapa bagian",
        "text": [
          "Ana mengetik <em>counterintuitively</em>. Kata itu tidak ada di vocabulary GPT-2 sebagai satu potongan, jadi dipotong menjadi bagian yang dikenal: counter · intuitive · ly, 3 token.",
          "Potongan yang lebih kecil dari kata disebut <b>subword</b>. Teks apa pun bisa dieja dengannya, hingga byte tunggal, sehingga tidak ada kata yang tak dikenal."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Kata",
            "value": "1"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 token"
        ]
      },
      {
        "title": "Potongan-potongan itu dipelajari dari teks",
        "text": [
          "Tidak ada yang menulis vocabulary secara manual. <b>Byte-pair encoding</b> mulai dari byte tunggal lalu terus menggabungkan pasangan yang paling sering muncul di banyak teks sampai daftar penuh.",
          "Kata yang sering muncul berakhir utuh; kata yang jarang tetap terpecah. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE langkah demi langkah</a>."
        ],
        "takeaway": "Teks umum memakan sedikit token; teks jarang memakan banyak token.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 potongan terlatih"
        },
        "flows": [
          "gabung"
        ],
        "callout": "\"t\" + \"h\" → \"th\", lalu \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Sebuah model punya konteks 4.096 token. Kira-kira berapa banyak kata bahasa Inggris yang muat?",
        "options": [
          "Persis 4.096",
          "Sekitar 3.000, karena kata umum satu token dan kata lebih jarang butuh beberapa token",
          "Sekitar 16.000, satu per karakter",
          "Hanya bergantung pada jumlah kalimat"
        ],
        "why": "Batas dihitung dalam token, bukan kata. Bahasa Inggris rata-rata sekitar 0,75 kata per token, jadi 4.096 token sekitar 3.000 kata."
      },
      {
        "q": "Sebuah tim beralih ke model dengan tokenizer berbeda tapi tetap mengirim ID token dari model lama. Apa yang terjadi?",
        "options": [
          "Tidak ada masalah, ID bersifat standar lintas model",
          "ID menunjuk potongan yang berbeda di vocabulary baru, sehingga model membaca omong kosong",
          "Model baru mengonversinya otomatis",
          "Hanya kata-kata jarang yang terdampak"
        ],
        "why": "Setiap tokenizer punya vocabulary dan penomoran sendiri. 4881 adalah \" France\" di GPT-2 tapi hal lain di tempat lain: selalu kirim teks, atau ID dari tokenizer yang cocok."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Setiap ID menjadi vektor",
    "summary": "ID token 4881 (\" France\" dalam penomoran GPT-2) memilih satu baris berisi 4.096 angka. Digambar pada sketsa 2D, kata mirip duduk berdekatan dan langkah dari man ke woman sama dengan king ke queen.",
    "nodes": {
      "id": {
        "label": "ID token",
        "sub": "ID GPT-2 4881 = \" France\""
      },
      "table": {
        "label": "Tabel embedding",
        "sub": "32.000 baris × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "baris 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "dekat France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "baris 4881",
      "t-f": "vektor",
      "f-i": "dekat",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Sketsa 2D mainan dari ruang vektor"
    },
    "steps": [
      {
        "title": "Satu ID memilih satu baris",
        "text": [
          "Model menyimpan tabel dengan satu baris per token vocabulary: 32.000 baris berisi 4.096 angka. ID 4881 (\" France\" dalam penomoran GPT-2, dipakai di sini sebagai label) memilih baris 4881.",
          "Baris itu adalah <b>embedding</b> token tersebut, sebuah vektor: daftar angka yang juga bisa dibaca sebagai titik di dalam ruang."
        ],
        "metrics": [
          {
            "label": "Tabel",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Angka",
            "value": "≈ 131 juta"
          }
        ],
        "flows": [
          "4881",
          "4.096 angka"
        ],
        "callout": "baris 4881: 0.012, −0.31, 0.27, … (4.096)"
      },
      {
        "title": "Kata yang dipakai mirip duduk berdekatan",
        "text": [
          "Pipihkan 4.096 dimensi ke sketsa 2D dan France mendarat tepat di sebelah Italy: keduanya muncul dalam jenis kalimat yang sama.",
          "Kedekatan diukur oleh sudut antar vektor, yaitu <b>cosine similarity</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Selengkapnya tentang cosine</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "dekat"
          }
        ],
        "flows": [
          "mirip"
        ]
      },
      {
        "title": "Sebuah langkah bisa membawa makna",
        "text": [
          "Pada sketsa mainan ini, man duduk di (1, 1) dan woman di (1, 3). Langkah di antara keduanya, (0, 2), adalah sebuah <b>arah</b>.",
          "Arah dalam ruang ini bisa mewakili konsep: di sini, kira-kira \"pria → wanita\"."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Langkah yang sama bekerja di tempat lain",
        "text": [
          "King duduk di (5, 1). Tambahkan (0, 2) yang sama dan kamu mendarat di (5, 3): queen.",
          "Jadi king − man + woman ≈ queen. <b>Aritmetika vektor</b> ini hanya bekerja secara kasar pada model nyata, tapi menunjukkan bahwa makna disimpan sebagai geometri."
        ],
        "takeaway": "Makna mirip → titik berdekatan; relasi → sebuah arah.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Tidak ada yang menempatkan titik-titik ini",
        "text": [
          "Tabel mulai sebagai angka acak. Training menggeser setiap baris, seperti bobot lainnya, sampai token yang dipakai di konteks mirip mendapat vektor mirip.",
          "Jadi embedding itu <b>dipelajari</b>: 131 juta dari 7 miliar parameter model kita tinggal di satu tabel ini."
        ],
        "takeaway": "Embedding adalah baris angka hasil belajar; posisinya membawa makna.",
        "subs": {
          "table": "dipelajari saat training"
        },
        "metrics": [
          {
            "label": "Tabel",
            "value": "≈ 131 jt parameter"
          },
          {
            "label": "Porsi dari 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "baris terlatih"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Di ruang embedding sebuah model, \"Monday\" dan \"Tuesday\" sangat berdekatan. Mengapa?",
        "options": [
          "Seseorang mengelompokkan nama hari secara manual",
          "Keduanya muncul dalam konteks yang sangat mirip di teks training",
          "ID token keduanya bersebelahan",
          "Keduanya punya jumlah huruf yang sama"
        ],
        "why": "Embedding dipelajari dari pemakaian. Kata yang mengisi posisi yang sama dalam kalimat didorong menuju vektor yang mirip."
      },
      {
        "q": "Sebuah model punya vocabulary 50.000 token dan vektor berisi 1.024 angka. Berapa besar tabel embedding-nya?",
        "options": [
          "51.024 angka",
          "Sekitar 51 juta angka",
          "Sekitar 1 miliar angka",
          "1.024 angka"
        ],
        "why": "Satu baris per token, satu kolom per dimensi: 50.000 × 1.024 = 51.200.000 ≈ 51 juta angka."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Mengapa membaca satu kata per langkah gagal",
    "summary": "Model lama membaca kalimat 20 kata satu per satu dan sudah melupakan subjeknya saat tiba di kata kerja.",
    "nodes": {
      "w2": {
        "label": "Kata 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Memori 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Memori 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Memori 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Kata 20",
        "sub": "\"are\" atau \"is\"?"
      },
      "sent": {
        "label": "Kalimatnya",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "tulis",
      "m2-10": "8 kata",
      "m10-19": "9 kata",
      "m19-v": "tebak",
      "att": "tengok balik"
    },
    "steps": [
      {
        "title": "Kata kerja bergantung pada kata ke-2",
        "text": [
          "Untuk menulis kata ke-20 dengan benar, model harus mengingat kata ke-2: \"keys\" berbentuk jamak, jadi kata kerjanya \"are\", bukan \"is\".",
          "Kaitan antara kata yang berjauhan disebut <b>long-range dependency</b>. Bahasa penuh dengannya."
        ],
        "metrics": [
          {
            "label": "Jarak",
            "value": "18 kata"
          }
        ]
      },
      {
        "title": "Satu kata pada satu waktu, satu memori",
        "text": [
          "Recurrent network (RNN) membaca kata 1, lalu kata 2, lalu kata 3, memperbarui satu memori berukuran tetap setiap kali. Memori itu disebut <b>hidden state</b>.",
          "\"keys\" tertulis kuat di kata ke-2."
        ],
        "metrics": [
          {
            "label": "\"keys\" di memori",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "memori"
        ]
      },
      {
        "title": "Setiap kata baru menimpa sedikit isi lama",
        "text": [
          "Memori berukuran sama berapa pun panjang kalimatnya, jadi setiap kata baru menggeser sebagian isi lama. Misalkan 80% bertahan per kata (angka mainan): setelah 8 kata, tersisa 0,8⁸ ≈ 17% dari \"keys\".",
          "Versi bergerbang bernama <b>LSTM</b> menyimpan lebih banyak, tetapi teks panjang tetap memudar."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" di memori",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 per kata"
        ]
      },
      {
        "title": "Di kata ke-20, subjeknya hilang",
        "text": [
          "Setelah 17 pembaruan hanya tersisa 0,8¹⁷ ≈ 2%. Kata benda terdekat adalah \"house\" dan \"winter\", jadi model menulis \"is\". Salah.",
          "Training tidak mudah memperbaikinya: beban kesalahan yang mengalir mundur 18 langkah menyusut dengan cara yang sama, yaitu <b>vanishing gradient</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (salah)"
        },
        "metrics": [
          {
            "label": "\"keys\" di memori",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "memudar",
          "\"is\""
        ]
      },
      {
        "title": "Dan ini lambat",
        "text": [
          "Kata ke-20 tidak bisa mulai sebelum kata ke-19 selesai. Kalimat 20 kata berarti 20 langkah berurutan, dan teks 4.096 token berarti 4.096 langkah.",
          "Pekerjaan <b>sekuensial</b> ini membuat GPU, yang dirancang melakukan ribuan hal sekaligus, sebagian besar menganggur."
        ],
        "metrics": [
          {
            "label": "Langkah berurutan",
            "value": "20"
          },
          {
            "label": "Bersamaan",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "Solusinya: tengok balik langsung",
        "text": [
          "Bagaimana jika kata ke-20 bisa langsung melihat setiap kata sebelumnya, bukan ringkasan yang memudar? Itulah <b>attention</b>: \"are\" menemukan \"keys\" dalam satu lompatan.",
          "Setiap posisi bisa melakukannya bersamaan, yang cocok dengan GPU. Langkah berikutnya di kursus ini membahasnya secara penuh."
        ],
        "takeaway": "Satu memori berjalan memudar dan berurutan; attention menengok balik langsung dan paralel.",
        "subs": {
          "verb": "\"are\" (benar)"
        },
        "metrics": [
          {
            "label": "Lompatan ke kata 2",
            "value": "1"
          },
          {
            "label": "Paralel",
            "value": "semua 20"
          }
        ],
        "flows": [
          "tengok balik"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RNN harus meringkas kontrak sepanjang 2.000 kata. Bagian mana yang paling mungkin salah?",
        "options": [
          "Paragraf terakhir",
          "Detail dari halaman-halaman awal, saat ia tiba di bagian akhir",
          "Tidak ada: memorinya tumbuh seiring panjang teks",
          "Hanya angka-angkanya"
        ],
        "why": "Memorinya berukuran tetap dan tertimpa kata demi kata, jadi detail awal paling banyak memudar di bagian akhir."
      },
      {
        "q": "Selain mudah lupa, mengapa RNN sulit dilatih pada dataset raksasa?",
        "options": [
          "Mereka butuh data berlabel",
          "Setiap kata menunggu kata sebelumnya, sehingga pekerjaan tidak bisa disebar ke banyak core GPU",
          "Mereka tidak bisa memakai gradien",
          "Mereka hanya bekerja pada kata pendek"
        ],
        "why": "Langkah sekuensial tidak bisa berjalan bersamaan. Attention memproses semua posisi secara paralel, itulah sebabnya transformer bisa diskalakan."
      }
    ]
  }
});
