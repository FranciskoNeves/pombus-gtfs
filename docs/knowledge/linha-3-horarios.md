---
name: linha-3-horarios
description: "Linha 3 Verde: horários estruturados das 17 viagens (2026-11-10), tempos oficiais + interpolados por distância (haversine) em toda a linha desde o KML My Maps de 2026-11-12 (linha-3-paragens.md, refs L3-1..L3-28); tempos PIMM das viagens 1/3/5/6/9/11 reconstruídos pelo padrão das restantes viagens (2026-11-14)."
---

Horários oficiais enviados pelo utilizador (2026-11-10). Paragens marcadas com ● no original (sem hora definida) foram interpoladas entre âncoras oficiais, com arredondamento para baixo ao minuto (mesma convenção da Linha 1). Desde 2026-11-12, com as coordenadas das 17 paragens novas obtidas do KML My Maps «Linha 3» (ver linha-3-paragens.md), TODOS os troços são interpolados linearmente pela distância (haversine); os troços só com paragens conhecidas (partilhadas com a L1/L2) mantêm os valores interpolados a 2026-11-10 (mesma convenção). Reinterpolação 2026-11-12: 96 valores alterados nos troços com paragens novas (antes por espaçamento igual).

A coluna Ref. indica a passagem na sequência KML de linha-2-paragens.md (L1-6 = Escola M. de Pombal ida da Linha 1; L1-51 = Estrada da Charneca da Linha 1) ou, para as paragens novas da L3, a referência L3-n de linha-3-paragens.md (pins do KML My Maps de 2026-11-12; L3-1..L3-10 = lado subida, L3-11..L3-18 = PIMM/Expocentro, L3-19..L3-28 = lado descida). «padrão» = hora reconstruída (2026-11-14, decisão do utilizador) pelo padrão das 11 viagens limpas: Industrial 1 (volta) = Industrial 2; Entrada Principal = Industrial 2 + 2 min, com clamp ao minuto oficial da Granja nas V6/V9/V11 (ver Notas). A coluna Interpoladas do Resumo inclui os valores «padrão».

## Resumo

| Viagem | Início | Fim | Paragens | Oficiais | Interpoladas | Pendentes |
|---|---|---|---|---|---|---|
| 1 | PIMM (Parque de Máquinas Municipais) 07:00 | Largo do Cardal 07:17 | 22 | 7 | 15 | 0 |
| 2 | Largo do Cardal 07:25 | Escola M. de Pombal 08:04 | 40 | 14 | 26 | 0 |
| 3 | Largo do Cardal 08:02 | Largo do Cardal 08:23 | 24 | 10 | 14 | 0 |
| 4 | Escola M. de Pombal 08:10 | Largo do Cardal 08:50 | 39 | 14 | 25 | 0 |
| 5 | Largo do Cardal 08:25 | Largo do Cardal 08:59 | 21 | 10 | 11 | 0 |
| 6 | Largo do Cardal 09:15 | Largo do Cardal 09:42 | 33 | 11 | 22 | 0 |
| 7 | Largo do Cardal 11:30 | Escola M. de Pombal 12:09 | 40 | 14 | 26 | 0 |
| 8 | Largo do Cardal 12:17 | Escola M. de Pombal 12:59 | 43 | 14 | 29 | 0 |
| 9 | Largo do Cardal 12:45 | Escola M. de Pombal 13:20 | 40 | 13 | 27 | 0 |
| 10 | Escola M. de Pombal 13:04 | Largo do Cardal 13:59 | 54 | 16 | 38 | 0 |
| 11 | Escola M. de Pombal 13:55 | Largo do Cardal 14:27 | 36 | 12 | 24 | 0 |
| 12 | Escola Gualdim Pais 16:00 | Escola M. de Pombal 16:09 | 9 | 4 | 5 | 0 |
| 13 | Escola M. de Pombal 16:10 | Escola M. de Pombal 17:09 | 58 | 17 | 41 | 0 |
| 14 | Escola M. de Pombal 17:20 | Largo do Cardal 18:12 | 54 | 16 | 38 | 0 |
| 15 | Escola M. de Pombal 18:10 | Largo do Cardal 18:45 | 35 | 13 | 22 | 0 |
| 16 | Largo do Cardal 19:00 | PIMM (ETAP) 19:15 | 17 | 6 | 11 | 0 |
| 17 | Largo do Cardal 19:20 | PIMM (ETAP) 19:35 | 17 | 6 | 11 | 0 |
| **Total** | | | **582** | **197** | **385** | **0** |

## Viagem 1 · PIMM (Parque de Máquinas Municipais) 07:00 → Largo do Cardal 07:17 — 22 paragens (7 oficiais, 15 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | PIMM (Parque de Máquinas Municipais) | 07:00 | oficial | L3-12 |
| 2 | PIMM (Associação Industrial) | 07:01 | interp | L3-13 |
| 3 | PIMM (Industrial 2) | 07:03 | oficial | L3-15 |
| 4 | PIMM (Entrada Principal) | 07:05 | padrão | L3-17 |
| 5 | Expocentro | 07:05 | interp | L3-18 |
| 6 | Alto da Granja | 07:05 | interp | L3-19 |
| 7 | Granja | 07:05 | oficial | L3-20 |
| 8 | Granja | 07:05 | interp | L3-9 |
| 9 | R. da Fonte | 07:06 | interp | L3-21 |
| 10 | R. dos Anjos | 07:06 | interp | L3-22 |
| 11 | R. da Maricata | 07:08 | interp | L3-23 |
| 12 | Estrada (Capela) | 07:10 | oficial | L3-24 |
| 13 | Estrada (R. Principal) | 07:11 | interp | L3-25 |
| 14 | R. Principal (Escola) | 07:11 | interp | L3-26 |
| 15 | Escoural | 07:12 | interp | L3-27 |
| 16 | Estrada do Escoural | 07:12 | interp | L3-28 |
| 17 | Souto 1 | 07:14 | oficial | 48 |
| 18 | Souto 2 | 07:14 | interp | 49 |
| 19 | Fonte Nova | 07:14 | interp | 40 |
| 20 | Rot. da Formiga | 07:15 | interp | 39 |
| 21 | Rot. da Cooperativa | 07:16 | oficial | 38 |
| 22 | Largo do Cardal | 07:17 | oficial | 1 |

