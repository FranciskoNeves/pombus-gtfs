---
name: linha-5-paragens
description: "Linha 5 Laranja: mapeamento das paragens do desenho V1 «Linha 5.1» (My Maps 2026-11-25) contra o horário e o stops.txt; coordenadas provisionais das paragens novas (Melga/Catela/Assamaça/SJD/Cumieira/Pousios/Guistola/Vicentes/Castelo) extraídas dos pins do desenho; corredor Albergaria coincidente com o publicado; flags por confirmar."
---

> ESTADO: INTEGRADA no feed em 2026-11-29 (feed 2026-11-29a-linha5-6-7): 9 trips, 38 paragens novas P215–P252, shapes L5-V1..V9 no repo (blob ce898593), página linha-5-laranja.html. Cor oficial aplicada 2026-11-30: #EC7D30 (routes.txt EC7D30/FFFFFF, medida do horário da Câmara). Flag 9 resolvida (lados volta P21/P24/P25); flag 10 = conector provisório reto 155,3 m Escola→CHSF, micro-desenho My Maps pendente. V3 = TAIL4 publicado reverso; 102 reinterps ±1 min; 6 nudges +0,1.

# Linha 5 — mapeamento das paragens (fonte: desenho V1 «Linha 5.1», 2026-11-25)

Fonte: My Maps do utilizador «Linha 5.1» (mid=1av-wwC2cS_9BTJbYKDpk17uffaovwVo, o desenho da V1 da L5, viagem 07:04 Largo do Cardal → 07:55 Largo do Cardal, 54 paragens), KML descarregado via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…&usp=sharing"`, arquivado em kml/ como L5-0704-v1.kmz + .kml. Nome interno do doc.kml: «Linha 5.1». 7 LineStrings (434+808+469+400+532+428+143 = 3214 pts brutos) e 64 pins.

IMPORTANTE: os pins deste desenho são WAYPOINTS DE ROTEIRO do My Maps, não pins de paragens. Contra o stops.txt os pins de paragens já conhecidas têm jitter 0,8-8,4 m (P06 ~25 m intrínseco, igual ao pattern L4/L4.1). As coordenadas novas abaixo são PORTANTO PROVISÓRIAS (±10 m): usar como oficiais só após confirmação do utilizador ou de um KML próprio de paragens (padrão L3/L4).

## Geometria (7 legs)

- LS0 Cardal→Melga (Catela) 434 pts/3922,7 m: Cardal→P138→P139→P140→P141→P142→P143 (Pin PN @along 3027,0)→P144 (pin Entronc @3123,3)→pin «Melga (Entronc. R. da Catela)» @3618,7 (=posição do P145, jitter 2,5 m)→fim no pin «Melga (Catela)» @3922,7. Corredor == publicado: coincide 0-3620 m com L4.1-V1 (maxoff 1,1) e com L4-V4/L4-V2 (maxoff 1,4/2,4) — é o ALBERG ida/volta publicado Cardal→PN→Entronc→P145; NOVO só o troço final 3618,7→3922,7 (P145→Melga (Catela), 304 m, divergência para sul quando o publicado volta segue para P146 Melga CB a nordeste).
- LS1 Melga (Catela)→R. S. João de Deus 1 808 pts/4883,4 m: Catela (R. da Catela) @1041,9 → Catela (R. do Rio) @1383,8 → Catela @1626,4 → Farroubal (R. da Raposia) @2568,8 → Farroubal (R. do Cano) @3027,0 → Farroubal (R. do Outeiro Santo) @3523,6 → Ponte da Assamaça (Sul) @4184,9 → Ponte da Assamaça (Capela) @4615,4 → junção pin SJD 1 @4881,7. Corredor 100% NOVO (nenhuma coincidência com shapes publicados; território nunca desenhado). [SUPERSEDIDO na ronda 5: LS1 redeseñado sem o desvio de Farroubal, 484 pts/3398,7 m — ver secção Ronda 5.]
- LS2 R. S. João de Deus 1→R. Principal (R. dos Mampais) 469 pts/3250,7 m: SJD 1 @1,6 (junção exata) → SJD 2 @390,5 → SJD 3 @819,0 → Tv. das Pedras @1040,5 → Guistola (Entronc. R. SJD) @1524,6 → Cumieira (Igreja) @1957,4 → Cumieira (Associação) @2176,9 → (R. Principal Valinhos/Granja out) → fim no pin Mampais @3223,1. 100% NOVO.
- LS3 R. Principal (R. dos Mampais)→Cumieira (Capela) 400 pts/3073,6 m: VAIVÉM dos Pousios: Mampais @0/1772 (retraçado) → Pousios @179,4 → Pousios (R. da Fonte) @455,0 → Outeiro de Galegas @886,1 → RETRAÇO de volta (pins volta: R. da Fonte @1383 = posição-out 389,4; Pousios @1593 = posição-out 177,8) → Mampais (junção, cum 1772) → R. da Granja @2077,0 (volta) / @2013,7 (out) → R. Principal (R. Valinhos) @2424,1 (volta) / @2417,3 (out) → fim no pin Cumieira (Capela) @3073,1. A estrada Mampais↔Granja↔Valinhos é a MESMA do fim da LS2 percorrida em sentido inverso (LS2 e LS3 partilham o corredor; os pins out/volta ficam a 5-63 m uns dos outros). 100% NOVO.
- LS4 Cumieira (Capela)→Vicentes (R. da Escola 3) 532 pts/2814,8 m: Guistola (R. Principal 1) @457,5 → Guistola (R. Principal 2) @724,9 → Guistola (R. da Fonte) @1002,2 → Vicentes (R. da Lameira) @1443,4 → Estrada Velha 1 @1706,2 → Estrada Velha 2 @1969,7 → Vicentes (R. da Escola 1) @2137,8 → Vicentes (R. da Escola 2) @2591,8 → Vicentes (R. da Escola 3) @2814,7 (fim, junção). 100% NOVO.
- LS5 Vicentes (R. da Escola 3)→Escola M. de Pombal 428 pts/3352,2 m: R. dos Vicentes 1 @507,0 → 2 @872,5 → 3 @1258,1 → 4 @1887,2 → Castelo @2101,7 → Encosta do Castelo @2414,2 → Hospital @2688,4 (pin 4,3 m do P03) → Rot. do Bombeiro @2941,1 (8,2 m do P04) → Escola MP. NOVO 0-~2580 (R. dos Vicentes/Castelo/Encosta); a partir de ~2580 coincide com os corredores urbanos publicados (Hospital→Bombeiro→Escola == cauda L4.1-V1/L4-V2/L3-V12, maxoff ~2,0; P06 intrínseco ~25 m).
- LS6 Escola MP→Largo do Cardal 143 pts/1017,0 m: os pins Escola MP ficam @231 (LS6[0:231] = loop de arranque junto à escola; o ponto de serviço real está 231 m dentro da leg); Hospital @629,7 (9,1 m do P24 volta) → Mercado @798,9 (11,3 m do P25 volta) → Largo do Cardal @1016,6 (8,4 m do P01). Corredor == estrada urbana publicada Escola→Hospital→Mercado→Cardal (coincide 140-1017 com L1-A/L4-V4/L4-V8 etc., maxoff 1,1-2,8); ordem de serviço Hospital ANTES do Mercado (diferente da cauda L4-V8, que serve Mercado antes do Hospital).

