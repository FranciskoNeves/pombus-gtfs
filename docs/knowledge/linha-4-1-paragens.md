---
name: linha-4-1-paragens
description: "Linha 4.1 Amarela (Via Valdeira): mapeamento das paragens do desenho V1 (My Maps 2026-11-25) contra o horário e o stops.txt; coordenadas provisionais das 10 paragens novas (Casalinho x3, Carvalhais x2, Valdeira x3, Cruta) extraídas dos pins do desenho, flags por confirmar."
---

# Linha 4.1 — mapeamento das paragens (fonte: desenho V1 «Linha 4.1.1», 2026-11-25)

Fonte: My Maps do utilizador «Linha 4.1.1» (mid=1GsLr2rZkTBdwLxwU1qGxpclbo1hDFyQ, o desenho da V1 da L4.1, viagem L4.1-0700, 07:00 Largo do Cardal → 08:02 Escola M. de Pombal), KML descarregado via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…"`, arquivado em kml/ como L41-0700-v1.kmz + .kml. 6 LineStrings (458+719+873+314+298+149) e 55 pins.

IMPORTANTE: os pins deste desenho são WAYPOINTS DE ROTEIRO do My Maps, não pins de paragens. Contra o stops.txt os pins de paragens já conhecidas têm jitter 1,6-15,2 m (ex.: P138 7,3 m, P143 8,2 m, P06 25,1 m intrínseco). As coordenadas novas abaixo são PORTANTO PROVISÓRIAS (±10 m): usar como oficiais só após confirmação do utilizador ou de um KML próprio de paragens (padrão L3/L4).

## Cicuito comum às viagens (V1 desenhada)

LS0 Cardal→Casalinho (Capela) 458 pts/4380,3 m: Cardal→P138→P139→P140 (Vale das Lobas)→P141 (Mouriscas)→P142→P143 (Barrocas PN)→Casalinho (R. Principal 1)→Casalinho (R. Principal 2)→Casalinho (Capela). Corredor ida do loop da Albergaria coincidente com o ALBERG2 publicado até à Barrocas PN (LS0[0:364] vs ALB-ida, off ≤2 m); daí o corredor NOVO para o Casalinho.

LS1 Casalinho (Capela)→Casalinho (R. do Lavadouro) 719 pts/5682,5 m: desvio Carvalhais→Valdeira→Cruta e volta pelo mesmo troço: Carvalhais→Valdeira (R. Marquês de Pombal)→Valdeira (Capela)→Cruta→Valdeira→Valdeira (Capela)→Valdeira (R. Marquês de Pombal)→Carvalhais (R. Principal)→Casalinho (Capela)→Casalinho (R. Principal 2).

LS2 Casalinho (R. do Lavadouro)→Cardal 873 pts/8294,3 m: Casalinho (R. Principal 1)→P144 (Barrocas Entronc.)→P145 (Melga Catela)→P146 (Melga Casa Branca, SEM pin, corredor passa a 2,4 m)→P147 (Barrocas Vicentes, SEM pin, corredor a 8,8 m)→P148→P149→corte direto P149→P153 (ZD): P150/P151/P152 (Flandes 1/2, R. de Leiria) ficam OFF-shape (37-123 m) e NÃO são servidas pela 4.1 (consistente com o horário); →P53 (Coop volta)→Cardal.

LS3 Cardal→Urb. D. Inês 314 pts/2977,2 m == L4-V1 out publicado (pior 0,5 m). LS4 Urb. D. Inês→Cardal 298 pts/2876,5 m == L4-V1 ret (pior 2,4 m; vaivém da Filarmónica incluído). LS5 Cardal→Escola MP 149 pts/1034,6 m == TAIL4[76:225] publicado, ou seja a cauda ida da L4 SEM o loop SW de manobra (pior 0,9 m; P06 a 25,1 m, intrínseco idêntico ao pattern L4).

Joins: LS0→LS1 4,74 m keep-both; LS1→LS2 0,85 m keep-both; LS2→LS3 0,00 exato dedup; LS3→LS4 0,00 exato dedup (Urb. D. Inês); LS4→LS5 2,79 m keep-both. V1 montada: 2809 pts/25 253,9 m (2 dedups).

Pausa do Cardal na V1: chegada/pin (39.91589,-8.62823, o pos usado nas rondas 4.0.2/4.0.4), partida/pin (39.91580,-8.62831, igual à partida da LS0).

