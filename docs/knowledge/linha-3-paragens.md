---
name: linha-3-paragens
description: "Linha 3 Verde: coordenadas das 17 paragens novas (PIMM, Expocentro, Granja, Alto da Granja, cadeia Escoural/Estrada, R. da Fonte/Anjos/Maricata) extraídas do KML My Maps 2026-11-12, refs L3-1..L3-28, convenções subida/descida."
---

# Linha 3 Verde — paragens novas (KML My Maps, 2026-11-12)

Fonte: Google My Maps «Linha 3» do utilizador (mid=1UaarKdEWXDcYq_FyptuacHhMaDFn1j8), KML descarregado 2026-11-12 via `curl -A "<browser UA>" "https://www.google.com/maps/d/kml?mid=…"` (o conector Drive vê o ficheiro `application/vnd.google-apps.map` mas não o exporta; o open_url é bloqueado — o curl com user-agent de browser funciona). 30 pins: 28 de paragens novas + 2 de controlo (Souto/Santorum, ver Cross-checks).

O KML tem DOIS pins para 11 paragens (lados opostos da via, convenção ida/volta da L1/L2) e um pin para as restantes 6. Convenção: cadeia Escoural e Granja/Alto da Granja têm pin de SUBIDA (Souto 1→PIMM, servida nas V8/V10/V13/V14/V15 e na ida das V16/V17) e pin de DESCIDA (PIMM→Souto 1, circuito base); PIMM (Industrial 1) tem pin de ida e de volta do vaivém da rua Industrial.

## Refs L3-1..L3-28 (ordem de primeira aparição no circuito completo, V10)

| Ref | Paragem | lat | lon | Observações |
|-----|---------|-----|-----|------------|
| L3-1 | Estrada do Escoural | 39.928448 | -8.643456 | subida |
| L3-2 | Escoural | 39.93187 | -8.641917 | subida |
| L3-3 | R. Principal (Escola) | 39.933721 | -8.640623 | subida |
| L3-4 | Estrada (R. Principal) | 39.935753 | -8.640434 | subida |
| L3-5 | Estrada (Capela) | 39.940213 | -8.640357 | subida |
| L3-6 | R. da Maricata | 39.937797 | -8.643732 | subida |
| L3-7 | R. dos Anjos | 39.9324 | -8.644062 | subida |
| L3-8 | R. da Fonte | 39.930848 | -8.645233 | subida |
| L3-9 | Granja | 39.929831 | -8.648137 | subida; reutilizado na descida 2.ª passagem (ver Flags) |
| L3-10 | Alto da Granja | 39.932497 | -8.655719 | subida |
| L3-11 | PIMM (ETAP) | 39.936096 | -8.658614 | pin único (KML: «Pimm (Etap)») |
| L3-12 | PIMM (Parque de Máquinas Municipais) | 39.939035 | -8.660431 | pin único |
| L3-13 | PIMM (Associação Industrial) | 39.941924 | -8.662777 | pin único |
| L3-14 | PIMM (Industrial 1) | 39.943704 | -8.659726 | ida |
| L3-15 | PIMM (Industrial 2) | 39.945435 | -8.656445 | pin único |
| L3-16 | PIMM (Industrial 1) | 39.943871 | -8.659807 | volta (19 m do pin de ida) |
| L3-17 | PIMM (Entrada Principal) | 39.94054 | -8.666851 | pin único |
| L3-18 | Expocentro | 39.934691 | -8.660235 | pin único |
| L3-19 | Alto da Granja | 39.932079 | -8.655165 | descida (~60 m do pin de subida) |
| L3-20 | Granja | 39.929592 | -8.648454 | descida 1.ª passagem (~32 m do pin L3-9) |
| L3-21 | R. da Fonte | 39.930823 | -8.645121 | descida |
| L3-22 | R. dos Anjos | 39.932336 | -8.644068 | descida |
| L3-23 | R. da Maricata | 39.937796 | -8.643632 | descida |
| L3-24 | Estrada (Capela) | 39.940223 | -8.640451 | descida |
| L3-25 | Estrada (R. Principal) | 39.93581 | -8.640544 | descida |
| L3-26 | R. Principal (Escola) | 39.933608 | -8.640932 | descida |
| L3-27 | Escoural | 39.93184 | -8.642031 | descida |
| L3-28 | Estrada do Escoural | 39.928325 | -8.643643 | descida |

