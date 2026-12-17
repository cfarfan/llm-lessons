// Türkçe: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Tek bir nöron: çarp, topla, bük",
    "summary": "3 girdili ve kendine ait 4 sayılı oyuncak bir nöron: her toplamı kafandan yapabilir, ağırlık ve bias'ın ne olduğunu görebilirsin.",
    "nodes": {
      "i1": {
        "label": "Girdi 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Girdi 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Girdi 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Ağırlıklı toplam",
        "sub": "girdiler × ağırlıklar"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Çıktı",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Üç sayı gelir",
        "text": [
          "7B bir model dahil her sinir ağı tek bir minik parçadan kuruludur: <b>nöron</b>.",
          "Bu nöron üç sayı alır: 2, 1 ve 3. İşi bunları tek bir sayıya çevirmektir."
        ],
        "metrics": [
          {
            "label": "Girdiler",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Her birini ağırlığıyla çarp",
        "text": [
          "Her girdinin ne kadar sayılacağını belirleyen bir <b>ağırlığı</b> vardır: 0,5, −1 ve 0,25. Negatif ağırlık sonucu aşağı iter.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Ağırlıklar",
            "value": "0,5; −1; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Hepsini topla, bir de bias ekle",
        "text": [
          "Üç çarpımı topla, sonra nöronun kendine ait bir sayı daha ekle: <b>bias</b> (burada 0,5). Girdiler ne olursa olsun sonucu yukarı veya aşağı kaydırır.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Toplam",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Bük: negatifler sıfır olur",
        "text": [
          "Son olarak bir <b>aktivasyon</b> sonucu büker. En yaygın olan ReLU, pozitif sayıları korur ve negatif olanları 0'a çevirir.",
          "1,25 pozitiftir, yani geçer. Nöron 1,25 çıktısı verir: \"ateşlenir\"."
        ],
        "takeaway": "Bir nöron: çarp, topla, bük.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Çıktı",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Başka girdiler: sessiz kalır",
        "text": [
          "Şimdi girdiler 0, 3 ve 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU bunu 0'a çevirir.",
          "Nöron <b>sessiz</b> kalır: bu örüntü aradığı örüntü değildir. Bir nöron minik bir dedektördür."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Toplam",
            "value": "−2,25"
          },
          {
            "label": "Çıktı",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Öğrenmek bu 4 sayıyı değiştirmektir",
        "text": [
          "Bu nöronun 4 <b>parametresi</b> vardır: 3 ağırlık ve 1 bias. Birini değiştirirsen başka bir şeyi algılar: 2. ağırlığı 0 yaparsan 0, 3, 1 girdileri artık 0,75 verir.",
          "Eğitim bu sayıları seçer. 7B bir model bunlardan 7 milyar tanesidir."
        ],
        "takeaway": "Ağırlıklar ve bias'lar parametrelerdir; eğitim sadece onları değiştirir.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Bu nöron",
            "value": "4 parametre"
          },
          {
            "label": "7B bir model",
            "value": "7 milyar"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir nöronun ağırlıkları 1 ve 2, bias'ı −4 ve aktivasyonu ReLU. Girdiler 1 ve 1 ise çıktısı nedir?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU her negatif toplamı 0'a çevirir, yani nöron 0 çıktısı verir."
      },
      {
        "q": "Bias, bir nöronun tek başına ağırlıklarla yapamadığı neyi yapmasını sağlar?",
        "options": [
          "Her girdi 0 olsa bile çıktısını yukarı veya aşağı kaydırmak",
          "Bir önceki girdiyi hatırlamak",
          "Çıktısını her zaman pozitif yapmak",
          "Hangi girdileri okuyacağını seçmek"
        ],
        "why": "Tüm girdiler 0 iken ağırlıklar ne olursa olsun ağırlıklı toplam 0'dır. Bias nöronun ateşlenmeye başladığı eşiği kaydırır."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Katmanlar nöronları üst üste koyar",
    "summary": "41 parametreli bir ağ kısa yorumları okur ve \"not\" kelimesinin \"great\" ile \"bad\"i tersine çevirdiğini öğrenir; tek bir düz toplam katmanı bunu yapamaz.",
    "nodes": {
      "in": {
        "label": "Yorum",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Katman 1",
        "sub": "4 nöron"
      },
      "l2": {
        "label": "Katman 2",
        "sub": "4 nöron"
      },
      "out": {
        "label": "Çıktı",
        "sub": "1 nöron"
      },
      "rule": {
        "label": "Sadece düz toplam",
        "sub": "×2 sonra ×3 = ×6: katman eklemek boşa"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Yan yana nöronlar bir katman yapar",
        "text": [
          "Bir yorum 3 sayıya çevrilir: içinde \"not\", \"great\", \"bad\" var mı? Dört nöron aynı 3 sayıyı kendi ağırlıklarıyla okur.",
          "Yan yana bir <b>katman</b> oluştururlar: 3 sayı girer, 4 sayı çıkar. 3 × 4 ağırlık + 4 bias = 16 parametre."
        ],
        "subs": {
          "l1": "4 nöron · 16 param"
        },
        "metrics": [
          {
            "label": "Katman 1",
            "value": "16 parametre"
          }
        ],
        "flows": [
          "3 sayı"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Sonraki katman bir öncekini okur",
        "text": [
          "Katman 2, yorumu değil Katman 1'in 4 sayısını okur. Diyelim bir Katman-1 nöronu \"great\"te, diğeri \"not\"ta ateşleniyor. Bir Katman-2 nöronu sadece ikisi birden ateşlendiğinde ateşlenebilir: \"not great\".",
          "Girdi ile çıktı arasındaki katmanlar <b>gizli katmanlardır</b>: özelliklerden kurulan özellikler."
        ],
        "subs": {
          "l2": "4 nöron · 20 param"
        },
        "metrics": [
          {
            "label": "Katman 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 sayı"
        ],
        "callout": "\"not\" VE \"great\"te ateşlenir"
      },
      {
        "title": "Tek geçişte girdiden çıktıya",
        "text": [
          "Tek bir çıktı nöronu bu 4 sayıyı bir skora çevirir: 0,1; yani \"not great\" negatiftir.",
          "Böyle arka arkaya dizilen katmanlar bir <b>ağ</b> oluşturur. Bizimkinin 16 + 20 + 5 = 41 parametresi var."
        ],
        "subs": {
          "out": "skor 0,1 · negatif"
        },
        "metrics": [
          {
            "label": "Parametre",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 sayı",
          "0,1"
        ]
      },
      {
        "title": "Bükme olmadan katmanlar çöker",
        "text": [
          "Bükme olmazsa her katman sadece çarpma ve toplamadır. 2 ile çarp, sonra 3 ile çarp: bu tek bir 6 ile çarpmadır. Bu tür katmanlardan oluşan herhangi bir yığın tek bir katmana eşittir.",
          "Tek bir <b>doğrusal</b> katman \"not\"ı öğrenemez: \"great\" yüksek ama \"not great\" düşük, \"bad\" düşük ama \"not bad\" yüksek puan almalıdır. \"not\" ağırlığının aynı anda hem negatif hem pozitif olması gerekirdi."
        ],
        "subs": {
          "out": "\"not bad\" de 0,1 aldı"
        },
        "metrics": [
          {
            "label": "Bükmesiz katmanlar",
            "value": "= 1 katman"
          }
        ]
      },
      {
        "title": "Bükme ile derinlik işe yarar",
        "text": [
          "Her nörondan sonra ReLU koyduğunda her katman özellikleri açıp kapatabilir; böylece üst üste koymak gerçek kurallar kurar. \"not bad\" artık 0,9 puan alır.",
          "Arka arkaya birçok katman <b>derin öğrenmedir</b>. 7B modelimiz 32 büyük katmanı üst üste koyar."
        ],
        "takeaway": "Katmanlar özelliklerden özellik kurar, ama ancak aralarında bir bükme varsa.",
        "subs": {
          "out": "\"not bad\" 0,9 · pozitif",
          "rule": "arada ReLU ile her katman yeni biçimler ekler"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir ekip arkadaşın 10 katmanı üst üste koyuyor ama tüm aktivasyon fonksiyonlarını unutuyor. Ne elde eder?",
        "options": [
          "Tek katmandan 10 kat daha zeki bir ağ",
          "Tek bir katmandan daha yetenekli olmayan bir şey",
          "Hiç eğitilemeyen bir ağ",
          "Sadece 0 çıktısı veren bir ağ"
        ],
        "why": "Çarp-topla ardından çarp-topla yine tek bir çarp-topladır. Aralarında bir bükme olmadan katmanlar tek katmana çöker."
      },
      {
        "q": "Bir katmanın 10 girdisi ve 5 nöronu var. Kaç parametresi vardır?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "5 nöronun her birinin 10 ağırlığı ve 1 bias'ı vardır: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss ve yokuş aşağı adım",
    "summary": "Tek ağırlıklı bir model cevap 10 iken 6 tahmin eder. Ne kadar yanlış olduğunu ölç, ağırlığı hangi yöne çevireceğini bul ve küçük bir adım at.",
    "nodes": {
      "x": {
        "label": "Girdi",
        "sub": "x = 2"
      },
      "m": {
        "label": "Model",
        "sub": "tahmin = w × x · w = 3"
      },
      "g": {
        "label": "Tahmin",
        "sub": "6"
      },
      "t": {
        "label": "Doğru cevap",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "w'ye göre loss eğimi"
      }
    },
    "edges": {
      "l-gr": "eğim",
      "gr-m": "w'yi it"
    },
    "steps": [
      {
        "title": "Bir tahmin ve doğru cevap",
        "text": [
          "Mümkün olan en küçük model: tek bir ağırlık, w = 3. Girdiyi w ile çarpar. x = 2 için 6 tahmin eder.",
          "Eğitim örneği cevabın 10 olduğunu söyler. Bu bilinen doğru cevap <b>hedeftir</b>."
        ],
        "metrics": [
          {
            "label": "Tahmin",
            "value": "6"
          },
          {
            "label": "Hedef",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: \"ne kadar yanlış\" için tek sayı",
        "text": [
          "Çıkar ve karesini al: (6 − 10)² = 16. Bu sayı <b>loss</b>'tur. Sıfır mükemmel demektir; büyüdükçe kötüleşir.",
          "Karesini almak her hatayı pozitif yapar ve büyük hataları daha ağır cezalandırır."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Yokuş aşağı hangi yön?",
        "text": [
          "<b>Gradient</b>, w değiştikçe loss'un eğimidir. Burada −16'dır: w'yi biraz artırmak loss'u yaklaşık 16 kat daha fazla düşürür.",
          "Gradient yokuş yukarıyı gösterir, bu yüzden ters yöne adım atarız."
        ],
        "subs": {
          "grad": "eğim = −16 · w'yi artır"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradient",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "eğim = 4 × (2w − 10) = −16"
      },
      {
        "title": "Yokuş aşağı küçük bir adım",
        "text": [
          "Yeni w = eski w − <b>learning rate</b> × gradient. 0,1 oranıyla: 3 − 0,1 × (−16) = 4,6.",
          "Artık tahmin 9,2 ve loss (9,2 − 10)² = 0,64. Tek bir adım loss'u 16'dan 0,64'e indirdi."
        ],
        "takeaway": "Gradient'in tersine, azar azar adım at.",
        "subs": {
          "m": "tahmin = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Çok büyük adım hedefi aşar",
        "text": [
          "w = 3'e dön ve bunun yerine 0,3 oranını kullan: 3 + 0,3 × 16 = 7,8. Tahmin 15,6'ya fırlar.",
          "Loss (15,6 − 10)² = 31,36; başladığı yerden bile kötü. Dibin ötesine atlamaya <b>overshooting</b> denir."
        ],
        "subs": {
          "m": "tahmin = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Tekrarla: gradient descent",
        "text": [
          "0,1 oranına ve w = 4,6'ya dön. Sonraki gradient: −3,2; yani w = 4,92, tahmin 9,84, loss 0,03. Her adım onu küçültür.",
          "Tahmin et, ölç, adım at, tekrarla: <b>gradient descent</b>. 7B bir modeli eğitmek, 7 milyar düğmenin aynı anda çevrildiği bu döngüdür. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">FDE kursunun bakışı</a>."
        ],
        "takeaway": "Eğitim = loss'u ölç, gradient'i aşağı takip et, tekrarla.",
        "subs": {
          "m": "tahmin = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "eğim = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eğitim loss'u düşmek yerine bir inip bir çıkıyor ve zamanla kötüleşiyor. İlk denenecek en olası çözüm nedir?",
        "options": [
          "Daha hızlı kurtulması için learning rate'i artır",
          "Learning rate'i düşür",
          "Loss fonksiyonunu kaldır",
          "Daha fazla katman ekle"
        ],
        "why": "Zıplayıp büyüyen bir loss, overshooting örüntüsüdür: her adım dibin ötesine atlar. Daha küçük adımlar bunu düzeltir."
      },
      {
        "q": "Bir ağırlığın gradient'i +5. Gradient descent bu ağırlığı hangi yöne hareket ettirmeli?",
        "options": [
          "Yukarı, gradient yönünde",
          "Aşağı, gradient'in tersine",
          "Bırak, gradient pozitif olduğuna göre sorun yok",
          "5'e eşitle"
        ],
        "why": "Gradient yokuş yukarıyı gösterir: ağırlığı artırmak loss'u artırır. Gradient descent ters yöne adım atar."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: suç geriye akar",
    "summary": "İki katmanlı oyuncak bir ağ 10 yerine 6 üretir. Tek bir geriye geçiş, yalnızca ileri geçişteki sayıları kullanarak her ağırlığa kendi suç payını verir.",
    "nodes": {
      "x": {
        "label": "Girdi",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Katman 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Katman 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Zincir kuralı",
        "sub": "gelen suç × ağırlığın dokunduğu"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "İleri: 2 → 3 → 6",
        "text": [
          "İki ağırlık: a = 1,5 ve b = 2. Girdi 2 önce h = 3, sonra y = 6 olur. Hedef 10 olduğuna göre loss 16'dır.",
          "Sayıları girdiden loss'a yürütmek <b>forward pass</b>'tir. Sayılarını sakla: dönüş yolunda gerekecekler."
        ],
        "metrics": [
          {
            "label": "Çıktı",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Loss'tan başla",
        "text": [
          "y oynarsa loss nasıl değişir? <b>Türevi</b> 2 × (6 − 10) = −8'dir: y'yi biraz artır, loss yaklaşık 8 katı kadar düşer.",
          "Bu −8 çıktıdaki suçtur. Oklar boyunca geriye doğru taşınır."
        ],
        "metrics": [
          {
            "label": "y'deki suç",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Katman 2 suçu paylaştırır",
        "text": [
          "b ağırlığı h = 3 ile çarptı, yani suçu −8 × 3 = −24'tür. Daha geriye h'ye aktarılan suç −8 × b = −16'dır.",
          "Suçları halka halka çarpmak <b>zincir kuralıdır</b>."
        ],
        "subs": {
          "l2": "b = 2 · suç −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "b için suç",
            "value": "−24"
          },
          {
            "label": "h'deki suç",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Katman 1 payını alır",
        "text": [
          "a ağırlığı x = 2 ile çarptı, yani suçu −16 × 2 = −32'dir.",
          "Suçu loss'tan ilk katmana kadar geri göndermeye <b>backpropagation</b> denir."
        ],
        "subs": {
          "l1": "a = 1,5 · suç −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "a için suç",
            "value": "−32"
          },
          {
            "label": "b için suç",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Her ağırlık aynı anda adım atar",
        "text": [
          "0,01 learning rate ile: a = 1,5 + 0,32 = 1,82 ve b = 2 + 0,24 = 2,24. Şimdi y = 2 × 1,82 × 2,24 ≈ 8,15 ve loss ≈ 3,41.",
          "Tek bir <b>backward pass</b> yaklaşık iki forward pass maliyetindedir ve 7 milyar ağırlığın hepsine suçunu birlikte verir."
        ],
        "takeaway": "Loss için ileri, her ağırlığı suçlamak için geri, sonra hepsini birden kaydır.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "x → (× a) → h → (× b) → y zincirinde backprop'un a için suçu hesaplamak üzere hangi sayılara ihtiyacı vardır?",
        "options": [
          "Sadece loss",
          "y'deki suç, b ağırlığı ve x girdisi",
          "Sadece a ağırlığının kendisi",
          "b için suç ve başka hiçbir şey"
        ],
        "why": "Zincir kuralı halka halka çarpar: y'deki suç × b, h'deki suçu verir; × x ise a için suçu verir. Forward pass sayılarının saklanmasının sebebi budur."
      },
      {
        "q": "Bir eğitim adımı neden kabaca üç forward pass kadar işlem tutar?",
        "options": [
          "Model oylama için üç kez çalışır",
          "Bir forward pass artı yaklaşık iki taneye mal olan bir backward pass",
          "Doğruluk için her katman üç kez hesaplanır",
          "Optimizer eğitim verisini üç kez yeniden okur"
        ],
        "why": "Backward pass, forward pass'in yaklaşık iki katı iş yapar (her katmanda hem ağırlıklar hem girdiler için suç); yani bir adım yaklaşık 1 + 2 = 3'tür."
      }
    ]
  }
});
