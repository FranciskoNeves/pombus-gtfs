---
name: linha-4-1-horarios
description: "Linha 4.1 Amarela (Via Valdeira): horários estruturados das 11 viagens (2026-11-12), tempos oficiais + interpolados (distância nos troços com paragens conhecidas, espaçamento igual nos troços sem GPS); V5 com pausas no Cardal e na Escola M. de Pombal, V10 com segundo loop expresso."
---

Horários oficiais enviados pelo utilizador (2026-11-12). Linha 4.1 Amarela (Via Valdeira): partilha o loop da Albergaria com a Linha 4, mas desvia entre as Barrocas e a Melga pelo Casalinho, Carvalhais e Valdeira (ida e volta pelo mesmo troço, com paragens repetidas), continuando depois pelo loop do Seixo/Quinta da Casinha até à Charneca profunda da Linha 1. Paragens marcadas com ● no original (sem hora definida) foram interpoladas entre âncoras oficiais, com arredondamento para baixo ao minuto (mesma convenção da Linha 1). Nos troços compostos apenas por paragens com coordenadas (L1/L2) a interpolação é linear pela distância (haversine); nos troços com paragens novas, ainda sem coordenadas GPS, usa-se espaçamento temporal igual entre âncoras (provisório, por decisão do utilizador).

A coluna Ref. indica a passagem na sequência KML de linha-2-paragens.md ou na sequência da Linha 1 (linha1-paragens.md; L1-42 a L1-45 = paragens da Charneca profunda, L1-49/L1-50 = APRAP e Filarmónica no sentido volta, L1-51 = Estrada da Charneca volta, L1-6 = Escola M. de Pombal ida); «L4 nova» = paragem nova da Linha 4, ainda sem coordenadas; «L4.1 nova» = paragem nova da Linha 4.1, ainda sem coordenadas. Passagens duplas (Largo do Cardal, Escola M. de Pombal) codificadas como chegada + partida (convenção da L2).

DECISÃO DO UTILIZADOR (2026-11-22): cor oficial da Linha 4.1 = #FFFFA7 (amarelo claro; distinta do #FFFF00 da Linha 4). Na integração GTFS: route_color FFFFA7 com route_text_color 000000; no site, usar texto âmbar escuro (#8a8a00, padrão da L4) sobre o amarelo claro para contraste.

DESENHO V1 RECEBIDO (2026-11-25): My Maps «Linha 4.1.1» (viagem L4.1-0700), arquivado em kml/ como L41-0700-v1.kmz + .kml. Traz as coordenadas provisionais das paragens novas do desvio (Casalinho x3, Carvalhais x2, Valdeira x3, Cruta) e confirma o circuito: LS0/LS1/LS2 (desvio Valdeira, corredores novos: Barrocas PN→Casalinho e corte P149→ZD direto sem Flandes/R. de Leiria, consistente com o horário) + LS3/LS4 (Seixo/Charneca == L4-V1 published) + LS5 (cauda == TAIL4 sem o loop SW). Seixos/Charneca/cauda reutilizam geometria publicada da L4. Pausa do Cardal na V1 (07:32/07:40). Mapeamento completo, coords e flags em linha-4-1-paragens.md.

LINHA 4.1 INTEGRADA NO FEED (2026-11-25): trips L4.1-0700/0810/0910/1130/1218/1350/1618/1623/1645/1740/1840 (V1..V11, service escolar, headsign última paragem, shapes L4.1-V1..V11; ver bullet da ronda no KNOWLEDGE.md). REINTERPOLAÇÃO por distância executada nos troços com paragens novas (haversine direta entre pins consecutivos, floor ao minuto, monotonia): 2 alterações por viagem nas 9 viagens com o desvio (V1-V6, V9, V10, V11; V7/V8 sem desvio intocadas): P162 Carvalhais (volta) 07:15→07:14 e P167 Carvalhais (R. Principal) 07:16→07:15 na V1 (idem +1 min offset nas outras); resto dos tempos igual ao espaçamento anterior. Tempos oficiais (fonte «oficial») JAMAIS alterados. Casalinho (Escola Básica) P168 (coords provisórias, flag 5 em linha-4-1-paragens.md) substitui Casalinho (R. Principal 1) nas V2/V9/V11.

## Resumo