Joins: LS0→LS1 1,112 m keep-both; LS1→LS2 1,402 m keep-both; LS2→LS3 0,000 exato dedup; LS3→LS4 0,000 exato dedup (Cumieira Capela); LS4→LS5 0,000 exato dedup (Vicentes R. da Escola 3); LS5→LS6 1,112 m keep-both. Cat completo: 3214 pts bruto (3 dedups + 2 gaps keep-both), 22 314,4 m nas legs + 3,6 m de joins ≈ 22 318 m.

V1 não tem pausa intermédia: uma única passagem Cardal→…→Cardal (07:04→07:55).

## Pins de paragens existentes (jitter vs stops.txt)

| Pin | Stop | Jitter |
|---|---|---|
| Largo do Cardal (início) | P01 | 8,1 m |
| Largo de São Sebastião 20 | P138 | 7,3 m |
| R. de Albergaria 2 (Ace. Piscinas) | P139 | 4,5 m |
| Vale das Lobas | P140 | 1,8 m |
| Mouriscas | P141 | 4,1 m |
| Quinta das Barrocas | P142 | 5,4 m |
| Barrocas (Antiga PN) | P143 | 8,2 m |
| Barrocas (Entronc. Valdeira) | P144 | 0,8 m |
| Melga (Entronc. R. da Catela) | P145 | 2,5 m (waypoint; flag 1 resolvida: NÃO é a paragem) |
| Pombal (Hospital) | P03 | 4,3 m |
| Rot. do Bombeiro | P04 | 8,2 m |
| Escola M. de Pombal ×2 | P22 volta 15,2 / P06 ~25 m intrínseco | |
| Hospital (volta) | P24 | 9,1 m |
| Mercado (volta) | P25 | 11,3 m |
| Largo do Cardal (fim) | P01 | 8,4 m |

O corredor da Albergaria da L5 usa as MESMAS paragens publicadas da L4/L4.1 (P138-P144) — confirmado por jitter ≤8,2 m.

## Paragens NOVAS da L5 (coords provisionais dos pins; mapeamento por ORDEM/POSIÇÃO, padrão L3.1-DIC)

