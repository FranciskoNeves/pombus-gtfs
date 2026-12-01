---
name: linha-6-paragens
description: "Linha 6 Lilás: mapeamento das paragens do desenho Rota 1 «Linha 6.1» (My Maps 2026-11-26) contra o horário e o stops.txt; coordenadas provisionais das 12 paragens novas (Leais/Águas Férreas/Ranha/Travasso/Mancos/Terrinha) extraídas dos pins; corredores Albergaria/Charneca/volta NE coincidentes com o publicado; flags por confirmar (excursão IC2, dip da Escadaria, cauda Fonte Nova, IC2 Travasso sem pin)."
---

> ESTADO: INTEGRADA no feed em 2026-11-29 (feed 2026-11-29a-linha5-6-7): 12 trips, 14 paragens novas P169–P182, shapes L6-V1/V2/V6/V7/V8/V9/V12 no repo (blob ce898593), página linha-6-lilas.html. Cor oficial aplicada 2026-11-30: #D6BFF7 (routes.txt D6BFF7/000000, medida do horário da Câmara). Fix FN = fatia L3-V2 (seq 139→168 + U-turn + 1239→1278, +930,7 m); V8 = corrida curta Escola→Cardal 16:25; escolares V9 16:30/17:30 com pausa na Escola.

# Linha 6 — mapeamento das paragens (fonte: desenho Rota 1 «Linha 6.1» = V1, 2026-11-26)

Fonte: My Maps do utilizador (mid=1U_8v8sNcQDcqzwE40iZ4pAZEu6_hfgI, nome interno «Linha 6.1», o desenho da ROTA 1 da L6 que o utilizador chamou «a V1»; planificação acordada: R1 = V1-V5, R2 = V6/V7, R3 = V9-V12, V8 não precisa de desenho), KML descarregado via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…&usp=sharing"`, arquivado em kml/ como L6-0700-v1.kmz + .kml. 3 LineStrings (604+401+247 = 1252 pts brutos) e 24 pins. Horário de referência: linha-6-horarios.md (12 viagens, 370 passagens, 124 oficiais; V1 impressa = 26 paragens, viagem 06:45→07:20).

IMPORTANTE: os pins deste desenho são WAYPOINTS DE ROTEIRO do My Maps, mas pela regra do projeto os pins ficam como coords oficiais das paragens novas (padrão L5). As 12 paragens novas abaixo são PROVISÓRIAS até confirmação do utilizador.

## Geometria (3 legs)

- LS0 Largo do Cardal→Travasso (Rua Principal) 604 pts: Cardal→Coop→sai de Pombal a SO→[EXCURSÃO IC2, flag 1: cat 3022,8→6360,9 ≈ 3,34 km; passo único de 658,5 m a cat 3056 (39.898240,-8.645970)→(39.895880,-8.653050), meia-volta na zona do nó IC2/Águas Férreas (39.89258,-8.65961), regresso por faixa paralela ~35-150 m a nascer até (39.89981,-8.64116)]→Leais 1→Leais 2→Águas Férreas 1→Águas Férreas 2→Ranha (Capela/Associação/Escola)→[gap único de 650,5 m estilo via rápida (39.88190,-8.67607)→(39.88612,-8.67079), onde falta o pin do IC2 (Travasso), flag 4]→Travasso.
- LS1 Travasso (Rua Principal)→Escadaria Gualdim Pais 401 pts: Entronc. R. da Fonte (waypoint, NÃO paragem)→Travasso (R. da Escola)→Mancos→Mancos (R. da Charneca)→R. da Terrinha→Charneca (R. Principal)→Charneca (Capela)→Centro Recreativo→Escadaria.
- LS2 Escadaria Gualdim Pais→Largo do Cardal 40 247 pts: [DIP DA ESCADARIA, flag 2: LS2[0] (pin Escadaria) desce 380 m a sul até (39.90762,-8.64196), U-turn, sobe por rua paralela ~150-200 m a este, retoma o corredor publicado em LS2[51] (39.90803,-8.64042)]→Estrada da Charneca→Rot. da Cooperativa (3100-430)→Largo do Cardal 40.

Joins: LS0→LS1 e LS1→LS2 exatos byte-idênticos (2 dedups, os pins gémeos do Travasso e da Escadaria estão sobre as junções). CAT: 1250 pts / 19 429,7 m. Viagem V1 06:45→07:20 = 35 min ≈ 33 km/h.

## Corredores vs shapes publicados (grid 40 m)

