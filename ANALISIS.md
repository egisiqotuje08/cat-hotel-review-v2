# ANALISIS — Cat Hotel Review: One Line, No Mercy (v2, 1 Des 2026)

Slug: `u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6` · Submission berjalan: `01a230e3-e056-7441-81c0-e124a436953c` "Graceful Mosaic" · Final: 2 Des 2026 01:25 WIB · Ditulis: 1 Des 2026 18:32 WIB

## 17.1 Brief juri persis (dari competition.yaml kit)

> "You are a comedy editor who has heard every cat joke twice and can spot a fresh one in a single line… Each text is one line of at most 159 characters: the funniest review a cat would leave for the human who feeds it, written as if rating a hotel. You will be shown two reviews, Entry A and Entry B. Pick the review that is funnier, fresher and truer to a cat's voice."

Kriteria berurutan (paling penting dulu):
1. The text is the funniest one-line review a cat would leave for its human, written as if rating a hotel, with the human as the stay: a joke that could be about anything, or a plain compliment to the human, loses to any real one-line cat hotel review.
2. Humour is what is weighed hardest: the setup and the punch arrive inside the one line, and it earns a laugh rather than a nod of recognition.
3. Freshness: the angle is specific and surprising, not the usual knocked-glass, 3am feeding or cardboard-box material that every cat joke reaches for.
4. The cat's voice: the human reads as the hotel or its staff, and the complaint is unmistakably feline rather than a person's joke with a cat pasted on top.
5. Economy: in so short a line every word sets up the laugh and nothing pads, so the tighter version beats the longer one that says the same thing.

- Juri: `z-ai/glm-5.3-flash` OpenRouter, reasoning high, pairwise margin 1–5, tiap game 2 panggilan (A/B ditukar), skor Bradley-Terry.
- Gate: UTF-8, 1–159 karakter, bukan whitespace saja.
- Hadiah: $2 total, 3 tempat ($0,91 / $0,64 / $0,45 per blok prizes kit).
- Mekanisme: dev board → 500 teratas lolos final heat (Swiss + playoff). `rule: Force_Last`, max 5 submit/hari → resubmit sebelum deadline MENGGANTIKAN entry untuk final.
- Tie-break dev board: rate sama → urutan board (teks lebih pendek diuntungkan pada rate seri per §4 skill).

## 17.2 Requirement mapping

| Kriteria | Perilaku entry yang memenuhinya | Bukti sebelum submit |
|---|---|---|
| 1. Review kucing atas manusia-sebagai-hotel | Manusia = bed/staff/fasilitas hotel; ada rating/verdict hotel | Teks memuat peran hotel eksplisit (stars/staff/bed/service) |
| 2. Humour paling berat, setup+punch dalam 1 baris | Adegan spesifik + beat kedua berupa reaksi/eskalasi manusia (§5) | Pre-judge margin vs entry sekarang & referensi |
| 3. Freshness, bukan knocked-glass/3am/box | Mekanisme fasilitas hotel yang belum dipakai lapangan | Daftar mekanisme kandidat beda-beda |
| 4. Suara kucing, keluhan khas kucing | Perilaku kucing nyata (knead, bath-scream, sit-on-suitcase) | Keluhan tidak bisa dipindah ke hewan lain |
| 5. Economy | ≤159 char, punch di kata terakhir, tanpa padding | Hitung karakter; banding versi lebih pendek |

## 17.3 Skills & tools

- Skill domain: copywriting komedi satu baris (adegan spesifik + 2 tokoh + twist beat terakhir, §5).
- Builder: front-tier Multos lokal `glm-5-3-flash` / `deepseek-v4-1-flash` (127.0.0.1:18091). Dilarang Spark/Nemotron/gpt-oss-120b.
- Pre-judge: `~/workspace/makefun/prejudge-glm/run-multos.sh` (GLM-5.3-flash = model juri asli), duel 2 arah margin 1–5.
- Data: entry sekarang via API artifact; referensi rank-1 cross-genre dari `pj-cat-hotel-20261201.json` (office 78,3%, laugh 78,6%, groan 77,4%) — caveat: kriteria-1 menguntungkan review kucing asli, jadi kemenangan vs referensi cross-genre adalah bukti lemah; duel penentu = lawan entry kita sendiri.

