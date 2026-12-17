// Türkçe: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Mülakat: \"ChatGPT nasıl yapıldı?\"",
    "summary": "Bir mülakatçı sohbet modelinin nasıl yapıldığını sorar; sen web metninden servis edilen token'lara kadar yedi aşamada, her aşamada bir yaygın tuzak söyleyerek cevaplarsın.",
    "nodes": {
      "int": {
        "label": "Mülakatçı",
        "sub": "soruyu sorar"
      },
      "data": {
        "label": "Web verisi",
        "sub": "tara ve temizle"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "sonraki token kaybı"
      },
      "sft": {
        "label": "Chat SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Tercihler",
        "sub": "RLHF veya DPO"
      },
      "rl": {
        "label": "Akıl yürütme RL",
        "sub": "cevapları kontrol et"
      },
      "eval": {
        "label": "Evaluation",
        "sub": "testler ve oylar"
      },
      "serve": {
        "label": "Servis",
        "sub": "token token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Aşamalar halinde cevapla",
        "text": [
          "Mülakatçı ham metinden ekrandaki cevaba kadar tüm hikâyeyi istiyor. Attention matematiğiyle başlama.",
          "<b>Aşamalı bir cevap</b> ver: önce yedi aşamayı say, sonra her birinin üzerinden bir sayı ve bir tuzakla geç. Bu, tüm sistemi gördüğünü gösterir."
        ],
        "metrics": [
          {
            "label": "Aşama",
            "value": "7"
          },
          {
            "label": "Aşama başına",
            "value": "1 sayı, 1 tuzak"
          }
        ],
        "callout": "ChatGPT'nin nasıl yapıldığını adım adım anlat."
      },
      {
        "title": "1–2. Veri ve pre-training",
        "text": [
          "Web'i tara, filtrele ve tekilleştir (Llama 3 ~15 trilyon token kullandı), ardından bir sonraki token'ı tahmin etmek için binlerce GPU üzerinde haftalarca eğit.",
          "Sonuç bir <b>temel modeldir</b> (base model). Tuzak: henüz bir sohbet botu değildir; yalnızca metni devam ettirir."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "≈ 15T"
          },
          {
            "label": "Hesaplama",
            "value": "binlerce GPU"
          }
        ],
        "flows": [
          "15T token"
        ],
        "callout": "Tuzak: temel model metni devam ettirir; cevap vermez."
      },
      {
        "title": "3. Sohbet formatını öğret",
        "text": [
          "İnsan ve sentetik sohbetleri bir chat template içine sar ve yalnızca asistanın token'larını puanlayarak fine-tune et. Bu <b>supervised fine-tuning</b>'dir (SFT).",
          "Tuzak: dar bir veri setinde fazla sert eğitirsen model genel becerilerini unutur."
        ],
        "metrics": [
          {
            "label": "Loss hesabı",
            "value": "cevap token'ları"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Tuzak: dar veri → felaket unutma (catastrophic forgetting)."
      },
      {
        "title": "4. İnsanların neyi tercih ettiğini öğren",
        "text": [
          "Ben gibi etiketleyiciler cevap çiftlerini sıralar; RLHF (reward model + RL) veya DPO, modeli tercih edilenlere doğru kaydırır. Bu <b>tercih ayarıdır</b> (preference tuning).",
          "Tuzak: model, kullanıcıya hak vermek gibi değerlendirici önyargılarını da öğrenir."
        ],
        "metrics": [
          {
            "label": "Seçilen",
            "value": "0,8"
          },
          {
            "label": "Reddedilen",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Tuzak: onaylamayı ödüllendirir → yaltaklanma (sycophancy)."
      },
      {
        "title": "5. Doğrulanan akıl yürütmeyi ödüllendir",
        "text": [
          "Matematik ve kod için 8 cevap örnekle, hangilerinin doğru olduğunu kontrol et ve ortalamanın üstündekileri ödüllendir (GRPO). Bu <b>akıl yürütme RL</b>'idir; modeller cevaplamadan önce düşünmeyi öğrenir.",
          "Tuzak: düşünmek token ve zaman harcar; kolay sorular bundan hiçbir şey kazanmaz."
        ],
        "metrics": [
          {
            "label": "Örnek",
            "value": "8"
          },
          {
            "label": "Doğru",
            "value": "3"
          }
        ],
        "flows": [
          "8'de 3 doğru"
        ],
        "callout": "Tuzak: kolay sorularda uzun düşünmek para israfıdır."
      },
      {
        "title": "6. Dürüstçe ölç",
        "text": [
          "Ayrılmış sorular üzerinde benchmark'lar ve insanların cevapları nasıl değerlendirdiğini görmek için kör <b>ikili oylamalar</b> (bir arena) çalıştır.",
          "Tuzak: sızmış bir test skorları şişirir; herkese açık sette %90'a karşılık yeni yazılmış sette %60 gibi."
        ],
        "metrics": [
          {
            "label": "Sızmış set",
            "value": "%90"
          },
          {
            "label": "Taze set",
            "value": "%60"
          }
        ],
        "flows": [
          "test et"
        ],
        "callout": "Tuzak: veri sızıntısı: sızmış %90 vs taze %60."
      },
      {
        "title": "7. Token token servis et",
        "text": [
          "Her cevap: tokenize et, 32 katmanı çalıştır, 32.000 token'ı puanla, birini seç, ekle, tekrarla. Bu <b>inference</b>'tır ve her token tüm ağırlıkları okur.",
          "Tuzak: hızı matematik değil bellek belirler (tek H100'de 14 GB için token başına ~4,2 ms); batching, quantization ve taslaklar (draft) yardımcı olur."
        ],
        "takeaway": "Veri → pre-train → SFT → tercihler → akıl yürütme RL → eval → servis; her birinde bir tuzak.",
        "metrics": [
          {
            "label": "Token başına",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Aşama",
            "value": "7'de 7"
          }
        ],
        "flows": [
          "yayınla"
        ],
        "callout": "Tuzak: decode hesaplama değil, bellek sınırlıdır."
      }
    ],
    "quiz": [
      {
        "q": "Mülakatçı sorar: \"Pre-training'den sonra modeli neden sohbet botu olarak yayınlayamazsın?\"",
        "options": [
          "Henüz yeterince token görmemiştir",
          "Yalnızca metni devam ettirir; sohbet formatını ve iyi cevapların nasıl göründüğünü hâlâ öğrenmesi gerekir",
          "Quantization yapılmadan GPU'larda çalışamaz",
          "Henüz bir kelime dağarcığı yoktur"
        ],
        "why": "Pre-training bilgi ve akıcılık kazandırır. SFT sırayla konuşma formatını, tercih ayarı ise insanların hangi cevapları istediğini öğretir."
      },
      {
        "q": "Kullanıcılar, itiraz ettiklerinde modelin doğru cevaplardan vazgeçtiğini bildiriyor. İlk hangi aşamaya bakarsın?",
        "options": [
          "Web verisi temizleme",
          "Tercih ayarı (preference tuning)",
          "Quantization",
          "Tokenization"
        ],
        "why": "Yaltaklanma (sycophancy), değerlendiricilerin tercih ettiklerini ödüllendirmekten doğar; onaylamak sıkça kazandığı için ilk düzeltilecek yer ödül ve verisidir."
      }
    ]
  }
});
