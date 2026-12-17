// Türkçe: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Düşünme token'ları çalışma belleğidir",
    "summary": "Ana 17 × 24'ü sorar: bir çırpıda söylendiğinde model yanılır, adım adım yazıldığında 408'e ulaşır.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "çarpma sorar"
      },
      "model": {
        "label": "Sohbet modeli",
        "sub": "token başına 32 katman"
      },
      "direct": {
        "label": "Doğrudan cevap",
        "sub": "adım yazılmadan"
      },
      "pad": {
        "label": "Karalama defteri",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Son cevap",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "pat diye",
      "m-p": "yaz",
      "p-m": "geri oku",
      "m-f": "cevap"
    },
    "steps": [
      {
        "title": "Her token için aynı iş",
        "text": [
          "Ana sohbet modeline sorar: \"17 × 24 kaçtır?\" Model her seferinde tek bir token üretir.",
          "Her token tam olarak bir <b>forward pass</b> alır: token ister \"the\" ister zor bir işlemin parçası olsun, aynı 32 katman, aynı miktarda matematik."
        ],
        "metrics": [
          {
            "label": "Token başına katman",
            "value": "32"
          },
          {
            "label": "Soru",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Cevabı pat diye söylemek yanlış çıkar",
        "text": [
          "Hemen cevap vermesi istendiğinde model tüm çarpmayı cevabın ilk bir iki token'ının geçişleri içinde yapmak zorundadır.",
          "Bu <b>sabit bütçe</b> burada yetmez: doğru gibi görünen ama yanlış olan 418'i yazar."
        ],
        "subs": {
          "direct": "418 (yanlış)"
        },
        "metrics": [
          {
            "label": "Cevap",
            "value": "418"
          },
          {
            "label": "Doğru",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Bunun yerine adımları yaz",
        "text": [
          "Şimdi model önce işlemini yazar: \"17 × 20 = 340\". Bu yazılı akıl yürütmeye <b>düşünce zinciri</b> (chain of thought) denir.",
          "Her adım birkaç geçişte doğru yapılabilecek kadar küçüktür ve yazılan her token bir forward pass daha satın alır."
        ],
        "metrics": [
          {
            "label": "Adım 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Yazılan token'lar geri okunur",
        "text": [
          "Her yeni token önceki tüm token'lara bakar; böylece model \"17 × 4 = 68\"i hesaplarken \"340\" elinin altında kalır.",
          "Yazdığı metin <b>çalışma belleği</b> işlevi görür: ara sonuçlar tek bir geçişe sıkıştırılmak yerine sayfada tutulur."
        ],
        "takeaway": "Model ne yazarsa bir sonraki token'da onu tekrar okuyabilir.",
        "subs": {
          "pad": "340 ve 68"
        },
        "metrics": [
          {
            "label": "Adım 1",
            "value": "340"
          },
          {
            "label": "Adım 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Daha çok token, daha çok işlem, doğru cevap",
        "text": [
          "Tutulan iki sonucu toplamak, 340 + 68, 408 verir. Doğru.",
          "Bu ekstra <b>düşünme token'ları</b> zaman harcar ama modelin zor bir soruda daha fazla işlem harcamasını ve ara sonuçlarını tutmasını sağlar."
        ],
        "takeaway": "Düşünme token'ları zamanı işlem ve bellekle takas eder.",
        "metrics": [
          {
            "label": "Doğrudan",
            "value": "418 ✗"
          },
          {
            "label": "Yazarak",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir model \"38 × 46 kaçtır?\" sorusuna yalnızca sayıyı söylemesi istendiğinde yanlış, işlemini göstermesine izin verildiğinde doğru cevap veriyor. Neden?",
        "options": [
          "İşlem göstermek her token'ın forward pass'ini büyütür",
          "Yazılan her adım yeni forward pass'ler ekler ve ara sonuçları geri okuduğu metinde tutar",
          "İşlem göstermek yerleşik bir hesap makinesini açar",
          "Sadece sayılı cevap daha küçük bir model kullanır"
        ],
        "why": "Token başına işlem sabittir. Daha çok token daha çok geçiş demektir ve yazılan adımlar bağlamda çalışma belleği olarak kalır."
      }
    ]
  },
  "test-time-compute": {
    "title": "Cevap anında daha fazla harca",
    "summary": "Aynı model daha fazla düşünme token'ı veya daha fazla deneme alır: zor bir problem %20'den %78 doğruya çıkar, kolay bir soru olduğu yerde kalır ve fatura büyür.",
    "nodes": {
      "easy": {
        "label": "Kolay soru",
        "sub": "Fransa'nın başkenti?",
        "tag": "Ana sorar"
      },
      "hard": {
        "label": "Zor soru",
        "sub": "olimpiyat geometrisi",
        "tag": "Ana sorar"
      },
      "model": {
        "label": "Aynı model",
        "sub": "0 token düşünür"
      },
      "vote": {
        "label": "Çoğunluk oyu",
        "sub": "en sık cevap"
      },
      "eacc": {
        "label": "Kolay: doğru",
        "sub": "%95 oranında"
      },
      "hacc": {
        "label": "Zor: doğru",
        "sub": "%20 oranında"
      },
      "rule": {
        "label": "Değdiği yerde harca",
        "sub": "kolay: hemen · zor: düşün"
      }
    },
    "edges": {
      "m-e": "cevap",
      "m-h": "cevap"
    },
    "steps": [
      {
        "title": "İki soru, düşünme yok",
        "text": [
          "Ana tek bir modele iki soru sorar ve hemen cevaplamasına izin verir. Kolay soruda %95, zor bir geometri probleminde %20 doğru bilir.",
          "Önceden kaç token düşünebileceği onun <b>düşünme bütçesidir</b>. Burada sıfır. (Bu dersteki tüm eğri sayıları örnektir.)"
        ],
        "metrics": [
          {
            "label": "Düşünme token'ı",
            "value": "0"
          },
          {
            "label": "Zor doğru",
            "value": "%20"
          }
        ],
        "flows": [
          "kolay",
          "zor",
          "Paris",
          "tahmin"
        ]
      },
      {
        "title": "Önce 1.000 token düşün",
        "text": [
          "Şimdi her cevaptan önce 1.000 düşünme token'ı gelebilir. Zor soru %45'e fırlar; kolay soru neredeyse kımıldamaz, %95'ten %96'ya.",
          "Eğitimde değil cevap verirken harcanan işleme <b>test-time compute</b> denir."
        ],
        "subs": {
          "model": "1.000 token düşünür",
          "eacc": "%96 oranında",
          "hacc": "%45 oranında"
        },
        "metrics": [
          {
            "label": "Düşünme token'ı",
            "value": "1.000"
          },
          {
            "label": "Zor doğru",
            "value": "%45"
          },
          {
            "label": "Bekleme",
            "value": "≈ 4 sn"
          }
        ],
        "flows": [
          "zor",
          "1.000 token"
        ]
      },
      {
        "title": "On kat fazla, daha küçük kazanç",
        "text": [
          "10.000 token'da zor soru %70'e ulaşır. On kat token 25 puan daha getirdi; ilk 1.000 de 25 puan getirmişti.",
          "Bu düzleşen eğri <b>azalan verimlerdir</b>. En iyi ihtimalle 240 token/sn hızda Ana artık en az 42 saniye bekler."
        ],
        "subs": {
          "model": "10.000 token düşünür",
          "hacc": "%70 oranında"
        },
        "metrics": [
          {
            "label": "Düşünme token'ı",
            "value": "10.000"
          },
          {
            "label": "Zor doğru",
            "value": "%70"
          },
          {
            "label": "Bekleme",
            "value": "≈ 42 sn"
          }
        ],
        "flows": [
          "zor",
          "10.000 token"
        ]
      },
      {
        "title": "Ya da 8 kez sor ve oyla",
        "text": [
          "Harcamanın bir başka yolu: 8 cevap örnekle ve en sık geleni tut. Yanlış cevaplar dağılır; doğrular birbirine yakınsar.",
          "Bu <b>çoğunluk oylaması</b> zor soruyu %78'e çıkarır; her biri 10.000 token'lık 8 örnekle, yani 8 kat token."
        ],
        "subs": {
          "hacc": "%78 oranında"
        },
        "metrics": [
          {
            "label": "Örnek",
            "value": "8"
          },
          {
            "label": "Zor doğru",
            "value": "%78"
          },
          {
            "label": "Token",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 cevap",
          "8'de 5 hemfikir"
        ]
      },
      {
        "title": "Değdiği yerde harca",
        "text": [
          "Fransa'nın başkenti için 10.000 token düşünmek çok daha yüksek maliyetle hâlâ %96 verir.",
          "Bu yüzden akıl yürütme modelleri <b>uyarlanabilir bütçe</b> kullanır: kolay soruları hemen cevapla, yalnızca zor olanlarda uzun düşün. Birçok API efor düzeyini seçmene izin verir."
        ],
        "takeaway": "Daha fazla düşünmek zor problemlere yarar, zaman ve para harcar, kolay sorularda hiçbir şey değiştirmez.",
        "subs": {
          "model": "soru başına bütçe",
          "eacc": "%95, düşünmeden"
        },
        "metrics": [
          {
            "label": "Kolay, 0 token",
            "value": "%95"
          },
          {
            "label": "Kolay, 10.000",
            "value": "%96"
          }
        ],
        "flows": [
          "kolay",
          "Paris, hemen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir destek botu \"Çalışma saatleriniz nedir?\" sorusunu akıl yürütme eforu en üstteyken cevaplıyor. Ne değişir?",
        "options": [
          "Cevaplar çok daha doğru olur",
          "Çok az doğruluk kazancı, ama daha yavaş ve daha pahalı cevaplar",
          "Model bir dahaki sefer için saatleri daha iyi öğrenir",
          "Hiçbir şey: düşünme token'ları ücretsizdir"
        ],
        "why": "Test-time compute zor problemlerde karşılığını verir. Kolay bir arama zaten doğrudur; ekstra düşünme yalnızca gecikme ve token maliyeti ekler."
      },
      {
        "q": "Zor bir matematik probleminde 8 örneklenmiş cevaptan en sık olanı seçmek neden tek bir örneği almaktan iyidir?",
        "options": [
          "8 örneğin ortalaması alınıp daha iyi bir sayı bulunur",
          "Yanlış cevaplar birbirinden ayrılma eğilimindeyken doğrular aynı sonuçta birleşir",
          "8 kez örneklemek modeli yeniden eğitir"
        ],
        "why": "Hatalar birçok yanlış cevaba dağılır; doğru akıl yürütme yolları aynı sonuca ulaşır, bu yüzden oylama doğruyu öne çıkarır."
      }
    ]
  }
});
