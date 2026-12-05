export const GENERATOR_MATERIALS = [
  { id: "obsidian", label: "Smoked Obsidian Glass", priceBoost: 1200 },
  { id: "titanium", label: "Brushed Void Titanium", priceBoost: 1650 },
  { id: "linen", label: "Unbleached Belgian Linen", priceBoost: 850 },
  { id: "brass", label: "Aged Champagne Brass", priceBoost: 1450 },
];

export const GENERATOR_FORMS = [
  { id: "vessel", label: "Sealed Vessel", basePrice: 1400 },
  { id: "monolith", label: "Tabletop Monolith", basePrice: 2100 },
  { id: "instrument", label: "Pocket Instrument", basePrice: 1750 },
  { id: "folio", label: "Ceremonial Folio", basePrice: 1100 },
];

export const GENERATOR_NON_FUNCTIONS = [
  {
    id: "echo",
    label: "Refuses to Hold Echoes",
    score: 99.4,
    note: "Calibrated to remain indifferent to applause and conversation alike.",
  },
  {
    id: "time",
    label: "Tells Yesterday's Time",
    score: 99.9,
    note: "Guaranteed to be precisely twenty-four hours behind every urgent deadline.",
  },
  {
    id: "gravity",
    label: "Confirms Gravity Exists",
    score: 98.7,
    note: "Remains motionless on any flat surface as an ongoing physical demonstration.",
  },
  {
    id: "silence",
    label: "Absorbs Unasked Advice",
    score: 100.0,
    note: "Offers zero feedback, notifications, or actionable insights.",
  },
];

export const METER_PRESETS = [
  {
    id: "espresso",
    label: "A Practical Espresso Machine",
    score: 14,
    verdict: "Dangerously Productive",
    commentary: "Produces caffeine and momentum. Far too helpful for the USELESS™ Maison.",
  },
  {
    id: "watch",
    label: "A Mechanical Tourbillon",
    score: 68,
    verdict: "Respectably Redundant",
    commentary: "Your phone already tells the time, yet it insists on poetry. Promising.",
  },
  {
    id: "usl-notebook",
    label: "USELESS™ Unfinished Notebook",
    score: 97,
    verdict: "Masterfully Incomplete",
    commentary: "Stops you from finishing thoughts before they become obligations.",
  },
  {
    id: "usl-nothing-box",
    label: "USELESS™ Nothing Box",
    score: 100,
    verdict: "Absolute Non-Utility",
    commentary: "Zero function, maximum poise. The pinnacle of the USELESS™ standard.",
  },
];
