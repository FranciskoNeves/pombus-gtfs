---
name: linha-7-paragens
description: "Linha 7 Cinza: desenho My Maps «Linha 7» (mid=1kdm6TO7gjuxwRJe2x21ITNN-05KIMhY, 2026-11-29) analisado: 5 legs tipo Directions (Expocentro→Crespos EP→Pinheiro Manso 2→Figueiras 1→Santorum Souto→Degolaço), 44 pins; coords das 32 paragens «L7 nova» obtidas; vaivém Mendes desenhado (retrace); mapeamento pins↔horário por posição (EP2/EP1, EP=Roussa de Cima (EP), Verdelha=Ribeira da Roussa, Figueiras 2=Sr. das Almas 2); flag do artefacto LS4 (excursão Souto 1 NE)."
---

> ESTADO: INTEGRADA no feed em 2026-11-29 (feed 2026-11-29a-linha5-6-7): 10 trips, 32 paragens novas P183–P214, shapes L7-V1..V10 no repo (blob ce898593), página linha-7-cinza.html. Cor oficial aplicada 2026-11-30: #A6A6A6 (routes.txt A6A6A6/000000, medida do horário da Câmara; título oficial «Linha 7 - CINZA»). Flags A (excursão LS4 cortada), B e C (mapeamentos por posição) resolvidas/confirmadas pelo utilizador em 2026-11-29.

# Linha 7 Cinza — Paragens e traçado (desenho My Maps 2026-11-29)

Fonte: Google My Maps «Linha 7» do utilizador (mid=1kdm6TO7gjuxwRJe2x21ITNN-05KIMhY), KML descarregado via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…"` (método reutilizável). Arquivado em kml/ como L7-0700-v1.kmz + L7-0700-v1.kml (nome interno «Linha 7»). O desenho cobre o loop norte COMPLETO + regresso Souto→Degolaço = a geometria da V1 (única viagem que parte do Expocentro 07:00) e a espinha dorsal comum a TODAS as viagens.

## Estrutura do desenho

5 legs tipo Directions (nome «Rotas de X até Y»), 44 pins, 3139 pts brutos:

| Leg | De → Para | Pts | Comprimento | Join com anterior |
|---|---|---|---|---|
| LS0 | Alto da Granja (Expocentro) → Alto dos Crespos (Estrada Principal) | 965 | 6308,8 m | — |
| LS1 | Alto dos Crespos (EP) → R. do Pinheiro Manso 2 | 398 | 3961,3 m | 4,072 m keep-both (gémeos EP 4,7 m) |
| LS2 | R. do Pinheiro Manso 2 → R. das Figueiras 1 | 940 | 5075,5 m | 0,000 dedup exato (gémeos PM2 0,25 m) |
| LS3 | R. das Figueiras 1 → Santorum (Souto) | 740 | 5860,6 m | 0,000 dedup exato (gémeos Figueiras 1 0,23 m) |
| LS4 | Santorum (Souto) → Estrada do Degolaço | 96 | 1963,0 m | 3,443 m keep-both (gémeos Santorum 3,6 m) |

CAT bruta: 3137 pts / 23 176,8 m (LS0–LS3 = loop norte puro 21 206,2 m; LS4 = regresso Souto→Degolaço). Velocidade de referência V1: Expocentro 07:00 @0 → Souto 1 07:39 @21 210 = 32,6 km/h ✓.

## Descobertas estruturais (validam o horário impresso)