- PUB cat 0→~1671: cabeça Cardal→SO == corredor ALBERG publicado (L4-V2..V10, L4.1-V1, L5-LS0) a 0,0 m; passa a Coop ida (P27) a 12,0 m @cat 489,8.
- NOVO cat ~1865→15310: todo o território Leais→Águas Férreas→Ranha→Travasso→Mancos→Terrinha (nunca desenhado), INCLUINDO a excursão IC2; o troço Terrinha→Charneca (R. Principal) também é NOVO.
- PUB cat 15361→17544: Charneca R. Direita (P38 passado sem ser servido, 13,2 m off — correto, a V1 não o serve)→R. Principal (P39)→Capela (P40)→CR (P41)→Escadaria == corredor L1 publicado a 0,9-3 m.
- NOVO cat 17611→17798: o dip da Escadaria (U-turn), flag 2.
- PUB cat 17857→19355: volta NE até Cardal 40 == corredores L1-B/L2/L4 a 0,0-3 m (EC pin 0,0; P75 Rot. da Formiga 14,1 m @18703; P52 2,4 m; P53 4,7 m; P01 4,4 m).

## Forward scan V1 (ordem do desenho; cursor por bloco, Coop ida = 1.ª ocorrência)

| Paragem (V1 impressa) | Stop/pin | @along (m) | Off |
|---|---|---|---|
| Largo do Cardal | pin Cardal (P01 zona) | 0,1 | 0,1 |
| Rot. da Cooperativa | P27 ida | 489,8 | 12,0 |
| Leais 1 | pin | 6 658,6 | 0,0 |
| Leais 2 | pin | 7 006,9 | 0,2 |
| Águas Férreas 1 | pin | 8 271,2 | 0,4 |
| Águas Férreas 2 | pin | 8 767,5 | 0,4 |
| Ranha de Baixo (Capela) | pin | 10 753,0 | 0,1 |
| Ranha de Baixo (Associação) | pin | 11 023,7 | 0,4 |
| Ranha de Baixo (Escola) | pin | 11 578,3 | 0,3 |
| IC2 (Travasso) | pin «Travasso (Rua Principal)» 1.ª ocorr. | 12 646,6 | 0,1 |
| Travasso | pin «Travasso (Rua Principal)» 2.ª ocorr. (gémeo 0,05 m) | 12 646,6 | 0,1 |
| Travasso (R. da Escola) | pin | 13 329,9 | 0,4 |
| Mancos | pin | 13 585,2 | 0,0 |
| Mancos (R. da Charneca) | pin | 13 915,2 | 0,1 |
| R. da Terrinha | pin | 14 955,2 | 0,4 |
| Charneca (R. Principal) | P39 | 15 729,1 | 3,5 |
| Charneca (Capela) | P40 | 16 072,7 | 0,9 |
| Centro Recreativo | P41 | 16 604,0 | 3,8 |
| Escola Gualdim | P32 | 17 161,8 | 80,4 (flag menor 5) |
| Escadaria Gualdim Pais | P95 | 17 184,1 | 9,9 |
| Estrada da Charneca | P52 | 18 665,6 | 2,4 |
| Rot. da Cooperativa (volta) | P53 | 19 071,7 | 4,7 |
| Largo do Cardal (chegada) | pin Cardal 40 (P54 zona) | 19 429,3 | 0,3 |

Off-shape não servidas: P31 Urb. FN 296,7 m; P76 Fonte Nova 829,3 m; P75 Rot. da Formiga 14,1 m MAS @along 18 709 DEPOIS do EC (ordem invertida vs impresso, flag 3); P38 13,2 m transit (não servido, correto).

Âncoras de tempo consistentes: Capela 07:15 of→Escola Gualdim 07:17 of = 1 089 m/2 min ✓; Ranha (Escola) 07:05 of→Travasso 07:08 = 1 068 m/3 min ✓; Coop 06:46 of→Leais 1 06:55 of = 6 169 m/9 min = 41 km/h COM excursão, ou ~3,9 km = 26 km/h SEM excursão (ambas plausíveis, não decide a flag 1).

## Paragens NOVAS da L6 (coords provisionais dos pins, verbatim 7 dec)

| Horário impresso | Pin My Maps | lat | lon | @along |
|---|---|---|---|---|
| Leais 1 | «Leais 1» | 39.8990319 | -8.6415800 | 6 658,6 |
| Leais 2 | «Leais 2» | 39.8968104 | -8.6442967 | 7 006,9 |
| Águas Férreas 1 | «Águas Férreas 1» | 39.8903119 | -8.6559833 | 8 271,2 |
| Águas Férreas 2 | «Águas Férreas 2» | 39.8864726 | -8.6587043 | 8 767,5 |
| Ranha de Baixo (Capela) | «Ranha de Baixo (Capela)» | 39.8770885 | -8.6710082 | 10 753,0 |
| Ranha de Baixo (Associação) | «Ranha de Baixo (Associação)» | 39.8773165 | -8.6741618 | 11 023,7 |
| Ranha de Baixo (Escola) | «Ranha de Baixo (Escola)» | 39.8806602 | -8.6769738 | 11 578,3 |
| Travasso | «Travasso (Rua Principal)» (1.ª ocorrência; gémeos a 0,05 m) | 39.8874922 | -8.6685272 | 12 646,6 |
| Travasso (R. da Escola) | «Travasso (R. da Escola)» | 39.8924210 | -8.6655644 | 13 329,9 |
| Mancos | «Mancos» | 39.8943527 | -8.6640584 | 13 585,2 |
| Mancos (R. da Charneca) | «Mancos (R. da Charneca)» | 39.8967773 | -8.6621440 | 13 915,2 |
| R. da Terrinha | «R. da Terrinha» | 39.9037211 | -8.6606748 | 14 955,2 |
| IC2 (Travasso) | «Travasso (Rua Principal)» 1.ª ocorrência | 39.8874922 | -8.6685272 | 12 646,6 |
| Travasso (2.ª paragem) | «Travasso (Rua Principal)» 2.ª ocorrência (gémea 0,05 m) | 39.8874925 | -8.6685266 | 12 646,6 |

