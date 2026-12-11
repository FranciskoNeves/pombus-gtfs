# Pombus - contexto do projeto

Este ficheiro é o ponto de entrada para qualquer agente de código (Vibe Code, CLI, VS Code) que trabalhe no repositório `FranciskoNeves/pombus-gtfs`. A pasta `docs/knowledge/` contém o registo histórico completo do projeto, migrado do Knowledge do Vibe Work.

## O que é

- **Pombus**: rede municipal de autocarros da Câmara Municipal de Pombal, Portugal (fuso Europe/Lisbon).
- **Repositório**: `FranciskoNeves/pombus-gtfs`, branch `main`. Contém o feed GTFS (`gtfs/*.txt`), o site estático (`index.html`, `mapa.html`, `linha-*.html`, `horarios.html`, `planear.html`, `paragens.html`, `paragem/P01-P252.html`, `tabbar.js`, `sitemap.xml`); desde 11/12/2026 todas as páginas incluem `tabbar.js` (tab bar inferior segmented: Mapa/Horários/Planear) e ferramentas (`gtfs-tools/`).
- **Site em produção**: https://pombus.pt (GitHub repo → cron job no cPanel publica automaticamente, ~4-7 min após push).
- **DECISÃO (2026-11-30)**: o feed NÃO será submetido ao Google Maps. Serve o repo e o site pombus.pt.
- **Rede**: 9 linhas (L1 Azul, L2 Vermelha, L3 Verde, L3.1 Verde Via Aldeia dos Redondos, L4, L4.1 Amarela Via Valdeira, L5 Laranja, L6 Lilás, L7 Cinza), 252 paragens (P01-P252), 107 trips. Horário escolar válido aproximadamente de meados de setembro a meados de junho.
- Fonte oficial dos horários: https://www.cm-pombal.pt/servicos/pombus (o site bloqueia acesso automatizado aos PDFs).

## Estado atual (2026-12-11)

- Feed GTFS com a rede completa (L1-L7) publicado; revisão L1 (shape_dist_traveled) feita e publicada.
- Site: 252 páginas de paragem + hub `paragens.html` + 9 páginas de linha + mapa com popups + tab bar inferior segmented (Mapa/Horários/Planear via `tabbar.js`) + `horarios.html` (hub de linhas) + `planear.html` (planeador de viagem origem/destino/dia/hora, inspirado em planearviagem.metromondego.pt) + sitemap (265 URLs), tudo em produção e verificado byte-exato (HEAD d357b40, blobs size original+41 conferidos).
- SEO: Google Search Console verificado, sitemap submetido; IndexNow implementado (chave `f5766183b31e52799ac83dbca40c5995`, ficheiro na raiz do repo; ping inicial e pós-deploy das 263 URLs feito com HTTP 200).
- Pendências: eventual Bing Webmaster Tools (import 1-clique do GSC); adicionar as linhas em falta à medida que houver dados (L2 Vermelha em primeiro, depois as restantes, uma de cada vez); prioridade acordada = site primeiro, linhas novas só depois.

## Regras de deploy

1. Pushes que tocam `gtfs/shapes.txt` via `transport/chunk_*` são feitos em lotes com `[skip ci]` e o último push (com `gtfs/*.txt` + `gtfs-tools/decode_shapes.py` + README) dispara o CI uma única vez com estado completo. O workflow só corre nos paths `gtfs/**` e `gtfs-tools/**` (ficheiros de site e `transport/` não disparam CI).
2. O redeploy do pombus.pt é automático (cron cPanel). Não é pendência do utilizador.
3. Após cada push que altere páginas do site (index/mapa, linha-X.html, paragens, sitemap), repetir o ping IndexNow: POST JSON a `https://api.indexnow.org/indexnow` com `host`, `key` (acima), `keyLocation https://pombus.pt/f5766183b31e52799ac83dbca40c5995.txt` e `urlList` das páginas alteradas. Códigos 200/202 = ok.

## Convenções técnicas (validadas)

- **Encoder de shapes** (o encoder espelha o decoder `gtfs-tools/decode_shapes.py`): `dd = disE − PREV_SEQ`; directive `|D<latD><lonD>` quando o número de decimais ≠ 5/5; lat/lon ×1e5 com ROUND_HALF_UP; dist ×10. O shapes.txt publicado apara zeros à direita. Round-trip byte-exato obrigatório antes do push.
- **Verificação pós-push obrigatória**: verificar `sha` + `size` de TODOS os blobs enviados (atenção: a API contents?ref=main serve resultado em cache após push recente; usar cache-buster ou o campo size do JSON).
- **Ficheiros grandes**: ler por páginas (offset/limit até `was_truncated=false`), concatenar e confirmar o tamanho esperado ANTES do push. Chunks ≤60 000 B são seguros. Nunca confiar numa leitura única de ficheiros >57 KB.
- **Clamps**: `shape_dist_traveled` monotónica; empates resolvidos com clamp +0,1; primeira paragem = 0,0; paragens fora da shape aceites até ~30 m se intrínsecas (documentadas); fallback argmin global se a projeção der >40 m.
- **Pins vs waypoints**: pins de My Maps cujo nome não aparece no horário são waypoints, NÃO paragens (vários precedentes: Fonte Nova, CR, Emporão, Travasso Entronc.).
- **Tempos**: os tempos impressos oficiais são byte-verbatim, nunca arredondar; interpolações refeitas por distância; quirks de velocidade documentados ficam byte-verbatim.

## Documentação de referência

- `docs/knowledge/KNOWLEDGE.md` - registo cronológico completo (decisões, rondas de análise KML, commits, blobs, lições). Ler primeiro a secção do topo (mais recente).
- `docs/knowledge/linha-*-paragens.md` e `linha-*-horarios.md` - transcrições dos horários oficiais e mapeamento paragem↔pin↔coordenadas, linha a linha.
- `docs/knowledge/linha-*-shapes.md` - shapes de referência. NOTA: `linha-2-shapes.md` está dividido em 3 partes (`linha-2-shapes.part-1de3.md` a `part-3de3.md`, divisão byte-exata); `cat` das 3 por ordem reconstrói o ficheiro original. Os KMZ originais não estão no repo (binários); os KML equivalentes cobrem todos os desenhos.
- `docs/knowledge/kml/` - arquivo dos desenhos My Maps (KML) que originaram as shapes.

## Ferramentas

- `gtfs-tools/decode_shapes.py` - decoder das shapes (o expect sha muda sempre que o shapes.txt muda).
- Geradores de site históricos viviam em pastas de trabalho efémeras, não no repo; se for preciso regenerar páginas, recriar a partir dos dados do repo + `docs/knowledge/`.