## Paragens NOVAS da L4.1 (ainda sem stop_id; coords provisionais dos pins)

MAPEAMENTO POR ORDEM/POSIÇÃO (padrão L3.1-DIC): os nomes dos pins do My Maps NÃO coincidem com os nomes impressos do horário; a correspondência abaixo é por posição e ordem geográfica.

| Paragem (horário impresso) | Pin My Maps | lat | lon | Observações |
|---|---|---|---|---|
| Casalinho (R. Principal 1) | «Casalinho (R. do Arrabalde)» (ida) / «Casalinho» (volta) | 39.89009 | -8.63809 | ida e volta |
| Casalinho (R. Principal 2) | «Casalinho (R. do Lavadouro)» | 39.88742 | -8.64048 | volta a (39.88733,-8.64055) |
| Casalinho (Capela) | «Casalinho (Capela)» | 39.88540 | -8.64297 | dup pin ida (39.88536,-8.64299); volta (39.88511,-8.64310) |
| Carvalhais | «Carvalhais (Centro)» | 39.87747 | -8.64720 | |
| Carvalhais (R. Principal) | «Carvalhais (R. Marquês de Pombal)» | 39.87747 | -8.64720 | MESMA posição do pin do Carvalhais (Centro) — ver Flag 2 |
| Valdeira (R. Marquês de Pombal) | «Valdeira (Escola)» | 39.87608 | -8.65100 | volta a -8.65106 |
| Valdeira (Capela) | «Valdeira (Capela)» | 39.87374 | -8.65621 | pin ida e volta idênticos |
| Cruta | «Cruta» | 39.86839 | -8.65816 | fim do desvio, sem paragem de retorno |
| Valdeira (sem qualificação, apenas na VOLTA) | ??? SEM PIN PRÓPRIO | — | — | ver Flag 1 |

Ordem impressa ida V1 (rows 11-14): Carvalhais → Valdeira (R. Marquês de Pombal) → Valdeira (Capela) → Cruta. Ordem volta (rows 15-19): Valdeira [flag 1] → Valdeira (Capela) → Valdeira (R. Marquês de Pombal) → Carvalhais → Carvalhais (R. Principal) → Casalinho (Capela) → Casalinho (R. Principal 2) → Casalinho (R. Principal 1). Ambas consistentes com a geometria desenhada (pins em ordem N↔S).

## Mapeamentos dos pins contra stops.txt (paragens já existentes)

Pin→stop: Cardal→P01 (8,3 m) | R. Alg 1→P138 7,3 | R. Alg 2→P139 4,4 | Vale das Lobas→P140 1,7 | Mouriscas→P141 4,0 | Q. das Barrocas→P142 5,4 | Barrocas PN→P143 8,2 | Barrocas Entronc.→P144 0,8 | Melga Catela→P145 2,4 | R. Alg 3→P148 7,1 | R. Alg 4→P149 12,0 | ZD→P153 7,5 | Coop volta→P53 5,6 | Coop ida→P27 12,4 | R. do Seixo 1/2→P154/P155 | Q. da Casinha→P156 | Jardim Oliveiras→P157 | R. do Lar→P43 | Lar Rainha→P44 | Misericórdia→P45 | Urb. D. Inês→P46 12,5 | Casal Galego→P158 | Escadaria→P47 | Escola Gualdim→P48 | Urb. FN (R. Pinhal)→P31 | APRAP→P50 | Filarmónica→pin a 7,1 m da P29 mas o horário usa ref L1-50 = P51 (volta), off P51 ~16 m (pattern L4 norte) | E. da Charneca→P52 2,5 | Mercado→P02 | Hospital→P03 | Rot. Bombeiro→P04 | Escola MP→P06 25,1 (intrínseco; o pin desenhado cai a 15,2 m da P22 «Escola M. de Pombal (volta)», mas o terminal da V1 é ref L1-6 = P06) | Cardal chegada/fim→posição (39.91589,-8.62823) a 5,1 m da P54 «Largo do Cardal (fim)» e 8,3 m da P01.

## Flags (confirmar antes da integração GTFS)

RESOLVIDAS PELO UTILIZADOR (2026-11-25, na ronda de integração):

