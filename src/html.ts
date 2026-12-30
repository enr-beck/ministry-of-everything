/* Small pieces of HTML that several pages need. */
export const bold = (text: string | number) => `<b>${text}</b>`;
export const list = (items: readonly string[], tag = 'ol') =>
  `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
/* A duration as minutes and seconds */
export const minutes = (seconds: number) =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
export const table = (head: readonly string[], rows: readonly (readonly (string | number)[])[]) =>
  `<table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>` +
  rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('') +
  '</tbody></table>';
/* One thing that lies at a desk: a drawer with its paper, a page of the book or a note in the locker.
   src/furniture.css draws them. */
export const section = (title: string, body: string) =>
  `<section class="sheet">${title && `<h2><span>${title}</span></h2>`}<div>${body}</div></section>`;