| Viagem | Início | Fim | Paragens | Oficiais | Interpoladas | Pendentes |
|---|---|---|---|---|---|---|
| 1 | Largo do Cardal 07:00 | Escola M. de Pombal 08:02 | 54 | 20 | 34 | 0 |
| 2 | Largo do Cardal 08:10 | Largo do Cardal 09:00 | 53 | 20 | 33 | 0 |
| 3 | Largo do Cardal 09:10 | Largo do Cardal 09:42 | 34 | 12 | 22 | 0 |
| 4 | Largo do Cardal 11:30 | Escola M. de Pombal 12:32 | 57 | 21 | 36 | 0 |
| 5 | Largo do Cardal 12:18 | Largo do Cardal 13:50 | 61 | 23 | 38 | 0 |
| 6 | Largo do Cardal 13:50 | Escola M. de Pombal 14:46 | 57 | 21 | 36 | 0 |
| 7 | Escola M. de Pombal 16:18 | Largo do Cardal 16:23 | 4 | 2 | 2 | 0 |
| 8 | Largo do Cardal 16:23 | Largo do Cardal 16:40 | 19 | 8 | 11 | 0 |
| 9 | Largo do Cardal 16:45 | Largo do Cardal 17:35 | 53 | 20 | 33 | 0 |
| 10 | Largo do Cardal 17:40 | Largo do Cardal 18:40 | 49 | 22 | 27 | 0 |
| 11 | Largo do Cardal 18:40 | Largo do Cardal 19:30 | 53 | 20 | 33 | 0 |
| **Total** | | | **494** | **189** | **305** | **0** |

## Viagem 1 · Largo do Cardal 07:00 → Escola M. de Pombal 08:02 — 54 paragens (20 oficiais, 34 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 07:00 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 07:01 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 07:02 | interp | L4 nova |
| 4 | Vale das Lobas | 07:03 | interp | L4 nova |
| 5 | Mouriscas | 07:04 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 07:05 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 07:06 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 07:07 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 07:07 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 07:08 | interp | L4.1 nova |
| 11 | Carvalhais | 07:09 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 07:10 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 07:11 | oficial | L4.1 nova |
| 14 | Cruta | 07:11 | interp | L4.1 nova |
| 15 | Valdeira | 07:12 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 07:13 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 07:14 | interp | L4.1 nova |
| 18 | Carvalhais | 07:15 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 07:16 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 07:17 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 07:17 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 07:18 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 07:19 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 07:20 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 07:20 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 07:21 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 07:22 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 07:23 | oficial | L4 nova |
| 29 | Zona Desportiva | 07:30 | oficial | L4 nova |
| 30 | Rot. da Cooperativa | 07:31 | interp | 38 |
| 31 | Largo do Cardal (chegada) | 07:32 | oficial | 1 |
| 32 | Largo do Cardal (partida) | 07:40 | oficial | 1 |
| 33 | Rot. da Cooperativa | 07:41 | oficial | 38 |
| 34 | R. do Seixo 1 | 07:42 | interp | L4 nova |
| 35 | R. do Seixo 2 | 07:43 | interp | L4 nova |
| 36 | Quinta da Casinha | 07:45 | oficial | L4 nova |
| 37 | Urb. Jardim das Oliveiras | 07:45 | interp | L4 nova |
| 38 | R. do Lar | 07:46 | interp | L1-42 |
| 39 | Lar Rainha Sta. Isabel | 07:47 | interp | L1-43 |
| 40 | R. da Misericórdia - Tv. D. Leonor | 07:48 | interp | L1-44 |
| 41 | Urb. D. Inês (Rot. Biscarrose) | 07:49 | oficial | L1-45 |
| 42 | Urb. Casal Galego | 07:50 | interp | L4 nova |
| 43 | Escadaria Gualdim Pais | 07:51 | interp | 62 |
| 44 | Escola Gualdim Pais | 07:52 | oficial | 61 |
| 45 | Urb. Fonte Nova (R. do Pinhal) | 07:53 | interp | 60 |
| 46 | APRAP | 07:53 | interp | L1-49 |
| 47 | R. da Fonte Nova (Filarmónica) | 07:54 | oficial | L1-50 |
| 48 | Estrada da Charneca | 07:54 | interp | L1-51 |
| 49 | Rot. da Cooperativa | 07:56 | oficial | 38 |
| 50 | Largo do Cardal | 07:57 | oficial | 1 |
| 51 | Mercado | 07:58 | interp | 2 |
| 52 | Hospital | 07:59 | interp | 3 |
| 53 | Rot. do Bombeiro | 08:00 | interp | 4 |
| 54 | Escola M. de Pombal | 08:02 | oficial | L1-6 |

