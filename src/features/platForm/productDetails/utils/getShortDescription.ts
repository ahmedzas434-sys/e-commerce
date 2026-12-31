const MAX_LENGTH = 155;

/**
 * One short line for link previews. The API separates rows with line breaks and
 * a name from its value with a tab: "Material\tCotton" becomes "Material: Cotton".
 */
export function getShortDescription(text: string) {
  const line = text
    .trim()
    .replace(/\t+/g, ": ")
    .replace(/\s*\n\s*/g, ", ");
  if (line.length <= MAX_LENGTH) return line;

  // Cut at a space, so no word is broken.
  const cut = line.slice(0, MAX_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.:;]$/, "")}…`;
}
