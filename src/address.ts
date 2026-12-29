/* The address of the game, and the way there from the old one (src/move). */
import type { LanguageId } from './lang/index.ts';

export const ADDRESS = 'https://ministry-of-everything.softcapgames.com/';
const WEBSITE = 'https://www.softcapgames.com/';

/* Takes the settings along behind the #, which browsers do not send to any server.
   public/settings.js picks them up there. page: '' or 'how-to-play/' */
export function addressWith(page: string) {
  const settings = new URLSearchParams({ moved: '1' });
  try {
    for (const name of ['language', 'colours', 'seen-version']) {
      const value = localStorage.getItem('ministry-of-everything-' + name);
      if (value) settings.set(name, value);
    }
  } catch {}
  return `${ADDRESS}${page}#${settings}`;
}

export const legalPage = (page: string, language: LanguageId) => `${WEBSITE}${language}/${page}/`;