## Viagem 2 · Largo do Cardal 08:10 → Largo do Cardal 09:00 — 53 paragens (20 oficiais, 33 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 08:10 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 08:11 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 08:12 | interp | L4 nova |
| 4 | Vale das Lobas | 08:13 | interp | L4 nova |
| 5 | Mouriscas | 08:14 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 08:15 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 08:16 | interp | L4 nova |
| 8 | Casalinho (Escola Básica) | 08:17 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 08:17 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 08:18 | interp | L4.1 nova |
| 11 | Carvalhais | 08:19 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 08:20 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 08:21 | oficial | L4.1 nova |
| 14 | Cruta | 08:21 | interp | L4.1 nova |
| 15 | Valdeira | 08:22 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 08:23 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 08:24 | interp | L4.1 nova |
| 18 | Carvalhais | 08:25 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 08:26 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 08:27 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 08:27 | interp | L4.1 nova |
| 22 | Casalinho (Escola Básica) | 08:28 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 08:29 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 08:30 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 08:30 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 08:31 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 08:32 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 08:33 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 08:35 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 08:37 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 08:38 | interp | L4 nova |
| 32 | Zona Desportiva | 08:40 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 08:41 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 08:42 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 08:43 | oficial | 1 |
| 36 | Rot. da Cooperativa | 08:44 | oficial | 38 |
| 37 | R. do Seixo 1 | 08:45 | interp | L4 nova |
| 38 | R. do Seixo 2 | 08:46 | interp | L4 nova |
| 39 | Quinta da Casinha | 08:48 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 08:48 | interp | L4 nova |
| 41 | R. do Lar | 08:49 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 08:50 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 08:51 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 08:52 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 08:53 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 08:54 | interp | 62 |
| 47 | Escola Gualdim Pais | 08:55 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 08:56 | interp | 60 |
| 49 | APRAP | 08:56 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 08:57 | oficial | L1-50 |
| 51 | Estrada da Charneca | 08:57 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 08:59 | oficial | 38 |
| 53 | Largo do Cardal | 09:00 | oficial | 1 |

## Viagem 3 · Largo do Cardal 09:10 → Largo do Cardal 09:42 — 34 paragens (12 oficiais, 22 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 09:10 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 09:11 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 09:12 | interp | L4 nova |
| 4 | Vale das Lobas | 09:13 | interp | L4 nova |
| 5 | Mouriscas | 09:14 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 09:15 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 09:16 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 09:17 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 09:17 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 09:18 | interp | L4.1 nova |
| 11 | Carvalhais | 09:19 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 09:20 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 09:21 | oficial | L4.1 nova |
| 14 | Cruta | 09:21 | interp | L4.1 nova |
| 15 | Valdeira | 09:22 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 09:23 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 09:24 | interp | L4.1 nova |
| 18 | Carvalhais | 09:25 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 09:26 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 09:27 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 09:27 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 09:28 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 09:29 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 09:30 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 09:30 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 09:31 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 09:32 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 09:33 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 09:35 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 09:37 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 09:38 | interp | L4 nova |
| 32 | Zona Desportiva | 09:40 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 09:41 | interp | 38 |
| 34 | Largo do Cardal | 09:42 | oficial | 1 |

