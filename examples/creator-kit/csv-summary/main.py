"""A small, dependency-free CSV report. Pass a file path after packaging."""
import csv
import sys
from pathlib import Path

source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("sample.csv")
with source.open(newline="", encoding="utf-8-sig") as handle:
    reader = csv.DictReader(handle)
    rows = list(reader)
    columns = reader.fieldnames or []
print(f"CSV SUMMARY · {source.name}\n{len(rows)} rows · {len(columns)} columns")
for column in columns:
    values = [row[column] for row in rows if row.get(column, "").strip()]
    try:
        numbers = [float(value) for value in values]
    except ValueError:
        print(f"{column}: {len(set(values))} unique values")
    else:
        print(f"{column}: total {sum(numbers):,.2f}; average {sum(numbers) / len(numbers):,.2f}" if numbers else f"{column}: empty")
