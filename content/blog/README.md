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
