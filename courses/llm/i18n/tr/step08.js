// Türkçe: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: bir reward model zevkini öğrenir",
    "summary": "Ben iki cevabı sıralar, bir reward model onlara 0,8 ve 0,3 puan vermeyi öğrenir ve pekiştirmeli öğrenme sohbet modelini eski haline bağlı bir tasmayla yüksek puanlara iter.",
    "nodes": {
      "pol": {
        "label": "Sohbet modeli",
        "sub": "SFT sonrası"
      },
      "a": {
        "label": "Cevap A",
        "sub": "açık benzetme"
      },
      "b": {
        "label": "Cevap B",
        "sub": "yoğun jargon"
      },
      "ben": {
        "label": "Ben",
        "sub": "karşılaştırır"
      },
      "rm": {
        "label": "Reward model",
        "sub": "cevap başına bir skor"
      },
      "ref": {
        "label": "Dondurulmuş kopya",
        "sub": "SFT modeli"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "ödül",
      "f-p": "KL tasması"
    },
    "steps": [
      {
        "title": "Karşılaştırmak yazmaktan kolaydır",
        "text": [
          "Ana sorar: \"10 yaşındaki birine kara deliği anlat.\" Fine-tune edilmiş model iki cevap yazar. Mükemmel cevabı yazmak zordur; ikisinden hangisinin daha iyi olduğunu söylemek hızlıdır.",
          "Bu seçim bir <b>tercihtir</b>."
        ],
        "flows": [
          "cevap A",
          "cevap B"
        ],
        "callout": "A: \"ışığın bile düştüğü çok güçlü bir gider\" · B: \"kaçış hızı c'yi aşar\""
      },
      {
        "title": "Ben daha iyisini seçer",
        "text": [
          "Ben ikisini de okur ve A'yı B'den daha iyi işaretler. Seçilen ve reddedilen birer cevaba sahip tek bir prompt, bir <b>tercih çiftidir</b>.",
          "Laboratuvarlar bunlardan yüz binlerce ila milyonlarca toplar (Llama 2 yaklaşık 1,4 milyon kullandı)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Reward model puanlamayı öğrenir",
        "text": [
          "Çıktısı tek bir sayı olan bir dil modeli, yani <b>reward model</b>, seçilen cevabın reddedilenden daha yüksek puan alması için çiftler üzerinde eğitilir.",
          "Eğitimden sonra A'ya 0,8 ve B'ye 0,3 verir (örnek skorlar) ve Ben'in hiç görmediği cevapları da puanlayabilir."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Skor A",
            "value": "0,8"
          },
          {
            "label": "Skor B",
            "value": "0,3"
          }
        ],
        "flows": [
          "çiftler"
        ]
      },
      {
        "title": "Pekiştirmeli öğrenme skoru kovalar",
        "text": [
          "Şimdi sohbet modeli binlerce yeni prompt'u cevaplar. Reward model her cevabı puanlar ve bir pekiştirmeli öğrenme yöntemi olan <b>PPO</b> modeli yüksek puan alanlara doğru iter.",
          "Bu döngüde insan yoktur: saatler içinde milyonlarca skor."
        ],
        "metrics": [
          {
            "label": "Gereken insan skoru",
            "value": "0"
          }
        ],
        "flows": [
          "yeni cevap",
          "+0,8"
        ]
      },
      {
        "title": "Onu tasmada tut",
        "text": [
          "Yalnızca skoru kovalarken model, reward model'ın abarttığı hileler bulur; örneğin uzun, pohpohlayıcı cevaplar. Bunu durdurmak için her adım, SFT modelinin dondurulmuş kopyasından sapmaya karşı bir <b>KL cezası</b> öder."
        ],
        "takeaway": "RLHF: insanlar sıralar, reward model sıralamayı öğrenir, RL bunu KL tasmasıyla maksimize eder.",
        "flows": [
          "ödül",
          "yakın kal"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RL sırasında etiketleyicilerin her cevabı puanlaması yerine neden bir reward model eğitilir?",
        "options": [
          "Etiketleyiciler cevapları karşılaştıramadığı için",
          "RL, insanların vaktinde verebileceğinden çok daha fazla, milyonlarca skora ihtiyaç duyduğu için",
          "Reward model her zaman insanlardan daha doğru olduğu için"
        ],
        "why": "Reward model binlerce insan karşılaştırmasını RL'nin ihtiyaç duyduğu sıklıkta çalışabilen bir puanlayıcıya damıtır."
      },
      {
        "q": "Bir ekip eğitimi hızlandırmak için KL cezasını kaldırıyor. Ödüller yükseliyor ama cevaplar uzun ve abartılı pohpohlamalara dönüşüyor. Bu nedir?",
        "options": [
          "Catastrophic forgetting",
          "Reward hacking: reward model'daki kusurları sömürmek",
          "Tokenizer'a aşırı uyum"
        ],
        "why": "Reward model insan zevkinin kusurlu bir kopyasıdır. Orijinal modele bağlı bir tasma olmadan RL onu ne kandırıyorsa oraya kayar."
      }
    ]
  },
  "dpo": {
    "title": "DPO: doğrudan çiftlerden öğren",
    "summary": "Ben'in sıraladığı aynı çiftle DPO, reward model'ı atlar: dondurulmuş bir kopyaya göre seçilen cevabın olasılığını yükseltir, reddedileninkini düşürür.",
    "nodes": {
      "pair": {
        "label": "Tercih çifti",
        "sub": "A seçilen · B reddedilen"
      },
      "pol": {
        "label": "Sohbet modeli",
        "sub": "eğitiliyor"
      },
      "ref": {
        "label": "Referans",
        "sub": "dondurulmuş SFT kopyası"
      },
      "a": {
        "label": "Seçilen A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Reddedilen B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "gerekmez"
      }
    },
    "edges": {
      "m-a": "yükselt",
      "m-b": "düşür"
    },
    "steps": [
      {
        "title": "Aracıyı atla",
        "text": [
          "RLHF önce bir reward model eğitir, sonra ona karşı pekiştirmeli öğrenme çalıştırır. <b>DPO</b> (Direct Preference Optimization) sıradan bir eğitim loss'uyla aynı hedefe yalnızca tercih çiftlerinden ulaşır."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "yok"
          },
          {
            "label": "RL döngüsü",
            "value": "yok"
          }
        ],
        "flows": [
          "çiftler"
        ]
      },
      {
        "title": "Dondurulmuş kopya başlangıcı puanlar",
        "text": [
          "Ben'in çiftini tekrar al: A seçilen, B reddedilen. Dondurulmuş bir <b>referans model</b> (SFT modeli) her tam cevaba bir log-olasılık verir: A −40, B −38 (örnek).",
          "DPO'dan önce model hatta hafifçe B'yi tercih eder."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Çifti birbirinden ayır",
        "text": [
          "Her eğitim adımı, ikisi de referansa göre ölçülen (<b>log-oran</b>) seçilen cevabın log-olasılığını yükseltir ve reddedileninkini düşürür.",
          "Eğitim sonrası: A −36 (referansa göre +4), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "Tasma olarak β ile loss",
        "text": [
          "DPO her değişimi <b>β</b> (burada 0,1) ile çarpar: A +0,4, B −0,7; yani 1,1'lik bir marj. Loss −ln σ(marj)'dır: başlangıçta (marj 0) 0,69, şimdi ≈ 0,29.",
          "β, RLHF'nin KL cezasının rolünü oynar: β büyüdükçe model referansa o kadar yakın kalır."
        ],
        "metrics": [
          {
            "label": "Marj",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Daha basit, bu yüzden yaygın",
        "text": [
          "Eğitilecek bir model ve bir dondurulmuş kopya; reward model yok, eğitim sırasında sampling yok. Sabit bir çift setinden öğrenir, bu da onu <b>çevrimdışı</b> yapar: ucuz ve kararlıdır, ama RL gibi yeni cevaplar keşfedemez."
        ],
        "takeaway": "DPO tercih çiftlerini doğrudan bir loss'a çevirir: dondurulmuş kopyaya göre seçilen yukarı, reddedilen aşağı.",
        "flows": [
          "çiftler",
          "yükselt",
          "düşür"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DPO, RLHF'ye kıyasla neyi ortadan kaldırır?",
        "options": [
          "İnsan tercih çiftlerini",
          "Ayrı reward model'ı ve RL sampling döngüsünü",
          "Pre-trained modeli"
        ],
        "why": "DPO yine tercih çiftlerine ihtiyaç duyar, ama yanında sadece dondurulmuş bir referans kopyasıyla bunları doğrudan sohbet modelinde bir loss'a çevirir."
      },
      {
        "q": "β = 0,1 ile eğitim seçilen cevabı +2 ve reddedileni −3 hareket ettiriyor (referansa göre log-olasılık). Marj nedir?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. Marj büyüdükçe −ln σ(marj) loss'u düşer."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Kontrol edilebilir cevaplarla akıl yürütme",
    "summary": "Model 17 × 24'ü sekiz kez dener; bir kontrolcü 3 doğru cevap bulur ve GRPO ortalamanın üstündeki denemeleri ödüllendirir; kontrolcü reward model'ın yerini alır.",
    "nodes": {
      "prob": {
        "label": "Matematik problemi",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Model",
        "sub": "düşünür, sonra cevaplar"
      },
      "group": {
        "label": "8'li grup",
        "sub": "8 deneme"
      },
      "check": {
        "label": "Kontrolcü",
        "sub": "cevap = 408?"
      },
      "adv": {
        "label": "Avantaj",
        "sub": "grup ortalamasına göre"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "×8 örnek",
      "c-a": "ödüller",
      "a-m": "güncelle"
    },
    "steps": [
      {
        "title": "Bir programın kontrol edebileceği cevap",
        "text": [
          "\"17 × 24 kaçtır?\" sorusunun tek bir doğru cevabı vardır, 408; bir program bunu anında kontrol edebilir. Kod için bir birim testi de öyle.",
          "Böyle bir kontrolden gelen skora <b>doğrulanabilir ödül</b> denir: insan puanlaması yok, kandırılacak reward model yok."
        ],
        "metrics": [
          {
            "label": "Doğru cevap",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Bir grup deneme örnekle",
        "text": [
          "Model aynı problemi 8 kez cevaplar, her seferinde akıl yürütmesini yazar. Biraz rastgelelikle sampling yapmak denemeleri farklılaştırır.",
          "Bu 8 deneme tek bir <b>grup</b> oluşturur."
        ],
        "metrics": [
          {
            "label": "Deneme",
            "value": "8"
          }
        ],
        "flows": [
          "deneme"
        ]
      },
      {
        "title": "Her birini kontrol et",
        "text": [
          "Kontrolcü her son cevabı 408 ile karşılaştırır. Üç deneme doğru bilir ve 1 <b>ödül</b> kazanır; diğer beşi (398, 418, 388, 418, 428) 0 alır."
        ],
        "subs": {
          "group": "3 doğru · 5 yanlış"
        },
        "metrics": [
          {
            "label": "Doğru",
            "value": "8'de 3"
          },
          {
            "label": "Yanlış",
            "value": "8'de 5"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Grup içinde karşılaştır",
        "text": [
          "Grubun ortalama ödülü 3/8 = 0,375'tir. Her denemenin <b>avantajı</b>, ödülünün bu ortalamadan farkının yayılıma (popülasyon std 0,484) bölünmesidir: doğrular +1,29, yanlışlar −0,77.",
          "Ortalama üstü yukarı, ortalama altı aşağı itilir; itmeler birbirini dengeler."
        ],
        "metrics": [
          {
            "label": "Ortalama",
            "value": "0,375"
          },
          {
            "label": "Doğru",
            "value": "+1,29"
          },
          {
            "label": "Yanlış",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "İşe yarayanı pekiştir",
        "text": [
          "Üç doğru denemenin akıl yürütme dahil her token'ı daha olası, yanlış olanlar daha az olası yapılır. Binlerce problemde tekrarlandığında model daha dikkatli akıl yürütmeyi öğrenir.",
          "Bu <b>GRPO</b>'dur (Group Relative Policy Optimization): grup ortalaması öğrenilmiş bir critic'in yerini alır."
        ],
        "takeaway": "Çok kez dene, cevapları kontrol et ve grup ortalamasını geçen denemeleri pekiştir.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "yok"
          },
          {
            "label": "Critic model",
            "value": "yok"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "sonraki deneme"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir problem için 8 denemenin hepsi doğru çıkıyor. GRPO bu gruptan ne öğrenir?",
        "options": [
          "Çok şey: her deneme ödüllendirilir",
          "Hiçbir şey: hiçbir deneme ortalamayı geçmediği için tüm avantajlar 0'dır",
          "Cevapları kısaltır"
        ],
        "why": "Avantaj, ödül eksi grup ortalamasıdır. Tüm ödüller eşitse her avantaj 0 olur; çok kolay veya çok zor problemler hiçbir şey öğretmez."
      },
      {
        "q": "Bu kurulumda neden ne reward model ne de critic (değer) modeli gerekir?",
        "options": [
          "Kontrolcü ödülü, grup ortalaması da referans çizgisini sağlar",
          "Daha büyük bir modelden cevap kopyalar",
          "Bunun yerine insan sıralamalarını kullanır"
        ],
        "why": "Kontrolcü ödülü doğrudan verir, GRPO'nun grup ortalaması da critic'in yerini alır. (GRPO'nun kendisi DeepSeekMath'teki gibi bir reward model da kullanabilir.)"
      }
    ]
  }
});
