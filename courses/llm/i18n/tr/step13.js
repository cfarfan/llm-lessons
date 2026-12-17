// Türkçe: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Modelin içindeki fikirleri bulmak",
    "summary": "Bir sparse autoencoder, tek bir katmanın 4.096 sayısını okunabilir feature'lara ayırır; biri Golden Gate Köprüsü'nde yanar ve onu yükselttiğinde model neredeyse başka bir şeyden konuşmaz.",
    "nodes": {
      "text": {
        "label": "Girdi metni",
        "sub": "\"köprünün üzerine sis çöktü\""
      },
      "act": {
        "label": "Katman aktivasyonu",
        "sub": "token başına 4.096 sayı"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 olası feature"
      },
      "feat": {
        "label": "Golden Gate feature'ı",
        "sub": "köprüde ateşlenir"
      },
      "out": {
        "label": "Cevap",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "katman 16",
      "a-s": "ayır",
      "s-f": "tek feature",
      "f-a": "yükselt",
      "a-o": "sonraki token'lar"
    },
    "steps": [
      {
        "title": "Sayılar karmaşık bir yığındır",
        "text": [
          "7B modelin içinde, diyelim 16. katmanda, her token 4.096 sayılık bir vektördür. Modelin ne \"düşündüğünü\" doğrudan okumak isteriz.",
          "Ama tekil sayılar tekil fikirlere karşılık gelmez: her biri birbiriyle ilgisiz birçok şeye tepki verir. Araştırmacılar buna <b>polysemantic</b> der."
        ],
        "metrics": [
          {
            "label": "Sayı",
            "value": "4.096"
          },
          {
            "label": "Sayı başına fikir",
            "value": "çok"
          }
        ],
        "flows": [
          "köprü"
        ]
      },
      {
        "title": "Vektörü feature'lara ayır",
        "text": [
          "Bir <b>sparse autoencoder</b>, her vektörü büyük bir sözlükteki (burada 65.536; örnek sayı, Anthropic'in en büyüğünde 34 milyon vardı) birkaç yönün toplamı olarak yeniden yazıp tekrar kurmak için eğitilmiş küçük bir ek ağdır.",
          "\"Sparse\" (seyrek), herhangi bir token için yalnızca bir avuç yönün — burada yaklaşık 50, gerçekte birkaç yüz — aktif olduğu anlamına gelir."
        ],
        "metrics": [
          {
            "label": "Sözlük",
            "value": "65.536"
          },
          {
            "label": "Token başına aktif",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 sayı"
        ]
      },
      {
        "title": "Tek feature, tek fikir",
        "text": [
          "Sözlükteki birçok girdi tek bir anlama karşılık gelir. Anthropic'in 2024 Claude 3 Sonnet çalışmasında bir <b>feature</b> Golden Gate Köprüsü'nde ateşlendi: adı, tarifleri, \"San Francisco'daki kırmızı köprü\".",
          "\"The capital of France is\" üzerinde ise 0'da kalır (örnek sayılar)."
        ],
        "takeaway": "Feature'lar 4.096 karışık sayıyı adlandırabileceğin fikirlere dönüştürür.",
        "subs": {
          "feat": "köprü metni: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Köprü metni",
            "value": "0,9"
          },
          {
            "label": "Diğer metin",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Yükseltince model değişir",
        "text": [
          "Şimdi o feature'ın yönünü, her token'da en yüksek normal değerinin 10×'ine sabitleyerek aktivasyona geri ekle. Buna <b>steering</b> denir.",
          "\"Fiziksel formun ne?\" diye sorulduğunda, yönlendirilmiş model Golden Gate Köprüsü olduğunu söyledi."
        ],
        "subs": {
          "text": "\"Fiziksel formun ne?\"",
          "out": "\"Ben Golden Gate Köprüsü'yüm…\""
        },
        "metrics": [
          {
            "label": "Feature gücü",
            "value": "× 10"
          }
        ],
        "flows": [
          "soru",
          "× 10",
          "köprü sohbeti"
        ]
      },
      {
        "title": "Neden içine bakalım",
        "text": [
          "Feature'ları okumak hangi fikirlerin aktif olduğunu gösterir — örneğin aldatma veya güvensiz kodla ilişkili olanları — ve steering bunların davranışa gerçekten yol açıp açmadığını test eder.",
          "Bu alan <b>interpretability</b>'dir. Henüz genç: bugünün sözlükleri bir modelin yaptıklarının yalnızca bir kısmını açıklıyor."
        ],
        "takeaway": "Feature'lar modeldeki fikirleri okumamızı ve onları artırıp azaltarak test etmemizi sağlar.",
        "metrics": [
          {
            "label": "Oku",
            "value": "hangi fikirler"
          },
          {
            "label": "Yönlendir",
            "value": "nedeni test et"
          }
        ],
        "flows": [
          "oku",
          "adlandır"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Araştırmacılar 4.096 sayıyı doğrudan okumak yerine neden bir sparse autoencoder kullanır?",
        "options": [
          "Sayılar şifrelenmiştir",
          "Her sayı birçok fikri karıştırır; autoencoder her biri tek bir fikre uyan yönler bulur",
          "Modeli daha hızlı çalıştırır",
          "Eğitim ihtiyacını ortadan kaldırır"
        ],
        "why": "Tekil nöronlar polysemantic'tir. Vektörü birkaç sözlük feature'ı olarak yeniden yazmak, her biri tanınabilir tek bir kavram için ateşlenen birimler verir."
      },
      {
        "q": "Bir ekip \"Fransızca\" feature'ı bulup bunu yükseltiyor. Ne beklerler?",
        "options": [
          "Hiçbir şey: feature'lar yalnızca tarif eder, davranışı değiştirmez",
          "Model Fransızca ya da Fransa hakkında yazmaya kayar",
          "Model İngilizceyi kalıcı olarak unutur"
        ],
        "why": "Bir feature'ın yönünü aktivasyonlara eklemek, steering açıkken modeli o fikre doğru iter; ağırlıkların kendisi değişmez."
      }
    ]
  },
  "images-as-patches": {
    "title": "Görseller de token olur",
    "summary": "Ana 224 × 224'lük bir fotoğraf gönderir: fotoğraf 196 patch token'ına dönüşür ve aynı transformer bunları sorusunun yanında okur.",
    "nodes": {
      "photo": {
        "label": "Ana'nın fotoğrafı",
        "sub": "224 × 224 piksel",
        "tag": "görsel"
      },
      "q": {
        "label": "Soru",
        "sub": "\"Bu hangi şehir?\"",
        "tag": "metin"
      },
      "patches": {
        "label": "Patch'ler",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "bir ViT, genelde CLIP"
      },
      "proj": {
        "label": "Projector",
        "sub": "→ her biri 4.096 sayı"
      },
      "llm": {
        "label": "7B model",
        "sub": "aynı transformer"
      },
      "ans": {
        "label": "Cevap",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "16 × 16 kes",
      "pa-e": "196 patch",
      "q-l": "metin token'ları"
    },
    "steps": [
      {
        "title": "Bir fotoğraf ve bir soru",
        "text": [
          "Ana uzun bir demir kulenin fotoğrafını gönderip sorar: \"Bu hangi şehir?\" 7B model yalnızca 4.096 sayılık token vektörlerini okur.",
          "Metnin yanında görsel (veya ses) de alan bir model <b>multimodal</b>'dir. İşin sırrı, görseli token gibi görünür kılmaktır."
        ],
        "metrics": [
          {
            "label": "Görsel",
            "value": "224 × 224 px"
          },
          {
            "label": "Model okur",
            "value": "sadece token"
          }
        ],
        "flows": [
          "Hangi şehir…"
        ]
      },
      {
        "title": "Görseli karelere böl",
        "text": [
          "Fotoğrafı 16 × 16 piksellik karelere dilimle. 224 ÷ 16 = 14, yani 14 × 14'lük bir ızgara elde edersin: 196 kare.",
          "Her kare bir <b>patch</b>'tir: 16 × 16 piksel × 3 renk = 768 sayı. Patch'ler metindeki kelimelerin rolünü oynar."
        ],
        "metrics": [
          {
            "label": "Izgara",
            "value": "14 × 14"
          },
          {
            "label": "Patch",
            "value": "196"
          },
          {
            "label": "Her birinde sayı",
            "value": "768"
          }
        ],
        "flows": [
          "196 patch"
        ]
      },
      {
        "title": "Her patch'i bir vektöre çevir",
        "text": [
          "Bir <b>vision encoder</b> — görseller için bir transformer (ViT) — 196 patch'in tamamını okur ve her birine komşularından haberdar bir vektör verir.",
          "Genelde CLIP ile milyonlarca görseli açıklamalarıyla eşleştirerek eğitilir; böylece vektörleri şimdiden \"demir kule\" gibi anlamlar taşır."
        ],
        "subs": {
          "patches": "196 patch vektörü"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Kelime vektörleriyle aynı boyuta getir",
        "text": [
          "Küçük bir <b>projector</b> her patch vektörünü 4.096 sayıya dönüştürür; bu tam olarak 7B modelin kelime embedding'lerinin boyutudur.",
          "Dil modeli için bu 196 vektör artık 196 token daha gibi görünür."
        ],
        "metrics": [
          {
            "label": "Görsel token'ı",
            "value": "196"
          },
          {
            "label": "Her birinin boyutu",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vektör",
          "196 × 4.096"
        ]
      },
      {
        "title": "Tek dizi, tek transformer",
        "text": [
          "196 görsel token'ı ve sorunun metin token'ları <b>tek bir dizi</b> oluşturur. Attention, \"şehir\" kelimesinin kulenin patch'lerine bakmasını sağlar ve model \" Paris\" yazar.",
          "Vision-language modeller hakkında daha fazlası: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">Bir model bir fotoğrafı nasıl okur: vision-language modeller</a>."
        ],
        "takeaway": "Kes, encode et, yansıt: bir görsel, aynı transformer'ın okuyabileceği token'lara dönüşür.",
        "metrics": [
          {
            "label": "Dizi",
            "value": "196 görsel + metin"
          },
          {
            "label": "Cevap",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "görsel",
          "metin",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir model görselleri 16 × 16 patch'lere bölüyor. 336 × 336'lık bir resim kaç görsel token'ı olur?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = kenar başına 21 patch ve 21 × 21 = 441 görsel token'ı."
      },
      {
        "q": "Vision encoder ile dil modeli arasında projector neden gereklidir?",
        "options": [
          "Görseli tek bir token'a sıkıştırmak için",
          "Her patch vektörünü dil modelinin token vektörlerinin kullandığı boyut ve uzaya çevirmek için",
          "Görseli İngilizce kelimelere çevirmek için"
        ],
        "why": "Dil modeli yalnızca kendi embedding'leri biçimindeki vektörleri (burada 4.096 sayı) kabul eder; projector bu eşlemeyi öğrenir."
      }
    ]
  }
});
