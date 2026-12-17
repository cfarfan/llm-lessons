// Bahasa Indonesia: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Hitungan memori: mengapa GPU menunggu",
    "summary": "Ana chat dengan model 7B di satu H100: setiap token mengalirkan semua 14 GB bobot dari memori, jadi satu pengguna maksimal mendapat ~240 token/dtk, dan batching berbagi pembacaan itu.",
    "nodes": {
      "hbm": {
        "label": "Memori GPU",
        "sub": "80 GB · 14 GB bobot",
        "tag": "HBM"
      },
      "cores": {
        "label": "Core GPU",
        "sub": "melakukan hitungan"
      },
      "ana": {
        "label": "Ana",
        "sub": "tunggu tiap token"
      },
      "others": {
        "label": "15 user lain",
        "sub": "chat bersamaan"
      }
    },
    "edges": {
      "h-c": "3,35 TB/dtk",
      "c-a": "token",
      "c-o": "15 token"
    },
    "steps": [
      {
        "title": "Model tinggal di memori GPU",
        "text": [
          "Ana chat dengan model 7B yang berjalan di satu H100. 7 miliar bobotnya, 2 byte masing-masing, mengisi 14 GB dari 80 GB milik GPU.",
          "Memori cepat di sebelah chip itu adalah <b>HBM</b> (high-bandwidth memory). Core hanya bisa berhitung pada data yang dikirimkannya."
        ],
        "metrics": [
          {
            "label": "Bobot",
            "value": "14 GB"
          },
          {
            "label": "Memori GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Setiap token membaca semua bobot",
        "text": [
          "Untuk menghasilkan satu token, semua 32 layer berjalan, sehingga seluruh 14 GB bobot harus mengalir ke core satu kali.",
          "<b>Memory bandwidth</b> H100 adalah 3,35 TB/dtk. 14 GB ÷ 3,35 TB/dtk ≈ 4,2 ms, hanya untuk memindahkan angkanya."
        ],
        "metrics": [
          {
            "label": "Bandwidth",
            "value": "3,35 TB/dtk"
          },
          {
            "label": "Waktu baca",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Hitungannya justru bagian yang cepat",
        "text": [
          "Aritmetikanya sekitar 2 operasi per bobot: 14 miliar per token. Pada sekitar 1.000 triliun operasi per detik, itu hanya butuh sekitar 0,014 ms.",
          "Jadi core menganggur lebih dari 99% waktu, menunggu data. Generasi bersifat <b>memory-bound</b>."
        ],
        "takeaway": "Untuk satu pengguna, memindahkan bobot memakan waktu ~300× lebih lama daripada hitungannya.",
        "subs": {
          "cores": "menganggur, menunggu"
        },
        "metrics": [
          {
            "label": "Hitungan",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Memori",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "masih memuat…"
        ]
      },
      {
        "title": "Batas kecepatan untuk satu pengguna",
        "text": [
          "Satu token per 4,2 ms berarti maksimal sekitar 240 token per detik untuk Ana, secepat apa pun core-nya.",
          "Fase token-demi-token ini adalah <b>decode</b>. Server nyata di bawah batas ini, tapi batasnya ditetapkan oleh bandwidth ÷ ukuran model."
        ],
        "subs": {
          "cores": "melakukan hitungan",
          "ana": "≤ 240 token/dtk"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Kecepatan maks",
            "value": "≈ 240 tok/dtk"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Batching berbagi pembacaan",
        "text": [
          "Layani 16 pengguna bersamaan: bobot dibaca sekali, lalu dipakai untuk 16 token. Hitungannya naik ke sekitar 0,22 ms, masih jauh di bawah 4,2 ms.",
          "Dengan <b>batching</b>, tiap pengguna tetap mendapat ~240 token/dtk dan GPU menghasilkan total sekitar 3.800 token/dtk. Lihat <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache dan continuous batching</a>."
        ],
        "takeaway": "Sekali baca bobot, banyak token: itulah alasan server memakai batching.",
        "subs": {
          "cores": "sibuk untuk 16 user"
        },
        "metrics": [
          {
            "label": "Pengguna",
            "value": "16"
          },
          {
            "label": "Total",
            "value": "≈ 3.800 tok/dtk"
          }
        ],
        "flows": [
          "14 GB, sekali",
          "1 token",
          "15 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model 7B yang sama diperkecil menjadi 4 bit per bobot (3,5 GB) di H100 yang sama. Kira-kira berapa lama satu token untuk satu pengguna?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Waktu decode ≈ byte dibaca ÷ bandwidth: 3,5 GB ÷ 3,35 TB/dtk ≈ 1 ms, sehingga hingga ~950 token/dtk."
      },
      {
        "q": "Sebuah tim membeli GPU dengan komputasi dua kali lipat tetapi memory bandwidth sama. Apa yang terjadi pada token per detik satu pengguna?",
        "options": [
          "Kira-kira berlipat dua",
          "Hampir tidak berubah",
          "Menjadi setengahnya"
        ],
        "why": "Decode satu pengguna bersifat memory-bound: core sudah menunggu bobot, jadi hitungan lebih cepat tidak membantu."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Lebih sedikit bit per bobot",
    "summary": "Satu baris bobot model 7B dibulatkan ke 8 lalu 4 bit: model menyusut dari 14 GB ke 7 GB ke 3,5 GB, sampai satu bobot outlier merusak pembulatan.",
    "nodes": {
      "row": {
        "label": "Bobot 16-bit",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Skala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Integer 8-bit",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Bobot dipulihkan",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Integer 4-bit",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Solusi",
        "sub": "grup kecil · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ skala",
      "s-8": "bulatkan",
      "8-r": "× skala",
      "s-4": "bulatkan",
      "4-r": "× skala"
    },
    "steps": [
      {
        "title": "Setiap bobot hari ini 16 bit",
        "text": [
          "Ini 4 dari 7 miliar bobot di model 7B. Masing-masing disimpan dalam 16 bit (2 byte), jadi ukuran model 14 GB.",
          "Jumlah bit per bobot adalah <b>presisi</b>-nya. Lebih sedikit bit: file lebih kecil, dan lebih sedikit byte dibaca per token."
        ],
        "metrics": [
          {
            "label": "Bit per bobot",
            "value": "16"
          },
          {
            "label": "Ukuran model",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Petakan ke tingkat 8-bit",
        "text": [
          "8 bit memberi 256 tingkat; kita pakai −127 sampai 127. Pilih <b>skala</b> agar bobot terbesar mendarat di 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Bagi tiap bobot dengan skala lalu bulatkan: 16, −69, 127, −8. Simpan integer itu plus satu skalanya."
        ],
        "metrics": [
          {
            "label": "Tingkat",
            "value": "256"
          },
          {
            "label": "Skala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Kalikan kembali saat berhitung",
        "text": [
          "Saat berjalan, kalikan tiap integer dengan skala untuk <b>dequantize</b>: 0,123; −0,532; 0,980; −0,062. Setiap galat di bawah 0,004.",
          "Model sekarang hanya butuh 7 GB dan menjawab hampir persis seperti sebelumnya."
        ],
        "metrics": [
          {
            "label": "Galat maks",
            "value": "< 0,004"
          },
          {
            "label": "Ukuran model",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Turun ke 4 bit",
        "text": [
          "<b>4-bit</b> hanya punya 16 tingkat (−8 sampai 7). Skala = 0,98 ÷ 7 = 0,14, dan barisnya menjadi 1, −4, 7, 0.",
          "Dipulihkan: 0,14; −0,56; 0,98; 0. Galat naik ke 0,06, tapi model hanya 3,5 GB dan biasanya hanya sedikit turun akurasinya."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Tingkat",
            "value": "16"
          },
          {
            "label": "Galat maks",
            "value": "0,06"
          },
          {
            "label": "Ukuran model",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, bulatkan",
          "× 0,14"
        ]
      },
      {
        "title": "Satu outlier merusak sebaris",
        "text": [
          "Sekarang anggap bobot ketiga adalah 9,8, sepuluh kali nilai lamanya. Model nyata punya beberapa <b>outlier</b> seperti ini, dan mereka penting.",
          "Skala melonjak ke 9,8 ÷ 7 = 1,4, dan 0,12; −0,53; serta −0,06 semuanya dibulatkan ke 0. Tiga bobot lenyap begitu saja."
        ],
        "takeaway": "Satu bobot besar menentukan skala, dan bobot-bobot kecil dibulatkan menjadi nol.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Skala",
            "value": "1,4"
          },
          {
            "label": "Bobot hilang",
            "value": "3 dari 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Menangani outlier",
        "text": [
          "Solusinya: beri setiap grup kecil bobot (misalnya 128) skalanya sendiri, sehingga outlier hanya memengaruhi grupnya.",
          "Metode seperti <b>GPTQ</b> dan AWQ melangkah lebih jauh: mereka melindungi bobot terpenting dan mengoreksi galat pembulatan sambil jalan. Skala per grup adalah cara kerja format 4-bit llama.cpp."
        ],
        "takeaway": "Setengah bit, setengah memori, setengah waktu baca per token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "satu per 128 bobot",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16-bit",
            "value": "14 GB"
          },
          {
            "label": "8-bit",
            "value": "7 GB"
          },
          {
            "label": "4-bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "skala grup"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model 13B disimpan dalam 16 bit. Kira-kira berapa memori yang dibutuhkan bobotnya pada 4 bit?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 miliar × 0,5 byte = 6,5 GB. Pada 16 bit ukurannya 26 GB, pada 8 bit 13 GB."
      },
      {
        "q": "Segrup bobot dikuantisasi ke 4 bit dan hampir semuanya menjadi 0. Apa penyebab paling mungkin?",
        "options": [
          "Bobotnya memang sudah nol semua",
          "Satu bobot sangat besar menentukan skalanya, sehingga bobot kecil dibulatkan ke nol",
          "4 bit hanya bisa menyimpan nol dan satu"
        ],
        "why": "Skala mengikuti nilai absolut terbesar. Outlier membuat tiap langkah terlalu kasar sehingga bobot biasa lenyap; grup lebih kecil atau metode sadar-outlier memperbaikinya."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Model kecil membuat draf, yang besar mengecek",
    "summary": "Draft model kecil menebak 4 token jawaban Ana; model 7B mengecek keempatnya dalam satu lintasan, menyimpan 3 dan memperbaiki ke-4: 4 token dalam 5,4 ms alih-alih 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Draft model",
        "sub": "0,5B · 0,3 ms per token"
      },
      "big": {
        "label": "Model 7B",
        "sub": "14 GB · 4,2 ms per lintasan"
      },
      "guess": {
        "label": "Tebakan draf",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Cek",
        "sub": "satu lintasan, 4 posisi"
      },
      "out": {
        "label": "Jawaban Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "4 sekaligus",
      "b-c": "bandingkan",
      "c-o": "simpan"
    },
    "steps": [
      {
        "title": "Satu lintasan lambat per token",
        "text": [
          "Jawaban Ana sedang ditulis oleh model 7B. Setiap lintasan membaca seluruh 14 GB bobot dan menghasilkan satu token: sekitar 4,2 ms.",
          "Loop satu demi satu ini adalah <b>autoregressive decoding</b>. Empat token butuh 4 lintasan: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Per token",
            "value": "4,2 ms"
          },
          {
            "label": "4 token",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Model mungil menebak lebih dulu",
        "text": [
          "<b>Draft model</b>, di sini 0,5B parameter (1 GB), melesat ke depan dan menebak 4 token berikutnya: \" Paris\", \".\", \" It\", \" has\".",
          "Ia jauh kurang pintar, tapi 14 kali lebih kecil: 4 tebakan hanya butuh sekitar 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Waktu draf",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Model besar mengecek keempatnya sekaligus",
        "text": [
          "Model 7B membaca 4 tebakan itu dalam satu lintasan dan menghitung, di tiap posisi, token yang akan ia pilih sendiri.",
          "Decoding bersifat memory-bound, jadi mengecek 4 posisi biayanya sekitar 4,2 ms yang sama dengan membuat 1 token. Inilah <b>verifikasi</b>."
        ],
        "metrics": [
          {
            "label": "Lintasan besar",
            "value": "1"
          },
          {
            "label": "Waktu",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 token",
          "Paris . It is"
        ]
      },
      {
        "title": "Simpan yang disepakati keduanya",
        "text": [
          "Kedua model sepakat pada \" Paris\", \".\", dan \" It\". Di posisi ke-4 model 7B memilih \" is\", bukan \" has\".",
          "Simpan <b>awalan yang diterima</b> (3 token), buang \" has\", dan tambahkan \" is\" milik model 7B. Satu lintasan itu menghasilkan 4 token."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Diterima",
            "value": "3 dari 4"
          },
          {
            "label": "Token didapat",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Jawaban sama, tiga kali lebih cepat",
        "text": [
          "4 token memakan 1,2 + 4,2 = 5,4 ms alih-alih 16,8 ms, sekitar 3× lebih cepat. Setiap token yang disimpan dipilih model 7B, jadi teksnya sama seperti tanpa draf (dengan sampling: distribusi sama).",
          "Inilah <b>speculative decoding</b>. Ia menguntungkan saat draf menebak dengan baik; tebakan salah hanya membuang biaya kecil draft model."
        ],
        "takeaway": "Tebak murah, verifikasi dalam satu lintasan besar, simpan awalan yang disepakati.",
        "metrics": [
          {
            "label": "Sebelum",
            "value": "16,8 ms"
          },
          {
            "label": "Sesudah",
            "value": "5,4 ms"
          },
          {
            "label": "Percepatan",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "tebak",
          "cek",
          "bandingkan",
          "+4 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Draft model hampir selalu salah pada token pertama. Apa yang terjadi?",
        "options": [
          "Output memburuk karena token draf lolos masuk",
          "Output tetap sama, tetapi hampir tidak ada percepatan",
          "Model besar dilewati untuk menghemat waktu"
        ],
        "why": "Hanya token yang disetujui model besar yang disimpan, jadi kualitas tak pernah berubah. Dengan sedikit token diterima, tiap lintasan besar tetap menghasilkan sekitar satu token, ditambah biaya draf."
      },
      {
        "q": "Mengapa model 7B bisa mengecek 4 token draf dengan biaya sekitar sama dengan menghasilkan 1 token?",
        "options": [
          "Ia melewati separuh layer saat mengecek",
          "Satu lintasan dibatasi oleh pembacaan bobot, dan satu pembacaan melayani semua 4 posisi",
          "Draft model yang melakukan pengecekan",
          "Pengecekan memakai salinan bobot lebih kecil"
        ],
        "why": "Decode bersifat memory-bound: memuat 14 GB mendominasi. Begitu dimuat, menghitung 4 posisi alih-alih 1 hanya menambah sedikit waktu."
      }
    ]
  }
});
