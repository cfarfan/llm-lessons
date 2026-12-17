// Bahasa Indonesia: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Bagaimana chat menjadi satu teks",
    "summary": "Chat Ana dibungkus token khusus yang menandai siapa berbicara; model melihat satu urutan token dan belajar berhenti pada token akhir giliran.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "mengajukan pertanyaan"
      },
      "app": {
        "label": "Aplikasi chat",
        "sub": "daftar pesan"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "tambah token khusus"
      },
      "seq": {
        "label": "Satu urutan",
        "sub": "semua giliran berurutan"
      },
      "model": {
        "label": "Model chat",
        "sub": "melanjutkan teks"
      }
    },
    "edges": {
      "a-p": "ketik",
      "p-t": "pesan",
      "t-s": "token",
      "s-m": "baca",
      "m-p": "jawaban"
    },
    "steps": [
      {
        "title": "Chat adalah daftar pesan",
        "text": [
          "Ana mengetik \"What is the capital of France?\". Aplikasi menyimpannya sebagai pesan dengan <b>peran</b>: system (pengaturan), user (Ana), atau assistant (model).",
          "Tetapi model tidak tahu apa itu \"pesan\". Ia hanya membaca token."
        ],
        "metrics": [
          {
            "label": "Peran",
            "value": "3"
          },
          {
            "label": "Pesan",
            "value": "1"
          }
        ],
        "flows": [
          "pertanyaan"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Template meratakannya",
        "text": [
          "<b>Chat template</b> mengubah daftar itu menjadi satu teks. Tiap pesan dibungkus penanda yang menyatakan siapa berbicara dan di mana gilirannya berakhir.",
          "Format ini (ChatML) membungkus setiap giliran dengan &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "pesan",
          "satu teks"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Penanda adalah token khusus",
        "text": [
          "Setiap penanda adalah satu <b>token khusus</b>: ID cadangan yang ditambahkan ke vocabulary dan tidak pernah muncul di teks web, sehingga tidak tertukar dengan kata biasa.",
          "Dua per giliran: satu untuk membukanya, satu untuk menutupnya."
        ],
        "metrics": [
          {
            "label": "Token khusus / giliran",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Buka giliran assistant, lalu biarkan ia melanjutkan",
        "text": [
          "Aplikasi mengakhiri teks dengan giliran assistant yang terbuka: &lt;|im_start|&gt;assistant. Ini adalah <b>generation prompt</b>.",
          "Model melakukan hal yang selalu dilakukannya: memprediksi token berikutnya. Di sini lanjutan yang paling mungkin adalah sebuah jawaban."
        ],
        "subs": {
          "seq": "berakhir: …assistant"
        },
        "metrics": [
          {
            "label": "Urutan dilihat model",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Ia berhenti pada token akhir giliran",
        "text": [
          "Model menulis \"The capital of France is Paris.\" lalu menghasilkan &lt;|im_end|&gt;. Aplikasi mengawasi <b>token akhir giliran</b> ini, berhenti menghasilkan token, lalu menampilkan jawabannya.",
          "Berhenti di situ adalah hasil belajar dari ribuan contoh chat yang berakhir dengan cara sama."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Template salah, perilaku aneh",
        "text": [
          "Beri model format yang berbeda dari saat training dan ia mungkin tak pernah mengeluarkan token akhirnya, terus menulis, bahkan mengarang pertanyaan Ana berikutnya. Itulah <b>ketidakcocokan template</b>.",
          "Library membaca template yang tepat dari file model, jadi gunakan itu."
        ],
        "takeaway": "Peran menjadi token khusus; model melihat satu teks dan berhenti di token akhir gilirannya.",
        "subs": {
          "tmpl": "format salah"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Setelah fine-tune, modelmu menjawab lalu terus menulis: \"User: thanks! Assistant: you're welcome…\". Apa penyebab paling mungkin?",
        "options": [
          "Model terlalu kecil",
          "Inference memakai chat template berbeda, sehingga token akhir giliran tak pernah muncul atau tak diawasi",
          "Temperature terlalu rendah"
        ],
        "why": "Model belajar menutup gilirannya dengan satu token spesifik dalam satu format. Format berbeda, atau aturan berhenti pada token yang salah, membuatnya terus berjalan."
      },
      {
        "q": "Mengapa model chat membutuhkan token khusus?",
        "options": [
          "Karena model hanya membaca satu urutan token, sehingga peran dan akhir giliran harus ditulis di dalamnya",
          "Untuk membuat teks lebih pendek",
          "Karena teks web tidak punya tanda baca"
        ],
        "why": "Tidak ada input \"pesan\" yang terpisah. Siapa berbicara dan di mana giliran berakhir harus ditandai di dalam urutan, memakai ID yang tak pernah dipakai teks biasa."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Dari mana percakapan berasal",
    "summary": "Ben menulis 1.000 contoh chat dengan tangan; model generator mengubahnya menjadi 100.000 lagi, dan filter membuang separuhnya sebelum dipakai untuk training.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "tulis manual"
      },
      "seed": {
        "label": "Set awal",
        "sub": "1.000 chat manusia"
      },
      "gen": {
        "label": "Model generator",
        "sub": "menulis chat baru"
      },
      "raw": {
        "label": "Chat sintetis",
        "sub": "100.000 mentah"
      },
      "filt": {
        "label": "Filter",
        "sub": "dedup · nilai · cek"
      },
      "final": {
        "label": "Set training",
        "sub": "51.000 chat"
      }
    },
    "edges": {
      "b-s": "tulis",
      "s-g": "contoh",
      "r-f": "100.000",
      "f-t": "50.000 lolos",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Manusia menulis contoh pertama",
        "text": [
          "Untuk mengajari model menjawab, lab butuh <b>data instruksi</b>: prompt berpasangan dengan jawaban ideal. Ben, seorang labeler, menulisnya dengan tangan.",
          "Angka ilustrasi: sekitar 20 menit per contoh, 1.000 contoh bagus memakan sekitar 333 jam kerja Ben."
        ],
        "metrics": [
          {
            "label": "Per contoh",
            "value": "~20 mnt"
          },
          {
            "label": "1.000 contoh",
            "value": "≈ 333 jam"
          }
        ],
        "flows": [
          "prompt + jawaban"
        ]
      },
      {
        "title": "Model mempelajari pola dari set awal",
        "text": [
          "1.000 chat itu menjadi benih (seed). Model generator yang kuat diperlihatkan beberapa di antaranya lalu diminta membuat yang baru tentang topik lain dengan gaya yang sama.",
          "Teks yang ditulis satu model untuk melatih model lain adalah <b>data sintetis</b>."
        ],
        "flows": [
          "5 contoh"
        ]
      },
      {
        "title": "100.000 chat dalam hitungan jam",
        "text": [
          "Generator menulis 100.000 chat, 100× lipat benihnya, dalam hitungan jam alih-alih bulan. Ia juga bisa sengaja membuat prompt lebih sulit dengan menambah langkah dan batasan: <b>instruction evolution</b> (Auto-Evol melakukannya otomatis)."
        ],
        "metrics": [
          {
            "label": "Chat mentah",
            "value": "100.000"
          },
          {
            "label": "vs benih",
            "value": "100×"
          }
        ],
        "flows": [
          "chat baru"
        ]
      },
      {
        "title": "Saring ketat: separuh dibuang",
        "text": [
          "Output mentah sering berulang dan mengandung kesalahan. Duplikat mirip dihapus (Semhash), jawaban yang bisa dicek diperiksa (jalankan kode, cek matematika), dan model juri menilai sisanya: <b>LLM-as-a-judge</b>.",
          "Di sini 50.000 dari 100.000 dibuang."
        ],
        "subs": {
          "filt": "50.000 dibuang"
        },
        "metrics": [
          {
            "label": "Dibuang",
            "value": "50.000"
          },
          {
            "label": "Disimpan",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "Campuran akhirnya",
        "text": [
          "Set training berisi 1.000 chat manusia plus 50.000 chat sintetis tersaring: 51.000. Contoh Ben tetap menjadi standar mutu dan dipakai mengecek sisanya.",
          "Model meniru kesalahan generatornya, jadi <b>kualitas mengalahkan kuantitas</b>."
        ],
        "takeaway": "Manusia membuat benih, model menggandakan, filter menentukan mana yang layak dipelajari.",
        "metrics": [
          {
            "label": "Manusia",
            "value": "1.000"
          },
          {
            "label": "Sintetis",
            "value": "50.000"
          },
          {
            "label": "Total",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Generator-mu menulis 40.000 soal cerita matematika beserta jawabannya, dan salah sekitar 10%. Filter mana yang paling membantu?",
        "options": [
          "Hapus soal yang hampir duplikat",
          "Hitung ulang setiap jawaban dengan kalkulator atau solver dan buang yang tidak cocok",
          "Simpan semuanya: data lebih banyak selalu membantu"
        ],
        "why": "Bila jawaban bisa dicek secara mekanis, ceklah. Deduplikasi tidak menangkap jawaban salah, dan melatih pada 4.000 jawaban salah justru mengajarkan kesalahan."
      },
      {
        "q": "Jika model bisa menulis 100.000 chat dalam hitungan jam, mengapa lab masih membayar orang seperti Ben?",
        "options": [
          "Model tidak bisa menulis dalam format chat",
          "Contoh manusia menjadi benih gaya, menetapkan standar kualitas, dan menangkap titik buta generator",
          "Hukum mewajibkan data training ditulis manusia"
        ],
        "why": "Data sintetis mewarisi kesalahan dan kebiasaan generator. Contoh yang ditulis dan dicek manusia menjadi jangkar seperti apa jawaban yang baik."
      }
    ]
  }
});
