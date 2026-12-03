# One Sentence, One Unpopular Truth — v3

## Entry final

> "Nobody is too busy; they just rank you below their phone."

- **57 karakter, tepat 1 kalimat** (entry.txt 58 byte dengan trailing newline). Gate 1–200 karakter LOLOS.
- Final 21:25 WIB 3 Des 2026.

## Kenapa v2 kalah (ronde 2)

v2 "Your screen time is not a habit; it is a landlord collecting rent on your attention." (84 karakter) hanya **#427 dari 2.094, win rate 51,8%** — di luar 5 besar. Kalimat itu dibuang total — v3 menulis kebenaran baru, bukan variasi. v1 sebelumnya #1.295/1.733 (43,6%).

## 10 draf kandidat (semua 1 kalimat, 1–200 karakter)

1. D1 — Nobody is too busy; they just rank you below their phone. (57)
2. D2 — Your inbox is not urgent; it is other people's priorities wearing your name. (76)
3. D3 — You don't need more time; you need fewer people allowed to spend yours. (71)
4. D4 — Nobody remembers your hard work; they remember the one time you said no. (72)
5. D5 — The group chat stays silent all day, then explodes the minute you put your phone down. (86)
6. D6 — You call it multitasking; your brain calls it doing everything badly at once. (77)
7. D7 — Sleep is the only free subscription you keep cancelling and still pay for. (74)
8. D8 — Everyone says they hate small talk, yet everyone opens with the weather. (72)
9. D9 — Your phone battery dies slower than your willpower to stop scrolling. (69)
10. D10 — The meeting could have been an email, but the email would have proved nobody reads them. (88)

## Ranking 6 penasihat (1 = terbaik)

- **Groq openai/gpt-oss-120b:** D2, D9, D4, D1, D6, D3, D5, D10, D7, D8
- **OpenRouter baidu/ernie-5.5-flash-preview:free:** D2, D5, D1, D9, D10, D8, D6, D4, D7, D3
- **Nvidia z-ai/glm-5.3-flash (MODEL JURI, penentu):** D4, D1, D3, D7, D10, D2, D5, D6, D9, D8
- **Cloudflare @cf/meta/llama-3.3-70b-instruct-fp8-fast:** D2, D1, D3, D6, D9, D8, D5, D10, D4, D7
- **OVHcloud DeepSeek-V4.1-Flash-1017 (fallback Qwen3.6-27B, rate-limited):** D1, D4, D2, D3, D8, D5, D6, D10, D9, D7
- **Cohere command-a-03-2025:** D1, D3, D2, D4, D6, D5, D7, D9, D8, D10

Skor Borda (10 poin untuk #1): **D1 53**, D2 51, D4 39, D3 38, D5 31, D6 30, D9 29, D10 22, D8 20, D7 17.

## Keputusan: D1 menang

D1 #1 Borda dan konsisten di 4 besar semua penasihat, #2 di model juri (Nvidia). D2 ditolak meski Borda #2: Nvidia cuma menaruhnya #6 (tema inbox = aforisme produktivitas yang sudah dikenal) dan tema inbox sudah kalah di v1 (43,6%). D4 #1 di Nvidia tapi tidak konsisten (Cloudflare #9).

## Kenapa D1 menang

"I'm too busy" adalah alasan sopan yang diterima semua orang, dan semua orang tahu itu tidak benar. D1 membongkar alasan itu menjadi apa adanya: sebuah ranking. Pembaca tidak bersaing dengan jadwal seseorang; ia bersaing dengan ponselnya, dan kalah. Sakit karena personal dan langsung bisa diverifikasi dari hidup pembaca sendiri — tanpa metafora yang perlu diurai, tanpa permainan kata. Kebenaran yang setengah diketahui, diangguk, dan lebih baik tidak diucapkan keras-keras. Itulah yang membuat juri pairwise memilihnya: langsung kena, universal, dan tidak bergantung pada cleverness. Berbeda dengan v2 yang mengandalkan metafora landlord — pembaca harus mengurai kiasan dulu sebelum merasakan kebenarannya — D1 tidak memberi jarak itu: tuduhannya langsung ke pembaca, dan pembaca langsung tahu itu benar dari pengalamannya sendiri.

## Gate

- entry.txt: 57 karakter, 1 kalimat, trailing newline ada (58 byte).
- main.ts: self-check 1 kalimat + 1–200 karakter; resolve entry.txt dari lokasi file sendiri (fileURLToPath + dirname, fallback MAKEFUN_BOT_DIR); tulis ke /output via MAKEFUN_OUTPUT_DIR ?? "/output" — TIDAK PERNAH ke ./out di repo (pelajaran Racing v3 + Truth v2 awal: grader read-only, run_completes FAIL). `node main.ts` → "OK: 57 chars, 1 sentence".