IC2 (Águas Férreas): coords obtidas com o desenho V6 (Rota 2, secção abaixo): pin «IC2 (Águas Férreas)» 39.8922079,-8.6603386. Total de paragens novas da L6 = 14, todas com coords. Não há 15.ª: o pin «Fonte Nova (R. Figueira da Foz)» do desenho V6 é WAYPOINT, não paragem (flag C resolvida 2026-11-26: «Fonte Nova» = P76).

## Decisões do utilizador (2026-11-26; todas as flags 1-4 resolvidas)

1. EXCURSÃO IC2: REAL — o bus faz o vaivém no IC2; manter VERBATIM (o passo de 658,5 m e a meia-volta no nó das ÁF ficam no shape).
2. DIP DA ESCADARIA: ARTEFACTO, cortar confirmado — remove LS2[0:51] (577,9 m), emenda LS2[0] (pin Escadaria)→LS2[51] (39.90803,-8.64042) com conector de 294,9 m (precedente conector 482,8 m L5-5.2.2); na integração, verificar primeiro se o corredor publicado Escadaria→EC (cauda L2-V2 P95→P52) cobre esta ligação e, se cobrir, usar esse bloco em vez do conector reto. NOVO total V1: 19 146,7 m (−283,0 m; 35 min ≈ 32,8 km/h); EC fica @~18 382,6; Escadaria→EC = 1 198,5 m, compatível com 07:17→07:18 impresso (arredondamento ao minuto).
3. CAUDA: V1 DIRETA como desenhada — as linhas ● Urb FN / Fonte Nova / Formiga da coluna V1 não são servidas na V1; V2-V5 têm o LOOP Fonte Nova (compor dos corredores publicados L2/L3: Escola Gualdim P32→Urb FN P31→Fonte Nova P76→Formiga P75→Escadaria P95). Nota para a integração: P75 fica a 14,1 m do corredor da V1 DEPOIS do EC (@~18 425 após o corte) — decidir então se a V1 serve a Formiga nessa ordem ou se fica só nas V2-V5.
4. IC2 (TRAVASSO): corresponde ao pin «Travasso (Rua Principal)» — 1.ª ocorrência (39.8874922,-8.6685272) = IC2 (Travasso); a paragem impressa «Travasso» = 2.ª ocorrência gémea (39.8874925,-8.6685266, a 0,05 m): paragem dupla à mesma posição (precedentes: Cardal chegada/partida; L5 Castelo impresso 2× clamp +0,1).

## Flags (levantadas na análise; todas RESOLVIDAS 2026-11-26, ver secção «Decisões do utilizador»)

