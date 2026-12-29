/* The page at the old address (GitHub Pages). Browsers go straight on to the new one, with the settings.
   The installed app belongs to the old address for good, so it explains how to install the new one. */
import { ADDRESS, addressWith } from '../address.ts';
import { scene } from '../art.ts';
import { chosenLanguage, texts, useLanguage } from '../i18n.ts';

/* Replaces the offline copy of the game, which would otherwise still start without a network */
navigator.serviceWorker?.register('./service-worker.js', { updateViaCache: 'none' }).catch(() => {
  /* No network, or not allowed here */
});

if (matchMedia('(display-mode: standalone)').matches) {
  useLanguage(chosenLanguage());
  document.getElementById('picture')!.innerHTML = scene(
    'vampire',
    'hardHat',
    'chicken',
    texts.counter.scene,
  );
  const go = document.getElementById('go') as HTMLAnchorElement;
  go.textContent = new URL(ADDRESS).host;
  go.href = addressWith('');
  document.getElementById('move')!.hidden = false;
} else location.replace(addressWith(''));
