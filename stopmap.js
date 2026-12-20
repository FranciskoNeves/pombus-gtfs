/* Pombus — mini-mapa da paragem nas páginas /paragem/P*.html.
   Lê as coordenadas do JSON-LD BusStop da própria página, carrega o Leaflet
   sob pedido e insere o mapa no fim do card de introdução (Localização). */
(function () {
  'use strict';
  if (!/^\/paragem\/P\d+\.html$/.test(location.pathname)) return;
  var ld = document.querySelector('script[type="application/ld+json"]');
  if (!ld) return;
  var geo = null;
  try {
    var d = JSON.parse(ld.textContent || '');
    if (d && d['@type'] === 'BusStop' && d.geo) geo = d.geo;
  } catch (e) { return; }
  var lat = parseFloat(geo.latitude), lon = parseFloat(geo.longitude);
  if (!isFinite(lat) || !isFinite(lon)) return;

  var style = document.createElement('style');
  style.textContent =
    '#stopmap{height:220px;border-radius:12px;border:1px solid #e2e4e8;margin-top:12px;z-index:0}' +
    '@media (max-width:720px){#stopmap{height:180px}}';
  document.head.appendChild(style);

  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/assets/leaflet2/leaflet.css?v=20261217';
  document.head.appendChild(css);

  var s = document.createElement('script');
  s.src = '/assets/leaflet2/leaflet-global.js?v=20261217';
  s.onload = function () {
    var host = document.querySelector('.card.intro') || document.querySelector('main');
    if (!host) return;
    var box = document.createElement('div');
    box.id = 'stopmap';
    box.setAttribute('role', 'application');
    box.setAttribute('aria-label', 'Mapa da localização da paragem');
    host.appendChild(box);
    var map = new L.Map('stopmap', { preferCanvas: true, scrollWheelZoom: false }).setView([lat, lon], 16);
    new L.TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, detectRetina: true,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    new L.CircleMarker([lat, lon], { radius: 9, color: '#1e407f', weight: 3, fillColor: '#f3cf0a', fillOpacity: 1 }).addTo(map);
  };
  document.head.appendChild(s);
})();
