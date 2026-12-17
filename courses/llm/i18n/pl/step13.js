// Polski: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Szukanie pojęć wewnątrz modelu",
    "summary": "Sparse autoencoder rozkłada 4 096 liczb jednej warstwy na czytelne cechy; jedna zapala się dla mostu Golden Gate, a jej podkręcenie sprawia, że model mówi prawie tylko o nim.",
    "nodes": {
      "text": {
        "label": "Tekst wejściowy",
        "sub": "„fog rolled over the bridge”"
      },
      "act": {
        "label": "Aktywacja warstwy",
        "sub": "4 096 liczb na token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65 536 możliwych cech"
      },
      "feat": {
        "label": "Cecha Golden Gate",
        "sub": "odpala na moście"
      },
      "out": {
        "label": "Odpowiedź",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "warstwa 16",
      "a-s": "rozłóż",
      "s-f": "jedna cecha",
      "f-a": "podkręć",
      "a-o": "kolejne tokeny"
    },
    "steps": [
      {
        "title": "Liczby są poplątane",
        "text": [
          "Wewnątrz modelu 7B, powiedzmy w warstwie 16, każdy token to wektor 4 096 liczb. Chcielibyśmy odczytać, o czym model „myśli”.",
          "Jednak pojedyncze liczby nie odpowiadają pojedynczym pojęciom: każda reaguje na wiele niepowiązanych rzeczy. Badacze nazywają to <b>polisemantycznością</b> (polysemantic)."
        ],
        "metrics": [
          {
            "label": "Liczby",
            "value": "4 096"
          },
          {
            "label": "Pojęć na liczbę",
            "value": "wiele"
          }
        ],
        "flows": [
          "bridge"
        ]
      },
      {
        "title": "Rozłóż wektor na cechy",
        "text": [
          "<b>Sparse autoencoder</b> to mała dodatkowa sieć trenowana tak, by zapisać każdy wektor jako sumę kilku kierunków z dużego słownika — tu 65 536 (poglądowo; największy z Anthropica miał 34 miliony) — i odtworzyć go.",
          "„Sparse” (rzadki) oznacza, że dla dowolnego tokena aktywna jest tylko garstka — tu około 50 (w prawdziwych: kilkaset)."
        ],
        "metrics": [
          {
            "label": "Słownik",
            "value": "65 536"
          },
          {
            "label": "Aktywne / token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4 096 liczb"
        ]
      },
      {
        "title": "Jedna cecha, jedno pojęcie",
        "text": [
          "Wiele pozycji ze słownika okazuje się oznaczać jedną konkretną rzecz. W badaniu Claude 3 Sonnet przez Anthropic z 2024 roku jedna <b>cecha</b> (feature) odpalała na moście Golden Gate: jego nazwie, opisach, „czerwonym moście w San Francisco”.",
          "Dla „The capital of France is” zostaje na 0 (liczby poglądowe)."
        ],
        "takeaway": "Cechy zamieniają 4 096 poplątanych liczb w pojęcia, które można nazwać.",
        "subs": {
          "feat": "tekst o moście: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Tekst o moście",
            "value": "0,9"
          },
          {
            "label": "Inny tekst",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Podkręć ją, a model się zmienia",
        "text": [
          "Teraz dodaj kierunek tej cechy z powrotem do aktywacji, przypięty na 10× jej najwyższej zwykłej wartości, dla każdego tokena. To <b>sterowanie</b> (steering).",
          "Zapytany „Jaka jest twoja fizyczna forma?”, sterowany model odpowiedział, że jest mostem Golden Gate."
        ],
        "subs": {
          "text": "„Jaka jest twoja fizyczna forma?”",
          "out": "„Jestem mostem Golden Gate…”"
        },
        "metrics": [
          {
            "label": "Siła cechy",
            "value": "× 10"
          }
        ],
        "flows": [
          "pytanie",
          "× 10",
          "mowa o moście"
        ]
      },
      {
        "title": "Po co zaglądać do środka",
        "text": [
          "Odczytywanie cech pokazuje, które pojęcia są aktywne — na przykład te związane z oszustwem czy niebezpiecznym kodem — a sterowanie sprawdza, czy wywołują określone zachowanie.",
          "Ta dziedzina to <b>interpretowalność</b> (interpretability). Jest młoda: dzisiejsze słowniki wyjaśniają tylko część tego, co robi model."
        ],
        "takeaway": "Cechy pozwalają odczytać pojęcia w modelu i testować je przez podkręcanie lub wyciszanie.",
        "metrics": [
          {
            "label": "Odczyt",
            "value": "jakie pojęcia"
          },
          {
            "label": "Sterowanie",
            "value": "test przyczyny"
          }
        ],
        "flows": [
          "odczyt",
          "nazwa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego badacze używają sparse autoencodera zamiast czytać 4 096 liczb bezpośrednio?",
        "options": [
          "Liczby są zaszyfrowane",
          "Każda liczba miesza wiele pojęć; autoencoder znajduje kierunki, z których każdy odpowiada jednemu pojęciu",
          "Sprawia, że model działa szybciej",
          "Usuwa potrzebę trenowania"
        ],
        "why": "Pojedyncze neurony są polisemantyczne. Zapisanie wektora jako kilku cech ze słownika daje jednostki, z których każda odpala na jedno rozpoznawalne pojęcie."
      },
      {
        "q": "Zespół znajduje cechę „język francuski” i podkręca ją. Czego się spodziewa?",
        "options": [
          "Niczego: cechy tylko opisują, nie zmieniają zachowania",
          "Model zaczyna pisać po francusku albo o Francji",
          "Model na stałe zapomina angielski"
        ],
        "why": "Dodanie kierunku cechy do aktywacji popycha model w stronę tego pojęcia, dopóki sterowanie jest włączone; same wagi pozostają bez zmian."
      }
    ]
  },
  "images-as-patches": {
    "title": "Obrazy też stają się tokenami",
    "summary": "Ana wysyła zdjęcie 224 × 224: zamienia się ono w 196 tokenów-kafelków, które ten sam transformer czyta obok jej pytania.",
    "nodes": {
      "photo": {
        "label": "Zdjęcie Any",
        "sub": "224 × 224 piksele",
        "tag": "obraz"
      },
      "q": {
        "label": "Pytanie",
        "sub": "„Jakie to miasto?”",
        "tag": "tekst"
      },
      "patches": {
        "label": "Kafelki (patches)",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Enkoder wizyjny",
        "sub": "ViT, często CLIP"
      },
      "proj": {
        "label": "Projektor",
        "sub": "→ po 4 096 liczb"
      },
      "llm": {
        "label": "Model 7B",
        "sub": "ten sam transformer"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "potnij 16 × 16",
      "pa-e": "196 kafelków",
      "q-l": "tokeny tekstu"
    },
    "steps": [
      {
        "title": "Zdjęcie i pytanie",
        "text": [
          "Ana wysyła zdjęcie wysokiej żelaznej wieży i pyta: „Jakie to miasto?”. Model 7B czyta wyłącznie wektory tokenów po 4 096 liczb.",
          "Model przyjmujący obrazy (lub dźwięk) oprócz tekstu jest <b>multimodalny</b>. Sztuczka polega na tym, by obraz wyglądał jak tokeny."
        ],
        "metrics": [
          {
            "label": "Obraz",
            "value": "224 × 224 px"
          },
          {
            "label": "Model czyta",
            "value": "tylko tokeny"
          }
        ],
        "flows": [
          "Jakie to miasto…"
        ]
      },
      {
        "title": "Potnij obraz na kwadraty",
        "text": [
          "Potnij zdjęcie na kwadraty po 16 × 16 pikseli. 224 ÷ 16 = 14, więc dostajesz siatkę 14 × 14: 196 kwadratów.",
          "Każdy kwadrat to <b>kafelek</b> (patch): 16 × 16 pikseli × 3 kolory = 768 liczb. Kafelki pełnią rolę, jaką w tekście pełnią słowa."
        ],
        "metrics": [
          {
            "label": "Siatka",
            "value": "14 × 14"
          },
          {
            "label": "Kafelki",
            "value": "196"
          },
          {
            "label": "Liczb na kafelek",
            "value": "768"
          }
        ],
        "flows": [
          "196 kafelków"
        ]
      },
      {
        "title": "Zamień każdy kafelek w wektor",
        "text": [
          "<b>Enkoder wizyjny</b> — transformer do obrazów (ViT) — czyta wszystkie 196 kafelków i daje każdemu wektor, który wie o swoich sąsiadach.",
          "Często jest trenowany metodą CLIP, dopasowując miliony zdjęć do ich podpisów, więc jego wektory już niosą znaczenie takie jak „żelazna wieża”."
        ],
        "subs": {
          "patches": "196 wektorów kafelków"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Dopasuj rozmiar do wektorów słów",
        "text": [
          "Mały <b>projektor</b> mapuje każdy wektor kafelka na 4 096 liczb — dokładnie rozmiar embeddingów słów w modelu 7B.",
          "Dla modelu językowego te 196 wektorów wygląda teraz jak kolejne 196 tokenów."
        ],
        "metrics": [
          {
            "label": "Tokeny obrazu",
            "value": "196"
          },
          {
            "label": "Rozmiar każdego",
            "value": "4 096"
          }
        ],
        "flows": [
          "196 wektorów",
          "196 × 4 096"
        ]
      },
      {
        "title": "Jedna sekwencja, jeden transformer",
        "text": [
          "196 tokenów obrazu i tokeny tekstu pytania tworzą <b>jedną sekwencję</b>. Attention pozwala słowu „miasto” spojrzeć na kafelki wieży, a model pisze \" Paris\".",
          "Więcej o modelach wizyjno-językowych: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">modele multimodalne w kursie FDE</a>."
        ],
        "takeaway": "Potnij, zakoduj, zrzutuj: obraz staje się tokenami, które czyta ten sam transformer.",
        "metrics": [
          {
            "label": "Sekwencja",
            "value": "196 obraz + tekst"
          },
          {
            "label": "Odpowiedź",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "obraz",
          "tekst",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model tnie obrazy na kafelki 16 × 16. W ile tokenów obrazu zamieni się zdjęcie 336 × 336?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 kafelków na bok, a 21 × 21 = 441 tokenów obrazu."
      },
      {
        "q": "Po co między enkoderem wizyjnym a modelem językowym potrzebny jest projektor?",
        "options": [
          "Żeby skompresować obraz do jednego tokena",
          "Żeby zamienić każdy wektor kafelka na rozmiar i przestrzeń, jakich używają wektory tokenów modelu językowego",
          "Żeby przetłumaczyć obraz na angielskie słowa"
        ],
        "why": "Model językowy przyjmuje wyłącznie wektory o kształcie własnych embeddingów (tu 4 096 liczb); projektor uczy się tego mapowania."
      }
    ]
  }
});
