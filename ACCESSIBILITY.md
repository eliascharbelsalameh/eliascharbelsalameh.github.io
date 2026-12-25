# Accessibility

This site should work for everyone who visits it, whether they use a mouse, a
keyboard, a screen reader, a phone or a zoomed-in screen. The target is the
[Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
at level AA.

## What the site does

- **Keyboard.** Everything that works with a mouse also works with the
  keyboard. A "Skip to timeline" link comes first, and focus is always visible.
  `/` jumps to the search box and `Escape` closes the open preview, then the
  menu. What you Tab to is scrolled clear of the back-to-top button and the
  narration player, and on a phone a Highlights tile is swiped fully into view.
- **Previews on hover.** The preview that opens over a timeline entry also opens
  when the entry has keyboard focus. It stays open while the pointer is over it
  and `Escape` closes it without moving the pointer (WCAG 1.4.13).
- **Motion.** The site follows your system's "reduce motion" setting: the intro
  is not shown, the hero's robot shows a still frame, and cards appear without
  sliding. Without that setting, effects that start on their own stop within
  five seconds. The exceptions are the narration player's small level meter,
  which moves only while a narration you started is playing, and stops as soon
  as you pause it, and a figure that is an animation, which plays only once you
  open it, has a pause button, and under "reduce motion" waits for you to press
  play.
- **Listening.** Every card, the introduction, the player card, the robot and
  each section has a listen button that reads it aloud, in English or French.
  The voices are AI voices (ElevenLabs), and the player says so. Nothing plays
  until you press a listen button. The player at the foot of the screen can be
  paused, resumed or stopped, and shows captions with the words lit up as they
  are said. The button reports whether it is playing (it is a toggle), and the
  system's media controls work too.
- **Figures.** Every figure has a text description. Its thumbnail is a button
  that opens it full size in a dialog: the arrow keys step through the entry's
  figures, `Escape` closes it, and focus goes back to the thumbnail. An
  animation has no sound; its description says what happens in it.
- **The intro.** It plays once per visit (per browser tab session) and lasts
  about a second and a half. It covers no text and takes no clicks: the page can
  be read and used, with a mouse, a finger or the keyboard, while it plays.
- **Larger text.** The layout follows your browser's text size as well as its
  zoom: with larger text the header and the hero change to their narrower form,
  and at twice the size a phone still needs no sideways scrolling.
- **Contrast themes.** Under a Windows contrast theme the pressed buttons and
  the player card's bars use your theme's own highlight colour, and logos and
  the cards' drawings keep their own background.
- **Contrast.** Text and controls aim for at least 4.5:1 contrast (3:1 for large
  text and icons) in both the light and the dark theme.
- **Screen readers.** Buttons and regions have labels, the page language
  changes to French when you choose French, and the number of matching entries
  is announced when you filter. The French page says that the blog is in
  English. Decorative pictures and animations are hidden from screen readers.
- **Without JavaScript.** Every timeline entry is still listed, most important
  first. The section links stay on screen, and the menu and theme buttons,
  which need JavaScript, are left out. The blog pages are plain HTML.
- **Themes and print.** Light and dark themes follow your system until you pick
  one. The page prints as a short CV, with real headings and links in the PDF.

## Supported browsers

Current versions of Chrome, Edge, Firefox and Safari, on desktop and on phones.
Some effects (the theme switch reveal, the language crossfade and the
scroll-linked animations) only run in browsers that support them; other
browsers show the same content without the effect.

## Known limitations

- **The intro delays one part of the page.** On the first visit of a session it
  plays where the player card goes (on phones, where the key figures or, on a
  small screen, the buttons go), and that part appears as it ends, after about a
  second and a half. It is not shown when your system asks to reduce motion.
- **The "At a glance" map** is a visual summary and is hidden from screen
  readers. Each of its bars is an entry in the timeline list, so no information
  is lost.
- **Filters, views, the map, the terminal and the narration need
  JavaScript.** Without it you get the full list but not these tools.
- **The narration retells each card in a few spoken sentences** rather than
  reading it word for word, so it is a companion to the text, not a transcript.
  Its captions are shown on screen but hidden from screen readers, which
  already read the card itself. The highlighting of each word is timed from
  the recording's pauses, so it can run slightly ahead or behind the voice.
- **The organisations' logos** are decorative: the organisation is always
  named in the text beside them.
- **Testing.** The site has been checked with keyboard-only use and with
  contrast measurements, but not yet with every screen reader. Reports from
  screen reader users are especially welcome.

## Report a barrier

If something gets in your way, please say so:

- open an issue with the
  [Report a problem](https://github.com/eliascharbelsalameh/eliascharbelsalameh.github.io/issues/new?template=report-a-problem.yml)
  form and choose "Accessibility barrier", or
- write to esalameh@proton.me if you'd rather not use GitHub.

Saying which page, browser and assistive technology you were using helps.

_Last reviewed: 25 December 2026._
