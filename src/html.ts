/* Small pieces of HTML that several pages need. */
export const bold = (text) => `<b>${text}</b>`;
export const list = (items, tag = 'ol') =>
  `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
export const table = (head, rows) =>
  `<table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>` +
  rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('') +
  '</tbody></table>';
