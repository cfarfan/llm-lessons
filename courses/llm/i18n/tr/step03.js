// Türkçe: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "\"The animal didn't cross the street because it was tired\" cümlesinde \"it\" bir soru sorar, önceki her kelime bir etiket sunar ve en iyi eşleşme anlamını devreder.",
    "nodes": {
      "sent": {
        "label": "Cümle",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "kelime 2"
      },
      "street": {
        "label": "street",
        "sub": "kelime 6"
      },
      "it": {
        "label": "it",
        "sub": "kelime 8: hangisi?"
      },
      "mats": {
        "label": "Üç öğrenilmiş matris",
        "sub": "vektör × Wq → query · × Wk → key · × Wv → value"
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
        "title": "\"it\" ne anlama geldiğini bilmeli",
        "text": [
          "Tek başına \"it\" hayvanı da sokağı da kastedebilir. İşe yaraması için vektörünün daha önceki bir kelimeden anlam çekmesi gerekir.",
          "Bu yüzden \"it\" bir <b>query</b> gönderir: ne aradığını söyleyen bir vektör, kabaca \"yorulabilecek bir şey\"."
        ],
        "subs": {
          "it": "query: yorulan ne?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Önceki her kelime bir key sunar",
        "text": [
          "Önceki her kelimenin bir <b>key</b>'i vardır: ne olduğunu duyuran bir vektör. Kabaca \"animal\" \"canlı bir varlık\", \"street\" ise \"bir yer\" der.",
          "Key'ler henüz cevap değildir; yalnızca eşleştirme için etiketlerdir."
        ],
        "subs": {
          "animal": "key: canlı bir varlık",
          "street": "key: bir yer"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query key ile buluşur: eşleşme skoru",
        "text": [
          "Query her key ile karşılaştırılır ve kelime başına bir sayı çıkar: eşleşme <b>skoru</b>. Bu örnekte \"animal\" 8, \"street\" 1 puan alır.",
          "Yüksek skor \"aradığım bu kelimede\" demektir."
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
        "title": "Kazanan kendi value'sunu verir",
        "text": [
          "Her kelimenin bir de <b>value</b>'su vardır: seçildiğinde verdiği içerik. \"animal\" kazandı; bu yüzden \"it\" içine ağırlıklı olarak onun value'su akar.",
          "Artık \"it\" vektörü \"yorulmuş olan hayvan\" anlamını taşır."
        ],
        "takeaway": "Query: neye ihtiyacım var. Key: ne sunuyorum. Value: ne veriyorum.",
        "subs": {
          "it": "it ≈ hayvan, yorgun"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Tek kelimeyi değiştir, eşleşme değişsin",
        "text": [
          "Şimdi cümle \"because it was too wide\" diye bitiyor. \"it\"in query'si \"geniş olabilecek bir şey\"e dönüşür. Key'ler aynı kalır.",
          "Bu kez \"street\" 7, \"animal\" 1 puan alır; yani sokağın value'su akar. Attention <b>bağlama bağlıdır</b>: önceden sabitlenmiş bir kelime listesi yoktur."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ sokak, geniş"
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
        "title": "Üçü de aynı vektörden gelir",
        "text": [
          "Query, key ve value hiçbir yerde saklanmaz. Her token'ın vektörü, bunları anında üretmek için üç öğrenilmiş matrisle (birer <b>projeksiyon</b>) çarpılır.",
          "7B modelimizde her attention head, token başına 128 sayılık bir query, key ve value üretir."
        ],
        "takeaway": "Eğitim matrisleri öğrenir; query, key ve value'lar her metin için taze hesaplanır.",
        "metrics": [
          {
            "label": "Head başına",
            "value": "her biri 128 sayı"
          },
          {
            "label": "Matrisler",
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
        "q": "\"Ana gave Ben the book because he asked\" cümlesinde \"he\"nin query'siyle en iyi hangi kelimenin key'i eşleşmelidir?",
        "options": [
          "En yakın isim olan \"book\"",
          "Daha önce adı geçen erkek kişi \"Ben\"",
          "Sonraki kelime olan \"asked\"",
          "\"he\" sadece kendine dikkat edebilir"
        ],
        "why": "\"he\" bir erkek kişi arar; \"Ben\" key'inde bunu sunar. Attention mesafeye göre değil içeriğe göre eşleştirir."
      },
      {
        "q": "Bir token'ın query, key ve value'su nereden gelir?",
        "options": [
          "Kelime başına sabit bir tablodan bakılır",
          "Mevcut vektörü üç öğrenilmiş matrisle çarpılır",
          "Tokenizer tarafından atanır",
          "Bir önceki token'dan kopyalanır"
        ],
        "why": "Token'ın vektöründen öğrenilmiş Wq, Wk ve Wv matrisleriyle anında hesaplanırlar; bu yüzden bağlama bağlıdırlar."
      }
    ]
  },
  "attention-weights": {
    "title": "Skorlar ağırlığa dönüşür",
    "summary": "\"it\" için dört eşleşme skoru bölme, softmax ve ağırlıklı toplamdan geçer; kontrol edebilmen için her sayı gösterilir.",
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
        "label": "Yeni \"it\"",
        "sub": "value'ların ağırlıklı karışımı"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × value'lar"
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
        "title": "Dot product ham skorları verir",
        "text": [
          "\"it\"in query'si her key ile bir <b>dot product</b> (iç çarpım) üzerinden karşılaştırılır: iki vektörü sayı sayı çarp ve hepsini topla. Benzer yönler büyük sayılar verir.",
          "d = 4 sayılık vektörlerle örnek skorlar: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "skor 1",
          "animal": "skor 6",
          "street": "skor 2",
          "itself": "skor 3"
        },
        "metrics": [
          {
            "label": "Head boyutu d",
            "value": "4 (örnek)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "√d'ye böl",
        "text": [
          "Her skoru √d = √4 = 2'ye böl: 0,5; 3; 1; 1,5. Uzun vektörlerde dot product büyür ve dev skorlar sonraki adımı ya hep ya hiç haline getirir.",
          "Bu <b>ölçekleme</b> onları dengede tutar. 7B modelimizde d = 128'dir, yani √128 ≈ 11,3'e böler."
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
            "label": "Gerçek head: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: toplamı 1 olan ağırlıklar",
        "text": [
          "<b>Softmax</b>, e'nin her skor kadar kuvvetini alır (1,65; 20,09; 2,72; 4,48), sonra her birini toplamları olan 28,93'e böler.",
          "Ağırlıklar: 0,057; 0,694; 0,094; 0,155. Hepsi pozitiftir, toplamları 1 eder ve en iyi eşleşme çoğunu alır."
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
            "label": "Toplam",
            "value": "28,93"
          },
          {
            "label": "Ağırlık toplamı",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Value'ları bu ağırlıklarla karıştır",
        "text": [
          "Her kelimenin value vektörünü ağırlığıyla çarp ve hepsini topla: bir <b>ağırlıklı toplam</b>.",
          "\"it\"in yeni vektörü 0,694 animal, 0,155 kendisi, 0,094 street, 0,057 The'dir. Çoğunlukla animal, biraz da diğerlerinden."
        ],
        "subs": {
          "out": "≈ %69 animal"
        },
        "metrics": [
          {
            "label": "\"animal\" payı",
            "value": "%69"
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
        "title": "Her token, hep birden",
        "text": [
          "Her token görebildiği her token'la aynı işlemi tek seferde yapar: büyük bir skor tablosu, satır başına bir softmax, token başına bir ağırlıklı toplam.",
          "Token'ların kendi geldikleri metne dikkat etmesine <b>self-attention</b> denir. Sadece çarpma, toplama ve softmax'tır; GPU'lar bunu çok hızlı yapar."
        ],
        "takeaway": "Skorlar → ÷√d → softmax → toplamı 1 olan ağırlıklar → value'ların ağırlıklı toplamı.",
        "metrics": [
          {
            "label": "Adımlar",
            "value": "dot · ÷√d · softmax · topla"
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
        "q": "Üç ölçeklenmiş skor 2, 2 ve 2. Softmax hangi attention ağırlıklarını verir?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Her biri yaklaşık 0,33",
          "0,5; 0,25; 0,25"
        ],
        "why": "Softmax eşit skorları eşit ağırlıklara çevirir ve ağırlıklar her zaman 1'e toplanır; yani her biri 1/3 alır."
      },
      {
        "q": "Softmax'tan önce dot product'ları neden √d'ye böleriz?",
        "options": [
          "Ağırlıkların toplamını 1 yapmak için",
          "Uzun vektörler büyük dot product verir; bu da softmax'ın neredeyse tüm ağırlığı tek token'a koymasına yol açar",
          "Bellek tasarrufu için",
          "Gelecekteki token'ları gizlemek için"
        ],
        "why": "Çok büyük skorların softmax'ı neredeyse tek bir token'a kilitlenir ve gradient'leri kaybolur. √d ile ölçeklemek skorları öğrenmenin çalıştığı aralıkta tutar."
      }
    ]
  },
  "causal-mask": {
    "title": "Geleceğe göz atmak yok",
    "summary": "Tek bir eğitim cümlesi aynı anda 5 sonraki-token testi verir; ama ancak her konumun kendisinden sonraki kelimeleri görmesi engellenirse.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "\" capital\" tahmin eder"
      },
      "r2": {
        "label": "capital",
        "sub": "\" of\" tahmin eder"
      },
      "r3": {
        "label": "of",
        "sub": "\" France\" tahmin eder"
      },
      "r4": {
        "label": "France",
        "sub": "\" is\" tahmin eder"
      },
      "r5": {
        "label": "is",
        "sub": "\" Paris\" tahmin eder"
      },
      "legend": {
        "label": "Sütunlar: The · capital · of · France · is",
        "sub": "■ bakabilir · □ engelli"
      },
      "rule": {
        "label": "Maske",
        "sub": "sonraki token skoru → −∞, softmax ağırlığı 0 olur"
      }
    },
    "edges": {
      "peek": "göz atar"
    },
    "steps": [
      {
        "title": "Bir cümle, beş test",
        "text": [
          "Eğitim metni: \"The capital of France is Paris\". Her konum bir testtir: \"The\"den sonra \" capital\", \"capital\"dan sonra \" of\" tahmin et ve böyle devam et.",
          "Bu <b>sonraki token tahminidir</b> ve tek cümle aynı anda 5 test verir."
        ],
        "metrics": [
          {
            "label": "Tek cümleden test",
            "value": "5"
          }
        ]
      },
      {
        "title": "Kural olmazsa kopya çeker",
        "text": [
          "\"capital\" her token'a bakabilirse bir sonraki \" of\" token'ına bakıp onu kopyalayabilir. Eğitim loss'u neredeyse 0'a düşer ama model kullanabileceği hiçbir şey öğrenmez.",
          "Eğitim sırasında cevabı görmek bir <b>sızıntıdır</b>. Gerçekte metin yazarken sonraki kelime henüz yoktur."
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
            "label": "Eğitim loss'u",
            "value": "≈ 0"
          },
          {
            "label": "İşe yarar mı?",
            "value": "hayır"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Sonraki her token'ı engelle",
        "text": [
          "Softmax'tan önce sonraki her token'ın skorunu −∞ yap. e^−∞ = 0 olduğundan bu token'lar 0 ağırlık alır ve value'ları asla ulaşmaz.",
          "İşte <b>causal mask</b> budur: her konum yalnızca kendini ve önceki konumları görür."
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
            "label": "Sonraki skorlar",
            "value": "−∞ → ağırlık 0"
          }
        ]
      },
      {
        "title": "İzinli bakışlardan bir üçgen",
        "text": [
          "Satır 1 sadece 1 token görür, satır 2 iki tane, satır 5'e kadar hepsi. Bu da 25 hücrenin 1 + 2 + 3 + 4 + 5 = 15'i demektir.",
          "İzinli hücreler bir <b>alt üçgen</b> oluşturur; diğer 10'u engellenmiştir."
        ],
        "metrics": [
          {
            "label": "İzinli",
            "value": "25'te 15"
          },
          {
            "label": "Engelli",
            "value": "10"
          }
        ]
      },
      {
        "title": "Dürüst testler, tek geçişte",
        "text": [
          "Maske sayesinde 5 testin hepsi tek geçişte <b>paralel</b> çalışır ve hiçbiri kopya çekemez. Eğitim, sadece önceki token'ların var olduğu gerçek kullanımla örtüşür.",
          "Üretimde de aynı kural geçerlidir: \" Paris\" kendisinden önceki 5 token'dan hesaplanır."
        ],
        "takeaway": "Causal mask tek geçişte her konumu cevabı görmeden eğitmeyi sağlar.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Geçiş başına test",
            "value": "5"
          },
          {
            "label": "Eğitim loss'u",
            "value": "dürüst"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir eğitim dizisinde 1.000 token var. Causal mask ile tek bir forward pass kaç sonraki-token testi verir?",
        "options": [
          "1, sadece son token",
          "Yaklaşık 1.000, konum başına bir",
          "1.000.000, token çifti başına bir",
          "32, katman başına bir"
        ],
        "why": "Her konum kendisinden sonraki token'ı tahmin eder ve maske her testi dürüst tutar; yani tek geçiş yaklaşık 1.000 tahmini puanlar."
      },
      {
        "q": "Biri modelin eğitiminden causal mask'ı kaldırıyor. Eğitim loss'u hızla düşüyor ama üretim saçmalıyor. Neden?",
        "options": [
          "Learning rate çok yükselmiştir",
          "Her konum tahmin etmesi gereken token'ı görebildi; tahmin yerine kopyalamayı öğrendi",
          "Kelime dağarcığı küçülmüştür",
          "Softmax artık 1'e toplanmıyordur"
        ],
        "why": "Maske olmadan cevap attention üzerinden sızar. Üretimde kopyalanacak gelecek token olmadığı için öğrenilen kestirme çöker."
      }
    ]
  },
  "multi-head": {
    "title": "Çok head, çok soru",
    "summary": "7B model attention'ı 128 sayılık 32 head'e böler. Bunlardan üçü \"The capital of France is\" ifadesine aynı anda farklı nedenlerle bakar.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "hemen önceki kelime"
      },
      "h2": {
        "label": "Head 2",
        "sub": "ne sorulduğu"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", birleşmiş",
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
        "title": "Tek bir soru yetmez",
        "text": [
          "\"is\"ten sonra ne geleceğini tahmin etmek için model aynı anda birkaç bilgiye ihtiyaç duyar: hemen önceki kelime, ne sorulduğu, hangi ülke.",
          "Bu yüzden attention 32 <b>head</b> olarak çalışır; her biri kendi query, key ve value matrisleriyle 4.096 sayıyı 128'e indirger."
        ],
        "metrics": [
          {
            "label": "Head",
            "value": "32"
          },
          {
            "label": "Her biri",
            "value": "128 sayı"
          },
          {
            "label": "Toplam",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: hemen önceki kelime",
        "text": [
          "Head 1 ağırlığını neredeyse her zaman bir önceki token'a verir. \"is\" konumundan \"France\"a bakar.",
          "Buna benzer bir <b>önceki-token head'i</b> eğitilmiş neredeyse her modelde ortaya çıkar."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: ne sorulduğu",
        "text": [
          "Head 2, \"is\"ten üç kelime geriye \"capital\"a bakar: cevabın olması gereken şey.",
          "Her head eğitim sırasında <b>uzmanlaşır</b>: soruları kimse atamaz, loss'u düşürdükleri için kendiliğinden ortaya çıkarlar."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3 ve 29 tanesi daha, aynı anda",
        "text": [
          "\" France\" konumunda Head 3 geriye \"capital\"a bağlanır: Fransa'nın başkenti. 32 head'in tamamı paralel çalışır, <b>her biri kendi</b> 128 sayısı üzerinde.",
          "Bu üçü basitleştirilmiş örneklerdir; gerçek head'ler daha karmaşıktır ve çoğu birden fazla iş yapar."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Cevapları tekrar birleştir",
        "text": [
          "Her head 128 sayı döndürür. Yan yana konulduklarında tekrar 32 × 128 = 4.096'ya <b>birleşirler</b> ve bir öğrenilmiş matris daha onları karıştırır.",
          "Artık \"is\" konumundaki vektör \"sırada Fransa'nın başkenti geliyor\" anlamını taşır: \" Paris\" için hazırdır."
        ],
        "takeaway": "Birçok küçük head paralel olarak farklı sorular sorar; cevapları tek bir vektörde birleştirilir.",
        "metrics": [
          {
            "label": "Head × boyut",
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
        "q": "Bir modelin hidden size'ı 2.048 ve 16 head'i var. Her head'in query'si kaç sayıdan oluşur?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "Hidden size head'lere eşit bölünür: 2.048 ÷ 16 = 128."
      },
      {
        "q": "4.096'lık tek bir head yerine neden 128'lik 32 head kullanılır?",
        "options": [
          "Tek büyük head'i hesaplamak çok yavaştır",
          "Tek head token başına tek bir ağırlık seti verir, yani aynı anda tek ilişki izleyebilir; çok head birçok ilişkiyi izler",
          "Gelecekteki token'ları engellemek için head gerekir",
          "Her head 32 katmandan birini yönetir"
        ],
        "why": "Tek bir softmax yalnızca tek bir dikkat örüntüsü yayabilir. Ayrı head'ler bir token'ın aynı anda önceki kelimeye, özneye ve fazlasına bakmasını sağlar."
      }
    ]
  }
});
