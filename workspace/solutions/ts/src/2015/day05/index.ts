export const part1 = (input: string) => {
  let result = 0;
  const words = input.split("\n");
  const vowels = ["a", "e", "i", "o", "u"];
  const forbids = ["ab", "cd", "pq", "xy"];

  words.forEach((word) => {
    for (let i = 0; i < forbids.length; i++) {
      if (word.includes(forbids[i])) return;
    }

    const letters = word.split("");
    const wordVowels = letters.filter((letter) => vowels.includes(letter));
    if (wordVowels.length < 3) return;

    for (let i = 0; i < letters.length - 1; i++) {
      if (letters[i] === letters[i + 1]) {
        result++;
        return;
      }
    }
  });

  return result;
};

export const part2 = (input: string) => {
  const words = input.split("\n");
  let valid = 0;

  words.forEach((word) => {
    const letters = word.split("");

    // Pair check
    let validPair = false;
    let validPairs: Map<string, number> = new Map();

    let prevHash: string | null = null;
    for (let i = 0; i < letters.length; i++) {
      const letter_0 = letters[i];
      const letter_1 = letters[i - 1];

      const hash = letter_1 + letter_0;

      if (hash !== prevHash) {
        prevHash = hash;
        const count = validPairs.get(hash) ?? 0;
        validPairs.set(hash, count + 1);
      } else {
        prevHash = null;
      }
    }

    validPairs.forEach((count, _key) => {
      if (count >= 2) validPair = true;
    });

    // Mirror check
    let validMirror = false;
    let validMirrors: Map<string, number> = new Map();

    for (let i = 0; i < letters.length; i++) {
      const letter_0 = letters[i];
      const letter_1 = letters[i - 1];
      const letter_2 = letters[i - 2];

      if (letter_0 === letter_2) {
        const hash = letter_2 + letter_1 + letter_0;
        const count = validMirrors.get(hash) ?? 0;
        validMirrors.set(hash, count + 1);
      }
    }

    validMirrors.forEach((mirror) => {
      if (mirror >= 1) validMirror = true;
    });

    // Final check
    if (validPair && validMirror) {
      valid++;
    }
  });

  return valid;
};