1. EXCURSÃO IC2 (cat 3022,8→6360,9, ~3,34 km): ida-e-volta por faixas estilo autoestrada com meia-volta na zona do nó IC2/Águas Férreas, entre o fim do corredor ALBERG (39.89835,-8.64561) e Leais 1 (regresso a (39.89981,-8.64116)). Hipóteses: (a) REAL, o bus usa o IC2 com meia-volta no nó das ÁF (tempos aceitam: 41 km/h); (b) ARTEFACTO Directions (waypoint perdido perto do nó das ÁF; faixas duplas + passo único de 658,5 m suportam artefacto; o IC2 é corredor real da L6 nas viagens das Rotas 2/3, o que torna o artefacto plausível por contaminação de rota). Se cortar: gap de 412,9 m entre (39.89835,-8.64561) e (39.89981,-8.64116), conector aceitável (precedente 482,8 m L5-5.2.2); Coop→Leais 1 fica ~3,9 km/26 km/h.
2. DIP DA ESCADARIA (LS2[0]→LS2[51], ~760 m extra): do pin Escadaria desce 380 m a sul, U-turn, sobe por rua paralela e retoma o corredor publicado em (39.90803,-8.64042). NÃO serve paragem nenhuma; NOVO no feed; incompatível com os tempos impressos (V1 Escola Gualdim 07:17 of→EC 07:18 of = 1 min; V2 07:57→07:58; com o dip seriam ~1 504 m, sem ele ~1 103 m). Provável artefacto de ruas em sentido único. Se cortar: gap 294,9 m LS2[0]→LS2[51].
3. CAUDA vs HORÁRIO IMPRESSO: a V1 impressa lista Escola Gualdim→Urb FN→Fonte Nova→Formiga→Escadaria→EC, mas o desenho vai DIRETO CR→Escadaria (584,5 m) SEM o loop Fonte Nova (P31 fica a 296,7 m, P76 a 829,3 m) e só passa a Formiga (P75) DEPOIS do EC (@18 709, ordem invertida). Os tempos oficiais da V2 (Escola Gualdim 07:53→Formiga 07:56 of = ~2,1 km em 3 min) EXIGEM o loop; os da V1 (07:17→07:18) só funcionam SEM ele. Ler com o utilizador: ou a V1 tem cauda direta (linhas ● da coluna V1 não deviam lá estar) e V2-V5 têm loop, ou o desenho está incompleto na cauda.
4. IC2 (TRAVASSO) SEM PIN: paragem impressa 07:06 entre Ranha (Escola) e Travasso; nesse troço há o passo único de 650,5 m (39.88190,-8.67607)→(39.88612,-8.67079). Os 2 pins «Travasso (Rua Principal)» são gémeos à mesma posição (0,05 m) e não servem de IC2. Pedir pin/coords ao utilizador.
5. Menores: pin «Travasso (Entronc. R. da Fonte)» @12 948,6 = waypoint (sem paragem impressa; precedente L5 «Melga (Entronc. R. da Catela)»), NÃO usar; P32 Escola Gualdim 80,4 m off-shape (precedentes P08 104 m / P37 264 m, scan segue com caveat); pins Escadaria ×2 gémeos sobre a junção LS1/LS2 (posição = P95 zona); cor da rota L6 Lilás ainda por definir (sem cor oficial conhecida).

## Caminho para a integração (ronda futura)

Confirmar flags 1-4 → depois: rotas L6 (Rota 6,service escolar, direction 0, convenções L2-L4.1), ~14 paragens novas P170+, shapes V1 (este desenho, com as correções decididas) + V2-V5 (se cauda direta, mesma geometria; se loop, fatiar corredores publicados P32→P31→P76→P75), scanner S7 block-scan, encoder/chunks/push padrão, página site. Rota 2 (V6/V7) analisada com decisões (2026-11-26). Rota 3 fechada 2026-11-29 (desenho V12; âmbito V9-V12 confirmado pelo utilizador: V11 clone, V9/V10 com cauda composta). Toda a geometria da L6 está definida → falta apenas a integração GTFS única.

## Viagem 6 · desenho Rota 2 «Linha 6.6» (2026-11-26)

Fonte: My Maps do utilizador (mid=13ieUUhGAJ5LeQA9SJJicjMSOn94CKNw, nome interno «Linha 6.6»), KML curl UA browser, arquivado kml/ como L6-1304-v6.kmz + .kml. É a ROTA 2 (V6 e V7; a V7 = a mesma rota SEM a cauda LS3, termina no Cardal 14:25). 4 LineStrings (370+498+758+189 = 1815 pts brutos) e 37 pins.

### Geometria

- LS0 Largo do Cardal→Charneca (Capela) 370 pts/3382,2 m: Cardal→Coop (P27 ida)→Rot. da Formiga (P75)→pin «Fonte Nova (R. Figueira da Foz)» (waypoint, NÃO paragem: flag C resolvida, «Fonte Nova» = P76; o troço pin→Degolaço do desenho é ERRADO e substituído na composição pela subida ao P76 por corredor publicado)→Estrada do Degolaço (P94)→Urb. FN (P31)→Escola Gualdim Pais (P32)→Centro Recreativo (P41)→Charneca (Entronc. R. do Emporão) (= P42, ver abaixo)→Charneca (Capela, P40). 100% PUB: == corredores L1-A/L1-B (0,0 m na cabeça e na cauda) e L3-V3/V5 (0,0 m na zona Formiga→FN→Degolaço).
- LS1 Charneca (Capela)→Ranha de Baixo (Associação) 498 pts/5019,9 m: Capela→R. Principal (P39)→R. Direita (P38)→R. da Terrinha→Mancos (R. da Charneca)→Mancos→Travasso (R. da Escola)→Travasso village (pin Rua Principal, row «Travasso»)→Entronc. R. da Fonte (waypoint @6537,7, NÃO paragem)→Ranha (Capela)→Ranha (Associação). PUB até ~4120 (Capela→RP→RD == corredor L1, 2,6-6,3 m), NOVO da Terrinha ao fim (4120-8405).
- LS2 Ranha de Baixo (Associação)→Mercado 758 pts/7971,2 m: [VAIVÉM DA RANHA, FLAG B: cat 8405→9071, retrace byte-idêntico da cauda do LS1, meia-volta em (39.878190,-8.671610), regresso à posição da Associação; não serve nada]→Ranha (Escola)→[IC2, passo de 219,9 m @cat 9946]→Travasso village (pin Rua Principal = «IC2 (Travasso)» @10693,8; «Travasso» da row 22 = clamp na mesma posição, padrão V1)→IC2 (Águas Férreas) @11568,1→Águas Férreas 1 @12089,9→Leais 2 @13353,5→Leais 1 @13707,7→Rot. da Cooperativa (P53 volta) @15829,9→Largo do Cardal (P54) @16187,6→Mercado (P02). NOVO até Leais 1; daí em diante o retorno Leais 1→Coop (2122,2 m) segue a estrada SO da cabeça da V1 (desenhada, ainda NÃO publicada): os primeiros ~800 m após Leais 1 não estão em nenhum shape publicado (correção 2026-11-29 da nota anterior «PUB desde ~14680»); a partir de ~1,1 km depois de Leais 1 coincide com os corredores publicados L4-V2/L4.1-V1 (0,0 m) e no approach ao Coop com L1-A; cauda Cardal→Mercado urbana PUB.
- LS3 Mercado→Largo do Cardal 189 pts/1627,9 m: cauda escolar dupla padrão (nota 8): Mercado (P02)→Hospital (P03)→Rot. do Bombeiro (P04)→Escola M. de Pombal (P06/P22)→Hospital (P24)→Mercado (P25)→Largo do Cardal (P01). 100% PUB (L1-A/L1-B/L2-V2 0,0 m).