## Viagem 4 · Largo do Cardal 11:30 → Escola M. de Pombal 12:32 — 57 paragens (21 oficiais, 36 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 11:30 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 11:31 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 11:32 | interp | L4 nova |
| 4 | Vale das Lobas | 11:33 | interp | L4 nova |
| 5 | Mouriscas | 11:34 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 11:35 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 11:36 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 11:37 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 11:37 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 11:38 | interp | L4.1 nova |
| 11 | Carvalhais | 11:39 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 11:40 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 11:41 | oficial | L4.1 nova |
| 14 | Cruta | 11:41 | interp | L4.1 nova |
| 15 | Valdeira | 11:42 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 11:43 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 11:44 | interp | L4.1 nova |
| 18 | Carvalhais | 11:45 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 11:46 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 11:47 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 11:47 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 11:48 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 11:49 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 11:50 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 11:50 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 11:51 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 11:52 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 11:53 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 11:55 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 11:57 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 11:58 | interp | L4 nova |
| 32 | Zona Desportiva | 12:00 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 12:01 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 12:02 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 12:10 | oficial | 1 |
| 36 | Rot. da Cooperativa | 12:11 | oficial | 38 |
| 37 | R. do Seixo 1 | 12:12 | interp | L4 nova |
| 38 | R. do Seixo 2 | 12:13 | interp | L4 nova |
| 39 | Quinta da Casinha | 12:15 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 12:15 | interp | L4 nova |
| 41 | R. do Lar | 12:16 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 12:17 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 12:18 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 12:19 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 12:20 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 12:21 | interp | 62 |
| 47 | Escola Gualdim Pais | 12:22 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 12:23 | interp | 60 |
| 49 | APRAP | 12:23 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 12:24 | oficial | L1-50 |
| 51 | Estrada da Charneca | 12:24 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 12:26 | oficial | 38 |
| 53 | Largo do Cardal | 12:27 | oficial | 1 |
| 54 | Mercado | 12:28 | interp | 2 |
| 55 | Hospital | 12:29 | interp | 3 |
| 56 | Rot. do Bombeiro | 12:30 | interp | 4 |
| 57 | Escola M. de Pombal | 12:32 | oficial | L1-6 |

## Viagem 5 · Largo do Cardal 12:18 → Largo do Cardal 13:50 — 61 paragens (23 oficiais, 38 interpoladas) · pausa no Largo do Cardal (chegada/partida) · pausa na Escola M. de Pombal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 12:18 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 12:19 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 12:20 | interp | L4 nova |
| 4 | Vale das Lobas | 12:21 | interp | L4 nova |
| 5 | Mouriscas | 12:22 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 12:23 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 12:24 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 12:25 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 12:25 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 12:26 | interp | L4.1 nova |
| 11 | Carvalhais | 12:27 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 12:28 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 12:29 | oficial | L4.1 nova |
| 14 | Cruta | 12:29 | interp | L4.1 nova |
| 15 | Valdeira | 12:30 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 12:31 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 12:32 | interp | L4.1 nova |
| 18 | Carvalhais | 12:33 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 12:34 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 12:35 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 12:35 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 12:36 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 12:37 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 12:38 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 12:38 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 12:39 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 12:40 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 12:41 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 12:43 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 12:45 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 12:46 | interp | L4 nova |
| 32 | Zona Desportiva | 12:48 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 12:49 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 12:50 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 12:58 | oficial | 1 |
| 36 | Rot. da Cooperativa | 12:59 | oficial | 38 |
| 37 | R. do Seixo 1 | 13:00 | interp | L4 nova |
| 38 | R. do Seixo 2 | 13:01 | interp | L4 nova |
| 39 | Quinta da Casinha | 13:03 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 13:03 | interp | L4 nova |
| 41 | R. do Lar | 13:04 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 13:05 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 13:06 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 13:07 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 13:08 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 13:09 | interp | 62 |
| 47 | Escola Gualdim Pais | 13:10 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 13:11 | interp | 60 |
| 49 | APRAP | 13:11 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 13:12 | oficial | L1-50 |
| 51 | Estrada da Charneca | 13:12 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 13:14 | oficial | 38 |
| 53 | Largo do Cardal | 13:15 | oficial | 1 |
| 54 | Mercado | 13:17 | interp | 2 |
| 55 | Hospital | 13:19 | interp | 3 |
| 56 | Rot. do Bombeiro | 13:20 | interp | 4 |
| 57 | Escola M. de Pombal (chegada) | 13:23 | oficial | L1-6 |
| 58 | Escola M. de Pombal (partida) | 13:45 | oficial | L1-6 |
| 59 | Hospital | 13:47 | interp | 3 |
| 60 | Mercado | 13:48 | interp | 2 |
| 61 | Largo do Cardal | 13:50 | oficial | 1 |

