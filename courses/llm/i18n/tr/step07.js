// Türkçe: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-tuning yalnızca cevabı puanlar",
    "summary": "Supervised fine-tuning, pre-training ile aynı sonraki-token loss'unu kullanır; ama şablonlu bir sohbette 12 prompt token'ı maskelenir, böylece sadece 8 cevap token'ı puanlanır.",
    "nodes": {
      "ex": {
        "label": "Bir sohbet örneği",
        "sub": "20 token"
      },
      "prompt": {
        "label": "Prompt token'ları",
        "sub": "şablon + soru"
      },
      "ans": {
        "label": "Cevap token'ları",
        "sub": "cevap + bitiş token'ı"
      },
      "loss": {
        "label": "Loss",
        "sub": "sonraki token, −ln p"
      }
    },
    "edges": {
      "e-l": "20'si de",
      "e-p": "12",
      "e-a": "8",
      "p-l": "maskeli",
      "a-l": "puanlı"
    },
    "steps": [
      {
        "title": "Aynı loss, yeni veri",
        "text": [
          "<b>Supervised fine-tuning</b> (SFT) pre-trained modeli bir önceki adımdaki gibi sohbet örnekleriyle eğitir. Amaç değişmez: her sonraki token'ı tahmin et, loss −ln p.",
          "Bir örnek: Ana'nın sorusu ve chat template içindeki cevabı, 20 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "20"
          },
          {
            "label": "Amaç",
            "value": "sonraki token"
          }
        ],
        "flows": [
          "20 token"
        ]
      },
      {
        "title": "İki tür token",
        "text": [
          "Basitçe sayıldığında (satır sonları hariç) 12 token prompt'tur: özel token'lar artı \"What is the capital of France?\". 8 tanesi <b>asistan token'ıdır</b>: \"The capital of France is Paris.\" artı tur sonu token'ı.",
          "Modelin yazmayı öğrenmesi gereken yalnızca bunlardan biridir."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Cevap",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 cevap"
        ]
      },
      {
        "title": "Prompt'u maskele",
        "text": [
          "Prompt konumlarına bir <b>loss mask</b> verilir: etiketleri PyTorch'un loss'unun atladığı −100'e ayarlanır. Model onları hâlâ bağlam olarak okur ama üzerlerinden hiç puanlanmaz."
        ],
        "subs": {
          "prompt": "okunur, puanlanmaz"
        },
        "flows": [
          "yoksayıldı"
        ],
        "callout": "labels: −100 × 12"
      },
      {
        "title": "Durma dahil cevabı puanla",
        "text": [
          "Loss yalnızca 8 cevap token'ı üzerinden ortalanır: 20 konumun 8'i sayılır. Bunların sonuncusu tur sonu token'ıdır, yani model <b>durmayı da öğrenir</b>."
        ],
        "subs": {
          "loss": "8 token ortalaması"
        },
        "metrics": [
          {
            "label": "Puanlanan",
            "value": "20'de 8"
          },
          {
            "label": "Pay",
            "value": "%40"
          }
        ],
        "flows": [
          "8 puanlı"
        ]
      },
      {
        "title": "Soruyu da neden puanlamıyoruz?",
        "text": [
          "Prompt'u puanlamak eğitimi <b>kullanıcıyı taklit etmeye</b> harcar: nasıl cevap verileceğini değil insanların ne sorduğunu tahmin etmeye. Maskeyle her gradient asistanın davranışına gider.",
          "Pre-training ile aynı sonraki-token loss'u; yalnızca puanlanan konumlar değişti."
        ],
        "takeaway": "SFT = sohbetlerde sonraki-token loss'u, yalnızca cevabın öğrenilmesi için prompt maskelenmiş halde.",
        "flows": [
          "cevap"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir eğitim sohbetinde 300 prompt token'ı ve 50 cevap token'ı var. Prompt maskelendiğinde kaç konum loss'a eklenir?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Yalnızca asistanın token'ları puanlanır. 300 prompt token'ı hâlâ bağlam olarak okunur ama etiketleri yoksayılır."
      },
      {
        "q": "Veri hattın yanlışlıkla prompt ile birlikte tur sonu token'ını da maskeliyor. Büyük olasılıkla ne görürsün?",
        "options": [
          "Durmayan ve uzayıp giden cevaplar",
          "Daha kısa cevaplar",
          "Hiçbir değişiklik olmaz"
        ],
        "why": "Model bitiş token'ını ancak o konum puanlanırsa üretmeyi öğrenir. Maskelendiğinde ne zaman duracağını hiç öğrenemez."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Az öğren, çok unut",
    "summary": "Laboratuvar sohbet modelini hukuk sözleşmeleri üzerinde sertçe fine-tune eder: hukuk skorları fırlar, kodlama çöker. Daha düşük learning rate, karıştırılmış genel veri ve LoRA adaptörleri ikisini de korur.",
    "nodes": {
      "base": {
        "label": "Sohbet modeli",
        "sub": "hukuk %55 · kod %60"
      },
      "legal": {
        "label": "Hukuk verisi",
        "sub": "50.000 sözleşme"
      },
      "ft": {
        "label": "Fine-tune",
        "sub": "yüksek LR · 3 epoch"
      },
      "out": {
        "label": "Hukuk modeli",
        "sub": "henüz eğitilmedi"
      },
      "mix": {
        "label": "Genel veri",
        "sub": "her batch'in %20'si"
      },
      "lora": {
        "label": "LoRA adaptörleri",
        "sub": "küçük, eğitilebilir"
      }
    },
    "edges": {
      "b-f": "ağırlıklar",
      "l-f": "sözleşmeler",
      "m-f": "kod, sohbet",
      "a-o": "üstüne ekli"
    },
    "steps": [
      {
        "title": "Bir hukuk bürosu hukuk uzmanı istiyor",
        "text": [
          "Laboratuvar, bir hukuk bürosu için sohbet modelini 50.000 sözleşme üzerinde fine-tune eder. Eğitimden önce hukuk testinde %55, kodlama testinde %60 puan alır (örnek skorlar).",
          "Bu <b>alan fine-tuning'idir</b>: dar bir metin türünde ek eğitim."
        ],
        "metrics": [
          {
            "label": "Hukuk",
            "value": "%55"
          },
          {
            "label": "Kod",
            "value": "%60"
          }
        ],
        "flows": [
          "7B ağırlık",
          "sözleşmeler"
        ]
      },
      {
        "title": "Hukuk yükseldi, kod gitti",
        "text": [
          "Sert eğitildiğinde (yüksek learning rate, yalnızca hukuk metni üzerinde 3 geçiş) hukuk skoru %80'e fırlar. Kodlama skoru %25'e düşer.",
          "Dar yeni bir beceri öğrenirken eski becerileri kaybetmeye <b>catastrophic forgetting</b> denir."
        ],
        "subs": {
          "out": "hukuk %80 · kod %25"
        },
        "metrics": [
          {
            "label": "Hukuk",
            "value": "%55 → %80"
          },
          {
            "label": "Kod",
            "value": "%60 → %25"
          }
        ],
        "flows": [
          "yeni ağırlıklar"
        ]
      },
      {
        "title": "Her beceri aynı ağırlıklarda yaşar",
        "text": [
          "Ayrı bir \"kodlama bölümü\" yoktur. Tüm beceriler aynı 7 milyar <b>paylaşılan ağırlığa</b> yayılmıştır. Sözleşmelerden gelen gradient'ler onları yalnızca sözleşmelere çeker, koda geri çeken hiçbir şey yoktur."
        ],
        "flows": [
          "sadece hukuk",
          "kodun üstüne yazıldı"
        ]
      },
      {
        "title": "Çözüm 1 ve 2: daha yumuşak adım, karışık veri",
        "text": [
          "10× daha düşük learning rate ve tek geçişle yeniden eğit, her batch'in %20'sini kod dahil genel veriyle doldur. Eski tür verileri tekrar karıştırmaya <b>replay</b> denir.",
          "Şimdi hukuk %77'ye ulaşır ve kod %52'de tutunur."
        ],
        "subs": {
          "ft": "düşük LR · 1 epoch",
          "out": "hukuk %77 · kod %52"
        },
        "metrics": [
          {
            "label": "Hukuk",
            "value": "%77"
          },
          {
            "label": "Kod",
            "value": "%52"
          }
        ],
        "flows": [
          "%80 hukuk",
          "%20 genel",
          "dengeli"
        ]
      },
      {
        "title": "Çözüm 3: tabanı dondur, bir adaptör eğit",
        "text": [
          "<b>LoRA</b> tüm orijinal ağırlıkları dondurur ve her büyük matrisin yanında iki ince matris eğitir. Rank 16'da 4.096 × 4.096'lık bir matris (16,8 M ağırlık) 2 × 4.096 × 16 = 131.072 yeni ağırlık alır: %0,8.",
          "Kod %59'da kalır; FDE kursu <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">tek GPU'da LoRA</a>'yı gösterir."
        ],
        "takeaway": "Yumuşak eğit, genel veri karıştır veya sadece adaptör eğit: yeni beceri gelir, eskiler kalır.",
        "subs": {
          "base": "dondurulmuş",
          "out": "hukuk %76 · kod %59"
        },
        "metrics": [
          {
            "label": "Eğitilebilir",
            "value": "%0,8"
          },
          {
            "label": "Hukuk",
            "value": "%76"
          },
          {
            "label": "Kod",
            "value": "%59"
          }
        ],
        "flows": [
          "+%0,8 ağırlık"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir destek botunu 20.000 ticket'ın üzerinde fine-tune ettikten sonra, eskiden yazdığı basit SQL'i artık yazamıyor. Ne oldu?",
        "options": [
          "Halüsinasyon",
          "Catastrophic forgetting",
          "Context window taştı",
          "Tokenization değişti"
        ],
        "why": "Dar eğitim, paylaşılan ağırlıkları ticket'ların hiç çalıştırmadığı becerilerden uzağa taşıdı. Genel veri karıştırmak veya LoRA kullanmak bunu önler."
      },
      {
        "q": "Hukuk uzmanlığı eklerken genel becerileri en iyi hangi değişiklik korur?",
        "options": [
          "Eğitim çabuk bitsin diye learning rate'i artırmak",
          "Hukuk verisi üzerinde daha fazla epoch eğitmek",
          "Bir LoRA adaptörü eğitmek ve her batch'e biraz genel veri karıştırmak"
        ],
        "why": "LoRA taban ağırlıklarına dokunmaz, replay edilen genel veri de modeli eski becerilerine doğru çekmeye devam eder."
      }
    ]
  }
});