Joins: LS0→LS1 0,000 dedup exato (pins Capela gémeos 0,3 m); LS1→LS2 2,791 keep-both (pins Ranha Associação gémeos; a 2.ª ocorrência é byte-idêntica ao pin da V1); LS2→LS3 0,853 keep-both (pins Mercado gémeos). CAT 1814 pts/18 004,8 m. V6 13:04→13:47 = 43 min ≈ 25 km/h. COM AS DECISÕES (corte do vaivém da Ranha −665,9 m + fix FN=P76 +978,0/−216,5 m): V6 ≈ 18 100 m, ~25 km/h.

### Forward scan (âncoras oficiais encaixam TODAS; deltas)

Cardal 13:04 of @0 → Formiga 13:06 of @862,5 (2 min) → Escola Gualdim 13:10 of @2160,4 (4 min, 1298 m) → Capela 13:12 of @3391,8 (2 min, 1231 m) → Mancos 13:18 of @5859,1 (6 min, 2467 m) → Ranha Escola 13:25 of @9625,1 (7 min, 3766 m) → IC2 (ÁF) 13:29 of @11568,1 (4 min, 1943 m — chave, padrão V9-V12) → Coop 13:37 of @15829,9 (8 min, 4262 m — chave) → Cardal 13:38 of @16187,6 → Escola MP 13:42 of @17221,0 → Cardal 13:47 of @18001,5. Todos 19-37 km/h. Interps da LS2 (ÁF1 12089,9, Leais 2 13353,5, Leais 1 13707,7) a reinterpolar por distância na integração.

Outras: LS1 pins Terrinha 4527,6 / MRC 5559,1 / Mancos 5859,1 / TRE 6163,5 / village 6819,9 (off 6,3) / Ranha Capela 8137,4 / Ranha Assoc 8404,9; P39 3724,3 (2,6) / P38 4101,4 (6,3) / P40 3391,8 (11,4). LS3 cursor: P02 16379,2 / P03 16558,5 (4,0) / P04 16811,1 (8,0) / P06 17221,0 (25,2 intrínseco) / P24 17618,2 (8,7) / P25 17787,5 (11,1) / P01 18001,5 (6,2). Pins gémeos: Capela ×2 e Ranha Associação ×2 e Mercado ×2 sobre as junções; Travasso village 1 pin só (posição V1 serve as duas paragens).

Jitter dos pins vs stops.txt: conhecidas 1,9-15,2 m (P40 2,1 / P94 2,9 / P32 4,5 / P31 5,5 / P75 5,3 / P27 12,5 / P53 5,7 / P54 5,1 / P02 7,1 / P03 4,7 / P04 8,2 / P22 15,2 / P24 9,1 / P25 11,2 / P01 8,2); pins com jitter maior mas corredor OK: CR 50,8 m (P41 projeta 3,8 m — waypoint), Entronc. Emporão 36,6 m (P42 projeta 8,6 m). Pins das novas vs V1: Leais 0,3-6,5 m, ÁF1 1,4 m, Ranha 0,4-3 m, Terrinha 10 m, MRC 1,5 m, TRE 21 m, Mancos 30 m, village 0,1 m — confirmação mútua, as coords oficiais ficam as da V1 (primeira ronda).

### Resolvido pela evidência

- Nota 6 dos horários: «Charneca (Entronc. R. do Emporão)» = P42 «R. do Emporão» da L1 (o corredor LS0 passa a 8,6 m do P42 exatamente onde o pin está; 36,6 m é jitter de waypoint). NÃO é paragem nova.
- As 14 paragens novas têm todas coords (IC2 (Águas Férreas) = pin do desenho V6).

