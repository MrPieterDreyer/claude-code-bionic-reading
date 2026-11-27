<p align="center">
  <img src="assets/hero.png" width="100%" alt="Rows of glowing neon bars in blue and pink, the first half of each bar brighter, like words in bionic reading">
</p>

<h1 align="center">Bionic Reading for Claude Code</h1>

<p align="center">
  A Claude Code mod that draws Claude's replies in bionic reading style: the first half of
  each word is bold, so your eye can glide along the line.
</p>

<p align="center">
  <img src="assets/demo-animated.svg" width="100%" alt="A terminal window where a blue scan line sweeps across a paragraph and each word turns bionic as it passes">
</p>

## Before and after

<p align="center">
  <img src="assets/demo-before-after.svg" width="100%" alt="The same three lines of a Claude reply shown plain, then with the first half of each word in bold">
</p>

Only the drawing changes. The saved conversation, `/copy` and what Claude remembers of its
own replies keep the plain text. Code blocks, inline code, file paths, web addresses,
headings and text that is already bold are left as they are.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install bionic-reading --marketplace MrPieterDreyer/claude-code-bionic-reading
```

Answer `y` to add the marketplace, then press Enter to pick the user scope.

From a shell:

```
claude plugin install bionic-reading --marketplace MrPieterDreyer/claude-code-bionic-reading
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with
`MrPieterDreyer/claude-code-bionic-reading`, then Add plugin.

## If the bold is hard to see

Many terminals draw bold as only a slightly brighter colour, or use a normal text weight
close to the bold one. Make the gap bigger in your terminal's font settings:

- Set the normal font weight lighter, for example 300.
- Keep the bold font weight at 700 (or higher, if your font has heavier weights).

A font with a wide range of weights helps, such as Cascadia Mono or JetBrains Mono.

## Adjusting the strength

`RATIO` at the top of `hooks/register.ts` sets how much of each word is bold: `0.5` (the
default) is the classic look, `0.4` or `0.3` is lighter.

## A note on the research

A 2024 controlled study found bionic reading does not make people read faster
(Snell, "No, Bionic Reading does not work", Acta Psychologica). Treat this mod as a
comfort setting: use it if you find replies easier on the eye.

## License

MIT
