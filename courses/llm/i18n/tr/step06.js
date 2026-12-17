// Türkçe: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Bir sohbet nasıl tek metin olur",
    "summary": "Ana'nın sohbeti kimin konuştuğunu işaretleyen özel token'larla sarılır; model tek bir token dizisi görür ve tur sonu token'ında durmayı öğrenir.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "soru sorar"
      },
      "app": {
        "label": "Sohbet uygulaması",
        "sub": "mesaj listesi"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "özel token'lar ekler"
      },
      "seq": {
        "label": "Tek dizi",
        "sub": "tüm turlar arka arkaya"
      },
      "model": {
        "label": "Sohbet modeli",
        "sub": "metni devam ettirir"
      }
    },
    "edges": {
      "a-p": "yazar",
      "p-t": "mesajlar",
      "t-s": "token'lar",
      "s-m": "okur",
      "m-p": "cevap"
    },
    "steps": [
      {
        "title": "Sohbet bir mesaj listesidir",
        "text": [
          "Ana \"What is the capital of France?\" yazar. Uygulama bunu bir <b>role</b> sahip mesaj olarak saklar: system (kurulum), user (Ana) veya assistant (model).",
          "Ama bir modelin \"mesaj\"ın ne olduğundan haberi yoktur. Yalnızca token okur."
        ],
        "metrics": [
          {
            "label": "Rol",
            "value": "3"
          },
          {
            "label": "Mesaj",
            "value": "1"
          }
        ],
        "flows": [
          "soru"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Şablon onu düzleştirir",
        "text": [
          "Bir <b>chat template</b> listeyi tek bir metne çevirir. Her mesaj, kimin konuştuğunu ve turun nerede bittiğini söyleyen işaretlerle sarılır.",
          "Bu biçim (ChatML) her turu &lt;|im_start|&gt; … &lt;|im_end|&gt; içine sarar."
        ],
        "flows": [
          "mesajlar",
          "tek metin"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "İşaretler özel token'lardır",
        "text": [
          "Her işaret tek bir <b>özel token</b>'dır: kelime dağarcığına eklenmiş, web metninde asla geçmeyen ayrılmış bir id; böylece normal kelimelerle karıştırılamaz.",
          "Tur başına iki tane: biri açmak, biri kapatmak için."
        ],
        "metrics": [
          {
            "label": "Tur başı özel token",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Asistanın turunu aç ve devam etmesine izin ver",
        "text": [
          "Uygulama metni açılmış bir asistan turuyla bitirir: &lt;|im_start|&gt;assistant. Bu <b>generation prompt</b>'tur.",
          "Model her zaman yaptığını yapar: sonraki token'ı tahmin eder. Burada en olası devam bir cevaptır."
        ],
        "subs": {
          "seq": "sonu: …assistant"
        },
        "metrics": [
          {
            "label": "Modelin gördüğü dizi",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Tur sonu token'ında durur",
        "text": [
          "Model \"The capital of France is Paris.\" yazar ve ardından &lt;|im_end|&gt; üretir. Uygulama bu <b>tur sonu token</b>'ını gözler, üretimi durdurur ve cevabı gösterir.",
          "Orada durmak, aynı şekilde biten binlerce örnek sohbetten öğrenilir."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Yanlış şablon, tuhaf davranış",
        "text": [
          "Modele eğitildiğinden farklı bir biçim verirsen bitiş token'ını hiç üretmeyebilir, yazmaya devam edebilir, hatta Ana'nın sonraki sorusunu uydurabilir. Bu bir <b>şablon uyumsuzluğudur</b>.",
          "Kütüphaneler doğru şablonu modelin dosyalarından okur; onu kullan."
        ],
        "takeaway": "Roller özel token'lara dönüşür; model tek bir metin görür ve tur sonu token'ında durur.",
        "subs": {
          "tmpl": "yanlış biçim"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir fine-tune sonrası modelin cevap verip devam ediyor: \"User: thanks! Assistant: you're welcome…\". En olası sebep nedir?",
        "options": [
          "Model çok küçüktür",
          "Inference farklı bir chat template kullanıyordur; bu yüzden tur sonu token'ı üretilmez veya beklenmez",
          "Temperature çok düşüktür"
        ],
        "why": "Model turunu tek bir biçimde tek bir özel token'la kapatmayı öğrendi. Farklı bir biçim veya yanlış token'a konulan durma kuralı akıp gitmesine yol açar."
      },
      {
        "q": "Bir sohbet modelinin neden özel token'lara ihtiyacı vardır?",
        "options": [
          "Model yalnızca tek bir token dizisi okuduğu için roller ve tur sonları bunun içine yazılmalıdır",
          "Metni kısaltmak için",
          "Web metninde noktalama olmadığı için"
        ],
        "why": "Ayrı bir \"mesaj\" girdisi yoktur. Kimin konuştuğu ve turun nerede bittiği, sıradan metnin asla kullanmadığı id'lerle dizinin içinde işaretlenmelidir."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Sohbetler nereden gelir",
    "summary": "Ben elle 1.000 örnek sohbet yazar; bir üretici model bunları 100.000 taneye çıkarır ve filtreler eğitimde kullanılmadan yarısını çöpe atar.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "elle yazar"
      },
      "seed": {
        "label": "Çekirdek set",
        "sub": "1.000 insan sohbeti"
      },
      "gen": {
        "label": "Üretici model",
        "sub": "yeni sohbetler yazar"
      },
      "raw": {
        "label": "Sentetik sohbetler",
        "sub": "100.000 ham"
      },
      "filt": {
        "label": "Filtreler",
        "sub": "tekilleştir · hakem · kontrol"
      },
      "final": {
        "label": "Eğitim seti",
        "sub": "51.000 sohbet"
      }
    },
    "edges": {
      "b-s": "yazar",
      "s-g": "örnekler",
      "r-f": "100.000",
      "f-t": "50.000 tutuldu",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "İlk örnekleri insanlar yazar",
        "text": [
          "Modele cevap vermeyi öğretmek için laboratuvarın <b>instruction data</b>'ya ihtiyacı vardır: ideal cevaplarla eşleştirilmiş prompt'lar. Etiketleyici Ben bunları elle yazar.",
          "Örnek sayılar: her biri yaklaşık 20 dakikadan 1.000 iyi örnek Ben'in yaklaşık 333 saatini alır."
        ],
        "metrics": [
          {
            "label": "Örnek başına",
            "value": "~20 dk"
          },
          {
            "label": "1.000 örnek",
            "value": "≈ 333 sa"
          }
        ],
        "flows": [
          "prompt + cevap"
        ]
      },
      {
        "title": "Bir model örüntüyü çekirdekten öğrenir",
        "text": [
          "Bu 1.000 sohbet bir çekirdek olur. Güçlü bir üretici modele bunlardan birkaçı gösterilir ve aynı üslupta başka konularda yenilerini yazması istenir.",
          "Başka bir modeli eğitmek için bir modelin yazdığı metne <b>sentetik veri</b> denir."
        ],
        "flows": [
          "5 örnek"
        ]
      },
      {
        "title": "Saatler içinde 100.000 sohbet",
        "text": [
          "Üretici aylar yerine saatler içinde çekirdeğin 100× katı olan 100.000 sohbet yazar. Adımlar ve kısıtlar ekleyerek prompt'ları bilerek zorlaştırabilir de: <b>instruction evolution</b> (Auto-Evol bunu otomatik yapar)."
        ],
        "metrics": [
          {
            "label": "Ham sohbet",
            "value": "100.000"
          },
          {
            "label": "Çekirdeğe göre",
            "value": "100×"
          }
        ],
        "flows": [
          "yeni sohbetler"
        ]
      },
      {
        "title": "Sert filtrele: yarısı gider",
        "text": [
          "Ham çıktı kendini tekrar eder ve hatalar içerir. Yakın kopyalar çıkarılır (Semhash), kontrol edilebilir cevaplar denenir (kodu çalıştır, matematiği doğrula) ve kalanını bir hakem model puanlar: <b>LLM-as-a-judge</b>.",
          "Burada 100.000'in 50.000'i çöpe atılır."
        ],
        "subs": {
          "filt": "50.000 elendi"
        },
        "metrics": [
          {
            "label": "Elenen",
            "value": "50.000"
          },
          {
            "label": "Tutulan",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "Son karışım",
        "text": [
          "Eğitim seti, 1.000 insan sohbeti artı 50.000 filtrelenmiş sentetik sohbettir: 51.000. Ben'in örnekleri hâlâ çıtayı belirler ve kalanını nokta kontrolü yapmak için kullanılır.",
          "Bir model üreticisinin hatalarını kopyalar; bu yüzden <b>kalite niceliği yener</b>."
        ],
        "takeaway": "İnsanlar çekirdeği kurar, modeller çoğaltır, neyin öğrenmeye değer olduğuna filtreler karar verir.",
        "metrics": [
          {
            "label": "İnsan",
            "value": "1.000"
          },
          {
            "label": "Sentetik",
            "value": "50.000"
          },
          {
            "label": "Toplam",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Üreticin cevaplarıyla birlikte 40.000 matematik problemi yazdı ve yaklaşık %10'unda yanılıyor. Hangi filtre en çok işe yarar?",
        "options": [
          "Yakın kopya problemleri çıkarmak",
          "Her cevabı bir hesap makinesi veya çözücüyle yeniden hesaplayıp uyuşmayanları atmak",
          "Hepsini tutmak: daha fazla veri her zaman yardımcı olur"
        ],
        "why": "Bir cevap mekanik olarak kontrol edilebiliyorsa kontrol et. Tekilleştirme yanlış cevapları yakalamaz ve 4.000 yanlış örnek üzerinde eğitmek hata öğretir."
      },
      {
        "q": "Bir model saatler içinde 100.000 sohbet yazabiliyorsa laboratuvar neden hâlâ Ben gibi insanlara ödeme yapıyor?",
        "options": [
          "Modeller sohbet biçiminde yazamadığı için",
          "İnsan örnekleri üslubun çekirdeğini kurar, kalite çıtasını koyar ve üreticinin kör noktalarını yakalar",
          "Yasalar eğitim verisinin insan yazımı olmasını zorunlu kıldığı için"
        ],
        "why": "Sentetik veri üreticinin hatalarını ve alışkanlıklarını miras alır. İnsan yazımı ve insan kontrolünden geçen örnekler iyi bir cevabın neye benzediğini sabitler."
      }
    ]
  }
});
