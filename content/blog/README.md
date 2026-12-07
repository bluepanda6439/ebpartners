# Wpisy na blog

Każdy wpis to jeden plik `RRRR-MM-DD-adres-wpisu.md` w tym folderze.
Gdy jednego dnia jest kilka wpisów: `RRRR-MM-DD-1-adres.md`, `RRRR-MM-DD-2-adres.md` (1 = na górze).
Adres wpisu na stronie to `/blog/adres-wpisu/`.

Nagłówek pliku:

```
---
title: Tytuł wpisu
date: 2026-12-14
category: Pobyt
author: Ewelina Bojczuk
excerpt: Jedno, dwa zdania zapowiedzi.
readingMinutes: 4
---
```

Treść: `## Nagłówek`, akapity, listy `- ` i `1. `, `**pogrubienie**`,
`[link](https://...)`. Blok zaczynający się od `> **W skrócie**` z listą
`> - ...` wyświetla się jako zielona ramka na górze wpisu.

`sample: true` oznacza wpis przykładowy (pokazuje ostrzeżenie „do sprawdzenia”).

## Tłumaczenia

Plik w tym folderze to wersja polska. Tłumaczenia mają **tę samą nazwę pliku**
w podfolderze z kodem języka:

```
content/blog/en/RRRR-MM-DD-adres-wpisu.md   angielski
content/blog/uk/...                          ukraiński
content/blog/ru/...                          rosyjski
content/blog/es/...                          hiszpański
content/blog/sn/...                          shona
content/blog/tr/...                          turecki
```

W tłumaczeniu przetłumacz title, category, excerpt i treść (także „W skrócie”,
nagłówki i opisy linków w „Źródłach”); date zostaje ta sama. Czytelnik widzi
wpis w języku wybranym na stronie i może go przełączyć nad tytułem wpisu.
Gdy tłumaczenia brakuje, strona pokazuje wersję angielską, a gdy i jej
nie ma, polską.
