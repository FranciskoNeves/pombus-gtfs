# Pombus — site + feed GTFS (rede completa L1–L7)

Site estático (index.html) com o mapa interativo das linhas do Pombus (Pombal, Portugal), horários e exportação do feed GTFS. Feed também disponível em gtfs/ (opcionalmente, zipar os .txt para validar com o gtfs-validator). Feed completo da rede (L1, L2, L3, L3.1, L4, L4.1, L5, L6, L7) desde 29/11/2026 (feed_version 2026-11-30b-linha1): 107 viagens, 252 paragens (P01–P252), 95 shapes.

## Site (11/12/2026)

- Tab bar inferior segmented (Mapa / Horários / Planear, com icons SVG) em todas as páginas do site, servida por `tabbar.js` na raiz e injetada com uma linha `<script src="/tabbar.js" defer></script>` antes de `</body>`. Cores da marca: #ffffff (barra), #1e407f (tab ativa), #f3cf0a (texto/ícone da tab ativa).
- `horarios.html`: hub das 9 linhas com cards e as cores oficiais do `gtfs/routes.txt`.
- `planear.html`: planeador de viagem (origem, destino, dia, hora) que calcula no cliente as viagens diretas a partir dos ficheiros `gtfs/*.txt`, inspirado em https://planearviagem.metromondego.pt. Params URL: `?de=P01&para=P03&dia=2026-12-11&hora=08:00`.
- `sitemap.xml` com 265 URLs (lastmod 2026-12-11).

## Estado (14/11/2026)
- 54 paragens com coordenadas reais fornecidas pelo utilizador.
- 10 viagens oficiais (07:10–18:40), tempos ao minuto (HH:MM:00); paragens intermédias interpoladas por distância.
- Dois percursos na Charneca: A (via Lar Rainha Sta. Isabel) e B (via Centro Recreativo); Casarelo (ida) só nas viagens 08:10 e 15:42; Escola M. de Pombal (volta) só nas primeiras 6 viagens (07:32, 08:40, 09:22, 11:22, 12:22, 13:52); Casarelo (volta) só nas viagens 08:10, 16:45 e 18:40 (08:45, 17:07, 19:03); Estrada da Charneca (volta) em todas as viagens (2 min antes da Rot. da Cooperativa volta).
- Calendário: ano inteiro de 2026, exceto sábados, domingos e feriados (nacionais + municipal de Pombal a 11/11) — calendar.txt + calendar_dates.txt.
- shapes.txt: traçados L1-A (base), L1-A-desvio, L1-B, L1-B-desvio, L1-A-casvolt e L1-B-casvolt desenhados no mapa pelo utilizador (KML, 24-25/10/2026; L1-A redesenhado com correções a 29/10/2026, KML 1.1; L1-B-desvio redesenhado a 29/10/2026, KML 1.2; L1-A-desvio redesenhado a 29/10/2026, KML 1.3, e retoque no mesmo dia, KML 1.3 v2; L1-B redesenhado a 29/10/2026, KML 1.4; L1-B-casvolt redesenhado com correções a 29/10/2026, KML 1.6; L1-A-casvolt redesenhado com correções a 29/10/2026, KML 1.5); L1-A atribuído às viagens 07:10, 09:00, 12:00 e 13:30; L1-A-desvio (ida via Casarelo, Charneca via Lar Rainha Sta. Isabel) atribuído à viagem 15:42; L1-A-casvolt (ida normal; volta pelo Casarelo, sem passar na Escola) atribuído à viagem 16:45; L1-B (Charneca via Centro Recreativo) atribuído às viagens 11:00 e 17:42; L1-B-desvio (ida via Casarelo, Charneca via Centro Recreativo) atribuído à viagem 08:10; L1-B-casvolt (ida normal; volta pelo Casarelo, sem passar na Escola; Charneca via Centro Recreativo) atribuído à viagem 18:40; distâncias acumuladas em metros.
- mapa.html: visualizador do feed GTFS num mapa real (Leaflet + OpenStreetMap).
- Revisão L1 (30/11/2026): coluna shape_dist_traveled preenchida nas 475 linhas L1 com o scanner atual (projeção validada; piores casos: R. das Maiorcas ~22,5 m, R. do Emporão ~20,1 m e Escola M. de Pombal ~20,8 m — offsets intrínsecos dos pins); Governos 2, Rot. do Agricultor e R. do Lagar ficam com clamp (paragem anterior +0,1 m) porque a ordem oficial do percurso não segue a geografia do traçado; pin da Governos 2 aproximado da R. Miguel Torga: 39.9225926,-8.6246700 (~2-3 m do eixo da via, antes ~12 m).

