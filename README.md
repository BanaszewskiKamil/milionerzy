# Milionerzy – Jak dobrze znasz Kamila? 🏆

Quiz w stylu „Milionerów”: pytania ABCD i TAK/NIE, 3 koła ratunkowe 50:50, drabinka wygranych do 1 000 000 zł i progi gwarantowane.

## Jak wrzucić na GitHub Pages

1. Na GitHubie kliknij **New repository** (np. nazwa `milionerzy-kamil`), ustaw **Public**.
2. **Add file → Upload files** i wrzuć:
   - `index.html`
   - folder `img/` ze zdjęciem pluszaka jako `zjarus.jpg`
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)` → **Save**.
4. Po minucie gra będzie pod adresem: `https://TWOJ-LOGIN.github.io/milionerzy-kamil/`

## Jak edytować pytania

Wszystko jest na górze sekcji `<script>` w `index.html`, w tablicy `QUESTIONS`:

```js
{ q: "Jak ma na imię pies Kamila?",
  a: ["Kira", "Lira", "Kora", "Nela"], correct: 0 },
```

- `correct` to numer poprawnej odpowiedzi liczony **od 0** (0 = pierwsza, 1 = druga…).
- Odpowiedzi w pytaniach z 4 opcjami są mieszane przy każdej grze, więc kolejność w kodzie nie ma znaczenia.
- `img: "img/plik.jpg"` dodaje zdjęcie do pytania.
- `keepOrder: true` – nie mieszaj odpowiedzi (np. Tak/Nie, liczby).
- Kwoty na drabince same dopasowują się do liczby pytań.
- Przy pytaniach z 2 odpowiedziami 50:50 jest wyłączone.