| Horário impresso | Pin My Maps | lat | lon | Leg @along |
|---|---|---|---|---|
| Melga (Tv. da Torre) | «Melga (Catela)» | 39.8877155 | -8.6302636 | LS0 fim / LS1 0 |
| R. da Catela 1 | «Catela (R. da Catela)» | 39.8804158 | -8.6252936 | LS1 @1041,9 |
| R. da Raposia | «Catela (R. do Rio)» | 39.8801824 | -8.6223350 | LS1 @1383,8 (variação de nome, flag 2 resolvida ronda 5) |
| R. da Catela 2 | «Catela» | 39.8790001 | -8.6242842 | LS1 @1626,2 |
| R. do Rio | «R. do Rio» (pin novo ronda 5) | 39.8829226 | -8.6183687 | LS1 @2423,1 |
| Ponte da Assamaçã (EN1.6) | «Ponte da Assamaça (EN1.6)» (pin novo ronda 5) | 39.8812854 | -8.6149608 | LS1 @2794,7 |
| Ponte da Assamaçã (Capela) | «Ponte da Assamaça (Capela)» (pin movido 14 m ronda 5) | 39.8792214 | -8.6120603 | LS1 @3148,7 |
| R. S. João de Deus 1 | «R. S. João de Deus 1» | 39.8798904 | -8.6096536 | LS2 @1,6 (junção) |
| R. S. João de Deus 2 | «R. S. João de Deus 2» | 39.8823135 | -8.6097332 | LS2 @390,5 |
| R. S. João de Deus 3 | «R. S. João de Deus 3» | 39.8845726 | -8.6061187 | LS2 @819,0 |
| Tv. das Pedras | «Tv. das Pedras» | 39.8858953 | -8.6042360 | LS2 @1040,5 |
| Guistola (Entronc. R. SJD) | «Guistola (Entronc. R. S. João de Deus)» | 39.8898770 | -8.6033232 | LS2 @1524,6 |
| Cumieira (R. Central) | «Cumieira (Igreja)» | 39.8915099 | -8.5990443 | LS2 @1957,4 |
| Cumieira (R. Principal) | «Cumieira (Associação)» | 39.8929492 | -8.5972978 | LS2 @2176,9 |
| R. Principal (R. Valinhos) | «R. Principal (R. Valinhos)» out | 39.8954870 | -8.5942153 | LS3 @2417,3 / LS2 cauda |
| R. Principal (R. da Granja) | «R. Principal (R. da Granja)» out | 39.8933752 | -8.5907375 | LS3 @2013,7 / LS2 cauda |
| R. Principal (R. dos Mampais) | «R. Principal (R. dos Mampais)» | 39.8921808 | -8.5884470 | LS2 fim @3223,1 |
| Pousios (R. da Escola) | «Pousios» (out e volta ~mesma pos) | 39.8921988 | -8.5864675 | LS3 @179,4/@1593 |
| Pousios (R. da Fonte) | «Pousios (R. da Fonte)» out | 39.8915702 | -8.5834186 | LS3 @455,0 |
| Pousios (R. da Fonte) (volta) | «Pousios (R. da Fonte)» volta | 39.8918531 | -8.5840907 | LS3 @1383 (posição-out 389,4) |
| Outeiro de Galegas | «Outeiro de Galegas» | 39.8909204 | -8.5785394 | LS3 @886,1 |
| Cumieira (Capela) | «Cumieira (Capela)» | 39.8914492 | -8.5991019 | LS3/LS4 @3073,1 |
| Guistola (R. Principal 1) | «Guistola (R. Principal 1)» | 39.8902168 | -8.6038121 | LS4 @457,5 |
| Guistola (R. Principal 2) | «Guistola (R. Principal 2)» | 39.8911509 | -8.6066045 | LS4 @724,9 |
| Guistola (R. da Fonte) | «Guistola (R. da Fonte)» | 39.8907333 | -8.6095202 | LS4 @1002,2 |
| Vicentes (R. da Lameira) | «Vicentes (R. da Lameira)» | 39.8938237 | -8.6122001 | LS4 @1443,4 |
| Estrada Velha 1 | «Estrada Velha 1» | 39.8950052 | -8.6142371 | LS4 @1706,2 |
| Estrada Velha 2 | «Estrada Velha 2» | 39.8972103 | -8.6144812 | LS4 @1969,7 |
| Vicentes (R. da Escola 1) | «Vicentes (R. da Escola 1)» | 39.8983773 | -8.6145522 | LS4 @2137,8 |
| Vicentes (R. da Escola 2) | «Vicentes (R. da Escola 2)» | 39.9001465 | -8.6102584 | LS4 @2591,8 |
| R. dos Vicentes (R. da Escola) | «R. dos Vicentes (R. da Escola)» (desenho 5.8; CORREÇÃO ronda 4) | 39.9029623 | -8.6099992 | LS5 @209,3 (o pin «Vicentes (R. da Escola 3)» do 5.1 é só o waypoint da junção, não é a paragem) |
| R. dos Vicentes 1 | «R. dos Vicentes 1» | 39.9045924 | -8.6126682 | LS5 @507,0 |
| R. dos Vicentes 2 | «R. dos Vicentes 2» | 39.9059055 | -8.6165219 | LS5 @872,5 |
| R. dos Vicentes 3 | «R. dos Vicentes 3» | 39.9070471 | -8.6206294 | LS5 @1258,1 |
| R. dos Vicentes 4 | «R. dos Vicentes 4» | 39.9114434 | -8.6244020 | LS5 @1887,2 |
| Castelo | «Castelo» | 39.9130914 | -8.6253347 | LS5 @2101,7 |
| Encosta do Castelo | «Encosta do Castelo» | 39.9153589 | -8.6255049 | LS5 @2414,2 |
| Covas da Cumieira (só V8) | «Covas da Cumieira» (desenho 5.8; flag 5 resolvida) | 39.8996417 | -8.6044231 | troço 5.8 @1546,4 |
| Centro Hospitalar S. Francisco (V2/V5/V6/V7) | «Centro Hospitalar S. Francisco» (desenho 5.2.2, NL0 @818,2; flag 6 resolvida ronda 3) | 39.9218133 | -8.6285580 | paragem nova, circuito NL0 |

Pins GÉMEOS em fronteiras de legs (dedup/keep-both ao emendar): Melga (Catela) ×2 (0,4 m), R. S. João de Deus 1 ×2 (1,7 m), Mampais ×3 (~0,1 m, todos na junção LS2-fim/LS3-0/LS3-1772), Cumieira (Capela) ×2 (4,2 m), Vicentes (R. da Escola 3) ×2 (1,7 m), Escola M. de Pombal ×2 (1,2 m). Pins out/volta do vaivém com posições différentes: Granja (2013,7 vs 2077,0 = 63 m), R. da Fonte (455 vs 389 = 66 m), Valinhos (2417,3 vs 2424,1 = 6,8 m), Pousios (179,4 vs 177,8 = 1,6 m ≈ mesma pos).