### Flags da V6 — RESOLVIDAS pelo utilizador (2026-11-26)

- FLAG A — RESOLVIDA: o desenho está certo, não há vaivém. As rows 23-32 (TRE→Mancos 13:28 of→MRC→Terrinha→R. Principal→Capela 13:31 of→CR→Escola Gualdim 13:33 of→Urb FN→Fonte Nova 13:34) foram REMOVIDAS das colunas V6/V7 (10 rows por viagem; 6 tempos oficiais removidos no total). V6: 45→35 paragens (11 oficiais); V7: 38→28 (9 oficiais). As âncoras oficiais IC2 (ÁF) 13:29/14:15 (= Ranha Escola+4, padrão V9-V12) e Coop 13:37/14:24 encaixam no desenho; com o vaivém o bus estaria na Charneca às 13:29-13:31 quando o oficial o põe no IC2 a 4 km. O «Travasso» da row 22 mantém-se como paragem dupla na posição do IC2 (Travasso) (clamp; precedentes Cardal/L5-Castelo). Transcrição do horário já editada (linha-6-horarios.md).
- FLAG B — RESOLVIDA: ARTEFACTO, cortar. Remove LS2[0:71] (665,9 m); emenda = o join LS1-fim→LS2[71] já existente de 2,79 m, SEM conector. Aplica-se à V6 e à V7.
- FLAG C — RESOLVIDA: «Fonte Nova» = P76 (39.92045,-8.639981, paragem L2/L3 no ramal norte). O desenho está ERRADO no troço pin→Degolaço (ia direito, 216,5 m). O pin «Fonte Nova (R. Figueira da Foz)» (39.9162587,-8.6376466) fica WAYPOINT, não paragem. COMPOSIÇÃO da cabeça (verificada contra o shape publicado L3-V2 do shapes.txt):
  - Manter o desenho LS0 até ao pin FN (@cat 1215,4).
  - Subida pin→P76 por corredor publicado: L3-V2 seq 139→168 (~508 m; o desenho coincide com o L3-V2 seq 115→139 na Formiga→pin, 1,1 m; o P76 é servido a 5,2 m no seq 168).
  - Descida P76→Degolaço por corredor publicado: L3-V2 seq 1239→1278 (~470 m; seq 1239 = (39.920180,-8.639990) é byte-idêntico ao seq 167, join seq 168→1239 = 31 m U-turn na zona do P76, aceitável).
  - Rejuntar ao desenho LS0 no Degolaço (P94, @cat 1431,9) em diante.
  - Delta EXATO (slices medidos 2026-11-29 contra o L3-V2 do shapes.txt): +521,8 + 31,4 (U-turn) + 592,6 − 216,5 = +929,3 m (+1,4 do join do pin = +930,7). CORRIGE a estimativa anterior (+761,5; os slices medem 521,8/592,6, não ~508/~470). Formiga→Escola Gualdim = 2229,1 m/4 min = 33,4 km/h, OK. Join final = DEDUP EXATO (seq 1278 do L3-V2 == LS0[248] byte-idêntico). Total V6 com fix = 17 338,9 + 930,7 = 18 269,6 m ≈ 18,3 km (43 min ≈ 25,5 km/h). Aplica-se à V6 e V7 (e à V12, ver secção Rota 3).
  - Consequência loop Fonte Nova das V2-V5: composição com o P76 (não com o pin).

## Viagem 12 · desenho Rota 3 «Linha 6.12» (2026-11-29)

Fonte: My Maps do utilizador (mid=1i1xl5Yzpe6KlBbKi6t0zSJOIMFS-mAA, nome interno «Linha 6.12», o utilizador chamou-lhe «a V12»), KML curl UA browser, arquivado kml/ como L6-1905-v12.kmz + .kml. 3 LineStrings (370+499+641 = 1510 pts brutos) e 29 pins. É a rota base da ROTA 3 (planificação: R3 = V9-V12): V12 = o desenho tal qual (Cardal 19:05→Cardal 19:40, 27 paragens); V11 = clone natural (V12 + 50 min EXATO nos 9 tempos oficiais, sequência idêntica); V9/V10 = a mesma cabeça + cauda escolar (flag R3-1 abaixo).

### Geometria

