/** Constrain a literal match to Unicode letter, number and mark boundaries. */
export function wholeWordSource(source: string): string {
  return `(?<![\\p{L}\\p{N}\\p{M}_])(?:${source})(?![\\p{L}\\p{N}\\p{M}_])`;
}
