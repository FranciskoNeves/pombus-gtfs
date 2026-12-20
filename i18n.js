/* Pombus — alternância de idioma PT-PT <-> EN no browser (i18n.js).
   O português de Portugal é o idioma original e por omissão de todas as
   páginas; o inglês é aplicado no cliente com dicionário exato + regras por
   padrão, sem duplicar páginas nem mudar URLs (SEO/metas ficam em PT).
   A escolha do visitante fica em localStorage ("pombus-lang").
   Carregado pelas páginas como /i18n.js?v=20261215f . */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : this;
  if (root.__pombusI18n) return;

  var LS = 'pombus-lang';
  var ATTRS = ['title', 'aria-label', 'placeholder'];

  var COLORS = { 'Azul': 'Blue', 'Vermelha': 'Red', 'Verde': 'Green', 'Amarela': 'Yellow', 'Laranja': 'Orange', 'Lilás': 'Lilac', 'Cinza': 'Grey' };
  var RCOLORS = { 'Blue': 'Azul', 'Red': 'Vermelha', 'Green': 'Verde', 'Yellow': 'Amarela', 'Orange': 'Laranja', 'Lilac': 'Lilás', 'Grey': 'Cinza' };
  var DAYS = { 'domingo': 'Sunday', 'segunda-feira': 'Monday', 'terça-feira': 'Tuesday', 'quarta-feira': 'Wednesday', 'quinta-feira': 'Thursday', 'sexta-feira': 'Friday', 'sábado': 'Saturday' };
  var RDAYS = {}; Object.keys(DAYS).forEach(function (k) { RDAYS[DAYS[k]] = k; });
  var CRE = 'Azul|Vermelha|Verde|Amarela|Laranja|Lilás|Cinza';
  var ECRE = 'Blue|Red|Green|Yellow|Orange|Lilac|Grey';
  var DRE = 'domingo|segunda-feira|terça-feira|quarta-feira|quinta-feira|sexta-feira|sábado';
  var EDRE = 'Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday';

  var RE_LFULL_PT = new RegExp('^(· ?| · )?Linha (\\d+(?:\\.\\d+)?) – (' + CRE + ')( \\(Via ([^)]+)\\))?( \\(Brevemente\\))?$');
  var RE_LFULL_EN = new RegExp('^(· ?| · )?Line (\\d+(?:\\.\\d+)?) – (' + ECRE + ')( \\((?:via|Via) ([^)]+)\\))?( \\(Coming soon\\))?$');
  var RE_LIN_PT = new RegExp('^Linha (\\d+(?:\\.\\d+)?) (' + CRE + ')( \\(Via ([^)]+)\\))?$');
  var RE_LIN_EN = new RegExp('^Line (\\d+(?:\\.\\d+)?) (' + ECRE + ')( \\((?:via|Via) ([^)]+)\\))?$');
  var RE_H1_PT = new RegExp('^Linha (\\d+(?:\\.\\d+)?) – (' + CRE + ')( \\(Via ([^)]+)\\))?: horários$');
  var RE_H1_EN = new RegExp('^Line (\\d+(?:\\.\\d+)?) – (' + ECRE + ')( \\((?:via|Via) ([^)]+)\\))?: timetables$');
  var RE_DAY_PT = new RegExp('^(.+) \\((amanhã|' + DRE + ')\\)$');
  var RE_DAY_EN = new RegExp('^(.+) \\((tomorrow|' + EDRE + ')\\)$');
  var RE_SUM_PT = new RegExp('^((?:Hoje já não há partidas|Hoje não há serviço \\(fim de semana ou feriado\\))\\.) Próxima partida: linha (\\S+) (amanhã|' + DRE + ') às (\\d{1,2}:\\d{2})\\.$');
  var RE_SUM_EN = new RegExp('^((?:No more departures today|No service today \\(weekend or public holiday\\))\\.) Next departure: line (\\S+) (tomorrow|' + EDRE + ') at (\\d{1,2}:\\d{2})\\.$');

  function dayPt2En(s) { return s === 'amanhã' ? 'tomorrow' : (DAYS[s] || s); }
  function dayEn2Pt(s) { return s === 'tomorrow' ? 'amanhã' : (RDAYS[s] || s); }
  function lineFullPt(s) { var m = s.match(RE_LFULL_PT); if (!m) return null; return (m[1] || '') + 'Line ' + m[2] + ' – ' + COLORS[m[3]] + (m[5] ? ' (via ' + m[5] + ')' : '') + (m[6] ? ' (Coming soon)' : ''); }
  function lineInnerPt(s) { var m = s.match(RE_LIN_PT); if (!m) return null; return 'Line ' + m[1] + ' ' + COLORS[m[2]] + (m[4] ? ' (via ' + m[4] + ')' : ''); }
  function lineFullEn(s) { var m = s.match(RE_LFULL_EN); if (!m) return null; return (m[1] || '') + 'Linha ' + m[2] + ' – ' + RCOLORS[m[3]] + (m[5] ? ' (Via ' + m[5] + ')' : '') + (m[6] ? ' (Brevemente)' : ''); }
  function lineInnerEn(s) { var m = s.match(RE_LIN_EN); if (!m) return null; return 'Linha ' + m[1] + ' ' + RCOLORS[m[2]] + (m[4] ? ' (Via ' + m[4] + ')' : ''); }
  function fmtPt2En(s) {
    if (s === 'agora') return 'now';
    var m = s.match(/^em (\d+) min$/); if (m) return 'in ' + m[1] + ' min';
    m = s.match(/^em (\d+) h(?: (\d+) min)?$/); if (m) return 'in ' + m[1] + ' h' + (m[2] ? ' ' + m[2] + ' min' : '');
    return s;
  }
  function fmtEn2Pt(s) {
    if (s === 'now') return 'agora';
    var m = s.match(/^in (\d+) min$/); if (m) return 'em ' + m[1] + ' min';
    m = s.match(/^in (\d+) h(?: (\d+) min)?$/); if (m) return 'em ' + m[1] + ' h' + (m[2] ? ' ' + m[2] + ' min' : '');
    return s;
  }
  function countsPt2En(s) {
    var m = s.match(/^(\d+) (viagem|viagens) \((\d+) (direta|diretas), (\d+) (com troca|com trocas)\)$/);
    if (m) return m[1] + ' trips (' + m[3] + ' direct, ' + m[5] + ' with a change)';
    m = s.match(/^(\d+) (viagem|viagens) (direta|diretas)$/);
    if (m) return m[1] + ' direct trip' + (m[1] === '1' ? '' : 's');
    m = s.match(/^(\d+) (viagem|viagens) (com troca|com trocas)$/);
    if (m) return m[1] + ' trip' + (m[1] === '1' ? '' : 's') + ' with a change';
    return s;
  }
  function countsEn2Pt(s) {
    var m = s.match(/^(\d+) trips \((\d+) direct, (\d+) with a change\)$/);
    if (m) return m[1] + ' viagens (' + m[2] + (m[2] === '1' ? ' direta' : ' diretas') + ', ' + m[3] + (m[3] === '1' ? ' com troca' : ' com trocas') + ')';
    m = s.match(/^(\d+) direct trips?$/); if (m) return m[1] + (m[1] === '1' ? ' viagem direta' : ' viagens diretas');
    m = s.match(/^(\d+) trips? with a change$/); if (m) return m[1] + (m[1] === '1' ? ' viagem com troca' : ' viagens com troca');
    return s;
  }
  function resSubPt2En(s) {
    var m = s.match(/^(Dias úteis \(segunda a sexta\))(, a partir das (\d{2}:\d{2})|, a partir de agora| \(hoje não há serviço — a mostrar um dia útil completo\))? · (.*)$/);
    if (!m) return null;
    var head = 'Weekdays (Monday to Friday)';
    if (m[3]) head += ', from ' + m[3];
    else if (m[2] === ', a partir de agora') head += ', from now';
    else if (m[2]) head += ' (no service today — showing a full weekday)';
    var tail = countsPt2En(m[4]);
    if (tail === m[4]) return null;
    return head + ' · ' + tail;
  }
  function resSubEn2Pt(s) {
    var m = s.match(/^(Weekdays \(Monday to Friday\))(, from (\d{2}:\d{2})|, from now| \(no service today — showing a full weekday\))? · (.*)$/);
    if (!m) return null;
    var head = 'Dias úteis (segunda a sexta)';
    if (m[3]) head += ', a partir das ' + m[3];
    else if (m[2] === ', from now') head += ', a partir de agora';
    else if (m[2]) head += ' (hoje não há serviço — a mostrar um dia útil completo)';
    var tail = countsEn2Pt(m[4]);
    if (tail === m[4]) return null;
    return head + ' · ' + tail;
  }

  var PT2EN = {
    'Mapa': 'Map', 'Horários': 'Timetables', 'Planear': 'Plan', 'Navegação principal': 'Main navigation',
    'Favoritas': 'Favourites', 'Paragens': 'Stops',
    'Pombus — página inicial': 'Pombus — home',
    'Saltar para o conteúdo': 'Skip to content', 'Saltar para o mapa': 'Skip to map', 'Saltar para os horários': 'Skip to timetables',
    'Ver no mapa interativo': 'View on the interactive map', 'Ver as linhas no mapa interativo': 'View the lines on the interactive map',
    'Ver todas as paragens': 'View all stops', 'lista de todas as paragens': 'list of all stops', 'mapa interativo': 'interactive map',
    'Pombus — Horários e Mapa do Transporte Urbano de Pombal': 'Pombus — Timetables and Map of Pombal\'s Urban Transport',
    'Mapa, traçados e horários das nove linhas do transporte urbano de Pombal.': 'Map, routes and timetables of the nine lines of Pombal\'s urban transport.',
    'Linha': 'Line', 'Viagem': 'Trip', 'Horário da viagem': 'Trip timetable', 'Sobre este projeto': 'About this project',
    'Não foi possível carregar o feed GTFS': 'Could not load the GTFS feed',
    'Esta página lê os ficheiros da pasta': 'This page reads the files in the',
    '. Abrida diretamente do disco (URL': '. Opened directly from disk (URL',
    ') o browser bloqueia a leitura. Corre um servidor local na raiz do repositório e abre': ') the browser blocks reading. Run a local server in the repository root and open',
    'Alternativa sem servidor: seleciona manualmente os 9 ficheiros': 'No-server alternative: manually select the 9',
    'da pasta': 'files in the',
    'Selecionar os ficheiros .txt do GTFS': 'Select the GTFS .txt files',
    'O Mapa Pombus é um site independente que mostra os percursos e horários da rede municipal de autocarros Pombus (Pombal) num mapa interativo. Os horários são os oficiais, publicados pela Câmara Municipal de Pombal; os percursos foram georreferenciados manualmente.': 'Mapa Pombus is an independent website showing the routes and timetables of the Pombus municipal bus network (Pombal) on an interactive map. The timetables are the official ones published by Pombal Municipal Council; the routes were georeferenced by hand.',
    'Neste momento o site mostra as nove linhas da rede: Linha 1 – Azul, Linha 2 – Vermelha, Linha 3 e Linha 3.1 – Verde, Linha 4 e Linha 4.1 – Amarela, Linha 5 – Laranja, Linha 6 – Lilás e Linha 7 – Cinza. Cada paragem tem a sua própria página com os horários de todas as linhas que a servem e as próximas partidas; consulta a': 'The site currently shows the network\'s nine lines: Linha 1 – Azul, Linha 2 – Vermelha, Linha 3 and Linha 3.1 – Verde, Linha 4 and Linha 4.1 – Amarela, Linha 5 – Laranja, Linha 6 – Lilás and Linha 7 – Cinza. Every stop has its own page with the timetables of all the lines serving it and the next departures; see the',
    'Este projeto não tem ligação oficial com a Câmara Municipal de Pombal nem com a marca Pombus.': 'This project has no official connection with Pombal Municipal Council or with the Pombus brand.',
    'Encontraste um erro, falta alguma paragem ou tens uma sugestão? Envia uma mensagem para': 'Found an error, is a stop missing, or do you have a suggestion? Send a message to',
    'Fechar': 'Close', 'Apoiar este projeto': 'Support this project',
    'Horários e próximas partidas desta paragem →': 'Timetables and next departures for this stop →',
    'Seg': 'Mon', 'Ter': 'Tue', 'Qua': 'Wed', 'Qui': 'Thu', 'Sex': 'Fri', 'Sáb': 'Sat', 'Dom': 'Sun',
    'Horários das linhas — Pombus (Pombal)': 'Line timetables — Pombus (Pombal)',
    'Nove linhas do Pombus (Pombal). Serviço em dias úteis (segunda a sexta), exceto feriados.': 'The nine lines of the Pombus network (Pombal). Service on weekdays (Monday to Friday), except public holidays.',
    'Escolhe uma linha para ver o horário completo, paragem a paragem, ou': 'Choose a line to see the full timetable, stop by stop, or',
    'planeia uma viagem': 'plan a trip', 'entre duas paragens.': 'between two stops.',
    '10 viagens · circular Largo do Cardal – Charneca': '10 trips · loop Largo do Cardal – Charneca',
    '15 viagens · Barrocal – Largo do Cardal – Fonte Nova': '15 trips · Barrocal – Largo do Cardal – Fonte Nova',
    '17 viagens · Largo do Cardal – Escola M. de Pombal – PIMM (ETAP)': '17 trips · Largo do Cardal – Escola M. de Pombal – PIMM (ETAP)',
    '13 viagens · Largo do Cardal – Escola M. de Pombal': '13 trips · Largo do Cardal – Escola M. de Pombal',
    '10 viagens · Largo do Cardal – Escola M. de Pombal': '10 trips · Largo do Cardal – Escola M. de Pombal',
    '11 viagens · Largo do Cardal – Escola M. de Pombal': '11 trips · Largo do Cardal – Escola M. de Pombal',
    '9 viagens · Largo do Cardal (circular regional)': '9 trips · Largo do Cardal (regional loop)',
    '12 viagens · Largo do Cardal e ramais': '12 trips · Largo do Cardal and branches',
    '10 viagens · Largo do Cardal – Escola M. de Pombal – Granja': '10 trips · Largo do Cardal – Escola M. de Pombal – Granja',
    'Consulta também a': 'See also the', '(cada uma com as próximas partidas), o': '(each with next departures), the', 'ou': 'or',
    'Planear viagem — Pombus (Pombal)': 'Plan a trip — Pombus (Pombal)',
    'Planear viagem': 'Plan a trip', 'Onde quer ir?': 'Where do you want to go?',
    'Horários de dias úteis apenas (segunda a sexta), exceto feriados.': 'Weekday timetables only (Monday to Friday), except public holidays.',
    'Escolhe a origem': 'Choose your origin', 'Escolhe o destino': 'Choose your destination',
    'Origem': 'Origin', 'Destino': 'Destination',
    'Sugestões de origem': 'Origin suggestions', 'Sugestões de destino': 'Destination suggestions',
    'Trocar origem e destino': 'Swap origin and destination', 'Hora de partida': 'Departure time',
    'Próximas viagens': 'Next trips',
    'Não encontras a tua paragem? Consulta a': 'Can\'t find your stop? See the',
    ', cada uma com as próximas partidas, ou o': ', each with next departures, or the',
    '. Paragens em sentidos opostos da estrada aparecem como uma só; a página indica o lado exato usado em cada viagem. Sem ligação direta, são mostradas automaticamente viagens com uma troca de linha, com o tempo de espera entre autocarros.': '. Stops on opposite sides of the road appear as one; the page shows the exact side used on each trip. Where there is no direct connection, trips with one line change are shown automatically, with the waiting time between buses.',
    'Sem paragens com esse nome.': 'No stops with that name.',
    'Origem igual ao destino': 'Origin is the same as the destination',
    'Escolhe duas paragens diferentes.': 'Choose two different stops.',
    'A carregar os horários…': 'Loading timetables…',
    'Não foi possível carregar os horários (gtfs/). Abre a página a partir de https://pombus.pt — ': 'Could not load the timetables (gtfs/). Open this page from https://pombus.pt — ',
    'Paragens e favoritas — Pombus (Pombal)': 'Stops and favourites — Pombus (Pombal)',
    'As tuas paragens': 'Your stops',
    'Pesquisar e guardar paragens': 'Search and save stops',
    'Encontra qualquer paragem da rede, vê as linhas que a servem e toca na estrela para guardar as tuas favoritas.': 'Find any stop in the network, see the lines that serve it and tap the star to save your favourites.',
    'Só favoritas': 'Favourites only',
    'A carregar as paragens…': 'Loading stops…',
    'Não foi possível carregar as paragens (gtfs/). Abre a página a partir de https://pombus.pt — ': 'Could not load the stops (gtfs/). Open this page from https://pombus.pt — ',
    'As tuas paragens guardadas, sempre à mão.': 'Your saved stops, always at hand.',
    'Ainda não tens paragens guardadas. Toca na estrela junto a uma paragem para a guardar aqui.': 'No saved stops yet. Tap the star next to a stop to save it here.',
    'Pesquisa pelo nome ou percorre a lista; toca no nome para abrir a página da paragem.': 'Search by name or browse the list; tap a name to open the stop page.',
    'Adicionar aos favoritos': 'Add to favourites',
    'Remover dos favoritos': 'Remove from favourites',
    'As favoritas ficam guardadas neste dispositivo (browser); não é preciso conta.': 'Favourites are saved on this device (browser); no account needed.',
    'Pesquisa pelo nome ou percorre a lista; toca no nome para abrir a página da paragem e na estrela para guardar as favoritas.': 'Search by name or browse the list; tap a name to open the stop page and the star to save favourites.',
    'Pesquisar paragem por nome': 'Search for a stop by name',
    'Pesquisa as paragens e seleciona as tuas favoritas.': 'Search for stops and select your favourites.',
    'Escolhe a viagem para ver o traçado no mapa e o horário de todas as paragens. Dias úteis (segunda a sexta), exceto feriados.': 'Choose a trip to see its route on the map and the timetable of every stop. Weekdays (Monday to Friday), except public holidays.',
    'Toca numa paragem para a ver no mapa.': 'Tap a stop to see it on the map.',
    'Sem viagens para esta linha.': 'No trips for this line.',
    'Mapa do traçado da viagem': 'Map of the trip route',
    'Mapa da localização da paragem': 'Map showing the stop location',
    '← Horários': '← Timetables',
    'Pesquisa pelo nome ou percorre a lista; toca numa paragem para abrir a sua página; na estrela para guardar as favoritas.': 'Search by name or browse the list; tap a stop to open its page; tap the star to save favourites.',
    'ver linha': 'view line', 'paragem origem': 'origin stop', 'paragem destino': 'destination stop',
    'Dias úteis (segunda a sexta)': 'Weekdays (Monday to Friday)',
    ', a partir de agora': ', from now',
    ' (hoje não há serviço — a mostrar um dia útil completo)': ' (no service today — showing a full weekday)',
    'Sem viagens de ': 'No trips from ', ' para ': ' to ',
    ', nem diretas nem com uma troca de linha.': ', neither direct nor with a single line change.',
    'Consulta as ': 'See the ',
    'Todas as paragens do Pombus — Pombal': 'All Pombus stops — Pombal',
    'Todas as paragens': 'All stops', 'As': 'The', '252 paragens': '252 stops',
    'da rede Pombus, o transporte urbano de Pombal. Cada paragem tem a sua página com as próximas partidas, os horários de todas as linhas que a servem e a localização.': 'of the Pombus network, Pombal\'s urban transport. Every stop has its own page with next departures, the timetables of all the lines serving it, and its location.',
    'Procurar paragem por nome': 'Search for a stop by name',
    'Ex.: hospital, cardal, escola…': 'e.g. hospital, cardal, escola…',
    'Sem resultados. Tenta outro nome.': 'No results. Try another name.',
    'Paragem': 'Stop', 'da rede Pombus, o transporte urbano de Pombal, com': 'of the Pombus network, Pombal\'s urban transport, with',
    '. Linhas que servem esta paragem:': '. Lines serving this stop:',
    'Direções no Google Maps': 'Directions on Google Maps', 'Ver no OpenStreetMap': 'View on OpenStreetMap',
    'Próximas partidas': 'Next departures', 'A calcular…': 'Calculating…',
    'Ouvir próximas partidas': 'Listen to the next departures', 'Parar leitura': 'Stop reading',
    'Partidas por ordem de hora (dias úteis)': 'Departures in time order (weekdays)',
    'Hora': 'Time', 'Destino': 'Destination', 'Quando funciona': 'When it runs',
    'O Pombus funciona de segunda a sexta-feira, exceto feriados. Os horários publicados são os do ano letivo: fora do período escolar (aprox. meados de junho a meados de setembro) o serviço pode ser diferente.': 'Pombus runs Monday to Friday, except public holidays. The published timetables are those of the school year: outside the school period (approx. mid-June to mid-September) the service may be different.',
    'Sem partidas previstas nos próximos dias.': 'No departures scheduled for the coming days.',
    'Não há partidas previstas nos próximos dias.': 'There are no scheduled departures in the coming days.',
    'Hoje já não há partidas.': 'No more departures today.',
    'Hoje não há serviço (fim de semana ou feriado).': 'No service today (weekend or public holiday).',
    'Este navegador não suporta leitura em voz alta; o resumo continua no texto da página.': 'This browser does not support read-aloud; the summary is still in the page text.',
    'agora': 'now', 'amanhã': 'tomorrow',
    'domingo': 'Sunday', 'segunda-feira': 'Monday', 'terça-feira': 'Tuesday', 'quarta-feira': 'Wednesday', 'quinta-feira': 'Thursday', 'sexta-feira': 'Friday', 'sábado': 'Saturday',
    'Quadro de horários (dias úteis)': 'Timetable (weekdays)', 'Horários completos da': 'Full timetables for the', 'do': 'of',
    'Horários oficiais publicados pela Câmara Municipal de Pombal (ano letivo 2026/2027). Este site não tem ligação oficial com a Câmara nem com a marca Pombus.': 'Official timetables published by Pombal Municipal Council (school year 2026/2027). This site is not officially connected with the Council or the Pombus brand.',
    'Horários oficiais publicados pela Câmara Municipal de Pombal (cm-pombal.pt). Página de um projeto independente, sem ligação oficial com a Câmara nem com a marca Pombus. Erros ou sugestões:': 'Official timetables published by Pombal Municipal Council (cm-pombal.pt). A page from an independent project, not officially connected with the Council or the Pombus brand. Errors or suggestions:',
    ', o transporte urbano municipal de Pombal. São 10 viagens por dia útil, com partida do': ', Pombal\'s municipal urban transport. There are 10 trips per weekday, departing from',
    'às 07:10, 08:10, 09:00, 11:00, 12:00, 13:30, 15:42, 16:45, 17:42 e 18:40.': 'at 07:10, 08:10, 09:00, 11:00, 12:00, 13:30, 15:42, 16:45, 17:42 and 18:40.',
    'O percurso é circular: sai do Largo do Cardal, passa pelo Mercado e pelo Hospital, serve os bairros dos Governos e dos Vinagres e a Escola Marquês de Pombal e desce depois à zona da Charneca (Escola Gualdim Pais, Lar Rainha Santa Isabel, Centro Recreativo da Charneca, APRAP), regressando ao Largo do Cardal.': 'The route is a loop: it leaves Largo do Cardal, passes the Mercado and the Hospital, serves the Governos and Vinagres neighbourhoods and the Escola Marquês de Pombal, then goes down to the Charneca area (Escola Gualdim Pais, Lar Rainha Santa Isabel, Centro Recreativo da Charneca, APRAP), returning to Largo do Cardal.',
    '«—» = a viagem não serve essa paragem. Na Charneca as viagens seguem dois percursos:': '«—» = the trip does not serve that stop. In the Charneca the trips follow two routes:',
    '(via R. do Lar e Lar Rainha Santa Isabel) e': '(via R. do Lar and Lar Rainha Santa Isabel) and',
    '(via Centro Recreativo). As viagens de 08:10 e 15:42 fazem o desvio pelo Casarelo à ida; a viagem de 16:45 passa no Casarelo à volta; a Escola Marquês de Pombal (volta) é servida apenas pelas primeiras seis viagens.': '(via Centro Recreativo). The 08:10 and 15:42 trips take the Casarelo detour on the outbound run; the 16:45 trip passes Casarelo on the way back; Escola Marquês de Pombal (volta) is served only by the first six trips.',
    ', o transporte urbano municipal de Pombal. São 15 viagens por dia útil, com partidas do': ', Pombal\'s municipal urban transport. There are 15 trips per weekday, departing from',
    'entre as 07:00 e as 19:10 (a viagem das 07:00 parte do Barrocal – Covão da Silva e a das 08:43 parte do Souto 2).': 'between 07:00 and 19:10 (the 07:00 trip starts at Barrocal – Covão da Silva and the 08:43 trip starts at Souto 2).',
    'O percurso é circular: sai do Largo do Cardal, passa pelo Mercado e pelo Hospital, serve a Avenida (Cercipom), os Caseirinhos, o Largo da Feira e o Barrocal (até ao Covão da Silva), desce por Belém e pelo Canto, passa por S. Cristovão, pela R. da Lameira, pelo Barco e pelo posto da GNR, e regressa ao Cardal. Segue depois para a Cooperativa, a Zona Industrial da Formiga e o Santorum, o Souto, a R. Narciso, o Centro e S. Francisco, o Casal Fernão João, a Estrada do Degolaço e a Charneca (Escola Gualdim Pais e Escadaria), voltando à Cooperativa e terminando no Largo do Cardal.': 'The route is a loop: it leaves Largo do Cardal, passes the Mercado and the Hospital, serves Avenida (Cercipom), the Caseirinhos, Largo da Feira and Barrocal (as far as Covão da Silva), descends through Belém and Canto, passes S. Cristovão, R. da Lameira, Barco and the GNR post, and returns to the Cardal. It then heads for the Cooperativa, the Zona Industrial da Formiga and Santorum, Souto, R. Narciso, the Centro and S. Francisco, Casal Fernão João, Estrada do Degolaço and the Charneca (Escola Gualdim Pais and Escadaria), back to the Cooperativa and ending at Largo do Cardal.',
    '«—» = a viagem não serve essa paragem. Células com duas ou três horas (ex.: 07:12/07:49/08:13 no Largo do Cardal) significam várias passagens na mesma viagem. As viagens das 17:10 e 18:10 fazem uma pausa de 8 minutos no Largo do Cardal (chegada 17:37/18:37, partida 17:45/18:45). As viagens das 08:35 e 11:40 terminam no Largo do Cardal; a das 18:50 termina na Fonte Nova (FN); a das 19:10 termina no Barrocal (Covão da Silva).': '«—» = the trip does not serve that stop. Cells with two or three times (e.g. 07:12/07:49/08:13 at Largo do Cardal) mean several passes within the same trip. The 17:10 and 18:10 trips pause for 8 minutes at Largo do Cardal (arrival 17:37/18:37, departure 17:45/18:45). The 08:35 and 11:40 trips end at Largo do Cardal; the 18:50 trip ends at Fonte Nova (FN); the 19:10 trip ends at Barrocal (Covão da Silva).',
    ', o transporte urbano municipal de Pombal. São 17 viagens por dia útil, com partidas entre as 07:00 e as 19:20. A viagem das 07:00 parte do PIMM (Parque de Máquinas Municipais); as das 08:10, 13:04, 13:55, 16:10, 17:20 e 18:10 partem da Escola M. de Pombal; a das 16:00 parte da Escola Gualdim Pais; as restantes partem do Largo do Cardal. As viagens das 19:00 e 19:20 terminam no PIMM (ETAP) e as das 07:25, 11:30, 12:17, 12:45, 16:00 e 16:10 terminam na Escola M. de Pombal.': ', Pombal\'s municipal urban transport. There are 17 trips per weekday, with departures between 07:00 and 19:20. The 07:00 trip starts at PIMM (Parque de Máquinas Municipais); the 08:10, 13:04, 13:55, 16:10, 17:20 and 18:10 trips start at Escola M. de Pombal; the 16:00 trip starts at Escola Gualdim Pais; the remaining trips start at Largo do Cardal. The 19:00 and 19:20 trips end at PIMM (ETAP) and the 07:25, 11:30, 12:17, 12:45, 16:00 and 16:10 trips end at Escola M. de Pombal.',
    'O percurso sai do Largo do Cardal e passa pela Rot. da Cooperativa, pela Rot. da Formiga e pela Fonte Nova, desce ao Souto e sobe a Estrada do Escoural (R. da Fonte, R. dos Anjos, R. da Maricata, Estrada da Capela, R. Principal e Escoural) até à Granja e ao Alto da Granja. Entra depois no PIMM (ETAP, Parque de Máquinas Municipais, Associação Industrial, Industrial 1 e 2 e Entrada Principal) e no Expocentro, e regressa pela Granja e pelo Escoural até ao Souto. Volta à Fonte Nova, à Rot. da Formiga e à Cooperativa e fecha o circuito no Largo do Cardal. Conforme a viagem, continua pelo Mercado, Hospital e Rot. do Bombeiro até à Escola M. de Pombal, ou segue para a Estrada do Degolaço, a Urb. Fonte Nova, a Escola Gualdim Pais e a Escadaria, a Estrada da Charneca e a Cooperativa, terminando no Largo do Cardal.': 'The route leaves Largo do Cardal and passes Rot. da Cooperativa, Rot. da Formiga and Fonte Nova, descends to the Souto and climbs the Estrada do Escoural (R. da Fonte, R. dos Anjos, R. da Maricata, Estrada da Capela, R. Principal and Escoural) up to Granja and Alto da Granja. It then enters the PIMM (ETAP, Parque de Máquinas Municipais, Associação Industrial, Industrial 1 and 2 and Entrada Principal) and the Expocentro, and returns via Granja and Escoural to the Souto. It comes back to Fonte Nova, Rot. da Formiga and the Cooperativa and closes the circuit at Largo do Cardal. Depending on the trip, it continues via Mercado, Hospital and Rot. do Bombeiro to Escola M. de Pombal, or heads for Estrada do Degolaço, Urb. Fonte Nova, Escola Gualdim Pais and Escadaria, Estrada da Charneca and the Cooperativa, ending at Largo do Cardal.',
    '«—» = a viagem não serve essa paragem. Células com várias horas (ex.: Souto 1 07:28/07:51 na viagem das 07:25) significam várias passagens na mesma viagem. As paragens com «(volta)» são o lado de descida da mesma rua, servido na mesma viagem logo a seguir ao lado de subida. A viagem das 08:25 passa no Souto 1 às 08:28, sobe direta à Granja e ao PIMM e volta a passar no Souto 1 às 08:42. Nas viagens que partem da Escola M. de Pombal, o Hospital é servido depois do Mercado (sentido de volta). As viagens das 19:00 e 19:20 terminam no PIMM (ETAP).': '«—» = the trip does not serve that stop. Cells with several times (e.g. Souto 1 07:28/07:51 on the 07:25 trip) mean several passes within the same trip. Stops marked «(volta)» are the downhill side of the same street, served on the same trip right after the uphill side. The 08:25 trip passes Souto 1 at 08:28, goes straight up to Granja and the PIMM and passes Souto 1 again at 08:42. On trips starting at Escola M. de Pombal, the Hospital is served after the Mercado (return direction). The 19:00 and 19:20 trips end at PIMM (ETAP).',
    ', o transporte urbano municipal de Pombal. São 13 viagens por dia útil, com partidas entre as 07:10 e as 18:35. As viagens das 13:42 e 18:30 são ligações rápidas da Escola M. de Pombal ao Largo do Cardal; a das 17:18 parte da Entrada Principal do PIMM; as restantes partem do Largo do Cardal. As viagens das 07:10, 07:55, 11:10 e 12:35 terminam na Escola M. de Pombal; as restantes terminam no Largo do Cardal.': ', Pombal\'s municipal urban transport. There are 13 trips per weekday, with departures between 07:10 and 18:35. The 13:42 and 18:30 trips are quick runs from Escola M. de Pombal to Largo do Cardal; the 17:18 trip starts at the PIMM main entrance; the remaining trips start at Largo do Cardal. The 07:10, 07:55, 11:10 and 12:35 trips end at Escola M. de Pombal; the remaining trips end at Largo do Cardal.',
    'O percurso sai do Largo do Cardal e segue pela Rot. da Cooperativa e pela Rot. da Formiga. Desvia-se depois da Linha 3 pela Quinta da Gramela e pelo Carregueiro até à Aldeia dos Redondos (Aldeia dos Redondos 1 e 2 e R. de S. Jorge), regressando pelas R. das Barreiras Altas, R. das Sesmarias, Barros da Paz, R. D. Inês de Castro e Pombal Fashion. Entram depois na Estrada do Escoural (Escoural, R. Principal e Estrada da Capela) e, conforme a viagem, no PIMM (Entrada Principal, ETAP, Parque de Máquinas Municipais, Associação Industrial, Industrial 1 e 2 e voltas) com saída pela Granja e pelo Alto da Granja, ou em direção ao Souto. Regressa pela Fonte Nova e pela Rot. da Formiga e fecha o circuito no Largo do Cardal, continuando várias viagens pela Estrada do Degolaço, Urb. Fonte Nova, Escola Gualdim Pais, Escadaria Gualdim Pais e Estrada da Charneca, ou pelo Mercado, Hospital e Rot. do Bombeiro até à Escola M. de Pombal.': 'The route leaves Largo do Cardal and follows Rot. da Cooperativa and Rot. da Formiga. It then branches off Linha 3 via Quinta da Gramela and Carregueiro to Aldeia dos Redondos (Aldeia dos Redondos 1 and 2 and R. de S. Jorge), returning via R. das Barreiras Altas, R. das Sesmarias, Barros da Paz, R. D. Inês de Castro and Pombal Fashion. It then enters the Estrada do Escoural (Escoural, R. Principal and Estrada da Capela) and, depending on the trip, the PIMM (Entrada Principal, ETAP, Parque de Máquinas Municipais, Associação Industrial, Industrial 1 and 2 and return legs) exiting via Granja and Alto da Granja, or towards the Souto. It returns via Fonte Nova and Rot. da Formiga and closes the circuit at Largo do Cardal, with several trips continuing via Estrada do Degolaço, Urb. Fonte Nova, Escola Gualdim Pais, Escadaria Gualdim Pais and Estrada da Charneca, or via Mercado, Hospital and Rot. do Bombeiro to Escola M. de Pombal.',
    '«—» = a viagem não serve essa paragem. Células com várias horas significam várias passagens na mesma viagem. As paragens com «(volta)» são o lado de descida da mesma rua, servido na mesma viagem logo a seguir ao lado de subida. Na viagem das 17:18 a partida é na Entrada Principal do PIMM; nas viagens das 13:42 e 18:30 a partida é na Escola M. de Pombal. Na viagem das 17:10, o horário original imprime a chegada à Escola M. de Pombal às 18:02 e a partida às 18:00 (partida antes da chegada, como confirmado pela Câmara); nesta página ambas estão publicadas às 18:02.': '«—» = the trip does not serve that stop. Cells with several times mean several passes within the same trip. Stops marked «(volta)» are the downhill side of the same street, served on the same trip right after the uphill side. On the 17:18 trip the departure is at the PIMM main entrance; on the 13:42 and 18:30 trips the departure is at Escola M. de Pombal. On the 17:10 trip, the original timetable prints the arrival at Escola M. de Pombal at 18:02 and the departure at 18:00 (departure before arrival, as confirmed by the Council); on this page both are published as 18:02.',
    ', o transporte urbano municipal de Pombal. São 10 viagens por dia útil, com partidas entre as 07:00 e as 19:20. As viagens das 07:10, 07:37, 11:25, 12:15, 13:05, 17:35 e 19:20 servem o loop periférico da Albergaria; as das 07:00 e 13:30 servem o loop urbano do Seixo; a das 17:30 é uma ligação rápida da Escola M. de Pombal ao Largo do Cardal. As viagens das 07:10 e 13:30 terminam na Escola M. de Pombal; as restantes terminam no Largo do Cardal. Nas viagens das 07:10, 07:37, 11:25 e 12:15 há uma pausa no Largo do Cardal (chegada e partida indicadas na tabela).': ', Pombal\'s municipal urban transport. There are 10 trips per weekday, with departures between 07:00 and 19:20. The 07:10, 07:37, 11:25, 12:15, 13:05, 17:35 and 19:20 trips serve the outer Albergaria loop; the 07:00 and 13:30 trips serve the urban Seixo loop; the 17:30 trip is a quick run from Escola M. de Pombal to Largo do Cardal. The 07:10 and 13:30 trips end at Escola M. de Pombal; the remaining trips end at Largo do Cardal. On the 07:10, 07:37, 11:25 and 12:15 trips there is a pause at Largo do Cardal (arrival and departure shown in the table).',
    'O percurso sai do Largo do Cardal pela Rot. da Cooperativa. As viagens completas servem primeiro o loop da Albergaria — R. de Albergaria (Largo S. Sebastião e Acesso às Piscinas Municipais), Vale das Lobas, Mouriscas, Quinta das Barrocas, Barrocas, Melga (Entronc. da R. da Catela e Casa Branca), Flandes, R. de Leiria e Zona Desportiva — e depois o loop urbano do Seixo (R. do Seixo, Quinta da Casinha e Urb. Jardim das Oliveiras), entram na Charneca profunda da Linha 1 (R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia e Urb. D. Inês) e descem pelo Urb. Casal Galego, Escadaria e Escola Gualdim Pais, Urb. Fonte Nova, APRAP, Filarmónica e Estrada da Charneca, regressando ao Largo do Cardal pela Rot. da Cooperativa. As viagens das 07:10 e 13:30 continuam ainda pelo Mercado, Hospital e Rot. do Bombeiro até à Escola M. de Pombal; as das 11:25 e 12:15 fazem esse troço de ida e de volta e terminam no Largo do Cardal.': 'The route leaves Largo do Cardal via Rot. da Cooperativa. The full trips first serve the Albergaria loop — R. de Albergaria (Largo S. Sebastião and Acesso às Piscinas Municipais), Vale das Lobas, Mouriscas, Quinta das Barrocas, Barrocas, Melga (Entronc. da R. da Catela and Casa Branca), Flandes, R. de Leiria and Zona Desportiva — then the urban Seixo loop (R. do Seixo, Quinta da Casinha and Urb. Jardim das Oliveiras), enter the deep Charneca section shared with Linha 1 (R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia and Urb. D. Inês) and descend via Urb. Casal Galego, Escadaria and Escola Gualdim Pais, Urb. Fonte Nova, APRAP, Filarmónica and Estrada da Charneca, returning to Largo do Cardal via Rot. da Cooperativa. The 07:10 and 13:30 trips continue via Mercado, Hospital and Rot. do Bombeiro to Escola M. de Pombal; the 11:25 and 12:15 trips run that section out and back and end at Largo do Cardal.',
    '«—» = a viagem não serve essa paragem. Células com várias horas significam várias passagens na mesma viagem. As paragens com «(volta)» são o lado de descida da mesma rua, servido na mesma viagem logo a seguir ao lado de subida. A viagem das 17:30 parte da Escola M. de Pombal. Na viagem das 17:30 e na volta das viagens das 11:25 e 12:15, o horário original imprime o Mercado antes do Hospital, ainda que o percurso físico passe primeiro pelo Hospital; os tempos estão publicados tal como impressos.': '«—» = the trip does not serve that stop. Cells with several times mean several passes within the same trip. Stops marked «(volta)» are the downhill side of the same street, served on the same trip right after the uphill side. The 17:30 trip starts at Escola M. de Pombal. On the 17:30 trip and on the return of the 11:25 and 12:15 trips, the original timetable prints the Mercado before the Hospital, even though the physical route passes the Hospital first; the times are published as printed.',
    ', o transporte urbano municipal de Pombal. São 11 viagens por dia útil: dez partidas do Largo do Cardal entre as 07:00 e as 18:40, mais uma ligação rápida da Escola M. de Pombal ao Largo do Cardal às 16:18. Todas as viagens com partida do Cardal fazem o mesmo loop periférico: R. de Albergaria, Vale das Lobas, Mouriscas, Barrocas e o desvio pela Valdeira — Casalinho (R. Principal, Capela e Escola Básica), Carvalhais, Valdeira (R. Marquês de Pombal, Capela e R. do Olival) e Cruta —, seguindo depois pela Barrocas (Entronc. da Valdeira), Melga, Barrocas (Entronc. dos Vicentes) e R. de Albergaria 3 e 4. Exceto a viagem das 07:00, que corta direto para a Zona Desportiva, todas servem ainda Flandes (Campo de Futebol e Jardim de Infância), a R. de Leiria (Campo de Futebol – Piscina) e a Zona Desportiva, regressando ao Largo do Cardal.': ', Pombal\'s municipal urban transport. There are 11 trips per weekday: ten departures from Largo do Cardal between 07:00 and 18:40, plus a quick run from Escola M. de Pombal to Largo do Cardal at 16:18. All trips departing from the Cardal follow the same outer loop: R. de Albergaria, Vale das Lobas, Mouriscas, Barrocas and the Valdeira detour — Casalinho (R. Principal, Capela and Escola Básica), Carvalhais, Valdeira (R. Marquês de Pombal, Capela and R. do Olival) and Cruta —, then Barrocas (Entronc. da Valdeira), Melga, Barrocas (Entronc. dos Vicentes) and R. de Albergaria 3 and 4. Except for the 07:00 trip, which cuts straight to the Zona Desportiva, all also serve Flandes (Campo de Futebol and Jardim de Infância), R. de Leiria (Campo de Futebol – Piscina) and the Zona Desportiva, returning to Largo do Cardal.',
    'Após uma pausa no Largo do Cardal (chegada e partida indicadas na tabela), as viagens das 07:00, 08:10, 11:30, 12:18, 13:50, 16:45, 17:40 e 18:40 continuam pelo loop urbano do Seixo e da Charneca: R. do Seixo, Quinta da Casinha, Urb. Jardim das Oliveiras, R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia, Urb. D. Inês, Urb. Casal Galego, Escadaria e Escola Gualdim Pais, Urb. Fonte Nova, APRAP, Filarmónica e Estrada da Charneca, regressando ao Largo do Cardal pela Rot. da Cooperativa. As viagens das 07:00, 11:30 e 13:50 prosseguem pelo Mercado, Hospital e Rot. do Bombeiro até à Escola M. de Pombal; a das 12:18 faz esse troço de ida e, após pausa na Escola, regressa ao Largo do Cardal; a das 17:40 faz o troço ida-e-volta sem pausa. A viagem das 09:10 termina no Largo do Cardal após o loop periférico; a das 16:23 é um circular Cardal → Seixo → Charneca → Cardal; a das 16:18 liga a Escola M. de Pombal ao Largo do Cardal pelo Hospital e Mercado. Nas viagens das 08:10, 16:45 e 18:40, a paragem servida é a de Casalinho (Escola Básica) em vez da de Casalinho (R. Principal 1).': 'After a pause at Largo do Cardal (arrival and departure shown in the table), the 07:00, 08:10, 11:30, 12:18, 13:50, 16:45, 17:40 and 18:40 trips continue through the urban Seixo and Charneca loop: R. do Seixo, Quinta da Casinha, Urb. Jardim das Oliveiras, R. do Lar, Lar Rainha Sta. Isabel, R. da Misericórdia, Urb. D. Inês, Urb. Casal Galego, Escadaria and Escola Gualdim Pais, Urb. Fonte Nova, APRAP, Filarmónica and Estrada da Charneca, returning to Largo do Cardal via Rot. da Cooperativa. The 07:00, 11:30 and 13:50 trips continue via Mercado, Hospital and Rot. do Bombeiro to Escola M. de Pombal; the 12:18 trip runs that section outbound and, after a pause at the school, returns to Largo do Cardal; the 17:40 trip runs the section out and back without a pause. The 09:10 trip ends at Largo do Cardal after the outer loop; the 16:23 trip is a loop Cardal → Seixo → Charneca → Cardal; the 16:18 trip links Escola M. de Pombal to Largo do Cardal via the Hospital and Mercado. On the 08:10, 16:45 and 18:40 trips, the stop served is Casalinho (Escola Básica) instead of Casalinho (R. Principal 1).',
    '«—» = a viagem não serve essa paragem. Células com várias horas significam várias passagens na mesma viagem (a pausa no Largo do Cardal e o regresso à mesma paragem aparecem como horas separadas). As horas assinaladas no horário oficial estão publicadas como impressas; as restantes paragens sem hora impressa foram interpoladas pela distância do percurso.': '«—» = the trip does not serve that stop. Cells with several times mean several passes within the same trip (the pause at Largo do Cardal and the return to the same stop appear as separate times). The times marked on the official timetable are published as printed; the remaining stops without a printed time were interpolated by route distance.',
    ', o transporte urbano municipal de Pombal. São 9 viagens por dia útil, com partidas do Largo do Cardal entre as 07:04 e as 18:36.': ', Pombal\'s municipal urban transport. There are 9 trips per weekday, departing from Largo do Cardal between 07:04 and 18:36.',
    'O percurso sai do Largo do Cardal, sobe pela Estrada da Albergaria (Vale das Lobas, Mouriscas, Quinta das Barrocas), serve a Melga e a R. da Catela, cruza a Ponte da Assamaça e as Ruas de S. João de Deus, passa pela Guistola e pela Cumieira (com o vaivém de Pousios e Outeiro de Galegas até à Cumieira, Capela), e desce pelos Vicentes, Estrada Velha e R. dos Vicentes até ao Castelo e à Encosta do Castelo. Daí até ao terminal as caudas variam com a viagem: Hospital e Rot. do Bombeiro, Escola M. de Pombal, Centro Hospitalar S. Francisco, Mercado e regresso ao Largo do Cardal, conforme a coluna do quadro.': 'The route leaves Largo do Cardal, climbs the Estrada da Albergaria (Vale das Lobas, Mouriscas, Quinta das Barrocas), serves Melga and R. da Catela, crosses the Ponte da Assamaça and the streets of S. João de Deus, passes Guistola and Cumieira (with the Pousios and Outeiro de Galegas shuttle to Cumieira, Capela), and descends via Vicentes, Estrada Velha and R. dos Vicentes to the Castelo and Encosta do Castelo. From there to the terminus the tails vary by trip: Hospital and Rot. do Bombeiro, Escola M. de Pombal, Centro Hospitalar S. Francisco, Mercado and back to Largo do Cardal, according to the column in the table.',
    '«—» = a viagem não serve essa paragem. Células com duas ou mais horas (ex.: 08:48/08:51 no Largo do Cardal) significam várias passagens na mesma viagem. As viagens das 08:05 e das 14:00 fazem uma pausa no Largo do Cardal e um circuito pelo Centro Hospitalar S. Francisco, Rot. do Bombeiro, Hospital, Mercado, Castelo e Encosta do Castelo; a das 16:45 faz o mesmo circuito sem pausa; as das 11:45 e das 12:52 fazem pausa na Escola M. de Pombal; a das 17:45 serve as Covas da Cumieira; as das 09:05 e das 18:36 têm caudas curtas (a das 09:05 termina via Hospital e Rot. do Bombeiro; a das 18:36 via Encosta do Castelo e Mercado).': '«—» = the trip does not serve that stop. Cells with two or more times (e.g. 08:48/08:51 at Largo do Cardal) mean several passes within the same trip. The 08:05 and 14:00 trips pause at Largo do Cardal and run a circuit through Centro Hospitalar S. Francisco, Rot. do Bombeiro, Hospital, Mercado, Castelo and Encosta do Castelo; the 16:45 trip runs the same circuit without a pause; the 11:45 and 12:52 trips pause at Escola M. de Pombal; the 17:45 trip serves the Covas da Cumieira; the 09:05 and 18:36 trips have short tails (the 09:05 trip ends via Hospital and Rot. do Bombeiro; the 18:36 trip via Encosta do Castelo and Mercado).',
    ', o transporte urbano municipal de Pombal. São 12 viagens por dia útil, com partidas do Largo do Cardal entre as 06:45 e as 19:05 (a das 16:25 parte da Escola M. de Pombal).': ', Pombal\'s municipal urban transport. There are 12 trips per weekday, departing from Largo do Cardal between 06:45 and 19:05 (the 16:25 trip starts at Escola M. de Pombal).',
    'A Linha 6 faz um grande arco a oeste e a norte de Pombal, em ambos os sentidos conforme a viagem: um sentido sai do Largo do Cardal pela Rot. da Cooperativa e segue pelos Leais e Águas Férreas até à Ranha de Baixo (Capela, Associação e Escola), ao Travasso, aos Mancos e à R. da Terrinha, regressando pela Charneca (R. Principal, Capela e Centro Recreativo), pela Escola Gualdim Pais e Escadaria e pela Fonte Nova até ao Cardal; o outro sentido faz o mesmo arco ao contrário, começando pela Fonte Nova e Zona da Formiga. As viagens escolares das 16:30 e das 17:30 prolongam-se pelo Mercado, Hospital, Rot. do Bombeiro e Escola M. de Pombal antes de regressar ao Largo do Cardal; a das 16:25 é uma corrida curta da Escola M. de Pombal ao Largo do Cardal, via Hospital e Mercado (volta).': 'Linha 6 traces a large arc to the west and north of Pombal, in both directions depending on the trip: one direction leaves Largo do Cardal via Rot. da Cooperativa and follows the Leais and Águas Férreas to Ranha de Baixo (Capela, Associação and Escola), Travasso, Mancos and R. da Terrinha, returning via the Charneca (R. Principal, Capela and Centro Recreativo), Escola Gualdim Pais and Escadaria, and Fonte Nova to the Cardal; the other direction runs the same arc in reverse, starting via Fonte Nova and Zona da Formiga. The school trips at 16:30 and 17:30 extend via Mercado, Hospital, Rot. do Bombeiro and Escola M. de Pombal before returning to Largo do Cardal; the 16:25 trip is a short run from Escola M. de Pombal to Largo do Cardal, via Hospital and Mercado (volta).',
    '«—» = a viagem não serve essa paragem. Células com duas ou mais horas significam várias passagens na mesma viagem. As partidas de 06:45, 07:20, 08:15, 11:00 e 11:55 percorrem o arco no sentido oeste (Cooperativa, Leais, Águas Férreas, Ranha de Baixo, Travasso, Mancos, R. da Terrinha, Charneca); as de 13:04, 13:50, 18:15 e 19:05 fazem-no no sentido norte (Fonte Nova, Zona da Formiga, Charneca, R. da Terrinha, Mancos, Travasso, Ranha de Baixo, Águas Férreas, Leais); as escolares das 16:30 e 17:30 seguem também o sentido norte; a das 16:25 é uma corrida curta da Escola M. de Pombal ao Largo do Cardal.': '«—» = the trip does not serve that stop. Cells with two or more times mean several passes within the same trip. The 06:45, 07:20, 08:15, 11:00 and 11:55 departures run the arc westbound (Cooperativa, Leais, Águas Férreas, Ranha de Baixo, Travasso, Mancos, R. da Terrinha, Charneca); the 13:04, 13:50, 18:15 and 19:05 departures run it northbound (Fonte Nova, Zona da Formiga, Charneca, R. da Terrinha, Mancos, Travasso, Ranha de Baixo, Águas Férreas, Leais); the school trips at 16:30 and 17:30 also run northbound; the 16:25 trip is a short run from Escola M. de Pombal to Largo do Cardal.',
    ', o transporte urbano municipal de Pombal. São 10 viagens por dia útil, com partidas entre as 07:00 e as 18:50 (a das 07:00 parte do Expocentro; as terminações variam conforme a coluna).': ', Pombal\'s municipal urban transport. There are 10 trips per weekday, with departures between 07:00 and 18:50 (the 07:00 trip starts at the Expocentro; the termini vary according to the column).',
    'O percurso serve o cinturão norte de Pombal: Expocentro, EGEO (BCA), Pinheirinho, Barroco, Cavadinha, Estrada de Soure, Roussa de Cima, Estrada Principal, Entroncamento Afonsos e Entroncamento do Regato, o vaivém do Covão dos Mendes e Mendes (Capela), a R. do Pinheiro Manso, o Alto dos Crespos, a Roussa, a Roussa de Baixo, a R. Vale da Vinha, o Cotrofe e a Granja; desce depois pelo Souto, Estrada do Degolaço, Fonte Nova, Escola Gualdim Pais e Rot. da Cooperativa até ao Largo do Cardal, com caudas urbanas variáveis conforme a viagem.': 'The route serves Pombal\'s northern belt: Expocentro, EGEO (BCA), Pinheirinho, Barroco, Cavadinha, Estrada de Soure, Roussa de Cima, Estrada Principal, Entroncamento Afonsos and Entroncamento do Regato, the Covão dos Mendes and Mendes (Capela) shuttle, R. do Pinheiro Manso, Alto dos Crespos, Roussa, Roussa de Baixo, R. Vale da Vinha, Cotrofe and Granja; it then descends via Souto, Estrada do Degolaço, Fonte Nova, Escola Gualdim Pais and Rot. da Cooperativa to Largo do Cardal, with variable urban tails depending on the trip.',
    '«—» = a viagem não serve essa paragem. Células com duas ou mais horas significam várias passagens na mesma viagem. A viagem das 07:00 parte do Expocentro e termina na Escola M. de Pombal; a das 16:25 termina também na Escola M. de Pombal; a das 18:50 termina na Granja; as restantes terminam no Largo do Cardal.': '«—» = the trip does not serve that stop. Cells with two or more times mean several passes within the same trip. The 07:00 trip starts at the Expocentro and ends at Escola M. de Pombal; the 16:25 trip also ends at Escola M. de Pombal; the 18:50 trip ends at Granja; the remaining trips end at Largo do Cardal.'
  };
  var EN2PT = {}; Object.keys(PT2EN).forEach(function (k) { EN2PT[PT2EN[k]] = k; });

  var RULES_EN = [
    [/^(\d+) paragens?$/, function (m) { return m[1] + (m[1] === '1' ? ' stop' : ' stops'); }],
    [/^Faltam: (.*)$/, function (m) { return 'Missing: ' + m[1]; }],
    [/^Erro: (.*)$/, function (m) { return 'Error: ' + m[1]; }],
    [null, function (s) { return lineFullPt(s); }],
    [RE_H1_PT, function (m) { return 'Line ' + m[1] + ' – ' + COLORS[m[2]] + (m[4] ? ' (via ' + m[4] + ')' : '') + ': timetables'; }],
    [/^Horários da (Linha .+) — Pombus \(Pombal\)$/, function (m) { var v = lineInnerPt(m[1]); return v ? 'Timetables for ' + v + ' — Pombus (Pombal)' : null; }],
    [/^Paragem (.+) — horários e próximas partidas \| Pombus$/, function (m) { return 'Stop ' + m[1] + ' — timetables and next departures | Pombus'; }],
    [/^A (Linha .+) funciona de segunda a sexta-feira, exceto feriados \(incluindo o feriado municipal de Pombal, a 11 de novembro\)\.$/, function (m) { var v = lineFullPt(m[1]); return v ? v + ' runs Monday to Friday, except public holidays (including Pombal\'s municipal holiday on 11 November).' : null; }],
    [/^(\d+) partidas por dia útil$/, function (m) { return m[1] + ' departures per weekday'; }],
    [/^Localização: (.+) ·$/, function (m) { return 'Location: ' + m[1] + ' ·'; }],
    [/^(.+) \(fim\)$/, function (m) { return m[1] + ' (end)'; }],
    [/^(\d+) passagens\/dia$/, function (m) { return m[1] + ' departures/day'; }],
    [/^em (\d+) min$/, function (m) { return 'in ' + m[1] + ' min'; }],
    [/^em (\d+) h(?: (\d+) min)?$/, function (m) { return 'in ' + m[1] + ' h' + (m[2] ? ' ' + m[2] + ' min' : ''); }],
    [RE_DAY_PT, function (m) { return m[1] + ' (' + dayPt2En(m[2]) + ')'; }],
    [/^Próxima partida: linha (\S+) às (\d{1,2}:\d{2}) \((.+)\)\.$/, function (m) { return 'Next departure: line ' + m[1] + ' at ' + m[2] + ' (' + fmtPt2En(m[3]) + ').'; }],
    [RE_SUM_PT, function (m) { return (m[1] === 'Hoje já não há partidas.' ? 'No more departures today.' : 'No service today (weekend or public holiday).') + ' Next departure: line ' + m[2] + ' ' + dayPt2En(m[3]) + ' at ' + m[4] + '.'; }],
    [null, function (s) { return resSubPt2En(s); }],
    [/^Mostradas as 12 primeiras; no total (.+)\.$/, function (m) { return 'Showing the first 12; in total ' + countsPt2En(m[1]) + '.'; }],
    [/^Partida: (.+) · Chegada: (.+)$/, function (m) { return 'Departure: ' + m[1] + ' · Arrival: ' + m[2]; }],
    [/^(\d+) min · destino (.+)$/, function (m) { return m[1] + ' min · destination ' + m[2]; }],
    [/^(\d+) min · troca em (.+) \(espera (\d+) min\)$/, function (m) { return m[1] + ' min · change at ' + m[2] + ' (wait ' + m[3] + ' min)'; }],
    [/^Linha (\d+(?:\.\d+)?): (.+) · Linha (\d+(?:\.\d+)?): (.+)$/, function (m) { return 'Line ' + m[1] + ': ' + m[2] + ' · Line ' + m[3] + ': ' + m[4]; }],
    [/^linha (\d+(?:\.\d+)?)$/, function (m) { return 'line ' + m[1]; }],
    [/^ver linha (.+)$/, function (m) { return 'view line ' + m[1]; }],
    [/^paragem de partida: (.+)$/, function (m) { return 'departure stop: ' + m[1]; }],
    [/^paragem de chegada: (.+)$/, function (m) { return 'arrival stop: ' + m[1]; }],
    [/^próximas partidas de (.+)$/, function (m) { return 'next departures from ' + m[1]; }],
    [/^ a partir das (\d{2}:\d{2}), nem diretas nem com uma troca de linha\.$/, function (m) { return ' from ' + m[1] + ', neither direct nor with a single line change.'; }],
    [/^(?:Seg|Ter|Qua|Qui|Sex|Sáb|Dom)(?:, (?:Seg|Ter|Qua|Qui|Sex|Sáb|Dom))+$/, function (m, s) { var A = { 'Seg': 'Mon', 'Ter': 'Tue', 'Qua': 'Wed', 'Qui': 'Thu', 'Sex': 'Fri', 'Sáb': 'Sat', 'Dom': 'Sun' }; return s.split(', ').map(function (t) { return A[t]; }).join(', '); }]
  ];
  var RULES_PT = [
    [/^(\d+) stops?$/, function (m) { return m[1] + (m[1] === '1' ? ' paragem' : ' paragens'); }],
    [/^Missing: (.*)$/, function (m) { return 'Faltam: ' + m[1]; }],
    [/^Error: (.*)$/, function (m) { return 'Erro: ' + m[1]; }],
    [null, function (s) { return lineFullEn(s); }],
    [RE_H1_EN, function (m) { return 'Linha ' + m[1] + ' – ' + RCOLORS[m[2]] + (m[4] ? ' (Via ' + m[4] + ')' : '') + ': horários'; }],
    [/^Timetables for (Line .+) — Pombus \(Pombal\)$/, function (m) { var v = lineInnerEn(m[1]); return v ? 'Horários da ' + v + ' — Pombus (Pombal)' : null; }],
    [/^Stop (.+) — timetables and next departures \| Pombus$/, function (m) { return 'Paragem ' + m[1] + ' — horários e próximas partidas | Pombus'; }],
    [/^(Line .+) runs Monday to Friday, except public holidays \(including Pombal's municipal holiday on 11 November\)\.$/, function (m) { var v = lineFullEn(m[1]); return v ? 'A ' + v + ' funciona de segunda a sexta-feira, exceto feriados (incluindo o feriado municipal de Pombal, a 11 de novembro).' : null; }],
    [/^(\d+) departures per weekday$/, function (m) { return m[1] + ' partidas por dia útil'; }],
    [/^Location: (.+) ·$/, function (m) { return 'Localização: ' + m[1] + ' ·'; }],
    [/^(.+) \(end\)$/, function (m) { return m[1] + ' (fim)'; }],
    [/^(\d+) departures\/day$/, function (m) { return m[1] + ' passagens/dia'; }],
    [/^in (\d+) min$/, function (m) { return 'em ' + m[1] + ' min'; }],
    [/^in (\d+) h(?: (\d+) min)?$/, function (m) { return 'em ' + m[1] + ' h' + (m[2] ? ' ' + m[2] + ' min' : ''); }],
    [RE_DAY_EN, function (m) { return m[1] + ' (' + dayEn2Pt(m[2]) + ')'; }],
    [/^Next departure: line (\S+) at (\d{1,2}:\d{2}) \((.+)\)\.$/, function (m) { return 'Próxima partida: linha ' + m[1] + ' às ' + m[2] + ' (' + fmtEn2Pt(m[3]) + ').'; }],
    [RE_SUM_EN, function (m) { return (m[1] === 'No more departures today.' ? 'Hoje já não há partidas.' : 'Hoje não há serviço (fim de semana ou feriado).') + ' Próxima partida: linha ' + m[2] + ' ' + dayEn2Pt(m[3]) + ' às ' + m[4] + '.'; }],
    [null, function (s) { return resSubEn2Pt(s); }],
    [/^Showing the first 12; in total (.+)\.$/, function (m) { return 'Mostradas as 12 primeiras; no total ' + countsEn2Pt(m[1]) + '.'; }],
    [/^Departure: (.+) · Arrival: (.+)$/, function (m) { return 'Partida: ' + m[1] + ' · Chegada: ' + m[2]; }],
    [/^(\d+) min · destination (.+)$/, function (m) { return m[1] + ' min · destino ' + m[2]; }],
    [/^(\d+) min · change at (.+) \(wait (\d+) min\)$/, function (m) { return m[1] + ' min · troca em ' + m[2] + ' (espera ' + m[3] + ' min)'; }],
    [/^Line (\d+(?:\.\d+)?): (.+) · Line (\d+(?:\.\d+)?): (.+)$/, function (m) { return 'Linha ' + m[1] + ': ' + m[2] + ' · Linha ' + m[3] + ': ' + m[4]; }],
    [/^line (\d+(?:\.\d+)?)$/, function (m) { return 'linha ' + m[1]; }],
    [/^view line (.+)$/, function (m) { return 'ver linha ' + m[1]; }],
    [/^departure stop: (.+)$/, function (m) { return 'paragem de partida: ' + m[1]; }],
    [/^arrival stop: (.+)$/, function (m) { return 'paragem de chegada: ' + m[1]; }],
    [/^next departures from (.+)$/, function (m) { return 'próximas partidas de ' + m[1]; }],
    [/^ from (\d{2}:\d{2}), neither direct nor with a single line change\.$/, function (m) { return ' a partir das ' + m[1] + ', nem diretas nem com uma troca de linha.'; }],
    [/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:, (?:Mon|Tue|Wed|Thu|Fri|Sat|Sun))+$/, function (m, s) { var A = { 'Mon': 'Seg', 'Tue': 'Ter', 'Wed': 'Qua', 'Thu': 'Qui', 'Fri': 'Sex', 'Sat': 'Sáb', 'Sun': 'Dom' }; return s.split(', ').map(function (t) { return A[t]; }).join(', '); }]
  ];

  function trCore(core, lang) {
    if (!core) return null;
    var d = lang === 'en' ? PT2EN : EN2PT;
    if (Object.prototype.hasOwnProperty.call(d, core)) return d[core];
    var rules = lang === 'en' ? RULES_EN : RULES_PT;
    for (var i = 0; i < rules.length; i++) {
      var re = rules[i][0], fn = rules[i][1];
      if (re) { var m = core.match(re); if (m) { var r = fn(m, core); if (r !== null && r !== undefined) return r; } }
      else { var r2 = fn(core); if (r2 !== null && r2 !== undefined) return r2; }
    }
    return null;
  }
  function trText(s, lang) {
    var m = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m || !m[2]) return null;
    var r = trCore(m[2], lang);
    return r === null || r === undefined ? null : m[1] + r + m[3];
  }

  root.__pombusI18nApi = { tr: trCore };
  if (typeof document === 'undefined' || !document.body) return;

  var cur = 'pt';
  try { if (localStorage.getItem(LS) === 'en') cur = 'en'; } catch (e) {}
  var applying = false;
  var mo = null;
  var btn = null;

  function walkText(rootEl, lang) {
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var t = p.tagName;
        if (t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || t === 'TEXTAREA' || t === 'CODE' || t === 'PRE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = w.nextNode())) {
      var r = trText(n.nodeValue, lang);
      if (r !== null) n.nodeValue = r;
    }
  }
  function walkAttrs(rootEl, lang) {
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT);
    var el;
    while ((el = w.nextNode())) {
      for (var i = 0; i < ATTRS.length; i++) {
        var v = el.getAttribute(ATTRS[i]);
        if (!v) continue;
        var r = trText(v, lang);
        if (r !== null && r !== v) el.setAttribute(ATTRS[i], r);
      }
    }
  }

  function startObserver() {
    if (mo) return;
    mo = new MutationObserver(function (muts) {
      if (applying) return;
      applying = true;
      for (var i = 0; i < muts.length; i++) {
        var mu = muts[i];
        if (mu.type === 'childList') {
          for (var j = 0; j < mu.addedNodes.length; j++) {
            var n = mu.addedNodes[j];
            if (n.nodeType === 3) { var r = trText(n.nodeValue, 'en'); if (r !== null) n.nodeValue = r; }
            else if (n.nodeType === 1) { walkText(n, 'en'); walkAttrs(n, 'en'); }
          }
        } else if (mu.type === 'characterData') {
          var t = mu.target;
          if (t.parentElement && /SCRIPT|STYLE/.test(t.parentElement.tagName)) continue;
          var r2 = trText(t.nodeValue, 'en');
          if (r2 !== null) t.nodeValue = r2;
        } else if (mu.type === 'attributes') {
          var v = mu.target.getAttribute(mu.attributeName);
          if (v) { var r3 = trText(v, 'en'); if (r3 !== null && r3 !== v) mu.target.setAttribute(mu.attributeName, r3); }
        }
      }
      applying = false;
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function stopObserver() { if (mo) { mo.disconnect(); mo = null; } }

  var FLAG_PT = '<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="12" height="30" fill="#046A38"/><rect x="12" width="18" height="30" fill="#DA291C"/><circle cx="12" cy="15" r="4.5" fill="#FFE900"/><circle cx="12" cy="15" r="1.7" fill="#ffffff"/></svg>';
  var FLAG_UK = '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#ffffff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="3.5"/><path d="M30 0v30M0 15h60" stroke="#ffffff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>';
  function updateButton() {
    if (!btn) return;
    var en = cur === 'en';
    btn.innerHTML = en ? FLAG_PT : FLAG_UK;
    var lbl = en ? 'Switch this site to Portuguese' : 'Ver este site em inglês';
    btn.setAttribute('aria-label', lbl);
    btn.setAttribute('title', lbl);
  }

  function applyLang(lang) {
    if (lang === cur) return;
    applying = true;
    try {
      walkText(document.body, lang);
      walkAttrs(document.body, lang);
      if (document.title) { var t = trCore(document.title.replace(/^\s+|\s+$/g, ''), lang); if (t !== null) document.title = t; }
      document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt');
    } finally { applying = false; }
    cur = lang;
    try { localStorage.setItem(LS, lang); } catch (e) {}
    updateButton();
    if (lang === 'en') startObserver(); else stopObserver();
  }

  function init() {
    var st = document.createElement('style');
    st.id = 'i18n-css';
    st.textContent = '#pombus-lang{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:12px;z-index:5000;width:30px;height:30px;padding:0;border-radius:50%;border:2px solid #ffffff;overflow:hidden;line-height:0;cursor:pointer;box-shadow:0 2px 10px rgba(30,64,127,.25);}#pombus-lang svg{display:block;width:100%;height:100%;}#pombus-lang:focus-visible{outline:3px solid #f3cf0a;outline-offset:2px;}#pombus-lang:active{transform:scale(.96);}@media (prefers-reduced-motion:reduce){#pombus-lang:active{transform:none;}}';
    document.head.appendChild(st);
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'pombus-lang';
    btn.addEventListener('click', function () { applyLang(cur === 'en' ? 'pt' : 'en'); });
    document.body.appendChild(btn);
    updateButton();
    if (cur === 'en') { cur = 'pt'; applyLang('en'); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();