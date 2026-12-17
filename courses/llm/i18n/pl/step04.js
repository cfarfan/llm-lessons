// Polski: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Strumień rezydualny",
    "summary": "Prześledź token \" France\" w górę modelu 7B: jego wektor 4 096 liczb to bieżący strumień, z którego 32 bloki czytają i do którego dopisują, nigdy go nie zastępując.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2 id 4881"
      },
      "stream": {
        "label": "Strumień rezydualny",
        "sub": "4 096 liczb"
      },
      "attn": {
        "label": "Attention",
        "sub": "patrzy na wcześniejsze tokeny"
      },
      "mlp": {
        "label": "MLP",
        "sub": "sieć dla każdego tokena"
      },
      "top": {
        "label": "Szczyt stosu",
        "sub": "po bloku 32"
      },
      "rule": {
        "label": "Każdy blok",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embedding",
      "s-a": "odczyt",
      "a-s": "dodaj"
    },
    "groups": {
      "blk": "jeden blok (powtórzony ×32)"
    },
    "steps": [
      {
        "title": "Jeden wektor na token",
        "text": [
          "Ana wpisała „The capital of France is”. Token \" France\" (GPT-2 id 4881) staje się wektorem 4 096 liczb.",
          "Ten wektor to <b>strumień rezydualny</b> (residual stream) tokena: jedna bieżąca kopia wędrująca w górę przez wszystkie 32 bloki modelu."
        ],
        "metrics": [
          {
            "label": "Liczb na token",
            "value": "4 096"
          },
          {
            "label": "Bloki",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention czyta strumień",
        "text": [
          "Pierwsza część bloku, attention, <b>czyta</b> strumień. Patrzy wstecz na pozostałe tokeny i zauważa, że \" France\" następuje po \" capital of\".",
          "Odczyt nie zmienia strumienia: attention pracuje na własnej kopii."
        ],
        "flows": [
          "kopia"
        ]
      },
      {
        "title": "...i dodaje swój wynik z powrotem",
        "text": [
          "Wyjście attention, również 4 096 liczb, zostaje dodane do strumienia, liczba po liczbie. Stary wektor zostaje; kontekst jest nałożony na wierzch.",
          "To dodanie z powrotem to <b>połączenie rezydualne</b> (residual connection)."
        ],
        "subs": {
          "stream": "\" France\" + kontekst"
        },
        "flows": [
          "+ kontekst"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "MLP robi to samo",
        "text": [
          "Druga część bloku, <b>MLP</b>, też czyta strumień i dodaje swój wynik. Następna lekcja pokaże, co dodaje: zapisane fakty.",
          "To cały jeden blok: dwa odczyty, dwa dodawania."
        ],
        "subs": {
          "stream": "+ kontekst + fakty"
        },
        "metrics": [
          {
            "label": "Dodawań na blok",
            "value": "2"
          }
        ],
        "flows": [
          "kopia",
          "+ fakty"
        ]
      },
      {
        "title": "32 bloki, jeden strumień",
        "text": [
          "Ten sam układ powtarza się 32 razy, a każdy blok ma własne wagi. Na samej górze do jednego strumienia dodano 64 wyniki (32 attention + 32 MLP).",
          "Każdy <b>blok</b> wprowadza poprawkę; żaden nie zaczyna od zera."
        ],
        "metrics": [
          {
            "label": "Bloki",
            "value": "32"
          },
          {
            "label": "Dodawania",
            "value": "64"
          }
        ],
        "flows": [
          "blok 32 gotowy"
        ]
      },
      {
        "title": "Dlaczego dodawać zamiast zastępować",
        "text": [
          "Jeśli blok nie ma nic przydatnego do dodania, dodaje prawie zero, a strumień przechodzi dalej bez zmian. Sam token nigdy nie ginie.",
          "Podczas treningu sygnał błędu płynie też prosto w dół tym <b>skrótem</b> — to właśnie sprawia, że stos 32 bloków daje się trenować."
        ],
        "takeaway": "Każda podwarstwa czyta strumień i dopisuje do niego. Nic go nie nadpisuje.",
        "flows": [
          "\" France\"",
          "wciąż tam jest"
        ]
      }
    ],
    "quiz": [
      {
        "q": "W 32-blokowym modelu zerujesz wyjście MLP w bloku 12. Co trafia do bloku 13?",
        "options": [
          "Wektor samych zer, więc reszta modelu nic nie dostaje",
          "Strumień taki, jaki był po attention bloku 12; brakuje tylko dodatku z MLP",
          "Pierwotny embedding tokena, jakby bloki 1–12 w ogóle nie zadziałały",
          "Nic: model nie może działać bez tego wyjścia"
        ],
        "why": "Wynik MLP jest dodawany do strumienia. Dodanie zera zostawia strumień takim, jaki był, więc wszystko, co dopisały wcześniejsze bloki, nadal tam jest."
      },
      {
        "q": "Dlaczego każdy blok dodaje swój wynik do strumienia zamiast go zastępować?",
        "options": [
          "Żeby zużywać mniej pamięci GPU",
          "Żeby attention widziało przyszłe tokeny",
          "Żeby wcześniejsze informacje przetrwały, a sygnał treningowy mógł płynąć prosto w dół głębokiego stosu"
        ],
        "why": "Dodawanie utrzymuje bezpośrednią ścieżkę z dołu do góry: informacje przetrwają w drodze w górę, a gradienty przechodzą w drodze w dół."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "MLP: tu mieszkają fakty",
    "summary": "Attention mówi tokenowi \" France\", że stoi po \"capital of\"; wtedy MLP pracuje nad tym jednym tokenem, rozpoznaje wzorzec i dodaje do strumienia kierunek „Paris”.",
    "nodes": {
      "in": {
        "label": "Strumień wej.",
        "sub": "\" France\" + kontekst"
      },
      "up": {
        "label": "Detektory",
        "sub": "4 096 → 11 008"
      },
      "down": {
        "label": "Zapis wstecz",
        "sub": "11 008 → 4 096"
      },
      "out": {
        "label": "Strumień wyj.",
        "sub": "te same 4 096 liczb"
      },
      "pred": {
        "label": "Następny token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4 096",
      "d-o": "4 096",
      "i-o": "zachowane",
      "o-p": "dalsze bloki"
    },
    "steps": [
      {
        "title": "Kontekst już jest, wiedzy jeszcze nie",
        "text": [
          "W bieżącym prompcie attention przekazało już tokenowi \" France\", że stoi po \"The capital of\". Strumień mówi teraz, <em>jakie</em> pytanie padło.",
          "Nie zawiera jeszcze odpowiedzi. Kolej na <b>MLP</b> w tym bloku, które działa osobno na każdym tokenie."
        ],
        "metrics": [
          {
            "label": "Rozmiar strumienia",
            "value": "4 096"
          }
        ],
        "callout": "wie: \" France\" stoi po \"The capital of\""
      },
      {
        "title": "Poszerz: 11 008 detektorów",
        "text": [
          "MLP najpierw mnoży 4 096 liczb przez macierz, która poszerza je do 11 008. Każda z tych liczb to <b>detektor</b>: ocenia, jak dobrze strumień pasuje do jednego wyuczonego wzorca."
        ],
        "subs": {
          "up": "11 008 wyników wzorców"
        },
        "metrics": [
          {
            "label": "Wejście",
            "value": "4 096"
          },
          {
            "label": "Detektory",
            "value": "11 008"
          }
        ],
        "flows": [
          "4 096 wej."
        ]
      },
      {
        "title": "Większość milczy, kilka odpala",
        "text": [
          "<b>Aktywacja</b> (zgięcie, jak ReLU) wycisza słabe wyniki. Dla \" France\" w tym kontekście kilka detektorów odpala mocno — na przykład ten dostrojony do „capital of + France”.",
          "Reszta zostaje blisko zera, więc nic nie dodaje."
        ],
        "subs": {
          "up": "kilka odpala, reszta ≈ 0"
        },
        "callout": "odpala: \"capital of\" + \"France\""
      },
      {
        "title": "Zapis: dodaj kierunek „Paris”",
        "text": [
          "Druga macierz zwęża 11 008 z powrotem do 4 096. Każdy odpalony detektor dodaje do strumienia swój kierunek; ten dodaje kierunek oznaczający „Paris”.",
          "Wejście zostaje <b>zachowane</b> na ścieżce rezydualnej; MLP tylko dopisuje."
        ],
        "subs": {
          "out": "+ kierunek \"Paris\""
        },
        "flows": [
          "odpalił",
          "+ \"Paris\"",
          "wejście"
        ]
      },
      {
        "title": "Gigantyczna tabela wyszukiwania",
        "text": [
          "Czytaj to jak <b>pamięć klucz–wartość</b> (key-value memory): każdy detektor to klucz (wzorzec), a jego kierunek zapisu to wartość. Bramkowane MLP w Llamie (SwiGLU) ma 3 macierze 4 096 × 11 008: 135 milionów wag na blok, 4,3 miliarda w 32 blokach.",
          "To około dwie trzecie całego modelu."
        ],
        "subs": {
          "up": "klucze: 11 008 wzorców",
          "down": "wartości: co dodać"
        },
        "metrics": [
          {
            "label": "Wagi MLP / blok",
            "value": "135 M"
          },
          {
            "label": "Wszystkie 32 bloki",
            "value": "4,3 B z ~7 B"
          }
        ]
      },
      {
        "title": "Późniejsze bloki używają tego faktu",
        "text": [
          "Wyżej attention kopiuje sygnał „Paris” na ostatni token, \" is\". Na samej górze model przewiduje \" Paris\" z prawdopodobieństwem 0,92.",
          "Attention przenosi informacje <b>między tokenami</b>; MLP dodaje wiedzę wewnątrz jednego tokena."
        ],
        "takeaway": "Attention zbiera kontekst; MLP sięga po to, co wie, i dopisuje to.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Badacze chcą zmienić model tak, by wierzył, że Wieża Eiffla stoi w Rzymie. Gdzie powinni zajrzeć najpierw?",
        "options": [
          "Do słownika tokenizera",
          "Do wag MLP w blokach, w których ten fakt jest przywoływany",
          "Do maski przyczynowej",
          "Do końcowego softmaxu"
        ],
        "why": "Takie fakty są w większości zapisane jako wzorce klucz–wartość w wagach MLP; metody edycji takie jak ROME zmieniają kilka wag MLP, żeby przepisać jeden fakt."
      },
      {
        "q": "Co robi MLP, czego nie potrafi attention?",
        "options": [
          "Patrzy na wcześniejsze tokeny",
          "Dodaje zapisaną wiedzę do wektora jednego tokena, bez patrzenia na inne tokeny",
          "Wybiera następny token"
        ],
        "why": "Attention to jedyna część, która miesza tokeny. MLP pracuje osobno nad każdym tokenem i dodaje to, co zapamiętały jego wagi."
      }
    ]
  },
  "layer-norm": {
    "title": "Trzymanie liczb w ryzach",
    "summary": "Niewielki wzrost narasta przez 32 warstwy, aż liczby fp16 się przepełnią; normalizacja przed każdą podwarstwą skaluje to, co ta czyta, do rozmiaru 1.",
    "nodes": {
      "vin": {
        "label": "Wektor strumienia",
        "sub": "rozmiar 1"
      },
      "stack": {
        "label": "32 warstwy",
        "sub": "bez normy: każda ×3"
      },
      "boom": {
        "label": "Rozmiar na szczycie",
        "sub": "warstwa 11: 177 147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "podziel przez rozmiar"
      },
      "sub": {
        "label": "Attention lub MLP",
        "sub": "wejście o rozmiarze 1"
      }
    },
    "edges": {
      "v-s": "bez normy",
      "n-u": "rozmiar 1"
    },
    "steps": [
      {
        "title": "Każda warstwa może zmienić skalę",
        "text": [
          "Zmierz wektor jego <b>rozmiarem</b>: średnią kwadratową (RMS) jego liczb. Wektor tokena wchodzi na stos z rozmiarem 1.",
          "Załóżmy teraz, że każda warstwa przypadkiem powiększa go 3 razy. Niewiele, ale to się kumuluje."
        ],
        "metrics": [
          {
            "label": "Rozmiar startowy",
            "value": "1"
          },
          {
            "label": "Na warstwę",
            "value": "×3"
          }
        ],
        "flows": [
          "rozmiar 1"
        ]
      },
      {
        "title": "Kumulujący się wzrost eksploduje",
        "text": [
          "Po 10 warstwach rozmiar wynosi 3¹⁰ = 59 049. Po 11 to 177 147 — ponad 65 504, czyli największą liczbę, jaką mieści fp16 (półprecyzja).",
          "Wartości stają się nieskończonością i trening się sypie. To <b>eksplodująca</b> aktywacja."
        ],
        "metrics": [
          {
            "label": "Warstwa 11",
            "value": "177 147"
          },
          {
            "label": "Maks. fp16",
            "value": "65 504"
          }
        ],
        "flows": [
          "177 147"
        ]
      },
      {
        "title": "...a kurczenie zanika do zera",
        "text": [
          "Odwrotność jest równie zła. Jeśli każda warstwa zmniejsza rozmiar o połowę, po 32 warstwach wynosi on 0,5³² ≈ 0,0000000002.",
          "Sygnał <b>zanika</b> w szumie zaokrągleń i szczyt stosu prawie nic nie widzi."
        ],
        "subs": {
          "stack": "bez normy: każda ×0,5",
          "boom": "warstwa 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Na warstwę",
            "value": "×0,5"
          },
          {
            "label": "Warstwa 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normalizuj przed każdą podwarstwą",
        "text": [
          "Rozwiązanie: zanim attention lub MLP odczyta strumień, <b>znormalizuj</b> kopię. Llama używa RMSNorm: podziel każdą liczbę przez RMS wektora.",
          "Przykładowy wektor [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67, 1,33, −1,33, 0]"
      },
      {
        "title": "Dowolny rozmiar na wejściu, 1 na wyjściu",
        "text": [
          "Wektor 3 razy mniejszy, [2, 4, −4, 0] o RMS 3, daje dokładnie ten sam wynik: [0,67, 1,33, −1,33, 0]. Kierunek zostaje; skala znika.",
          "Potem każdą z 4 096 liczb mnoży się przez wyuczone <b>wzmocnienie</b> (gain), więc model nadal może dobrać własną skalę."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, potem × gain"
        },
        "metrics": [
          {
            "label": "Gainy na normę",
            "value": "4 096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 małych norm utrzymuje 32 warstwy w ryzach",
        "text": [
          "W Llama-2-7B norma stoi przed każdym attention i każdym MLP, plus jedna na samym szczycie: 32 × 2 + 1 = 65. Taki układ <b>pre-norm</b> stosują współczesne LLM-y.",
          "Razem mieszczą zaledwie 65 × 4 096 = 266 240 wag — błąd zaokrąglenia przy 7 miliardach."
        ],
        "takeaway": "Przeskaluj to, co czyta każda podwarstwa, a stos 32 warstw pozostanie trenowalny.",
        "subs": {
          "norm": "65 norm w modelu",
          "stack": "każda podwarstwa czyta rozmiar 1",
          "boom": "końcowa norma: rozmiar 1 na szczycie"
        },
        "labels": {
          "v-s": "z normami"
        },
        "metrics": [
          {
            "label": "Normy",
            "value": "65"
          },
          {
            "label": "Ich wagi",
            "value": "266 240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) dostaje [3, 6, −6, 0]. Co zwraca?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67, 1,33, −1,33, 0]",
          "[0,5, 1, −1, 0]",
          "[0,33, 0,67, −0,67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, a każda liczba ÷ 4,5 daje ten sam kierunek przy rozmiarze 1."
      },
      {
        "q": "Strata twojego 48-warstwowego modelu zmienia się w NaN po kilkuset krokach w fp16. Co jest najbardziej prawdopodobnym winowajcą?",
        "options": [
          "Słownik jest za mały",
          "Aktywacje rosnące warstwa po warstwie aż do przepełnienia, np. brakująca lub źle umieszczona normalizacja",
          "Maska przyczynowa pozwala tokenom widzieć przyszłość"
        ],
        "why": "Wzrost kumuluje się wraz z głębokością; powyżej 65 504 wartość fp16 staje się nieskończonością, a potem NaN. Normalizacja przed każdą podwarstwą temu zapobiega."
      }
    ]
  },
  "positions-rope": {
    "title": "Kolejność słów: obracanie pozycji",
    "summary": "Samo attention nie odróżni „dog bites man” od „man bites dog”; RoPE obraca każde query i key o kąt wynikający z pozycji, więc wyniki zależą od odległości.",
    "nodes": {
      "sa": {
        "label": "Zdanie A",
        "sub": "„dog bites man”"
      },
      "sb": {
        "label": "Zdanie B",
        "sub": "„man bites dog”"
      },
      "att": {
        "label": "Attention",
        "sub": "bez pozycji"
      },
      "same": {
        "label": "Wynik",
        "sub": "taki sam przy każdej odległości"
      },
      "k": {
        "label": "Key",
        "sub": "pozycja 2"
      },
      "q": {
        "label": "Query",
        "sub": "pozycja 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "obrót: pozycja × 10°"
      },
      "dot": {
        "label": "Iloczyn skalarny",
        "sub": "wynik attention"
      }
    },
    "edges": {
      "k-r": "poz. 2",
      "q-r": "poz. 7",
      "r-d": "porównaj"
    },
    "steps": [
      {
        "title": "Samo attention ignoruje kolejność",
        "text": [
          "„dog bites man” i „man bites dog” używają tych samych trzech wektorów tokenów. Bez pozycji wynik między dwoma tokenami jest taki sam niezależnie od tego, czy dzieli je 1 czy 2 słowa.",
          "Samo attention jest <b>ślepe na kolejność</b>: porównuje treść, nie miejsca."
        ],
        "metrics": [
          {
            "label": "Znaczenie",
            "value": "przeciwne"
          },
          {
            "label": "Wyniki",
            "value": "te same dla każdej odległości"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "takie same"
        ]
      },
      {
        "title": "Obróć każdy wektor o jego pozycję",
        "text": [
          "<b>RoPE</b> (rotary position embedding) dzieli każde 128-liczbowe query i key na 64 pary i traktuje każdą parę jak wskazówkę na tarczy.",
          "Obraca wskazówkę o pozycja × kąt. Przy przykładowym 10° na pozycję key na pozycji 2 obraca się o 20°, a query na pozycji 7 o 70°."
        ],
        "subs": {
          "k": "pozycja 2: 20°",
          "q": "pozycja 7: 70°"
        },
        "metrics": [
          {
            "label": "Par na głowę",
            "value": "64"
          },
          {
            "label": "Przykładowy kąt",
            "value": "10° / pozycję"
          }
        ],
        "flows": [
          "obrót 20°",
          "obrót 70°"
        ]
      },
      {
        "title": "Liczy się tylko odstęp",
        "text": [
          "Iloczyn skalarny dwóch wskazówek zależy od kąta między nimi: 70° − 20° = 50°, czyli (7 − 2) × 10°.",
          "Wynik widzi więc <b>pozycję względną</b> — 5 tokenów wstecz — a nie bezwzględną."
        ],
        "subs": {
          "dot": "wyznaczony przez odstęp 50°"
        },
        "flows": [
          "różnica 50°"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Ta sama odległość, ten sam wynik",
        "text": [
          "Przesuń oba tokeny o 100 miejsc dalej, na pozycje 102 i 107. Obracają się o 1 020° i 1 070°, nadal dzieli je 50°, więc wynik jest <b>taki sam</b>.",
          "Wzorzec wyuczony jako „spójrz 5 wstecz” działa w dowolnym miejscu kontekstu 4 096 tokenów."
        ],
        "subs": {
          "k": "poz. 102: 1 020°",
          "q": "poz. 107: 1 070°"
        },
        "labels": {
          "k-r": "poz. 102",
          "q-r": "poz. 107"
        },
        "metrics": [
          {
            "label": "Odstęp",
            "value": "5 tokenów"
          },
          {
            "label": "Wynik",
            "value": "bez zmian"
          }
        ],
        "flows": [
          "1 020°",
          "1 070°",
          "różnica 50°"
        ]
      },
      {
        "title": "64 tarcze z 64 prędkościami",
        "text": [
          "W prawdziwym modelu każda para obraca się z własną <b>częstotliwością</b>. Najszybsza obraca się o około 57° na pozycję i śledzi słowo obok; najwolniejsza obraca się zaledwie o około 27° na przestrzeni wszystkich 4 096 pozycji i śledzi dalekie odległości.",
          "RoPE nie dodaje żadnych wag; obraca query i key, nigdy value."
        ],
        "takeaway": "Obróć query i key według pozycji, a każdy wynik wie, jak daleko od siebie leżą dwa tokeny.",
        "subs": {
          "rope": "64 pary, 64 prędkości"
        },
        "metrics": [
          {
            "label": "Najszybsza para",
            "value": "57° / pozycję"
          },
          {
            "label": "Najwolniejsza para",
            "value": "27° na 4 096"
          },
          {
            "label": "Dodatkowe wagi",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Z RoPE query na pozycji 30 patrzy na key na pozycji 25. Te same dwa tokeny stoją później na 1 030 i 1 025. Jak mają się do siebie oba wyniki attention?",
        "options": [
          "Późniejszy jest mniejszy, bo pozycje są większe",
          "Są takie same, bo liczy się tylko odstęp 5 tokenów",
          "Późniejszy jest większy, bo obrócił się dalej",
          "RoPE nie obsługuje pozycji powyżej 1 024"
        ],
        "why": "Oba wektory obracają się dodatkowo o 1 000 × kąt, więc kąt między nimi — i iloczyn skalarny — pozostają takie same."
      },
      {
        "q": "Co RoPE zmienia wewnątrz attention?",
        "options": [
          "Dodaje wyuczony wektor pozycji do każdego embeddingu tokena",
          "Obraca query i key o kąt wyznaczony przez ich pozycję",
          "Przestawia kolejność tokenów przed attention"
        ],
        "why": "RoPE obraca wyłącznie query i key; value oraz embeddingi pozostają nietknięte, a samo RoPE nie ma własnych wag."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Od ostatniego wektora do kolejnego tokena",
    "summary": "Wektor przy \" is\" staje się 32 000 wynikami, softmax zamienia je w prawdopodobieństwa, \" Paris\" dostaje 0,92, zostaje wybrane, dopisane i pętla rusza od nowa.",
    "nodes": {
      "last": {
        "label": "Ostatni wektor",
        "sub": "\" is\" · blok 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4 096 × 32 000"
      },
      "logits": {
        "label": "Logity",
        "sub": "32 000 wyników"
      },
      "soft": {
        "label": "Softmax",
        "sub": "prawdopodobieństwa, suma 1"
      },
      "pick": {
        "label": "Wybór",
        "sub": "jeden token"
      },
      "next": {
        "label": "Następny token",
        "sub": "\" Paris\" · GPT-2 id 6342"
      }
    },
    "edges": {
      "g-s": "exp, podziel",
      "n-l": "dopisz, powtórz"
    },
    "steps": [
      {
        "title": "Przewiduje tylko ostatnia pozycja",
        "text": [
          "Prompt Any „The capital of France is” ma 5 tokenów i każdy ma własny strumień. Żeby zgadnąć, co nastąpi dalej, model używa strumienia na <b>ostatniej pozycji</b>, \" is\", po wszystkich 32 blokach."
        ],
        "metrics": [
          {
            "label": "Tokeny promptu",
            "value": "5"
          },
          {
            "label": "Wektor",
            "value": "4 096 liczb"
          }
        ]
      },
      {
        "title": "Jeden wynik na token ze słownika",
        "text": [
          "Wektor jest normalizowany jeszcze raz, a potem mnożony przez macierz unembeddingu, 4 096 × 32 000 = 131 milionów wag. Na wyjściu pojawia się jeden wynik dla każdego tokena ze słownika: <b>logit</b>.",
          "Wyższy logit oznacza „lepiej tu pasuje”. Logity mogą być dowolnymi liczbami, także ujemnymi."
        ],
        "metrics": [
          {
            "label": "Słownik",
            "value": "32 000"
          },
          {
            "label": "Macierz",
            "value": "131 M wag"
          }
        ],
        "flows": [
          "4 096",
          "32 000 logitów"
        ],
        "callout": "przykład: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax tworzy prawdopodobieństwa",
        "text": [
          "<b>Softmax</b> podnosi e do potęgi każdego logitu i dzieli przez sumę, więc wszystkie 32 000 wartości są dodatnie i sumują się do 1.",
          "Różnica 3,4 między \" Paris\" a \" the\" staje się stosunkiem e³·⁴ ≈ 30: 0,92 wobec 0,03 (w zaokrągleniu)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Suma",
            "value": "1,00"
          }
        ],
        "flows": [
          "prawdopodobieństwa"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · reszta 0,02"
      },
      {
        "title": "Wybór: weź najlepszy albo rzuć kostką",
        "text": [
          "Greedy decoding zawsze bierze najwyższy token. <b>Sampling</b> losuje jeden według prawdopodobieństwa: \" Paris\" 92 razy na 100, coś innego 8 razy.",
          "Kurs FDE omawia <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">strategie samplingu</a> (top-k, top-p) szczegółowo."
        ],
        "subs": {
          "pick": "\" Paris\" 92 na 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature zmienia rozkład szans",
        "text": [
          "Przed softmaxem logity dzieli się przez <b>temperature</b> T. Przy T = 0,5 różnice podwajają się i \" Paris\" rośnie do 0,998.",
          "Przy T = 2 różnice maleją o połowę: \" Paris\" spada, a mniej oczywiste opcje wygrywają częściej. Niskie T dla faktów i kodu, wyższe T dla różnorodności."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 na 1 000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "niższe"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Dopisz i uruchom ponownie",
        "text": [
          "\" Paris\" (GPT-2 id 6342) zostaje dopisane. Prompt ma teraz 6 tokenów i cały stos uruchamia się znowu, żeby wybrać token 7.",
          "Jeden token na pełne przejście: ta pętla to generowanie <b>autoregresyjne</b>."
        ],
        "takeaway": "Ostatni wektor → 32 000 logitów → softmax → wybór jednego → dopisz → powtórz.",
        "subs": {
          "last": "teraz 6 tokenów",
          "soft": "prawdopodobieństwa, suma 1"
        },
        "metrics": [
          {
            "label": "Tokeny promptu",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 tokenów"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Logit tokena A jest o 2,3 wyższy niż logit tokena B (e²·³ ≈ 10). Jak mają się ich prawdopodobieństwa przy temperature 1?",
        "options": [
          "A jest około 2,3 razy bardziej prawdopodobny niż B",
          "A jest około 10 razy bardziej prawdopodobny niż B",
          "Prawdopodobieństwo A jest o 2,3 punktu wyższe",
          "Nie da się tego stwierdzić bez pozostałych 31 998 logitów"
        ],
        "why": "Softmax dzieli oba przez tę samą sumę, więc stosunek dwóch prawdopodobieństw to e podniesione do różnicy ich logitów, niezależnie od pozostałych logitów."
      },
      {
        "q": "Narzędzie do uzupełniania kodu powinno za każdym razem dawać tę samą, najbardziej prawdopodobną propozycję. Jakie ustawienie pasuje?",
        "options": [
          "Temperature 2",
          "Temperature bliskie 0 (albo greedy decoding)",
          "Większy słownik"
        ],
        "why": "Niskie temperature powiększa różnice, aż najlepszy token zgarnia niemal całe prawdopodobieństwo; greedy decoding wybiera go wprost."
      }
    ]
  }
});