### Linha 2 – Vermelha (13/11/2026)
- 15 viagens oficiais (07:00–19:10), 59 paragens: 41 novas (P55–P95) + 18 partilhadas com a L1 (P01–P04, P06, P18–P22, P24–P27, P31, P32, P52, P53). A viagem das 07:00 parte do Barrocal (Covão da Silva) e a das 08:43 parte do Souto 2; as viagens das 17:10 e 18:10 fazem uma pausa de 8 minutos no Largo do Cardal; a das 18:50 termina na Fonte Nova e a das 19:10 termina no Covão da Silva.
- shapes L2-V1 a L2-V15: V1, V2 e V3 desenhados no My Maps (V3 com o desvio Fonte Nova → Souto 2 → R. Narciso); V4–V15 compostos por blocos das shapes desenhadas; distâncias acumuladas em metros.
- stop_times.txt: coluna shape_dist_traveled preenchida para todas as 577 linhas L2 (projeção das paragens no traçado, validada — pior caso 34,9 m na Rot. do Bombeiro volta); as linhas L1 passaram a ter o campo preenchido a 30/11/2026 (ver nota em baixo).
- linha-2-vermelha.html: página estática com o horário completo (59 paragens × 15 viagens), gerada das tabelas de horários; sitemap.xml atualizado.
- routes.txt: L2,POMBUS,2,"Linha 2 - Vermelha",3,E30613,FFFFFF (cor E30613 provisória; substituir quando houver cor oficial).

### Linha 3 – Verde (14/11/2026)
- 17 viagens oficiais (07:00–19:20), 43 paragens: 28 novas (P96–P123, cadeia do Escoural, Granja/Alto da Granja, PIMM e Expocentro, coords do KML My Maps) + 15 partilhadas com a L1/L2 (P01–P04, P06, P27, P31, P32, P52, P75, P76, P83, P84, P94, P95). A viagem das 07:00 parte do PIMM (Parque de Máquinas Municipais) e as das 19:00 e 19:20 terminam no PIMM (ETAP); as das 08:10, 13:04, 13:55, 16:10, 17:20 e 18:10 partem da Escola M. de Pombal; a das 08:25 passa duas vezes no Souto 1 (08:28/08:42, sobe direta à Granja e ao PIMM); nas partidas da Escola, o Hospital é servido depois do Mercado (ordem oficial do horário impresso).
- shapes L3-V1 a L3-V17: compostos por blocos das shapes L2 desenhadas (Cardal→Escola, Souto, Fonte Nova, cauda do Degolaço) + conetores retos pin-a-pin nas zonas sem desenho (cadeia do Escoural, loop do PIMM, Souto 1↔Granja direta, Souto 2→Degolaço); distâncias acumuladas em metros; todas as paragens a ≤25,2 m do traçado (pior caso: Escola M. de Pombal, pin dentro do recinto).
- stop_times.txt: coluna shape_dist_traveled preenchida para as 582 linhas L3 (projeção validada; 6 avisos de ordem Hospital/Mercado nas partidas da Escola resolvidos por ordem oficial confirmada).
- linha-3-verde.html: página estática com o horário completo (43 paragens × 17 viagens); sitemap.xml atualizado.
- routes.txt: L3,POMBUS,3,"Linha 3 - Verde",3,009639,FFFFFF (cor 009639 provisória; substituir quando houver cor oficial).

### Linhas 3.1, 4 e 4.1 (nov/2026)
- L3.1 – Verde (Via Aldeia dos Redondos), L4 – Amarela e L4.1 – Amarela (Via Valdeira) integradas em novembro de 2026 (feeds 2026-11-19 a 2026-11-25c); páginas estáticas linha-3-1-verde.html, linha-4-amarela.html e linha-4-1-amarela.html.