## Viagem 2 · Largo do Cardal 07:25 → Escola M. de Pombal 08:04 — 40 paragens (14 oficiais, 26 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 07:25 | oficial | 1 |
| 2 | Rot. da Cooperativa | 07:26 | oficial | 38 |
| 3 | Rot. da Formiga | 07:26 | interp | 39 |
| 4 | Fonte Nova | 07:27 | interp | 40 |
| 5 | Souto 2 | 07:27 | interp | 49 |
| 6 | Souto 1 | 07:28 | oficial | 48 |
| 7 | Granja | 07:30 | oficial | L3-9 |
| 8 | Alto da Granja | 07:31 | interp | L3-10 |
| 9 | PIMM (ETAP) | 07:33 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 07:34 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 07:35 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 07:36 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 07:37 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 07:37 | interp | L3-16 |
| 15 | PIMM (Entrada Principal) | 07:39 | oficial | L3-17 |
| 16 | Expocentro | 07:40 | interp | L3-18 |
| 17 | Alto da Granja | 07:41 | interp | L3-19 |
| 18 | Granja | 07:42 | oficial | L3-20 |
| 19 | Granja | 07:42 | interp | L3-9 |
| 20 | R. da Fonte | 07:43 | interp | L3-21 |
| 21 | R. dos Anjos | 07:43 | interp | L3-22 |
| 22 | R. da Maricata | 07:45 | interp | L3-23 |
| 23 | Estrada (Capela) | 07:47 | oficial | L3-24 |
| 24 | Estrada (R. Principal) | 07:48 | interp | L3-25 |
| 25 | R. Principal (Escola) | 07:48 | interp | L3-26 |
| 26 | Escoural | 07:49 | interp | L3-27 |
| 27 | Estrada do Escoural | 07:49 | interp | L3-28 |
| 28 | Souto 1 | 07:51 | oficial | 48 |
| 29 | Souto 2 | 07:51 | interp | 49 |
| 30 | Estrada do Degolaço | 07:53 | interp | 59 |
| 31 | Urb. Fonte Nova (R. do Pinhal) | 07:54 | interp | 60 |
| 32 | Escola Gualdim Pais | 07:55 | oficial | 61 |
| 33 | Escadaria Gualdim Pais | 07:55 | interp | 62 |
| 34 | Estrada da Charneca | 07:57 | interp | L1-51 |
| 35 | Rot. da Cooperativa | 07:59 | oficial | 38 |
| 36 | Largo do Cardal | 08:00 | oficial | 1 |
| 37 | Mercado | 08:01 | interp | 2 |
| 38 | Hospital | 08:02 | interp | 3 |
| 39 | Rot. do Bombeiro | 08:02 | interp | 4 |
| 40 | Escola M. de Pombal | 08:04 | oficial | L1-6 |

## Viagem 3 · Largo do Cardal 08:02 → Largo do Cardal 08:23 — 24 paragens (10 oficiais, 14 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 08:02 | oficial | 1 |
| 2 | Rot. da Cooperativa | 08:03 | oficial | 38 |
| 3 | Rot. da Formiga | 08:03 | interp | 39 |
| 4 | Fonte Nova | 08:04 | interp | 40 |
| 5 | Souto 2 | 08:04 | interp | 49 |
| 6 | Souto 1 | 08:05 | oficial | 48 |
| 7 | Granja | 08:08 | oficial | L3-9 |
| 8 | Alto da Granja | 08:09 | interp | L3-10 |
| 9 | PIMM (ETAP) | 08:11 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 08:12 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 08:13 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 08:14 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 08:15 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 08:15 | padrão | L3-16 |
| 15 | PIMM (Entrada Principal) | 08:17 | padrão | L3-17 |
| 16 | Expocentro | 08:17 | interp | L3-18 |
| 17 | Alto da Granja | 08:17 | interp | L3-19 |
| 18 | Granja | 08:17 | oficial | L3-20 |
| 19 | Souto 1 | 08:19 | oficial | 48 |
| 20 | Souto 2 | 08:19 | interp | 49 |
| 21 | Fonte Nova | 08:19 | interp | 40 |
| 22 | Rot. da Formiga | 08:21 | interp | 39 |
| 23 | Rot. da Cooperativa | 08:22 | oficial | 38 |
| 24 | Largo do Cardal | 08:23 | oficial | 1 |

## Viagem 4 · Escola M. de Pombal 08:10 → Largo do Cardal 08:50 — 39 paragens (14 oficiais, 25 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 08:10 | oficial | L1-6 |
| 2 | Mercado | 08:13 | interp | 2 |
| 3 | Hospital | 08:13 | interp | 3 |
| 4 | Largo do Cardal | 08:15 | oficial | 1 |
| 5 | Rot. da Cooperativa | 08:16 | oficial | 38 |
| 6 | Rot. da Formiga | 08:16 | interp | 39 |
| 7 | Fonte Nova | 08:17 | interp | 40 |
| 8 | Souto 2 | 08:17 | interp | 49 |
| 9 | Souto 1 | 08:18 | oficial | 48 |
| 10 | Granja | 08:20 | oficial | L3-9 |
| 11 | Alto da Granja | 08:21 | interp | L3-10 |
| 12 | PIMM (ETAP) | 08:23 | oficial | L3-11 |
| 13 | PIMM (Parque de Máquinas Municipais) | 08:24 | interp | L3-12 |
| 14 | PIMM (Associação Industrial) | 08:25 | interp | L3-13 |
| 15 | PIMM (Industrial 1) | 08:26 | interp | L3-14 |
| 16 | PIMM (Industrial 2) | 08:27 | oficial | L3-15 |
| 17 | PIMM (Industrial 1) | 08:27 | interp | L3-16 |
| 18 | PIMM (Entrada Principal) | 08:29 | oficial | L3-17 |
| 19 | Expocentro | 08:30 | interp | L3-18 |
| 20 | Alto da Granja | 08:31 | interp | L3-19 |
| 21 | Granja | 08:32 | oficial | L3-20 |
| 22 | Granja | 08:32 | interp | L3-9 |
| 23 | R. da Fonte | 08:33 | interp | L3-21 |
| 24 | R. dos Anjos | 08:33 | interp | L3-22 |
| 25 | R. da Maricata | 08:35 | interp | L3-23 |
| 26 | Estrada (Capela) | 08:37 | oficial | L3-24 |
| 27 | Estrada (R. Principal) | 08:38 | interp | L3-25 |
| 28 | R. Principal (Escola) | 08:38 | interp | L3-26 |
| 29 | Escoural | 08:39 | interp | L3-27 |
| 30 | Estrada do Escoural | 08:39 | interp | L3-28 |
| 31 | Souto 1 | 08:41 | oficial | 48 |
| 32 | Souto 2 | 08:41 | interp | 49 |
| 33 | Estrada do Degolaço | 08:43 | interp | 59 |
| 34 | Urb. Fonte Nova (R. do Pinhal) | 08:44 | interp | 60 |
| 35 | Escola Gualdim Pais | 08:45 | oficial | 61 |
| 36 | Escadaria Gualdim Pais | 08:45 | interp | 62 |
| 37 | Estrada da Charneca | 08:47 | interp | L1-51 |
| 38 | Rot. da Cooperativa | 08:49 | oficial | 38 |
| 39 | Largo do Cardal | 08:50 | oficial | 1 |

