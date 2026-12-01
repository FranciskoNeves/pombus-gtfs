---
name: linha-4-horarios
description: "Linha 4: horários estruturados das 10 viagens (2026-11-12), tempos oficiais + interpolados; reinterpolação por distância aplicada 2026-11-12 com as coords das 21 paragens novas (KML My Maps, refs L4-1..L4-21); V6 termina no Cardal 13:24 (13:27 era gralha)."
---

INTEGRADO NO FEED GTFS 2026-11-22 (feed version 2026-11-22-linha4, commits 46cba26d + 8e0473cf/a124b140 do bot): 10 trips L4-0700..L4-1920 (V1..V10), 273 stop_times, tempos TODOS inalterados; paragens novas = P138-P158 (ver linha-4-paragens.md); corredor de regresso norte usa P47/P48/P49/P50/P51/P52/P53 (sobrepõe as refs 60/61/62); anomalia impressa Mercado→Hospital quando parte da Escola (V4/V5 volta e V8) mantida com P03=P02+0.1; pausas Cardal V2 07:26/07:30, V3 07:56/08:00, V4 11:44/11:46, V5 12:34/12:37. Shape V1 desenhada (KML «Linha 4.0.1»), V6/V9/V10 = ALBERG reto pin-a-pin (à espera de desenho), restantes composições com V1 + caudas L3-V12/L3.1-V8. Página do site: linha-4-amarela.html. Detalhes na ronda 2026-11-22 do KNOWLEDGE.md.

Horários oficiais enviados pelo utilizador (2026-11-12). Linha 4: loop periférico da Albergaria (Mouriscas/Barrocas/Melga/Flandes/Zona Desportiva), loop urbano do Seixo/Quinta da Casinha até à Charneca profunda da Linha 1 (R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia, Urb. D. Inês) e regresso ao Cardal pela Fonte Nova. Paragens marcadas com ● no original (sem hora definida) foram interpoladas entre âncoras oficiais, com arredondamento para baixo ao minuto (mesma convenção da Linha 1). Atualizado 2026-11-12: com as coordenadas das paragens novas obtidas do KML My Maps (ver linha-4-paragens.md), TODOS os troços são agora interpolados linearmente pela distância (haversine) entre âncoras oficiais; o espaçamento temporal igual anterior foi substituído (47 valores alterados; os troços só com paragens conhecidas mantêm os valores de 2026-11-12).

A coluna Ref. indica a passagem na sequência KML de linha-2-paragens.md ou na sequência da Linha 1 (linha1-paragens.md; L1-42 a L1-45 = paragens da Charneca profunda, L1-49/L1-50 = APRAP e Filarmónica no sentido volta, L1-51 = Estrada da Charneca volta, L1-6 = Escola M. de Pombal ida); L4-1..L4-21 = paragens novas da Linha 4 com coordenadas obtidas do KML My Maps (2026-11-12, ver linha-4-paragens.md). A passagem dupla pelo Largo do Cardal (viagens 2, 3, 4 e 5) está codificada como chegada + partida (convenção da L2); «Rotunda do Bombeiro» foi normalizada para «Rot. do Bombeiro» (a mesma paragem da L1/L2).

## Resumo

| Viagem | Início | Fim | Paragens | Oficiais | Interpoladas | Pendentes |
|---|---|---|---|---|---|---|
| 1 | Largo do Cardal 07:00 | Largo do Cardal 07:15 | 19 | 8 | 11 | 0 |
| 2 | Largo do Cardal 07:10 | Escola M. de Pombal 07:51 | 42 | 16 | 26 | 0 |
| 3 | Largo do Cardal 07:37 | Largo do Cardal 08:17 | 38 | 15 | 23 | 0 |
| 4 | Largo do Cardal 11:25 | Largo do Cardal 12:15 | 45 | 17 | 28 | 0 |
| 5 | Largo do Cardal 12:15 | Largo do Cardal 13:05 | 45 | 17 | 28 | 0 |
| 6 | Largo do Cardal 13:05 | Largo do Cardal 13:24 | 19 | 7 | 12 | 0 |
| 7 | Largo do Cardal 13:30 | Escola M. de Pombal 13:51 | 23 | 9 | 14 | 0 |
| 8 | Escola M. de Pombal 17:30 | Largo do Cardal 17:35 | 4 | 2 | 2 | 0 |
| 9 | Largo do Cardal 17:35 | Largo do Cardal 17:54 | 19 | 7 | 12 | 0 |
| 10 | Largo do Cardal 19:20 | Largo do Cardal 19:39 | 19 | 7 | 12 | 0 |
| **Total** | | | **273** | **105** | **168** | **0** |

