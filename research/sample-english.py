"""Run with Python 3.10+ from a scratch directory with these inputs.

1. Extract the content/ folder from https://github.com/github/docs at
   4e0f66b76fecde18bcc9b4a71d30e99b00dff18a into that directory.
2. Get the 27 US Federal Reserve press conference PDFs at
   https://www.federalreserve.gov/mediacenter/files/FOMCpresconfYYYYMMDD.pdf
   for the dates in DATES. Use pdftotext with its default reading order
   to create YYYYMMDD.txt beside content/. PDF revisions and extraction
   software may affect counts. No passage text is saved by this script.
"""

import hashlib
import re
from pathlib import Path

DATES = [
    "20180321",
    "20180613",
    "20180926",
    "20181219",
    "20190130",
    "20190320",
    "20190501",
    "20190619",
    "20190731",
    "20190918",
    "20191030",
    "20191211",
    "20200129",
    "20200429",
    "20200610",
    "20200729",
    "20200916",
    "20201105",
    "20201216",
    "20210127",
    "20210317",
    "20210428",
    "20210616",
    "20210728",
    "20210922",
    "20211103",
    "20211215",
]
groups = {"opening": [], "answer": [], "documentation": []}


def add(group, key, words):
    if len(words) >= 140:
        excerpt = " ".join(words[:140])
        groups[group].append(
            (hashlib.sha256(excerpt.encode()).hexdigest(), key, excerpt)
        )


for date in DATES:
    f = Path(date + ".txt")
    lines = [
        s.strip()
        for s in re.sub(r"Page \d+ of \d+", " ", f.read_text()).splitlines()
        if s.strip()
        and not re.fullmatch(
            r"(?:Page \d+ of \d+|[A-Za-z]+ \d{1,2}, 20\d\d|Chair(?:man)? Powell.s Press Conference|FINAL)",
            s.strip(),
        )
    ]
    parts = re.split(
        r"^([A-Z][A-Z’'-]+(?: [A-Z][A-Z’'-]+){1,4})[.:]\s+",
        "\n".join(lines),
        flags=re.MULTILINE,
    )
    assert parts[1] in ("CHAIR POWELL", "CHAIRMAN POWELL"), f
    for i in range(1, len(parts), 2):
        if parts[i] not in ("CHAIR POWELL", "CHAIRMAN POWELL"):
            continue
        words = parts[i + 1].split()
        if i == 1:
            for j in range(0, len(words), 140):
                add("opening", f.stem + "-" + str(j), words[j:])
        else:
            add("answer", f.stem + "-turn" + str((i + 1) // 2), words)
if not Path("content").is_dir():
    raise SystemExit("Missing content directory")
for f in sorted(Path("content").rglob("*.md")):
    if f.name in ["index.md", "README.md"] or f.parts[1] not in {
        "account-and-profile",
        "billing",
        "communities",
        "desktop",
        "discussions",
        "get-started",
        "issues",
        "organizations",
        "pages",
        "pull-requests",
        "repositories",
        "search-github",
    }:
        continue
    s = re.sub(r"^---\n.*?\n---\n", "", f.read_text(), count=1, flags=re.DOTALL)
    s = re.sub(
        r"\x60{3}.*?\x60{3}|<!--.*?-->|{%.*?%}|{{.*?}}|<[^>]*>", " ", s, flags=re.DOTALL
    )
    s = re.sub(r"^ *(?:#|\||!\[).*", " ", s, flags=re.MULTILINE)
    s = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", s)
    s = re.sub(r"https?://\S+|\x60[^\x60]*\x60", " ", s)
    words = [w for w in re.sub(r"[*_]+", "", s).split() if re.search("[a-zA-Z]", w)]
    add("documentation", str(f), words)
patterns = {"I": r"\bI\b", "you": r"\byou\b", "if": r"\bif\b"}
for group, items in groups.items():
    unique = {r[0]: r for r in items}
    sample = sorted(unique.values())[:200]
    if len(sample) < 200:
        raise SystemExit(f"Insufficient material for {group}")
    counts = {
        k: sum(bool(re.search(p, s, re.IGNORECASE)) for _, _, s in sample)
        for k, p in patterns.items()
    }
    print(group, len(unique), len(sample), counts)