## Ronda 2 (2026-11-25): troço da V2 — desenho «Linha 5.2»

Fonte: My Maps «Linha 5.2» (mid=1SSFAlC9NUlAjVTbYdXO_UU2hKBmH_Fs, o troço em falta da cauda dupla da V2, arquivado kml/ como L5-0805-v2-troco.kmz + .kml; pontos da linha a 5 dec, pins a 7 dec): 1 LineString + 3 pins (Encosta do Castelo, Mercado, Largo do Cardal).

TROÇO Encosta do Castelo→Largo do Cardal 70 pts/478,6 m: começa EXATAMENTE (0,000 m, dedup) no ponto Encosta do LS5 do desenho 5.1 (LS5[313], cum 2414,6); pin Encosta @0 (idêntico ao pin do desenho 5.1 ao 7.º decimal); pin Mercado @260,3 (39.9166081,-8.6264943; 11,2 m do P25 volta; 0,2 m do pin Mercado do LS6 do 5.1); fim @478,5 EXATAMENTE (0,000 m) no último ponto do LS6 (39.91580,-8.62831, o terminal Cardal; pin 8,6 m do P01, igual ao jitter do 5.1). Corredor: 0-168 m NOVO (a ligação da Encosta à malha urbana); 168-478,6 == estrada urbana publicada (coincide com L1-A desde 168 m e com L4.1-V1/TAIL4 desde 299 m, maxoff 0,0 = pontos idênticos); Mercado→Cardal (218,2 m) == cauda do próprio LS6 do 5.1 (218 m), confirmação mútua.

COBERTURA NA V2 (cauda dupla): rows 48-50 da V2 (Encosta 08:46 → Mercado 08:47 → Cardal chegada 08:48 OFICIAL) e rows 58-60 (Castelo 3.ª 08:57 → Encosta 2.ª 08:58 → Mercado 3.ª 08:58 → Cardal 08:59 OFICIAL): o traço é percorrido 2× NA MESMA DIREÇÃO (nunca em reverso). Tempos consistentes: 478,6 m em 2 min na 1.ª passagem; 08:57→08:58 Castelo→Encosta = slice do LS5 (312,9 m em 1 min) + 478,6 m em ~1 min na 2.ª (rápido, mas destino oficial 08:59). A V1 NÃO usa este troço (a V1 desce Encosta→Hospital→Bombeiro→Escola→Hospital→Mercado→Cardal, tudo já desenhado no 5.1; cada desenho pertence à sua viagem).

JOIN de emenda V2-V1: LS5[:314] (Vicentes→Castelo→Encosta) + TROÇO novo + pausa no Cardal + [ramal CHSF POR DESENHAR] + LS5-rev slice Bombeiro→Hospital (2941,1→2688,4) + LS6 slice Hospital→Mercado (629,7→798,9) + [ligação Mercado→Castelo POR DESENHAR/CONFIRMAR] + Castelo 2.ª/3.ª + LS5 slice Castelo→Encosta (2101,7→2414,6) + TROÇO novo de novo + fim Cardal.

Flags novas desta ronda:

7. Ramal Cardal→Centro Hospitalar S. Francisco→Rot. do Bombeiro (V2 rows 51-53, 08:51→08:54; também V6 e as passagens da V5/V7): SEM desenho e SEM coords do CHSF (paragem nova). Faltará desenhá-lo ou dar coords do CHSF.

8. Ligação Mercado→Castelo (V2 rows 55-56, 08:56→08:57): nenhum corredor desenhado liga o Mercado ao Castelo (o LS5 entra pelo Vicentes; o LS6 liga Mercado→Cardal; o troço 5.2 liga Encosta/Mercado/Cardal). Ou falta um micro-desenho, ou confirmar que a ligação é por estrada já desenhada noutra linha publicada (a verificar contra shapes L1/L2/L3 na integração).

## Ronda 3 (2026-11-26): o restante da V2 — desenho «Linha 5.2.2» (V2 e V6 ficam 100% desenhadas)

Fonte: My Maps «Linha 5.2.2» (mid=1kju2OWtyQEuZubLefvG2P--OCB60TdQ, arquivado kml/ como L5-0805-v2-resto.kmz + .kml): 1 LineString (442 pts, 3876,0 m) + 9 pins. É o CIRCUITO da cauda dupla entre os dois pins do Cardal: começa no pin chegada (39.91589,-8.62823, igual à pausa 4.1.1) e acaba no pin partida (39.91580,-8.62831, igual ao terminal do LS6/5.2).

