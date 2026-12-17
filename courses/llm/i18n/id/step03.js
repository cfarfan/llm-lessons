// Bahasa Indonesia: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "Dalam \"The animal didn't cross the street because it was tired\", kata \"it\" mengajukan pertanyaan, setiap kata sebelumnya menawarkan label, dan yang paling cocok menyerahkan maknanya.",
    "nodes": {
      "sent": {
        "label": "Kalimatnya",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "kata 2"
      },
      "street": {
        "label": "street",
        "sub": "kata 6"
      },
      "it": {
        "label": "it",
        "sub": "kata 8: yang mana?"
      },
      "mats": {
        "label": "Tiga matriks terlatih",
        "sub": "vektor × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" perlu tahu maknanya sendiri",
        "text": [
          "Sendirian, \"it\" bisa berarti animal atau street. Agar berguna, vektornya harus menarik makna dari kata sebelumnya.",
          "Jadi \"it\" mengirim sebuah <b>query</b>: vektor yang menyatakan apa yang dicarinya, kira-kira \"sesuatu yang bisa lelah\"."
        ],
        "subs": {
          "it": "query: apa yang lelah?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Setiap kata sebelumnya menawarkan key",
        "text": [
          "Setiap kata sebelumnya punya <b>key</b>: vektor yang mengiklankan dirinya. Kira-kira, \"animal\" bilang \"makhluk hidup\" dan \"street\" bilang \"tempat\".",
          "Key belum berupa jawaban, hanya label untuk dicocokkan."
        ],
        "subs": {
          "animal": "key: makhluk hidup",
          "street": "key: tempat"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query bertemu key: skor kecocokan",
        "text": [
          "Query dibandingkan dengan setiap key, menghasilkan satu angka per kata: <b>skor</b> kecocokan. Di contoh mainan ini, \"animal\" mendapat skor 8 dan \"street\" skor 1.",
          "Skor tinggi berarti \"kata ini punya yang kubutuhkan\"."
        ],
        "labels": {
          "q-a": "skor 8",
          "q-s": "skor 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "Pemenangnya menyerahkan value-nya",
        "text": [
          "Setiap kata juga punya <b>value</b>: isi yang diberikannya saat dipilih. \"animal\" menang, jadi sebagian besar value-nya mengalir ke \"it\".",
          "Sekarang vektor untuk \"it\" membawa makna \"hewan tersebut, yang sedang lelah\"."
        ],
        "takeaway": "Query: yang kubutuhkan. Key: yang kutawarkan. Value: yang kuberikan.",
        "subs": {
          "it": "it ≈ animal, lelah"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Ubah satu kata, kecocokan berubah",
        "text": [
          "Sekarang kalimatnya berakhir \"because it was too wide\". Query dari \"it\" berubah menjadi \"sesuatu yang bisa lebar\". Key-nya tetap sama.",
          "Kali ini \"street\" mendapat skor 7 dan \"animal\" 1, jadi value street yang mengalir masuk. Attention bersifat <b>bergantung konteks</b>: tidak ada daftar kata yang ditetapkan di awal."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ street, lebar"
        },
        "labels": {
          "q-a": "skor 1",
          "q-s": "skor 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Ketiganya berasal dari vektor yang sama",
        "text": [
          "Query, key, dan value tidak disimpan di mana pun. Vektor setiap token dikalikan dengan tiga matriks terlatih, masing-masing satu <b>proyeksi</b>, untuk membuatnya saat itu juga.",
          "Pada model 7B kita, setiap attention head membuat query, key, dan value berisi 128 angka per token."
        ],
        "takeaway": "Training mempelajari matriksnya; query, key, dan value dihitung baru untuk setiap teks.",
        "metrics": [
          {
            "label": "Per head",
            "value": "128 angka masing-masing"
          },
          {
            "label": "Matriks",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam \"Ana gave Ben the book because he asked\", key kata mana yang seharusnya paling cocok dengan query dari \"he\"?",
        "options": [
          "\"book\", kata benda terdekat",
          "\"Ben\", laki-laki yang disebut sebelumnya",
          "\"asked\", kata berikutnya",
          "\"he\" hanya bisa memperhatikan dirinya sendiri"
        ],
        "why": "\"he\" mengirim query untuk orang laki-laki; \"Ben\" menawarkannya di key-nya. Attention mencocokkan berdasarkan isi, bukan jarak."
      },
      {
        "q": "Dari mana asal query, key, dan value milik sebuah token?",
        "options": [
          "Dicari di tabel tetap per kata",
          "Vektornya saat ini dikalikan dengan tiga matriks terlatih",
          "Ditetapkan oleh tokenizer",
          "Disalin dari token sebelumnya"
        ],
        "why": "Ketiganya dihitung langsung dari vektor token menggunakan matriks terlatih Wq, Wk, dan Wv, sehingga bergantung pada konteks."
      }
    ]
  },
  "attention-weights": {
    "title": "Skor menjadi bobot",
    "summary": "Empat skor kecocokan untuk \"it\" melewati pembagian, softmax, dan jumlah terbobot, dengan setiap angka ditampilkan agar kamu bisa mengeceknya.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "\"it\" baru",
        "sub": "campuran terbobot value"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × value"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Dot product memberi skor mentah",
        "text": [
          "Query dari \"it\" dibandingkan dengan tiap key lewat <b>dot product</b>: kalikan kedua vektor angka demi angka lalu jumlahkan semua. Arah yang mirip memberi angka besar.",
          "Skor mainan, dengan vektor berisi d = 4 angka: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "skor 1",
          "animal": "skor 6",
          "street": "skor 2",
          "itself": "skor 3"
        },
        "metrics": [
          {
            "label": "Ukuran head d",
            "value": "4 (mainan)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Bagi dengan √d",
        "text": [
          "Bagi setiap skor dengan √d = √4 = 2: 0,5; 3; 1; 1,5. Pada vektor lebih panjang, dot product membesar, dan skor raksasa akan membuat langkah berikutnya menjadi serba-ekstrem.",
          "<b>Penskalaan</b> ini menjaganya tetap jinak. Pada model 7B kita d = 128, jadi dibagi √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Head nyata: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: bobot yang berjumlah 1",
        "text": [
          "<b>Softmax</b> memangkatkan e dengan tiap skor (1,65; 20,09; 2,72; 4,48), lalu membagi masing-masing dengan totalnya, 28,93.",
          "Bobotnya: 0,057; 0,694; 0,094; 0,155. Semuanya positif, berjumlah 1, dan yang paling cocok mendapat porsi terbesar."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Total",
            "value": "28,93"
          },
          {
            "label": "Jumlah bobot",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Campur value sesuai bobotnya",
        "text": [
          "Kalikan vektor value tiap kata dengan bobotnya lalu jumlahkan: sebuah <b>jumlah terbobot</b>.",
          "Vektor baru untuk \"it\" adalah 0,694 animal, 0,155 dirinya sendiri, 0,094 street, 0,057 The. Sebagian besar animal, ditambah sedikit dari sisanya."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "Dari \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Semua token, sekaligus",
        "text": [
          "Setiap token melakukan hal yang sama dengan setiap token yang boleh dilihatnya, sekaligus: satu tabel skor besar, satu softmax per baris, satu jumlah terbobot per token.",
          "Token yang memperhatikan teks asalnya sendiri disebut <b>self-attention</b>. Isinya hanya kali, tambah, dan softmax, yang dijalankan GPU dengan cepat."
        ],
        "takeaway": "Skor → ÷√d → softmax → bobot berjumlah 1 → jumlah terbobot dari value.",
        "metrics": [
          {
            "label": "Langkah",
            "value": "dot · ÷√d · softmax · sum"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tiga skor terskala bernilai 2, 2, dan 2. Bobot attention apa yang dihasilkan softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Sekitar 0,33 masing-masing",
          "0,5; 0,25; 0,25"
        ],
        "why": "Softmax mengubah skor yang sama menjadi bobot yang sama, dan bobot selalu berjumlah 1, jadi masing-masing mendapat 1/3."
      },
      {
        "q": "Mengapa membagi dot product dengan √d sebelum softmax?",
        "options": [
          "Agar bobot berjumlah 1",
          "Vektor panjang menghasilkan dot product besar, yang mendorong softmax menaruh hampir semua bobot pada satu token",
          "Untuk menghemat memori",
          "Untuk menyembunyikan token masa depan"
        ],
        "why": "Softmax dari skor sangat besar hampir menjadi one-hot, dan gradiennya lenyap. Penskalaan dengan √d menjaga skor pada rentang tempat belajar tetap bekerja."
      }
    ]
  },
  "causal-mask": {
    "title": "Dilarang mengintip masa depan",
    "summary": "Satu kalimat training memberi 5 tes token berikutnya sekaligus, tetapi hanya jika setiap posisi diblokir agar tidak melihat kata-kata setelahnya.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "tebak \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "tebak \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "tebak \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "tebak \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "tebak \" Paris\""
      },
      "legend": {
        "label": "Kolom: The · capital · of · France · is",
        "sub": "■ boleh lihat · □ diblokir"
      },
      "rule": {
        "label": "Mask-nya",
        "sub": "skor token berikutnya → −∞, jadi softmax memberi bobot 0"
      }
    },
    "edges": {
      "peek": "mengintip"
    },
    "steps": [
      {
        "title": "Satu kalimat, lima tes",
        "text": [
          "Teks training: \"The capital of France is Paris\". Setiap posisi adalah satu tes: setelah \"The\", tebak \" capital\"; setelah \"capital\", tebak \" of\"; dan seterusnya.",
          "Ini adalah <b>prediksi token berikutnya</b>, dan satu kalimat memberi 5 tes sekaligus."
        ],
        "metrics": [
          {
            "label": "Tes dari satu kalimat",
            "value": "5"
          }
        ]
      },
      {
        "title": "Tanpa aturan, ia menyontek",
        "text": [
          "Jika \"capital\" boleh memperhatikan setiap token, ia bisa melihat token berikutnya \" of\" dan menyalinnya. Training loss jatuh mendekati 0, dan model tidak belajar apa pun yang berguna.",
          "Melihat jawaban saat training adalah <b>kebocoran</b>. Saat menulis teks sungguhan, kata berikutnya belum ada."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Training loss",
            "value": "≈ 0"
          },
          {
            "label": "Berguna?",
            "value": "tidak"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Blokir setiap token setelahnya",
        "text": [
          "Sebelum softmax, setel skor setiap token setelahnya ke −∞. e^−∞ = 0, jadi token-token itu mendapat bobot 0 dan value-nya tidak pernah sampai.",
          "Inilah <b>causal mask</b>: setiap posisi hanya melihat dirinya sendiri dan posisi sebelumnya."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Skor berikutnya",
            "value": "−∞ → bobot 0"
          }
        ]
      },
      {
        "title": "Segitiga pandangan yang diizinkan",
        "text": [
          "Baris 1 melihat 1 token, baris 2 melihat 2, sampai baris 5 melihat semua 5. Totalnya 1 + 2 + 3 + 4 + 5 = 15 dari 25 sel.",
          "Sel yang diizinkan membentuk <b>segitiga bawah</b>; 10 sel lainnya diblokir."
        ],
        "metrics": [
          {
            "label": "Diizinkan",
            "value": "15 dari 25"
          },
          {
            "label": "Diblokir",
            "value": "10"
          }
        ]
      },
      {
        "title": "Tes jujur, semua dalam satu lintasan",
        "text": [
          "Dengan mask, kelima tes berjalan <b>paralel</b> dalam satu lintasan, dan tidak ada yang bisa menyontek. Training cocok dengan pemakaian nyata, tempat hanya token sebelumnya yang ada.",
          "Saat generasi, aturan yang sama berlaku: \" Paris\" dihitung dari 5 token sebelumnya."
        ],
        "takeaway": "Causal mask memungkinkan satu lintasan melatih setiap posisi tanpa melihat jawabannya.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Tes per lintasan",
            "value": "5"
          },
          {
            "label": "Training loss",
            "value": "jujur"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Satu urutan training punya 1.000 token. Dengan causal mask, berapa banyak tes token berikutnya yang diberikan satu forward pass?",
        "options": [
          "1, hanya token terakhir",
          "Sekitar 1.000, satu per posisi",
          "1.000.000, satu per pasangan token",
          "32, satu per layer"
        ],
        "why": "Setiap posisi memprediksi token setelahnya, dan mask menjaga setiap tes tetap jujur, jadi satu lintasan menilai sekitar 1.000 prediksi."
      },
      {
        "q": "Seseorang menghapus causal mask dari training model. Training loss turun cepat, tetapi hasil generasinya omong kosong. Mengapa?",
        "options": [
          "Learning rate menjadi terlalu tinggi",
          "Setiap posisi bisa melihat token yang harus diprediksi, sehingga ia belajar menyalin alih-alih memprediksi",
          "Vocabulary mengecil",
          "Softmax berhenti berjumlah 1"
        ],
        "why": "Tanpa mask, jawaban bocor lewat attention. Saat generasi tidak ada token masa depan untuk disalin, jadi jalan pintas itu gagal."
      }
    ]
  },
  "multi-head": {
    "title": "Banyak head, banyak pertanyaan",
    "summary": "Model 7B memecah attention menjadi 32 head berisi 128 angka. Tiga di antaranya melihat \"The capital of France is\" untuk alasan berbeda, pada saat bersamaan.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "kata tepat sebelumnya"
      },
      "h2": {
        "label": "Head 2",
        "sub": "apa yang ditanyakan"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", digabung",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Satu pertanyaan tidak cukup",
        "text": [
          "Untuk memprediksi apa yang muncul setelah \"is\", model butuh beberapa fakta sekaligus: kata tepat sebelumnya, apa yang ditanyakan, negara mana.",
          "Jadi attention berjalan sebagai 32 <b>head</b>, masing-masing memproyeksikan 4.096 angka menjadi 128 dengan matriks query, key, dan value sendiri."
        ],
        "metrics": [
          {
            "label": "Head",
            "value": "32"
          },
          {
            "label": "Masing-masing",
            "value": "128 angka"
          },
          {
            "label": "Total",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: kata tepat sebelumnya",
        "text": [
          "Head 1 hampir selalu menaruh bobotnya pada token sebelumnya. Dari \"is\" ia melihat ke \"France\".",
          "Head seperti ini, <b>previous-token head</b>, muncul di hampir setiap model terlatih."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: apa yang ditanyakan",
        "text": [
          "Head 2 dari \"is\" menengok mundur tiga kata ke \"capital\": hal yang harus menjadi jawabannya.",
          "Setiap head <b>terspesialisasi</b> selama training: tidak ada yang membagi tugasnya, mereka muncul sendiri karena menurunkan loss."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, dan 29 lainnya, bersamaan",
        "text": [
          "Pada \" France\", head 3 terhubung mundur ke \"capital\": ibu kota Prancis. Semua 32 head berjalan paralel, <b>masing-masing pada</b> 128 angkanya sendiri.",
          "Ketiganya disederhanakan; head nyata lebih rumit dan banyak yang mengerjakan beberapa tugas."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Gabungkan jawabannya kembali",
        "text": [
          "Setiap head mengembalikan 128 angka. Diletakkan berdampingan, semuanya <b>digabungkan</b> kembali menjadi 32 × 128 = 4.096, lalu satu matriks terlatih lagi mencampurnya.",
          "Kini vektor pada \"is\" membawa makna \"ibu kota, dari Prancis, muncul berikutnya\": siap untuk \" Paris\"."
        ],
        "takeaway": "Banyak head kecil mengajukan pertanyaan berbeda secara paralel; jawabannya digabung menjadi satu vektor.",
        "metrics": [
          {
            "label": "Head × ukuran",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah model punya hidden size 2.048 dan 16 head. Berapa banyak angka yang dimiliki query tiap head?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "Hidden size dibagi rata ke seluruh head: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Mengapa memakai 32 head berukuran 128 alih-alih satu head berukuran 4.096?",
        "options": [
          "Satu head besar terlalu lambat dihitung",
          "Satu head hanya memberi satu set bobot per token, jadi hanya bisa mengikuti satu relasi; banyak head mengikuti banyak relasi",
          "Head dibutuhkan untuk memblokir token masa depan",
          "Setiap head menangani satu dari 32 layer"
        ],
        "why": "Satu softmax hanya bisa menyebarkan satu pola perhatian. Head terpisah memungkinkan token melihat kata sebelumnya, subjek, dan lainnya sekaligus."
      }
    ]
  }
});
