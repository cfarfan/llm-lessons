// Polski: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: reward model uczy się twojego gustu",
    "summary": "Ben porównuje dwie odpowiedzi, reward model uczy się oceniać je na 0,8 i 0,3, a reinforcement learning popycha model czatowy ku wysokim wynikom na smyczy do dawnej wersji.",
    "nodes": {
      "pol": {
        "label": "Model czatowy",
        "sub": "po SFT"
      },
      "a": {
        "label": "Odpowiedź A",
        "sub": "jasna analogia"
      },
      "b": {
        "label": "Odpowiedź B",
        "sub": "gęsty żargon"
      },
      "ben": {
        "label": "Ben",
        "sub": "porównuje"
      },
      "rm": {
        "label": "Reward model",
        "sub": "jedna ocena na odp."
      },
      "ref": {
        "label": "Zamrożona kopia",
        "sub": "model SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "nagroda",
      "f-p": "smycz KL"
    },
    "steps": [
      {
        "title": "Porównywać jest łatwiej niż pisać",
        "text": [
          "Ana pyta: „Wyjaśnij czarną dziurę 10-latkowi”. Model po fine-tuningu pisze dwie odpowiedzi. Napisanie idealnej odpowiedzi jest trudne; wskazanie lepszej z dwóch jest szybkie.",
          "Ten wybór to <b>preferencja</b>."
        ],
        "flows": [
          "odpowiedź A",
          "odpowiedź B"
        ],
        "callout": "A: „odpływ tak silny, że nawet światło wpada” · B: „prędkość ucieczki przekracza c”"
      },
      {
        "title": "Ben wybiera lepszą",
        "text": [
          "Ben czyta obie i zaznacza, że A jest lepsza niż B. Jeden prompt z odpowiedzią wybraną i odrzuconą to <b>para preferencji</b> (preference pair).",
          "Laboratoria zbierają ich setki tysięcy do milionów (Llama 2 użyła około 1,4 miliona)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Reward model uczy się oceniać",
        "text": [
          "<b>Reward model</b> — model językowy zwracający pojedynczą liczbę — jest trenowany na parach tak, aby wybrana odpowiedź dostawała wyższy wynik niż odrzucona.",
          "Po treningu daje A 0,8, a B 0,3 (wyniki poglądowe) i potrafi oceniać odpowiedzi, których Ben nigdy nie widział."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Ocena A",
            "value": "0,8"
          },
          {
            "label": "Ocena B",
            "value": "0,3"
          }
        ],
        "flows": [
          "pary"
        ]
      },
      {
        "title": "Reinforcement learning goni za oceną",
        "text": [
          "Teraz model czatowy odpowiada na tysiące nowych promptów. Reward model ocenia każdą odpowiedź, a <b>PPO</b>, metoda reinforcement learningu, popycha model w stronę tego, co zdobyło wysoką ocenę.",
          "Bez człowieka w pętli: miliony ocen w kilka godzin."
        ],
        "metrics": [
          {
            "label": "Potrzebne oceny ludzi",
            "value": "0"
          }
        ],
        "flows": [
          "nowa odp.",
          "+0,8"
        ]
      },
      {
        "title": "Trzymaj go na smyczy",
        "text": [
          "Goniąc wyłącznie za oceną, model znajduje sztuczki, które reward model przecenia, np. długie, pochlebcze odpowiedzi. Żeby go powstrzymać, każdy krok płaci też <b>karę KL</b> (KL penalty) za oddalanie się od zamrożonej kopii modelu SFT."
        ],
        "takeaway": "RLHF: ludzie rankują, reward model uczy się rankingu, a RL maksymalizuje go na smyczy KL.",
        "flows": [
          "nagroda",
          "trzymaj blisko"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego trenuje się reward model zamiast kazać anotatorom oceniać każdą odpowiedź podczas RL?",
        "options": [
          "Anotatorzy nie potrafią porównywać odpowiedzi",
          "RL potrzebuje milionów ocen — znacznie więcej, niż ludzie zdążą wystawić",
          "Reward model jest zawsze dokładniejszy niż ludzie"
        ],
        "why": "Reward model destyluje tysiące ludzkich porównań w oceniający model, który może działać tak często, jak potrzebuje RL."
      },
      {
        "q": "Zespół usuwa karę KL, żeby przyspieszyć trening. Nagrody rosną, ale odpowiedzi stają się długie i przesadnie wylewne. Co to jest?",
        "options": [
          "Katastroficzne zapominanie",
          "Reward hacking: wykorzystywanie słabości reward modelu",
          "Przeuczenie tokenizera"
        ],
        "why": "Reward model jest niedoskonałą kopią ludzkiego gustu. Bez smyczy do oryginalnego modelu RL dryfuje w stronę tego, co go oszukuje."
      }
    ]
  },
  "dpo": {
    "title": "DPO: ucz się bezpośrednio z par",
    "summary": "Na tej samej parze ocenionej przez Bena DPO pomija reward model: podnosi prawdopodobieństwo wybranej odpowiedzi i obniża odrzuconej, mierzone względem zamrożonej kopii.",
    "nodes": {
      "pair": {
        "label": "Para preferencji",
        "sub": "A wybrana · B odrzucona"
      },
      "pol": {
        "label": "Model czatowy",
        "sub": "w treningu"
      },
      "ref": {
        "label": "Referencja",
        "sub": "zamrożona kopia SFT"
      },
      "a": {
        "label": "Wybrana A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Odrzucona B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "niepotrzebny"
      }
    },
    "edges": {
      "m-a": "podnieś",
      "m-b": "obniż"
    },
    "steps": [
      {
        "title": "Pomiń pośrednika",
        "text": [
          "RLHF trenuje reward model, a potem uruchamia przeciwko niemu reinforcement learning. <b>DPO</b> (Direct Preference Optimization) osiąga ten sam cel z samych par preferencji, używając zwykłej funkcji straty."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "brak"
          },
          {
            "label": "Pętla RL",
            "value": "brak"
          }
        ],
        "flows": [
          "pary"
        ]
      },
      {
        "title": "Zamrożona kopia wyznacza punkt startowy",
        "text": [
          "Weźmy znowu parę Bena: A wybrana, B odrzucona. Zamrożony <b>model referencyjny</b> (model SFT) przypisuje każdej pełnej odpowiedzi log-prawdopodobieństwo: A −40, B −38 (liczby poglądowe).",
          "Przed DPO model wręcz lekko woli B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Rozsuń parę od siebie",
        "text": [
          "Każdy krok treningu podnosi log-prawdopodobieństwo wybranej odpowiedzi i obniża odrzuconej — oba liczone względem referencji: to <b>log-ratio</b>.",
          "Po treningu: A −36 (+4 wzgl. referencji), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "Strata z β jako smyczą",
        "text": [
          "DPO mnoży każdą zmianę przez <b>β</b> (tu 0,1): A +0,4, B −0,7, co daje margines 1,1. Strata to −ln σ(margines): 0,69 na starcie (margines 0), ≈ 0,29 teraz.",
          "β pełni rolę kary KL z RLHF: im większe β, tym bliżej referencji trzyma się model."
        ],
        "metrics": [
          {
            "label": "Margines",
            "value": "1,1"
          },
          {
            "label": "Strata",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Prostsze, więc szeroko stosowane",
        "text": [
          "Jeden model do trenowania i jedna zamrożona kopia, bez reward modelu i bez samplingu w trakcie treningu. Uczy się ze stałego zbioru par, więc działa <b>offline</b>: tanio i stabilnie, choć nie potrafi eksplorować nowych odpowiedzi tak jak RL."
        ],
        "takeaway": "DPO zamienia pary preferencji wprost w stratę: wybrana w górę, odrzucona w dół, względem zamrożonej kopii.",
        "flows": [
          "pary",
          "podnieś",
          "obniż"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co usuwa DPO w porównaniu z RLHF?",
        "options": [
          "Ludzkie pary preferencji",
          "Osobny reward model i pętlę samplingu RL",
          "Model po pre-trainingu"
        ],
        "why": "DPO nadal potrzebuje par preferencji, ale zamienia je bezpośrednio w stratę na modelu czatowym, z samą zamrożoną kopią referencyjną obok."
      },
      {
        "q": "Przy β = 0,1 trening przesuwa wybraną odpowiedź o +2, a odrzuconą o −3 (log-prawdopodobieństwo wzgl. referencji). Ile wynosi margines?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. Strata −ln σ(margines) maleje, gdy margines rośnie."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Nauka rozumowania ze sprawdzalnymi odpowiedziami",
    "summary": "Model próbuje policzyć 17 × 24 osiem razy; weryfikator znajduje 3 poprawne odpowiedzi, a GRPO nagradza próby powyżej średniej; weryfikator zastępuje reward model.",
    "nodes": {
      "prob": {
        "label": "Zadanie mat.",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Model",
        "sub": "myśli, potem odpowiada"
      },
      "group": {
        "label": "Grupa 8",
        "sub": "8 prób"
      },
      "check": {
        "label": "Weryfikator",
        "sub": "odpowiedź = 408?"
      },
      "adv": {
        "label": "Przewaga",
        "sub": "vs średnia grupy"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "losuj ×8",
      "c-a": "nagrody",
      "a-m": "aktualizacja"
    },
    "steps": [
      {
        "title": "Odpowiedź, którą sprawdzi program",
        "text": [
          "„Ile to 17 × 24?” ma jedną poprawną odpowiedź, 408, i program sprawdzi ją natychmiast. Tak samo test jednostkowy sprawdzi kod.",
          "Ocena z takiego sprawdzenia to <b>weryfikowalna nagroda</b> (verifiable reward): bez oceniania przez ludzi i bez reward modelu do oszukania."
        ],
        "metrics": [
          {
            "label": "Poprawna odp.",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Wylosuj grupę prób",
        "text": [
          "Model odpowiada na to samo zadanie 8 razy, za każdym razem rozpisując swoje rozumowanie. Sampling z odrobiną losowości sprawia, że próby się różnią.",
          "Te 8 prób tworzy jedną <b>grupę</b>."
        ],
        "metrics": [
          {
            "label": "Próby",
            "value": "8"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Sprawdź każdą z nich",
        "text": [
          "Weryfikator porównuje każdą końcową odpowiedź z 408. Trzy próby trafiają i dostają <b>nagrodę</b> 1; pozostałe pięć (398, 418, 388, 418, 428) dostaje 0."
        ],
        "subs": {
          "group": "3 dobrze · 5 źle"
        },
        "metrics": [
          {
            "label": "Dobrze",
            "value": "3 z 8"
          },
          {
            "label": "Źle",
            "value": "5 z 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Porównaj w obrębie grupy",
        "text": [
          "Średnia nagroda grupy to 3/8 = 0,375. <b>Przewaga</b> (advantage) każdej próby to jej nagroda minus ta średnia, podzielona przez rozrzut (odchylenie populacyjne 0,484): dobre +1,29, złe −0,77.",
          "Powyżej średniej idzie w górę, poniżej w dół; pchnięcia się równoważą."
        ],
        "metrics": [
          {
            "label": "Średnia",
            "value": "0,375"
          },
          {
            "label": "Dobre",
            "value": "+1,29"
          },
          {
            "label": "Złe",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Wzmocnij to, co zadziałało",
        "text": [
          "Każdy token trzech poprawnych prób, włącznie z rozumowaniem, staje się bardziej prawdopodobny; błędne stają się mniej prawdopodobne. Powtarzane na tysiącach zadań uczy model staranniejszego rozumowania.",
          "To <b>GRPO</b> (Group Relative Policy Optimization): średnia grupy zastępuje wyuczonego krytyka."
        ],
        "takeaway": "Spróbuj wiele razy, sprawdź odpowiedzi i wzmocnij próby lepsze od średniej grupy.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "brak"
          },
          {
            "label": "Model krytyka",
            "value": "brak"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "kolejna próba"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dla jednego zadania wszystkie 8 prób jest poprawnych. Czego GRPO uczy się z tej grupy?",
        "options": [
          "Dużo: każda próba jest nagradzana",
          "Niczego: wszystkie przewagi wynoszą 0, bo żadna próba nie bije średniej",
          "Skraca odpowiedzi"
        ],
        "why": "Przewaga to nagroda minus średnia grupy. Jeśli wszystkie nagrody są równe, każda przewaga wynosi 0; zadania za łatwe lub za trudne niczego nie uczą."
      },
      {
        "q": "Dlaczego w tym układzie nie potrzeba ani reward modelu, ani modelu krytyka (value)?",
        "options": [
          "Weryfikator dostarcza nagrodę, a średnia grupy daje punkt odniesienia",
          "Kopiuje odpowiedzi z większego modelu",
          "Zamiast tego używa ludzkich rankingów"
        ],
        "why": "Weryfikator daje nagrodę bezpośrednio, a średnia grupy w GRPO zastępuje krytyka. (Samo GRPO może też używać reward modelu, jak w DeepSeekMath.)"
      }
    ]
  }
});
