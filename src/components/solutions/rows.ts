// Column spans that keep every row of linked cards full (docs/design-system.md: "every row full").
// Six-column grid from 1024px: 3 + 3 for pairs, 2 + 2 + 2 for threes; two columns from 768px, where an odd
// last card spans both. Literal class names so Tailwind generates them.
export function rowSpan(i: number, n: number): string {
  const lead = n % 3 === 0 ? 0 : n % 3 === 2 ? 2 : Math.min(4, n);
  const lg = i < lead ? 'lg:col-span-3' : 'lg:col-span-2';
  const md = n % 2 === 1 && i === n - 1 ? 'md:col-span-2' : '';
  return `${lg} ${md}`.trim();
}
