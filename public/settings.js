/* Runs before anything is drawn, so that the page does not flash in other colours. That is why it is neither
   a module nor TypeScript. A file of its own, because the server allows no scripts within a page. */
{
  const PREFIX = 'ministry-of-everything-';
  try {
    /* From the old address, see src/move. What was already chosen here stays. */
    const brought = new URLSearchParams(location.hash.slice(1));
    if (brought.has('moved')) {
      for (const name of ['language', 'colours', 'seen-version']) {
        const value = brought.get(name);
        if (/^[\w.]{1,20}$/.test(value ?? '') && localStorage.getItem(PREFIX + name) === null)
          localStorage.setItem(PREFIX + name, value);
      }
      history.replaceState(null, '', location.pathname + location.search);
    }
    const colours = localStorage.getItem(PREFIX + 'colours');
    if (colours) document.documentElement.dataset.colours = colours;
  } catch {}
}