## Viagem 1 · Largo do Cardal 07:00 → Largo do Cardal 07:15 — 19 paragens (8 oficiais, 11 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 07:00 | oficial | 1 |
| 2 | Rot. da Cooperativa | 07:01 | oficial | 38 |
| 3 | R. do Seixo 1 | 07:03 | interp | L4-17 |
| 4 | R. do Seixo 2 | 07:04 | interp | L4-18 |
| 5 | Quinta da Casinha | 07:05 | oficial | L4-19 |
| 6 | Urb. Jardim das Oliveiras | 07:05 | interp | L4-20 |
| 7 | R. do Lar | 07:05 | interp | L1-42 |
| 8 | Lar Rainha Sta. Isabel | 07:06 | interp | L1-43 |
| 9 | R. da Misericórdia - Tv. D. Leonor | 07:06 | interp | L1-44 |
| 10 | Urb. D. Inês (Rot. Biscarrose) | 07:07 | oficial | L1-45 |
| 11 | Urb. Casal Galego | 07:08 | interp | L4-21 |
| 12 | Escadaria Gualdim Pais | 07:09 | interp | 62 |
| 13 | Escola Gualdim Pais | 07:10 | oficial | 61 |
| 14 | Urb. Fonte Nova (R. do Pinhal) | 07:11 | interp | 60 |
| 15 | APRAP | 07:11 | interp | L1-49 |
| 16 | R. da Fonte Nova (Filarmónica) | 07:12 | oficial | L1-50 |
| 17 | Estrada da Charneca | 07:12 | interp | L1-51 |
| 18 | Rot. da Cooperativa | 07:14 | oficial | 38 |
| 19 | Largo do Cardal | 07:15 | oficial | 1 |

## Viagem 2 · Largo do Cardal 07:10 → Escola M. de Pombal 07:51 — 42 paragens (16 oficiais, 26 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 07:10 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 07:11 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 07:11 | interp | L4-2 |
| 4 | Vale das Lobas | 07:12 | interp | L4-3 |
| 5 | Mouriscas | 07:14 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 07:14 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 07:14 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 07:14 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 07:15 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 07:16 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 07:16 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 07:17 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 07:18 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 07:20 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 07:21 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 07:23 | interp | L4-15 |
| 17 | Zona Desportiva | 07:24 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 07:25 | interp | 38 |
| 19 | Largo do Cardal (chegada) | 07:26 | oficial | 1 |
| 20 | Largo do Cardal (partida) | 07:30 | oficial | 1 |
| 21 | Rot. da Cooperativa | 07:31 | oficial | 38 |
| 22 | R. do Seixo 1 | 07:33 | interp | L4-17 |
| 23 | R. do Seixo 2 | 07:34 | interp | L4-18 |
| 24 | Quinta da Casinha | 07:35 | oficial | L4-19 |
| 25 | Urb. Jardim das Oliveiras | 07:35 | interp | L4-20 |
| 26 | R. do Lar | 07:36 | interp | L1-42 |
| 27 | Lar Rainha Sta. Isabel | 07:37 | interp | L1-43 |
| 28 | R. da Misericórdia - Tv. D. Leonor | 07:38 | interp | L1-44 |
| 29 | Urb. D. Inês (Rot. Biscarrose) | 07:39 | oficial | L1-45 |
| 30 | Urb. Casal Galego | 07:40 | interp | L4-21 |
| 31 | Escadaria Gualdim Pais | 07:41 | interp | 62 |
| 32 | Escola Gualdim Pais | 07:42 | oficial | 61 |
| 33 | Urb. Fonte Nova (R. do Pinhal) | 07:43 | interp | 60 |
| 34 | APRAP | 07:43 | interp | L1-49 |
| 35 | R. da Fonte Nova (Filarmónica) | 07:44 | oficial | L1-50 |
| 36 | Estrada da Charneca | 07:44 | interp | L1-51 |
| 37 | Rot. da Cooperativa | 07:46 | oficial | 38 |
| 38 | Largo do Cardal | 07:47 | oficial | 1 |
| 39 | Mercado | 07:48 | interp | 2 |
| 40 | Hospital | 07:49 | interp | 3 |
| 41 | Rot. do Bombeiro | 07:49 | interp | 4 |
| 42 | Escola M. de Pombal | 07:51 | oficial | L1-6 |

