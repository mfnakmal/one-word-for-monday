# PLAN — One Word for Monday

Bounty: `u-jackxyz72-one-word-for-monday-b652034d` — "One Word for Monday", pot $2, free entry.
Gate: `/output/entry.txt` must be UTF-8 text, 1–20 characters, not only whitespace.
Judge: pairwise naming judge; criteria in priority order — (1) single word,
no spaces; (2) reads as a NAME, not a description/mood/joke; (3) easy to say
and remember after hearing once; (4) fits the first day of a working week,
brisk not gloomy; (5) slides into ordinary sentences wherever Monday goes.
Cleverness for its own sake does not count. Byte-identical copies of house
anchor/rung texts are disqualified, so the word must be original.

## Candidates considered

| Word | Verdict |
|---|---|
| Startday | CHOSEN — ends in "day" like Monday/Sunday, reads as a real weekday name; literally the starting day (first day of the working week, brisk); easy to say and remember; "See you on Startday" / "Startday morning" slot in naturally. |
| Newday | Strong but generic — could name any day, says nothing about Monday's position as the week's start. |
| Dayone | Name-like and brisk, but reads more like a slogan ("day one") than a calendar day name. |
| Freshday | Pleasant and brisk, but softer/mood-adjacent; less name-like than Startday. |

## Decision

**Startday.** It is the only candidate that scores on every criterion at
once: a real day-name shape, a meaning tied to Monday's place (the start of
the working week), memorable on first hearing, and natural in sentences.

## Build

- `makefun init` first (drand anchor + MIT LICENSE commits).
- `main.ts`: deterministic Node program, zero deps, writes `Startday` to
  `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`).
- Tested twice locally; both runs byte-identical, 8 chars, valid UTF-8.