NL0 por fatias (com alongs dos pins/mínimos):
- 0→818,2 Cardal→CHSF: NOVO (o ramal; CHSF = PARAGEM NOVA com coords do pin (39.9218133,-8.6285580), @818,2, off 0,4).
- 818,2→1783,1 CHSF→Rotunda Bombeiros: NOVO (964,9 m). IMPORTANTE: o pin «Pombal (Rotunda Bombeiros)» (39.9178030,-8.6210507) está a 12,5 m do P21 «Rot. do Bombeiro (volta)» e a 78,1 m do P04: o circuito serve o Bombeiro pelo lado da VOLTA (P21), não pelo P04.
- 1783,1→2123,4 Bombeiros→Hospital: estrada urbana (coincide com as áreas LS5/LS6, fatias 1800-2180, off ≤3); passa P04 a ~50 m (transit).
- 2123,4→2292,2 Hospital→Mercado: == slice LS6 (169 m) ✓; pin Hospital = lado P24 (9,1 m), pin Mercado @2292 = lado P25 (10,9 m).
- 2292,2→2775,0 Mercado→Encosta: NOVO (482,8 m; a antiga flag 8: a ligação real é Mercado→ENCOSTA, não Mercado→Castelo; passa a posição da Encosta @2775 SEM SERVIR (transit)).
- 2775,0→3085,8 Encosta→Castelo: == LS5 reversed (310,8 m) ✓.
- 3085,8→3397,0 Castelo→Encosta (RETRACE da mesma estrada LS5, 311,2 m): a volta ao Castelo.
- 3397,0→3657,4 Encosta→Mercado: == troço 5.2 (260 m) ✓ (2.ª passagem da posição da Encosta, AQUI servida; 2.ª passagem do Mercado @3657).
- 3657,4→3876,0 Mercado→Cardal: == troço 5.2/LS6 (219 m) ✓.

RECONCILIAÇÃO COM O HORÁRIO IMPRESSO (V2 rows 51-60 e V6 rows 55-64): a ordem impressa encaixa EXATAMENTE na ordem do corredor: CHSF→Bombeiro→Hospital→Mercado(1.ª @2292)→[Encosta transit @2775]→Castelo(@3085, impresso 2× à mesma posição = clamp +0.1, precedente)→[volta]→Encosta(2.ª @3397, servida)→Mercado(2.ª @3657)→Cardal. Tempos oficiais consistentes: partida 08:51→CHSF 08:53 (818 m/2 min), Hospital 08:55→Castelo 08:57 (793 m/2 min), Castelo→Cardal 08:59 (791 m/2 min); total 3876 m em 8 min = 29 km/h.

CONSEQUÊNCIAS: flags 7 e 8 RESOLVIDAS (o circuito desenha o ramal CHSF e a ligação Mercado→Encosta). V1 + V2 + V6 ficam 100% desenhadas com os três desenhos (a V6: interior igual + 1.ª descida tipo V1 [LS5 tail Encosta→Hospital→Bombeiro→Escola + LS6] + o MESMO circuito NL0 rows 55-64; a V2: 1.ª descida via troço 5.2). Composição V2: LS0..LS4 (5.1) + LS5[:314] + troço 5.2 + [pausa chegada (39.91589,-8.62823)/partida (39.91580,-8.62831), as posições clássicas 4.1.1] + NL0 (442 pts/3876,0 m). Composição V6: LS0..LS4 + LS5 inteiro + LS6 + NL0. Total V2 ≈ 24 714 m; V6 ≈ 26 197 m.

Flag nova 9 (decisão da ronda de integração): stop_ids da cauda dupla — o horário imprime refs 4/3/2 (P04/P03/P02) mas o circuito passa pelo lado volta (P21 12,5 m / P24 9,1 m / P25 10,9-11,3 m); na 1.ª descida o LS6/5.2 também serve os lados P24/P25. Ou usar os refs impressos com offsets ~20-30 m, ou usar P21/P24/P25 (precedente: ida/volta da Coop P27/P53 na L4). A Encosta @2775 é transit não servida — o scan S7 por blocos resolve (donos por fatia: LS5-slice vs NL0).

## Ronda 4 (2026-11-26): desvio das Covas da Cumieira da V8 — desenho «Linha 5.8»

Fonte: My Maps «Linha 5.8» (mid=1db6dS3k0R6M-lXw-W6vrrPNiQtRoOoI, arquivado kml/ como L5-1745-v8-covas.kmz + .kml): 1 LineString 275 pts/2165,1 m + 3 pins: Vicentes (R. da Escola 2), Covas da Cumieira, R. dos Vicentes (R. da Escola).

TROÇO (só a V8 o percorre; rows 41-43): sai do LS4 na posição da Escola 2 (@2589,7, off 0,5 m; pin do 5.8 (39.9001405,-8.6102842) = 2,2 m do pin do 5.1) → desce SE até COVAS DA CUMIEIRA @1546,4 (PARAGEM NOVA, coords do pin (39.8996417,-8.6044231); oficial 18:21) → regressa NW 618,7 m e rejoinda o LS5 EXATAMENTE @209,3 (off 0,0-0,3 m), onde fica a paragem «R. dos Vicentes (R. da Escola)», pin (39.9029623,-8.6099992). Ambos os pins novos ficam a >1 km da paragem oficial mais próxima (P57) = paragens novas confirmadas.

CORREÇÃO IMPORTANTE DO MAPEAMENTO DA RONDA 1 (afeta TODAS as viagens): a paragem «R. dos Vicentes (R. da Escola)» (row 42 da V1/V2/etc., row 43 da V8) é servida em (39.9029623,-8.6099992), NO corredor LS5 @209,3 — o pin «Vicentes (R. da Escola 3)» do desenho 5.1 (@2814,7/junção LS4-LS5) é apenas o WAYPOINT da junção, NÃO a paragem servida. A ronda 1 tinha assumido o pin da junção por ordem/posição; este desenho dá a posição real. Desvio extra da V8 vs. o percurso normal (Escola 2→junção→LS5 head): 2165,1 m vs 432,3 m = +1732,8 m.

COMPOSIÇÃO V8 (100% desenhada com 5.1 + 5.8): LS0..LS4[:@Escola 2] + TROÇO 5.8 + LS5[@209,3:] + LS6. Tail V8 = tipo V1 (rows 48-55: Castelo→Encosta→Hospital→Bombeiro→Escola MP→Hospital→Mercado→Cardal).

