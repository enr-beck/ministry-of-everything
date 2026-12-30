/* Which story an applicant tells at the counter. The other desks never see it, so it is not part of the
   shift in src/shift.ts, and new stories do not need a new SHIFT_VERSION. */

import type { Texts } from './lang/index.ts';
import type { RequestId, Species } from './rules.ts';
import type { Applicant } from './shift.ts';

/* "species" is what the counter sees. A disguised shapeshifter therefore tells the story of whoever it
   pretends to be, otherwise the story would give it away. Two out of three times it is the story of that
   species, if there is one, and otherwise one of the three that fit everybody. Requests that only one
   species makes just have three stories, all of them its own. */
export function storyFor(
  texts: { requests: Texts['requests']; ownStories: Partial<Texts['ownStories']> },
  request: RequestId,
  c: Pick<Applicant, 'story' | 'number'>,
  species: Species,
) {
  const { stories } = texts.requests[request];
  const ownStories: Partial<Record<RequestId, string>> | undefined = texts.ownStories[species];
  const own = ownStories?.[request];
  if (!own) return stories[c.story]!;
  /* c.story is used up by the choice between the two, so the queue number picks the general one */
  return c.story ? own : stories[Math.floor(c.number / 3) % stories.length]!;
}
