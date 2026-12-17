// Bahasa Indonesia: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Menemukan konsep di dalam model",
    "summary": "Sparse autoencoder memecah 4.096 angka satu layer menjadi fitur yang terbaca; satu menyala untuk Golden Gate Bridge, dan menaikkannya membuat model tak membicarakan hal lain.",
    "nodes": {
      "text": {
        "label": "Teks input",
        "sub": "\"kabut menyelimuti jembatan\""
      },
      "act": {
        "label": "Aktivasi layer",
        "sub": "4.096 angka per token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 kemungkinan fitur"
      },
      "feat": {
        "label": "Fitur Golden Gate",
        "sub": "menyala pada jembatan"
      },
      "out": {
        "label": "Balasan",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "layer 16",
      "a-s": "pecah",
      "s-f": "satu fitur",
      "f-a": "naikkan",
      "a-o": "token berikut"
    },
    "steps": [
      {
        "title": "Angka-angkanya tercampur aduk",
        "text": [
          "Di dalam model 7B, katakan di layer 16, setiap token adalah vektor 4.096 angka. Kita ingin membaca apa yang sedang \"dipikirkan\" model.",
          "Tetapi satu angka tidak mewakili satu konsep: masing-masing bereaksi pada banyak hal tak terkait. Peneliti menyebutnya <b>polysemantic</b>."
        ],
        "metrics": [
          {
            "label": "Angka",
            "value": "4.096"
          },
          {
            "label": "Konsep per angka",
            "value": "banyak"
          }
        ],
        "flows": [
          "jembatan"
        ]
      },
      {
        "title": "Pecah vektor menjadi fitur",
        "text": [
          "<b>Sparse autoencoder</b> adalah jaringan tambahan kecil yang dilatih menulis ulang tiap vektor sebagai jumlah dari beberapa arah dalam kamus besar, di sini 65.536 (ilustrasi; terbesar milik Anthropic punya 34 juta), lalu membangunnya kembali.",
          "\"Sparse\" berarti hanya segelintir, sekitar 50 di sini (aslinya: beberapa ratus), yang aktif untuk satu token."
        ],
        "metrics": [
          {
            "label": "Kamus",
            "value": "65.536"
          },
          {
            "label": "Aktif per token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 angka"
        ]
      },
      {
        "title": "Satu fitur, satu konsep",
        "text": [
          "Banyak entri ternyata bermakna satu hal. Dalam studi Anthropic 2024 pada Claude 3 Sonnet, satu <b>fitur</b> menyala untuk Golden Gate Bridge: namanya, deskripsinya, \"jembatan merah di San Francisco\".",
          "Pada \"The capital of France is\" nilainya tetap 0 (angka ilustrasi)."
        ],
        "takeaway": "Fitur mengubah 4.096 angka kusut menjadi konsep yang bisa kamu beri nama.",
        "subs": {
          "feat": "teks jembatan: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Teks jembatan",
            "value": "0,9"
          },
          {
            "label": "Teks lain",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Naikkan dan modelnya berubah",
        "text": [
          "Sekarang tambahkan arah fitur itu kembali ke aktivasi, dikunci di 10× nilai normal tertingginya, pada setiap token. Ini adalah <b>steering</b>.",
          "Saat ditanya \"Apa wujud fisikmu?\", model yang diarahkan itu menjawab bahwa ia adalah Golden Gate Bridge."
        ],
        "subs": {
          "text": "\"Apa wujud fisikmu?\"",
          "out": "\"Saya adalah Golden Gate Bridge…\""
        },
        "metrics": [
          {
            "label": "Kekuatan fitur",
            "value": "× 10"
          }
        ],
        "flows": [
          "pertanyaan",
          "× 10",
          "bicara jembatan"
        ]
      },
      {
        "title": "Mengapa melihat ke dalam",
        "text": [
          "Membaca fitur menunjukkan konsep apa yang aktif, misalnya yang terkait penipuan atau kode tidak aman, dan steering menguji apakah konsep itu menyebabkan perilaku tersebut.",
          "Bidang ini disebut <b>interpretabilitas</b>. Ia masih muda: kamus hari ini baru menjelaskan sebagian dari apa yang dilakukan model."
        ],
        "takeaway": "Fitur memungkinkan kita membaca konsep di dalam model dan mengujinya dengan menaikkan atau menurunkannya.",
        "metrics": [
          {
            "label": "Baca",
            "value": "konsep apa"
          },
          {
            "label": "Arahkan",
            "value": "uji sebab"
          }
        ],
        "flows": [
          "baca",
          "beri nama"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mengapa peneliti memakai sparse autoencoder alih-alih langsung membaca 4.096 angka tersebut?",
        "options": [
          "Angka-angkanya terenkripsi",
          "Setiap angka mencampur banyak konsep; autoencoder menemukan arah yang masing-masing cocok dengan satu konsep",
          "Itu membuat model berjalan lebih cepat",
          "Itu menghilangkan kebutuhan training"
        ],
        "why": "Neuron tunggal bersifat polysemantic. Menulis ulang vektor sebagai beberapa fitur kamus memberi unit yang masing-masing menyala untuk satu konsep yang dikenali."
      },
      {
        "q": "Sebuah tim menemukan fitur \"bahasa Prancis\" lalu menaikkannya. Apa yang mereka harapkan?",
        "options": [
          "Tidak ada: fitur hanya mendeskripsikan, tidak mengubah perilaku",
          "Model condong menulis dalam bahasa Prancis atau tentang Prancis",
          "Model melupakan bahasa Inggris secara permanen"
        ],
        "why": "Menambahkan arah fitur ke aktivasi mendorong model menuju konsep itu selama steering aktif; bobotnya sendiri tidak berubah."
      }
    ]
  },
  "images-as-patches": {
    "title": "Gambar menjadi token juga",
    "summary": "Ana mengirim foto 224 × 224: ia menjadi 196 token patch yang dibaca transformer yang sama berdampingan dengan pertanyaannya.",
    "nodes": {
      "photo": {
        "label": "Foto Ana",
        "sub": "224 × 224 piksel",
        "tag": "gambar"
      },
      "q": {
        "label": "Pertanyaan",
        "sub": "\"Ini kota apa?\"",
        "tag": "teks"
      },
      "patches": {
        "label": "Patch",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "ViT, seringnya CLIP"
      },
      "proj": {
        "label": "Projector",
        "sub": "→ 4.096 angka tiap patch"
      },
      "llm": {
        "label": "Model 7B",
        "sub": "transformer yang sama"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "potong 16 × 16",
      "pa-e": "196 patch",
      "q-l": "token teks"
    },
    "steps": [
      {
        "title": "Satu foto dan satu pertanyaan",
        "text": [
          "Ana mengirim foto menara besi tinggi dan bertanya: \"Ini kota apa?\" Model 7B hanya membaca vektor token berisi 4.096 angka.",
          "Model yang menerima gambar (atau audio) selain teks disebut <b>multimodal</b>. Triknya adalah membuat gambar terlihat seperti token."
        ],
        "metrics": [
          {
            "label": "Gambar",
            "value": "224 × 224 px"
          },
          {
            "label": "Model membaca",
            "value": "hanya token"
          }
        ],
        "flows": [
          "Ini kota apa…"
        ]
      },
      {
        "title": "Potong gambar menjadi kotak-kotak",
        "text": [
          "Iris foto menjadi kotak berukuran 16 × 16 piksel. 224 ÷ 16 = 14, jadi didapat kisi 14 × 14: 196 kotak.",
          "Setiap kotak adalah <b>patch</b>: 16 × 16 piksel × 3 warna = 768 angka. Patch berperan seperti kata di dalam teks."
        ],
        "metrics": [
          {
            "label": "Kisi",
            "value": "14 × 14"
          },
          {
            "label": "Patch",
            "value": "196"
          },
          {
            "label": "Angka tiap patch",
            "value": "768"
          }
        ],
        "flows": [
          "196 patch"
        ]
      },
      {
        "title": "Ubah tiap patch menjadi vektor",
        "text": [
          "<b>Vision encoder</b>, transformer untuk gambar (ViT), membaca semua 196 patch dan memberi masing-masing vektor yang mengetahui tetangganya.",
          "Ia sering dilatih dengan CLIP, mencocokkan jutaan gambar dengan takarirnya, sehingga vektornya sudah membawa makna seperti \"menara besi\"."
        ],
        "subs": {
          "patches": "196 vektor patch"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Samakan ukurannya dengan vektor kata",
        "text": [
          "<b>Projector</b> kecil memetakan tiap vektor patch ke 4.096 angka, persis seukuran embedding kata model 7B.",
          "Bagi model bahasa, 196 vektor ini sekarang terlihat seperti 196 token tambahan."
        ],
        "metrics": [
          {
            "label": "Token gambar",
            "value": "196"
          },
          {
            "label": "Ukuran masing2",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vektor",
          "196 × 4.096"
        ]
      },
      {
        "title": "Satu urutan, satu transformer",
        "text": [
          "196 token gambar dan token teks pertanyaan membentuk <b>satu urutan</b>. Attention membuat \"kota\" melihat ke patch menara, dan model menulis \" Paris\".",
          "Selengkapnya tentang model vision-language: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">model multimodal di kursus FDE</a>."
        ],
        "takeaway": "Potong, encode, proyeksikan: gambar menjadi token yang bisa dibaca transformer yang sama.",
        "metrics": [
          {
            "label": "Urutan",
            "value": "196 gambar + teks"
          },
          {
            "label": "Jawaban",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "gambar",
          "teks",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah model memotong gambar menjadi patch 16 × 16. Berapa banyak token gambar dari foto 336 × 336?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patch per sisi, dan 21 × 21 = 441 token gambar."
      },
      {
        "q": "Mengapa projector dibutuhkan antara vision encoder dan model bahasa?",
        "options": [
          "Untuk memampatkan gambar menjadi satu token",
          "Untuk mengubah tiap vektor patch ke ukuran dan ruang yang dipakai vektor token model bahasa",
          "Untuk menerjemahkan gambar menjadi kata bahasa Inggris"
        ],
        "why": "Model bahasa hanya menerima vektor seukuran embedding-nya sendiri (4.096 angka di sini); projector mempelajari pemetaan itu."
      }
    ]
  }
});
