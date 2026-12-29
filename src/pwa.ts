/* Installable app: registers the service worker, looks for new versions and points them out. */
import { $, leave, state } from './session.ts';

/* How often an open page checks, in milliseconds */
const INTERVAL = 5 * 60 * 1000;

/* Empty during development, the build fills it in (vite.config.ts) */
export const version = document.querySelector<HTMLMetaElement>('meta[name=version]')!.content;

export function startServiceWorker() {
  $('reload').onclick = () => {
    /* The new version may compute a different shift, which would not fit the result of this one */
    if (state) leave();
    location.reload();
  };
  const worker = navigator.serviceWorker;
  if (!worker || !version) return;
  /* Browsers do not reliably look for a new offline copy by themselves */
  const update = async () => {
    try {
      await (await worker.register('./service-worker.js', { updateViaCache: 'none' })).update();
    } catch {}
  };
  update();
  const updateIfVisible = () => {
    if (!document.hidden) update();
  };
  setInterval(updateIfVisible, INTERVAL);
  document.addEventListener('visibilitychange', updateIfVisible);

  /* The service worker also changes on the first visit or if the page already came fresh from the network.
     The page is only outdated if the service worker has deleted the files of its own version.
     During a shift the notice has no button, so nobody switches version before it is over. */
  const compare = async () => {
    $('update').hidden = await caches.has('ministry-of-everything-files-' + version);
  };
  worker.addEventListener('controllerchange', () => {
    /* The browser reports the change before the old files are deleted */
    const controller = worker.controller!;
    if (controller.state === 'activated') compare();
    else
      controller.addEventListener('statechange', () => {
        if (controller.state === 'activated') compare();
      });
  });
}
