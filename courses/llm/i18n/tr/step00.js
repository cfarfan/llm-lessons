// Türkçe: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Bir prompt, bir token",
    "summary": "Ana \"The capital of France is\" yazar ve \" Paris\" çıkıp döngü yeniden başlayana kadar bunu tüm makine boyunca takip eder.",
    "nodes": {
      "ana": {
        "label": "Ana'nın prompt'u",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 token → 5 id"
      },
      "emb": {
        "label": "Embedding'ler",
        "sub": "5 × 4.096 sayı"
      },
      "layers": {
        "label": "32 katman",
        "sub": "5 vektörü karıştır"
      },
      "scores": {
        "label": "Skorlar",
        "sub": "her token için bir: 32.000"
      },
      "pick": {
        "label": "Birini seç",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "metin",
      "t-e": "id'ler",
      "e-l": "vektörler",
      "l-s": "son vektör",
      "s-p": "olasılıklar",
      "p-a": "ekle"
    },
    "steps": [
      {
        "title": "Ana beş kelime yazar",
        "text": [
          "Ana <em>The capital of France is</em> yazar ve Enter'a basar. Büyük bir dil modeli bununla tek bir şey yapar: <b>bir sonraki token</b>'ı, yani küçük bir metin parçasını tahmin eder.",
          "Prompt'u makinenin içinde kutu kutu takip et."
        ],
        "metrics": [
          {
            "label": "Yazılan kelime",
            "value": "5"
          }
        ]
      },
      {
        "title": "Metin token id'lerine dönüşür",
        "text": [
          "Bir model harfleri okuyamaz. <b>Tokenizer</b> metni bildiği parçalara böler ve her birini bir sayıyla değiştirir.",
          "Ana'nın prompt'u 5 token olur: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          }
        ],
        "flows": [
          "metin"
        ],
        "callout": "GPT-2 id'leri: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Her id bir sayı listesine dönüşür",
        "text": [
          "Her id bir tablodan bir satır seçer. Bu satır bir <b>embedding</b>'dir: token'ı temsil eden 4.096 sayı.",
          "Artık prompt, 4.096 sayılık 5 listedir; toplamda 20.480 sayı. Bundan sonrası tamamen aritmetiktir."
        ],
        "metrics": [
          {
            "label": "Token başına sayı",
            "value": "4.096"
          },
          {
            "label": "5 token için",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 id"
        ]
      },
      {
        "title": "32 katman token'ları karıştırır",
        "text": [
          "Vektörler 32 <b>katmandan</b> geçer. Her katmanda her token önceki token'lara bakar, ihtiyacını çeker ve yeniden işlenir.",
          "En üstte, <em>is</em> konumundaki vektör \"sırada Fransa'nın başkenti geliyor\" anlamını taşır."
        ],
        "metrics": [
          {
            "label": "Katman",
            "value": "32"
          },
          {
            "label": "Parametre",
            "value": "7 milyar"
          }
        ],
        "flows": [
          "5 vektör"
        ]
      },
      {
        "title": "Bildiği her token için bir skor",
        "text": [
          "Sadece son vektör kullanılır. Kelime dağarcığındaki 32.000 token'ın her biri için bir skora, bu skorlar da toplamı 1 olan <b>olasılıklara</b> çevrilir.",
          "\" Paris\" 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 alır (örnek sayılar)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Kelime dağarcığı",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "son vektör"
        ]
      },
      {
        "title": "Seç, ekle, tekrarla",
        "text": [
          "Model \" Paris\"i seçer ve sona ekler. Prompt artık 6 token'dır ve bir sonrakini bulmak için tüm yolculuk baştan başlar.",
          "Durma token'ına veya uzunluk sınırına kadar her turda bir token. Metni bu şekilde üretmeye <b>autoregressive</b> denir."
        ],
        "takeaway": "Bir LLM bir döngüdür: metin girer, bir token çıkar, eklenir, tekrarlanır.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Şimdiki token",
            "value": "6"
          },
          {
            "label": "Tur başına token",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana 300 token'lık bir cevap istiyor. Model bunu yazmak için 32 katmandan kabaca kaç tur geçer?",
        "options": [
          "1, tüm cevap tek seferde çıkar",
          "Yaklaşık 32, katman başına bir",
          "Yaklaşık 300, token başına bir",
          "Yaklaşık 32.000, kelime dağarcığındaki token başına bir"
        ],
        "why": "Her tur bir token üretir ve sonraki turdan önce sona eklenir. 300 token'lık bir cevap yaklaşık 300 tur gerektirir."
      },
      {
        "q": "Modelin \" Paris\" seçimi gerçekte nerede yapılır?",
        "options": [
          "Tokenizer bunu bir bilgi tablosundan bakar",
          "Son vektör 32.000 token üzerinden olasılıklara dönüşür ve biri seçilir",
          "\" France\" embedding'i zaten \" Paris\" kelimesini içerir",
          "32 katmanın her biri bir kelime için oy verir"
        ],
        "why": "Sadece son adım seçim yapar: tüm kelime dağarcığı için skorlar olasılığa dönüşür ve bir sonraki token bunlardan seçilir."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Bir model sadece sayılardır",
    "summary": "7B'lik bir model, 7 milyar sayı içeren 14 GB'lık bir dosyadır. Aynı kod rastgele sayılarla saçmalar; eğitilmiş sayılarla \" Paris\" der.",
    "nodes": {
      "w": {
        "label": "Ağırlık dosyası",
        "sub": "7.000.000.000 sayı"
      },
      "code": {
        "label": "Model kodu",
        "sub": "birkaç yüz satır"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Çıktı",
        "sub": "sonraki token"
      },
      "lab": {
        "label": "Laboratuvar",
        "sub": "binlerce GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "yükler",
      "c-o": "token",
      "l-w": "iter"
    },
    "steps": [
      {
        "title": "Bir model indir, bir dosya al",
        "text": [
          "Bir \"7B\" modeli indirirsen tek bir büyük dosya alırsın. İçinde <b>ağırlık</b> (veya parametre) denen 7 milyar sayı vardır.",
          "Kelime yok, bilgi yok, birinin yazdığı kurallar yok. Sadece sayılar."
        ],
        "metrics": [
          {
            "label": "Ağırlık",
            "value": "7 milyar"
          }
        ]
      },
      {
        "title": "Her sayı 2 bayt tutar",
        "text": [
          "Her ağırlık 16 bitlik bir sayı olarak saklanır: 2 bayt. 7 milyar × 2 bayt = 14 GB; model dosyalarının bu kadar büyük olmasının sebebi budur.",
          "Her ağırlığı dev bir mikser masasının tek bir <b>düğmesi</b> gibi düşün."
        ],
        "subs": {
          "w": "7 milyar düğme · 14 GB"
        },
        "metrics": [
          {
            "label": "Her biri",
            "value": "2 bayt"
          },
          {
            "label": "Dosya boyutu",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Küçük kod düğmeleri cevaplara çevirir",
        "text": [
          "<b>Model kodu</b> kısadır: prompt'un sayılarını ağırlıklarla çarpıp toplayan birkaç yüz satır.",
          "Bu biçimdeki her model için aynıdır. Kod nasıl hesaplanacağını söyler; ne çıkacağına ağırlıklar karar verir."
        ],
        "metrics": [
          {
            "label": "Kod",
            "value": "~ 300 satır"
          },
          {
            "label": "Ağırlıklar",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Rastgele düğmeler: anlamsız metin",
        "text": [
          "7 milyar düğmenin hepsini rastgele değerlere ayarla ve aynı kodu çalıştır. Ana anlamsız şeyler alır.",
          "Her model buradan başlar: <b>rastgele başlatma</b>. Kod sorunsuzdur; sayılar henüz bir anlam taşımaz."
        ],
        "subs": {
          "w": "rastgele değerler"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 32.000'de 1"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Eğitim sadece sayıları değiştirir",
        "text": [
          "Laboratuvar modele trilyonlarca token metin gösterir. Her batch'ten sonra her düğme daha iyi tahminlere doğru minik bir miktar itilir.",
          "İşte <b>eğitim</b> budur. Asla kod veya kural yazmaz; sadece 7 milyar sayıyı değiştirir."
        ],
        "subs": {
          "w": "2 trilyon token ile eğitildi"
        },
        "metrics": [
          {
            "label": "Eğitim metni",
            "value": "2 trilyon token"
          },
          {
            "label": "Hesaplama",
            "value": "GPU'lar × haftalar"
          }
        ],
        "flows": [
          "it"
        ]
      },
      {
        "title": "Eğitilmiş düğmeler: Paris",
        "text": [
          "Aynı kod, aynı prompt, yeni sayılar. Şimdi çıktı 0,92 olasılıkla \" Paris\"tir.",
          "Yani bir <b>model</b> kod artı ağırlıklardır ve öğrendiği her şey ağırlıklarda yaşar. Dosyayı değiştirirsen modeli değiştirirsin."
        ],
        "takeaway": "Aynı kod, farklı sayılar, farklı model. Eğitim sadece sayıları değiştirir.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "İki şirket birebir aynı model kodunu kullanan 7B modeller yayınlıyor. Neden tamamen farklı davranabilirler?",
        "options": [
          "Biri kodu gizlice değiştirmiş olmalı",
          "Farklı verilerle eğitildikleri için ağırlıkları farklıdır",
          "Bir dosya 14 GB, diğeri 7 GB'tır",
          "Farklı tokenizer kullanırlar; ağırlıklar önemli değildir"
        ],
        "why": "Davranış ağırlıklarda yaşar. Aynı mimari farklı eğitim verisiyle farklı sayılar ve dolayısıyla farklı bir model verir."
      },
      {
        "q": "13 milyar parametreli bir model, ağırlık başına 2 bayt ile saklanıyor. Dosya yaklaşık ne kadar büyüktür?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 milyar ağırlık × 2 bayt = 26 milyar bayt ≈ 26 GB. Parametre sayısı × parametre başına bayt boyutu verir."
      }
    ]
  }
});
