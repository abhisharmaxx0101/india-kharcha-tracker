const iconRules: [string[], string][] = [
  [['cable', 'converter', 'socket', 'extension', 'hdmi', 'plug', 'charger'], 'electrical_services'],
  [['clock'], 'schedule'],
  [['lens', 'sunglasses', 'screen guard', 'glasses', 'sleeve'], 'visibility'],
  [['laundry', 'basket', 'shoe'], 'local_laundry_service'],
  [['hook', 'mount', 'shelf', 'rack', 'tool'], 'handyman'],
  [['tape', 'cutter', 'scissors'], 'content_cut'],
  [['airtel', 'recharge', 'ott', 'wifi', 'internet', 'jio'], 'wifi'],
  [['phone', 'iphone', 'samsung', 'mobile'], 'smartphone'],
  [['kirana', 'atta', 'chawal', 'sabzi', 'doodh', 'grocery'], 'shopping_basket'],
  [['khana', 'restaurant', 'chai', 'coffee', 'pizza'], 'restaurant'],
  [['petrol', 'diesel', 'car', 'taxi', 'uber', 'bus', 'train', 'flight'], 'directions_car'],
  [['dawai', 'medicine', 'doctor', 'hospital'], 'medical_services'],
  [['kapde', 'shirt', 'pant', 'thermal', 'jacket'], 'checkroom'],
  [['tv', 'soundbar', 'speaker', 'homepod'], 'tv'],
];

export function iconForExpense(name: string): string {
  const text = name.toLowerCase();
  const rule = iconRules.find(([words]) =>
    words.some(word => text.includes(word))
  );
  return rule ? rule[1] : 'receipt_long';
}
