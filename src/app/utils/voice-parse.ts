export function parseVoiceExpense(text: string): { name: string; amount: number } | null {
  const cleanText = text.replace(/(\d),(?=\d)/g, '$1');
  const amountMatch = cleanText.match(/\d+/);

  if (!amountMatch) {
    return null;
  }

  const amount = Number(amountMatch[0]);
  const name = cleanText
    .replace(amountMatch[0], '')
    .replace(/रुपए|रुपया|रुपये|rs|rupees|₹/gi, '')
    .trim();

  if (!name || amount <= 0) {
    return null;
  }

  return { name, amount };
}