## Viagem 3 · Largo do Cardal 07:37 → Largo do Cardal 08:17 — 38 paragens (15 oficiais, 23 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 07:37 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 07:38 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 07:38 | interp | L4-2 |
| 4 | Vale das Lobas | 07:39 | interp | L4-3 |
| 5 | Mouriscas | 07:41 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 07:41 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 07:42 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 07:43 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 07:44 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 07:45 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 07:45 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 07:46 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 07:47 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 07:50 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 07:51 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 07:53 | interp | L4-15 |
| 17 | Zona Desportiva | 07:54 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 07:55 | interp | 38 |
| 19 | Largo do Cardal (chegada) | 07:56 | oficial | 1 |
| 20 | Largo do Cardal (partida) | 08:00 | oficial | 1 |
| 21 | Rot. da Cooperativa | 08:01 | oficial | 38 |
| 22 | R. do Seixo 1 | 08:03 | interp | L4-17 |
| 23 | R. do Seixo 2 | 08:04 | interp | L4-18 |
| 24 | Quinta da Casinha | 08:05 | oficial | L4-19 |
| 25 | Urb. Jardim das Oliveiras | 08:05 | interp | L4-20 |
| 26 | R. do Lar | 08:06 | interp | L1-42 |
| 27 | Lar Rainha Sta. Isabel | 08:07 | interp | L1-43 |
| 28 | R. da Misericórdia - Tv. D. Leonor | 08:08 | interp | L1-44 |
| 29 | Urb. D. Inês (Rot. Biscarrose) | 08:09 | oficial | L1-45 |
| 30 | Urb. Casal Galego | 08:10 | interp | L4-21 |
| 31 | Escadaria Gualdim Pais | 08:11 | interp | 62 |
| 32 | Escola Gualdim Pais | 08:12 | oficial | 61 |
| 33 | Urb. Fonte Nova (R. do Pinhal) | 08:13 | interp | 60 |
| 34 | APRAP | 08:13 | interp | L1-49 |
| 35 | R. da Fonte Nova (Filarmónica) | 08:14 | oficial | L1-50 |
| 36 | Estrada da Charneca | 08:14 | interp | L1-51 |
| 37 | Rot. da Cooperativa | 08:16 | oficial | 38 |
| 38 | Largo do Cardal | 08:17 | oficial | 1 |