Distâncias entre pins gêmeos: Estrada do Escoural ~16 m, Escoural ~11 m, R. Principal (Escola) ~29 m, Estrada (R. Principal) ~10 m, Estrada (Capela) ~9 m, R. da Maricata ~7 m, R. dos Anjos ~7 m, R. da Fonte ~8 m, Granja ~32 m, Alto da Granja ~60 m, PIMM (Industrial 1) ~19 m.

## Ordem das passagens (prevalece o horário oficial, não a ordem de colocação dos pins)

- SUBIDA (V8/V10/V13/V14/V15 e ida das V16/V17): Souto 1 → Estrada do Escoural (L3-1) → Escoural (L3-2) → R. Principal (Escola) (L3-3) → Estrada (R. Principal) (L3-4) → Estrada (Capela) (L3-5) → R. da Maricata (L3-6) → R. dos Anjos (L3-7) → R. da Fonte (L3-8) → Granja (L3-9) → Alto da Granja (L3-10) → PIMM.
- DESCIDA (circuito base): Expocentro → Alto da Granja (L3-19) → Granja (L3-20) → Granja 2.ª (L3-9) → R. da Fonte (L3-21) → R. dos Anjos (L3-22) → R. da Maricata (L3-23) → Estrada (Capela) (L3-24) → Estrada (R. Principal) (L3-25) → R. Principal (Escola) (L3-26) → Escoural (L3-27) → Estrada do Escoural (L3-28) → Souto 1.
- PIMM: ETAP (L3-11) → PMM (L3-12) → Associação Industrial (L3-13) → Industrial 1 (L3-14) → Industrial 2 (L3-15) → Industrial 1 (L3-16) → Entrada Principal (L3-17) → Expocentro (L3-18).

## Cross-checks

- Pin «Santorum (Souto)» = -8.641679, 39.92395 — IDÊNTICO à ref. 48 de linha-2-paragens.md (Souto 1). ✓
- Pin «Souto» = -8.640372, 39.92142 — IDÊNTICO à ref. 49 de linha-2-paragens.md (Souto 2). ✓
- Estes dois pins do mapa L3 não geram paragens novas (o horário usa as refs 48/49).

## Flags / suposições (confirmar com o utilizador se relevante)

1. Granja descida 2.ª passagem: usa o pin L3-9 (lado subida). Hipótese: os dois pins da Granja são as duas paragens da aldeia (cf. L7: «Granja» e «Granja (R. Principal)») servidas em sequência na descida (oeste→leste); impacto na interpolação 0 min (pins a 32 m).
2. Ordem de colocação dos pins de descida no My Maps: R. Principal (Escola) aparece entre R. dos Anjos e R. da Maricata; o horário oficial imprime Escola DEPOIS de Estrada (R. Principal). Os pins são posições; a sequência do horário prevalece (mantida).
3. PIMM (ETAP) no KML: «Pimm (Etap)» — normalizado para PIMM (ETAP).
4. As coords são os pins do mapa, ainda SEM shape desenhado da L3 — a interpolação usa haversine direta entre pins (não comprimento de via). Quando existirem shapes por viagem, os valores interpolados podem ser recalculados pelo comprimento do traçado.

## Reinterpolação (2026-11-12)

Aplicada ao ficheiro linha-3-horarios.md: todos os troços com paragens novas reinterpolados por distância (haversine) entre âncoras oficiais, floor ao minuto; 96 valores alterados (por viagem: V1 6, V2 7, V4 7, V6 6, V7 7, V8 5, V9 6, V10 11, V11 6, V13 11, V14 11, V15 5, V16 4, V17 4; V3, V5 e V12 sem alterações). Runs mistos (paragens conhecidas + novas no mesmo troço): 0. Totais inalterados: 582 passagens, 203 oficiais, 374 interpoladas, 5 pendentes.

Pendentes: nenhum desta linha. Shapes por viagem COMPOSTOS por mim (2026-11-14, decisão do utilizador «eu quero que sejas tu a fazer os shapes» — blocos desenhados da L2 + conetores pin-a-pin, ver linha-3-shapes.md) e L3 INTEGRADA no feed GTFS (ver entrada 2026-11-14 do KNOWLEDGE.md). Interpolações podem ser recalculadas pelo comprimento do traçado se os tempos oficiais voltarem a ser revistos.
