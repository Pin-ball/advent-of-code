from lib import ints, lines


def reports(input: str) -> list[list[int]]:
    return [ints(line) for line in lines(input)]


def is_safe(report: list[int]) -> bool:
    ordered = report == sorted(report) or report == sorted(report, reverse=True)
    steps = all(1 <= abs(a - b) <= 3 for a, b in zip(report, report[1:]))
    return ordered and steps


def part1(input: str):
    return sum(1 for report in reports(input) if is_safe(report))


def part2(input: str):
    return None