QUIRK DE TEMPOS IMPRESSOS (flag): âncoras oficiais da V8 dão Escola 1 (18:19) → Covas (18:21) = 2000,4 m em 2 min (~60 km/h) e Escola 1 → RV 3 (18:23) = 3667,9 m em 4 min (~55 km/h) — velocidades impossíveis para o serviço; os tempos ficam byte-verbatim no GTFS (regra das rondas; precedente L3-1720 com 98 km/h documentado), as dists são fiéis ao desenho, e as rows interpoladas (41/43/44/45/47) são reinterpoladas por distância na integração.

Flags resolvidas por esta ronda: 5 (coords da Covas da Cumieira obtidas). A flag 4 da ronda 1 fica CORRIGIDA conforme acima (a paragem «R. dos Vicentes (R. da Escola)» tem posição própria, não é a junção).

## Ronda 5 (2026-11-26): correção da V1 — LS1 redeseñado sem o desvio de Farroubal; flags 2 e 3 resolvidas

Fonte: o utilizador editou o My Maps original da V1 (MESMO mid=1av-wwC2cS_9BTJbYKDpk17uffaovwVo, nome interno «Linha 5.1»; curl UA browser; arquivado kml/ como L5-0704-v1b-correcao.kmz + .kml). Só o LS1 mudou; os outros 6 legs ficaram BYTE-IDÊNTICOS (md5 dos blocos de coordenadas) e todos os pins fora do LS1 ficaram idênticos.

O QUE MUDOU NO LS1: 808→484 pts, 4883,4→3398,7 m (−1484,7 m). Prefixo comum de 169 pontos (Melga (Catela)→Catela @1626,2) e sufixo comum de 39 pontos (zona Capela/SJD1) idênticos ao desenho antigo; o meio (Catela→Assamaça) foi redeseñado SEM o desvio por Farroubal. Joins inalterados: LS0→LS1 1,112 m; LS1→LS2 1,402 m (pin SJD 1 intocado). Corredor novo 100% NOVO (0/242 pontos amostrados a <5 m de shapes publicados; distância mínima 151,7 m).

PINS (grupo do LS1): REMOVIDOS «Farroubal (R. da Raposia)» @2568,8, «Farroubal (R. do Cano)» @3027,0, «Farroubal (R. do Outeiro Santo)» @3523,6 e «Ponte da Assamaça (Sul)» @4184,9 (todos waypoints do desvio, no corredor velho); ADICIONADOS «R. do Rio» (39.8829226,-8.6183687) @2423,1 e «Ponte da Assamaça (EN1.6)» (39.8812854,-8.6149608) @2794,7; MOVIDO «Ponte da Assamaça (Capela)» 14 m para (39.8792214,-8.6120603) @3148,7. Inalterados: Melga (Catela), Catela (R. da Catela) @1041,9, Catela (R. do Rio) @1383,8, Catela @1626,2, R. S. João de Deus 1. Ambos os pins novos a >870 m da paragem oficial mais próxima (P146 Melga (Casa Branca): 873,4 m e 1214,4 m) = paragens novas confirmadas.

CONSEQUÊNCIAS: FLAG 2 RESOLVIDA — as rows 9-12 mapeiam por ordem do corredor para os 4 pins @1041,9/@1383,8/@1626,2/@2423,1; a row 12 «R. do Rio» passa a ter pin de NOME EXATO na posição correta; a leitura por nome puro (que motivou a flag) deixa de existir. Resíduo documentado: row 10 «R. da Raposia» = pin «Catela (R. do Rio)» @1383,8 (variação de nome, pattern flag 6). FLAG 3 RESOLVIDA — os pins do Cano/Outeiro Santo eram waypoints do desvio que o serviço não percorre; nenhuma paragem em falta (rows 8-14 todas com pins no corredor novo). A variação EN1.6↔Sul da flag 6 fica OBSOLETA (o pin passou a ter o nome do horário). A correção afeta TODAS as 9 viagens (rows 8-14 comuns a todas).

ÂNCORAS E TEMPOS (V1): Melga 07:11 → Catela 2 07:16 = 1626,2 m/5 min (19,5 km/h) ✓; Catela 2 → Assamaça (Capela) 07:21 = 1522,5 m/5 min (18,3 km/h) ✓; Melga → Capela = 3148,7 m/10 min (18,9 km/h) ✓. Todas plausíveis (antes: Capela @4615,4 = 27,7 km/h no corredor com desvio errado). As interp rows 9/10/12/13 (espaçamento igual) ficam para reinterpolação por distância na integração (decisão 2026-11-12), agora com coords de todos os pins.

TOTAIS ATUALIZADOS: V1 = 20 829,7 m de legs + joins ≈ 20 833 m em 51 min ≈ 24,5 km/h (antes 22 318 m ≈ 26 km/h). Todas as viagens incluem o LS1, logo todas encurtam 1484,7 m: V2 ≈ 23 229 m; V6 ≈ 24 712 m; V8 ≈ 22 563 m (LS0 + LS1 novo + LS2 + LS3 + LS4[:@2589,7] + troço 5.8 + LS5[@209,3:] + LS6). A composição de todas as viagens passa a usar ESTE LS1 (o arquivo L5-0704-v1.kml de 2026-11-25 fica histórico).

## Ronda 6 (2026-11-29): composições das viagens em falta V3/V4/V5/V7/V9 geradas a partir dos blocos existentes; hipótese V5/V7 verificada por projeção (precedente L3 ronda 6); flag 10 nova (conector Escola→CHSF)