## Viagem 5 · Largo do Cardal 08:25 → Largo do Cardal 08:59 — 21 paragens (10 oficiais, 11 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 08:25 | oficial | 1 |
| 2 | Rot. da Cooperativa | 08:26 | oficial | 38 |
| 3 | Rot. da Formiga | 08:26 | interp | 39 |
| 4 | Fonte Nova | 08:27 | interp | 40 |
| 5 | Souto 2 | 08:27 | interp | 49 |
| 6 | Souto 1 | 08:28 | oficial | 48 |
| 7 | Granja | 08:31 | oficial | L3-9 |
| 8 | Alto da Granja | 08:32 | interp | L3-10 |
| 9 | PIMM (ETAP) | 08:34 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 08:35 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 08:36 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 08:37 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 08:38 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 08:38 | padrão | L3-16 |
| 15 | PIMM (Entrada Principal) | 08:40 | padrão | L3-17 |
| 16 | Expocentro | 08:40 | interp | L3-18 |
| 17 | Alto da Granja | 08:40 | interp | L3-19 |
| 18 | Granja | 08:40 | oficial | L3-20 |
| 19 | Souto 1 | 08:42 | oficial | 48 |
| 20 | Rot. da Cooperativa | 08:58 | oficial | 38 |
| 21 | Largo do Cardal | 08:59 | oficial | 1 |

## Viagem 6 · Largo do Cardal 09:15 → Largo do Cardal 09:42 — 33 paragens (11 oficiais, 22 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 09:15 | oficial | 1 |
| 2 | Rot. da Cooperativa | 09:16 | oficial | 38 |
| 3 | Rot. da Formiga | 09:16 | interp | 39 |
| 4 | Fonte Nova | 09:17 | interp | 40 |
| 5 | Souto 2 | 09:17 | interp | 49 |
| 6 | Souto 1 | 09:18 | oficial | 48 |
| 7 | Granja | 09:21 | oficial | L3-9 |
| 8 | Alto da Granja | 09:22 | interp | L3-10 |
| 9 | PIMM (ETAP) | 09:24 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 09:25 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 09:26 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 09:27 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 09:28 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 09:28 | padrão | L3-16 |
| 15 | PIMM (Entrada Principal) | 09:29 | padrão | L3-17 |
| 16 | Expocentro | 09:29 | interp | L3-18 |
| 17 | Alto da Granja | 09:29 | interp | L3-19 |
| 18 | Granja | 09:29 | oficial | L3-20 |
| 19 | Granja | 09:29 | interp | L3-9 |
| 20 | R. da Fonte | 09:30 | interp | L3-21 |
| 21 | R. dos Anjos | 09:30 | interp | L3-22 |
| 22 | R. da Maricata | 09:32 | interp | L3-23 |
| 23 | Estrada (Capela) | 09:34 | oficial | L3-24 |
| 24 | Estrada (R. Principal) | 09:35 | interp | L3-25 |
| 25 | R. Principal (Escola) | 09:35 | interp | L3-26 |
| 26 | Escoural | 09:36 | interp | L3-27 |
| 27 | Estrada do Escoural | 09:36 | interp | L3-28 |
| 28 | Souto 1 | 09:38 | oficial | 48 |
| 29 | Souto 2 | 09:38 | interp | 49 |
| 30 | Fonte Nova | 09:38 | interp | 40 |
| 31 | Rot. da Formiga | 09:40 | interp | 39 |
| 32 | Rot. da Cooperativa | 09:41 | oficial | 38 |
| 33 | Largo do Cardal | 09:42 | oficial | 1 |

## Viagem 7 · Largo do Cardal 11:30 → Escola M. de Pombal 12:09 — 40 paragens (14 oficiais, 26 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 11:30 | oficial | 1 |
| 2 | Rot. da Cooperativa | 11:31 | oficial | 38 |
| 3 | Rot. da Formiga | 11:31 | interp | 39 |
| 4 | Fonte Nova | 11:32 | interp | 40 |
| 5 | Souto 2 | 11:32 | interp | 49 |
| 6 | Souto 1 | 11:33 | oficial | 48 |
| 7 | Granja | 11:35 | oficial | L3-9 |
| 8 | Alto da Granja | 11:36 | interp | L3-10 |
| 9 | PIMM (ETAP) | 11:38 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 11:39 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 11:40 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 11:41 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 11:42 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 11:42 | interp | L3-16 |
| 15 | PIMM (Entrada Principal) | 11:44 | oficial | L3-17 |
| 16 | Expocentro | 11:45 | interp | L3-18 |
| 17 | Alto da Granja | 11:46 | interp | L3-19 |
| 18 | Granja | 11:47 | oficial | L3-20 |
| 19 | Granja | 11:47 | interp | L3-9 |
| 20 | R. da Fonte | 11:48 | interp | L3-21 |
| 21 | R. dos Anjos | 11:48 | interp | L3-22 |
| 22 | R. da Maricata | 11:50 | interp | L3-23 |
| 23 | Estrada (Capela) | 11:52 | oficial | L3-24 |
| 24 | Estrada (R. Principal) | 11:53 | interp | L3-25 |
| 25 | R. Principal (Escola) | 11:53 | interp | L3-26 |
| 26 | Escoural | 11:54 | interp | L3-27 |
| 27 | Estrada do Escoural | 11:54 | interp | L3-28 |
| 28 | Souto 1 | 11:56 | oficial | 48 |
| 29 | Souto 2 | 11:56 | interp | 49 |
| 30 | Estrada do Degolaço | 11:58 | interp | 59 |
| 31 | Urb. Fonte Nova (R. do Pinhal) | 11:59 | interp | 60 |
| 32 | Escola Gualdim Pais | 12:00 | oficial | 61 |
| 33 | Escadaria Gualdim Pais | 12:00 | interp | 62 |
| 34 | Estrada da Charneca | 12:02 | interp | L1-51 |
| 35 | Rot. da Cooperativa | 12:04 | oficial | 38 |
| 36 | Largo do Cardal | 12:05 | oficial | 1 |
| 37 | Mercado | 12:06 | interp | 2 |
| 38 | Hospital | 12:07 | interp | 3 |
| 39 | Rot. do Bombeiro | 12:07 | interp | 4 |
| 40 | Escola M. de Pombal | 12:09 | oficial | L1-6 |

