from lib import ints


def columns(input: str) -> tuple[list[int], list[int]]:
    values = ints(input)
    return values[0::2], values[1::2]


def part1(input: str):
    left, right = columns(input)
    return sum(abs(a - b) for a, b in zip(sorted(left), sorted(right)))


def part2(input: str):
    left, right = columns(input)
    return sum(value * right.count(value) for value in left)
