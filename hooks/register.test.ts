import { expect, test } from 'claude-code/testing'

import { bionic } from './register'

test('bolds about half of each word', async () => {
  expect(bionic('reading this sentence')).toBe('**read**ing **th**is **sent**ence')
  expect(bionic('(hello, world.)')).toBe('(**hel**lo, **wor**ld.)')
  expect(bionic('a')).toBe('a')
})

test('never ends the bold part on a hyphen or apostrophe', async () => {
  expect(bionic('re-do')).toBe('**re**-do')
})

test('leaves inline code, paths, URLs and existing bold alone', async () => {
  expect(bionic('run `git push` now')).toBe('**ru**n `git push` **no**w')
  expect(bionic('see C:\\Users\\x and https://a.com')).toBe('**se**e C:\\Users\\x **an**d https://a.com')
  expect(bionic('**already bold** word')).toBe('**already bold** **wo**rd')
  expect(bionic('my_var = 42')).toBe('my_var = 42')
})

test('leaves fenced code blocks and headings alone', async () => {
  const md = '## Heading here\n```ts\nconst value = other\n```\nafter'
  expect(bionic(md)).toBe('## Heading here\n```ts\nconst value = other\n```\n**aft**er')
})

test('the hook passes the bionic text on to the drawing', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'AssistantMessage' }, (_, e, next) => {
    seen.push(e.props.text)
    return next(e)
  })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({
      plugin: 'bionic-reading',
      surface,
      component: 'AssistantMessage',
      props: { text: 'reading this', isFirstOfReply: true },
    })
    await ui.unmount()
  }

  expect(seen).toEqual(['**read**ing **th**is', '**read**ing **th**is'])
})
