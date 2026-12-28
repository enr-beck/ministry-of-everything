/* Which story an applicant tells at the counter. The other desks never see it, so it is not part of the
   shift in src/shift.js, and new stories do not need a new SHIFT_VERSION. */

/* "species" is what the counter sees. A disguised shapeshifter therefore tells the story of whoever it
   pretends to be, otherwise the story would give it away. Two out of three times it is the story of that
   species, if there is one, and otherwise one of the three that fit everybody. */
export function storyFor(texts, request, c, species) {
  const { stories } = texts.requests[request];
  const own = texts.ownStories[species]?.[request];
  if (!own) return stories[c.story];
  /* c.story is used up by the choice between the two, so the queue number picks the general one */
  return c.story ? own : stories[Math.floor(c.number / 3) % stories.length];
}
