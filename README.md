# Testy AI

Zadání testů a pravidlo pro názvy souborů jsou v [TESTS.md](TESTS.md). Před prací na testu si ho přečti.

## Rozcestník a GitHub Pages

- Repozitář: https://github.com/svopex/test-ai (veřejný, push přes SSH `github.com-personal`).
- Web: https://svopex.github.io/test-ai/ se nasazuje automaticky z větve `main`, z kořene projektu.
- `index.html` je rozcestník: test -> model -> náhledy jednotlivých verzí modelu. Styly a skripty jsou v `assets/`.

Po dokončení každého testu přidej výsledek do rozcestníku:

1. HTML soubor ulož do kořene projektu podle pravidla pro názvy v `TESTS.md`.
2. Náhled ulož do `previews/` pod stejným názvem s příponou `.jpg`: 1280 x 720, záběr z výsledku bez ovládacích prvků.
3. Do `assets/tests.js` přidej verzi (`name`, `file` bez přípony) k danému testu a modelu, případně nový model nebo test.
4. Otevři `index.html` a ověř, že se náhled načte a odkaz vede na výsledek.