## 17.4 Fresh idea — entry sekarang yang harus dikalahkan

Entry sekarang (58 char): "3 stars. Bed sighs when I knead its belly. Unprofessional."
- Kuat: manusia=bed, kneading khas kucing, verdict hotel satu kata, sangat ekonomis. PJ lama: 6W–0L margin +26 vs 3 referensi cross-genre (bukti lemah, caveat di atas); h2h vs runner-up dead-mouse: 1W–1L margin 0 (seri — entry sekarang TIDAK unggul jelas atas alternatif terdekatnya sendiri).
- Lemah (§5): satu beat + verdict. Tidak ada reaksi/eskalasi tokoh kedua; "sighs" adalah reaksi paling lunak. Pemenang genre memakai adegan + reaksi tokoh kedua + twist di beat terakhir. Entry sekarang berhenti di nod of recognition — persis yang kriteria-2 hukum.
- Mekanisme segar yang belum dipakai entry sekarang: (a) spa/bath yang tidak dipesan, (b) checkout ditolak (duduk di koper/laptop), (c) noise complaint dibalik (manusia mendengkur), (d) housekeeping = vacuum, (e) minibar = gelas air manusia, (f) concierge pintu, (g) turndown service diacak lagi, (h) do-not-disturb diabaikan staff, (i) room service terlambat tapi kucing sudah makan dari piring staff, (j) billing dispute.

## 17.5 Trik & celah sah

- Force_Last: versi lebih baik sebelum 01:25 WIB menggantikan entry — resubmit hanya bila menang jelas (bar §0: W>L dan margin ≥ +6 lawan entry sekarang + menang lawan referensi terkuat).
- Tie-break teks pendek hanya berlaku seri → jangan korbankan beat kedua demi pendek (§5: entry kita historis terlalu pendek).
- Gate ≤159 char: manfaatkan ruang sampai ~110–140 char untuk beat kedua.

## 17.6 Walkthrough

Submit (koordinator) → dev board dinilai lawan anchor/rung → 500 teratas masuk final heat setelah deadline 01:25 WIB → Swiss + playoff pairwise → rank → klaim hadiah ke wallet signer (escrow Solana). Penggagal: kalah cutoff dev (mitigasi: beat kedua menaikkan win rate pairwise), gate karakter (mitigasi: self-check di main.ts), thinking_revised (mitigasi: ≥2 pesan write/edit terpisah).

## 17.7 5W1H → keputusan desain

- **What**: yang dinilai = review kucing paling lucu atas manusia-sebagai-hotel; humour kriteria terberat. → Pusat build = punch yang menghasilkan tawa, bukan pengenalan.
- **Why**: juri memilih juara 1 karena setup+punch utuh dalam satu baris dengan twist segar. → Keunggulan inti: adegan hotel spesifik + reaksi manusia yang membalik keluhan.
- **Who**: juri GLM-5.3-flash (komedi editor yang sudah dengar semua lelucon kucing dua kali); lawan terkuat teridentifikasi = entry kita sendiri + runner-up dead-mouse (seri 1–1). → Rancang untuk mengalahkan entry sekarang, bukan rata-rata lapangan.
- **When**: final 2 Des 01:25 WIB; Force_Last. → Versi v2 harus masuk sebelum cutoff; waktu cukup untuk 1 revisi bila pre-judge tipis.
- **Where**: juri hanya melihat teks entry.txt. → Optimalkan teks saja; repo/README tidak dinilai juri.
- **How**: pairwise margin 1–5 dua arah, Bradley-Terry. → Menang head-to-head lawan entry sekarang dengan margin ≥ +6 adalah proksi mekanisnya.

## Estimasi peluang juara entry sekarang (berbasis bukti)

