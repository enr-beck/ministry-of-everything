/* Small pieces of HTML that several pages need. */
export const bold = (text: string | number) => `<b>${text}</b>`;
export const list = (items: readonly string[], tag = 'ol') =>
  `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
export const table = (head: readonly string[], rows: readonly (readonly (string | number)[])[]) =>
  `<table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>` +
  rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('') +
  '</tbody></table>';
