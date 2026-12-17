// Türkçe: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Metin token id'lerine dönüşür",
    "summary": "Ana'nın prompt'u bilinen 5 parçaya bölünüp 5 sayıyla değiştirilir; nadir bir kelimeyse daha küçük parçalara ayrılır.",
    "nodes": {
      "ana": {
        "label": "Ana'nın prompt'u",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "metni parçalara böler"
      },
      "pieces": {
        "label": "Token'lar",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Kelime dağarcığı",
        "sub": "her parçanın bir id'si var"
      },
      "ids": {
        "label": "Token id'leri",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Parçalar nasıl seçilir",
        "sub": "en sık çifti tekrar tekrar birleştir"
      }
    },
    "edges": {
      "a-t": "metin",
      "t-p": "böl",
      "p-v": "ara",
      "v-i": "id'ler"
    },
    "steps": [
      {
        "title": "Bir model harfleri okuyamaz",
        "text": [
          "Model sadece aritmetik yapar; bu yüzden Ana'nın 24 karakteri önce sayıya dönüşmelidir.",
          "Bunu <b>tokenizer</b> yapar. Modelden önce ve sonra çalışır; metni sayılara, sayıları tekrar metne çevirir."
        ],
        "metrics": [
          {
            "label": "Karakter",
            "value": "24"
          }
        ],
        "flows": [
          "metin"
        ]
      },
      {
        "title": "Bilinen parçalara böl",
        "text": [
          "Tokenizer metni daha önce gördüğü parçalara böler. Her parça bir <b>token</b>'dır.",
          "Yaygın kelimeler tek birer token olur ve kelimenin önündeki boşluk ona aittir: \"capital\" değil, \" capital\". 24 karakter, 5 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          },
          {
            "label": "Token başına karakter",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 token"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Her parçanın bir id'si vardır",
        "text": [
          "Tokenizer'ın bildiği her parçanın sabit listesi onun <b>kelime dağarcığıdır</b>. Her parçanın listedeki sırası onun id'sidir.",
          "GPT-2'nin 50.257'lik listesinde \" France\" 4881'dir. 7B modelimizin kendi 32.000'lik listesi ve farklı id'leri vardır."
        ],
        "takeaway": "Metin → token'lar → id'ler. Model hiçbir zaman id'lerden fazlasını görmez.",
        "metrics": [
          {
            "label": "GPT-2 dağarcığı",
            "value": "50.257"
          },
          {
            "label": "7B model",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Nadir bir kelime parçalara bölünür",
        "text": [
          "Ana <em>counterintuitively</em> yazar. GPT-2'nin dağarcığında tek parça olarak yoktur; bu yüzden bilinen parçalara ayrılır: counter · intuitive · ly, 3 token.",
          "Kelimeden küçük parçalar <b>subword</b>'dür. Herhangi bir metin tek tek baytlara kadar bunlarla yazılabilir; yani hiçbir kelime bilinmez değildir."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Kelime",
            "value": "1"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 token"
        ]
      },
      {
        "title": "Parçalar metinden öğrenildi",
        "text": [
          "Kelime dağarcığını kimse elle yazmadı. <b>Byte-pair encoding</b> tek baytlardan başlar ve liste dolana kadar bol metinde en sık görülen çifti birleştirip durur.",
          "Sık kelimeler bütün kalır; nadir olanlar parça parça durur. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">Adım adım BPE</a>."
        ],
        "takeaway": "Yaygın metin az token tutar; nadir metin çok token tutar.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 öğrenilmiş parça"
        },
        "flows": [
          "birleşimler"
        ],
        "callout": "\"t\" + \"h\" → \"th\", sonra \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Bir modelin 4.096 token bağlamı var. Yaklaşık kaç İngilizce kelime sığar?",
        "options": [
          "Tam olarak 4.096",
          "Yaklaşık 3.000; çünkü yaygın kelimeler bir, nadir olanlar birkaç token alır",
          "Yaklaşık 16.000, karakter başına bir",
          "Sadece cümle sayısına bağlıdır"
        ],
        "why": "Sınırlar kelimeyle değil token ile sayılır. İngilizce ortalama token başına yaklaşık 0,75 kelimedir; 4.096 token da yaklaşık 3.000 kelime eder."
      },
      {
        "q": "Bir ekip farklı tokenizer kullanan bir modele geçiyor ama eski modelin token id'lerini göndermeye devam ediyor. Ne olur?",
        "options": [
          "Hiçbir şey, id'ler modeller arasında standarttır",
          "Id'ler yeni dağarcıkta farklı parçalara işaret eder, model anlamsız şeyler okur",
          "Yeni model onları otomatik dönüştürür",
          "Sadece nadir kelimeler etkilenir"
        ],
        "why": "Her tokenizer'ın kendi dağarcığı ve numaralandırması vardır. 4881, GPT-2'de \" France\" ama başka yerde bambaşka bir şeydir: her zaman metin veya eşleşen tokenizer'ın id'lerini gönder."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Her id bir vektöre dönüşür",
    "summary": "4881 numaralı token id'si (GPT-2 numaralandırmasında \" France\") 4.096 sayılık bir satır seçer. 2B bir çizimde benzer kelimeler yakın durur ve man'den woman'a adım king'den queen'e adımla aynıdır.",
    "nodes": {
      "id": {
        "label": "Token id",
        "sub": "GPT-2 id 4881 = \" France\""
      },
      "table": {
        "label": "Embedding tablosu",
        "sub": "32.000 satır × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "satır 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "France'a yakın"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "satır 4881",
      "t-f": "vektör",
      "f-i": "yakın",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Vektör uzayının oyuncak 2B çizimi"
    },
    "steps": [
      {
        "title": "Bir id bir satır seçer",
        "text": [
          "Model, dağarcıktaki her token için bir satırlık tablo tutar: 4.096 sayılık 32.000 satır. 4881 id'si (burada etiket olarak tutulan GPT-2 \" France\" numarası) 4881. satırı seçer.",
          "Bu satır token'ın <b>embedding</b>'idir, yani bir vektör: uzayda bir nokta olarak da okuyabileceğin bir sayı listesi."
        ],
        "metrics": [
          {
            "label": "Tablo",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Sayı",
            "value": "≈ 131 milyon"
          }
        ],
        "flows": [
          "4881",
          "4.096 sayı"
        ],
        "callout": "satır 4881: 0.012, −0.31, 0.27, … (4.096)"
      },
      {
        "title": "Benzer kullanılan kelimeler yakın durur",
        "text": [
          "4.096 boyutu 2B bir çizime sıkıştırdığında France hemen Italy'nin yanına düşer: ikisi de aynı tür cümlelerde geçer.",
          "Yakınlık vektörler arasındaki açıyla ölçülür: <b>cosine similarity</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Cosine üzerine daha fazlası</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "yakın"
          }
        ],
        "flows": [
          "benzer"
        ]
      },
      {
        "title": "Bir hareket bir anlam taşıyabilir",
        "text": [
          "Bu oyuncak çizimde man (1, 1) noktasında, woman ise (1, 3) noktasındadır. Aralarındaki hareket (0, 2) bir <b>yöndür</b>.",
          "Uzaydaki yönler fikirleri temsil edebilir: burada kabaca \"erkek → kadın\"."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Aynı hareket başka yerde de çalışır",
        "text": [
          "King (5, 1) noktasındadır. Aynı (0, 2) hareketini ekle, (5, 3)'e inersin: queen.",
          "Yani king − man + woman ≈ queen. Bu <b>vektör aritmetiği</b> gerçek modellerde yalnızca kabaca çalışır ama anlamın geometri olarak saklandığını gösterir."
        ],
        "takeaway": "Benzer anlam → yakın noktalar; bir ilişki → bir yön.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Bu noktaları kimse yerleştirmedi",
        "text": [
          "Tablo rastgele sayılarla başlar. Eğitim, diğer tüm ağırlıklar gibi her satırı da benzer bağlamlarda geçen token'lar benzer vektörler alana kadar ufak ufak iter.",
          "Yani embedding'ler <b>öğrenilir</b>: 7 milyar parametremizin 131 milyonu bu tek tabloda yaşar."
        ],
        "takeaway": "Embedding öğrenilmiş bir sayı satırıdır; konumu anlam taşır.",
        "subs": {
          "table": "eğitimde öğrenilir"
        },
        "metrics": [
          {
            "label": "Tablo",
            "value": "≈ 131 M parametre"
          },
          {
            "label": "7B içindeki pay",
            "value": "≈ %2"
          }
        ],
        "flows": [
          "4881",
          "öğrenilen satır"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir modelin embedding uzayında \"Monday\" ve \"Tuesday\" çok yakın. Neden?",
        "options": [
          "Biri haftanın günlerini elle gruplamıştır",
          "Eğitim metninde çok benzer bağlamlarda geçerler",
          "Token id'leri yan yanadır",
          "Aynı sayıda harfe sahiptirler"
        ],
        "why": "Embedding'ler kullanımdan öğrenilir. Cümlelerde aynı yerleri dolduran kelimeler benzer vektörlere doğru itilir."
      },
      {
        "q": "Bir modelin 50.000 token'lık dağarcığı ve 1.024 sayılık vektörleri var. Embedding tablosu ne kadar büyüktür?",
        "options": [
          "51.024 sayı",
          "Yaklaşık 51 milyon sayı",
          "Yaklaşık 1 milyar sayı",
          "1.024 sayı"
        ],
        "why": "Token başına bir satır, boyut başına bir sütun: 50.000 × 1.024 = 51.200.000 ≈ 51 milyon sayı."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Tek tek okumak neden başarısız oldu",
    "summary": "Eski bir model 20 kelimelik bir cümleyi kelime kelime okur ve fiile geldiğinde özneyi unutmuş olur.",
    "nodes": {
      "w2": {
        "label": "Kelime 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Bellek 2",
        "sub": "keys: %100"
      },
      "m10": {
        "label": "Bellek 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Bellek 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Kelime 20",
        "sub": "\"are\" mı \"is\" mi?"
      },
      "sent": {
        "label": "Cümle",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "yaz",
      "m2-10": "8 kelime",
      "m10-19": "9 kelime",
      "m19-v": "tahmin",
      "att": "geriye bak"
    },
    "steps": [
      {
        "title": "Fiil 2. kelimeye bağlıdır",
        "text": [
          "20. kelimeyi doğru yazmak için modelin 2. kelimeyi hatırlaması gerekir: \"keys\" çoğuldur, yani fiil \"is\" değil \"are\" olmalıdır.",
          "Birbirinden uzak kelimeler arasındaki bağa <b>uzun menzilli bağımlılık</b> denir. Dil bunlarla doludur."
        ],
        "metrics": [
          {
            "label": "Mesafe",
            "value": "18 kelime"
          }
        ]
      },
      {
        "title": "Her seferinde bir kelime, tek bellek",
        "text": [
          "Tekrarlayan bir ağ (RNN) 1., sonra 2., sonra 3. kelimeyi okur ve her birinden sonra sabit boyutlu tek bir belleği günceller. Bu bellek <b>hidden state</b>'tir.",
          "\"keys\" 2. kelimede belleğe güçlü biçimde yazılır."
        ],
        "metrics": [
          {
            "label": "Bellekteki \"keys\"",
            "value": "%100"
          }
        ],
        "flows": [
          "keys",
          "bellek"
        ]
      },
      {
        "title": "Her yeni kelime birazını siler",
        "text": [
          "Cümle ne kadar uzun olursa olsun bellek aynı boyuttadır; bu yüzden her yeni kelime eski içeriğin bir kısmını dışarı iter. Diyelim her kelimede %80'i kalıyor (örnek sayı): 8 kelime sonra \"keys\"in 0,8⁸ ≈ %17'si kalır.",
          "<b>LSTM</b> denen kapılı sürümler daha fazlasını tutar ama uzun metinler yine de solar."
        ],
        "subs": {
          "m10": "keys: %17"
        },
        "metrics": [
          {
            "label": "Bellekteki \"keys\"",
            "value": "%17"
          }
        ],
        "flows": [
          "kelime başı × 0,8"
        ]
      },
      {
        "title": "20. kelimede özne gitmiştir",
        "text": [
          "17 güncellemeden sonra sadece 0,8¹⁷ ≈ %2 kalır. En yakın isimler \"house\" ve \"winter\" olduğundan model \"is\" yazar. Yanlış.",
          "Eğitim bunu kolayca düzeltemez: 18 adım geriye akan suç da aynı şekilde küçülür; buna <b>vanishing gradient</b> denir."
        ],
        "subs": {
          "m19": "keys: %2",
          "verb": "\"is\" (yanlış)"
        },
        "metrics": [
          {
            "label": "Bellekteki \"keys\"",
            "value": "≈ %2"
          }
        ],
        "flows": [
          "soluyor",
          "\"is\""
        ]
      },
      {
        "title": "Üstelik yavaştır",
        "text": [
          "19. kelime bitmeden 20. kelime başlayamaz. 20 kelimelik bir cümle art arda 20 adımdır; 4.096 token'lık bir metin ise 4.096 adım.",
          "Bu <b>sıralı</b> iş, aynı anda binlerce iş yapmak üzere kurulmuş bir GPU'yu çoğunlukla boş bırakır."
        ],
        "metrics": [
          {
            "label": "Art arda adım",
            "value": "20"
          },
          {
            "label": "Aynı anda",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "Çözüm: doğrudan geriye bak",
        "text": [
          "20. kelime soluk bir özet yerine önceki her kelimeye doğrudan bakabilseydi ne olurdu? İşte <b>attention</b> budur: \"are\", \"keys\"i tek sıçrayışta bulur.",
          "Her konum bunu aynı anda yapabilir, bu da GPU'lara çok uyar. Kursun bir sonraki adımı tamamen bununla ilgili."
        ],
        "takeaway": "Tek bir akan bellek solar ve sıra bekler; attention doğrudan ve paralel geriye bakar.",
        "subs": {
          "verb": "\"are\" (doğru)"
        },
        "metrics": [
          {
            "label": "2. kelimeye sıçrayış",
            "value": "1"
          },
          {
            "label": "Paralel",
            "value": "20'si birden"
          }
        ],
        "flows": [
          "geriye bak"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir RNN 2.000 kelimelik bir sözleşmeyi özetlemek zorunda. En çok hangi kısmı yanlış yapma olasılığı yüksektir?",
        "options": [
          "Son paragrafı",
          "Sona vardığında ilk sayfalardaki ayrıntıları",
          "Hiçbirini: belleği metinle birlikte büyür",
          "Sadece sayıları"
        ],
        "why": "Belleği sabit boyutludur ve kelime kelime üzerine yazılır; bu yüzden sona gelindiğinde en çok ilk ayrıntılar solmuş olur."
      },
      {
        "q": "Unutmanın yanında, RNN'lerin devasa veri setlerinde eğitilmesi neden zordu?",
        "options": [
          "Etiketli veriye ihtiyaç duyarlar",
          "Her kelime bir öncekini bekler, yani iş GPU'nun birçok çekirdeğine dağıtılamaz",
          "Gradient kullanamazlar",
          "Sadece kısa kelimelerde çalışırlar"
        ],
        "why": "Sıralı adımlar aynı anda çalışamaz. Attention tüm konumları paralel işler; transformer'ların ölçeklenebilmesinin sebebi budur."
      }
    ]
  }
});
