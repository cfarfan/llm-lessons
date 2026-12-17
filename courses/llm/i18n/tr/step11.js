// Türkçe: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Bellek matematiği: GPU'lar neden bekler",
    "summary": "Ana tek bir H100'deki 7B modelle sohbet eder: her token 14 GB ağırlığın tamamını bellekten çeker; tek kullanıcı en fazla ~240 token/sn alır ve kullanıcıları batch'lemek bu okumayı paylaşır.",
    "nodes": {
      "hbm": {
        "label": "GPU belleği",
        "sub": "80 GB · 14 GB ağırlık",
        "tag": "HBM"
      },
      "cores": {
        "label": "GPU çekirdekleri",
        "sub": "matematiği yapar"
      },
      "ana": {
        "label": "Ana",
        "sub": "her token'ı bekler"
      },
      "others": {
        "label": "15 kullanıcı daha",
        "sub": "aynı anda sohbette"
      }
    },
    "edges": {
      "h-c": "3,35 TB/sn",
      "c-a": "token",
      "c-o": "15 token"
    },
    "steps": [
      {
        "title": "Model GPU belleğinde yaşar",
        "text": [
          "Ana, tek bir H100 üzerinde çalışan 7B modelle sohbet eder. Her biri 2 bayt olan 7 milyar ağırlık, GPU'nun 80 GB'ının 14 GB'ını doldurur.",
          "Çipin yanındaki bu hızlı bellek <b>HBM</b>'dir (yüksek bant genişlikli bellek). Çekirdekler yalnızca onun gönderdiği veriyle işlem yapabilir."
        ],
        "metrics": [
          {
            "label": "Ağırlıklar",
            "value": "14 GB"
          },
          {
            "label": "GPU belleği",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Her token her ağırlığı okur",
        "text": [
          "Tek bir token üretmek için 32 katmanın tamamı çalışır; yani 14 GB ağırlığın her biri çekirdeklere bir kez taşınmalıdır.",
          "H100'ün <b>bellek bant genişliği</b> 3,35 TB/sn'dir. 14 GB ÷ 3,35 TB/sn ≈ 4,2 ms; sırf sayıları taşımak için."
        ],
        "metrics": [
          {
            "label": "Bant genişliği",
            "value": "3,35 TB/sn"
          },
          {
            "label": "Okuma süresi",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Matematik hızlı olan kısımdır",
        "text": [
          "Aritmetik ağırlık başına yaklaşık 2 işlemdir: token başına 14 milyar. Saniyede kabaca 1.000 trilyon işlemle bu yaklaşık 0,014 ms sürer.",
          "Yani çekirdekler zamanın %99'undan fazlasında veri bekleyerek boş oturur. Üretim <b>bellek sınırlıdır</b> (memory-bound)."
        ],
        "takeaway": "Tek kullanıcı için ağırlıkları taşımak matematikten ~300× daha uzun sürer.",
        "subs": {
          "cores": "boşta, bekliyor"
        },
        "metrics": [
          {
            "label": "Matematik",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Bellek",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "hâlâ yükleniyor…"
        ]
      },
      {
        "title": "Tek kullanıcı için hız sınırı",
        "text": [
          "4,2 ms başına bir token, çekirdekler ne kadar hızlı olursa olsun Ana için saniyede en fazla ~240 token demektir.",
          "Bu token token ilerleyen aşama <b>decode</b>'dur. Gerçek sunucular sınırın altında kalır, ama sınırı bant genişliği ÷ model boyutu belirler."
        ],
        "subs": {
          "cores": "matematiği yapar",
          "ana": "≤ 240 token/sn"
        },
        "metrics": [
          {
            "label": "Token başına",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Maks hız",
            "value": "≈ 240 tok/sn"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Batching okumayı paylaşır",
        "text": [
          "16 kullanıcıya birlikte hizmet ver: ağırlıklar bir kez okunur, sonra 16 token için kullanılır. Matematik yaklaşık 0,22 ms'ye çıkar, hâlâ 4,2 ms'nin çok altındadır.",
          "<b>Batching</b> ile her kullanıcı ~240 token/sn hızını korur ve GPU toplamda ~3.800 token/sn üretir. Bkz. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache ve continuous batching</a>."
        ],
        "takeaway": "Bir ağırlık okuması, birçok token: sunucuların batch yapmasının sebebi budur.",
        "subs": {
          "cores": "16 kullanıcı için meşgul"
        },
        "metrics": [
          {
            "label": "Kullanıcı",
            "value": "16"
          },
          {
            "label": "Toplam",
            "value": "≈ 3.800 tok/sn"
          }
        ],
        "flows": [
          "14 GB, bir kez",
          "1 token",
          "15 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Aynı 7B model, aynı H100'de ağırlık başına 4 bite (3,5 GB) küçültülüyor. Tek kullanıcı için bir token kabaca ne kadar sürer?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Decode süresi ≈ okunan bayt ÷ bant genişliği: 3,5 GB ÷ 3,35 TB/sn ≈ 1 ms, yani ~950 token/sn'ye kadar."
      },
      {
        "q": "Bir ekip iki kat işlem gücüne ama aynı bellek bant genişliğine sahip bir GPU alıyor. Tek kullanıcının saniye başı token hızına ne olur?",
        "options": [
          "Kabaca ikiye katlanır",
          "Neredeyse değişmez",
          "Yarıya iner"
        ],
        "why": "Tek kullanıcılı decode bellek sınırlıdır: çekirdekler zaten ağırlıkları bekliyordur, daha hızlı matematik yardım etmez."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Ağırlık başına daha az bit",
    "summary": "7B modelin bir ağırlık satırı önce 8, sonra 4 bite yuvarlanır: model 14 GB'tan 7 GB'a, sonra 3,5 GB'a küçülür; ta ki tek bir aykırı ağırlık yuvarlamayı bozana kadar.",
    "nodes": {
      "row": {
        "label": "16 bit ağırlıklar",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Ölçek",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "8 bit tam sayılar",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Geri kurulan",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "4 bit tam sayılar",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Çözümler",
        "sub": "küçük gruplar · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ ölçek",
      "s-8": "yuvarla",
      "8-r": "× ölçek",
      "s-4": "yuvarla",
      "4-r": "× ölçek"
    },
    "steps": [
      {
        "title": "Bugün her ağırlık 16 bittir",
        "text": [
          "İşte 7B modeldeki 7 milyar ağırlıktan 4'ü. Her biri 16 bitte (2 bayt) saklanır, yani model 14 GB'tır.",
          "Ağırlık başına bit sayısı onun <b>duyarlığıdır</b> (precision). Daha az bit: daha küçük dosya ve token başına okunacak daha az bayt."
        ],
        "metrics": [
          {
            "label": "Ağırlık başına bit",
            "value": "16"
          },
          {
            "label": "Model boyutu",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Onları 8 bit seviyelere eşle",
        "text": [
          "8 bit 256 seviye verir; −127 ile 127 arasını kullanırız. En büyük ağırlık 127'ye düşecek şekilde bir <b>ölçek</b> seç: 0,98 ÷ 127 ≈ 0,0077.",
          "Her ağırlığı ölçeğe böl ve yuvarla: 16, −69, 127, −8. Bu tam sayıları ve tek ölçeği sakla."
        ],
        "metrics": [
          {
            "label": "Seviye",
            "value": "256"
          },
          {
            "label": "Ölçek",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Hesaplarken geri çarp",
        "text": [
          "Çalışma anında <b>dequantize</b> etmek için her tam sayıyı ölçekle çarp: 0,123; −0,532; 0,980; −0,062. Her hata 0,004'ün altındadır.",
          "Model artık 7 GB tutar ve neredeyse eskisiyle aynı cevapları verir."
        ],
        "metrics": [
          {
            "label": "Maks hata",
            "value": "< 0,004"
          },
          {
            "label": "Model boyutu",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "4 bite in",
        "text": [
          "<b>4 bit</b> yalnızca 16 seviyeye sahiptir (−8 ile 7 arası). Ölçek = 0,98 ÷ 7 = 0,14 ve satır 1, −4, 7, 0 olur.",
          "Geri kurulan: 0,14; −0,56; 0,98; 0. Hatalar 0,06'ya büyür ama model 3,5 GB olur ve genellikle çok az doğruluk kaybeder."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Seviye",
            "value": "16"
          },
          {
            "label": "Maks hata",
            "value": "0,06"
          },
          {
            "label": "Model boyutu",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, yuvarla",
          "× 0,14"
        ]
      },
      {
        "title": "Tek bir aykırı değer satırı bozar",
        "text": [
          "Şimdi üçüncü ağırlığın eski değerinin on katı, 9,8 olduğunu varsay. Gerçek modellerde böyle birkaç <b>aykırı değer</b> (outlier) vardır ve önemlidirler.",
          "Ölçek 9,8 ÷ 7 = 1,4'e fırlar; 0,12, −0,53 ve −0,06'nın hepsi 0'a yuvarlanır. Üç ağırlık resmen yok olmuştur."
        ],
        "takeaway": "Tek bir büyük ağırlık ölçeği belirler ve küçük ağırlıklar sıfıra yuvarlanır.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Ölçek",
            "value": "1,4"
          },
          {
            "label": "Kaybolan ağırlık",
            "value": "4'te 3"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Aykırı değerlerle başa çıkmak",
        "text": [
          "Çözümler: her küçük ağırlık grubuna (örneğin 128) kendi ölçeğini ver; böylece bir aykırı değer yalnızca kendi grubunu etkiler.",
          "<b>GPTQ</b> ve AWQ gibi yöntemler daha ileri gider: en önemli ağırlıkları korur ve yuvarlama hatalarını ilerledikçe düzeltirler. llama.cpp'nin 4 bit biçimleri grup başına ölçekle çalışır."
        ],
        "takeaway": "Yarı bit, yarı bellek, token başına yarı okuma süresi.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "128 ağırlıkta bir",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16 bit",
            "value": "14 GB"
          },
          {
            "label": "8 bit",
            "value": "7 GB"
          },
          {
            "label": "4 bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "grup ölçeği"
        ]
      }
    ],
    "quiz": [
      {
        "q": "13B bir model 16 bitte saklanıyor. Ağırlıkları 4 bitte yaklaşık ne kadar bellek gerektirir?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 milyar × 0,5 bayt = 6,5 GB. 16 bitte 26 GB, 8 bitte 13 GB olurdu."
      },
      {
        "q": "Bir ağırlık grubu 4 bite quantize ediliyor ve neredeyse hepsi 0 oluyor. En olası sebep nedir?",
        "options": [
          "Ağırlıklar zaten sıfırdı",
          "Çok büyük tek bir ağırlık ölçeği belirledi, küçük olanlar sıfıra yuvarlandı",
          "4 bit yalnızca sıfır ve bir saklayabilir"
        ],
        "why": "Ölçek en büyük mutlak değeri izler. Aykırı bir değer adımları o kadar kabalaştırır ki sıradan ağırlıklar kaybolur; daha küçük gruplar veya aykırı değer duyarlı yöntemler bunu çözer."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Küçük model taslak çıkarır, büyük kontrol eder",
    "summary": "Minik bir taslak model Ana'nın cevabından 4 token tahmin eder; 7B model 4'ünü de tek geçişte kontrol eder, 3'ünü tutar ve 4.'yü düzeltir: 16,8 ms yerine 5,4 ms'de 4 token.",
    "nodes": {
      "draft": {
        "label": "Taslak model",
        "sub": "0,5B · token başı 0,3 ms"
      },
      "big": {
        "label": "7B model",
        "sub": "14 GB · geçiş başı 4,2 ms"
      },
      "guess": {
        "label": "Taslak tahmin",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Kontrol",
        "sub": "tek geçiş, 4 konum"
      },
      "out": {
        "label": "Ana'nın cevabı",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "4'ü birden",
      "b-c": "karşılaştır",
      "c-o": "tut"
    },
    "steps": [
      {
        "title": "Token başına tek yavaş geçiş",
        "text": [
          "Ana'nın cevabını 7B model yazıyor. Her geçiş 14 GB ağırlığın tamamını okur ve tek bir token verir: yaklaşık 4,2 ms.",
          "Bu birbiri ardına gelen döngü <b>autoregressive decoding</b>'dir. Dört token 4 geçiş sürer: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Token başına",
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
        "title": "Minik bir model önden tahmin eder",
        "text": [
          "Burada 0,5B parametreli (1 GB) bir <b>taslak model</b> öne fırlar ve sonraki 4 token'ı tahmin eder: \" Paris\", \".\", \" It\", \" has\".",
          "Çok daha az zekidir ama 14 kat küçüktür: 4 tahmin yaklaşık 1,2 ms sürer."
        ],
        "metrics": [
          {
            "label": "Taslak süresi",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Büyük model 4'ünü de tek seferde kontrol eder",
        "text": [
          "7B model 4 tahmini tek bir geçişte okur ve her konumda kendisinin seçeceği token'ı hesaplar.",
          "Decode bellek sınırlı olduğundan 4 konumu kontrol etmek 1 token üretmekle neredeyse aynı 4,2 ms'ye mal olur. Bu <b>doğrulamadır</b>."
        ],
        "metrics": [
          {
            "label": "Büyük geçiş",
            "value": "1"
          },
          {
            "label": "Süre",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 token",
          "Paris . It is"
        ]
      },
      {
        "title": "İkisinin de hemfikir olduğunu tut",
        "text": [
          "Modeller \" Paris\", \".\" ve \" It\" üzerinde anlaşır. 4. konumda 7B model \" has\" değil \" is\" ister.",
          "<b>Kabul edilen ön eki</b> (3 token) tut, \" has\"i at ve 7B modelin kendi \" is\"ini ekle. O geçiş 4 token verdi."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Kabul edilen",
            "value": "4'te 3"
          },
          {
            "label": "Kazanılan token",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Aynı cevap, üç kat hızlı",
        "text": [
          "4 token 16,8 ms yerine 1,2 + 4,2 = 5,4 ms sürdü; yaklaşık 3× daha hızlı. Tutulan her token 7B modelin seçtiği olduğundan metin taslaksız halin aynısıdır (sampling ile aynı dağılım).",
          "Bu <b>speculative decoding</b>'dir. Taslak iyi tahmin ettiğinde karşılığını verir; yanlış tahminler yalnızca taslağın küçük maliyetini harcar."
        ],
        "takeaway": "Ucuza tahmin et, tek büyük geçişte doğrula, uyuşan ön eki tut.",
        "metrics": [
          {
            "label": "Önce",
            "value": "16,8 ms"
          },
          {
            "label": "Sonra",
            "value": "5,4 ms"
          },
          {
            "label": "Hızlanma",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "tahmin",
          "kontrol",
          "karşılaştır",
          "+4 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Taslak model neredeyse her seferinde daha ilk token'da yanılıyor. Ne olur?",
        "options": [
          "Taslak token'lar araya karıştığı için çıktı kötüleşir",
          "Çıktı aynı kalır ama çok az hızlanma olur ya da hiç olmaz",
          "Zaman kazanmak için büyük model atlanır"
        ],
        "why": "Yalnızca büyük modelin onayladığı token'lar tutulur, yani kalite asla değişmez. Az kabul edilen token'la her büyük geçiş yine yaklaşık bir token verir, artı taslağın maliyeti."
      },
      {
        "q": "7B model 4 taslak token'ı neden neredeyse 1 token üretme fiyatına kontrol edebilir?",
        "options": [
          "Kontrol ederken katmanlarının yarısını atlar",
          "Bir geçişi ağırlıkları okumak sınırlar ve tek bir okuma 4 konuma da hizmet eder",
          "Kontrolü taslak model yapar",
          "Kontrol ağırlıkların daha küçük bir kopyasını kullanır"
        ],
        "why": "Decode bellek sınırlıdır: 14 GB yüklemek baskındır. Bir kez yüklendiğinde 1 yerine 4 konum hesaplamak çok az süre ekler."
      }
    ]
  }
});