1. VAIVÉM DE MENDES ESTÁ DESENHADO: LS1 contém o retrace exato Regato→Mendes e volta (espelho ~17 096: passagem de ida @7866, fundo Mendes @~8548, regresso @~9243; pontos repetidos byte-idênticos nas duas subidas). Ordem impressa rows 12-18 (Afonsos→Regato→Covão→Mendes→Covão→Regato→PM1) encaixa EXACTAMENTE com o retrace: Regato out @7866 → Covão out @~8250 → Mendes @8547,9 → Covão back @~8850 → Regato back @~9243 → PM1 @10129,5 → PM2 @10273,8. Hops ~300-400 m/1 min ✓. O utilizador colocou 2 pins cada para Covão e Regato (lados ida/volta, 12-22 m) — precedentes L3 pins subida/descida.
2. DIP DOS CREPOS ENCAIXA: LS2 desce do PM3 ao R. dos Barreiros (fundo @~11332) e sobe de novo; ES1 (pin 39.9058902,-8.6908791) é atravessada 2× (descida @11099 transit, subida @11643 SERVIDA). Ordem impressa rows 20-23 (PM3→R. dos Barreiros→ES1→ES2) = R. dos Barreiros @11371,2 na descida + ES1 @11643 na subida + ES2 @12159,1 ✓ monotónico.
3. RIBEIRA DA ROUSSA É PONTO COMUM LS2/LS3: o pin (39.9104713,-8.6788979) projeta na LS2 @13319,9 (off 0,2 m, sentido este) E na LS3 @16454,2 (off 0,0 m, sentido oeste). Servida na 1.ª passagem (row 25); a 2.ª é transit entre Forno e Roussa (sem row impressa) ✓.

## Tabela pins ↔ paragens (coords verbatim 7 dec; along/off sobre a CAT com o corte da flag 1 aplicado ao LS4)

