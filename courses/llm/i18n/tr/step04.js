// Türkçe: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Residual stream",
    "summary": "\" France\" token'ını 7B bir modelde yukarı doğru takip et: 4.096 sayılık vektörü, 32 bloğun okuyup üzerine eklediği, asla değiştirmediği akan bir akıştır.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2 id 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 sayı"
      },
      "attn": {
        "label": "Attention",
        "sub": "önceki token'lara bakar"
      },
      "mlp": {
        "label": "MLP",
        "sub": "token başına ağ"
      },
      "top": {
        "label": "Yığının tepesi",
        "sub": "blok 32 sonrası"
      },
      "rule": {
        "label": "Her blok",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "oku",
      "a-s": "ekle"
    },
    "groups": {
      "blk": "bir blok (×32 tekrarlanır)"
    },
    "steps": [
      {
        "title": "Token başına tek vektör",
        "text": [
          "Ana \"The capital of France is\" yazdı. \" France\" token'ı (GPT-2 id 4881) 4.096 sayılık bir vektöre dönüşür.",
          "Bu vektör token'ın <b>residual stream</b>'idir: modelin 32 bloğunun tamamından yukarı çıkan tek bir çalışan kopya."
        ],
        "metrics": [
          {
            "label": "Token başına sayı",
            "value": "4.096"
          },
          {
            "label": "Blok",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention akışı okur",
        "text": [
          "Bir bloğun ilk parçası olan attention akışı <b>okur</b>. Diğer token'lara bakar ve \" France\"ın \" capital of\"tan sonra geldiğini fark eder.",
          "Okumak akışı değiştirmez: attention kendi kopyası üzerinde çalışır."
        ],
        "flows": [
          "kopya"
        ]
      },
      {
        "title": "...ve sonucunu geri ekler",
        "text": [
          "Attention'ın yine 4.096 sayılık çıktısı, sayı sayı akışa eklenir. Eski vektör korunur; bağlam üzerine bindirilir.",
          "Bu geri eklemeye <b>residual connection</b> denir."
        ],
        "subs": {
          "stream": "\" France\" + bağlam"
        },
        "flows": [
          "+ bağlam"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "MLP de aynısını yapar",
        "text": [
          "Bloğun ikinci parçası olan <b>MLP</b> de akışı okur ve kendi sonucunu ekler. Sonraki ders ne eklediğini gösterir: depolanmış bilgiler.",
          "Bir blok budur: iki okuma, iki toplama."
        ],
        "subs": {
          "stream": "+ bağlam + bilgiler"
        },
        "metrics": [
          {
            "label": "Blok başına toplama",
            "value": "2"
          }
        ],
        "flows": [
          "kopya",
          "+ bilgiler"
        ]
      },
      {
        "title": "32 blok, tek akış",
        "text": [
          "Aynı yapı, her bloğun kendi ağırlıklarıyla 32 kez tekrarlanır. Tepeye gelindiğinde tek akışa 64 sonuç (32 attention + 32 MLP) eklenmiş olur.",
          "Her <b>blok</b> düzenler; hiçbiri baştan başlamaz."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "32"
          },
          {
            "label": "Toplama",
            "value": "64"
          }
        ],
        "flows": [
          "blok 32 bitti"
        ]
      },
      {
        "title": "Değiştirmek yerine neden ekle",
        "text": [
          "Bir bloğun söyleyecek yararlı bir şeyi yoksa neredeyse sıfır ekler ve akış değişmeden geçer. Token'ın kendisi asla kaybolmaz.",
          "Eğitimde hata sinyali de bu <b>kestirmeden</b> dümdüz aşağı akar; 32 blokluk bir yığını eğitilebilir yapan şey budur."
        ],
        "takeaway": "Her alt katman akışı okur ve ona ekler. Hiçbir şey üzerine yazmaz.",
        "flows": [
          "\" France\"",
          "hâlâ orada"
        ]
      }
    ],
    "quiz": [
      {
        "q": "32 bloklu bir modelde blok 12'nin MLP çıktısını tamamen sıfır yapıyorsun. Blok 13'e ne girer?",
        "options": [
          "Tamamen sıfırlardan oluşan bir vektör; modelin kalanı hiçbir şey almaz",
          "Blok 12'nin attention'ından sonraki akış; sadece MLP'nin eklemesi eksiktir",
          "Blok 1–12 hiç çalışmamış gibi orijinal token embedding'i",
          "Hiçbir şey: model bu çıktı olmadan çalışamaz"
        ],
        "why": "MLP'nin sonucu akışa eklenir. Sıfır eklemek akışı olduğu gibi bırakır, yani önceki blokların yazdığı her şey hâlâ oradadır."
      },
      {
        "q": "Her blok akışı değiştirmek yerine neden ona ekleme yapar?",
        "options": [
          "Daha az GPU belleği kullanmak için",
          "Attention'ın gelecekteki token'ları görebilmesi için",
          "Önceki bilgilerin korunması ve eğitim sinyalinin derin bir yığından dümdüz aşağı akabilmesi için"
        ],
        "why": "Geri ekleme alttan üste doğrudan bir yol tutar: yukarı çıkarken bilgi korunur, aşağı inerken gradient'ler geçer."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "MLP: bilgilerin yaşadığı yer",
    "summary": "Attention \" France\"a \"capital of\"tan sonra geldiğini söyler; ardından MLP bu tek token üzerinde çalışır, örüntüyü yakalar ve akışa bir \"Paris\" yönü ekler.",
    "nodes": {
      "in": {
        "label": "Gelen akış",
        "sub": "\" France\" + bağlam"
      },
      "up": {
        "label": "Dedektörler",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Geri yaz",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Çıkan akış",
        "sub": "aynı 4.096 sayı"
      },
      "pred": {
        "label": "Sonraki token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "korunur",
      "o-p": "sonraki bloklar"
    },
    "steps": [
      {
        "title": "Bağlam geldi, bilgi henüz yok",
        "text": [
          "Akan prompt'ta attention, \" France\" token'ına \"The capital of\"tan sonra geldiğini çoktan söyledi. Akış artık <em>hangi</em> sorunun sorulduğunu biliyor.",
          "Ama cevabı henüz tutmuyor. Sırada her token üzerinde tek başına çalışan bloğun <b>MLP</b>'si var."
        ],
        "metrics": [
          {
            "label": "Akış boyutu",
            "value": "4.096"
          }
        ],
        "callout": "bilir: \" France\", \"The capital of\"tan sonra gelir"
      },
      {
        "title": "Genişlet: 11.008 dedektör",
        "text": [
          "MLP önce 4.096 sayıyı onları 11.008'e genişleten bir matrisle çarpar. Bu sayıların her biri bir <b>dedektördür</b>: akışın öğrenilmiş bir örüntüye ne kadar uyduğunu puanlar."
        ],
        "subs": {
          "up": "11.008 örüntü skoru"
        },
        "metrics": [
          {
            "label": "Girdi",
            "value": "4.096"
          },
          {
            "label": "Dedektör",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 girdi"
        ]
      },
      {
        "title": "Çoğu sessiz kalır, birkaçı ateşlenir",
        "text": [
          "Bir <b>aktivasyon</b> (ReLU gibi bir bükme) zayıf skorları susturur. Bu bağlamdaki \" France\" için birkaç dedektör güçlü ateşlenir; örneğin \"capital of + France\"a ayarlı olan.",
          "Kalanlar sıfıra yakın durur, yani hiçbir şey eklemez."
        ],
        "subs": {
          "up": "birkaçı ateşlenir, çoğu ≈ 0"
        },
        "callout": "ateşlenir: \"capital of\" + \"France\""
      },
      {
        "title": "Geri yaz: bir \"Paris\" yönü ekle",
        "text": [
          "İkinci bir matris 11.008'i tekrar 4.096'ya daraltır. Ateşlenen her dedektör akışa kendi yönünü ekler; bu da \"Paris\" anlamına gelen bir yön ekler.",
          "Girdi residual yolda <b>korunur</b>; MLP yalnızca ekleme yapar."
        ],
        "subs": {
          "out": "+ \"Paris\" yönü"
        },
        "flows": [
          "ateşlendi",
          "+ \"Paris\"",
          "girdi"
        ]
      },
      {
        "title": "Dev bir arama tablosu",
        "text": [
          "Bunu bir <b>key-value belleği</b> gibi oku: her dedektör bir key (örüntü), geri yazma yönü ise value'dur. Llama'nın kapılı MLP'sinde (SwiGLU) 4.096 × 11.008'lik 3 matris vardır: blok başına 135 milyon ağırlık, 32 blokta 4,3 milyar.",
          "Bu, tüm modelin yaklaşık üçte ikisidir."
        ],
        "subs": {
          "up": "key'ler: 11.008 örüntü",
          "down": "value'lar: ne ekleneceği"
        },
        "metrics": [
          {
            "label": "Blok başı MLP ağırlığı",
            "value": "135 M"
          },
          {
            "label": "32 bloğun tamamı",
            "value": "~7 B'nin 4,3 B'si"
          }
        ]
      },
      {
        "title": "Sonraki bloklar bilgiyi kullanır",
        "text": [
          "Daha yukarılarda attention \"Paris\" sinyalini son token olan \" is\"e kopyalar. En üstte model 0,92 olasılıkla \" Paris\" tahmin eder.",
          "Attention bilgiyi <b>token'lar arasında</b> taşır; MLP tek bir token'ın içine bilgi ekler."
        ],
        "takeaway": "Attention bağlam toplar; MLP bildiğine bakar ve onu ekler.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Araştırmacılar modeli Eyfel Kulesi'nin Roma'da olduğuna inanacak şekilde değiştirmek istiyor. İlk nereye bakmalılar?",
        "options": [
          "Tokenizer'ın kelime dağarcığına",
          "Bilginin hatırlandığı bloklardaki MLP ağırlıklarına",
          "Causal mask'a",
          "Son softmax'a"
        ],
        "why": "Bu tür bilgiler çoğunlukla MLP ağırlıklarında key-value örüntüleri olarak saklanır; ROME gibi düzenleme yöntemleri tek bir bilgiyi yeniden yazmak için birkaç MLP ağırlığını değiştirir."
      },
      {
        "q": "MLP, attention'ın yapamadığı neyi yapar?",
        "options": [
          "Önceki token'lara bakmak",
          "Diğer token'lara bakmadan tek bir token'ın vektörüne depolanmış bilgi eklemek",
          "Sonraki token'ı seçmek"
        ],
        "why": "Token'ları karıştıran tek parça attention'dır. MLP her token üzerinde ayrı çalışır ve ağırlıklarının ezberlediklerini ekler."
      }
    ]
  },
  "layer-norm": {
    "title": "Sayıları aralıkta tutmak",
    "summary": "Küçük büyümeler 32 katman boyunca bileşik artar ve fp16 sayıları taşar; her alt katmandan önceki normalizasyon okunanı boyut 1'e ölçekler.",
    "nodes": {
      "vin": {
        "label": "Akış vektörü",
        "sub": "boyut 1"
      },
      "stack": {
        "label": "32 katman",
        "sub": "norm yok: her biri ×3"
      },
      "boom": {
        "label": "Tepedeki boyut",
        "sub": "katman 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "boyuta böl"
      },
      "sub": {
        "label": "Attention veya MLP",
        "sub": "boyut 1 girdi"
      }
    },
    "edges": {
      "v-s": "norm yok",
      "n-u": "boyut 1"
    },
    "steps": [
      {
        "title": "Her katman ölçeği değiştirebilir",
        "text": [
          "Bir vektörü <b>boyutuyla</b> ölç: sayılarının karekök ortalama karesi (RMS). Bir token'ın vektörü yığına boyut 1 ile girer.",
          "Şimdi her katmanın onu tesadüfen 3 kat büyüttüğünü varsay. Küçük görünür ama katlanarak artar."
        ],
        "metrics": [
          {
            "label": "Başlangıç boyutu",
            "value": "1"
          },
          {
            "label": "Katman başına",
            "value": "×3"
          }
        ],
        "flows": [
          "boyut 1"
        ]
      },
      {
        "title": "Katlanan büyüme patlar",
        "text": [
          "10 katman sonra boyut 3¹⁰ = 59.049 olur. 11 katman sonra 177.147'ye çıkar; bu da fp16'nın (yarı duyarlık) tutabileceği en büyük sayı olan 65.504'ü aşar.",
          "Değerler sonsuza gider ve eğitim kırılır. Buna <b>patlayan</b> aktivasyon denir."
        ],
        "metrics": [
          {
            "label": "Katman 11",
            "value": "177.147"
          },
          {
            "label": "fp16 maks",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...küçülme de sıfıra erir",
        "text": [
          "Tersi de en az bunun kadar kötüdür. Her katman boyutu yarıya indirirse 32 katman sonra 0,5³² ≈ 0,0000000002 olur.",
          "Sinyal yuvarlama gürültüsünde <b>kaybolur</b> ve yığının tepesi neredeyse hiçbir şey görmez."
        ],
        "subs": {
          "stack": "norm yok: her biri ×0,5",
          "boom": "katman 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Katman başına",
            "value": "×0,5"
          },
          {
            "label": "Katman 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Her alt katmandan önce normalize et",
        "text": [
          "Çözüm: attention veya MLP akışı okumadan önce bir kopyayı <b>normalize et</b>. Llama RMSNorm kullanır: her sayıyı vektörün RMS'ine böl.",
          "Örnek vektör [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0.67, 1.33, −1.33, 0]"
      },
      {
        "title": "Ne boyut girerse girsin, boyut 1 çıkar",
        "text": [
          "3 kat küçük bir vektör olan [2, 4, −4, 0] (RMS 3) birebir aynı çıkar: [0.67, 1.33, −1.33, 0]. Yön korunur; ölçek gider.",
          "Sonra 4.096 sayının her biri öğrenilmiş bir <b>gain</b> ile çarpılır; böylece model kendi ölçeğini yine seçebilir."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, sonra × gain"
        },
        "metrics": [
          {
            "label": "Norm başına gain",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 küçük norm 32 katmanı dengede tutar",
        "text": [
          "Llama-2-7B'de her attention'dan ve her MLP'den önce birer norm, artı tepede bir tane daha bulunur: 32 × 2 + 1 = 65. Modern LLM'lerin kullandığı düzen bu <b>pre-norm</b> yapısıdır.",
          "Hepsi birlikte yalnızca 65 × 4.096 = 266.240 ağırlık tutar; 7 milyarın yanında yuvarlama hatası kadardır."
        ],
        "takeaway": "Her alt katmanın okuduğunu yeniden ölçekle, 32 katmanlı yığın eğitilebilir kalsın.",
        "subs": {
          "norm": "modelde 65 norm",
          "stack": "her alt katman boyut 1 okur",
          "boom": "son norm: tepede boyut 1"
        },
        "labels": {
          "v-s": "norm ile"
        },
        "metrics": [
          {
            "label": "Norm",
            "value": "65"
          },
          {
            "label": "Ağırlıkları",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) [3, 6, −6, 0] girdisini alıyor. Çıktısı nedir?",
        "options": [
          "[3, 6, −6, 0]",
          "[0.67, 1.33, −1.33, 0]",
          "[0.5, 1, −1, 0]",
          "[0.33, 0.67, −0.67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5 ve her sayıyı 4,5'e bölmek aynı yönü boyut 1'de verir."
      },
      {
        "q": "48 katmanlı modelinin loss'u fp16'da birkaç yüz adım sonra NaN oluyor. En olası suçlu nedir?",
        "options": [
          "Kelime dağarcığı çok küçüktür",
          "Eksik veya yanlış yerdeki bir normalizasyon yüzünden aktivasyonların katman katman büyüyüp taşması",
          "Causal mask'ın token'lara geleceği göstermesi"
        ],
        "why": "Büyüme derinlik boyunca katlanır; 65.504'ü geçince fp16 değeri sonsuz ve sonra NaN olur. Her alt katmandan önceki normalizasyon bunu önler."
      }
    ]
  },
  "positions-rope": {
    "title": "Kelime sırası: konumları döndürmek",
    "summary": "Attention tek başına \"dog bites man\" ile \"man bites dog\"ı ayırt edemez; RoPE her query ve key'i konumuna göre bir açıyla döndürür, böylece skorlar mesafeye bağlı olur.",
    "nodes": {
      "sa": {
        "label": "Cümle A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Cümle B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "konum yok"
      },
      "same": {
        "label": "Sonuç",
        "sub": "her mesafede aynı skor"
      },
      "k": {
        "label": "Key",
        "sub": "konum 2"
      },
      "q": {
        "label": "Query",
        "sub": "konum 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "döndür: konum × 10°"
      },
      "dot": {
        "label": "Dot product",
        "sub": "attention skoru"
      }
    },
    "edges": {
      "k-r": "kon 2",
      "q-r": "kon 7",
      "r-d": "karşılaştır"
    },
    "steps": [
      {
        "title": "Attention tek başına sırayı umursamaz",
        "text": [
          "\"dog bites man\" ve \"man bites dog\" aynı üç token vektörünü kullanır. Konum olmadan, iki token arasındaki skor aralarında 1 kelime de olsa 2 kelime de olsa aynıdır.",
          "Tek başına attention <b>sıraya kördür</b>: yerleri değil içerikleri karşılaştırır."
        ],
        "metrics": [
          {
            "label": "Anlam",
            "value": "zıt"
          },
          {
            "label": "Skorlar",
            "value": "her mesafede aynı"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "aynı"
        ]
      },
      {
        "title": "Her vektörü konumuna göre döndür",
        "text": [
          "<b>RoPE</b> (rotary position embedding) 128 sayılık her query ve key'i 64 çifte böler ve her çifti bir kadrandaki ok gibi ele alır.",
          "Oku konum × bir açı kadar döndürür. Konum başına örnek 10° ile, konum 2'deki key 20° ve konum 7'deki query 70° döner."
        ],
        "subs": {
          "k": "konum 2: 20°",
          "q": "konum 7: 70°"
        },
        "metrics": [
          {
            "label": "Head başına çift",
            "value": "64"
          },
          {
            "label": "Örnek açı",
            "value": "10° / konum"
          }
        ],
        "flows": [
          "20° döndür",
          "70° döndür"
        ]
      },
      {
        "title": "Sadece aradaki fark sayılır",
        "text": [
          "İki okun dot product'ı aralarındaki açıya bağlıdır: 70° − 20° = 50°, yani (7 − 2) × 10°.",
          "Yani skor mutlak konumu değil, 5 token gerideki <b>göreli konumu</b> görür."
        ],
        "subs": {
          "dot": "50° farkla belirlenir"
        },
        "flows": [
          "50° fark"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Aynı mesafe, aynı skor",
        "text": [
          "İki token'ı da 100 yer ileriye, konum 102 ve 107'ye taşı. 1.020° ve 1.070° dönerler; araları hâlâ 50° olduğu için skor <b>aynıdır</b>.",
          "\"5 geri bak\" olarak öğrenilen bir örüntü, 4.096 token'lık bağlamın her yerinde çalışır."
        ],
        "subs": {
          "k": "kon 102: 1.020°",
          "q": "kon 107: 1.070°"
        },
        "labels": {
          "k-r": "kon 102",
          "q-r": "kon 107"
        },
        "metrics": [
          {
            "label": "Fark",
            "value": "5 token"
          },
          {
            "label": "Skor",
            "value": "değişmez"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° fark"
        ]
      },
      {
        "title": "64 hızda 64 kadran",
        "text": [
          "Gerçek modelde her çift kendi <b>frekansında</b> döner. En hızlısı konum başına yaklaşık 57° döner ve yanındaki kelimeyi izler; en yavaşı 4.096 konumun tamamında yalnızca ~27° döner ve uzak mesafeleri izler.",
          "RoPE hiç ağırlık eklemez; query ve key'leri döndürür, value'ları asla."
        ],
        "takeaway": "Query ve key'leri konuma göre döndür, her skor iki token'ın ne kadar uzak olduğunu bilsin.",
        "subs": {
          "rope": "64 çift, 64 hız"
        },
        "metrics": [
          {
            "label": "En hızlı çift",
            "value": "57° / konum"
          },
          {
            "label": "En yavaş çift",
            "value": "4.096'da 27°"
          },
          {
            "label": "Ekstra ağırlık",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RoPE ile konum 30'daki bir query, konum 25'teki bir key'e bakıyor. Aynı iki token daha sonra 1.030 ve 1.025'te duruyor. İki attention skoru nasıl karşılaştırılır?",
        "options": [
          "Sonraki daha küçüktür çünkü konumlar daha büyüktür",
          "Aynıdır, çünkü yalnızca 5 token'lık fark önemlidir",
          "Sonraki daha büyüktür çünkü daha fazla dönmüştür",
          "RoPE 1.024'ün üzerindeki konumları işleyemez"
        ],
        "why": "Her iki vektör de fazladan 1.000 × açı kadar döner; aralarındaki açı ve dot product aynı kalır."
      },
      {
        "q": "RoPE, attention'ın içinde neyi değiştirir?",
        "options": [
          "Her token embedding'ine öğrenilmiş bir konum vektörü ekler",
          "Query ve key'leri konumlarının belirlediği bir açıyla döndürür",
          "Attention'dan önce token'ların sırasını değiştirir"
        ],
        "why": "RoPE yalnızca query ve key'leri döndürür; value'lara ve embedding'lere dokunmaz, kendine ait ağırlığı yoktur."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Son vektörden sonraki token'a",
    "summary": "\" is\" konumundaki vektör 32.000 skora dönüşür, softmax bunları olasılık yapar, \" Paris\" 0,92 alıp seçilir, sona eklenir ve döngü yeniden çalışır.",
    "nodes": {
      "last": {
        "label": "Son vektör",
        "sub": "\" is\" · blok 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logit'ler",
        "sub": "32.000 skor"
      },
      "soft": {
        "label": "Softmax",
        "sub": "olasılıklar, toplam 1"
      },
      "pick": {
        "label": "Seç",
        "sub": "bir token"
      },
      "next": {
        "label": "Sonraki token",
        "sub": "\" Paris\" · GPT-2 id 6342"
      }
    },
    "edges": {
      "g-s": "exp, böl",
      "n-l": "ekle, tekrar koş"
    },
    "steps": [
      {
        "title": "Sadece son konum tahmin yapar",
        "text": [
          "Ana'nın \"The capital of France is\" prompt'unda 5 token vardır ve her birinin kendi akışı bulunur. Sırada ne geleceğini tahmin etmek için model, 32 bloğun tamamından sonra <b>son konumdaki</b> (\" is\") akışı kullanır."
        ],
        "metrics": [
          {
            "label": "Prompt token'ı",
            "value": "5"
          },
          {
            "label": "Vektör",
            "value": "4.096 sayı"
          }
        ]
      },
      {
        "title": "Kelime dağarcığındaki her token için bir skor",
        "text": [
          "Vektör bir kez daha normalize edilir, sonra 4.096 × 32.000 = 131 milyon ağırlıklı unembedding matrisiyle çarpılır. Dağarcıktaki her token için bir skor çıkar: <b>logit</b>.",
          "Daha yüksek logit \"buraya daha iyi uyar\" demektir. Logit'ler negatif bile dahil herhangi bir sayı olabilir."
        ],
        "metrics": [
          {
            "label": "Kelime dağarcığı",
            "value": "32.000"
          },
          {
            "label": "Matris",
            "value": "131 M ağırlık"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logit"
        ],
        "callout": "örnek: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax olasılık üretir",
        "text": [
          "<b>Softmax</b>, e'nin her logit kadar kuvvetini alıp toplama böler; böylece 32.000 değerin hepsi pozitif olur ve toplamları 1 eder.",
          "\" Paris\" ile \" the\" arasındaki 3,4'lük fark e³·⁴ ≈ 30 katlık bir orana dönüşür: 0,92'ye karşı 0,03 (yuvarlanmış)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Toplam",
            "value": "1,00"
          }
        ],
        "flows": [
          "olasılıklar"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · kalan 0,02"
      },
      {
        "title": "Seç: en üsttekini al veya zar at",
        "text": [
          "Greedy decoding her zaman en üstteki token'ı alır. <b>Sampling</b> olasılığa göre rastgele bir tane çeker: 100 seferde 92 kez \" Paris\", 8 kez başka bir şey.",
          "FDE kursu <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">sampling stratejilerini</a> (top-k, top-p) derinlemesine işler."
        ],
        "subs": {
          "pick": "100'de 92 \" Paris\""
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature şansları yeniden şekillendirir",
        "text": [
          "Softmax'tan önce logit'ler <b>temperature</b> T'ye bölünür. T = 0,5'te farklar ikiye katlanır ve \" Paris\" 0,998'e çıkar.",
          "T = 2'de farklar yarıya iner: \" Paris\" düşer ve düşük olasılıklı seçenekler daha sık kazanır. Gerçekler ve kod için düşük T, çeşitlilik için yüksek T."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "1.000'de 998 \" Paris\""
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "daha düşük"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Ekle ve tekrar çalıştır",
        "text": [
          "\" Paris\" (GPT-2 id 6342) sona eklenir. Prompt artık 6 token'dır ve 7. token'ı seçmek için tüm yığın yeniden çalışır.",
          "Tam geçiş başına bir token: bu döngü <b>autoregressive</b> üretimdir."
        ],
        "takeaway": "Son vektör → 32.000 logit → softmax → birini seç → ekle → tekrarla.",
        "subs": {
          "last": "artık 6 token",
          "soft": "olasılıklar, toplam 1"
        },
        "metrics": [
          {
            "label": "Prompt token'ı",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Token A'nın logit'i token B'ninkinden 2,3 yüksek (e²·³ ≈ 10). Temperature 1 iken olasılıkları nasıl karşılaştırılır?",
        "options": [
          "A, B'den yaklaşık 2,3 kat daha olasıdır",
          "A, B'den yaklaşık 10 kat daha olasıdır",
          "A'nın olasılığı 2,3 puan daha yüksektir",
          "Diğer 31.998 logit olmadan bilinemez"
        ],
        "why": "Softmax ikisini de aynı toplama böler; yani iki olasılığın oranı, diğer logit'ler ne olursa olsun e'nin logit farkı kadar kuvvetidir."
      },
      {
        "q": "Bir kod tamamlama aracı her seferinde aynı, en olası tamamlamayı vermelidir. Hangi ayar uygundur?",
        "options": [
          "Temperature 2",
          "0'a yakın temperature (veya greedy decoding)",
          "Daha büyük bir kelime dağarcığı"
        ],
        "why": "Düşük temperature, en üstteki token neredeyse tüm olasılığı alana kadar farkları açar; greedy decoding ise onu doğrudan seçer."
      }
    ]
  }
});
