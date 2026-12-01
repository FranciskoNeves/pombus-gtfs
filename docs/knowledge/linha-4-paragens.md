---
name: linha-4-paragens
description: "Linha 4: coordenadas das 21 paragens novas (loop Albergaria: R. de Albergaria 1–4, Vale das Lobas, Mouriscas, Barrocas ×3, Melga ×2, Flandes ×2, R. de Leiria, Zona Desportiva; loop Seixo: R. do Seixo 1/2, Quinta da Casinha, Urb. Jardim das Oliveiras, Urb. Casal Galego) extraídas do KML My Maps 2026-11-12, refs L4-1..L4-21."
---

# Linha 4 — paragens novas (KML My Maps, 2026-11-12)

INTEGRADO NO FEED GTFS 2026-11-22 (feed version 2026-11-22-linha4): as refs L4-1..L4-16 do loop Albergaria = stop_ids P138 (R. de Albergaria 1) a P153 (Zona Desportiva); as refs L4-17..L4-21 do loop Seixo = P154 (R. do Seixo 1) a P158 (Urb. Casal Galego). Corredor de regresso norte (sobrepõe as refs 60 (P31)/61 (P32)/62 (P95) do horário, confirmado pelos pins desenhados no KML L4-0700-v1 e pelos precedentes L1-A/L2): P158→P47 Escadaria→P48 Escola Gualdim (volta)→P49 Urb. FN (R. Pinhal) (volta)→P50 APRAP→P51 Filarmónica→P52 Estrada da Charneca→P53 Rot. da Cooperativa (volta)→P01; ida usa P27. Detalhes completos na ronda 2026-11-22 do KNOWLEDGE.md.

Fonte: Google My Maps «Linha 4» do utilizador (mid=17MKI2HiJ9xAvqcoxY4KHYy7yTzgoItc), KML descarregado 2026-11-12 via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…"` (método reutilizável, ver linha-3-paragens.md). 23 pins: 21 de paragens novas + 2 de controlo (Rot. da Cooperativa e R. do Lar, ver Cross-checks).

Cada paragem tem um único pin (sem pares subida/descida nesta linha).

## Refs L4-1..L4-21 (ordem do percurso: loop Albergaria primeiro, depois loop Seixo/Charneca)

| Ref | Paragem | lat | lon | Observações |
|-----|---------|-----|-----|------------|
| L4-1 | R. de Albergaria 1 (Largo S. Sebastião) | 39.912379 | -8.628777 | |
| L4-2 | R. de Albergaria 2 (Ace. Piscinas Municipais) | 39.909809 | -8.629107 | |
| L4-3 | Vale das Lobas | 39.906217 | -8.627747 | |
| L4-4 | Mouriscas | 39.902072 | -8.627371 | |
| L4-5 | Quinta das Barrocas | 39.897597 | -8.629467 | |
| L4-6 | Barrocas (Antiga Passagem de Nível) | 39.894664 | -8.634398 | |
| L4-7 | Barrocas (Entronc. Valdeira) | 39.893907 | -8.633987 | também usada pela L5 («Barrocas (Entronc. Valdeira)») |
| L4-8 | Melga (Entronc. R. da Catela) | 39.889923 | -8.631621 | |
| L4-9 | Melga (Casa Branca) | 39.887928 | -8.626258 | |
| L4-10 | Barrocas (Entronc. R. dos Vicentes) | 39.88964 | -8.626333 | pin KML: «Melga (R. dos Vicentes)» (ver Flags) |
| L4-11 | R. de Albergaria 3 | 39.89314 | -8.629568 | |
| L4-12 | R. de Albergaria 4 | 39.895936 | -8.630005 | |
| L4-13 | Flandes (Campo de Futebol) | 39.902226 | -8.633363 | |
| L4-14 | Flandes (Jardim de Infância) | 39.903694 | -8.633492 | |
| L4-15 | R. de Leiria (Campo de Futebol - Piscina) | 39.912132 | -8.631298 | |
| L4-16 | Zona Desportiva | 39.910655 | -8.632019 | |
| L4-17 | R. do Seixo 1 | 39.910227 | -8.63387 | |
| L4-18 | R. do Seixo 2 | 39.909497 | -8.636566 | |
| L4-19 | Quinta da Casinha | 39.907468 | -8.63639 | |
| L4-20 | Urb. Jardim das Oliveiras | 39.906693 | -8.637995 | |
| L4-21 | Urb. Casal Galego | 39.909303 | -8.64043 | |

## Cross-checks

- Pin «Rot. da Cooperativa» = 39.914233, -8.631208 — a ~28 m da ref. 38 de linha-2-paragens.md (39.914479, -8.631159). Considerada a mesma paragem; as passagens mantêm a ref. 38 (pin ligeiramente deslocado no mapa L4, sem segundo pin no KML L2). ✓
- Pin «R. do Lar» = 39.905163, -8.640002 — a ~3 m da ref. L1-42 de linha1-paragens.md (39.90518549, -8.63997753). Mesma paragem; as passagens mantêm a ref. L1-42. ✓
- Estes dois pins do mapa L4 não geram paragens novas.

## Flags / suposições (confirmar com o utilizador se relevante)

1. O horário imprime «Barrocas (Entronc. R. dos Vicentes)»; o pin do My Maps chama-se «Melga (R. dos Vicentes)» (39.88964, -8.626333). Correspondência assumida por nome da via (R. dos Vicentes) e por posição: fica exatamente na sequência Melga (Casa Branca) → R. de Albergaria 3, como no horário. Se for paragem distinta, é só indicar e corrijo.
2. As coords são os pins do mapa, ainda SEM shape desenhado da L4 — a interpolação usa haversine direta entre pins (não comprimento de via). Quando existirem shapes por viagem, os valores interpolados podem ser recalculados pelo comprimento do traçado.
3. A ref. L4-7 (Barrocas (Entronc. Valdeira)) serve também a L5, que a marca «L4 nova»; a L4.1 também reutiliza paragens desta linha (Barrocas (Entronc. Valdeira), Melga ×2, R. de Albergaria 1–4).

## Reinterpolação (2026-11-12)

Aplicada ao ficheiro linha-4-horarios.md: todos os troços com paragens novas reinterpolados por distância (haversine) entre âncoras oficiais, floor ao minuto; 47 valores alterados (por viagem: V1 2, V2 7, V3 7, V4 7, V5 7, V6 5, V7 2, V9 5, V10 5; V8 sem alterações — curta escolar só com paragens conhecidas). Totais inalterados: 273 passagens, 105 oficiais, 168 interpoladas, 0 pendentes.

Runs mistos (paragens conhecidas + novas no mesmo troço): 12 (2 padrões × viagens V1–V5 e V7), todos no loop Seixo/Charneca — troço Quinta da Casinha → Urb. D. Inês (interpola Urb. Jardim das Oliveiras + R. do Lar/Lar Rainha Sta. Isabel/R. da Misericórdia, refs L1-42/43/44) e troço Urb. D. Inês → Escola Gualdim Pais (interpola Urb. Casal Galego + Escadaria, ref. 62). Estes troços foram reinterpolados na totalidade por distância (todas as paragens têm coords); os valores das paragens conhecidas neles contidas coincidiram com os anteriores.

Troços só com paragens conhecidas mantêm os valores de 2026-11-12.

Pendentes: shapes por viagem, integração GTFS (stop_ids, depois da publicação do site, por ordem acordada).