## Viagem 6 · Largo do Cardal 13:50 → Escola M. de Pombal 14:46 — 57 paragens (21 oficiais, 36 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 13:50 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 13:51 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 13:52 | interp | L4 nova |
| 4 | Vale das Lobas | 13:53 | interp | L4 nova |
| 5 | Mouriscas | 13:54 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 13:55 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 13:56 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 13:57 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 13:57 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 13:58 | interp | L4.1 nova |
| 11 | Carvalhais | 13:59 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 14:00 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 14:01 | oficial | L4.1 nova |
| 14 | Cruta | 14:01 | interp | L4.1 nova |
| 15 | Valdeira | 14:02 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 14:03 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 14:04 | interp | L4.1 nova |
| 18 | Carvalhais | 14:05 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 14:06 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 14:07 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 14:07 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 14:08 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 14:09 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 14:10 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 14:10 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 14:11 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 14:12 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 14:13 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 14:15 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 14:17 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 14:18 | interp | L4 nova |
| 32 | Zona Desportiva | 14:20 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 14:21 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 14:22 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 14:24 | oficial | 1 |
| 36 | Rot. da Cooperativa | 14:25 | oficial | 38 |
| 37 | R. do Seixo 1 | 14:26 | interp | L4 nova |
| 38 | R. do Seixo 2 | 14:27 | interp | L4 nova |
| 39 | Quinta da Casinha | 14:29 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 14:29 | interp | L4 nova |
| 41 | R. do Lar | 14:30 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 14:31 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 14:32 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 14:33 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 14:34 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 14:35 | interp | 62 |
| 47 | Escola Gualdim Pais | 14:36 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 14:37 | interp | 60 |
| 49 | APRAP | 14:37 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 14:38 | oficial | L1-50 |
| 51 | Estrada da Charneca | 14:38 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 14:40 | oficial | 38 |
| 53 | Largo do Cardal | 14:41 | oficial | 1 |
| 54 | Mercado | 14:42 | interp | 2 |
| 55 | Hospital | 14:43 | interp | 3 |
| 56 | Rot. do Bombeiro | 14:44 | interp | 4 |
| 57 | Escola M. de Pombal | 14:46 | oficial | L1-6 |

## Viagem 7 · Escola M. de Pombal 16:18 → Largo do Cardal 16:23 — 4 paragens (2 oficiais, 2 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Escola M. de Pombal | 16:18 | oficial | L1-6 |
| 2 | Hospital | 16:20 | interp | 3 |
| 3 | Mercado | 16:21 | interp | 2 |
| 4 | Largo do Cardal | 16:23 | oficial | 1 |

## Viagem 8 · Largo do Cardal 16:23 → Largo do Cardal 16:40 — 19 paragens (8 oficiais, 11 interpoladas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 16:23 | oficial | 1 |
| 2 | Rot. da Cooperativa | 16:24 | oficial | 38 |
| 3 | R. do Seixo 1 | 16:25 | interp | L4 nova |
| 4 | R. do Seixo 2 | 16:26 | interp | L4 nova |
| 5 | Quinta da Casinha | 16:28 | oficial | L4 nova |
| 6 | Urb. Jardim das Oliveiras | 16:28 | interp | L4 nova |
| 7 | R. do Lar | 16:29 | interp | L1-42 |
| 8 | Lar Rainha Sta. Isabel | 16:30 | interp | L1-43 |
| 9 | R. da Misericórdia - Tv. D. Leonor | 16:31 | interp | L1-44 |
| 10 | Urb. D. Inês (Rot. Biscarrose) | 16:32 | oficial | L1-45 |
| 11 | Urb. Casal Galego | 16:33 | interp | L4 nova |
| 12 | Escadaria Gualdim Pais | 16:34 | interp | 62 |
| 13 | Escola Gualdim Pais | 16:35 | oficial | 61 |
| 14 | Urb. Fonte Nova (R. do Pinhal) | 16:36 | interp | 60 |
| 15 | APRAP | 16:36 | interp | L1-49 |
| 16 | R. da Fonte Nova (Filarmónica) | 16:37 | oficial | L1-50 |
| 17 | Estrada da Charneca | 16:37 | interp | L1-51 |
| 18 | Rot. da Cooperativa | 16:39 | oficial | 38 |
| 19 | Largo do Cardal | 16:40 | oficial | 1 |

