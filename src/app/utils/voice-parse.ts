export function parseVoiceExpense(text: string): { name: string; amount: number } | null {
  const match = text.match(/\d+/);
  if (!match) {
    return null;
  }

  const amount = Number(match[0]);

  const name = text
    .replace(match[0], '')
    .replace(/रुपए|रुपया|रुपये|rs|rupees|₹/gi, '')
    .trim();

  if (!name || amount <= 0) {
    return null;
  }

  return { name, amount };
}
