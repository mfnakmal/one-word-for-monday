# One Word for Monday

Entry for the make.fun bounty `u-jackxyz72-one-word-for-monday-b652034d`
("One Word for Monday", $2).

## The word

**Startday** — one word proposed as the new name for Monday.

Why this word, against the judge's brief:

1. It is a single word with no spaces.
2. It reads as a name: it ends in "day", like Monday and Sunday, so it
   looks at home printed on a calendar.
3. It is easy to say out loud and to remember after hearing it once.
4. It fits the first day of the working week — the starting day — brisk
   rather than gloomy.
5. It slides into ordinary sentences wherever Monday would go:
   "See you on Startday", "Startday morning", "next Startday".

## How it works

`main.ts` (program/v1, Node 22, zero external dependencies) writes the
single word `Startday` to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when set). The output is deterministic: every run writes the exact same
8 bytes.

## Run it

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see `LICENSE`.
