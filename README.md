# 🎄 Advent of Code

My [Advent of Code](https://adventofcode.com) solutions, in TypeScript and Python,
run with [aoc-cli](https://github.com/Pin-ball/aoc-cli). Its README covers the tool in full.

## 🔧 Setup

Node ≥ 24, and Python ≥ 3.12 for the `py` track.

```bash
cp .env.example .env                # AOC_SESSION and AOC_USER_AGENT
ln -sf "$PWD/aoc" ~/.local/bin/aoc  # optional
aoc doctor                          # check it all works
aoc sync                            # fetch accepted answers, puzzles and inputs
```

To pick up the latest aoc-cli:

```bash
git fetch upstream && git merge upstream/main
```

## ⭐ Usage

```bash
aoc                     # interactive view
aoc new -d 12 ts py     # fetch a day, make the files
aoc run -d 12           # samples, then the real input
aoc submit 2            # send part 2
aoc test -y 2024        # re-check a whole year
```

Solutions live in `workspace/solutions/<lang>/src/<year>/dayNN/`, puzzles and
inputs in `workspace/puzzles/` (gitignored, except `meta.json`).