### Linha 5 – Laranja (29/11/2026)
- 9 viagens oficiais (07:04–18:36), 53 paragens: 38 novas (P215–P252, coords dos pins My Maps) + 15 partilhadas (P01–P04, P06, P21, P22, P24, P25, P54, P138–P142, P144). Caudas variáveis: as viagens das 08:05 e 14:00 fazem pausa no Largo do Cardal + circuito pelo Centro Hospitalar S. Francisco; a das 16:45 faz o circuito sem pausa; as das 11:45 e 12:52 fazem pausa na Escola M. de Pombal; a das 17:45 serve as Covas da Cumieira; as das 09:05 e 18:36 têm caudas curtas.
- shapes L5-V1 a L5-V9 compostas dos desenhos My Maps (Linha 5.1, 5.2, 5.2.2, 5.8) + fatias de shapes publicadas (cauda da V3 = TAIL4 reverso); conector Escola M. de Pombal → Centro Hospitalar S. Francisco desenhado no My Maps (30/11/2026, 821,8 m) e integrado na L5-V5 (viagens 12:52 e 16:45), substituindo o reto provisório de 155,3 m e eliminando a meia-volta no CHSF (o percurso passa pelo pin a caminho dos Bombeiros); stop_times com 502 linhas, tempos oficiais intocados e reinterpolação por distância nos troços com espaçamento igual (102 células ±1 min face ao horário impresso).
- linha-5-laranja.html: página estática com o horário completo (53 paragens × 9 viagens); sitemap.xml atualizado.
- routes.txt: L5,POMBUS,5,"Linha 5 - Laranja",3,EC7D30,FFFFFF (cor oficial, extraída do horário da Câmara).

### Linha 6 – Lilás (29/11/2026)
- 12 viagens oficiais (06:45–19:05), 37 paragens: 14 novas (P169–P182, Leais, Águas Férreas, Ranha de Baixo, Travasso, Mancos, R. da Terrinha, IC2) + 23 partilhadas. Arco oeste/norte percorrido nos dois sentidos conforme a viagem (Cooperativa→Leais→Águas Férreas→Ranha de Baixo↔Charneca→Fonte Nova); as escolares das 16:30 e 17:30 prolongam-se pelo Mercado, Hospital, Rot. do Bombeiro e Escola M. de Pombal; a das 16:25 é uma corrida curta da Escola M. de Pombal ao Largo do Cardal.
- shapes L6-V1/V2/V6/V7/V8/V9/V12 dos desenhos My Maps (Linha 6.1, 6.6, 6.12) + composições por fatias; excursão real do IC2 mantida verbatim; vaivém artefacto da Ranha cortado; loop Fonte Nova composto com o corredor publicado (L3-V2).
- linha-6-lilas.html: página estática com o horário completo (37 paragens × 12 viagens); sitemap.xml atualizado.
- routes.txt: L6,POMBUS,6,"Linha 6 - Lilás",3,D6BFF7,000000 (cor oficial, extraída do horário da Câmara; texto preto por contraste).

### Linha 7 – Cinza (29/11/2026)
- 10 viagens oficiais (07:00–18:50), 58 paragens: 32 novas (P183–P214, coords dos pins My Maps) + 26 partilhadas. Cinturão norte: Expocentro, EGEO (BCA), Pinheirinho, Cavadinha, Estrada de Soure, Roussa de Cima, vaivém do Covão dos Mendes e Mendes (Capela), R. do Pinheiro Manso, Alto dos Crespos, Roussa, Cotrofe, Granja; regresso pelo Souto, Estrada do Degolaço, Fonte Nova, Escola Gualdim Pais e Rot. da Cooperativa até ao Largo do Cardal. A viagem das 07:00 parte do Expocentro e termina na Escola M. de Pombal; a das 16:25 termina também na Escola; a das 18:50 termina na Granja.
- shapes L7-V1 a L7-V10 compostas do desenho My Maps «Linha 7» + blocos publicados (L2/L3/L3.1); excursão artefacto do Directions na saída do Souto cortada (impossível nos tempos oficiais).
- linha-7-cinza.html: página estática com o horário completo (58 paragens × 10 viagens); sitemap.xml atualizado.
- routes.txt: L7,POMBUS,7,"Linha 7 - Cinza",3,A6A6A6,000000 (cor oficial, extraída do horário da Câmara; texto preto por contraste).

## Como testar
1. Abrir index.html no browser (funciona offline, sem servidor).
2. Validar o feed: zipar o conteúdo de gtfs/ e enviar a gtfs-validator.mobilitydata.org.

