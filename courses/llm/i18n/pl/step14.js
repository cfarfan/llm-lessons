// Polski: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Rozmowa: „Jak zbudowano ChatGPT?”",
    "summary": "Rekruter pyta, jak powstaje model czatowy; odpowiadasz w siedmiu etapach, od tekstu z sieci po serwowane tokeny, nazywając jedną częstą pułapkę w każdym z nich.",
    "nodes": {
      "int": {
        "label": "Rekruter",
        "sub": "zadaje pytanie"
      },
      "data": {
        "label": "Dane z sieci",
        "sub": "zrzut i czyszczenie"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "strata nast. tokena"
      },
      "sft": {
        "label": "Czat SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Preferencje",
        "sub": "RLHF lub DPO"
      },
      "rl": {
        "label": "RL rozumowania",
        "sub": "sprawdzaj odpowiedzi"
      },
      "eval": {
        "label": "Ewaluacja",
        "sub": "testy i głosy"
      },
      "serve": {
        "label": "Serwowanie",
        "sub": "token po tokenie"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Odpowiadaj etapami",
        "text": [
          "Rekruter chce poznać całą historię, od surowego tekstu po odpowiedź na ekranie. Nie zaczynaj od wzorów attention.",
          "Daj <b>odpowiedź w etapach</b>: najpierw wymień siedem etapów, a potem przejdź przez każdy z jedną liczbą i jedną pułapką. To pokazuje, że widzisz cały system."
        ],
        "metrics": [
          {
            "label": "Etapy",
            "value": "7"
          },
          {
            "label": "Na etap",
            "value": "1 liczba, 1 pułapka"
          }
        ],
        "callout": "Opowiedz mi krok po kroku, jak zbudowano ChatGPT."
      },
      {
        "title": "1–2. Dane i pre-training",
        "text": [
          "Pobierz sieć, odfiltruj i zdeduplikuj (Llama 3 użyła ~15 bilionów tokenów), a potem trenuj na tysiącach GPU przez tygodnie w przewidywaniu następnego tokena.",
          "Wynik to <b>model bazowy</b>. Pułapka: to jeszcze nie chatbot — tylko kontynuuje tekst."
        ],
        "metrics": [
          {
            "label": "Tokeny",
            "value": "≈ 15 bln"
          },
          {
            "label": "Obliczenia",
            "value": "tysiące GPU"
          }
        ],
        "flows": [
          "15 bln tokenów"
        ],
        "callout": "Pułapka: model bazowy kontynuuje tekst; nie odpowiada."
      },
      {
        "title": "3. Naucz formatu czatu",
        "text": [
          "Owiń rozmowy od ludzi i syntetyczne w chat template i zrób fine-tuning, oceniając tylko tokeny asystenta. To <b>supervised fine-tuning</b> (SFT).",
          "Pułapka: trenuj zbyt mocno na wąskich danych, a model zapomni umiejętności ogólne."
        ],
        "metrics": [
          {
            "label": "Strata na",
            "value": "tokenach odp."
          }
        ],
        "flows": [
          "baza → czat"
        ],
        "callout": "Pułapka: wąskie dane → katastroficzne zapominanie."
      },
      {
        "title": "4. Naucz się, co wolą ludzie",
        "text": [
          "Anotatorzy tacy jak Ben rankują pary odpowiedzi; RLHF (reward model + RL) albo DPO przesuwa model w stronę preferowanych. To <b>strojenie preferencji</b> (preference tuning).",
          "Pułapka: model uczy się też skrzywień oceniających, np. przytakiwania użytkownikowi."
        ],
        "metrics": [
          {
            "label": "Wybrana",
            "value": "0,8"
          },
          {
            "label": "Odrzucona",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Pułapka: nagradza zgodność → pochlebstwo (sycophancy)."
      },
      {
        "title": "5. Nagradzaj rozumowanie, które się zgadza",
        "text": [
          "Dla matematyki i kodu wylosuj 8 odpowiedzi, sprawdź, które są poprawne, i nagródź lepsze od średniej (GRPO). To <b>RL rozumowania</b>; modele uczą się myśleć przed odpowiedzią.",
          "Pułapka: myślenie kosztuje tokeny i czas, a łatwe pytania nic na tym nie zyskują."
        ],
        "metrics": [
          {
            "label": "Próby",
            "value": "8"
          },
          {
            "label": "Poprawne",
            "value": "3"
          }
        ],
        "flows": [
          "3 z 8 dobrze"
        ],
        "callout": "Pułapka: długie myślenie przy łatwych pytaniach marnuje pieniądze."
      },
      {
        "title": "6. Zmierz to uczciwie",
        "text": [
          "Uruchom benchmarki na niewidzianych pytaniach oraz ślepe <b>głosowania w parach</b> (arena), żeby zobaczyć, jak ludzie oceniają odpowiedzi.",
          "Pułapka: wyciekły test zawyża wyniki — jak 90% na publicznym zbiorze wobec 60% na świeżym przepisaniu."
        ],
        "metrics": [
          {
            "label": "Wyciekły zbiór",
            "value": "90%"
          },
          {
            "label": "Świeży zbiór",
            "value": "60%"
          }
        ],
        "flows": [
          "przetestuj"
        ],
        "callout": "Pułapka: zanieczyszczenie: 90% wyciekłe vs 60% świeże."
      },
      {
        "title": "7. Serwuj, token po tokenie",
        "text": [
          "Każda odpowiedź: tokenizuj, przepuść przez 32 warstwy, oceń 32 000 tokenów, wybierz jeden, dopisz, powtórz. To <b>inferencja</b>, a każdy token czyta wszystkie wagi.",
          "Pułapka: prędkość wyznacza pamięć, nie obliczenia (~4,2 ms na token dla 14 GB na jednym H100); pomagają batching, kwantyzacja i modele szkicujące."
        ],
        "takeaway": "Dane → pre-training → SFT → preferencje → RL rozumowania → ewaluacja → serwowanie, z jedną pułapką na etap.",
        "metrics": [
          {
            "label": "Na token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Etapy",
            "value": "7 z 7"
          }
        ],
        "flows": [
          "wdrożenie"
        ],
        "callout": "Pułapka: decode jest memory-bound, nie compute-bound."
      }
    ],
    "quiz": [
      {
        "q": "Rekruter pyta: „Dlaczego po pre-trainingu nie można od razu wypuścić modelu jako chatbota?”",
        "options": [
          "Nie widział jeszcze wystarczającej liczby tokenów",
          "Tylko kontynuuje tekst; musi się jeszcze nauczyć formatu czatu i tego, jak wyglądają dobre odpowiedzi",
          "Nie może działać na GPU przed kwantyzacją",
          "Nie ma jeszcze słownika"
        ],
        "why": "Pre-training daje wiedzę i płynność. SFT uczy formatu tur rozmowy, a strojenie preferencji uczy, jakich odpowiedzi chcą ludzie."
      },
      {
        "q": "Użytkownicy zgłaszają, że model rezygnuje z poprawnych odpowiedzi, gdy mu się sprzeciwiają. Na który etap patrzysz najpierw?",
        "options": [
          "Czyszczenie danych z sieci",
          "Strojenie preferencji",
          "Kwantyzacja",
          "Tokenizacja"
        ],
        "why": "Pochlebstwo wynika z nagradzania tego, co wolą oceniający; przytakiwanie często wygrywa, więc nagroda i jej dane to pierwsze miejsce do poprawy."
      }
    ]
  }
});