## Viagem 9 · Largo do Cardal 16:45 → Largo do Cardal 17:35 — 53 paragens (20 oficiais, 33 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 16:45 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 16:46 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 16:47 | interp | L4 nova |
| 4 | Vale das Lobas | 16:48 | interp | L4 nova |
| 5 | Mouriscas | 16:49 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 16:50 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 16:51 | interp | L4 nova |
| 8 | Casalinho (Escola Básica) | 16:52 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 16:52 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 16:53 | interp | L4.1 nova |
| 11 | Carvalhais | 16:54 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 16:55 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 16:56 | oficial | L4.1 nova |
| 14 | Cruta | 16:56 | interp | L4.1 nova |
| 15 | Valdeira | 16:57 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 16:58 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 16:59 | interp | L4.1 nova |
| 18 | Carvalhais | 17:00 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 17:01 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 17:02 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 17:02 | interp | L4.1 nova |
| 22 | Casalinho (Escola Básica) | 17:03 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 17:04 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 17:05 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 17:05 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 17:06 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 17:07 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 17:08 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 17:10 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 17:12 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 17:13 | interp | L4 nova |
| 32 | Zona Desportiva | 17:15 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 17:16 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 17:17 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 17:18 | oficial | 1 |
| 36 | Rot. da Cooperativa | 17:19 | oficial | 38 |
| 37 | R. do Seixo 1 | 17:20 | interp | L4 nova |
| 38 | R. do Seixo 2 | 17:21 | interp | L4 nova |
| 39 | Quinta da Casinha | 17:23 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 17:23 | interp | L4 nova |
| 41 | R. do Lar | 17:24 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 17:25 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 17:26 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 17:27 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 17:28 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 17:29 | interp | 62 |
| 47 | Escola Gualdim Pais | 17:30 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 17:31 | interp | 60 |
| 49 | APRAP | 17:31 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 17:32 | oficial | L1-50 |
| 51 | Estrada da Charneca | 17:32 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 17:34 | oficial | 38 |
| 53 | Largo do Cardal | 17:35 | oficial | 1 |

## Viagem 10 · Largo do Cardal 17:40 → Largo do Cardal 18:40 — 49 paragens (22 oficiais, 27 interpoladas) · pausa no Largo do Cardal (chegada/partida) · segundo loop expresso (ver notas)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 17:40 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 17:41 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 17:42 | interp | L4 nova |
| 4 | Vale das Lobas | 17:43 | interp | L4 nova |
| 5 | Mouriscas | 17:44 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 17:45 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 17:46 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 17:47 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 17:47 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 17:48 | interp | L4.1 nova |
| 11 | Carvalhais | 17:49 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 17:50 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 17:51 | oficial | L4.1 nova |
| 14 | Cruta | 17:51 | interp | L4.1 nova |
| 15 | Valdeira | 17:52 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 17:53 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 17:54 | interp | L4.1 nova |
| 18 | Carvalhais | 17:55 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 17:56 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 17:57 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 17:57 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 17:58 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 17:59 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 18:00 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 18:00 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 18:01 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 18:02 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 18:03 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 18:05 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 18:07 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 18:08 | interp | L4 nova |
| 32 | Zona Desportiva | 18:10 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 18:11 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 18:12 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 18:13 | oficial | 1 |
| 36 | Rot. da Cooperativa | 18:14 | oficial | 38 |
| 37 | Quinta da Casinha | 18:18 | oficial | L4 nova |
| 38 | Urb. D. Inês (Rot. Biscarrose) | 18:22 | oficial | L1-45 |
| 39 | Escola Gualdim Pais | 18:25 | oficial | 61 |
| 40 | R. da Fonte Nova (Filarmónica) | 18:27 | oficial | L1-50 |
| 41 | Rot. da Cooperativa | 18:29 | oficial | 38 |
| 42 | Largo do Cardal | 18:30 | oficial | 1 |
| 43 | Mercado | 18:31 | interp | 2 |
| 44 | Hospital | 18:32 | interp | 3 |
| 45 | Rot. do Bombeiro | 18:33 | interp | 4 |
| 46 | Escola M. de Pombal | 18:35 | oficial | L1-6 |
| 47 | Hospital | 18:37 | interp | 3 |
| 48 | Mercado | 18:38 | interp | 2 |
| 49 | Largo do Cardal | 18:40 | oficial | 1 |

## Viagem 11 · Largo do Cardal 18:40 → Largo do Cardal 19:30 — 53 paragens (20 oficiais, 33 interpoladas) · pausa no Largo do Cardal (chegada/partida)

