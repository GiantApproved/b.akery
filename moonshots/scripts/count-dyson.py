#!/usr/bin/env python3
"""Count Dyson swarm/sphere mentions in Moonshots spoken transcript blocks.

Usage: python3 scripts/count-dyson.py file1.txt [file2.txt ...]
A spoken block is any line starting with 'Starting point is'.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

PAT = re.compile(r"\bdyson\s+(swarm|swarms|sphere|spheres)\b", re.I)


def count_file(path: Path) -> int:
    text = path.read_text(encoding="utf-8", errors="replace")
    spoken = "\n".join(line for line in text.splitlines() if line.startswith("Starting point is"))
    return len(PAT.findall(spoken))


def main() -> None:
    if len(sys.argv) < 2:
        print("usage: python3 scripts/count-dyson.py FILE...", file=sys.stderr)
        sys.exit(2)
    total = 0
    for arg in sys.argv[1:]:
        n = count_file(Path(arg))
        print(f"{arg}: {n}")
        total += n
    print(f"total: {total}")


if __name__ == "__main__":
    main()
