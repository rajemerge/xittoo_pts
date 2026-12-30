import { NepaliInputManager } from "nepali-keyboard";

const engine = new NepaliInputManager({ bindGlobal: false });

export const toNepali = (roman: string) =>
  engine.convertText(roman, roman.length, true).value;

export type Word = { start: number; roman: string; text: string };

export function romanize(
  prev: string,
  next: string,
  caret: number,
  word: Word | null,
) {
  const tail = next.slice(caret);
  const before = prev.slice(0, prev.length - tail.length);
  const head = next.slice(0, caret);
  let p = 0;
  while (p < head.length && head[p] === before[p]) p++;
  const added = head.slice(p);
  const removed = before.length - p;
  const keep = { value: next, caret, word: null as Word | null };
  if (!prev.endsWith(tail)) return keep;

  // is the cursor still at the end of the word being typed?
  const active =
    word &&
    before.length === word.start + word.text.length &&
    before.endsWith(word.text)
      ? word
      : null;

  let start: number, roman: string;
  if (/^[a-zA-Z]+$/.test(added) && !removed) {
    start = active ? active.start : p;
    roman = (active?.roman ?? "") + added;
  } else if (!added && removed === 1 && active) {
    start = active.start;
    roman = active.roman;
    do roman = roman.slice(0, -1);
    while (roman && toNepali(roman) === active.text);
  } else return keep;

  const text = roman ? toNepali(roman) : "";
  return {
    value: next.slice(0, start) + text + tail,
    caret: start + text.length,
    word: roman ? { start, roman, text } : null,
  };
}