| # | Paragem | Hora | Fonte | Ref. |
|---|---|---|---|---|
| 1 | Largo do Cardal | 18:40 | oficial | 1 |
| 2 | R. de Albergaria 1 (Largo S. Sebastião) | 18:41 | interp | L4 nova |
| 3 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 18:42 | interp | L4 nova |
| 4 | Vale das Lobas | 18:43 | interp | L4 nova |
| 5 | Mouriscas | 18:44 | oficial | L4 nova |
| 6 | Quinta das Barrocas | 18:45 | interp | L4 nova |
| 7 | Barrocas (Antiga Passagem de Nível) | 18:46 | interp | L4 nova |
| 8 | Casalinho (R. Principal 1) | 18:47 | oficial | L4.1 nova |
| 9 | Casalinho (R. Principal 2) | 18:47 | interp | L4.1 nova |
| 10 | Casalinho (Capela) | 18:48 | interp | L4.1 nova |
| 11 | Carvalhais | 18:49 | interp | L4.1 nova |
| 12 | Valdeira (R. Marquês de Pombal) | 18:50 | interp | L4.1 nova |
| 13 | Valdeira (Capela) | 18:51 | oficial | L4.1 nova |
| 14 | Cruta | 18:51 | interp | L4.1 nova |
| 15 | Valdeira | 18:52 | interp | L4.1 nova |
| 16 | Valdeira (Capela) | 18:53 | oficial | L4.1 nova |
| 17 | Valdeira (R. Marquês de Pombal) | 18:54 | interp | L4.1 nova |
| 18 | Carvalhais | 18:55 | interp | L4.1 nova |
| 19 | Carvalhais (R. Principal) | 18:56 | interp | L4.1 nova |
| 20 | Casalinho (Capela) | 18:57 | oficial | L4.1 nova |
| 21 | Casalinho (R. Principal 2) | 18:57 | interp | L4.1 nova |
| 22 | Casalinho (R. Principal 1) | 18:58 | oficial | L4.1 nova |
| 23 | Barrocas (Entronc. Valdeira) | 18:59 | interp | L4 nova |
| 24 | Melga (Entronc. R. da Catela) | 19:00 | oficial | L4 nova |
| 25 | Melga (Casa Branca) | 19:00 | interp | L4 nova |
| 26 | Barrocas (Entronc. R. dos Vicentes) | 19:01 | interp | L4 nova |
| 27 | R. de Albergaria 3 | 19:02 | interp | L4 nova |
| 28 | R. de Albergaria 4 | 19:03 | oficial | L4 nova |
| 29 | Flandes (Campo de Futebol) | 19:05 | interp | L4 nova |
| 30 | Flandes (Jardim de Infância) | 19:07 | oficial | L4 nova |
| 31 | R. de Leiria (Campo de Futebol - Piscina) | 19:08 | interp | L4 nova |
| 32 | Zona Desportiva | 19:10 | oficial | L4 nova |
| 33 | Rot. da Cooperativa | 19:11 | interp | 38 |
| 34 | Largo do Cardal (chegada) | 19:12 | oficial | 1 |
| 35 | Largo do Cardal (partida) | 19:13 | oficial | 1 |
| 36 | Rot. da Cooperativa | 19:14 | oficial | 38 |
| 37 | R. do Seixo 1 | 19:15 | interp | L4 nova |
| 38 | R. do Seixo 2 | 19:16 | interp | L4 nova |
| 39 | Quinta da Casinha | 19:18 | oficial | L4 nova |
| 40 | Urb. Jardim das Oliveiras | 19:18 | interp | L4 nova |
| 41 | R. do Lar | 19:19 | interp | L1-42 |
| 42 | Lar Rainha Sta. Isabel | 19:20 | interp | L1-43 |
| 43 | R. da Misericórdia - Tv. D. Leonor | 19:21 | interp | L1-44 |
| 44 | Urb. D. Inês (Rot. Biscarrose) | 19:22 | oficial | L1-45 |
| 45 | Urb. Casal Galego | 19:23 | interp | L4 nova |
| 46 | Escadaria Gualdim Pais | 19:24 | interp | 62 |
| 47 | Escola Gualdim Pais | 19:25 | oficial | 61 |
| 48 | Urb. Fonte Nova (R. do Pinhal) | 19:26 | interp | 60 |
| 49 | APRAP | 19:26 | interp | L1-49 |
| 50 | R. da Fonte Nova (Filarmónica) | 19:27 | oficial | L1-50 |
| 51 | Estrada da Charneca | 19:27 | interp | L1-51 |
| 52 | Rot. da Cooperativa | 19:29 | oficial | 38 |
| 53 | Largo do Cardal | 19:30 | oficial | 1 |

## Notas

Convenções (como nas linhas anteriores):

