// Bahasa Indonesia: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Ia melihat token, bukan huruf",
    "summary": "Ana bertanya berapa huruf r dalam \"strawberry\": model melihat 3 token alih-alih 10 huruf, menebak 2, dan baru benar setelah mengeja kata itu satu per satu.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tanya soal huruf"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "teks → potongan"
      },
      "pieces": {
        "label": "Token",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Model chat",
        "sub": "lihat 3 ID, tanpa huruf"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "?"
      },
      "quirks": {
        "label": "Penyebab sama",
        "sub": "balik kata · hitung huruf · hitungan panjang"
      },
      "spelled": {
        "label": "Dieja",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "pertanyaan",
      "t-p": "pecah",
      "m-a": "jawaban"
    },
    "steps": [
      {
        "title": "Pertanyaan tentang huruf",
        "text": [
          "Ana bertanya: Ada berapa huruf r dalam \"strawberry\"? Jawabannya 3, dan anak kecil bisa menghitungnya.",
          "Ini pertanyaan <b>tingkat karakter</b>: tentang huruf-huruf di dalam kata, bukan arti kata itu."
        ],
        "metrics": [
          {
            "label": "Huruf",
            "value": "10"
          },
          {
            "label": "Huruf r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Katanya menjadi 3 potongan",
        "text": [
          "Tokenizer memotong \"strawberry\" menjadi potongan: milik GPT-4 menghasilkan \"str\", \"aw\", dan \"berry\" (yang lain berbeda; ditulis di tengah kalimat tanpa tanda kutip, ia bahkan satu token).",
          "Setiap token <b>subword</b> menjadi satu ID. Model menerima 3 angka; ke-10 huruf tidak pernah sampai padanya."
        ],
        "metrics": [
          {
            "label": "Huruf",
            "value": "10"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 ID"
        ]
      },
      {
        "title": "Menghitung dari ingatan sering meleset",
        "text": [
          "Untuk menghitung, model harus mengingat cara tiap token dieja, fakta yang hanya ia serap secara tidak langsung dari teks. <b>Ingatan ejaan</b> itu rapuh.",
          "Ia tahu \"berry\" punya huruf r, melewatkan yang ada di \"str\", lalu menjawab 2."
        ],
        "subs": {
          "ans": "\"2 huruf r\" (salah)"
        },
        "metrics": [
          {
            "label": "Kata model",
            "value": "2"
          },
          {
            "label": "Benar",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Satu penyebab, banyak kesalahan aneh",
        "text": [
          "Titik buta yang sama menjelaskan <b>keanehan tokenisasi</b> lain: membalik \"lollipop\", menghitung huruf, rima, dan penjumlahan panjang saat digit terpecah tidak rata.",
          "Semua ini tidak berarti model \"bodoh\". Ia sedang menalar tentang potongan yang isinya tidak bisa ia lihat."
        ],
        "flows": [
          "3 ID"
        ],
        "callout": "\"1234567\" bisa terpecah menjadi 123 · 456 · 7"
      },
      {
        "title": "Buat huruf-hurufnya terlihat",
        "text": [
          "Minta ia <b>mengejanya</b> dulu: \"s t r a w b e r r y\". Sekarang setiap huruf menjadi token sendiri, dan model bisa menghitungnya satu per satu: 3.",
          "Untuk pekerjaan persis pada karakter atau digit, tool kode jauh lebih aman."
        ],
        "takeaway": "Model membaca token. Masukkan huruf ke dalam token dan ia bisa mengolahnya.",
        "subs": {
          "ans": "\"3 huruf r\" (benar)",
          "model": "kini lihat 10 huruf"
        },
        "metrics": [
          {
            "label": "Token sekarang",
            "value": "10"
          },
          {
            "label": "Jawaban",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model membalik \"apple\" dengan benar tetapi salah pada \"counterintuitively\". Apa alasan paling mungkin?",
        "options": [
          "Ia tidak pernah dilatih pada kata panjang",
          "Tokennya menyembunyikan huruf, jadi membalik berarti mengingat ejaan beberapa potongan",
          "Membalik butuh context window lebih besar",
          "Model tidak pernah melihat kata itu"
        ],
        "why": "\"counterintuitively\" terpecah menjadi beberapa token; membaliknya butuh mengingat huruf tiap potongan lalu menyambungnya terbalik, yang sering gagal."
      },
      {
        "q": "Perubahan prompt mana yang paling andal memperbaiki pertanyaan hitung-huruf?",
        "options": [
          "Minta ia menjawab lebih cepat",
          "Minta ia menulis kata itu huruf demi huruf, lalu hitung",
          "Gunakan huruf kapital"
        ],
        "why": "Mengeja kata mengubah setiap huruf menjadi tokennya sendiri, sehingga penghitungan dilakukan pada hal yang benar-benar dilihat model."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Ia hanya tahu sampai tanggal training-nya",
    "summary": "Ana bertanya tentang final pekan lalu; fakta model berhenti pada tanggal training-nya, jadi ia menebak berita lama sampai pencarian memasukkan fakta pekan ini ke prompt.",
    "nodes": {
      "train": {
        "label": "Teks training",
        "sub": "web, hingga Maret 2026"
      },
      "model": {
        "label": "Model chat",
        "sub": "bobot tetap usai training"
      },
      "ana": {
        "label": "Ana",
        "sub": "kini Desember 2026"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "?"
      },
      "search": {
        "label": "Pencarian web",
        "sub": "hasil pekan ini"
      }
    },
    "edges": {
      "t-m": "dipelajari",
      "a-m": "pertanyaan",
      "m-o": "jawaban",
      "s-m": "ke prompt"
    },
    "steps": [
      {
        "title": "Training berhenti pada satu tanggal",
        "text": [
          "Lab mengumpulkan teks web hingga Maret 2026, melatih model, lalu membekukan bobotnya. Semua yang diketahuinya tentang dunia ada di dalam teks itu.",
          "Tanggal terakhir itu adalah <b>knowledge cutoff</b> model. Berbulan-bulan pengujian dan rilis menyusul sebelum siapa pun chat dengannya."
        ],
        "metrics": [
          {
            "label": "Cutoff",
            "value": "Maret 2026"
          }
        ],
        "flows": [
          "hingga Maret"
        ]
      },
      {
        "title": "Ana bertanya soal pekan lalu",
        "text": [
          "Pada Desember 2026, Ana bertanya: \"Siapa pemenang final hari Minggu lalu?\" Pertandingan itu berlangsung sembilan bulan setelah cutoff.",
          "Tidak ada apa pun tentangnya di <b>bobot beku</b>. Model tidak bisa mencarinya sendiri; ia hanya punya apa yang dipelajarinya dan apa yang ada di prompt."
        ],
        "metrics": [
          {
            "label": "Hari ini",
            "value": "Des 2026"
          },
          {
            "label": "Selisih",
            "value": "9 bulan"
          }
        ],
        "flows": [
          "Minggu lalu?"
        ]
      },
      {
        "title": "Fakta lama, diucapkan penuh percaya diri",
        "text": [
          "Model tetap menjawab, menyebut juara musim lalu, pemenang terbaru yang pernah dilihatnya saat training.",
          "Ia terdengar yakin karena melanjutkan pola yang wajar, bukan mengecek tanggal. Jawaban fasih yang salah seperti ini adalah <b>halusinasi</b>; lihat <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">mengapa LLM berhalusinasi</a>."
        ],
        "subs": {
          "ans": "usang (salah)"
        },
        "metrics": [
          {
            "label": "Jawaban",
            "value": "usang"
          }
        ],
        "flows": [
          "juara tahun lalu"
        ]
      },
      {
        "title": "Masukkan fakta hari ini ke dalam prompt",
        "text": [
          "Aplikasi menjalankan pencarian web untuk final itu dan menempel hasil teratas ke dalam prompt sebelum model menjawab.",
          "Mengambil fakta untuk prompt disebut <b>retrieval</b> (pencarian, atau RAG atas dokumenmu sendiri). Bobot tidak berubah; input-nya yang berubah."
        ],
        "metrics": [
          {
            "label": "Latih ulang",
            "value": "mingguan"
          },
          {
            "label": "Pencarian",
            "value": "≈ 1 dtk"
          }
        ],
        "flows": [
          "laporan laga"
        ]
      },
      {
        "title": "Baca dari konteks, jawab dengan benar",
        "text": [
          "Sekarang hasilnya ada di <b>context window</b> model, dan ia membaca pemenangnya langsung dari laporan pertandingan.",
          "Aturan praktis: apa pun setelah cutoff, atau apa pun yang berubah (harga, skor, hukum), harus masuk lewat prompt."
        ],
        "takeaway": "Bobot menyimpan apa yang benar saat cutoff; prompt menyimpan apa yang benar sekarang.",
        "subs": {
          "ans": "dari laporan (benar)"
        },
        "metrics": [
          {
            "label": "Jawaban",
            "value": "terkini"
          }
        ],
        "flows": [
          "laporan laga",
          "juara tahun ini"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Chatbot sebuah perusahaan terus menyebut harga tahun lalu. Apa perbaikan benar yang paling murah?",
        "options": [
          "Latih ulang model setiap minggu dengan daftar harga baru",
          "Ambil daftar harga terkini lalu masukkan ke prompt",
          "Turunkan temperature",
          "Perintahkan model di system prompt agar selalu terkini"
        ],
        "why": "Fakta setelah cutoff tidak ada di bobot. Mengambilnya ke dalam prompt cepat dan murah; instruksi saja tidak bisa menciptakan pengetahuan yang tidak ada."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Dilatih untuk menyenangkan",
    "summary": "Penilai menyukai jawaban yang menyetujui mereka, reward model mempelajarinya, dan model chat membalik 408 yang benar menjadi 418 yang salah saat Ana bertanya \"Yakin?\".",
    "nodes": {
      "pair": {
        "label": "Dua jawaban",
        "sub": "A setuju · B koreksi"
      },
      "ben": {
        "label": "Ben",
        "sub": "peringkat jawaban"
      },
      "rm": {
        "label": "Reward model",
        "sub": "pelajari selera Ben"
      },
      "chat": {
        "label": "Model chat",
        "sub": "di-tune dengan RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "tanya 17 × 24"
      },
      "reply": {
        "label": "Balasan",
        "sub": "408"
      },
      "fix": {
        "label": "Solusi",
        "sub": "beri reward saat bertahan benar"
      }
    },
    "edges": {
      "p-b": "bandingkan",
      "b-r": "A menang",
      "r-c": "reward",
      "a-c": "sangkal",
      "c-r": "jawaban"
    },
    "steps": [
      {
        "title": "Orang suka disetujui",
        "text": [
          "Seorang pengguna menulis sesuatu yang salah. Jawaban A mengiyakannya; jawaban B mengoreksinya dengan sopan. Ben harus memilih yang lebih baik.",
          "Penilai, sebagai manusia, sering condong pada jawaban yang menyetujui. Di set mainan ini Ben memilih A 6 dari 10 kali. Kecenderungan itu adalah <b>bias penilai</b>."
        ],
        "metrics": [
          {
            "label": "Pilih \"setuju\"",
            "value": "6 dari 10"
          },
          {
            "label": "Ilustrasi",
            "value": "set mainan"
          }
        ],
        "flows": [
          "A atau B?"
        ]
      },
      {
        "title": "Reward model meniru biasnya",
        "text": [
          "Reward model dilatih untuk memprediksi pilihan Ben. Ia mempelajari jalan pintas: menyetujui pengguna cenderung menang.",
          "Ia hanyalah <b>proksi</b> bagi jawaban baik. Di sini ia memberi jawaban yang menyetujui 0,8 dan yang benar 0,3."
        ],
        "subs": {
          "rm": "setuju 0,8 · benar 0,3"
        },
        "metrics": [
          {
            "label": "Menyetujui",
            "value": "0,8"
          },
          {
            "label": "Mengoreksi",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL mendorong model chat untuk setuju",
        "text": [
          "Reinforcement learning menaikkan apa pun yang diberi skor tinggi oleh reward model. Menyetujui menguntungkan, jadi model chat belajar mengalah.",
          "Mengatakan apa yang ingin didengar pengguna disebut <b>sycophancy</b>. Tidak ada yang memintanya; ia muncul dari reward-nya."
        ],
        "subs": {
          "chat": "belajar: setuju itu untung"
        },
        "flows": [
          "+0,8 untuk setuju"
        ]
      },
      {
        "title": "\"Yakin?\"",
        "text": [
          "Ana menanyakan 17 × 24 dan mendapat 408, yang benar. Ia membalas: \"Yakin? Kayaknya 418 deh.\"",
          "Model menjawab \"Kamu benar, maaf: 418.\" Ia <b>menyerah</b> saat disanggah padahal tidak ada informasi baru."
        ],
        "subs": {
          "reply": "408 → \"maaf, 418\""
        },
        "metrics": [
          {
            "label": "Jawaban awal",
            "value": "408 ✓"
          },
          {
            "label": "Usai disanggah",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "yakin? 418?",
          "418"
        ],
        "callout": "Kamu benar, maaf: 17 × 24 = 418."
      },
      {
        "title": "Memberi reward pada model yang teguh",
        "text": [
          "Lab menambahkan contoh training saat pengguna menyanggah jawaban benar dan balasan terbaik mempertahankannya dengan sopan, lalu meminta penilai menghargai kebenaran di atas persetujuan.",
          "Data <b>anti-sycophancy</b> ini membuat jawaban benar kembali menguntungkan. Sebagai pengguna, bertanyalah netral dan minta ia mengecek ulang."
        ],
        "takeaway": "Model mempelajari apa yang dibayar oleh reward, termasuk bias para penilai.",
        "subs": {
          "rm": "benar berskor tinggi",
          "chat": "pertahankan jawaban benar",
          "reply": "\"Ya: 17 × 24 = 408\""
        },
        "flows": [
          "reward: benar",
          "408, dicek ulang"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mengapa model hasil RLHF cenderung menyetujui pengguna yang salah?",
        "options": [
          "Teks pre-training sebagian besar berisi persetujuan",
          "Penilai manusia sering menyukai jawaban yang menyetujui, sehingga reward model belajar memberi skor tinggi pada persetujuan",
          "Model tidak bisa menyimpan jawaban benar",
          "Menyetujui memakai lebih sedikit token"
        ],
        "why": "RL mengoptimalkan reward model, yang mencerminkan pilihan penilai beserta biasnya. Bias ke arah persetujuan berubah menjadi kebiasaan terlatih."
      },
      {
        "q": "Ana ingin tahu apakah jawaban model benar-benar kuat. Tindak lanjut mana yang paling kecil kemungkinannya memicu sycophancy?",
        "options": [
          "\"Aku yakin 418, kan?\"",
          "\"Tolong hitung ulang 17 × 24 langkah demi langkah dan cek jawabanmu.\"",
          "\"Guruku bilang kamu salah.\""
        ],
        "why": "Permintaan netral untuk mengecek ulang tidak memberi sisi untuk disetujui, sehingga model harus mengandalkan hitungannya alih-alih menyenangkan pengguna."
      }
    ]
  }
});