1. VALDEIRA SEM QUALIFICAÇÃO (volta, row 15 impressa 07:12 entre Cruta e Valdeira (Capela)): o utilizador confirmou que corresponde à paragem «Valdeira (R. do Olival)» que está na rota desenhada → P166, coords do pin Valdeira (Capela) (39.8737419,-8.6562113), geminada com P164 Valdeira (Capela) (~10 cm de diferença; passes em minutos consecutivos 07:12/07:13, dists scan 7883.6/7883.8).
2. CARVALHAIS (R. PRINCIPAL): o utilizador forneceu coords próprias 39.88053967631639,-8.645945813234109 → P167 (não é mais a posição geminada do pin «Carvalhais (Centro)»).
3. COORDS OFICIAIS: as 10 paragens novas que vieram dos pins do desenho são as oficiais «para já» (decisão do utilizador); um KML de paragens no padrão L3/L4 pode refiná-las no futuro.
4. REINTERPOLAÇÃO: executada na ronda de integração (2026-11-25) por haversine direta entre pins consecutivos com floor ao minuto (ver linha-4-1-horarios.md).

FLAG 5 RESOLVIDA RONDA 4.1.2 (2026-11-25, desenho «Linha 4.1.2» mid=19ghPKjw20Wtw8Rs7UoiCWh3kgV779vs, arquivado kml/ L41-escola-basica.kmz+.kml):

5. CASALINHO (ESCOLA BÁSICA) = P168 OFICIAL coords 39.892626,-8.6357688 (pin «Casalinho (Escola Básica), Pombal, Portugal»; substitui as provisórias do pin Arrabalde). CORREÇÃO DE ESTRUTURA (descoberta nesta ronda): o desenho revela que o corredor LS0/LS2 NÃO passa na Escola — as V2 (08:10) e V9 (16:45) usam o caminho novo NL (Barrocas PN → Escola Básica → Casalinho (R. do Lavadouro), 104 pts, 1203.5 m, com laço U de manobra na entrada da escola) na IDA (substitui LS0[349:428], +163.3 m) e a NL INVERTIDA (Lavadouro → Escola → PN, 893.9 m) na VOLTA (substitui o loop do vale da LS2[0:368], ‑2203.5 m: só servia o pin Arrabalde, que afinal fica na R. Principal 1 e é o P159, usado pelas restantes viagens). V11 (18:40) usa P159 R. Principal 1 (o seu horário não tem a Escola Básica) FICA INALTERADA. CORREÇÃO RONDA 4.1.2b (verificação do utilizador: «em momento algum ele vai da Escola/Lavadouro para o PN, vai sempre para o Entroncamento»): a volta NÃO usa o braço do desenho entre a bifurcação e o pin da PN; sai do ramal da escola até NL[25] (39.89349,-8.63525) e aí entra DIRETAMENTE na estrada desenhada LS2[358:] (o corredor de volta 4.1.1 passa por EXATAMENTE esse ponto, emenda 0.0 m, e cruza o pin do Entroncamento em LS2[369] a ~0 m). O antigo «gap composto 60.8 m» era um artefacto do corte errado da fatia (LS2[368] em vez de LS2[358]); com a fatia correta a volta fica 100% desenhada, sem gaps. Nota: o NL quebra a geminação pin Arrabalde=Casalinho (R. Principal 1): o pin «Casalinho (R. do Arrabalde» = P159 mantém coords próprias; a Escola Básica passou a paragem distinta no terreno.

## Stop_ids publicados (stops.txt, ronda 2026-11-25)

| stop_id | Nome | lat | lon | Origem |
|---|---|---|---|---|
| P159 | Casalinho (R. Principal 1) | 39.8900941 | -8.638092 | pin desenho (oficial p/ já) |
| P160 | Casalinho (R. Principal 2) | 39.8874152 | -8.6404796 | pin desenho |
| P161 | Casalinho (Capela) | 39.8854044 | -8.6429702 | pin desenho |
| P162 | Carvalhais | 39.877471 | -8.6472049 | pin desenho |
| P163 | Valdeira (R. Marquês de Pombal) | 39.876081 | -8.6509953 | pin desenho |
| P164 | Valdeira (Capela) | 39.8737427 | -8.6562103 | pin desenho |
| P165 | Cruta | 39.8683935 | -8.6581555 | pin desenho |
| P166 | Valdeira (R. do Olival) | 39.8737419 | -8.6562113 | pin Capela (confirmado utilizador) |
| P167 | Carvalhais (R. Principal) | 39.88053967631639 | -8.645945813234109 | coords do utilizador |
| P168 | Casalinho (Escola Básica) | 39.892626 | -8.6357688 | pin desenho 4.1.2 (oficial, ronda 2026-11-25b) |