1. Viagem 5: Escola M. de Pombal com dois tempos (13:23/13:45) — codificada como chegada 13:23 + partida 13:45 (pausa de 22 min) e volta ao Largo do Cardal 13:50, como nas pausas confirmadas nas L2/L3.1.
2. Passagem dupla pelo Largo do Cardal (chegada + partida) nas viagens com continuação: pausas de 8 min (V1 7:32/7:40, V4 12:02/12:10, V5 12:50/12:58), 2 min (V6 14:22/14:24) e 1 min (V2 8:42/8:43, V9 17:17/17:18, V10 18:12/18:13, V11 19:12/19:13).
3. Troços com paragens novas sem GPS (Albergaria, Casalinho/Carvalhais/Valdeira, Seixo/Casinha/Jardim das Oliveiras/Casal Galego): interpolados por espaçamento temporal igual entre âncoras; os troços compostos só por paragens conhecidas (Charneca profunda da L1, Fonte Nova, caudas urbanas) mantêm a interpolação por distância.
4. Normalização: «R. de Albergaria 2 - Ace. Piscina Municipal» (V1) e «R. de Albergaria 2» (restantes viagens) = «R. de Albergaria 2 (Ace. Piscinas Municipais)», a mesma paragem da Linha 4.

Pontos abertos:

5. Viagem 1 não serve Flandes (Campo de Futebol/Jardim de Infância) nem R. de Leiria: R. de Albergaria 4 07:23 → Zona Desportiva 07:30 direto — mantido como impresso.
6. Viagem 10: o segundo loop (após a partida do Cardal 18:13) é EXPRESSO — Coop 18:14 → Quinta da Casinha 18:18 → Urb. D. Inês (Rot. Biscarrose) 18:22 → Escola Gualdim Pais 18:25 → R. da Fonte Nova (Filarmónica) 18:27 → Coop 18:29 → Cardal 18:30, sem R. do Seixo, Urb. Jardim das Oliveiras, R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia, Urb. Casal Galego, Escadaria, Urb. Fonte Nova (R. do Pinhal), APRAP e Estrada da Charneca; sem paragens interpoladas nesse troço — mantido como impresso.
7. Viagens 2 e 9 servem «Casalinho (Escola Básica)» em vez de «Casalinho (R. Principal 1)» (ida e volta) — mantido como impresso; confirmar se é paragem distinta ou nome alternativo da mesma. RESOLVIDO (rondas 2026-11-25 e 2026-11-25b): paragem distinta — P168 oficial do desenho 4.1.2 (39.892626,-8.6357688); ronda 4.1.2 integrou o caminho da Escola nas V2/V9 com TEMPOS TODOS INALTERADOS (a reinterpolação por distância com o P168 oficial colapsa nos mesmos minutos: span Escola→Valdeira (Capela) frações 0.248/0.357/0.692/0.818 → 08:17/08:18/08:19/08:20; span Capela→Escola → 08:27) — só os shape_dist_traveled das V2/V9 mudaram (ida +163.5 m desde o P168; volta P168 12856.5→11137.4; P144 e seguintes ‑1940.1; clamp P153=P152+0.1 mantém).
8. O desvio Valdeira serve paragens repetidas: Valdeira (Capela), Casalinho (Capela), Casalinho (R. Principal 1)/Escola Básica, Valdeira (R. Marquês de Pombal) e Carvalhais, 2× cada (ida e volta pelo mesmo troço); «Valdeira», «Cruta» e «Carvalhais (R. Principal)» só no interior do desvio — passagens repetidas, convenção da L2.
9. 10 paragens novas da L4.1 sem coordenadas GPS: Casalinho (R. Principal 1), Casalinho (R. Principal 2), Casalinho (Capela), Casalinho (Escola Básica), Carvalhais, Carvalhais (R. Principal), Valdeira (R. Marquês de Pombal), Valdeira (Capela), Cruta, Valdeira — envia KML/coords como na L2 para reinterpolação por distância e stop_ids.
10. Tempos interpolados devem ser substituídos por valores oficiais quando existirem (como na Linha 1).


Nota ronda 4.1.2b: corrigida a volta das V2/V9 (da Escola vai direto ao Entroncamento pela estrada LS2[358:]; nunca passa no pin da PN); P144 volta e seguintes −128.8 m (P144 11406.5, fim 22701.4, total 22707.1 m); ida e P168 volta intocados; tempos TODOS inalterados.