## Viagem 8 · Largo do Cardal 12:17 → Escola M. de Pombal 12:59 — 43 paragens (14 oficiais, 29 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 12:17 | oficial | 1 |
| 2 | Rot. da Cooperativa | 12:18 | oficial | 38 |
| 3 | Rot. da Formiga | 12:19 | interp | 39 |
| 4 | Fonte Nova | 12:20 | interp | 40 |
| 5 | Estrada do Degolaço | 12:21 | interp | 59 |
| 6 | Urb. Fonte Nova (R. do Pinhal) | 12:22 | interp | 60 |
| 7 | Escola Gualdim Pais | 12:23 | oficial | 61 |
| 8 | Escadaria Gualdim Pais | 12:23 | interp | 62 |
| 9 | Estrada da Charneca | 12:24 | interp | L1-51 |
| 10 | Rot. da Formiga | 12:24 | interp | 39 |
| 11 | Fonte Nova | 12:26 | interp | 40 |
| 12 | Souto 2 | 12:27 | interp | 49 |
| 13 | Souto 1 | 12:28 | oficial | 48 |
| 14 | Estrada do Escoural | 12:29 | interp | L3-1 |
| 15 | Escoural | 12:29 | interp | L3-2 |
| 16 | R. Principal (Escola) | 12:30 | interp | L3-3 |
| 17 | Estrada (R. Principal) | 12:30 | interp | L3-4 |
| 18 | Estrada (Capela) | 12:32 | oficial | L3-5 |
| 19 | R. da Maricata | 12:33 | interp | L3-6 |
| 20 | R. dos Anjos | 12:35 | interp | L3-7 |
| 21 | R. da Fonte | 12:36 | interp | L3-8 |
| 22 | Granja | 12:37 | oficial | L3-9 |
| 23 | Alto da Granja | 12:38 | interp | L3-10 |
| 24 | PIMM (ETAP) | 12:40 | oficial | L3-11 |
| 25 | PIMM (Parque de Máquinas Municipais) | 12:41 | interp | L3-12 |
| 26 | PIMM (Associação Industrial) | 12:42 | interp | L3-13 |
| 27 | PIMM (Industrial 1) | 12:43 | interp | L3-14 |
| 28 | PIMM (Industrial 2) | 12:44 | oficial | L3-15 |
| 29 | PIMM (Industrial 1) | 12:44 | interp | L3-16 |
| 30 | PIMM (Entrada Principal) | 12:46 | oficial | L3-17 |
| 31 | Expocentro | 12:47 | interp | L3-18 |
| 32 | Alto da Granja | 12:48 | interp | L3-19 |
| 33 | Granja | 12:49 | oficial | L3-20 |
| 34 | Souto 1 | 12:51 | oficial | 48 |
| 35 | Souto 2 | 12:51 | interp | 49 |
| 36 | Fonte Nova | 12:51 | interp | 40 |
| 37 | Rot. da Formiga | 12:53 | interp | 39 |
| 38 | Rot. da Cooperativa | 12:54 | oficial | 38 |
| 39 | Largo do Cardal | 12:55 | oficial | 1 |
| 40 | Mercado | 12:56 | interp | 2 |
| 41 | Hospital | 12:57 | interp | 3 |
| 42 | Rot. do Bombeiro | 12:57 | interp | 4 |
| 43 | Escola M. de Pombal | 12:59 | oficial | L1-6 |

## Viagem 9 · Largo do Cardal 12:45 → Escola M. de Pombal 13:20 — 40 paragens (13 oficiais, 27 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 12:45 | oficial | 1 |
| 2 | Rot. da Cooperativa | 12:46 | oficial | 38 |
| 3 | Rot. da Formiga | 12:46 | interp | 39 |
| 4 | Fonte Nova | 12:47 | interp | 40 |
| 5 | Souto 2 | 12:47 | interp | 49 |
| 6 | Souto 1 | 12:48 | oficial | 48 |
| 7 | Granja | 12:50 | oficial | L3-9 |
| 8 | Alto da Granja | 12:51 | interp | L3-10 |
| 9 | PIMM (ETAP) | 12:53 | oficial | L3-11 |
| 10 | PIMM (Parque de Máquinas Municipais) | 12:54 | interp | L3-12 |
| 11 | PIMM (Associação Industrial) | 12:55 | interp | L3-13 |
| 12 | PIMM (Industrial 1) | 12:56 | interp | L3-14 |
| 13 | PIMM (Industrial 2) | 12:57 | oficial | L3-15 |
| 14 | PIMM (Industrial 1) | 12:57 | padrão | L3-16 |
| 15 | PIMM (Entrada Principal) | 12:58 | padrão | L3-17 |
| 16 | Expocentro | 12:58 | interp | L3-18 |
| 17 | Alto da Granja | 12:58 | interp | L3-19 |
| 18 | Granja | 12:58 | oficial | L3-20 |
| 19 | Granja | 12:58 | interp | L3-9 |
| 20 | R. da Fonte | 12:59 | interp | L3-21 |
| 21 | R. dos Anjos | 12:59 | interp | L3-22 |
| 22 | R. da Maricata | 13:01 | interp | L3-23 |
| 23 | Estrada (Capela) | 13:03 | oficial | L3-24 |
| 24 | Estrada (R. Principal) | 13:04 | interp | L3-25 |
| 25 | R. Principal (Escola) | 13:04 | interp | L3-26 |
| 26 | Escoural | 13:05 | interp | L3-27 |
| 27 | Estrada do Escoural | 13:05 | interp | L3-28 |
| 28 | Souto 1 | 13:07 | oficial | 48 |
| 29 | Souto 2 | 13:07 | interp | 49 |
| 30 | Estrada do Degolaço | 13:09 | interp | 59 |
| 31 | Urb. Fonte Nova (R. do Pinhal) | 13:10 | interp | 60 |
| 32 | Escola Gualdim Pais | 13:11 | oficial | 61 |
| 33 | Escadaria Gualdim Pais | 13:11 | interp | 62 |
| 34 | Estrada da Charneca | 13:13 | interp | L1-51 |
| 35 | Rot. da Cooperativa | 13:15 | oficial | 38 |
| 36 | Largo do Cardal | 13:16 | oficial | 1 |
| 37 | Mercado | 13:17 | interp | 2 |
| 38 | Hospital | 13:18 | interp | 3 |
| 39 | Rot. do Bombeiro | 13:18 | interp | 4 |
| 40 | Escola M. de Pombal | 13:20 | oficial | L1-6 |