| Pin My Maps | Coords | Along (m) | Off (m) | Paragem horário | Obs. |
|---|---|---|---|---|---|
| Alto da Granja (Expocentro) | 39.9349175,-8.6604125 | 0,1 | — | Expocentro | = L3-18 (39.934691,-8.660235), jitter 29 m (intrínseco, ver Flags 6) |
| Egeo (Bca) | 39.9380840,-8.6711343 | 1069,3 | 0,3 | EGEO (BCA) | NOVA |
| Pinheirinho | 39.9369521,-8.6860109 | 2356,8 | 0,2 | Pinheirinho | NOVA; âncora of 07:04 (35 km/h do Expocentro ✓) |
| Pinheirinho (Capela) | 39.9369185,-8.6922219 | 2886,6 | 0,2 | Pinheirinho (Capela) | NOVA |
| Barroco | 39.9334864,-8.6887926 | 3389,3 | 0,4 | Barroco | NOVA |
| Cavadinha 1 | 39.9250821,-8.6855550 | 4562,7 | 0,4 | Cavadinha 1 | NOVA; âncora of (44 km/h do Pinheirinho, aceitável) |
| Cavadinha 2 | 39.9205791,-8.6876527 | 5110,5 | 0,2 | Cavadinha 2 | NOVA |
| Estrada de Soure | 39.9149591,-8.6890082 | 5760,8 | 0,2 | Estrada de Soure | NOVA |
| Roussa de Cima (Capela) | 39.9113974,-8.6901359 | 6174,7 | 0,3 | Roussa de Cima (Capela) | NOVA; âncora of (24 km/h ✓) |
| Alto dos Crespos (Estrada Principal) #1 | 39.9104599,-8.6910350 | 6309,2 | 0,2 | Estrada Principal 2 | fim da LS0; geminado com #2 a 4,7 m (leg boundary), usar 1.ª ocorrência (precedente Travasso) |
| Alto dos Crespos (Estrada Principal) #2 | 39.9104390,-8.6910652 | 6312,5 | 0,3 | (dup do anterior) | início da LS1 |
| Crespos (Estrada Principal) | 39.9103246,-8.6984949 | 6991,2 | 0,6 | Estrada Principal 1 | mapping por posição (ver Flag 2) |
| Entroncamento dos Afonsos | 39.9098603,-8.7035152 | 7450,6 | 0,3 | Entroncamento Afonsos | NOVA |
| Entroncamento do Regato #1 (ida) | 39.9067212,-8.7061471 | 7866,0 | 0,1 | Entroncamento do Regato (1.ª) | NOVA; passagem de ida |
| Mendes (Capela) | 39.9032769,-8.7125882 | 8547,9 | 0,3 | Mendes (Capela) | NOVA; âncora of; fundo do vaivém |
| Covão dos Mendes #1 (ida) | 39.9046893,-8.7097381 | ~8250 (out) | 0,1 | Covão dos Mendes (1.ª) | NOVA; passagem de ida |
| Covão dos Mendes #2 (volta) | 39.9047774,-8.7095226 | 8860,4 | 0,1 | Covão dos Mendes (2.ª) | passagem de volta (22 m do #1) |
| Entroncamento do Regato #2 (volta) | 39.9068170,-8.7060639 | ~9243 (back) | 0,1 | Entroncamento do Regato (2.ª) | passagem de volta (12 m do #1) |
| R. do Pinheiro Manso 1 | 39.9101026,-8.6984982 | 10129,5 | 0,2 | R. do Pinheiro Manso 1 | NOVA; 25 m do pin Crespos (EP), passagens distintas |
| R. do Pinheiro Manso 2 #1 | 39.9088733,-8.6989117 | 10273,8 | 0,1 | R. do Pinheiro Manso 2 | âncora of 07:21; geminado com #2 a 0,25 m |
| R. do Pinheiro Manso 2 #2 | 39.9088711,-8.6989116 | 10274,1 | 0,1 | (dup do anterior) | início da LS2 |
| R. do Pinheiro Manso 3 | 39.9075841,-8.6953719 | 10645,8 | 0,3 | R. do Pinheiro Manso 3 | NOVA |
| Alto dos Crespos (R. dos Barreiros) | 39.9035376,-8.6909124 | 11371,2 | 0,3 | Alto dos Crespos (R. dos Barreiros) | NOVA; servida na descida do dip |
| Alto dos Crespos (Estrada de Soure 1) | 39.9058902,-8.6908791 | 11643 (up) | 0,1 | Alto dos Crespos (ES 1) | NOVA; descida @11099 = transit |
| Alto dos Crespos (Estrada de Soure 2) | 39.9104393,-8.6904072 | 12159,1 | 0,2 | Alto dos Crespos (ES 2) | NOVA |
| Roussa de Cima (Estrada Principal) | 39.9118056,-8.6853445 | 12744,1 | 0,6 | Estrada Principal (row of) | NOVA; mapping por posição (Flag 3) |
| Ribeira da Roussa | 39.9104713,-8.6788979 | 13319,9 | 0,2 | R. Principal (R. do Verdelha) | NOVA; mapping por posição (Flag 3); 2.ª passagem @16454 na LS3 = transit |
| R. Sr. das Almas 1 | 39.9100958,-8.6712437 | 14216,8 | 0,0 | R. Sr. das Almas 1 | NOVA |
| R. Sr. das Almas 2 | 39.9124053,-8.6665598 | 14701,4 | 0,5 | R. das Figueiras 2 | âncora of 07:27; mapping por posição (Flag 3) |
| R. das Figueiras 1 #1 | 39.9069282,-8.6678547 | 15350,1 | 0,2 | R. das Figueiras 1 | NOVA; geminado com #2 a 0,23 m |
| R. das Figueiras 1 #2 | 39.9069303,-8.6678541 | 15350,1 | 0,0 | (dup do anterior) | início da LS3 |
| R. do Forno | 39.9077621,-8.6722327 | 15769,0 | 0,2 | R. do Forno | NOVA |
| Roussa (R. do Outeiro) | 39.9146422,-8.6770515 | 17075,5 | 0,3 | Roussa (R. do Outeiro) | âncora of 07:30 |
| Roussa (R. da Escola) | 39.9160549,-8.6750275 | 17319,4 | 0,3 | Roussa (R. da Escola) | NOVA |
| Roussa de Baixo | 39.9189878,-8.6702756 | 17876,9 | 0,4 | Roussa de Baixo | NOVA |
| R. Vale da Vinha | 39.9211714,-8.6674726 | 18226,8 | 0,3 | R. Vale da Vinha | NOVA |
| Cotrofe | 39.9245781,-8.6644366 | 18709,5 | 0,3 | Cotrofe | âncora of 07:34 |
| Granja (R. Principal) | 39.9274728,-8.6538538 | 19697,6 | 0,4 | Granja (R. Principal) | NOVA (a ~470 m oeste da Granja L3) |
| Granja | 39.9296727,-8.6484402 | 20228,5 | 0,3 | Granja | = L3-20 (39.929592,-8.648454) jitter 9 m ✓; âncora of 07:37 |
| Santorum (Souto) #1 | 39.9239564,-8.6416236 | 21210 (fim LS3) | 0,0 | Souto 1 | = ref 48 (39.92395,-8.641679) jitter 5 m ✓; âncora of 07:39 |
| Santorum (Souto) #2 | 39.9239872,-8.6416323 | (início LS4) | 0,0 | (dup do anterior) | geminado a 3,6 m |
| Souto | 39.9214571,-8.6402837 | 22295,9* | 0,3 | Souto 2 | = ref 49 (39.92142,-8.640372) jitter 9 m ✓ (*along pós-corte, ver Flag 1) |
| Fonte Nova (R. Figueira da Foz) | 39.9161436,-8.6375583 | 22944,7* | 0,3 | — | WAYPOINT, NÃO usar (precedente L6 flag C; Fonte Nova = P76 39.92045,-8.639981) |
| Estrada do Degolaço | 39.9166440,-8.6398202 | 23176,8* | 0,4 | Estrada do Degolaço | = ref 59 (39.916669,-8.639811) jitter 3 m ✓; fim do desenho |

