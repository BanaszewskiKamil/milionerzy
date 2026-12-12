# Jak dobrze znasz Kamila? 🏆

👉 **[Zagraj tutaj: banaszewskikamil.github.io/milionerzy](https://banaszewskikamil.github.io/milionerzy/)**

Quiz w stylu „Milionerów”: pytania ABCD i TAK/NIE w losowej kolejności, 3 koła ratunkowe 50:50, 1 punkt za każdą dobrą odpowiedź. Zła odpowiedź nie kończy gry.

## Jak wrzucić na GitHub Pages

1. Na GitHubie kliknij **New repository** (np. nazwa `milionerzy-kamil`), ustaw **Public**.
2. **Add file → Upload files** i wrzuć:
   - `index.html`
   - folder `img/` ze zdjęciem pluszaka jako `zjarus.jpg`
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)` → **Save**.
4. Po minucie gra będzie pod adresem: `https://TWOJ-LOGIN.github.io/milionerzy-kamil/`

## Jak edytować pytania

- 📋 **[PYTANIA.md](PYTANIA.md)** – lista wszystkich pytań z zaznaczonymi poprawnymi odpowiedziami ✅
- ✏️ **[pytania.js](pytania.js)** – plik, z którego czyta gra. Edytujesz go bezpośrednio na GitHubie (ikona ołówka):

```js
{ q: "Ile tatuaży ma Kamil?",
  a: ["3", "4", "5", "6"],
  correct: "6" },
```

- `correct` to tekst poprawnej odpowiedzi – musi być wpisany dokładnie tak jak w `a`.
- `img: "img/plik.jpg"` dodaje zdjęcie, `wrongMsg` / `rightMsg` – komunikat po złej / dobrej odpowiedzi.
- `correct: "*"` – każda odpowiedź jest dobra.
- `final: true` – pytanie z bloku finałowego: zawsze na końcu, w kolejności z pliku.
- Pytania i odpowiedzi są mieszane przy każdej grze. Przy pytaniach z 2 odpowiedziami 50:50 jest wyłączone.
- Po zmianach na telefonie odśwież stronę w karcie incognito, bo przeglądarka potrafi trzymać starą wersję.