## Visualizar no mapa (mapa.html)
- Mostra o feed GTFS lido diretamente da pasta gtfs/: traçado da viagem selecionada, paragens com horários de passagem (popup com todas as viagens que servem cada paragem), camada com todos os traçados e todas as paragens, horário da viagem.
- Seletor de linhas: lista as 9 linhas da rede Pombus (L1, L2, L3, L3.1, L4, L4.1, L5, L6, L7); todas têm dados no feed desde 29/11/2026. Ao mudar de linha, o seletor de viagens, o traçado, as paragens, os horários e a cor da linha passam a mostrar apenas essa linha; os popups das paragens identificam a linha e o padrão de cada passagem (ex.: 1·A).
- Otimizado para telemóvel: alvos de toque maiores em ecrãs de toque (linhas do horário, seletores, opções de camadas), a linha do horário tocada fica destacada, área de notch respeitada em iPhone (safe-area) e tiles nítidos em ecrãs retina (detectRetina).
- Janela «Sobre este projeto»: apresentação do projeto, nota de que não tem ligação oficial com a Câmara Municipal de Pombal, e email de contacto para sugestões (fneves_dev@proton.me) com assunto pré-preenchido.
- SEO (2026-11-07): title/description/canonical/OG + JSON-LD no mapa.html, parágrafo de introdução indexável; linha-1-azul.html = página estática com o horário completo da Linha 1 (gerada dos gtfs/*.txt; quadro 54 paragens × 10 viagens) ligada ao mapa; robots.txt e sitemap.xml apontam a https://pombus.pt/.
- Requer um servidor local (o browser bloqueia a leitura de ficheiros em file://):
  1. Na raiz do repositório: `python3 -m http.server 8000`
  2. Abrir http://localhost:8000/mapa.html (requer internet para os tiles do mapa). Tiles: OSM Deutschland (tile.openstreetmap.de — dados OpenStreetMap servidos pelo servidor comunitário alemão, gratuito, sem chave; ao contrário do tile.openstreetmap.org, que bloqueia com imagens «Access blocked», e da CARTO, que passou a exigir API key). Leaflet em si é livre e não requer chave nenhuma; só o fundo de mapa vem de um servidor de tiles terceiro.
- Alternativa sem servidor: abrir mapa.html e, no diálogo que aparece, selecionar manualmente os 9 ficheiros .txt da pasta gtfs/.
- Nota (dados, sem efeito no UI): três paragens da L1 ficam com shape_dist_traveled de clamp (paragem anterior +0,1 m) porque a ordem oficial do percurso não segue a geografia do traçado desenhado — não é um erro do visualizador: a ordem oficial é Governos 1 → 2, mas o traçado passa primeiro na rua de Governos 2; a Rot. do Agricultor é servida depois de a shape já ter passado o pin; e o R. do Lagar é servido no vaivém da R. das Maiorcas. O pin da Governos 2 foi aproximado da R. Miguel Torga a 30/11/2026 (39.9225926,-8.6246700, ~2-3 m do eixo da via, antes ~12 m): as distâncias de projeção reais são ~2,5 m (viagens L1-A) e ~1,9 m (restantes). O validador GTFS não acusa nenhuma paragem como longe do traçado.

## Monetização (donativos + AdSense)
Ambas as opções estão implementadas no mapa.html e desativadas por predefinição — nada carrega e nada aparece enquanto os valores não estiverem preenchidos no topo do script (secção «MONETIZAÇÃO»).
- Donativos: cria uma conta num serviço de apoio (Buy Me a Coffee, Ko-fi ou PayPal.me) e cola o teu link em DONATE_URL. O botão «Apoiar este projeto» passa a aparecer no fundo da barra lateral; o texto edita-se em DONATE_LABEL.
- Google AdSense: requer o site publicado num domínio público (não funciona em file:// nem em localhost) e uma conta AdSense aprovada. Depois da aprovação, cria um bloco de anúncios Display no painel e cola o ID do publisher (ca-pub-…) em ADSENSE_CLIENT e o ID do bloco em ADSENSE_SLOT. O bloco de anúncios passa a aparecer no fundo da barra lateral.
- Nota: «Pombus» é um serviço/marca da Câmara Municipal de Pombal. Antes de ativar publicidade, o ideal é acordar o projeto com a Câmara (patrocínio/parceria em vez de anúncios genéricos).

## Próximos passos
- Site publicado em https://pombus.pt/ (alojamento estático; o redeploy é automático, feito por cron job no cPanel).
- Submeter o sitemap (https://pombus.pt/sitemap.xml) no Google Search Console e pedir indexação de / e de todas as páginas linha-X.html.
- Validar o feed opcionalmente (gtfs-validator: zipar o conteúdo de gtfs/). O feed não será submetido ao Google Maps.
- Cores oficiais aplicadas (30/11/2026), extraídas dos horários da Câmara: L5 #EC7D30, L6 #D6BFF7, L7 #A6A6A6 (medidas dos círculos dos PDF; margem de erro JPEG ±2-3 por canal).