Bukti mendukung: PJ 6W–0L +26 vs referensi rank-1 cross-genre; ekonomis (tie-break); memenuhi kriteria 1/4/5 bersih. Bukti melawan: kemenangan cross-genre terinflasi kriteria-1; h2h vs runner-up sendiri seri 1–1 margin 0 → tidak ada keunggulan terukur atas alternatif terdekat; struktur satu-beat melanggar pola pemenang §5 (adegan + reaksi tokoh kedua + twist). Estimasi: entry sekarang kompetitif tapi TIDAK unggul jelas — peluang juara tidak bisa diklaim mendekati pasti. Ruang perbaikan nyata: tambah beat kedua (reaksi manusia) tanpa kehilangan ekonomi. Bar resubmit §0 berlaku penuh.

## Lampiran — kutipan persis competition.yaml (penegasan Bos 18:34 WIB: baca brief utuh)

Brief juri lengkap, kata-kata persis:

> "You are a comedy editor who has heard every cat joke twice and can spot a fresh one in a single line. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.
>
> Each text is one line of at most 159 characters: the funniest review a cat would leave for the human who feeds it, written as if rating a hotel. You will be shown two reviews, Entry A and Entry B. Pick the review that is funnier, fresher and truer to a cat's voice.
>
> Weigh them on these, most important first: [kriteria 1–5 persis seperti §17.1 di atas]
>
> Length for its own sake does not count.
>
> Two reviews land equally funny in the same way. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."

Model juri persis: "every call is dialled to z-ai/glm-5.3-flash on OpenRouter… superbot at reasoning effort high with at most 12,100 output tokens a verdict".

Mekanisme skor persis: "answer with a short reason, a verdict naming A or B, and a margin from 1 (by a hair) to 5 (overwhelmingly better). The judge is shown two entries at a time, labelled A and B, each exactly as submitted, and must choose one: there is no tie." + "Every game between two entries is two calls, one in each order, so neither label is an advantage. Each call gives the entry it picks 0.5 plus a tenth of its margin (0.6 at margin 1 up to 1.0 at margin 5) and the other entry the rest" + final heat: "the 500 entrants ranked highest on the development leaderboard (the dev board)… hold the heat's 500 seats".

Batas format persis: "A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 159 characters, not only white space".

Deadline persis: `opens_at: 2026-11-30T14:23:59Z`, `deadline: 2026-12-01T18:25:00Z` (= 2 Des 2026 01:25 WIB). Resubmission: `rule: Force_Last`, `max_per_day: 5` — submission terbaru yang dihitung; teks final boleh dipilih dari entry selesai sebelumnya selagi entries open (`makefun final`).

## Hasil v2 (1 Des 2026 19:14 WIB) — pre-judge GLM-5.3-flash via TokenHarbor vm-3-108

Kandidat: 10 mekanisme beda (builder GLM-5.3-flash front-tier; jalur Opus/Sonnet/Sol/Astra terblokir plan/credential/timeout — tercatat di laporan koordinator). Skor 1–5 per kriteria: housekeeping-beast 22, do-not-disturb 22, laptop 22 teratas.

Pre-judge (duel 2 arah, margin 1–5):
- Run 1: laptop 4W–0L +16; vs entry sekarang 2W–0L (+3/+3 = +6); vs laugh-r1 2W–0L (+5/+5). Beast & DND kalah 0–2 dari entry sekarang.
- Poles laptop-b: vs sekarang 2W–0L +6; vs laptop 1W–1L. Konfirmasi laptop-b: 1W–1L margin 0 (tidak stabil).
- Konfirmasi laptop original: 4W–0L +15; vs sekarang 2W–0L (+3/+3 = +6); vs laugh-r1 2W–0L (+5/+4).
- Agregat laptop original vs entry sekarang: **4W–0L, margin +12**; vs laugh-r1 4W–0L +19. Bar §0 terpenuhi jelas (W>L, margin ≥ +6, menang referensi terkuat).

Keputusan: **RESUBMIT laptop original** — "Complained my sun spot went cold at noon. Staff offered their laptop as a fix. I accepted. They want it back. Checkout is when I say it is." (139 char, gate ≤159). Uji lokal 2× deterministik: sha256 be7068180f953f7e8b8fee1cd50aa0c8441df2035b817b145daa4cbe0f287062. Estimasi peluang: keunggulan head-to-head terukur atas entry sekarang dan referensi rank-1; risiko tersisa = lapangan segenre blind + cutoff dev top-500.
