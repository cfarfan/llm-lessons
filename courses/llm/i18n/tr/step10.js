// Türkçe: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmark'lar ve nasıl sızarlar",
    "summary": "Yeni bir model halka açık bir matematik benchmark'ında %90, aynı soruların yeni yazımında ise %60 alır: test, eğitim verisine sızmıştır.",
    "nodes": {
      "bench": {
        "label": "Matematik benchmark'ı",
        "sub": "1.000 soru + cevap"
      },
      "web": {
        "label": "Web taraması",
        "sub": "eğitim metni"
      },
      "model": {
        "label": "Yeni model",
        "sub": "laboratuvardan"
      },
      "score": {
        "label": "Skor",
        "sub": "benchmark'ta %90"
      },
      "fresh": {
        "label": "Yeni yazım",
        "sub": "aynı beceri, yeni ifade"
      }
    },
    "edges": {
      "b-m": "sorular",
      "m-s": "puanlandı",
      "b-w": "internete kondu",
      "w-m": "eğitildi",
      "f-m": "yeni test"
    },
    "steps": [
      {
        "title": "Bilinen cevaplarla sabit bir test",
        "text": [
          "<b>Benchmark</b>, cevapları bilinen sabit bir soru setidir: burada 1.000 matematik problemi. Her laboratuvar bunu çalıştırır ve karşılaştırılabilir bir sayı alır.",
          "Laboratuvarın yeni modeli soruları cevaplar ve bir betik her cevabı kontrol eder. %90 puan alır (örnek sayılar)."
        ],
        "metrics": [
          {
            "label": "Soru",
            "value": "1.000"
          },
          {
            "label": "Skor",
            "value": "%90"
          }
        ],
        "flows": [
          "1.000 soru",
          "cevaplar"
        ]
      },
      {
        "title": "Test halka açıktır",
        "text": [
          "Benchmark yıllar önce yayınlanmıştır. Soruları, çözümleriyle birlikte artık makalelerde, GitHub repolarında ve forum gönderilerinde durur.",
          "Halka açık her şey web taramasına girer. Bu bir <b>sızıntıdır</b>: sınav öğrencilerin ders çalıştığı yerde ortalıkta duruyordur."
        ],
        "subs": {
          "web": "testi içerir"
        },
        "metrics": [
          {
            "label": "Skor",
            "value": "%90"
          }
        ],
        "flows": [
          "soru + cevap"
        ]
      },
      {
        "title": "Model sınava çalıştı",
        "text": [
          "Laboratuvar o tarama üzerinde pre-training yapar; yani model birçok test sorusunu cevaplarının hemen yanında okumuştur.",
          "Eğitim verisinin içindeki test verisine <b>contamination</b> denir. Model problemleri çözmek yerine cevapları hatırlayabilir ve skor artık hangisi olduğunu söylemez."
        ],
        "subs": {
          "score": "%90, ama neden?"
        },
        "metrics": [
          {
            "label": "Skor",
            "value": "%90?"
          }
        ],
        "flows": [
          "ezberlendi"
        ]
      },
      {
        "title": "Taze bir yeniden yazım gerçeği söyler",
        "text": [
          "Aynı 1.000 problemi yeni sayılar ve ifadelerle yeniden yaz: aynı beceriler, aynı zorluk, internette hiç olmamış.",
          "Bu <b>held-out</b> sürümde model %60 alır. Eski skorun otuz puanı matematik değil, hafızaymış."
        ],
        "takeaway": "Yeniden yazımda büyük düşüş, modelin testi gördüğü anlamına gelir.",
        "subs": {
          "score": "yeni yazımda %60"
        },
        "metrics": [
          {
            "label": "Sızmış set",
            "value": "%90"
          },
          {
            "label": "Taze set",
            "value": "%60"
          },
          {
            "label": "Fark",
            "value": "30 puan"
          }
        ],
        "flows": [
          "yeni sorular",
          "cevaplar"
        ]
      },
      {
        "title": "Testi eğitimin dışında tut",
        "text": [
          "Laboratuvarlar bununla <b>decontamination</b> yaparak savaşır: eğitim metninde test sorularını (uzun eşleşen kelime dizilerini) arayıp silerler.",
          "Değerlendiriciler ayrıca özel test setleri tutar ve bir modelin eğitim tarihinden sonra yeni sorular yazar."
        ],
        "takeaway": "Bir benchmark, ancak model onu görmediği sürece beceriyi ölçer.",
        "subs": {
          "web": "test soruları temizlendi"
        },
        "labels": {
          "b-w": "filtrelendi"
        },
        "metrics": [
          {
            "label": "Skora güven",
            "value": "test görülmediyse"
          }
        ],
        "flows": [
          "temiz metin"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir model 2021'de yayınlanan bir kodlama benchmark'ında %95, geçen ay aynı seviyede yazılan yeni bir benchmark'ta %55 alıyor. En olası sebep nedir?",
        "options": [
          "Yeni benchmark şans eseri daha zordur",
          "2021 benchmark'ı eğitim verisine sızmıştır",
          "Model 2021'den beri kötüleşmiştir",
          "Kodlama benchmark'ları her zaman gürültülüdür"
        ],
        "why": "Aynı beceri, aynı seviye, büyük fark: eski test muhtemelen web'de ve eğitim verisindeydi; yani %95'in bir kısmı ezberdir."
      },
      {
        "q": "%90'lık bir skorun gerçek olup olmadığını bilmek istiyorsun. En ucuz güçlü kontrol nedir?",
        "options": [
          "Aynı benchmark'ı tekrar çalıştırmak",
          "Modelin görmüş olamayacağı yeniden yazılmış bir soru sürümünde puanlamak",
          "Modele testi görüp görmediğini sormak"
        ],
        "why": "Tekrar çalıştırmak aynı contamination'ı tekrarlar ve model neyle eğitildiğini güvenilir biçimde söyleyemez. Taze, görülmemiş bir sürüm beceriyi ölçer."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: model ne kadar şaşkın",
    "summary": "Bir taban model hiç eğitilmediği bir metni okur: token başına 1,386 ortalama loss, 4'lük bir perplexity'ye dönüşür; 4 eşit seçenek arasında kalmak gibi.",
    "nodes": {
      "text": {
        "label": "Held-out metin",
        "sub": "eğitimde hiç görülmedi"
      },
      "model": {
        "label": "Model A",
        "sub": "taban model"
      },
      "probs": {
        "label": "p(doğru sonraki token)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Ortalama loss",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Model B",
        "sub": "taban model"
      },
      "note": {
        "label": "Sohbet skoru değil",
        "sub": "yararlılık hakkında bir şey demez"
      }
    },
    "edges": {
      "t-m": "oku",
      "m-p": "tahminler",
      "p-l": "−ln, ortalama",
      "l-p": "e^loss",
      "t-b": "aynı metin",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Görülmemiş metinde her tahmini puanla",
        "text": [
          "Bir taban modele hiç eğitilmediği bir metin ver ve her konumda gerçekten sırada gelen token'a hangi olasılığı verdiğine bak.",
          "Burada dört konum 0,5; 0,5; 0,125 ve 0,125 alıyor. Düşük olasılık modelin hazırlıksız yakalandığı anlamına gelir: yüksek <b>şaşkınlık</b>."
        ],
        "metrics": [
          {
            "label": "Konum",
            "value": "4"
          },
          {
            "label": "En düşük p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 token",
          "p = 0,5; 0,125…"
        ]
      },
      {
        "title": "Tahminleri tek bir loss'a çevir",
        "text": [
          "Her konumun loss'u pre-training'deki gibi −ln p'dir: 0,693; 0,693; 2,079 ve 2,079. Toplamları 5,545 eder.",
          "4 konuma bölündüğünde token başına 1,386 <b>ortalama loss</b> (cross-entropy) çıkar."
        ],
        "subs": {
          "loss": "token başına 1,386"
        },
        "metrics": [
          {
            "label": "Loss toplamı",
            "value": "5,545"
          },
          {
            "label": "Ortalama",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Logaritmayı geri al",
        "text": [
          "e'nin ortalama loss kadar kuvvetini al: <code>e^1.386 = 4.0</code>. Bu sayı <b>perplexity</b>'dir.",
          "Loss ile aynı bilgi, insanların zihninde canlandırabileceği bir ölçekte."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Ortalama loss",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "\"4\" ne anlama gelir",
        "text": [
          "Perplexity 4, modelin ortalama olarak eşit olasılıklı 4 token arasında seçim yapıyormuş kadar kararsız olduğu anlamına gelir.",
          "Bunu modelin <b>dallanma faktörü</b> gibi düşün. Mükemmel model 1 alır; 32.000 token üzerinde rastgele tahmin eden model 32.000 alır. Düşük olan iyidir."
        ],
        "takeaway": "Perplexity = e^(ortalama loss): modelin elinde hissettiği eşit seçenek sayısı.",
        "subs": {
          "ppl": "4,0: 4 eşit seçenek gibi"
        },
        "metrics": [
          {
            "label": "Mükemmel",
            "value": "1"
          },
          {
            "label": "Bu model",
            "value": "4,0"
          },
          {
            "label": "Rastgele tahmin",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Modelleri aynı metinde karşılaştır",
        "text": [
          "Model B aynı metni okur ve ortalama 1,792 loss alır: perplexity <code>e^1.792 = 6.0</code>. Model A bu metni daha iyi tahmin eder.",
          "Karşılaştırma yalnızca aynı metin ve <b>aynı tokenizer</b> ile adildir: daha uzun token'ları olan bir tokenizer daha az ama daha zor tahmin yapar."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "4,0"
          },
          {
            "label": "Model B",
            "value": "6,0"
          }
        ],
        "flows": [
          "aynı 4 token",
          "6,0"
        ]
      },
      {
        "title": "Sana neyi söyleyemez",
        "text": [
          "Perplexity bir modelin metni ne kadar iyi tahmin ettiğini ölçer. Sohbet cevaplarının yararlı, doğru veya güvenli olup olmadığını ölçmez.",
          "Alignment sonrası bir sohbet modeli web metninde çoğu zaman <em>daha yüksek</em> perplexity verir ama çok daha yararlıdır. Bunu <b>taban modeller</b> için kullan; sohbet modellerini başka testlerle değerlendir."
        ],
        "takeaway": "Düşük perplexity = daha iyi sonraki-token tahmini, daha iyi bir asistan değil.",
        "metrics": [
          {
            "label": "İyi olduğu yer",
            "value": "taban modeller"
          },
          {
            "label": "Olmadığı yer",
            "value": "sohbet kalitesi"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Aynı held-out metinde ve aynı tokenizer ile X modelinin perplexity'si 8, Y modelinin 5. Ne söyleyebilirsin?",
        "options": [
          "X daha iyidir: daha yüksek sayı daha çok bilgi demektir",
          "Y bu metni daha iyi tahmin eder",
          "Y daha yararlı bir sohbet botu olacaktır",
          "Hiçbir şey: perplexity'ler asla karşılaştırılamaz"
        ],
        "why": "Daha düşük perplexity, doğru sonraki token'lara karşı daha az şaşkınlık demektir. Sohbet yararlılığı hakkında doğrudan bir şey söylemez."
      },
      {
        "q": "Bir modelin bir metindeki ortalama loss'u ln 2 ≈ 0,693. Perplexity'si nedir?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity, e'nin ortalama loss kadar kuvvetidir ve e^(ln 2) = 2: iki token arasında yazı tura atmak kadar kararsız."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: insanlar oylar, puanlar izler",
    "summary": "Ana iki anonim cevabı karşılaştırır ve zayıf görüneni seçer: Model B (1.200), Model A'yı (1.250) yener ve iki puan da 18 puan oynar.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "sorar, okur, oylar"
      },
      "arena": {
        "label": "Arena",
        "sub": "isimleri gizler"
      },
      "a": {
        "label": "Model A",
        "sub": "puan 1.250"
      },
      "b": {
        "label": "Model B",
        "sub": "puan 1.200"
      },
      "board": {
        "label": "Liderlik tablosu",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "oy"
    },
    "steps": [
      {
        "title": "Aynı prompt, iki gizli model",
        "text": [
          "Ana Arena'ya bir prompt yazar. Arena bunu rastgele seçilen iki modele gönderir ve hangisinin hangisi olduğunu gizler.",
          "Bu <b>kör karşılaştırma</b> marka isimlerinin oyu etkilemesini engeller."
        ],
        "subs": {
          "a": "\"Asistan 1\" olarak gösterilir",
          "b": "\"Asistan 2\" olarak gösterilir"
        },
        "metrics": [
          {
            "label": "Gösterilen isim",
            "value": "yok"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana daha iyi cevabı seçer",
        "text": [
          "İki cevap yan yana görünür. Ana Asistan 2'nin daha iyi olduğunu düşünür ve ona tıklar.",
          "Tek bir <b>ikili oy</b> yalnızca \"bu şunu yendi\" der; herhangi bir insanın karar vermesi kolaydır."
        ],
        "flows": [
          "cevap 1",
          "cevap 2",
          "2 daha iyi"
        ],
        "callout": "Cevap 2 daha açık. Oy: 2"
      },
      {
        "title": "Puanlar tersini öngörmüştü",
        "text": [
          "Maskeler kalkar: Asistan 2, 1.250 puanlı Model A'ya karşı 1.200 puanlı Model B'ymiş (örnek puanlar). 50 puanlık fark, A'nın %57 oranında kazanmasının beklendiği anlamına geliyordu.",
          "Bu öngörü <b>beklenen skordur</b>: A için <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code>, B için 0,43."
        ],
        "subs": {
          "a": "puan 1.250",
          "b": "puan 1.200"
        },
        "metrics": [
          {
            "label": "A beklenen",
            "value": "%57"
          },
          {
            "label": "B beklenen",
            "value": "%43"
          }
        ]
      },
      {
        "title": "Oy iki puanı da oynatır",
        "text": [
          "Bir <b>Elo puanı</b> güncellemesi her modeli K × (sonuç − beklenen) kadar oynatır. K = 32 ile: B 32 × (1 − 0,43) ≈ 18 kazanır, A aynı kadar kaybeder.",
          "Tablo: B 1.218, A 1.232 (K = 32 örnektir). Bugünkü Arena bunun yerine tüm oyları Bradley–Terry modeliyle tek seferde hesaplar; aynı ölçek, aynı mantık."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "puan 1.232",
          "b": "puan 1.218"
        },
        "metrics": [
          {
            "label": "Model B",
            "value": "+18"
          },
          {
            "label": "Model A",
            "value": "−18"
          }
        ],
        "flows": [
          "B kazanır"
        ]
      },
      {
        "title": "Sürprizler daha çok sayılır",
        "text": [
          "Beklendiği gibi A kazansaydı yalnızca 32 × (1 − 0,57) ≈ 14 kazanacaktı. Puanların zaten beklediği bir sonuç onlara az şey öğretir.",
          "Bir <b>sürpriz</b>, yani düşük puanlı modelin kazanması puanları daha çok oynatır. Güçlü modellere karşı galibiyetler zayıflara karşı olanlardan değerlidir."
        ],
        "takeaway": "Puan değişimi = K × (gerçek − beklenen): güncellemeyi sürpriz belirler.",
        "metrics": [
          {
            "label": "Sürpriz (B kazanır)",
            "value": "±18"
          },
          {
            "label": "Beklenen (A kazanır)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Milyonlarca oy, tek sıralama",
        "text": [
          "Gerçek prompt'larda milyonlarca oy üzerinden puanlar, test ezberleyerek kazanılması zor bir liderlik tablosuna oturur.",
          "Zayıf noktası <b>üslup yanlılığıdır</b>: oylayanlar kısa bir cevap daha doğru olsa bile daha uzun, kendinden emin, iyi biçimlendirilmiş cevapları seçmeye eğilimlidir. Arena artık bunu düzeltmek için üslup kontrollü sıralama sunuyor."
        ],
        "takeaway": "Arena insanların tercih ettiğini sıralar; bu doğruya yakındır ama aynı şey değildir.",
        "metrics": [
          {
            "label": "Prompt'lar",
            "value": "gerçek kullanıcılar"
          },
          {
            "label": "Dikkat et",
            "value": "üslup yanlılığı"
          }
        ],
        "flows": [
          "oy",
          "güncelle"
        ]
      }
    ],
    "quiz": [
      {
        "q": "1.400 puanlı bir model, 1.100 puanlı bir modeli yeniyor. Puanları ne kadar oynar?",
        "options": [
          "Çok, çünkü fark büyüktür",
          "Çok az, çünkü sonuç zaten bekleniyordu",
          "Hiç oynamaz: yalnızca sürprizler puan değiştirir",
          "Her biri tam K puan"
        ],
        "why": "300 puanlık farkla favorinin yaklaşık %85 kazanması bekleniyordu; yani K × (1 − 0,85) küçük bir değişimdir."
      },
      {
        "q": "Arena oydan sonrasına kadar model isimlerini neden gizler?",
        "options": [
          "Ekran alanından tasarruf için",
          "İnsanlar markayı değil cevapları değerlendirsin diye",
          "Modellerin ismi olmadığı için"
        ],
        "why": "Bilinen isimler oyları ünlü modellere kaydırır; kör çiftler oyun cevabın kendisini ölçmesini sağlar."
      }
    ]
  }
});
