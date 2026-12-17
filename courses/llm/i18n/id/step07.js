// Bahasa Indonesia: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-tuning hanya menilai jawabannya",
    "summary": "Supervised fine-tuning memakai next-token loss yang sama dengan pre-training, tapi pada chat bertemplate, 12 token prompt di-mask sehingga hanya 8 token jawaban yang dinilai.",
    "nodes": {
      "ex": {
        "label": "Satu contoh chat",
        "sub": "20 token"
      },
      "prompt": {
        "label": "Token prompt",
        "sub": "template + pertanyaan"
      },
      "ans": {
        "label": "Token jawaban",
        "sub": "jawaban + token akhir"
      },
      "loss": {
        "label": "Loss",
        "sub": "next-token, −ln p"
      }
    },
    "edges": {
      "e-l": "semua 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "di-mask",
      "a-l": "dinilai"
    },
    "steps": [
      {
        "title": "Loss sama, data baru",
        "text": [
          "<b>Supervised fine-tuning</b> (SFT) melatih model hasil pre-training pada contoh chat seperti di langkah sebelumnya. Tujuannya tetap sama: prediksi tiap token berikutnya, loss −ln p.",
          "Satu contoh: pertanyaan Ana dan jawabannya dalam chat template, 20 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "20"
          },
          {
            "label": "Tujuan",
            "value": "token berikut"
          }
        ],
        "flows": [
          "20 token"
        ]
      },
      {
        "title": "Dua jenis token",
        "text": [
          "Dihitung sederhana (baris baru diabaikan), 12 token adalah prompt: token khusus plus \"What is the capital of France?\". 8 lainnya adalah <b>token assistant</b>: \"The capital of France is Paris.\" plus token akhir giliran.",
          "Hanya salah satunya yang harus dipelajari model untuk ditulis."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Jawaban",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 jawaban"
        ]
      },
      {
        "title": "Mask bagian prompt",
        "text": [
          "Posisi prompt diberi <b>loss mask</b>: labelnya disetel ke −100, yang dilewati oleh loss PyTorch. Model tetap membacanya sebagai konteks, tapi tidak pernah dinilai di sana."
        ],
        "subs": {
          "prompt": "dibaca, tidak dinilai"
        },
        "flows": [
          "diabaikan"
        ],
        "callout": "label: −100 × 12"
      },
      {
        "title": "Nilai jawabannya, termasuk tanda berhenti",
        "text": [
          "Loss dirata-ratakan atas 8 token jawaban saja: 8 dari 20 posisi dihitung. Yang terakhir adalah token akhir giliran, jadi model juga <b>belajar berhenti</b>."
        ],
        "subs": {
          "loss": "rata-rata atas 8 token"
        },
        "metrics": [
          {
            "label": "Dinilai",
            "value": "8 dari 20"
          },
          {
            "label": "Porsi",
            "value": "40%"
          }
        ],
        "flows": [
          "8 dinilai"
        ]
      },
      {
        "title": "Mengapa tidak menilai pertanyaannya juga?",
        "text": [
          "Menilai prompt akan menghabiskan training untuk <b>meniru pengguna</b>: menebak apa yang ditanyakan orang, bukan cara menjawab. Dengan mask, setiap gradien mengalir ke perilaku assistant.",
          "Next-token loss sama dengan pre-training; hanya posisi yang dinilai yang berubah."
        ],
        "takeaway": "SFT = next-token loss pada chat, dengan prompt di-mask agar hanya jawaban yang dipelajari.",
        "flows": [
          "jawaban"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Satu chat training punya 300 token prompt dan 50 token jawaban. Dengan prompt di-mask, berapa posisi yang menambah loss?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Hanya token assistant yang dinilai. 300 token prompt tetap dibaca sebagai konteks, tapi labelnya diabaikan."
      },
      {
        "q": "Pipeline datamu tidak sengaja ikut me-mask token akhir giliran bersama prompt. Apa yang kemungkinan terjadi?",
        "options": [
          "Jawaban tidak mau berhenti dan terus melantur",
          "Jawaban lebih pendek",
          "Tidak ada perubahan sama sekali"
        ],
        "why": "Model hanya belajar mengeluarkan token akhir jika posisi itu dinilai. Bila di-mask, ia tidak pernah belajar kapan harus berhenti."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Belajar sedikit, lupa banyak",
    "summary": "Lab melakukan fine-tuning keras pada model chat dengan kontrak hukum: skor hukum melonjak, coding anjlok. Learning rate lebih rendah, campuran data umum, dan adapter LoRA menjaga keduanya.",
    "nodes": {
      "base": {
        "label": "Model chat",
        "sub": "hukum 55% · kode 60%"
      },
      "legal": {
        "label": "Data hukum",
        "sub": "50.000 kontrak"
      },
      "ft": {
        "label": "Fine-tune",
        "sub": "LR tinggi · 3 epoch"
      },
      "out": {
        "label": "Model hukum",
        "sub": "belum dilatih"
      },
      "mix": {
        "label": "Data umum",
        "sub": "20% tiap batch"
      },
      "lora": {
        "label": "Adapter LoRA",
        "sub": "kecil, dilatih"
      }
    },
    "edges": {
      "b-f": "bobot",
      "l-f": "kontrak",
      "m-f": "kode, chat",
      "a-o": "ditambahkan"
    },
    "steps": [
      {
        "title": "Firma hukum menginginkan pakar hukum",
        "text": [
          "Lab melakukan fine-tuning model chat pada 50.000 kontrak untuk firma hukum. Sebelum training, skornya 55% di tes hukum dan 60% di tes coding (skor ilustrasi).",
          "Ini adalah <b>domain fine-tuning</b>: training lanjutan pada jenis teks yang sempit."
        ],
        "metrics": [
          {
            "label": "Hukum",
            "value": "55%"
          },
          {
            "label": "Kode",
            "value": "60%"
          }
        ],
        "flows": [
          "bobot 7B",
          "kontrak"
        ]
      },
      {
        "title": "Hukum naik, kode lenyap",
        "text": [
          "Dilatih keras (learning rate tinggi, 3 putaran hanya pada teks hukum), skor hukum melonjak ke 80%. Skor coding jatuh ke 25%.",
          "Kehilangan kemampuan lama saat mempelajari kemampuan baru yang sempit disebut <b>catastrophic forgetting</b>."
        ],
        "subs": {
          "out": "hukum 80% · kode 25%"
        },
        "metrics": [
          {
            "label": "Hukum",
            "value": "55% → 80%"
          },
          {
            "label": "Kode",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "bobot baru"
        ]
      },
      {
        "title": "Semua kemampuan tinggal di bobot yang sama",
        "text": [
          "Tidak ada \"bagian coding\" yang terpisah. Semua kemampuan tersebar pada 7 miliar <b>bobot bersama</b> yang sama. Gradien dari kontrak hanya menariknya ke arah hukum, dan tidak ada yang menarik balik ke kode."
        ],
        "flows": [
          "hanya hukum",
          "kode tertimpa"
        ]
      },
      {
        "title": "Solusi 1 dan 2: langkah lebih halus, data campuran",
        "text": [
          "Latih lagi dengan learning rate 10× lebih rendah dan satu putaran, lalu isi 20% tiap batch dengan data umum, termasuk kode. Mencampur kembali data lama disebut <b>replay</b>.",
          "Sekarang hukum mencapai 77% dan kode bertahan di 52%."
        ],
        "subs": {
          "ft": "LR rendah · 1 epoch",
          "out": "hukum 77% · kode 52%"
        },
        "metrics": [
          {
            "label": "Hukum",
            "value": "77%"
          },
          {
            "label": "Kode",
            "value": "52%"
          }
        ],
        "flows": [
          "80% hukum",
          "20% umum",
          "seimbang"
        ]
      },
      {
        "title": "Solusi 3: bekukan model dasar, latih adapter",
        "text": [
          "<b>LoRA</b> membekukan semua bobot asli lalu melatih dua matriks tipis di samping tiap matriks besar. Pada rank 16, matriks 4.096 × 4.096 (16,8 jt bobot) mendapat 2 × 4.096 × 16 = 131.072 bobot baru: 0,8%.",
          "Kode bertahan di 59%; kursus FDE menunjukkan <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA di satu GPU</a>."
        ],
        "takeaway": "Latih perlahan, campur data umum, atau latih adapter saja: kemampuan baru dapat, kemampuan lama tetap terjaga.",
        "subs": {
          "base": "beku",
          "out": "hukum 76% · kode 59%"
        },
        "metrics": [
          {
            "label": "Dilatih",
            "value": "0,8%"
          },
          {
            "label": "Hukum",
            "value": "76%"
          },
          {
            "label": "Kode",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% bobot"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Setelah fine-tuning bot support pada 20.000 tiket milikmu, ia tidak bisa lagi menulis SQL sederhana yang sebelumnya lancar. Apa yang terjadi?",
        "options": [
          "Halusinasi",
          "Catastrophic forgetting",
          "Context window meluap",
          "Tokenisasi berubah"
        ],
        "why": "Training sempit menggeser bobot bersama menjauh dari kemampuan yang tak pernah dilatih oleh tiket. Mencampur data umum atau memakai LoRA mencegahnya."
      },
      {
        "q": "Perubahan mana yang paling baik melindungi kemampuan umum saat menambahkan keahlian hukum?",
        "options": [
          "Naikkan learning rate agar training lebih cepat selesai",
          "Latih lebih banyak epoch pada data hukum",
          "Latih adapter LoRA dan campurkan sebagian data umum ke tiap batch"
        ],
        "why": "LoRA membiarkan bobot dasar utuh, dan data umum yang diputar ulang terus menarik model kembali ke kemampuan lamanya."
      }
    ]
  }
});
