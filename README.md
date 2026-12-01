# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Xyzar29/ovn02-dinner-table-argument/rank.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Xyzar29/ovn02-dinner-table-argument/reward.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp, funny sentence arguing an unpopular food opinion — the kind of
thing a guest would actually blurt out mid-meal and start a real argument
over dinner. Built for the [make.fun](https://make.fun) competition
[The Dinner Table Argument Line](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## The line

> Ketchup on steak isn't a crime, it's a rescue: that $30 ribeye was so overcooked the bottle was the kindest thing at the table.

127 characters, 24 words, one sentence. Ketchup on steak is the classic
dinner-table flashpoint; the line defends it, names the price, reveals the
steak was overcooked anyway, and ends on the sting that the bottle was the
kindest thing at the table.

## How it runs

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or
`/output/entry.txt` when that variable is unset), and refuses to write
anything outside the competition's 1–180 character gate.

```sh
node main.ts
```