- LEG0 Largo do Cardal→Charneca (Capela) 370 pts/3382,2 m: == LS0 da V6 (byte-idêntico exceto 3 pts com jitter 0,85 m, idx 208/248/346). Mesmo troço ERRADO no pin FN → mesmo fix (abaixo).
- LEG1 Capela→Ranha Assoc 499 pts/5019,9 m: == LS1 da V6 (prefixo 39 pts byte-idêntico, jitter ≤1,4 m no meio, sufixo 25 pts byte-idêntico; 499 vs 498 pts). PUB até ~4081 (Capela→R. Principal→R. Direita == L1-A; P39 off 3,5/P38 7,0), NOVO da Terrinha em diante.
- LEG2 Ranha Assoc→Largo do Cardal 641 pts/7115,9 m: == LS2 ATUAL da V6 SEM a cauda Cardal→Mercado: prefixo 120 pts byte-idêntico, daí jitter ≤1,40 m, termina EXATAMENTE no ponto v6-LS2[640] (byte-idêntico; a V6 continua 46 pts/189,4 m até ao Mercado, a V12 termina no Cardal, posição P54 4,8 m / P01 8,3 m). SEM vaivém da Ranha: cabeça directa Assoc→Escola (Escola pin @cum local 565,8, off 11,1 m). Passo do IC2 219,9 m (@raw 9277→9497); steps 104,2 m (village) e 100,9 m (ALBERG pin-a-pin) idênticos aos da V6.
- Joins: LEG0→LEG1 dedup exato 0,000 (Capela); LEG1→LEG2 dedup exato 0,000 (Ranha Assoc). CAT crua 1508 pts/15 518,0 m.

### Fix Fonte Nova (idêntico ao da V6; slices verificados 2026-11-29 contra o L3-V2 publicado)

Composição da cabeça: LEG0[:232] (até ao pin FN @1215,7) + L3-V2 seq 139→168 (subida pin→P76, 521,8 m, join 1,4 m, P76 servido a 4,8 m) + U-turn seq 168→1239 (31,4 m; seq 1239 byte-idêntico ao seq 167) + L3-V2 seq 1239→1278 (descida P76→Degolaço, 592,6 m) + LEG0[248:] com join DEDUP EXATO (seq 1278 == LEG0[248]). Delta +930,7 m vs desenho. CAT com fix: 1561 pts (após dedup do join) / 16 448,7 m. Formiga 19:07 @861,9 → Escola Gualdim 19:11 @3091,0 = 2229,1 m/4 min = 33,4 km/h.

### Forward scan (27 paragens; âncoras oficiais 9/9 ENCAIXAM; dists monotónicas; offsets ≤12,5 m)

| # | Paragem | Hora | Fonte | @along | Off |
|---|---|---|---|---|---|
| 1 | Largo do Cardal | 19:05 | of | 0,0 (âncora) | 8,8 |
| 2 | Rot. da Cooperativa (P27) | 19:05 | in | 487,8 | 11,8 |
| 3 | Rot. da Formiga (P75) | 19:07 | of | 861,9 | 5,5 |
| 4 | Fonte Nova (P76, fix) | 19:08 | in | 1 737,1 | 4,8 |
| 5 | Estrada do Degolaço (P94) | 19:09 | in | 2 362,8 | 3,3 |
| 6 | Urb. FN (R. do Pinhal) (P31) | 19:10 | in | 2 756,8 | 4,4 |
| 7 | Escola Gualdim Pais (P32) | 19:11 | of | 3 091,0 | 2,1 |
| 8 | Centro Recreativo (P41) | 19:12 | in | 3 780,9 | 3,6 |
| 9 | Entronc. R. do Emporão (P42) | 19:12 | in | 4 058,3 | 8,3 |
| 10 | Charneca (Capela) (P40) | 19:13 | of | 4 311,2 | 1,3 |
| 11 | Charneca (R. Principal) (P39) | 19:14 | in | 4 655,3 | 3,5 |
| 12 | Charneca (R. Direita) (P38) | 19:15 | in | 5 030,8 | 7,0 |
| 13 | R. da Terrinha | 19:16 | in | 5 445,3 | 0,3 |
| 14 | Mancos (R. da Charneca) | 19:17 | in | 6 485,4 | 0,5 |
| 15 | Mancos | 19:19 | of | 6 815,3 | 0,2 |
| 16 | Travasso (R. da Escola) | 19:20 | in | 7 070,6 | 0,3 |
| 17 | Travasso (village 2.ª ocorr., descida) | 19:21 | in | 7 749,2 | 6,2 |
| 18 | Ranha de Baixo (Capela) | 19:23 | in | 9 062,2 | 0,2 |
| 19 | Ranha de Baixo (Associação) | 19:24 | in | 9 332,8 | 0,4 |
| 20 | Ranha de Baixo (Escola) | 19:26 | of | 9 887,5 | 0,3 |
| 21 | IC2 (Travasso) (village 1.ª ocorr., subida) | 19:28 | in | 10 955,9 | 0,1 |
| 22 | IC2 (Águas Férreas) | 19:30 | of | 11 830,1 | 0,1 |
| 23 | Águas Férreas 1 | 19:32 | in | 12 350,6 | 0,3 |
| 24 | Leais 2 | 19:34 | in | 13 615,3 | 0,5 |
| 25 | Leais 1 | 19:36 | in | 13 975,2 | 0,2 |
| 26 | Rot. da Cooperativa (P53) | 19:39 | of | 16 090,0 | 4,9 |
| 27 | Largo do Cardal (posição P54) | 19:40 | of | 16 448,3 | 4,8 |