## Âncoras oficiais V1 encaixadas (9/9 + Covão/Regato do vaivém)

Expocentro 07:00 @0 (35,4 km/h) · Pinheirinho 07:04 @2356,8 · Cavadinha 1 07:07 @4562,7 (44,1) · Roussa de Cima (Capela) 07:11 @6174,7 (24,2) · Mendes (Capela) 07:16 @8547,9 (28,5) · PM2 07:21 @10273,8 (20,7) · Estrada Principal 07:24 @12744,1 (49,4 — ver Flag 5) · Figueiras 2 07:27 @14701,4 (39,9) · Roussa (R. do Outeiro) 07:30 @17075,5 (47,4 no span of Figueiras 2→Roussa; Figueiras 1/Forno reinterpoladas resolvem) · Cotrofe 07:34 @18709,5 (27,9) · Granja 07:37 @20228,5 (30,5) · Souto 1 07:39 @21210 (29,5). Interps da transcrição de 2026-11-12 (espaçamento igual) serão REINTERPOLADAS por distância na integração (decisão 2026-11-12); os valores impressos atuais (ex. Forno 07:29 = 78 km/h vs Roussa 07:30) eram provisórios e colapsam corretamente após a reinterp (span of Figueiras 2 07:27 → Roussa 07:30: Figueiras 1 07:27, Forno 07:28).

## Flags

