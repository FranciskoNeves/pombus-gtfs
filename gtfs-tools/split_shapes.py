import collections, csv, os, sys

# Divide gtfs/shapes.txt em gtfs/shapes/<route_id>.txt (um ficheiro por linha,
# mesmo formato CSV descodificado), para o mapa carregar apenas os tracados da
# linha selecionada em vez dos ~6,7 MB de shapes.txt no arranque.
# Uso: python3 split_shapes.py <shapes.txt> <trips.txt> <dir_saida>
# v1.2: trigger válido (commits com [skip ci] fazem o GitHub Actions saltar o workflow)

shapes_path, trips_path, out_dir = sys.argv[1], sys.argv[2], sys.argv[3]
HDR = 'shape_id,shape_pt_lat,shape_pt_lon,shape_pt_sequence,shape_dist_traveled'

with open(shapes_path, newline='') as f:
    raw = f.read()
lines = raw.split('\n')
assert lines and lines[0] == HDR, 'header errado: ' + (lines[0] if lines else '(vazio)')
assert lines[-1] == '', 'shapes.txt sem newline final'
body = lines[1:-1]
order, rows = [], collections.defaultdict(list)
for ln in body:
    sid = ln.split(',', 1)[0]
    if not rows[sid]:
        order.append(sid)
    rows[sid].append(ln)

# shape_id -> route_ids via trips.txt (fields podem vir entre aspas com virgulas)
shape_routes = collections.defaultdict(set)
with open(trips_path, newline='') as f:
    tlines = f.read().split('\n')
thdr = next(csv.reader([tlines[0]]))
ri, si = thdr.index('route_id'), thdr.index('shape_id')
for ln in tlines[1:]:
    if not ln:
        continue
    p = next(csv.reader([ln]))
    if p[si]:
        shape_routes[p[si]].add(p[ri])

by_route = collections.defaultdict(list)
for sid in order:
    for rid in sorted(shape_routes.get(sid, ())):
        by_route[rid].append(sid)

os.makedirs(out_dir, exist_ok=True)
written = set()
for rid in sorted(by_route):
    with open(os.path.join(out_dir, rid + '.txt'), 'w', newline='') as f:
        f.write(HDR + '\n')
        for sid in by_route[rid]:
            f.write('\n'.join(rows[sid]) + '\n')
            written.add(sid)

orphans = [sid for sid in order if sid not in written]
print('split OK: rotas=%d shapes=%d/%d pontos=%d (orfas: %s)' %
      (len(by_route), len(written), len(order), len(body),
       ', '.join(orphans) if orphans else 'nenhuma'))
if orphans:
    print('AVISO: shapes sem viagens associadas foram ignoradas')