MÉTODO: projeção dos pins contra as geometrias arquivadas (L5-0704-v1b-correcao.kml e L5-0805-v2-resto.kml). Offsets NL0 (442 pts/3876,0 m) confirmados: Cardal 0; CHSF @818,2 (d 0,4); Rotunda Bombeiros @1783,1 (d 0,3); Hospital @2123,4 (d 0,3, pin 39.9169138,-8.6246011); Mercado 1.ª @2292,1 (d 0,3); Encosta transit @2775,0 (d 0,1); Castelo @3085,8 (d 0,4); Encosta 2.ª @3396,8 (d 0,2); Mercado 2.ª @3657,8 (d 0,1); Cardal fim @3876,0 (d 0,3). Offsets LS5 (428 pts/3352,2 m) confirmados: R. dos Vicentes 4 @1887,2; Castelo @2101,7; Encosta @2414,2; Hospital @2688,4; Bombeiro @2941,1; fim = Escola MP @3352,2. LS6 (143 pts/1017,0 m): Hospital @620,4-629,7 (pins 39.9169150/39.9169378); Mercado @798,9; Cardal @1016,2-1016,6.

CHAVE DA RODA — SEGMENTO ESCOLA→CHSF (usado pela V5 e pela V7): a Escola MP (pin 39.9192353,-8.6233085) NÃO está sobre o corredor NL0; projeta @1404,8 a 155,3 m (ponto (39.9203136,-8.6221507), na estrada CHSF↔Bombeiros entre @1247,4 (39.921050,-8.623720) e @1802,3 (39.917740,-8.621260)). O percurso impresso Escola→CHSF→Bombeiro só é viável como: sair da Escola, entroncar na estrada do CHSF (conector ~155 m), SUBIR ao CHSF pela NL0 reversa (1404,8→818,2 = 586,6 m), meia-volta no CHSF, DESCER pela NL0 frente (818,2→1783,1 = 964,9 m, passando 2.ª vez pela entroncação) até à Rotunda Bombeiros. Escola→CHSF = ~742 m/2 min = 22 km/h ✓; CHSF→Bombeiro = 964,9 m/1 min, IGUAL ao padrão já validado na cauda dupla V2/V6 (08:53→08:54, 14:53→14:54). Alternativa via Bombeiro (Escola→Bombeiro 411,1 m + NL0 reversa 964,9 m = 1376 m/2 min = 41 km/h) ✗ e contradiz a ordem impressa.

COMPOSIÇÕES (todas partem do interior comum LS0..LS4 = 16 460,5 m + joins 2,5 ≈ 16 463 m; LS1 novo da ronda 5):

- V3 (09:05→09:48) = LS0..LS4 + LS5[:@Bombeiro 2941,1] + TAIL4 publicado REVERSO (Bombeiro→Cardal, ~700-770 m; análise prévia: única viável — via Escola+LS6 daria ~2000 m no último minuto ✗). Cauda impressa Encosta 09:45→Hospital 09:46→Bombeiro 09:47→Cardal 09:48 SEM Escola/Mercado. 100% DE BLOCOS EXISTENTES. ≈ 20 140 m.
- V4 (11:45→12:52) = LS0..LS6 VERBATIM (= geometria da V1) com pausa de 19 min ancorada na Escola MP (chegada 12:29 = fim LS5, partida 12:48 = início LS6; pins gémeos 39.9192353/39.9192324, clamp chegada/partida). 100% DE BLOCOS EXISTENTES. ≈ 20 833 m.
- V5 (12:52→13:48) = LS0..LS4 + LS5 inteiro + [pausa 13:36/13:40 na Escola] + CONECTOR reto 155,3 m (flag 10) + NL0 reversa [1404,8→818,2] 586,6 m + NL0 [818,2→1783,1] 964,9 m + NL0 [1783,1→2123,4] 340,3 m + LS6 [Hospital→Mercado→Cardal] ≈387,3 m (NL0 [2123,4→2292,1] = 168,7 m == slice LS6; a NL0 após Mercado 1.ª mergulha para o Castelo, não usar). ≈ 22 260 m.
- V7 (16:45→17:35) = MESMA geometria da V5, sem pausa. Bombeiro impresso 2×: 17:26 = LS5 @2941,1 (lado P04), 17:30 = NL0 @1783,1 (lado volta P21, pattern flag 9). ≈ 22 260 m.
- V9 (18:36→19:19) = LS0..LS4 + LS5[:@Encosta 2414,2] + NL0[@3396,8→3876,0] 479,2 m (Encosta 2.ª SERVIDA → Mercado 2.ª 261,0 m → Cardal 218,2 m; join dedup, pins LS5/NL0 da Encosta a 0,1-0,2 m). SEM Hospital/Bombeiro/Escola. Encosta 19:17→Mercado 19:18 = 261,0 m ✓; →Cardal 19:19 = 218,2 m ✓. 100% DE BLOCOS EXISTENTES. ≈ 19 358 m.

FLAG 10 (NOVA, por confirmar): o conector Escola MP→estrada do CHSF (155,3 m reto) é geometria DECLARADA, não desenhada. Opções: (a) aceitar conector documentado (precedentes L6: conectores 294,9 m e 412,9 m aceites nas rondas 1-2); (b) micro-desenho My Maps de 2 pontos (Escola MP → entroncação na estrada do CHSF) para substituir o conector na integração. Não bloqueia a composição.