## Viagem 10 · Escola M. de Pombal 13:04 → Largo do Cardal 13:59 — 54 paragens (16 oficiais, 38 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 13:04 | oficial | L1-6 |
| 2 | Mercado | 13:07 | interp | 2 |
| 3 | Hospital | 13:07 | interp | 3 |
| 4 | Largo do Cardal | 13:09 | oficial | 1 |
| 5 | Rot. da Cooperativa | 13:10 | oficial | 38 |
| 6 | Rot. da Formiga | 13:11 | interp | 39 |
| 7 | Fonte Nova | 13:12 | interp | 40 |
| 8 | Estrada do Degolaço | 13:13 | interp | 59 |
| 9 | Urb. Fonte Nova (R. do Pinhal) | 13:14 | interp | 60 |
| 10 | Escola Gualdim Pais | 13:15 | oficial | 61 |
| 11 | Escadaria Gualdim Pais | 13:15 | interp | 62 |
| 12 | Estrada da Charneca | 13:16 | interp | L1-51 |
| 13 | Rot. da Formiga | 13:16 | interp | 39 |
| 14 | Fonte Nova | 13:18 | interp | 40 |
| 15 | Souto 2 | 13:19 | interp | 49 |
| 16 | Souto 1 | 13:20 | oficial | 48 |
| 17 | Estrada do Escoural | 13:21 | interp | L3-1 |
| 18 | Escoural | 13:21 | interp | L3-2 |
| 19 | R. Principal (Escola) | 13:22 | interp | L3-3 |
| 20 | Estrada (R. Principal) | 13:22 | interp | L3-4 |
| 21 | Estrada (Capela) | 13:24 | oficial | L3-5 |
| 22 | R. da Maricata | 13:25 | interp | L3-6 |
| 23 | R. dos Anjos | 13:27 | interp | L3-7 |
| 24 | R. da Fonte | 13:28 | interp | L3-8 |
| 25 | Granja | 13:29 | oficial | L3-9 |
| 26 | Alto da Granja | 13:30 | interp | L3-10 |
| 27 | PIMM (ETAP) | 13:32 | oficial | L3-11 |
| 28 | PIMM (Parque de Máquinas Municipais) | 13:33 | interp | L3-12 |
| 29 | PIMM (Associação Industrial) | 13:34 | interp | L3-13 |
| 30 | PIMM (Industrial 1) | 13:35 | interp | L3-14 |
| 31 | PIMM (Industrial 2) | 13:36 | oficial | L3-15 |
| 32 | PIMM (Industrial 1) | 13:36 | interp | L3-16 |
| 33 | PIMM (Entrada Principal) | 13:38 | oficial | L3-17 |
| 34 | Expocentro | 13:39 | interp | L3-18 |
| 35 | Alto da Granja | 13:40 | interp | L3-19 |
| 36 | Granja | 13:41 | oficial | L3-20 |
| 37 | Granja | 13:41 | interp | L3-9 |
| 38 | R. da Fonte | 13:42 | interp | L3-21 |
| 39 | R. dos Anjos | 13:42 | interp | L3-22 |
| 40 | R. da Maricata | 13:44 | interp | L3-23 |
| 41 | Estrada (Capela) | 13:46 | oficial | L3-24 |
| 42 | Estrada (R. Principal) | 13:47 | interp | L3-25 |
| 43 | R. Principal (Escola) | 13:47 | interp | L3-26 |
| 44 | Escoural | 13:48 | interp | L3-27 |
| 45 | Estrada do Escoural | 13:48 | interp | L3-28 |
| 46 | Souto 1 | 13:50 | oficial | 48 |
| 47 | Souto 2 | 13:50 | interp | 49 |
| 48 | Estrada do Degolaço | 13:52 | interp | 59 |
| 49 | Urb. Fonte Nova (R. do Pinhal) | 13:53 | interp | 60 |
| 50 | Escola Gualdim Pais | 13:54 | oficial | 61 |
| 51 | Escadaria Gualdim Pais | 13:54 | interp | 62 |
| 52 | Estrada da Charneca | 13:56 | interp | L1-51 |
| 53 | Rot. da Cooperativa | 13:58 | oficial | 38 |
| 54 | Largo do Cardal | 13:59 | oficial | 1 |

## Viagem 11 · Escola M. de Pombal 13:55 → Largo do Cardal 14:27 — 36 paragens (12 oficiais, 24 interp./padrão)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 13:55 | oficial | L1-6 |
| 2 | Mercado | 13:58 | interp | 2 |
| 3 | Hospital | 13:58 | interp | 3 |
| 4 | Largo do Cardal | 14:00 | oficial | 1 |
| 5 | Rot. da Cooperativa | 14:01 | oficial | 38 |
| 6 | Rot. da Formiga | 14:01 | interp | 39 |
| 7 | Fonte Nova | 14:02 | interp | 40 |
| 8 | Souto 2 | 14:02 | interp | 49 |
| 9 | Souto 1 | 14:03 | oficial | 48 |
| 10 | Granja | 14:06 | oficial | L3-9 |
| 11 | Alto da Granja | 14:07 | interp | L3-10 |
| 12 | PIMM (ETAP) | 14:09 | oficial | L3-11 |
| 13 | PIMM (Parque de Máquinas Municipais) | 14:10 | interp | L3-12 |
| 14 | PIMM (Associação Industrial) | 14:11 | interp | L3-13 |
| 15 | PIMM (Industrial 1) | 14:12 | interp | L3-14 |
| 16 | PIMM (Industrial 2) | 14:13 | oficial | L3-15 |
| 17 | PIMM (Industrial 1) | 14:13 | padrão | L3-16 |
| 18 | PIMM (Entrada Principal) | 14:14 | padrão | L3-17 |
| 19 | Expocentro | 14:14 | interp | L3-18 |
| 20 | Alto da Granja | 14:14 | interp | L3-19 |
| 21 | Granja | 14:14 | oficial | L3-20 |
| 22 | Granja | 14:14 | interp | L3-9 |
| 23 | R. da Fonte | 14:15 | interp | L3-21 |
| 24 | R. dos Anjos | 14:15 | interp | L3-22 |
| 25 | R. da Maricata | 14:17 | interp | L3-23 |
| 26 | Estrada (Capela) | 14:19 | oficial | L3-24 |
| 27 | Estrada (R. Principal) | 14:20 | interp | L3-25 |
| 28 | R. Principal (Escola) | 14:20 | interp | L3-26 |
| 29 | Escoural | 14:21 | interp | L3-27 |
| 30 | Estrada do Escoural | 14:21 | interp | L3-28 |
| 31 | Souto 1 | 14:23 | oficial | 48 |
| 32 | Souto 2 | 14:23 | interp | 49 |
| 33 | Fonte Nova | 14:23 | interp | 40 |
| 34 | Rot. da Formiga | 14:25 | interp | 39 |
| 35 | Rot. da Cooperativa | 14:26 | oficial | 38 |
| 36 | Largo do Cardal | 14:27 | oficial | 1 |

