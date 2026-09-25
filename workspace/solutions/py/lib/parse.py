"""Parsing helpers shared by every day, in every year."""

import re


def lines(text: str, on: str = "\n") -> list[str]:
    """Split on newlines, or on whatever you pass instead."""
    return text.split(on)


def ints(text: str) -> list[int]:
    """Every integer in the text, negatives included."""
    return [int(n) for n in re.findall(r"-?\d+", text)]


def grid(text: str) -> list[list[str]]:
    """Rows of characters, indexed grid[y][x]."""
    return [list(row) for row in lines(text)]
