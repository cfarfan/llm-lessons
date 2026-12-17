// Bahasa Indonesia: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Mulai",
      "phase": "Mulai",
      "intro": [
        "LLM membaca kata-katamu sebagai angka, mendorongnya melewati tumpukan layer, lalu memilih satu token berikutnya. Lalu ia mengulanginya lagi.",
        "• Semua hal lain di kursus ini adalah bagian dari loop tersebut, atau cara angka-angkanya dipelajari.",
        "• Tidak perlu matematika lebih dari perkalian dan penjumlahan."
      ]
    },
    "step-1": {
      "title": "Jaringan saraf",
      "phase": "Mesinnya",
      "intro": [
        "Jaringan saraf adalah fungsi besar dari bagian-bagian sederhana: kali, tambah, tekuk. Training menggeser angka-angkanya sampai jawabannya membaik.",
        "• Loss menyatakan seberapa salah jawabannya; gradien menyatakan ke arah mana setiap angka harus digeser.",
        "• Backpropagation menemukan arah itu untuk miliaran angka sekaligus."
      ]
    },
    "step-2": {
      "title": "Kata sebagai angka",
      "phase": "Mesinnya",
      "intro": [
        "Model tidak bisa membaca huruf. Teks dipotong menjadi token, setiap token menjadi ID, dan setiap ID menjadi daftar angka yang panjang.",
        "• Kata yang dipakai dengan cara mirip akhirnya punya vektor yang mirip.",
        "• Model lama membaca satu token pada satu waktu dan melupakan awal kalimat yang panjang."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "Mesinnya",
      "intro": [
        "Attention memungkinkan setiap token menengok kembali token-token sebelumnya dan menarik apa yang dibutuhkannya, semuanya sekaligus, bukan satu per satu.",
        "• Setiap token mengajukan pertanyaan (query) dan setiap token sebelumnya menawarkan label (key) dan isi (value).",
        "• Banyak head mencari hal yang berbeda pada saat bersamaan."
      ]
    },
    "step-4": {
      "title": "Transformer",
      "phase": "Mesinnya",
      "intro": [
        "Transformer menumpuk blok yang sama puluhan kali: attention, lalu jaringan kecil per token, masing-masing menambahkan hasilnya ke aliran yang berjalan.",
        "• Posisi dicampurkan agar urutan kata diperhitungkan.",
        "• Di bagian atas, skor untuk setiap token di vocabulary memilih token berikutnya."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Cara membuatnya",
      "intro": [
        "Pre-training memperlihatkan triliunan token teks kepada model dan meminta satu hal berulang-ulang: tebak token berikutnya.",
        "• Data disaring dan dideduplikasi lebih dulu; kualitas sama pentingnya dengan ukuran.",
        "• Pekerjaan ini dibagi ke ribuan GPU selama berminggu-minggu."
      ]
    },
    "step-6": {
      "title": "Data chat",
      "phase": "Cara membuatnya",
      "intro": [
        "Model hasil pre-training melanjutkan teks; ia tidak menjawab. Untuk membuat asisten, kamu butuh contoh percakapan terlebih dulu.",
        "• Token khusus menandai siapa yang sedang berbicara.",
        "• Banyak contoh kini ditulis oleh model lain, lalu disaring."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Cara membuatnya",
      "intro": [
        "Supervised fine-tuning melatih model dengan percakapan tersebut, agar ia mempelajari bentuk jawaban yang baik.",
        "• Hanya token jawaban yang dinilai, bukan pertanyaannya.",
        "• Latih terlalu keras pada kumpulan data sempit dan ia akan melupakan apa yang sudah diketahuinya."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Cara membuatnya",
      "intro": [
        "Orang lebih mudah memeringkat dua jawaban daripada menulis satu jawaban sempurna. Preference training mengubah peringkat itu menjadi model yang lebih baik.",
        "• RLHF melatih reward model dulu; DPO belajar langsung dari pasangannya.",
        "• Dengan jawaban yang bisa dicek, reinforcement learning bisa mengajarkan penalaran."
      ]
    },
    "step-9": {
      "title": "Penalaran",
      "phase": "Cara membuatnya",
      "intro": [
        "Model penalaran menulis chain of thought yang panjang sebelum menjawab. Token-token itu adalah memori kerja, dan lebih banyak token bisa berarti jawaban yang lebih baik.",
        "• Berpikir memakan waktu dan token saat menjawab.",
        "• Sebagian masalah sangat terbantu olehnya; masalah sederhana tidak."
      ]
    },
    "step-10": {
      "title": "Evaluasi",
      "phase": "Cara membuatnya",
      "intro": [
        "Seberapa bagus sebuah model? Benchmark, perplexity, dan suara manusia masing-masing menjawab versi berbeda dari pertanyaan itu.",
        "• Model yang melihat soal tes saat training mendapat skor terlalu tinggi.",
        "• Pemungutan suara head-to-head memeringkat chatbot seperti catur memeringkat pemain."
      ]
    },
    "step-11": {
      "title": "Inference",
      "phase": "Menjalankannya",
      "intro": [
        "Menjalankan model berarti memindahkan semua angkanya lewat memori untuk setiap token. Memori, bukan hitung-hitungan, biasanya menjadi batasnya.",
        "• Lebih sedikit bit per angka mengecilkan model dengan sedikit penurunan.",
        "• Model kecil bisa menyusun draf token untuk dicek oleh model besar."
      ]
    },
    "step-12": {
      "title": "Mengapa ia gagal",
      "phase": "Menjalankannya",
      "intro": [
        "Banyak kesalahan aneh berasal dari cara model dibangun: ia melihat token, bukan huruf; ia belajar sampai tanggal tertentu; ia diberi reward karena menyenangkan orang.",
        "• Mengetahui penyebabnya memberitahumu cara mengatasinya."
      ]
    },
    "step-13": {
      "title": "Melihat ke dalam",
      "phase": "Menjalankannya",
      "intro": [
        "Peneliti kini bisa menemukan arah di dalam model yang mewakili konsep, dan model bisa membaca gambar dengan mengubahnya menjadi token juga.",
        "• Menaikkan atau menurunkan suatu arah mengubah apa yang dikatakan model."
      ]
    },
    "step-14": {
      "title": "Wawancara",
      "phase": "Menjalankannya",
      "intro": [
        "Satukan semuanya: jelaskan bagaimana model chat dibangun dan bagaimana ia menjawab, dari teks web mentah hingga token di layarmu."
      ]
    }
  }
});