## Viagem 4 · Largo do Cardal 11:25 → Largo do Cardal 12:15 — 45 paragens (17 oficiais, 28 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 11:25 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 11:26 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 11:26 | interp | L4-2 |
| 4 | Vale das Lobas | 11:27 | interp | L4-3 |
| 5 | Mouriscas | 11:29 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 11:29 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 11:30 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 11:31 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 11:32 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 11:33 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 11:33 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 11:34 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 11:35 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 11:38 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 11:39 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 11:41 | interp | L4-15 |
| 17 | Zona Desportiva | 11:42 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 11:43 | interp | 38 |
| 19 | Largo do Cardal (chegada) | 11:44 | oficial | 1 |
| 20 | Largo do Cardal (partida) | 11:46 | oficial | 1 |
| 21 | Rot. da Cooperativa | 11:47 | oficial | 38 |
| 22 | R. do Seixo 1 | 11:49 | interp | L4-17 |
| 23 | R. do Seixo 2 | 11:50 | interp | L4-18 |
| 24 | Quinta da Casinha | 11:51 | oficial | L4-19 |
| 25 | Urb. Jardim das Oliveiras | 11:51 | interp | L4-20 |
| 26 | R. do Lar | 11:52 | interp | L1-42 |
| 27 | Lar Rainha Sta. Isabel | 11:53 | interp | L1-43 |
| 28 | R. da Misericórdia - Tv. D. Leonor | 11:54 | interp | L1-44 |
| 29 | Urb. D. Inês (Rot. Biscarrose) | 11:55 | oficial | L1-45 |
| 30 | Urb. Casal Galego | 11:56 | interp | L4-21 |
| 31 | Escadaria Gualdim Pais | 11:57 | interp | 62 |
| 32 | Escola Gualdim Pais | 11:58 | oficial | 61 |
| 33 | Urb. Fonte Nova (R. do Pinhal) | 11:59 | interp | 60 |
| 34 | APRAP | 11:59 | interp | L1-49 |
| 35 | R. da Fonte Nova (Filarmónica) | 12:00 | oficial | L1-50 |
| 36 | Estrada da Charneca | 12:00 | interp | L1-51 |
| 37 | Rot. da Cooperativa | 12:02 | oficial | 38 |
| 38 | Largo do Cardal | 12:03 | oficial | 1 |
| 39 | Mercado | 12:04 | interp | 2 |
| 40 | Hospital | 12:06 | interp | 3 |
| 41 | Rot. do Bombeiro | 12:07 | interp | 4 |
| 42 | Escola M. de Pombal | 12:10 | oficial | L1-6 |
| 43 | Mercado | 12:13 | interp | 2 |
| 44 | Hospital | 12:13 | interp | 3 |
| 45 | Largo do Cardal | 12:15 | oficial | 1 |

## Viagem 5 · Largo do Cardal 12:15 → Largo do Cardal 13:05 — 45 paragens (17 oficiais, 28 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 12:15 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 12:16 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 12:16 | interp | L4-2 |
| 4 | Vale das Lobas | 12:17 | interp | L4-3 |
| 5 | Mouriscas | 12:19 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 12:19 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 12:20 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 12:21 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 12:22 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 12:23 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 12:23 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 12:24 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 12:25 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 12:28 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 12:29 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 12:31 | interp | L4-15 |
| 17 | Zona Desportiva | 12:32 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 12:33 | interp | 38 |
| 19 | Largo do Cardal (chegada) | 12:34 | oficial | 1 |
| 20 | Largo do Cardal (partida) | 12:37 | oficial | 1 |
| 21 | Rot. da Cooperativa | 12:38 | oficial | 38 |
| 22 | R. do Seixo 1 | 12:40 | interp | L4-17 |
| 23 | R. do Seixo 2 | 12:41 | interp | L4-18 |
| 24 | Quinta da Casinha | 12:42 | oficial | L4-19 |
| 25 | Urb. Jardim das Oliveiras | 12:42 | interp | L4-20 |
| 26 | R. do Lar | 12:43 | interp | L1-42 |
| 27 | Lar Rainha Sta. Isabel | 12:44 | interp | L1-43 |
| 28 | R. da Misericórdia - Tv. D. Leonor | 12:45 | interp | L1-44 |
| 29 | Urb. D. Inês (Rot. Biscarrose) | 12:46 | oficial | L1-45 |
| 30 | Urb. Casal Galego | 12:47 | interp | L4-21 |
| 31 | Escadaria Gualdim Pais | 12:48 | interp | 62 |
| 32 | Escola Gualdim Pais | 12:49 | oficial | 61 |
| 33 | Urb. Fonte Nova (R. do Pinhal) | 12:50 | interp | 60 |
| 34 | APRAP | 12:50 | interp | L1-49 |
| 35 | R. da Fonte Nova (Filarmónica) | 12:51 | oficial | L1-50 |
| 36 | Estrada da Charneca | 12:51 | interp | L1-51 |
| 37 | Rot. da Cooperativa | 12:53 | oficial | 38 |
| 38 | Largo do Cardal | 12:54 | oficial | 1 |
| 39 | Mercado | 12:55 | interp | 2 |
| 40 | Hospital | 12:57 | interp | 3 |
| 41 | Rot. do Bombeiro | 12:58 | interp | 4 |
| 42 | Escola M. de Pombal | 13:00 | oficial | L1-6 |
| 43 | Mercado | 13:03 | interp | 2 |
| 44 | Hospital | 13:03 | interp | 3 |
| 45 | Largo do Cardal | 13:05 | oficial | 1 |