ESTADO APÓS ESTA RONDA: as 9 viagens ficam com geometria 100% definida — V1/V2/V6/V8 desenhadas (rondas 1-5), V3/V4/V9 compostas de blocos existentes, V5/V7 compostas com o conector da flag 10. Flags abertas: 9 (stop_ids cauda dupla P04/P03/P02 vs lados volta P21/P24/P25, decisão de integração) e 10 (conector Escola→CHSF). Nada mais a desenhar para a L5 (exceto opcionalmente o micro-desenho da flag 10).

## Flags por confirmar (ronda 1)

1. RESOLVIDA (confirmação do utilizador 2026-11-26): «Melga (Tv. da Torre)» (row 8, OFICIAL 07:11) = pin «Melga (Catela)» (LS0-fim/LS1-0, 39.8877155,-8.6302636). O pin «Melga (Entronc. R. da Catela)» na posição do P145 é apenas waypoint (jitter 2,5 m); NÃO usar P145 para esta paragem.
2. RESOLVIDA (ronda 5, correção da V1): o cruzamento de nomes desapareceu com o redesenho do LS1. As rows 9-12 mapeiam por ORDEM do corredor para os 4 pins @1041,9/@1383,8/@1626,2/@2423,1: Catela 1 = «Catela (R. da Catela)» ✓nome; Raposia = «Catela (R. do Rio)» (variação de nome, pattern flag 6); Catela 2 = «Catela» ✓; R. do Rio = «R. do Rio» ✓NOME EXATO (pin novo). A leitura por nome puro deixa de existir (o pin «Farroubal (R. da Raposia)» foi removido com o desvio). Resíduo documentado: row 10 «R. da Raposia» ↔ pin «Catela (R. do Rio)» @1383,8.
3. RESOLVIDA (ronda 5): os pins «Farroubal (R. do Cano)» @3027,0 e «Farroubal (R. do Outeiro Santo)» @3523,6 eram waypoints do desvio de Farroubal, que o serviço não percorre; foram removidos e o LS1 foi redeseñado sem o desvio. Nenhuma paragem em falta: as rows 8-14 têm todas pins no corredor novo.
4. RESOLVIDA/DESLINDADA (ronda 4): a paragem «R. dos Vicentes (R. da Escola)» é servida em LS5 @209,3, pin do 5.8; o pin «Vicentes (R. da Escola 3)» @2814,7 é apenas o waypoint da junção LS4/LS5 (pins gémeos ×2 da junção).
5. RESOLVIDA (ronda 4): «Covas da Cumieira» (só na V8) tem pin próprio no desenho 5.8, coords (39.8996417,-8.6044231), troço @1546,4.
6. Variações de nomes pin↔horário já documentadas nas rondas de horários: Cumieira (R. Central)↔«Cumieira (Igreja)»; Cumieira (R. Principal)↔«Cumieira (Associação)»; Pousios (R. da Escola)↔«Pousios»; «Assamaçã»/«Assamaça» grafias; row 10 «R. da Raposia»↔«Catela (R. do Rio)» (ronda 5). A variação Ponte da Assamaçã (EN1.6)↔«Ponte da Assamaça (Sul)» ficou OBSOLETA na ronda 5: o pin passou a chamar-se «Ponte da Assamaça (EN1.6)», igual ao horário. «Centro Hospitalar S. Francisco» (caudas duplas V2/V6 e passagens V5/V7) não tem pin no desenho 5.1 (a V1 não passa lá); coords obtidas na ronda 3 pelo circuito NL0 do 5.2.2.

## Caminho para a Integração da L5 (próximas rondas)

1. Geometria das 9 viagens 100% definida (ronda 6): V1, V2, V6 e V8 desenhadas com os quatro desenhos existentes (5.1 + 5.2 + 5.2.2 + 5.8); V3, V4 e V9 compostas 100% de blocos existentes (LS0..LS4 + caudas em fatias de LS5/LS6/NL0/TAIL4); V5 e V7 compostas com o conector Escola→CHSF (flag 10). Flags abertas: 9 (stop_ids da cauda dupla P04/P03/P02 vs lados volta P21/P24/P25) e 10 (conector 155,3 m Escola→estrada do CHSF: aceitar documentado ou micro-desenho). Resíduo documentado (não bloqueante): variação de nome row 10 «R. da Raposia» ↔ pin «Catela (R. do Rio)» (pattern flag 6).
2. Coords oficiais das ~37 «L5 nova» (pins = oficiais «para já» por decisão do utilizador, pattern L3/L4); todas as rows 8-14 do interior já têm coords de pins (rondas 1 e 5); as interp rows 9/10/12/13 são reinterpoladas por distância na integração (decisão 2026-11-12), agora com coords de todas.
3. Ronda de integração (como L4.1 ronda 2): stops P169+, rota L5 (cor Laranja), 9 trips, shapes por viagem (V1 deste desenho; V2/V6 caudas duplas com 3.ª passagem Castelo/Mercado), stop_times com scanner S7 block-scan (atenção: LS2/LS3 partilham o corredor Mampais↔Valinhos↔Granja em sentidos opostos, e as passagens duplas do vaivém Pousios; o vaivém reprova pins a ±5 m), reinterpolação por distância dos troços hoje com espaçamento igual (decisão 2026-11-12), encoder/decoder/chunks/push padrão, página site + sitemap.

RESTA GLOBAL: L5 (este desenho = 1/9 viagens), L6, L7, revisão L1; pendências: redeploy cPanel, gtfs-validator, README, Search Console.