1. (A — GEOMETRIA) EXCURSÃO LS4 = ARTEFACTO Directions: a LS4 parte do pin Santorum #2 para NE até (39.92679,-8.64103) (~312 m, com micro-spike de 20 m no fim) e RETRACEia de volta (cat 21213→21910, ~698 m extra), antes de descer ao Souto 2 → FN(RFF) → Degolaço. IMPOSSÍVEL nos tempos oficiais: Souto 1 07:39 of → Escola Gualdim 07:43 of (V1) = 4 min; com a excursão seriam ~3,1 km = 46+ km/h com 3 paragens intermédias; sem ela ~2,4 km = 36 km/h ✓. CORTE: remover cat 21213→~21990, emendar Souto 1 (39.92396,-8.64162) → LS4 @22009 (39.92381,-8.64158), conector ~17 m (precedentes 294,9 m L6-dip). Souto 2→Degolaço pós-corte = ~880 m; âncoras V2 Souto 2 08:51 → Degolaço 08:53 ✓ 26 km/h. CONFIRMAR com o utilizador (padrão L6 flag B: artefacto, cortar).
2. (B — NOMES) «Estrada Principal 2/1» (rows 10/11, interp em todas as viagens): 3 candidatos para 2 rows — gémeos «Alto dos Crespos (Estrada Principal)» @6309,2/6312,5 (4,7 m) + pin «Crespos (Estrada Principal)» @6991,2. DEFAULT por velocidade: EP2 = gémeo #1 @6309,2 (135 m da RCC, mesmo minuto ✓), EP1 = «Crespos (Estrada Principal)» @6991,2 (682 m/1 min = 41 km/h, aceitável na EP); alternativa (paragem dupla nos gémeos) dá EP1→Afonsos 1138 m/1 min = 68 km/h ✗. A confirmar.
3. (C — NOMES) Cruzamento por posição (pattern L3.1-DIC): «Estrada Principal» (row of) = pin «Roussa de Cima (Estrada Principal)» @12744,1; «R. Principal (R. do Verdelha)» = pin «Ribeira da Roussa» @13319,9 (576 m/1 min ✓); «R. das Figueiras 2» (row of) = pin «R. Sr. das Almas 2» @14701,4 (484 m ✓); «R. Sr. das Almas 1» = pin homónimo @14216,8 (897 m ✓). Leituras por nome puro são geometricamente impossíveis (não há pins «Verdelha» nem «Figueiras 2»). A confirmar.
4. (D — GTFS) Paragens duplas do vaivém Mendes: Covão e Regato têm pins de ida e de volta (12-22 m). Ou 1 stop_id servido 2× (dists monotónicas ✓ com o retrace) ou 2 stop_ids tipo L2 «(volta)». Decidir na integração (precedentes: Cardal chegada/partida; Coop P27/P53).
5. (E — QUIRK) Span of PM2 07:21 → Estrada Principal 07:24: 2470,3 m/3 min = 49,4 km/h com 4 paragens intermédias (PM3, R. dos Barreiros, ES1, ES2) — quirk do horário impresso (ambas oficiais, confirmado na V2 08:33→08:36); precedentes L3-1720 (98 km/h) e L5-Covas (60 km/h). Tempos ficam byte-verbatim; dists fiéis à geometria.
6. (F — MENOR) Jitter do Expocentro: pin do desenho 29 m do L3-18 oficial; a paragem fica com as coords oficiais do stops.txt e projeta no início da LS0 com off ~29 m (intrínseco, entre P06 25,1 m e P08 ~104 m; aceitável, documentar).
7. (G — MENOR) Cor da rota L7 «Cinza» por definir (hex oficial não publicado pela Câmara; usar cinza neutro ex. 808080 a confirmar).
8. WAYPOINTS confirmados (NÃO paragens): «Fonte Nova (R. Figueira da Foz)» (precedente L6), micro-spike (39.92679,-8.64103) do corte da Flag 1.

## O que o desenho NÃO cobre (composição na integração)

- Ida das V2/V3/V4/V6/V10 (direta): Cardal→Coop→Formiga→FN (P76, dupla confirmada V2/V3/V4)→Souto 2→Souto 1 = blocos publicados (L2/L3); FN dupla: verificar na integração o mecanismo contra os shapes L3 publicados (P75/P76 servidas 2× nas trips do vale), eventual micro-desenho.
- Ida das V5/V8/V9 (via Degolaço): Degolaço→Urb FN→Escola Gualdim→Escadaria→Charneca→(Formiga/RFP)→FN 2.ª→Souto 2→Souto 1 = blocos publicados (L2/L3/L3.1).
- Entrada no loop: Souto 1→Granja = cauda da LS3 REVERSA (982 m, âncoras V2 08:05→08:08 = 20 km/h ✓, SEM Granja R. Principal na ida); Granja→Alto da Granja→Expocentro (V1/V3/V4/V6/V8/V10) ou →PIMM ETAP→PMM→Assoc. Industrial→Entrada Principal (V2/V5/V9, sem Industrial 1/2, pattern L3.1-V4 PIMMDIRECT) = blocos publicados L3/L3.1.
- regresso: LS4 pós-corte (Souto 2→Degolaço ~880 m) == corredor publicado L3 V2/V8/V9 (calibração 2026-11-12) — verificar identidade na integração; caudas urbanas/escolares e volta direta V8/V9 (Souto 2→P76→Formiga→Coop→Cardal) = blocos publicados.
- V7 (16:20 Escola MP→Cardal) e V10 (termina na Granja 19:36) = só blocos publicados + loop.

## Estado L7 pós-ronda

Horários estruturados (2026-11-12, 517 passagens) ✓ · Coords das 32 «L7 nova» ✓ (esta ronda) · Geometria do loop norte + regresso ✓ (esta ronda) · Flags 1-3 por confirmar · Integração pendente (rota L7, stops P169+, 10 trips, scanner S7 block-scan, reinterp por distância, encoder/chunks/push padrão, página site, cor por definir).