Âncoras: Cardal→Formiga 861,9 m/2 min = 25,9 km/h; Formiga→Escola Gualdim 2229,1/4 = 33,4; Escola Gualdim→Capela 1219,8/2 = 36,6; Capela→Mancos 2504,1/6 = 25,0; Mancos→Ranha Escola 3072,2/7 = 26,3; Ranha Escola→IC2ÁF 1942,6/4 = 29,1 (padrão V9-V12); IC2ÁF→Coop 4259,9/9 = 28,4; Coop→Cardal 358,3/1 = 21,5. Total 16 448,7 m/35 min = 28,2 km/h. Interps por distância colapsam nos minutos transcritos (FN 19:08, Degolaço 19:09, UrbFN 19:10, CR 19:12, etc.). «Travasso» descida e «IC2 (Travasso)» subida = paragem dupla à mesma posição do village (padrão V1/V6); village descida @raw 6818,5 ≈ doc V6 6819,9 ✓.

### Pins (29)

Confirmam as coords oficiais das 14 novas (jitter vs V1/V6: Ranha ×3 e Ranha Assoc byte-idênticos 0,0; village 0,1; IC2ÁF 0,9; Leais 2 0,4; MRC 2,6; ÁF1 2,3; Leais 1 5,9; Terrinha 10,7; TRE 20,8; Mancos 27,9 = jitter do redraw; coords oficiais ficam as da V1). Conhecidas 2,2-12,5 m (P40 2,3/P94 2,9/P32 4,0/P39 4,6/P75 5,3/P31 5,5/P53 5,7/P27 12,5/P01 8,2/P54 5,1); CR 50,3 e Emporão 36,6 = jitter de waypoint (P41 projeta 3,6, P42 8,3). Waypoints: «Fonte Nova (R. Figueira da Foz)» (o fix acima) e «Travasso (Entronc. R. da Fonte)» NÃO usar.

### PUB/NOVO

PUB 0→4081 (L1-A == cabeça + Capela→RP→RD; a zona Formiga→FN→Degolaço é o corredor L3-V3/V5, que passa no pin FN — daí o erro do desenho). NOVO 4278→13 033 (Terrinha→Mancos→TRE→village→Ranha→Escola→IC2ÁF→ÁF1→Leais). Retorno Leais 1→P53 (2122,5 m): primeiros ~800 m (LEG2 local 4631→5427) NÃO estão em nenhum shape publicado (só no desenho V1, ainda não publicado; 0,1-5 m da cabeça da V1); daí até P53 == L4-V2/L4.1-V1 a 0,0 m; P53→Cardal == L1-A reverso 0,0-0,1 m.

### V6 editada pelo utilizador (descoberta 2026-11-29)

O My Maps da V6 (mid=13ieUUhGAJ5LeQA9SJJicjMSOn94CKNw) foi EDITADO: o LS2 já não tem o vaivém da Ranha (687 pts/7305,3 m = 758−71 pts / 7971,2−665,9 m; cabeça directa Assoc→Escola), consistente com a decisão da flag B. A composição V6/V7 simplifica: usar o LS2 ATUAL verbatim (o corte LS2[0:71] já foi feito no próprio desenho; o arquivo kml/ tem a versão atual). LS1 da V6 atual: 498 pts/5022,6 m (V12: 499/5019,9; diferença 2,7 m, jitter de redraw, irrelevante).

### Flag R3-1 — RESOLVIDA pelo utilizador (2026-11-29): a V12 fecha a Rota 3

- V11 = V12 + 50 min EXATO nos 9 oficiais, sequência idêntica de 27 paragens → clone natural (precedentes L3 V9=V7, L2 V12/V13, L4 V6=V9=V10).
- V9/V10 = cabeça igual (oficiais da V9 = V12 + 155/156 min) + rows 28-35 cauda escolar: Mercado→Hospital→Rot. do Bombeiro→Escola M. de Pombal (chegada/partida; pausa 17 min na V9, 2 min na V10)→Hospital→Mercado→Largo do Cardal. Corredor da cauda = LS3 da V6 (1627,9 m, 100% PUB) + troço P54→P02 da LS2 da V6 (46 pts/189,4 m); V10 = V9+60 na cabeça, pausa diferente (fim 18:15 vs 17:30+60).
- DECISÃO DO UTILIZADOR 2026-11-29: «Sim, fecha a Rota 3». Composições finais da L6: V11 = clone da V12 (shape idêntico, tempos +50 min); V9/V10 = shape da V12 (com fix FN) + troço P54→P02 da LS2 da V6 (46 pts/189,4 m) + LS3 da V6 (1627,9 m, cauda escolar com pausa na Escola: chegada/partida V9 17:08/17:25, V10 18:08/18:10).