## Viagem 12 · Escola Gualdim Pais 16:00 → Escola M. de Pombal 16:09 — 9 paragens (4 oficiais, 5 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola Gualdim Pais | 16:00 | oficial | 61 |
| 2 | Escadaria Gualdim Pais | 16:00 | interp | 62 |
| 3 | Estrada da Charneca | 16:02 | interp | L1-51 |
| 4 | Rot. da Cooperativa | 16:04 | oficial | 38 |
| 5 | Largo do Cardal | 16:05 | oficial | 1 |
| 6 | Mercado | 16:06 | interp | 2 |
| 7 | Hospital | 16:07 | interp | 3 |
| 8 | Rot. do Bombeiro | 16:07 | interp | 4 |
| 9 | Escola M. de Pombal | 16:09 | oficial | L1-6 |

## Viagem 13 · Escola M. de Pombal 16:10 → Escola M. de Pombal 17:09 — 58 paragens (17 oficiais, 41 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 16:10 | oficial | L1-6 |
| 2 | Mercado | 16:13 | interp | 2 |
| 3 | Hospital | 16:13 | interp | 3 |
| 4 | Largo do Cardal | 16:15 | oficial | 1 |
| 5 | Rot. da Cooperativa | 16:16 | oficial | 38 |
| 6 | Rot. da Formiga | 16:17 | interp | 39 |
| 7 | Fonte Nova | 16:18 | interp | 40 |
| 8 | Estrada do Degolaço | 16:19 | interp | 59 |
| 9 | Urb. Fonte Nova (R. do Pinhal) | 16:20 | interp | 60 |
| 10 | Escola Gualdim Pais | 16:21 | oficial | 61 |
| 11 | Escadaria Gualdim Pais | 16:21 | interp | 62 |
| 12 | Estrada da Charneca | 16:22 | interp | L1-51 |
| 13 | Rot. da Formiga | 16:22 | interp | 39 |
| 14 | Fonte Nova | 16:24 | interp | 40 |
| 15 | Souto 2 | 16:25 | interp | 49 |
| 16 | Souto 1 | 16:26 | oficial | 48 |
| 17 | Estrada do Escoural | 16:27 | interp | L3-1 |
| 18 | Escoural | 16:27 | interp | L3-2 |
| 19 | R. Principal (Escola) | 16:28 | interp | L3-3 |
| 20 | Estrada (R. Principal) | 16:28 | interp | L3-4 |
| 21 | Estrada (Capela) | 16:30 | oficial | L3-5 |
| 22 | R. da Maricata | 16:31 | interp | L3-6 |
| 23 | R. dos Anjos | 16:33 | interp | L3-7 |
| 24 | R. da Fonte | 16:34 | interp | L3-8 |
| 25 | Granja | 16:35 | oficial | L3-9 |
| 26 | Alto da Granja | 16:36 | interp | L3-10 |
| 27 | PIMM (ETAP) | 16:38 | oficial | L3-11 |
| 28 | PIMM (Parque de Máquinas Municipais) | 16:39 | interp | L3-12 |
| 29 | PIMM (Associação Industrial) | 16:40 | interp | L3-13 |
| 30 | PIMM (Industrial 1) | 16:41 | interp | L3-14 |
| 31 | PIMM (Industrial 2) | 16:42 | oficial | L3-15 |
| 32 | PIMM (Industrial 1) | 16:42 | interp | L3-16 |
| 33 | PIMM (Entrada Principal) | 16:44 | oficial | L3-17 |
| 34 | Expocentro | 16:45 | interp | L3-18 |
| 35 | Alto da Granja | 16:46 | interp | L3-19 |
| 36 | Granja | 16:47 | oficial | L3-20 |
| 37 | Granja | 16:47 | interp | L3-9 |
| 38 | R. da Fonte | 16:48 | interp | L3-21 |
| 39 | R. dos Anjos | 16:48 | interp | L3-22 |
| 40 | R. da Maricata | 16:50 | interp | L3-23 |
| 41 | Estrada (Capela) | 16:52 | oficial | L3-24 |
| 42 | Estrada (R. Principal) | 16:53 | interp | L3-25 |
| 43 | R. Principal (Escola) | 16:53 | interp | L3-26 |
| 44 | Escoural | 16:54 | interp | L3-27 |
| 45 | Estrada do Escoural | 16:54 | interp | L3-28 |
| 46 | Souto 1 | 16:56 | oficial | 48 |
| 47 | Souto 2 | 16:56 | interp | 49 |
| 48 | Estrada do Degolaço | 16:58 | interp | 59 |
| 49 | Urb. Fonte Nova (R. do Pinhal) | 16:59 | interp | 60 |
| 50 | Escola Gualdim Pais | 17:00 | oficial | 61 |
| 51 | Escadaria Gualdim Pais | 17:00 | interp | 62 |
| 52 | Estrada da Charneca | 17:02 | interp | L1-51 |
| 53 | Rot. da Cooperativa | 17:04 | oficial | 38 |
| 54 | Largo do Cardal | 17:05 | oficial | 1 |
| 55 | Mercado | 17:06 | interp | 2 |
| 56 | Hospital | 17:07 | interp | 3 |
| 57 | Rot. do Bombeiro | 17:07 | interp | 4 |
| 58 | Escola M. de Pombal | 17:09 | oficial | L1-6 |

