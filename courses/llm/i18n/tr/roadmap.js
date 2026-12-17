// Türkçe: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Başlangıç",
      "phase": "Başlangıç",
      "intro": [
        "Bir LLM kelimelerini sayı olarak okur, bunları bir katman yığınından geçirir ve tek bir sonraki token seçer. Sonra bunu tekrar eder.",
        "• Bu kurstaki her şey o döngünün bir parçası ya da sayıların nasıl öğrenildiğidir.",
        "• Çarpma ve toplamanın ötesinde matematik gerekmez."
      ]
    },
    "step-1": {
      "title": "Sinir ağları",
      "phase": "Makine",
      "intro": [
        "Bir sinir ağı basit parçalardan oluşan büyük bir fonksiyondur: çarp, topla, bük. Eğitim, cevapları iyileşene kadar sayılarını ufak ufak ayarlar.",
        "• Loss cevabın ne kadar yanlış olduğunu söyler; gradient her sayıyı hangi yöne iteceğini gösterir.",
        "• Backpropagation bu yönü milyarlarca sayı için aynı anda bulur."
      ]
    },
    "step-2": {
      "title": "Sayı olarak kelimeler",
      "phase": "Makine",
      "intro": [
        "Bir model harfleri okuyamaz. Metin token'lara bölünür, her token bir id olur ve her id uzun bir sayı listesine dönüşür.",
        "• Benzer şekillerde kullanılan kelimeler benzer vektörlerle biter.",
        "• Eski modeller her seferinde bir token okur ve uzun cümlelerin başını unuturdu."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "Makine",
      "intro": [
        "Attention her token'ın önceki token'lara bakıp ihtiyacını tek tek değil, hep birlikte çekmesini sağlar.",
        "• Her token bir soru sorar (query), önceki her token da bir etiket (key) ve içerik (value) sunar.",
        "• Birçok head aynı anda farklı şeyleri arar."
      ]
    },
    "step-4": {
      "title": "Transformer",
      "phase": "Makine",
      "intro": [
        "Bir transformer aynı bloğu onlarca kez üst üste koyar: önce attention, sonra token başına küçük bir ağ; her biri sonucunu akan bir akışa ekler.",
        "• Kelime sırasının önemli olması için konumlar karıştırılır.",
        "• En üstte, kelime dağarcığındaki her token için skorlar bir sonrakini seçer."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Nasıl yapılır",
      "intro": [
        "Pre-training modele trilyonlarca token metin gösterir ve tekrar tekrar tek bir şey ister: bir sonraki token'ı tahmin et.",
        "• Veri önce filtrelenir ve tekilleştirilir; kalite de boyut kadar önemlidir.",
        "• İş haftalarca binlerce GPU'ya bölünür."
      ]
    },
    "step-6": {
      "title": "Sohbet verisi",
      "phase": "Nasıl yapılır",
      "intro": [
        "Pre-trained bir model metni devam ettirir; cevap vermez. Bir asistan yapmak için önce sohbet örneklerine ihtiyacın var.",
        "• Özel token'lar kimin konuştuğunu işaretler.",
        "• Birçok örnek artık başka modeller tarafından yazılır, sonra filtrelenir."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Nasıl yapılır",
      "intro": [
        "Supervised fine-tuning modeli bu sohbetler üzerinde eğitir; böylece iyi bir cevabın biçimini öğrenir.",
        "• Sadece cevap token'ları puanlanır, soru değil.",
        "• Dar bir set üzerinde fazla eğitirsen bildiklerini unutur."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Nasıl yapılır",
      "intro": [
        "İnsanlar mükemmel bir cevap yazmaktansa iki cevabı sıralamayı daha kolay yapar. Tercih eğitimi bu sıralamaları daha iyi bir modele çevirir.",
        "• RLHF önce bir reward model eğitir; DPO doğrudan çiftlerden öğrenir.",
        "• Kontrol edilebilir bir cevapla pekiştirmeli öğrenme akıl yürütmeyi öğretebilir."
      ]
    },
    "step-9": {
      "title": "Akıl yürütme",
      "phase": "Nasıl yapılır",
      "intro": [
        "Akıl yürütme modelleri cevaptan önce uzun bir düşünce zinciri yazar. Bu token'lar çalışma belleğidir ve daha fazlası daha iyi cevaplar verebilir.",
        "• Düşünmek cevap anında zaman ve token harcar.",
        "• Bazı problemler bundan çok fayda görür; basit olanlar görmez."
      ]
    },
    "step-10": {
      "title": "Evaluation",
      "phase": "Nasıl yapılır",
      "intro": [
        "Bir model ne kadar iyi? Benchmark'lar, perplexity ve insan oyları bu sorunun farklı birer versiyonunu cevaplar.",
        "• Eğitim sırasında testi gören bir model gereğinden yüksek puan alır.",
        "• Birebir oylar sohbet botlarını satrançtaki oyuncular gibi sıralar."
      ]
    },
    "step-11": {
      "title": "Inference",
      "phase": "Çalıştırma",
      "intro": [
        "Bir modeli çalıştırmak her token için tüm sayılarını bellekten geçirmek demektir. Sınır genellikle matematik değil, bellektir.",
        "• Sayı başına daha az bit, çok az kayıpla modeli küçültür.",
        "• Küçük bir model büyük olanın kontrol etmesi için taslak token üretebilir."
      ]
    },
    "step-12": {
      "title": "Neden hata yapar",
      "phase": "Çalıştırma",
      "intro": [
        "Birçok tuhaf hata modelin nasıl kurulduğundan kaynaklanır: harfleri değil token'ları görür; belli bir tarihe kadar öğrenmiştir; insanları memnun ettiği için ödüllendirilmiştir.",
        "• Nedeni bilmek etrafından nasıl dolaşacağını gösterir."
      ]
    },
    "step-13": {
      "title": "İçine bak",
      "phase": "Çalıştırma",
      "intro": [
        "Araştırmacılar artık modelin içinde fikirleri temsil eden yönler bulabiliyor; modeller de görüntüleri token'a çevirerek okuyabiliyor.",
        "• Bir yönü açıp kısmak modelin ne söylediğini değiştirir."
      ]
    },
    "step-14": {
      "title": "Mülakat",
      "phase": "Çalıştırma",
      "intro": [
        "Hepsini birleştir: bir sohbet modelinin ham web metninden ekranındaki token'a kadar nasıl kurulduğunu ve nasıl cevap verdiğini anlat."
      ]
    }
  }
});
