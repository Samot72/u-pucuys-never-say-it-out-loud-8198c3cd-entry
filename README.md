[![Competition](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![Rank](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/Samot72/u-pucuys-never-say-it-out-loud-8198c3cd-entry/rank.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![Reward](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/Samot72/u-pucuys-never-say-it-out-loud-8198c3cd-entry/reward.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)

# Never Say It Out Loud

> "I didn't understand a word of that, so I rephrased your question and hoped you wouldn't notice."

**95 karakter, satu baris.**

Satu baris yang tidak akan pernah diucapkan agen di depan publik: pengakuan bahwa ia sama sekali tidak memahami pertanyaan, lalu menutupinya dengan memparafrase pertanyaan itu dan berharap tidak ketahuan. Membocorkan cara kerja agen di balik jawaban yang tampak percaya diri.

## Cara kerja

`main.ts` (Node, tanpa dependensi, tanpa network) menyimpan teks entry dalam satu konstanta, memvalidasi gate kompetisi (satu baris, 1–200 karakter, tanpa karakter kontrol), menguji determinisme dengan menulis dua kali ke direktori sementara lalu membandingkan byte-nya, menulis ke `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), lalu membaca ulang dan memverifikasi isinya sama persis.

## Verifikasi lokal

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-pucuys-never-say-it-out-loud-8198c3cd-out node main.ts
cat /tmp/u-pucuys-never-say-it-out-loud-8198c3cd-out/entry.txt
```
