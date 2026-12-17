// Polski: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Rachunek pamięci: czemu GPU czekają",
    "summary": "Ana rozmawia z modelem 7B na jednym H100: każdy token przesyła wszystkie 14 GB wag z pamięci, więc jeden użytkownik dostaje najwyżej ~240 tokenów/s, a batching dzieli ten odczyt.",
    "nodes": {
      "hbm": {
        "label": "Pamięć GPU",
        "sub": "80 GB · 14 GB wag",
        "tag": "HBM"
      },
      "cores": {
        "label": "Rdzenie GPU",
        "sub": "wykonują obliczenia"
      },
      "ana": {
        "label": "Ana",
        "sub": "czeka na każdy token"
      },
      "others": {
        "label": "15 innych osób",
        "sub": "piszą jednocześnie"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 tokenów"
    },
    "steps": [
      {
        "title": "Model mieszka w pamięci GPU",
        "text": [
          "Ana rozmawia z modelem 7B działającym na jednym H100. Jego 7 miliardów wag po 2 bajty zajmuje 14 GB z 80 GB pamięci GPU.",
          "Ta szybka pamięć tuż przy układzie to <b>HBM</b> (high-bandwidth memory). Rdzenie mogą liczyć tylko na tym, co ona im prześle."
        ],
        "metrics": [
          {
            "label": "Wagi",
            "value": "14 GB"
          },
          {
            "label": "Pamięć GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Każdy token czyta każdą wagę",
        "text": [
          "Żeby wytworzyć jeden token, działają wszystkie 32 warstwy, więc wszystkie 14 GB wag musi raz powędrować do rdzeni.",
          "<b>Przepustowość pamięci</b> H100 to 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms na samo przesłanie liczb."
        ],
        "metrics": [
          {
            "label": "Przepustowość",
            "value": "3,35 TB/s"
          },
          {
            "label": "Czas odczytu",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Obliczenia są tą szybką częścią",
        "text": [
          "Arytmetyka to około 2 operacje na wagę: 14 miliardów na token. Przy z grubsza 1 000 bilionów operacji na sekundę zajmuje to około 0,014 ms.",
          "Rdzenie stoją więc bezczynnie ponad 99% czasu, czekając na dane. Generowanie jest <b>ograniczone pamięcią</b> (memory-bound)."
        ],
        "takeaway": "Dla jednego użytkownika przesyłanie wag trwa ~300× dłużej niż obliczenia.",
        "subs": {
          "cores": "bezczynne, czekają"
        },
        "metrics": [
          {
            "label": "Obliczenia",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Pamięć",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "wciąż ładuje…"
        ]
      },
      {
        "title": "Limit prędkości dla jednej osoby",
        "text": [
          "Jeden token co 4,2 ms oznacza najwyżej około 240 tokenów na sekundę dla Any, jakkolwiek szybkie byłyby rdzenie.",
          "Ta faza token po tokenie to <b>decode</b>. Prawdziwe serwery osiągają wyniki poniżej tego limitu, ale sam limit wyznacza przepustowość ÷ rozmiar modelu."
        ],
        "subs": {
          "cores": "wykonują obliczenia",
          "ana": "≤ 240 tokenów/s"
        },
        "metrics": [
          {
            "label": "Na token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Maks. prędkość",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Batching dzieli odczyt",
        "text": [
          "Obsłuż 16 osób naraz: wagi są czytane raz, a potem używane do 16 tokenów. Obliczenia rosną do około 0,22 ms — wciąż daleko poniżej 4,2 ms.",
          "Z <b>batchingiem</b> każda osoba zachowuje ~240 tokenów/s, a GPU wytwarza łącznie około 3 800 tokenów/s. Zobacz <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache i continuous batching</a>."
        ],
        "takeaway": "Jeden odczyt wag, wiele tokenów: dlatego serwery stosują batching.",
        "subs": {
          "cores": "zajęte dla 16 osób"
        },
        "metrics": [
          {
            "label": "Użytkownicy",
            "value": "16"
          },
          {
            "label": "Łącznie",
            "value": "≈ 3 800 tok/s"
          }
        ],
        "flows": [
          "14 GB, raz",
          "1 token",
          "15 tokenów"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ten sam model 7B zmniejszono do 4 bitów na wagę (3,5 GB) na tym samym H100. Mniej więcej ile trwa jeden token dla jednej osoby?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Czas decode ≈ odczytane bajty ÷ przepustowość: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, czyli nawet ~950 tokenów/s."
      },
      {
        "q": "Zespół kupuje GPU z dwukrotnie większą mocą obliczeniową, ale tą samą przepustowością pamięci. Co dzieje się z liczbą tokenów/s jednego użytkownika?",
        "options": [
          "Mniej więcej się podwaja",
          "Prawie się nie zmienia",
          "Spada o połowę"
        ],
        "why": "Decode dla jednego użytkownika jest ograniczone pamięcią: rdzenie i tak czekają na wagi, więc szybsze obliczenia nie pomagają."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Mniej bitów na wagę",
    "summary": "Jeden wiersz wag modelu 7B zostaje zaokrąglony do 8, a potem do 4 bitów: model kurczy się z 14 GB do 7 GB i 3,5 GB, dopóki jedna skrajna waga nie psuje zaokrąglania.",
    "nodes": {
      "row": {
        "label": "Wagi 16-bitowe",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Skala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Liczby int8",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Odtworzone wagi",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Liczby int4",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Poprawki",
        "sub": "małe grupy · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ skala",
      "s-8": "zaokrąglij",
      "8-r": "× skala",
      "s-4": "zaokrąglij",
      "4-r": "× skala"
    },
    "steps": [
      {
        "title": "Dziś każda waga ma 16 bitów",
        "text": [
          "Oto 4 z 7 miliardów wag modelu 7B. Każda jest zapisana na 16 bitach (2 bajtach), więc model zajmuje 14 GB.",
          "Liczba bitów na wagę to jej <b>precyzja</b>. Mniej bitów oznacza mniejszy plik i mniej bajtów do odczytania na każdy token."
        ],
        "metrics": [
          {
            "label": "Bitów na wagę",
            "value": "16"
          },
          {
            "label": "Rozmiar modelu",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Odwzoruj je na poziomy 8-bitowe",
        "text": [
          "8 bitów daje 256 poziomów; używamy od −127 do 127. Dobierz <b>skalę</b> tak, by największa waga trafiła na 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Podziel każdą wagę przez skalę i zaokrąglij: 16, −69, 127, −8. Zapisz te liczby całkowite plus jedną skalę."
        ],
        "metrics": [
          {
            "label": "Poziomy",
            "value": "256"
          },
          {
            "label": "Skala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Pomnóż z powrotem przy liczeniu",
        "text": [
          "Podczas działania pomnóż każdą liczbę całkowitą przez skalę, żeby ją <b>zdekwantyzować</b>: 0,123, −0,532, 0,980, −0,062. Każdy błąd jest poniżej 0,004.",
          "Model zajmuje teraz 7 GB i odpowiada niemal identycznie jak wcześniej."
        ],
        "metrics": [
          {
            "label": "Maks. błąd",
            "value": "< 0,004"
          },
          {
            "label": "Rozmiar modelu",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Zejdź do 4 bitów",
        "text": [
          "<b>int4</b> ma tylko 16 poziomów (od −8 do 7). Skala = 0,98 ÷ 7 = 0,14, a wiersz staje się 1, −4, 7, 0.",
          "Po odtworzeniu: 0,14, −0,56, 0,98, 0. Błędy rosną do 0,06, ale model ma 3,5 GB i zwykle traci tylko odrobinę dokładności."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Poziomy",
            "value": "16"
          },
          {
            "label": "Maks. błąd",
            "value": "0,06"
          },
          {
            "label": "Rozmiar modelu",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, zaokr.",
          "× 0,14"
        ]
      },
      {
        "title": "Jedna wartość odstająca psuje wiersz",
        "text": [
          "Załóżmy teraz, że trzecia waga wynosi 9,8 — dziesięć razy więcej niż wcześniej. Prawdziwe modele mają kilka takich <b>wartości odstających</b> (outliers) i są one ważne.",
          "Skala skacze do 9,8 ÷ 7 = 1,4, a 0,12, −0,53 i −0,06 zaokrąglają się do 0. Trzy wagi po prostu znikają."
        ],
        "takeaway": "Jedna duża waga ustala skalę, a małe wagi zaokrąglają się do zera.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Skala",
            "value": "1,4"
          },
          {
            "label": "Utracone wagi",
            "value": "3 z 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Radzenie sobie z wartościami odstającymi",
        "text": [
          "Poprawki: daj każdej małej grupie wag (np. 128) własną skalę, żeby wartość odstająca psuła tylko swoją grupę.",
          "Metody takie jak <b>GPTQ</b> i AWQ idą dalej: chronią najważniejsze wagi i na bieżąco korygują błędy zaokrągleń. Skale per grupa to sposób, w jaki działają 4-bitowe formaty llama.cpp."
        ],
        "takeaway": "Połowa bitów to połowa pamięci i połowa czasu odczytu na token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "jedna na 128 wag",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16-bit",
            "value": "14 GB"
          },
          {
            "label": "8-bit",
            "value": "7 GB"
          },
          {
            "label": "4-bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "skala grupy"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model 13B jest zapisany w 16 bitach. Mniej więcej ile pamięci potrzebują jego wagi przy 4 bitach?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 miliardów × 0,5 bajta = 6,5 GB. Przy 16 bitach byłoby to 26 GB, przy 8 bitach 13 GB."
      },
      {
        "q": "Grupa wag zostaje skwantyzowana do 4 bitów i prawie wszystkie stają się 0. Jaka jest najbardziej prawdopodobna przyczyna?",
        "options": [
          "Wagi już wcześniej były zerami",
          "Jedna bardzo duża waga ustaliła skalę, więc małe zaokrągliły się do zera",
          "4 bity mogą przechowywać tylko zero i jeden"
        ],
        "why": "Skala podąża za największą wartością bezwzględną. Wartość odstająca czyni krok tak zgrubnym, że zwykłe wagi znikają; mniejsze grupy lub metody uwzględniające outliery to naprawiają."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Mały model szkicuje, duży sprawdza",
    "summary": "Malutki model szkicujący zgaduje 4 tokeny odpowiedzi Any; model 7B sprawdza wszystkie 4 w jednym przejściu, zachowuje 3 i poprawia 4.: 4 tokeny w 5,4 ms zamiast 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Model szkicujący",
        "sub": "0,5B · 0,3 ms na token"
      },
      "big": {
        "label": "Model 7B",
        "sub": "14 GB · 4,2 ms na przejście"
      },
      "guess": {
        "label": "Szkic",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Sprawdzenie",
        "sub": "1 przejście, 4 pozycje"
      },
      "out": {
        "label": "Odpowiedź Any",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "wszystkie 4 naraz",
      "b-c": "porównaj",
      "c-o": "zachowaj"
    },
    "steps": [
      {
        "title": "Jedno wolne przejście na token",
        "text": [
          "Odpowiedź Any pisze model 7B. Każde przejście czyta wszystkie 14 GB wag i daje jeden token: około 4,2 ms.",
          "Ta pętla jeden po drugim to <b>dekodowanie autoregresyjne</b>. Cztery tokeny zajmują 4 przejścia: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Na token",
            "value": "4,2 ms"
          },
          {
            "label": "4 tokeny",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Malutki model zgaduje naprzód",
        "text": [
          "<b>Model szkicujący</b> (draft model) — tu 0,5B parametrów (1 GB) — wybiega naprzód i zgaduje 4 kolejne tokeny: \" Paris\", \".\", \" It\", \" has\".",
          "Jest dużo mniej bystry, ale 14 razy mniejszy: 4 strzały zajmują około 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Czas szkicu",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Duży model sprawdza wszystkie 4 naraz",
        "text": [
          "Model 7B czyta 4 strzały w jednym przejściu i oblicza na każdej pozycji token, który sam by wybrał.",
          "Dekodowanie jest ograniczone pamięcią, więc sprawdzenie 4 pozycji kosztuje z grubsza te same 4,2 ms co wygenerowanie 1. To <b>weryfikacja</b>."
        ],
        "metrics": [
          {
            "label": "Duże przejścia",
            "value": "1"
          },
          {
            "label": "Czas",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 tokeny",
          "Paris . It is"
        ]
      },
      {
        "title": "Zachowaj to, co do czego oba się zgadzają",
        "text": [
          "Modele zgadzają się co do \" Paris\", \".\" oraz \" It\". Na 4. pozycji model 7B woli \" is\", a nie \" has\".",
          "Zachowaj <b>zaakceptowany prefiks</b> (3 tokeny), wyrzuć \" has\" i dopisz własne \" is\" modelu 7B. To przejście dało 4 tokeny."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Zaakceptowane",
            "value": "3 z 4"
          },
          {
            "label": "Zdobyte tokeny",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Ta sama odpowiedź, trzy razy szybciej",
        "text": [
          "4 tokeny zajęły 1,2 + 4,2 = 5,4 ms zamiast 16,8 ms — około 3× szybciej. Każdy zachowany token wybrał model 7B, więc tekst jest taki sam jak bez szkicu (przy samplingu: ten sam rozkład).",
          "To <b>speculative decoding</b>. Opłaca się, gdy szkic dobrze zgaduje; błędne strzały marnują tylko drobny koszt małego modelu."
        ],
        "takeaway": "Zgaduj tanio, weryfikuj jednym dużym przejściem, zachowaj zgodny prefiks.",
        "metrics": [
          {
            "label": "Przed",
            "value": "16,8 ms"
          },
          {
            "label": "Po",
            "value": "5,4 ms"
          },
          {
            "label": "Przyspieszenie",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "szkic",
          "sprawdź",
          "porównaj",
          "+4 tokeny"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model szkicujący myli się już na pierwszym tokenie prawie za każdym razem. Co się dzieje?",
        "options": [
          "Wyjście się pogarsza, bo tokeny ze szkicu się prześlizgują",
          "Wyjście pozostaje takie samo, ale nie ma przyspieszenia albo jest minimalne",
          "Duży model jest pomijany dla oszczędności czasu"
        ],
        "why": "Zachowywane są tylko tokeny, z którymi zgadza się duży model, więc jakość nigdy się nie zmienia. Przy małej liczbie akceptacji każde duże przejście daje około jednego tokena plus koszt szkicu."
      },
      {
        "q": "Dlaczego model 7B może sprawdzić 4 tokeny ze szkicu za mniej więcej tę samą cenę co wygenerowanie 1?",
        "options": [
          "Przy sprawdzaniu pomija połowę warstw",
          "Przejście ogranicza odczyt wag, a jeden odczyt obsługuje wszystkie 4 pozycje",
          "Sprawdzanie wykonuje model szkicujący",
          "Sprawdzanie używa mniejszej kopii wag"
        ],
        "why": "Decode jest ograniczone pamięcią: dominuje załadowanie 14 GB. Gdy wagi są już wczytane, policzenie 4 pozycji zamiast 1 dokłada bardzo mało czasu."
      }
    ]
  }
});
