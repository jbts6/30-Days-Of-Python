import csv, io, json
from pathlib import Path
def clean(source):
    totals, rejected = {}, 0
    for row in csv.DictReader(io.StringIO(source)):
        station, item = (row.get('station') or '').strip(), (row.get('item') or '').strip()
        try:
            quantity = int(row.get('quantity', ''))
        except (TypeError, ValueError):
            rejected += 1
            continue
        if not station or not item or quantity <= 0:
            rejected += 1
            continue
        key = (station, item)
        totals[key] = totals.get(key, 0) + quantity
    records = [{'station': station, 'item': item, 'quantity': quantity}
               for (station, item), quantity in sorted(totals.items())]
    return records, rejected
def export(source):
    records, rejected = clean(source)
    with open('clean.csv', 'w', newline='', encoding='utf-8') as stream:
        writer = csv.DictWriter(stream, fieldnames=['station','item','quantity'])
        writer.writeheader()
        writer.writerows(records)
    report = {'records': records, 'rejected': rejected, 'total': sum(row['quantity'] for row in records)}
    Path('report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    return report
if __name__ == '__main__':
    data = json.loads(Path('input.json').read_text(encoding='utf-8'))
    print(json.dumps(export(data['csv']), ensure_ascii=False))