## Viagem 14 · Escola M. de Pombal 17:20 → Largo do Cardal 18:12 — 54 paragens (16 oficiais, 38 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 17:20 | oficial | L1-6 |
| 2 | Mercado | 17:23 | interp | 2 |
| 3 | Hospital | 17:23 | interp | 3 |
| 4 | Largo do Cardal | 17:25 | oficial | 1 |
| 5 | Rot. da Cooperativa | 17:26 | oficial | 38 |
| 6 | Rot. da Formiga | 17:27 | interp | 39 |
| 7 | Fonte Nova | 17:28 | interp | 40 |
| 8 | Estrada do Degolaço | 17:29 | interp | 59 |
| 9 | Urb. Fonte Nova (R. do Pinhal) | 17:30 | interp | 60 |
| 10 | Escola Gualdim Pais | 17:31 | oficial | 61 |
| 11 | Escadaria Gualdim Pais | 17:31 | interp | 62 |
| 12 | Estrada da Charneca | 17:31 | interp | L1-51 |
| 13 | Rot. da Formiga | 17:31 | interp | 39 |
| 14 | Fonte Nova | 17:32 | interp | 40 |
| 15 | Souto 2 | 17:32 | interp | 49 |
| 16 | Souto 1 | 17:33 | oficial | 48 |
| 17 | Estrada do Escoural | 17:34 | interp | L3-1 |
| 18 | Escoural | 17:34 | interp | L3-2 |
| 19 | R. Principal (Escola) | 17:35 | interp | L3-3 |
| 20 | Estrada (R. Principal) | 17:35 | interp | L3-4 |
| 21 | Estrada (Capela) | 17:37 | oficial | L3-5 |
| 22 | R. da Maricata | 17:38 | interp | L3-6 |
| 23 | R. dos Anjos | 17:40 | interp | L3-7 |
| 24 | R. da Fonte | 17:41 | interp | L3-8 |
| 25 | Granja | 17:42 | oficial | L3-9 |
| 26 | Alto da Granja | 17:43 | interp | L3-10 |
| 27 | PIMM (ETAP) | 17:45 | oficial | L3-11 |
| 28 | PIMM (Parque de Máquinas Municipais) | 17:46 | interp | L3-12 |
| 29 | PIMM (Associação Industrial) | 17:47 | interp | L3-13 |
| 30 | PIMM (Industrial 1) | 17:48 | interp | L3-14 |
| 31 | PIMM (Industrial 2) | 17:49 | oficial | L3-15 |
| 32 | PIMM (Industrial 1) | 17:49 | interp | L3-16 |
| 33 | PIMM (Entrada Principal) | 17:51 | oficial | L3-17 |
| 34 | Expocentro | 17:52 | interp | L3-18 |
| 35 | Alto da Granja | 17:53 | interp | L3-19 |
| 36 | Granja | 17:54 | oficial | L3-20 |
| 37 | Granja | 17:54 | interp | L3-9 |
| 38 | R. da Fonte | 17:55 | interp | L3-21 |
| 39 | R. dos Anjos | 17:55 | interp | L3-22 |
| 40 | R. da Maricata | 17:57 | interp | L3-23 |
| 41 | Estrada (Capela) | 17:59 | oficial | L3-24 |
| 42 | Estrada (R. Principal) | 18:00 | interp | L3-25 |
| 43 | R. Principal (Escola) | 18:00 | interp | L3-26 |
| 44 | Escoural | 18:01 | interp | L3-27 |
| 45 | Estrada do Escoural | 18:01 | interp | L3-28 |
| 46 | Souto 1 | 18:03 | oficial | 48 |
| 47 | Souto 2 | 18:03 | interp | 49 |
| 48 | Estrada do Degolaço | 18:05 | interp | 59 |
| 49 | Urb. Fonte Nova (R. do Pinhal) | 18:06 | interp | 60 |
| 50 | Escola Gualdim Pais | 18:07 | oficial | 61 |
| 51 | Escadaria Gualdim Pais | 18:07 | interp | 62 |
| 52 | Estrada da Charneca | 18:09 | interp | L1-51 |
| 53 | Rot. da Cooperativa | 18:11 | oficial | 38 |
| 54 | Largo do Cardal | 18:12 | oficial | 1 |

## Viagem 15 · Escola M. de Pombal 18:10 → Largo do Cardal 18:45 — 35 paragens (13 oficiais, 22 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 18:10 | oficial | L1-6 |
| 2 | Mercado | 18:13 | interp | 2 |
| 3 | Hospital | 18:13 | interp | 3 |
| 4 | Largo do Cardal | 18:15 | oficial | 1 |
| 5 | Rot. da Cooperativa | 18:16 | oficial | 38 |
| 6 | Rot. da Formiga | 18:16 | interp | 39 |
| 7 | Fonte Nova | 18:17 | interp | 40 |
| 8 | Souto 2 | 18:17 | interp | 49 |
| 9 | Souto 1 | 18:18 | oficial | 48 |
| 10 | Estrada do Escoural | 18:19 | interp | L3-1 |
| 11 | Escoural | 18:19 | interp | L3-2 |
| 12 | R. Principal (Escola) | 18:20 | interp | L3-3 |
| 13 | Estrada (R. Principal) | 18:20 | interp | L3-4 |
| 14 | Estrada (Capela) | 18:22 | oficial | L3-5 |
| 15 | R. da Maricata | 18:23 | interp | L3-6 |
| 16 | R. dos Anjos | 18:25 | interp | L3-7 |
| 17 | R. da Fonte | 18:26 | interp | L3-8 |
| 18 | Granja | 18:27 | oficial | L3-9 |
| 19 | Alto da Granja | 18:28 | interp | L3-10 |
| 20 | PIMM (ETAP) | 18:30 | oficial | L3-11 |
| 21 | PIMM (Parque de Máquinas Municipais) | 18:31 | interp | L3-12 |
| 22 | PIMM (Associação Industrial) | 18:32 | interp | L3-13 |
| 23 | PIMM (Industrial 1) | 18:33 | interp | L3-14 |
| 24 | PIMM (Industrial 2) | 18:34 | oficial | L3-15 |
| 25 | PIMM (Industrial 1) | 18:34 | interp | L3-16 |
| 26 | PIMM (Entrada Principal) | 18:36 | oficial | L3-17 |
| 27 | Expocentro | 18:37 | interp | L3-18 |
| 28 | Alto da Granja | 18:38 | interp | L3-19 |
| 29 | Granja | 18:39 | oficial | L3-20 |
| 30 | Souto 1 | 18:41 | oficial | 48 |
| 31 | Souto 2 | 18:41 | interp | 49 |
| 32 | Fonte Nova | 18:41 | interp | 40 |
| 33 | Rot. da Formiga | 18:43 | interp | 39 |
| 34 | Rot. da Cooperativa | 18:44 | oficial | 38 |
| 35 | Largo do Cardal | 18:45 | oficial | 1 |

