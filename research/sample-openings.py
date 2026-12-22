"""Count forms of address in the first 80 words of two historical collections.
Run with 'docs' in the 2021 GitHub Docs checkout, or 'cbs' pointing at
a directory of Statistics Netherlands article JSONL files compressed with zstd.
Only aggregates and a digest of the sample are printed.
"""

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path


def docs(root):
    for f in sorted((root / "content").rglob("*.md")):
        if f.name in {"index.md", "README.md"} or "site-policy" in f.parts:
            continue
        s = re.sub(r"^---\n.*?\n---\n", "", f.read_text(), count=1, flags=re.DOTALL)
        s = re.sub(
            r"\x60{3}.*?\x60{3}|<!--.*?-->|{%.*?%}|{{.*?}}|<[^>]*>",
            " ",
            s,
            flags=re.DOTALL,
        )
        s = re.sub(r"^ *(?:#|\||!\[).*", " ", s, flags=re.MULTILINE)
        s = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", s)
        yield re.sub(r"https?://\S+|\x60[^\x60]*\x60", " ", s)


def cbs(root):
    for f in sorted(root.glob("part-*.zst")):
        with subprocess.Popen(["zstd", "-qdc", str(f)], stdout=subprocess.PIPE) as p:
            for row in p.stdout:
                item = json.loads(row)
                date = item.get("published_date") or item["url"]
                y = re.search(r"(?:^|/)((?:19|20)\d{2})(?:-|/|$)", str(date))
                if y and int(y[1]) < 2022:
                    yield item["text"]
            if p.wait() != 0:
                raise RuntimeError("Invalid input")


def digest(s):
    return hashlib.sha256(s.encode()).hexdigest()


def measure(stream, forms):
    unique = {}
    for s in stream:
        words = re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*", s.casefold())
        if len(words) < 80:
            continue
        chunk = words[:80]
        unique[digest(" ".join(chunk))] = bool(set(chunk) & forms)
    keys = sorted(unique)[:1000]
    print(
        json.dumps(
            {
                "eligible": len(unique),
                "sampled": len(keys),
                "with_address": sum(unique[k] for k in keys),
                "fingerprint": digest("".join(keys)),
            }
        )
    )


if __name__ == "__main__":
    source, path = sys.argv[1:]
    if source == "docs":
        measure(
            docs(Path(path)),
            {
                "you",
                "your",
                "yours",
                "you'll",
                "you'd",
                "you've",
                "you’re",
                "you’ll",
                "you’d",
                "you’ve",
                "you're",
            },
        )
    elif source == "cbs":
        measure(cbs(Path(path)), {"je", "jij", "jouw", "jou", "u", "uw", "jullie"})
    else:
        raise SystemExit("Choose docs or cbs")
