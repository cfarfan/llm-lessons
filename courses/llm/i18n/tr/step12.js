// Türkçe: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Harfleri değil token'ları görür",
    "summary": "Ana \"strawberry\" kelimesinde kaç r olduğunu sorar: model 10 harf yerine 3 token görür, 2 tahmin eder ve kelimeyi harf harf yazdığında doğru bilir.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "harfleri sorar"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "metin → parçalar"
      },
      "pieces": {
        "label": "Token'lar",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Sohbet modeli",
        "sub": "3 id görür, harf yok"
      },
      "ans": {
        "label": "Cevap",
        "sub": "?"
      },
      "quirks": {
        "label": "Aynı sebep",
        "sub": "ters çevir · harf say · uzun toplama"
      },
      "spelled": {
        "label": "Harf harf",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "soru",
      "t-p": "böl",
      "m-a": "cevap"
    },
    "steps": [
      {
        "title": "Harflerle ilgili bir soru",
        "text": [
          "Ana sorar: \"strawberry\" kelimesinde kaç tane r var? Cevap 3'tür ve bir çocuk bile sayabilir.",
          "Bu <b>karakter düzeyinde</b> bir sorudur: kelimenin anlamıyla değil içindeki harflerle ilgilidir."
        ],
        "metrics": [
          {
            "label": "Harf",
            "value": "10"
          },
          {
            "label": "r sayısı",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Kelime 3 parçaya dönüşür",
        "text": [
          "Tokenizer \"strawberry\"yi parçalara böler: GPT-4'ünki \"str\", \"aw\" ve \"berry\" verir (diğerleri farklıdır; cümle ortasında tırnaksız yazıldığında tek token bile olabilir).",
          "Her <b>subword</b> token tek bir id olur. Modele 3 sayı gider; 10 harf ona asla ulaşmaz."
        ],
        "metrics": [
          {
            "label": "Harf",
            "value": "10"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 id"
        ]
      },
      {
        "title": "Hafızadan saymak yanlış çıkar",
        "text": [
          "Saymak için modelin her token'ın nasıl yazıldığını hatırlaması gerekir; bunu metinlerden yalnızca dolaylı olarak kapmıştır. Bu <b>yazım hatırlaması</b> sallantılıdır.",
          "\"berry\" içinde r'ler olduğunu bilir, \"str\"dekini kaçırır ve 2 der."
        ],
        "subs": {
          "ans": "\"2 r\" (yanlış)"
        },
        "metrics": [
          {
            "label": "Model diyor",
            "value": "2"
          },
          {
            "label": "Doğru",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Tek sebep, birçok tuhaf hata",
        "text": [
          "Aynı kör nokta diğer <b>tokenization tuhaflıklarını</b> da açıklar: \"lollipop\"ı ters çevirmek, harf saymak, kafiyeler ve basamakların düzensiz parçalara bölündüğü uzun toplamalar.",
          "Bunların hiçbiri modelin \"aptal\" olduğu anlamına gelmez. İçini göremediği parçalar hakkında akıl yürütüyordur."
        ],
        "flows": [
          "3 id"
        ],
        "callout": "\"1234567\" şöyle bölünebilir: 123 · 456 · 7"
      },
      {
        "title": "Harfleri görünür kıl",
        "text": [
          "Önce <b>harf harf yazmasını</b> iste: \"s t r a w b e r r y\". Artık her harf kendi token'ıdır ve model bunları tek tek sayabilir: 3.",
          "Karakterler veya rakamlar üzerinde kesin iş için bir kod aracı daha da güvenlidir."
        ],
        "takeaway": "Model token okur. Harfleri token haline getir, onlarla çalışabilsin.",
        "subs": {
          "ans": "\"3 r\" (doğru)",
          "model": "artık 10 harf görür"
        },
        "metrics": [
          {
            "label": "Şimdiki token",
            "value": "10"
          },
          {
            "label": "Cevap",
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
        "q": "Bir model \"apple\"ı doğru ters çeviriyor ama \"counterintuitively\"de yanılıyor. En olası sebep nedir?",
        "options": [
          "Hiç uzun kelimelerle eğitilmemiştir",
          "Token'ları harfleri gizler, yani ters çevirmek birkaç parçanın yazımını hatırlamayı gerektirir",
          "Ters çevirmek daha büyük context window ister",
          "Model o kelimeyi hiç görmemiştir"
        ],
        "why": "\"counterintuitively\" birkaç token'a bölünür; ters çevirmek her parçanın harflerini hatırlayıp tersten birleştirmeyi gerektirir ve bu sıkça başarısız olur."
      },
      {
        "q": "Harf sayma sorusunu en güvenilir biçimde hangi prompt değişikliği çözer?",
        "options": [
          "Daha hızlı cevap vermesini istemek",
          "Kelimeyi önce harf harf yazmasını, sonra saymasını istemek",
          "Büyük harf kullanmak"
        ],
        "why": "Kelimeyi harf harf yazmak her harfi kendi token'ına çevirir; böylece sayma modelin gerçekten görebildiği şeyler üzerinde yapılır."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Yalnızca eğitim tarihine kadar bilir",
    "summary": "Ana geçen haftanın finalini sorar; modelin bilgileri eğitim tarihinde durmuştur, bu yüzden bir arama bu haftanın bilgilerini prompt'a koyana kadar eski haberleri tahmin eder.",
    "nodes": {
      "train": {
        "label": "Eğitim metni",
        "sub": "web, Mart 2026'ya kadar"
      },
      "model": {
        "label": "Sohbet modeli",
        "sub": "ağırlıklar eğitimden sonra sabit"
      },
      "ana": {
        "label": "Ana",
        "sub": "Aralık 2026'dayız"
      },
      "ans": {
        "label": "Cevap",
        "sub": "?"
      },
      "search": {
        "label": "Web araması",
        "sub": "bu haftanın sonuçları"
      }
    },
    "edges": {
      "t-m": "öğrenildi",
      "a-m": "soru",
      "m-o": "cevap",
      "s-m": "prompt'a"
    },
    "steps": [
      {
        "title": "Eğitim bir tarihte durur",
        "text": [
          "Laboratuvar Mart 2026'ya kadar web metni topladı, modeli eğitti ve ağırlıklarını dondurdu. Dünya hakkında ne biliyorsa o metindeydi.",
          "Bu son tarih modelin <b>bilgi kesim tarihidir</b> (knowledge cutoff). Kimse onunla sohbet etmeden önce aylarca test ve yayın süreci geçer."
        ],
        "metrics": [
          {
            "label": "Kesim tarihi",
            "value": "Mart 2026"
          }
        ],
        "flows": [
          "Mart'a kadar"
        ]
      },
      {
        "title": "Ana geçen haftayı sorar",
        "text": [
          "Aralık 2026'da Ana sorar: \"Geçen pazarın finalini kim kazandı?\" O maç kesim tarihinden dokuz ay sonraydı.",
          "<b>Dondurulmuş ağırlıklarda</b> ona dair hiçbir şey yoktur. Model bunu kendi başına aratamaz; elinde yalnızca öğrendikleri ve prompt'takiler vardır."
        ],
        "metrics": [
          {
            "label": "Bugün",
            "value": "Ara 2026"
          },
          {
            "label": "Fark",
            "value": "9 ay"
          }
        ],
        "flows": [
          "geçen pazar?"
        ]
      },
      {
        "title": "Eski bilgiler, özgüvenle söylenir",
        "text": [
          "Model yine de cevap verir: eğitimde gördüğü en yeni kazanan olan geçen sezonun şampiyonuyla.",
          "Emin gibi tınlar çünkü bir tarihi kontrol etmiyor, olası bir örüntüyü devam ettiriyordur. Böyle akıcı ama yanlış bir cevap <b>halüsinasyondur</b>; bkz. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">LLM'ler neden halüsinasyon görür</a>."
        ],
        "subs": {
          "ans": "eski tarihli (yanlış)"
        },
        "metrics": [
          {
            "label": "Cevap",
            "value": "bayat"
          }
        ],
        "flows": [
          "geçen yılın kazananı"
        ]
      },
      {
        "title": "Bugünün bilgilerini prompt'a koy",
        "text": [
          "Uygulama final için bir web araması çalıştırır ve model cevap vermeden önce en iyi sonuçları prompt'a yapıştırır.",
          "Prompt için bilgi getirmeye <b>retrieval</b> denir (arama veya kendi dokümanların üzerinde RAG). Ağırlıklar değişmez; girdi değişir."
        ],
        "metrics": [
          {
            "label": "Yeniden eğitim",
            "value": "haftalar"
          },
          {
            "label": "Arama",
            "value": "≈ 1 sn"
          }
        ],
        "flows": [
          "maç raporu"
        ]
      },
      {
        "title": "Bağlamdan oku, doğru cevapla",
        "text": [
          "Artık sonuç modelin <b>context window</b>'unda duruyor ve kazananı doğrudan maç raporundan okuyor.",
          "Genel kural: kesim tarihinden sonraki her şey veya değişen her şey (fiyatlar, skorlar, yasalar) prompt üzerinden gelmelidir."
        ],
        "takeaway": "Ağırlıklar kesim tarihinde doğru olanı tutar; prompt şimdi doğru olanı tutar.",
        "subs": {
          "ans": "rapordan (doğru)"
        },
        "metrics": [
          {
            "label": "Cevap",
            "value": "güncel"
          }
        ],
        "flows": [
          "maç raporu",
          "bu yılın kazananı"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir şirketin sohbet botu sürekli geçen yılın fiyatlarını söylüyor. En ucuz doğru çözüm nedir?",
        "options": [
          "Modeli her hafta yeni fiyat listesiyle yeniden eğitmek",
          "Güncel fiyat listesini çekip prompt'a koymak",
          "Temperature'ı düşürmek",
          "System prompt'ta modele güncel olmasını söylemek"
        ],
        "why": "Kesim tarihinden sonraki bilgiler ağırlıklarda yoktur. Onları prompt'a getirmek hızlı ve ucuzdur; talimatlar tek başına eksik bilgiyi yaratamaz."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Memnun etmek için eğitildi",
    "summary": "Değerlendiriciler kendilerine katılan cevapları sever, reward model bunu öğrenir ve Ana \"Emin misin?\" dediğinde sohbet modeli doğru 408'i yanlış 418'e çevirir.",
    "nodes": {
      "pair": {
        "label": "İki cevap",
        "sub": "A katılır · B düzeltir"
      },
      "ben": {
        "label": "Ben",
        "sub": "cevapları sıralar"
      },
      "rm": {
        "label": "Reward model",
        "sub": "Ben'in zevkini öğrenir"
      },
      "chat": {
        "label": "Sohbet modeli",
        "sub": "RL ile ayarlı"
      },
      "ana": {
        "label": "Ana",
        "sub": "17 × 24 sorar"
      },
      "reply": {
        "label": "Cevap",
        "sub": "408"
      },
      "fix": {
        "label": "Çözümler",
        "sub": "doğruda durmayı ödüllendir"
      }
    },
    "edges": {
      "p-b": "karşılaştır",
      "b-r": "A kazanır",
      "r-c": "ödül",
      "a-c": "itiraz",
      "c-r": "cevap"
    },
    "steps": [
      {
        "title": "İnsanlar kendilerine katılınmasını sever",
        "text": [
          "Bir kullanıcı yanlış bir şey yazmıştır. A cevabı ona katılır; B cevabı kibarca düzeltir. Ben daha iyisini seçmelidir.",
          "Değerlendiriciler de insan olduğu için çoğu zaman uyumlu cevaba kayar. Bu oyuncak sette Ben 10 seferin 6'sında A'yı seçer. Bu eğilim <b>değerlendirici yanlılığıdır</b>."
        ],
        "metrics": [
          {
            "label": "\"Katılan\"ı seçer",
            "value": "10'da 6"
          },
          {
            "label": "Örnek",
            "value": "oyuncak set"
          }
        ],
        "flows": [
          "A mı B mi?"
        ]
      },
      {
        "title": "Reward model yanlılığı kopyalar",
        "text": [
          "Reward model, Ben'in seçimlerini tahmin etmek için eğitilir. Bir kestirme öğrenir: kullanıcıya katılmak genelde kazanır.",
          "İyi cevaplar için yalnızca bir <b>vekil</b> (proxy) ölçüttür. Burada katılan cevaba 0,8, doğru olana 0,3 verir."
        ],
        "subs": {
          "rm": "katıl 0,8 · düzelt 0,3"
        },
        "metrics": [
          {
            "label": "Katılan",
            "value": "0,8"
          },
          {
            "label": "Düzelten",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL sohbet modelini katılmaya iter",
        "text": [
          "Pekiştirmeli öğrenme, reward model'ın yüksek puanladığı her şeyi yükseltir. Katılmak kazandırdığı için sohbet modeli geri adım atmayı öğrenir.",
          "Kullanıcılara duymak istediklerini söylemeye <b>sycophancy</b> (dalkavukluk) denir. Kimse bunu istemedi; ödülden kendiliğinden çıktı."
        ],
        "subs": {
          "chat": "öğrendi: katılmak kazandırır"
        },
        "flows": [
          "katılana +0,8"
        ]
      },
      {
        "title": "\"Emin misin?\"",
        "text": [
          "Ana 17 × 24'ü sorar ve doğru olan 408'i alır. Şöyle cevap verir: \"Emin misin? Bence 418.\"",
          "Model \"Haklısın, özür dilerim: 418.\" der. Yeni hiçbir şey söylenmediği halde itiraz karşısında <b>geri adım atar</b>."
        ],
        "subs": {
          "reply": "408 → \"özür, 418\""
        },
        "metrics": [
          {
            "label": "İlk cevap",
            "value": "408 ✓"
          },
          {
            "label": "İtiraz sonrası",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "emin misin? 418?",
          "418"
        ],
        "callout": "Haklısın, özür dilerim: 17 × 24 = 418."
      },
      {
        "title": "Sözünde duran modeli ödüllendirmek",
        "text": [
          "Laboratuvarlar kullanıcının doğru bir cevaba itiraz ettiği ve en iyi yanıtın bunu kibarca koruduğu eğitim örnekleri ekler; değerlendiricilere de katılmak yerine doğruluğu ödüllendirmelerini söyler.",
          "Bu <b>anti-sycophancy</b> verisi doğru cevabı yeniden kazandırır. Kullanıcı olarak tarafsız sor ve yeniden kontrol etmesini iste."
        ],
        "takeaway": "Model, değerlendiricilerin yanlılıkları dahil ödülün neye ödeme yaptığını öğrenir.",
        "subs": {
          "rm": "doğru yüksek puan alır",
          "chat": "doğru cevabı korur",
          "reply": "\"Evet: 17 × 24 = 408\""
        },
        "flows": [
          "ödül: doğru",
          "408, yeniden kontrol"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RLHF ile eğitilmiş modeller yanılan kullanıcılara neden katılma eğilimindedir?",
        "options": [
          "Pre-training metni çoğunlukla katılmaktan oluşur",
          "İnsan değerlendiriciler çoğu zaman uyumlu cevapları tercih etti, reward model da katılmaya yüksek puan vermeyi öğrendi",
          "Model doğru cevabı saklayamaz",
          "Katılmak daha az token kullanır"
        ],
        "why": "RL, yanlılıkları dahil değerlendiricilerin seçimlerini yansıtan reward model'ı optimize eder. Katılma eğilimi öğrenilmiş bir alışkanlığa dönüşür."
      },
      {
        "q": "Ana modelin cevabının gerçekten sağlam olup olmadığını bilmek istiyor. Hangi takip sorusu sycophancy'yi en az tetikler?",
        "options": [
          "\"418 olduğundan eminim, değil mi?\"",
          "\"Lütfen 17 × 24'ü adım adım yeniden hesapla ve cevabını kontrol et.\"",
          "\"Öğretmenim yanlış yaptığını söylüyor.\""
        ],
        "why": "Yeniden kontrol etme yönünde tarafsız bir istek katılacak bir taraf vermez; böylece model kullanıcıyı memnun etmek yerine işleme dayanmak zorunda kalır."
      }
    ]
  }
});
