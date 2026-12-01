---
name: linha-3-1-paragens
description: "Linha 3.1 Verde (Via Aldeia dos Redondos): coordenadas das 14 paragens novas do desvio (Quinta da Gramela, Carregueiro, Aldeia dos Redondos, Barreiras Altas, Sesmarias, Barros da Paz, R. D. Inês de Castro, Pombal Fashion) extraídas do KML My Maps 2026-11-12, refs L3.1-1..L3.1-14."
---

# Linha 3.1 Verde — paragens novas do desvio (KML My Maps, 2026-11-12)

Fonte: Google My Maps «Linha 3.1» do utilizador (mid=1eWTa8c6Zt1BBudeHVUyhRzfs37qvQgE), KML descarregado 2026-11-12 via curl com user-agent de browser (ver linha-3-paragens.md). 15 pins: 14 de paragens do desvio + 1 extra («Estrada (R. da Ponte de Pau)») + 1 reposição de controlo («PIMM (Entrada Principal)»).

MAPEAMENTO: o horário imprime «R. D. Inês de Castro 1/2/3»; o My Maps tem 3 pins nesse troço com nomes de rua diferentes — correspondência por posição e ordem geográfica exata (norte→sul entre Barros da Paz (R. do Casal Louro) e Pombal Fashion). «Quinta da Gramela 1» e «2» partilham o pin único «Quinta da Gramela» (a interpolação por distância dá o mesmo minuto às duas, como na convenção da L7 para passagens duplicadas).

## Refs L3.1-1..L3.1-14 (ordem do desvio)

| Ref | Paragem (horário) | Pin no My Maps | lat | lon |
|-----|-------------------|---------------|-----|-----|
| L3.1-1 | Quinta da Gramela 1 | Quinta da Gramela | 39.951981 | -8.643372 |
| L3.1-2 | Quinta da Gramela 2 | Quinta da Gramela (mesmo pin) | 39.951981 | -8.643372 |
| L3.1-3 | Carregueiro 1 | Carregueiro | 39.95635 | -8.646421 |
| L3.1-4 | Carregueiro (R. das Regadias) | Carregueiro (R. das Regadias) | 39.95949 | -8.646255 |
| L3.1-5 | Aldeia dos Redondos 1 | Aldeia dos Redondos 1 | 39.96482 | -8.651262 |
| L3.1-6 | Aldeia dos Redondos 2 | Aldeia dos Redondos 2 | 39.966873 | -8.653838 |
| L3.1-7 | Aldeia dos Redondos (R. de S. Jorge) | Aldeia dos Redondos (R. de S. Jorge) | 39.965884 | -8.654586 |
| L3.1-8 | R. das Barreiras Altas | R. das Barreiras Altas | 39.958213 | -8.665423 |
| L3.1-9 | R. das Sesmarias | R. das Sesmarias | 39.957987 | -8.670418 |
| L3.1-10 | Barros da Paz (R. do Casal Louro) | Barros da Paz (R. do Casal Louro) | 39.95759 | -8.673474 |
| L3.1-11 | R. D. Inês de Castro 1 | Barros da Paz (R. D. Inês de Castro) | 39.954738 | -8.67277 |
| L3.1-12 | R. D. Inês de Castro 2 | Ladeira (R. do Talho) | 39.95006 | -8.67227 |
| L3.1-13 | R. D. Inês de Castro 3 | Ladeira (R. da Capela) | 39.94731 | -8.672765 |
| L3.1-14 | Pombal Fashion | Pombal Fashion | 39.94522 | -8.671849 |

## Pins sem passagem no horário

- «Estrada (R. da Ponte de Pau)» (-8.642043, 39.94465): entre a Estrada (Capela) (L3-5) e a Quinta da Gramela; não consta do horário impresso — extra, sem stop_time.
- «PIMM (Entrada Principal)» (-8.666602, 39.940452): reposição ~22 m a oeste do ref. L3-17 do mapa «Linha 3» — as passagens usam L3-17.

## Paragens partilhadas

Cadeia Escoural (subida): pins L3-1..L3-5 do mapa «Linha 3» (Estrada do Escoural, Escoural, R. Principal (Escola), Estrada (R. Principal), Estrada (Capela)). PIMM (loop invertido): L3-17 (Entrada Principal) → L3-14 (Industrial 1 ida) → L3-15 (Industrial 2) → L3-16 (Industrial 1 volta) → L3-13 (Associação Industrial) → L3-12 (PMM) → L3-11 (ETAP). Volta: L3-19 (Alto da Granja descida), L3-20 (Granja descida 1.ª). Conhecidas: refs KML L2 (linha-2-paragens.md) e L1-6/L1-51.

## Reinterpolação (2026-11-12)

Aplicada ao ficheiro linha-3-1-horarios.md: todos os troços com paragens novas (cadeia, desvio Redondos, loop PIMM, Alto/Granja) reinterpolados por distância (haversine) entre âncoras oficiais, floor ao minuto; 110 valores alterados (por viagem: V1 11, V2 11, V3 11, V4 8, V5 11, V7 11, V8 11, V9 11, V10 4, V11 10, V13 11; V6/V12 curtas sem paragens novas); 0 runs mistos; troços só com paragens conhecidas mantêm os valores de 2026-11-10. Totais inalterados: 485 passagens, 179 oficiais, 306 interpoladas, 0 pendentes.

PENDÊNCIA 2026-11-20 (2) ATUALIZAÇÃO SHAPES V7/V8/V9/V11 CONCLUÍDA (geometria desenhada do My Maps «Linha 3.1.1» V7, mid=13W2u2-IbxoP8paCnN74dOFwzMxgLVng; ver KNOWLEDGE.md 2026-11-20 (8)): os 2 conectores retos provisórios da cabeça das V7/V8/V9/V11 (FN→Degolaço 420.7 m e Charneca→Souto 2 947.6 m) FORAM SUBSTITUÍDOS por corredores reais — FN→Degolaço do bloco publicado L3-V8 (684.0 m) e cauda desenhada Charneca→Formiga→RFP→FN (2.38 m de jog à retoma do trunk). O percurso desenhado do meio do seg1 do KML V7 (Formiga→RFP→Degolaço direto) NÃO pôde ser usado porque a ordem impressa serve Fonte Nova #4 antes de Degolaço #5 (decisão do utilizador: ordem impressa prevalece). Conector remanescente único: V4 PIMMDIRECT (reverso do L3-V1, Entrada→Assoc→PMM→ETAP) — o utilizador confirmou que a V4 não passa nas Industrial 1/2, é igual à V1 sem esse desvio; aceite como está. Também reconstruído o stop_times.txt da L3.1 que tinha ficado TRUNCADO no repo (só 39 de 485 linhas; agora 485/485 verificado por blob sha).
PENDÊNCIA 2026-11-20: INTEGRAÇÃO GTFS CONCLUÍDA (stop_ids P124-P137, shapes L3.1-V1..V13, 13 trips, 485 stop_times, feed 2026-11-20b-linha3-1, página linha-3-1-verde.html; ver KNOWLEDGE.md 2026-11-20 (7)). Flags do horário RESOLVIDAS no feed: V9 inversão 18:02/18:00 → ambas clampadas a 18:02:00; V4 sem paragens Industrial → shape PIMMDIRECT (Entrada→Assoc→PMM→ETAP); V11 sem Alto da Granja → VOLTA salta de ETAP direto ao bloco da Granja (composição composta, offsets ≤14.1 m).