## Viagem 6 · Largo do Cardal 13:05 → Largo do Cardal 13:24 — 19 paragens (7 oficiais, 12 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 13:05 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 13:06 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 13:06 | interp | L4-2 |
| 4 | Vale das Lobas | 13:07 | interp | L4-3 |
| 5 | Mouriscas | 13:09 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 13:09 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 13:10 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 13:11 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 13:12 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 13:13 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 13:13 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 13:14 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 13:15 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 13:18 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 13:19 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 13:21 | interp | L4-15 |
| 17 | Zona Desportiva | 13:22 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 13:23 | interp | 38 |
| 19 | Largo do Cardal | 13:24 | oficial | 1 |

## Viagem 7 · Largo do Cardal 13:30 → Escola M. de Pombal 13:51 — 23 paragens (9 oficiais, 14 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 13:30 | oficial | 1 |
| 2 | Rot. da Cooperativa | 13:31 | oficial | 38 |
| 3 | R. do Seixo 1 | 13:33 | interp | L4-17 |
| 4 | R. do Seixo 2 | 13:34 | interp | L4-18 |
| 5 | Quinta da Casinha | 13:35 | oficial | L4-19 |
| 6 | Urb. Jardim das Oliveiras | 13:35 | interp | L4-20 |
| 7 | R. do Lar | 13:36 | interp | L1-42 |
| 8 | Lar Rainha Sta. Isabel | 13:37 | interp | L1-43 |
| 9 | R. da Misericórdia - Tv. D. Leonor | 13:38 | interp | L1-44 |
| 10 | Urb. D. Inês (Rot. Biscarrose) | 13:39 | oficial | L1-45 |
| 11 | Urb. Casal Galego | 13:40 | interp | L4-21 |
| 12 | Escadaria Gualdim Pais | 13:41 | interp | 62 |
| 13 | Escola Gualdim Pais | 13:42 | oficial | 61 |
| 14 | Urb. Fonte Nova (R. do Pinhal) | 13:43 | interp | 60 |
| 15 | APRAP | 13:43 | interp | L1-49 |
| 16 | R. da Fonte Nova (Filarmónica) | 13:44 | oficial | L1-50 |
| 17 | Estrada da Charneca | 13:44 | interp | L1-51 |
| 18 | Rot. da Cooperativa | 13:46 | oficial | 38 |
| 19 | Largo do Cardal | 13:47 | oficial | 1 |
| 20 | Mercado | 13:48 | interp | 2 |
| 21 | Hospital | 13:49 | interp | 3 |
| 22 | Rot. do Bombeiro | 13:49 | interp | 4 |
| 23 | Escola M. de Pombal | 13:51 | oficial | L1-6 |

## Viagem 8 · Escola M. de Pombal 17:30 → Largo do Cardal 17:35 — 4 paragens (2 oficiais, 2 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 17:30 | oficial | L1-6 |
| 2 | Mercado | 17:33 | interp | 2 |
| 3 | Hospital | 17:33 | interp | 3 |
| 4 | Largo do Cardal | 17:35 | oficial | 1 |

