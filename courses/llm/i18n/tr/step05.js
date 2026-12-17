// Türkçe: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Web'den eğitim verisine",
    "summary": "Laboratuvar 100 web sayfası tarar ve yaklaşık 15'ini tutar: dil, kalite ve kopya filtreleri tek bir token eğitilmeden web'in çoğunu çöpe atar.",
    "nodes": {
      "web": {
        "label": "Web taraması",
        "sub": "100 sayfa"
      },
      "ext": {
        "label": "Çıkar",
        "sub": "HTML → metin"
      },
      "lang": {
        "label": "Dil",
        "sub": "İngilizceyi tut"
      },
      "qual": {
        "label": "Kalite",
        "sub": "kurallar + sınıflandırıcı"
      },
      "dedup": {
        "label": "Tekilleştir",
        "sub": "benzer kopyalar dışarı"
      },
      "pii": {
        "label": "Kişisel veri",
        "sub": "e-posta, IP'ler"
      },
      "tok": {
        "label": "Tokenize et",
        "sub": "metin → id'ler"
      },
      "out": {
        "label": "Eğitim seti",
        "sub": "15 sayfa kaldı"
      },
      "bin": {
        "label": "Çöpe atılan",
        "sub": "0 sayfa"
      }
    },
    "edges": {
      "q-d": "30 sayfa"
    },
    "steps": [
      {
        "title": "Tara, sonra HTML'i soy",
        "text": [
          "Laboratuvar, ham HTML olarak kaydedilmiş milyarlarca sayfalık Common Crawl gibi bir <b>web taramasıyla</b> başlar. Bunların 100'ünü takip et (örnek sayılar).",
          "Önce metin çıkarılır: menüler, reklamlar, script'ler ve altbilgiler kesilip atılır."
        ],
        "metrics": [
          {
            "label": "Sayfa",
            "value": "100"
          }
        ],
        "flows": [
          "100 sayfa"
        ]
      },
      {
        "title": "Doğru dilleri tut",
        "text": [
          "Hızlı bir <b>dil belirleyici</b> her sayfayı etiketler. İngilizce odaklı bir model için 100 sayfanın 45'i başka dillerdedir ve kenara ayrılır."
        ],
        "subs": {
          "lang": "55 İngilizce",
          "bin": "45 sayfa"
        },
        "metrics": [
          {
            "label": "Kalan sayfa",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 diğer"
        ]
      },
      {
        "title": "Çöpü at",
        "text": [
          "Kurallar ve bir <b>kalite sınıflandırıcısı</b> spam'ı, kelime listelerini, bozuk metinleri ve çoğunlukla kalıp metin olan sayfaları temizler. 25 sayfa daha gider.",
          "FineWeb, bu adımın model kalitesindeki en büyük kaldıraçlardan biri olduğunu gösterdi."
        ],
        "subs": {
          "qual": "30 iyi sayfa",
          "bin": "70 sayfa"
        },
        "metrics": [
          {
            "label": "Kalan sayfa",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 çöp"
        ]
      },
      {
        "title": "Benzer kopyaları çıkar",
        "text": [
          "Aynı makale, lisans veya ürün sayfası binlerce sitede geçer. <b>Yakın kopya</b> tespiti (MinHash) yalnızca bir kopyayı tutar. Burada 30 sayfanın yarısı kopyadır.",
          "Tekrar eden metin işlem gücünü harcar ve kelime kelime ezberlenir."
        ],
        "subs": {
          "dedup": "15 özgün sayfa",
          "bin": "85 sayfa"
        },
        "metrics": [
          {
            "label": "Kalan sayfa",
            "value": "15"
          },
          {
            "label": "Çöpe atılan",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 kopya"
        ]
      },
      {
        "title": "Kişisel veriyi maskele",
        "text": [
          "Sayfalar e-posta ve IP adresleri içerebilir. Bu <b>PII</b> (kişisel olarak tanımlayıcı bilgi) parçaları yer tutucularla değiştirilir; böylece model bunları öğrenip tekrar edemez."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Web ölçeğinde tokenize et",
        "text": [
          "Sonunda metin token id'lerine dönüşür. Gerçek ölçekte yapıldığında bu <b>FineWeb</b>'dir: 96 Common Crawl anlık görüntüsü filtrelenip yaklaşık 15 trilyon token'a indirgenir; Llama 3'ün ~15 trilyonuyla aynı ölçekte."
        ],
        "takeaway": "Web'in çoğu çöpe atılır. Kalan yalnızca daha küçük değil, daha temizdir.",
        "metrics": [
          {
            "label": "Tutulan",
            "value": "100'de 15"
          },
          {
            "label": "FineWeb",
            "value": "~15 T token"
          }
        ],
        "flows": [
          "metin",
          "token id'leri"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tek bir yemek tarifi taramadaki 2.000 web sitesine kopyalanmış. Neden biri hariç tüm kopyaları sileriz?",
        "options": [
          "Eğitim verisinde yemek tariflerine izin verilmez",
          "Model bunun için 2.000 kez işlem harcar ve kelime kelime ezberlemeye eğilimli olur",
          "Kopyalar tokenizer'ı yavaşlatır"
        ],
        "why": "Tekilleştirme işlem tasarrufu sağlar ve ezberlemeyi azaltır; aynı metni bir kez görmek 2.000 kez görmek kadar öğretir."
      },
      {
        "q": "A laboratuvarı 2 trilyon filtresiz token'la, B laboratuvarı aynı işlem bütçesiyle 1 trilyon iyi filtrelenmiş token'la eğitiyor. Genellikle hangisi daha yüksek puan alır?",
        "options": [
          "A laboratuvarı: daha fazla veri her zaman kazanır",
          "B laboratuvarı: kalite filtresi genellikle ham boyutu yener",
          "Aynı puanı alırlar"
        ],
        "why": "FineWeb gibi veri setleri, dikkatli filtreleme ve tekilleştirmenin aynı eğitim bütçesinde benchmark puanlarını yükselttiğini gösterir."
      }
    ]
  },
  "next-token-loss": {
    "title": "Tek ders: sonraki token'ı tahmin et",
    "summary": "\"The capital of France is Paris\" içindeki her sonraki token bir testtir ve modelin ona verdiği olasılığın −ln değeriyle puanlanır: 0,01'de 4,6; 0,92'de 0,08.",
    "nodes": {
      "text": {
        "label": "Eğitim metni",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "7B model",
        "sub": "eğitimde"
      },
      "pred": {
        "label": "\" is\" sonrası tahmini",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(doğru token)"
      },
      "all": {
        "label": "Tek metin, 5 test",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "okur",
      "m-p": "tahmin eder",
      "p-l": "skor",
      "l-m": "gradient"
    },
    "steps": [
      {
        "title": "Sonraki kelimeyi gizle, tahmin et",
        "text": [
          "Pre-training'in tek görevi vardır: <b>sonraki token tahmini</b>. Model \"The capital of France is\" metnini okur ve sırada ne geleceği için 32.000 token'ın her birine bir olasılık vermelidir.",
          "Cevabı metnin kendisi taşır: \" Paris\". Etiket gerekmez."
        ],
        "metrics": [
          {
            "label": "Seçenek",
            "value": "32.000"
          },
          {
            "label": "Doğru cevap",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 token",
          "32.000 olasılık"
        ]
      },
      {
        "title": "Başlarda: doğru cevaba 0,01",
        "text": [
          "Eğitimin başlarında model \" Paris\"e yalnızca 0,01 verir. <b>Loss</b>, doğru token'a verilen olasılığın −ln değeridir: −ln 0,01 ≈ 4,6.",
          "Doğru cevaba düşük olasılık vermek büyük loss demektir."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Her ağırlığı ufak ufak it",
        "text": [
          "Backpropagation <b>gradient</b>'i bulur: \" Paris\"i biraz daha olası kılmak için 7 milyar ağırlığın her biri nasıl hareket etmeli. Küçük bir adım atılır.",
          "Her ağırlık minik bir miktar oynar; cevabı tek başına \"saklayan\" bir ağırlık yoktur."
        ],
        "subs": {
          "model": "ağırlıklar itildi"
        },
        "flows": [
          "7B ağırlığı it"
        ]
      },
      {
        "title": "Sonra: 0,92 ve küçük bir loss",
        "text": [
          "Birçok metinde birçok <b>eğitim adımından</b> sonra model \" Paris\"e 0,92 verir. Şimdi loss −ln 0,92 ≈ 0,08'dir.",
          "Loss yalnızca model hem emin hem doğru olduğunda 0'a ulaşır; bu yüzden sürekli doğru token'a doğru iter."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "eğitimde"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Her konum bir testtir",
        "text": [
          "Aynı geçiş her konumu tek seferde puanlar: 6 token 5 tahmin verir, her biri aynı şekilde notlanır. Causal mask her tahminin kendi cevabını görmesini engeller.",
          "Bu <b>self-supervised</b> öğrenmedir: metin kendi kendini puanlar."
        ],
        "metrics": [
          {
            "label": "Geçiş başına test",
            "value": "5"
          }
        ],
        "flows": [
          "6 token"
        ]
      },
      {
        "title": "Trilyonlarca minik test",
        "text": [
          "Llama 2'nin 7B modeli 2 trilyon token gördü; yani kabaca 2 trilyon böyle test. Bir batch üzerindeki ortalama loss, laboratuvarın inişini izlediği <b>eğitim eğrisidir</b>."
        ],
        "takeaway": "Pre-training trilyonlarca kez sorulan tek bir sorudur: sırada ne geliyor?",
        "subs": {
          "loss": "batch ortalaması"
        },
        "metrics": [
          {
            "label": "Görülen token",
            "value": "2 trilyon"
          },
          {
            "label": "Görev",
            "value": "sonraki token"
          }
        ],
        "flows": [
          "batch",
          "güncelle"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model doğru sonraki token'a 0,5 olasılık veriyor. Bu konum için loss nedir (doğal logaritma)?",
        "options": [
          "0,5",
          "yaklaşık 0,69",
          "1,0",
          "yaklaşık 4,6"
        ],
        "why": "Loss = −ln p(doğru) = −ln 0,5 ≈ 0,69. Sadece p = 1'de 0 olur ve p düştükçe hızla büyür (0,01'de 4,6)."
      },
      {
        "q": "Bir eğitim belgesinde 1.000 token var. Tek bir forward pass kaç sonraki-token tahminini puanlar?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Son konum hariç her konum kendisinden sonraki token'ı tahmin eder; causal mask sayesinde hepsi paralel çalışır."
      }
    ]
  },
  "scaling-laws": {
    "title": "Daha büyük, daha çok veri, daha çok işlem",
    "summary": "Loss boyut, veri ve işlem gücüyle öngörülebilir biçimde düşer: laboratuvar 7B koşusunu küçüklerinden planlar ve Llama 2'nin neden 140 milyar değil 2 trilyon token kullandığını öğrenir.",
    "nodes": {
      "small": {
        "label": "Küçük koşular",
        "sub": "çok daha ucuz"
      },
      "law": {
        "label": "Scaling law",
        "sub": "işleme göre loss"
      },
      "big": {
        "label": "Büyük koşu",
        "sub": "loss öngörülür"
      },
      "n": {
        "label": "Parametre N",
        "sub": "7 milyar"
      },
      "d": {
        "label": "Token D",
        "sub": "? token"
      },
      "c": {
        "label": "İşlem",
        "sub": "6 × N × D FLOP"
      },
      "rule": {
        "label": "Chinchilla kuralı",
        "sub": "parametre başına ~20 token"
      }
    },
    "edges": {
      "s-l": "çizgi uydur",
      "l-b": "öngör",
      "c-b": "bütçe"
    },
    "steps": [
      {
        "title": "Küçük koşular büyüğünü öngörür",
        "text": [
          "Milyonlar harcamadan önce laboratuvar küçük modellerden bir merdiven eğitir ve son loss'larını harcanan işlem gücüne karşı çizer. Noktalar düzgün bir eğriye düşer.",
          "Bu eğri bir <b>scaling law</b>'dur: onu uzatırsan büyük koşunun loss'unu başlamadan bilirsin."
        ],
        "metrics": [
          {
            "label": "Küçük koşu maliyeti",
            "value": "çok daha az"
          }
        ],
        "flows": [
          "loss'lar",
          "tahmin"
        ]
      },
      {
        "title": "Üç düğme, tek bütçe",
        "text": [
          "Eğitim, parametre başına ve token başına yaklaşık 6 FLOP tutar: <b>işlem</b> ≈ 6 × N × D. 2 trilyon token üzerinde 7B bir model 6 × 7×10⁹ × 2×10¹² = 8,4×10²² işlem gerektirir.",
          "Daha fazla parametre de daha fazla token da loss'u düşürür ve ikisi de işlem harcar."
        ],
        "subs": {
          "d": "2 trilyon"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 milyar"
          },
          {
            "label": "D",
            "value": "2 trilyon"
          },
          {
            "label": "İşlem",
            "value": "8,4×10²² FLOP"
          }
        ],
        "flows": [
          "7 B",
          "2 T",
          "8,4×10²² FLOP"
        ]
      },
      {
        "title": "İşlem açısından en iyi denge",
        "text": [
          "Sabit bir bütçe için DeepMind'ın Chinchilla çalışması en düşük loss'u parametre başına yaklaşık 20 eğitim token'ında buldu. Bu dengeye <b>compute-optimal</b> denir.",
          "7 milyar parametre için: 7B × 20 = 140 milyar token."
        ],
        "subs": {
          "d": "140 B, optimal"
        },
        "metrics": [
          {
            "label": "Token / parametre",
            "value": "20"
          },
          {
            "label": "Optimal D",
            "value": "140 B"
          }
        ],
        "callout": "7 B × 20 = 140 B token"
      },
      {
        "title": "Llama 2 bunun 14× ötesine bilerek geçti",
        "text": [
          "Llama 2 7B, 140 milyarlık \"optimum\"un yaklaşık 14× ötesinde 2 trilyon token gördü (parametre başına ≈ 286). Eğitim daha pahalıdır ama sonuç aynı küçük boyutta daha iyi bir modeldir.",
          "Küçük bir modeli milyonlarca kullanıcı için çalıştırmak ucuzdur: <b>inference maliyeti</b> eğitim maliyetinden daha önemlidir."
        ],
        "subs": {
          "d": "2 T, 14× fazla",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimal",
            "value": "140 B"
          },
          {
            "label": "Llama 2",
            "value": "2 T"
          },
          {
            "label": "Oran",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 T",
          "daha iyi 7B"
        ]
      },
      {
        "title": "Düzgün, ama her adım 10× pahalı",
        "text": [
          "Eğri bir güç yasasıdır: her 10× daha fazla işlem loss'u kabaca aynı oranda keser; yani her kazanç bir öncekinden küçük olur ve 10× daha pahalıya mal olur. Buna <b>azalan verimler</b> denir ve öncü koşuların haftalarca binlerce GPU sürmesinin sebebi budur."
        ],
        "takeaway": "Loss, N, D ve işlemden öngörülebilir; bu yüzden laboratuvarlar büyük koşuları küçüklerinden planlar.",
        "subs": {
          "law": "güç yasası"
        },
        "flows": [
          "10× işlem",
          "küçük kazanç"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Parametre başına ~20 token kuralıyla, 70B bir model için compute-optimal token sayısı yaklaşık kaçtır?",
        "options": [
          "140 milyar",
          "1,4 trilyon",
          "14 trilyon",
          "70 milyar"
        ],
        "why": "70 milyar × 20 = 1,4 trilyon token. (Chinchilla'nın kendisi de 1,4 trilyon token üzerinde eğitilmiş 70B bir modeldi.)"
      },
      {
        "q": "Bir laboratuvar 7B bir modeli neden compute-optimal olan 140 milyarın çok ötesinde 2 trilyon token'la eğitir?",
        "options": [
          "Kural küçük modellere uygulanmadığı için",
          "Sunumu ucuz kalan bir boyutta daha iyi bir model elde etmek için",
          "Daha fazla token eğitimi ucuzlattığı için"
        ],
        "why": "Compute-optimal yalnızca eğitim maliyetini en aza indirir. Modeli milyonlar kullanacaksa, küçük bir modelde fazla eğitim daha ucuz inference olarak geri döner."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Eğitimi GPU'lara bölmek",
    "summary": "7B modeli eğitmek 112 GB ve 8,4×10²² işlem gerektirir: tek bir GPU için çok büyük ve çok yavaş, bu yüzden laboratuvar matrisleri, katmanları ve veriyi 1.024 GPU'ya böler.",
    "nodes": {
      "batch": {
        "label": "Eğitim verisi",
        "sub": "2 trilyon token"
      },
      "one": {
        "label": "Tek H100",
        "sub": "80 GB bellek"
      },
      "s1": {
        "label": "Sunucu 1",
        "sub": "8 GPU her matrisi paylaşır"
      },
      "s2": {
        "label": "Sunucu 2",
        "sub": "katman 9–16"
      },
      "s3": {
        "label": "Sunucu 3",
        "sub": "katman 17–24"
      },
      "s4": {
        "label": "Sunucu 4",
        "sub": "katman 25–32"
      },
      "copies": {
        "label": "Kopyalar 2–32",
        "sub": "aynı model, başka veri"
      },
      "ar": {
        "label": "Gradient ortala",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradient'ler",
      "c-a": "gradient'ler"
    },
    "steps": [
      {
        "title": "Tek GPU: çok küçük, çok yavaş",
        "text": [
          "Eğitim parametre başına yaklaşık 16 bayt (ağırlıklar, gradient'ler, optimizer durumu) gerektirir: 7B × 16 = 112 GB. Tek bir H100'de 80 GB vardır, yani model <b>sığmaz</b>.",
          "Ve saniyede varsayılan 400 trilyon işlemde (H100'ün ~1.000 trilyon zirvesinin yaklaşık %40'ı) 8,4×10²² işlem tek GPU'da yaklaşık 6,7 yıl sürer."
        ],
        "metrics": [
          {
            "label": "Gereken",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Tek GPU",
            "value": "≈ 6,7 yıl"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Her matrisi böl: tensor paralelliği",
        "text": [
          "<b>Tensor parallelism</b> her ağırlık matrisini 8 dilime keser; bir sunucudaki her GPU'ya bir dilim düşer. Her GPU kendi dilimini hesaplar ve her katmanda sonuçları değiş tokuş ederler.",
          "Bu çok hızlı bağlantılar gerektirir, bu yüzden tek sunucu içinde kalır. GPU başına bellek: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU · her biri 14 GB"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "GPU başına",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Katmanları böl: pipeline paralelliği",
        "text": [
          "<b>Pipeline parallelism</b> 32 katmanın 8'er tanesini 4 sunucuya verir. Bir batch, montaj hattı gibi ilerleyen micro-batch'lere bölünür; böylece 4'ü de meşgul kalır.",
          "Her GPU artık 112 ÷ 32 = 3,5 GB durum tutar; aktivasyonlara yer kalır."
        ],
        "subs": {
          "s1": "katman 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "GPU başına",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Hepsini kopyala: veri paralelliği",
        "text": [
          "<b>Data parallelism</b> bu 32 GPU'luk kurulumun 32 kopyasını her biri farklı veride çalıştırır. Her adımdan sonra gradient'lerinin ortalamasını alırlar (all-reduce); böylece her kopya aynı güncellemeyi yapar."
        ],
        "metrics": [
          {
            "label": "Kopya",
            "value": "32"
          },
          {
            "label": "Aynı güncelleme",
            "value": "tüm kopyalar"
          }
        ],
        "flows": [
          "gradient'ler",
          "gradient'ler"
        ]
      },
      {
        "title": "1.024 GPU: yıllar yerine günler",
        "text": [
          "Birlikte bu <b>3D paralelliktir</b>: 8 × 4 × 32 = 1.024 GPU. İdeal ölçeklenmeyle 6,7 yıl ÷ 1.024 ≈ 2,4 gün.",
          "Gerçek koşularda iletişim ve arızalanan GPU'lar zaman kaybettirir. Öncü modeller haftalarca binlerce GPU kullanır."
        ],
        "takeaway": "Matrisleri sunucu içinde, katmanları sunucular arasında, veriyi kopyalar arasında böl.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1.024"
          },
          {
            "label": "İdeal süre",
            "value": "≈ 2,4 gün"
          }
        ],
        "flows": [
          "batch",
          "gradient'ler",
          "gradient'ler"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hangi paralellik türü en hızlı bağlantıları gerektirir ve bu yüzden tek sunucu içinde tutulur?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "Tensor-paralel GPU'lar her katman içinde adım başına defalarca kısmi sonuç değiş tokuş eder; data-paralel kopyalar gradient'leri adım başına yalnızca bir kez paylaşır."
      },
      {
        "q": "Data parallelism'de kopyalar her eğitim adımından sonra neyi değiş tokuş eder?",
        "options": [
          "Eğitim verilerini",
          "Ortalaması alınan gradient'lerini",
          "Hiçbir şeyi: her kopya kendi modelini eğitir"
        ],
        "why": "Gradient'lerin ortalamasını almak (all-reduce) her kopyaya aynı güncellemeyi verir; böylece daha fazla veriyle eğitilmiş tek bir özdeş model olarak kalırlar."
      }
    ]
  }
});