## Viagem 16 · Largo do Cardal 19:00 → PIMM (ETAP) 19:15 — 17 paragens (6 oficiais, 11 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 19:00 | oficial | 1 |
| 2 | Rot. da Cooperativa | 19:01 | oficial | 38 |
| 3 | Rot. da Formiga | 19:01 | interp | 39 |
| 4 | Fonte Nova | 19:02 | interp | 40 |
| 5 | Souto 2 | 19:02 | interp | 49 |
| 6 | Souto 1 | 19:03 | oficial | 48 |
| 7 | Estrada do Escoural | 19:04 | interp | L3-1 |
| 8 | Escoural | 19:04 | interp | L3-2 |
| 9 | R. Principal (Escola) | 19:05 | interp | L3-3 |
| 10 | Estrada (R. Principal) | 19:05 | interp | L3-4 |
| 11 | Estrada (Capela) | 19:07 | oficial | L3-5 |
| 12 | R. da Maricata | 19:08 | interp | L3-6 |
| 13 | R. dos Anjos | 19:10 | interp | L3-7 |
| 14 | R. da Fonte | 19:11 | interp | L3-8 |
| 15 | Granja | 19:12 | oficial | L3-9 |
| 16 | Alto da Granja | 19:13 | interp | L3-10 |
| 17 | PIMM (ETAP) | 19:15 | oficial | L3-11 |

## Viagem 17 · Largo do Cardal 19:20 → PIMM (ETAP) 19:35 — 17 paragens (6 oficiais, 11 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 19:20 | oficial | 1 |
| 2 | Rot. da Cooperativa | 19:21 | oficial | 38 |
| 3 | Rot. da Formiga | 19:21 | interp | 39 |
| 4 | Fonte Nova | 19:22 | interp | 40 |
| 5 | Souto 2 | 19:22 | interp | 49 |
| 6 | Souto 1 | 19:23 | oficial | 48 |
| 7 | Estrada do Escoural | 19:24 | interp | L3-1 |
| 8 | Escoural | 19:24 | interp | L3-2 |
| 9 | R. Principal (Escola) | 19:25 | interp | L3-3 |
| 10 | Estrada (R. Principal) | 19:25 | interp | L3-4 |
| 11 | Estrada (Capela) | 19:27 | oficial | L3-5 |
| 12 | R. da Maricata | 19:28 | interp | L3-6 |
| 13 | R. dos Anjos | 19:30 | interp | L3-7 |
| 14 | R. da Fonte | 19:31 | interp | L3-8 |
| 15 | Granja | 19:32 | oficial | L3-9 |
| 16 | Alto da Granja | 19:33 | interp | L3-10 |
| 17 | PIMM (ETAP) | 19:35 | oficial | L3-11 |

## Notas

Confirmado pelo utilizador (2026-11-10):

1. Viagens 16 e 17 terminam mesmo em PIMM (ETAP), às 19:15 e 19:35 — fim real da viagem, sem continuação do circuito PIMM.
2. Viagem 5: os 16 minutos entre Souto 1 08:42 e a Rot. da Cooperativa 08:58 estão corretos como enviados (sem paragens intermédias nesse troço, ao contrário das restantes viagens).
3. RESOLVIDO 2026-11-12: coordenadas das 17 paragens novas obtidas do KML My Maps «Linha 3» (linha-3-paragens.md, refs L3-1..L3-28). Troços com paragens novas reinterpolados por distância (haversine, floor ao minuto) — 96 valores alterados; troços só com paragens conhecidas mantêm a interpolação por distância de 2026-11-10. Convenção de pins: lado subida (Souto 1→PIMM: cadeia Estrada do Escoural→…→Fonte, Granja, Alto da Granja) = refs L3-1..L3-10; lado descida (PIMM→Souto 1) = refs L3-19..L3-28; Granja descida 2.ª passagem usa o pin L3-9 (lado subida) — os dois pins da Granja ficam a 32 m, impacto 0 min.

Pontos abertos:

4. RESOLVIDO 2026-11-14 (decisão do utilizador: aplicar o padrão das 11 viagens limpas): o engano dos tempos PIMM das V1/V3/V5/V6/V9/V11 (Entrada Principal impressa com hora anterior à Industrial 2) foi corrigido com Industrial 1 (volta) = Industrial 2 e Entrada Principal = Industrial 2 + 2 min; nas V6/V9/V11 o +2 excedia o minuto oficial da Granja (09:29/12:58/14:14), pelo que a Entrada Principal ficou clampada a Industrial 2 + 1 min; Expocentro e Alto da Granja reinterpolados entre a Entrada corrigida e a Granja oficial (ambos no minuto da Granja). Valores «padrão» devem ser substituídos por oficiais quando existirem (como na Nota 9).
5. RESOLVIDO 2026-11-12 (ver Nota 3): as 17 paragens novas têm coordenadas (linha-3-paragens.md). Pendente para a integração GTFS: atribuição de stop_ids. Nota: no KML, os pins do lado descida foram colocados pela ordem geográfica aproximada, com R. Principal (Escola) entre R. dos Anjos e R. da Maricata — a ordem impressa no horário oficial (Escola depois de Estrada (R. Principal)) prevalece; os pins são posições, não sequência.
6. Troço Souto 1 → Souto 2 → Fonte Nova → Rot. da Formiga → Rot. da Cooperativa com apenas 2 min oficiais em várias viagens (≈1,6 km) — rápido, mas mantido por ser âncora oficial.
7. Viagens que partem da Escola M. de Pombal (4, 10, 11, 13, 14, 15): ordem impressa Mercado → Hospital → Largo do Cardal, mantida como enviada (não segue a ordem geográfica da ida).
8. «Granja» e «Alto da Granja» são servidas duas vezes em várias viagens (loop PIMM/Granja, passagens de ida e de volta); PIMM (Industrial 1) é servida 2× no circuito completo (ida e volta da Rua Industrial 2) — passagens repetidas, como na convenção da L2.
9. Tempos interpolados devem ser substituídos por valores oficiais quando existirem (como na Linha 1).