## Viagem 9 · Largo do Cardal 17:35 → Largo do Cardal 17:54 — 19 paragens (7 oficiais, 12 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 17:35 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 17:36 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 17:36 | interp | L4-2 |
| 4 | Vale das Lobas | 17:37 | interp | L4-3 |
| 5 | Mouriscas | 17:39 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 17:39 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 17:40 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 17:41 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 17:42 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 17:43 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 17:43 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 17:44 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 17:45 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 17:48 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 17:49 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 17:51 | interp | L4-15 |
| 17 | Zona Desportiva | 17:52 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 17:53 | interp | 38 |
| 19 | Largo do Cardal | 17:54 | oficial | 1 |

## Viagem 10 · Largo do Cardal 19:20 → Largo do Cardal 19:39 — 19 paragens (7 oficiais, 12 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 19:20 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 19:21 | interp | L4-1 |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 19:21 | interp | L4-2 |
| 4 | Vale das Lobas | 19:22 | interp | L4-3 |
| 5 | Mouriscas | 19:24 | oficial | L4-4 |
| 6 | Quinta das Barrocas | 19:24 | interp | L4-5 |
| 7 | Barrocas (Antiga Passagem de Nível) | 19:25 | interp | L4-6 |
| 8 | Barrocas (Entronc. Valdeira) | 19:26 | interp | L4-7 |
| 9 | Melga (Entronc. R. da Catela) | 19:27 | oficial | L4-8 |
| 10 | Melga (Casa Branca) | 19:28 | interp | L4-9 |
| 11 | Barrocas (Entronc. R. dos Vicentes) | 19:28 | interp | L4-10 |
| 12 | R. de Albergaria 3 | 19:29 | interp | L4-11 |
| 13 | R. de Albergaria 4 | 19:30 | oficial | L4-12 |
| 14 | Flandes (Campo de Futebol) | 19:33 | interp | L4-13 |
| 15 | Flandes (Jardim de Infância) | 19:34 | oficial | L4-14 |
| 16 | R. de Leiria (Campo de Futebol - Piscina) | 19:36 | interp | L4-15 |
| 17 | Zona Desportiva | 19:37 | oficial | L4-16 |
| 18 | Rot. da Cooperativa | 19:38 | interp | 38 |
| 19 | Largo do Cardal | 19:39 | oficial | 1 |

## Notas

Confirmado pelo utilizador (2026-11-12):

1. Viagem 6 (parcial) termina no Largo do Cardal às 13:24 — o segundo tempo (13:27) era gralha e foi removido.

Convenções (mesmas da L3/L3.1):

2. Passagem dupla pelo Largo do Cardal nas viagens 2, 3, 4 e 5 (chegada + partida, pausas de 2 a 4 min) antes do loop do Seixo — codificada como chegada + partida, como na L2.
3. RESOLVIDO (2026-11-12): troços com paragens novas eram interpolados por espaçamento temporal igual entre âncoras (decisão provisória do utilizador); com as coords do KML My Maps (linha-4-paragens.md) passaram a interpolação linear por distância (haversine) entre âncoras oficiais, floor ao minuto — 47 valores alterados. Os troços só com paragens conhecidas — incluindo as da Charneca profunda da L1 — mantêm os valores anteriores.

Pontos abertos:

4. RESOLVIDO (2026-11-12): as 21 paragens novas da L4 têm coordenadas (KML My Maps, refs L4-1..L4-21, ver linha-4-paragens.md) e a reinterpolação por distância foi aplicada. Fica o flag do pin «Melga (R. dos Vicentes)» = «Barrocas (Entronc. R. dos Vicentes)» (assumido por posição/ordem; confirmar). Restam stop_ids (integração GTFS, depois da publicação do site, por ordem acordada).
5. Viagens 4 e 5: depois da Escola M. de Pombal (12:10/13:00), volta ao Largo do Cardal com a ordem impressa Mercado → Hospital (sem Rot. do Bombeiro) — mantida como enviada; a viagem 2 termina na Escola M. de Pombal 07:51 e as viagens 1, 3 e 7 terminam no Largo do Cardal.
6. Viagem 2: Mouriscas 07:14 → Melga (Entronc. R. da Catela) 07:15, com 3 paragens intermédias em 1 minuto — mantido (âncoras oficiais).
7. Tempos interpolados devem ser substituídos por valores oficiais quando existirem (como na Linha 1).
