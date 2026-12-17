// Polski: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "LLM czyta twoje słowa jako liczby, przepuszcza je przez stos warstw i wybiera jeden kolejny token. Potem robi to znowu.",
        "• Wszystko inne w tym kursie to część tej pętli albo sposób, w jaki nauczono jej liczb.",
        "• Nie potrzeba matematyki wykraczającej poza mnożenie i dodawanie."
      ]
    },
    "step-1": {
      "title": "Sieci neuronowe",
      "phase": "Maszyna",
      "intro": [
        "Sieć neuronowa to duża funkcja zbudowana z prostych części: mnożenie, dodawanie, nieliniowość. Trening delikatnie przesuwa jej liczby, aż odpowiedzi staną się lepsze.",
        "• Strata mówi, jak bardzo odpowiedź jest błędna; gradient wskazuje, w którą stronę przesunąć każdą liczbę.",
        "• Backpropagation wyznacza ten kierunek dla miliardów liczb naraz."
      ]
    },
    "step-2": {
      "title": "Słowa jako liczby",
      "phase": "Maszyna",
      "intro": [
        "Model nie potrafi czytać liter. Tekst jest cięty na tokeny, każdy token staje się id, a każde id zamienia się w długą listę liczb.",
        "• Słowa używane podobnie dostają podobne wektory.",
        "• Starsze modele czytały po jednym tokenie naraz i zapominały początek długich zdań."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "Maszyna",
      "intro": [
        "Attention pozwala każdemu tokenowi spojrzeć wstecz na wcześniejsze tokeny i pobrać to, czego potrzebuje — wszystko naraz, zamiast po kolei.",
        "• Każdy token zadaje pytanie (query), a każdy wcześniejszy token oferuje etykietę (key) i treść (value).",
        "• Wiele głów szuka różnych rzeczy w tym samym czasie."
      ]
    },
    "step-4": {
      "title": "Transformer",
      "phase": "Maszyna",
      "intro": [
        "Transformer układa ten sam blok dziesiątki razy jeden na drugim: attention, a potem mała sieć dla każdego tokena, z których każda dodaje swój wynik do bieżącego strumienia.",
        "• Pozycje są wplatane po drodze, więc kolejność słów ma znaczenie.",
        "• Na samej górze wyniki dla każdego tokena w słowniku wybierają następny."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Jak powstaje",
      "intro": [
        "Pre-training pokazuje modelowi biliony tokenów tekstu i w kółko prosi o jedno: zgadnij następny token.",
        "• Dane są najpierw filtrowane i deduplikowane; jakość liczy się tak samo jak rozmiar.",
        "• Praca jest rozdzielona na tysiące GPU przez całe tygodnie."
      ]
    },
    "step-6": {
      "title": "Dane konwersacyjne",
      "phase": "Jak powstaje",
      "intro": [
        "Model po pre-trainingu kontynuuje tekst; nie odpowiada na pytania. Aby zrobić asystenta, potrzebujesz najpierw przykładów rozmów.",
        "• Tokeny specjalne oznaczają, kto mówi.",
        "• Wiele przykładów piszą dziś inne modele, a potem się je filtruje."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Jak powstaje",
      "intro": [
        "Supervised fine-tuning trenuje model na tych rozmowach, dzięki czemu uczy się kształtu dobrej odpowiedzi.",
        "• Oceniane są tylko tokeny odpowiedzi, nie pytania.",
        "• Trenuj zbyt mocno na wąskim zbiorze, a zapomni to, co umiał."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Jak powstaje",
      "intro": [
        "Ludziom łatwiej uporządkować dwie odpowiedzi niż napisać idealną. Trening na preferencjach zamienia te oceny w lepszy model.",
        "• RLHF najpierw trenuje reward model; DPO uczy się bezpośrednio z par.",
        "• Gdy odpowiedź da się sprawdzić, reinforcement learning potrafi nauczyć rozumowania."
      ]
    },
    "step-9": {
      "title": "Rozumowanie",
      "phase": "Jak powstaje",
      "intro": [
        "Modele rozumujące piszą przed odpowiedzią długi łańcuch myśli. Te tokeny to pamięć robocza, a więcej takich tokenów często oznacza lepsze odpowiedzi.",
        "• Myślenie kosztuje czas i tokeny w momencie odpowiadania.",
        "• Niektóre zadania zyskują na tym bardzo dużo; proste wcale."
      ]
    },
    "step-10": {
      "title": "Ewaluacja",
      "phase": "Jak powstaje",
      "intro": [
        "Jak dobry jest model? Benchmarki, perplexity i głosy ludzi odpowiadają na różne wersje tego pytania.",
        "• Model, który widział test podczas treningu, dostaje zawyżony wynik.",
        "• Głosowania jeden na jednego rankują chatboty tak, jak szachy rankują graczy."
      ]
    },
    "step-11": {
      "title": "Inferencja",
      "phase": "Uruchamianie",
      "intro": [
        "Uruchomienie modelu oznacza przesłanie wszystkich jego liczb przez pamięć przy każdym tokenie. Ograniczeniem jest zwykle pamięć, nie obliczenia.",
        "• Mniej bitów na liczbę zmniejsza model przy niewielkiej stracie jakości.",
        "• Mały model może szkicować tokeny, a duży je sprawdzać."
      ]
    },
    "step-12": {
      "title": "Dlaczego zawodzi",
      "phase": "Uruchamianie",
      "intro": [
        "Wiele dziwnych błędów wynika z tego, jak zbudowano model: widzi tokeny, nie litery; uczył się do pewnej daty; był nagradzany za zadowalanie ludzi.",
        "• Znajomość przyczyny podpowiada, jak to obejść."
      ]
    },
    "step-13": {
      "title": "Zajrzyj do środka",
      "phase": "Uruchamianie",
      "intro": [
        "Badacze potrafią dziś znajdować wewnątrz modelu kierunki odpowiadające pojęciom, a modele czytają też obrazy, zamieniając je w tokeny.",
        "• Wzmocnienie lub osłabienie takiego kierunku zmienia to, co model mówi."
      ]
    },
    "step-14": {
      "title": "Rozmowa rekrutacyjna",
      "phase": "Uruchamianie",
      "intro": [
        "Złóż to w całość: wyjaśnij, jak powstaje model czatowy i jak odpowiada — od surowego tekstu z sieci po token na twoim ekranie."
      ]
    }
  }
});
