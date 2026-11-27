# Bionic Reading for Claude Code

A Claude Code mod that draws Claude's replies in bionic reading style: the first half of
each word is bold, so your eye can glide along the line.

**rea**ding **th**is **sent**ence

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
