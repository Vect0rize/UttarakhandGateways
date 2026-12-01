export interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export interface ChatPropertySummary {
  id: string;
  title: string;
  city: string;
  location: string;
  type: string;
  price: number;
  priceDisplay: string;
  areaDisplay: string;
  bedrooms: number;
  configuration: string;
  purpose: 'sale' | 'rent';
  reraStatus?: string;
}

export interface SmartChatResult {
  reply: string;
  matchedProperties?: ChatPropertySummary[];
  suggestedAction?: 'calculator' | 'emi' | 'post-ad' | 'explore';
  isDeterministic?: boolean;
}

interface UnitSpec {
  key: string;
  name: string;
  hindiName: string;
  sqFt: number;
  aliases: RegExp;
}

const UNIT_SPECS: UnitSpec[] = [
  {
    key: 'pucca_bigha',
    name: 'Pucca Bigha (Plains)',
    hindiName: 'पक्का बीघा',
    sqFt: 27225,
    aliases: /\b(pucca\s*bigha|pakka\s*bigha|plains?\s*bigha|पक्का\s*बीघा)\b/i,
  },
  {
    key: 'kaccha_bigha',
    name: 'Kaccha Bigha',
    hindiName: 'कच्चा बीघा',
    sqFt: 9075,
    aliases: /\b(kaccha\s*bigha|kacha\s*bigha|कच्चा\s*बीघा)\b/i,
  },
  {
    key: 'uk_bigha',
    name: 'UK Hill Bigha',
    hindiName: 'पहाड़ी बीघा',
    sqFt: 6804,
    aliases: /\b(hill\s*bigha|pahadi\s*bigha|uttarakhand\s*bigha|uk\s*bigha|bigha|बीघा|पहाड़ी\s*बीघा)\b/i,
  },
  {
    key: 'nali',
    name: 'Nali',
    hindiName: 'नाली',
    sqFt: 2160,
    aliases: /\b(nalis?|naali|नाली)\b/i,
  },
  {
    key: 'mutthi',
    name: 'Mutthi',
    hindiName: 'मुट्ठी',
    sqFt: 135,
    aliases: /\b(mutthis?|muthi|मुट्ठी)\b/i,
  },
  {
    key: 'gaj',
    name: 'Gaj (Sq. Yards)',
    hindiName: 'गज',
    sqFt: 9,
    aliases: /\b(gajs?|gajj|guz|sq\.?\s*yards?|square\s*yards?|sq\.?\s*yds?|गज|वर्ग\s*गज)\b/i,
  },
  {
    key: 'sqft',
    name: 'Sq.Ft',
    hindiName: 'वर्ग फुट',
    sqFt: 1,
    aliases: /\b(sq\.?\s*ft\.?|sqft|square\s*feet|square\s*foot|वर्ग\s*फुट|स्क्वायर\s*फीट)\b/i,
  },
  {
    key: 'sqm',
    name: 'Sq. Meters',
    hindiName: 'वर्ग मीटर',
    sqFt: 10.7639,
    aliases: /\b(sq\.?\s*m(?:tr|eters?)?|sqm|square\s*meters?|वर्ग\s*मीटर)\b/i,
  },
  {
    key: 'acre',
    name: 'Acre',
    hindiName: 'एकड़',
    sqFt: 43560,
    aliases: /\b(acres?|एकड़)\b/i,
  },
  {
    key: 'hectare',
    name: 'Hectare',
    hindiName: 'हेक्टेयर',
    sqFt: 107639,
    aliases: /\b(hectares?|हेक्टेयर)\b/i,
  },
  {
    key: 'biswa',
    name: 'UK Biswa',
    hindiName: 'बिस्वा',
    sqFt: 340.2,
    aliases: /\b(biswas?|बिस्वा)\b/i,
  },
  {
    key: 'kanal',
    name: 'Kanal',
    hindiName: 'कनाल',
    sqFt: 5445,
    aliases: /\b(kanals?|कनाल)\b/i,
  },
  {
    key: 'marla',
    name: 'Marla',
    hindiName: 'मरला',
    sqFt: 272.25,
    aliases: /\b(marlas?|मरला)\b/i,
  },
  {
    key: 'katha',
    name: 'Katha',
    hindiName: 'कट्ठा',
    sqFt: 1361.25,
    aliases: /\b(kathas?|kattha|कट्ठा)\b/i,
  },
  {
    key: 'guntha',
    name: 'Guntha',
    hindiName: 'गुंठा',
    sqFt: 1089,
    aliases: /\b(gunthas?|गुंठा)\b/i,
  },
];

const UTTARAKHAND_LOCATIONS: Array<{ canonical: string; region: 'Garhwal' | 'Kumaon'; pattern: RegExp; notes: string }> = [
  { canonical: 'Dehradun', region: 'Garhwal', pattern: /\b(dehradun|doon|rajpur|sahastradhara|prem\s*nagar|clement\s*town|doiwala|jolly\s*grant|mussoorie\s*road|chakrata\s*road|देहरादून)\b/i, notes: 'State capital with strong MDDA residential, apartment, villa & commercial demand, airport/rail connectivity, and premier schools.' },
  { canonical: 'Rishikesh', region: 'Garhwal', pattern: /\b(rishikesh|aiims|visthapit|aam\s*bagh|seema\s*dental|tapovan|shyampur|narendranagar|ऋषिकेश|एम्स|विस्थापित)\b/i, notes: 'High-demand hub around AIIMS Rishikesh, Visthapit Colony, Aam Bagh, Seema Dental & Tapovan for residential plots, flats, and rentals.' },
  { canonical: 'Haridwar', region: 'Garhwal', pattern: /\b(haridwar|sidcul|kankhal|shivalik\s*nagar|bhupatwala|patanjali|roorkee|हरिद्वार)\b/i, notes: 'Major spiritual & industrial corridor (SIDCUL, Kankhal, Shivalik Nagar, NH-334) with strong gated plot and residential house demand.' },
  { canonical: 'Mussoorie', region: 'Garhwal', pattern: /\b(mussoorie|landour|kempty|barloganj|मसूरी)\b/i, notes: 'Iconic hill station (~6,500 ft MSL) prized for luxury cottages, boutique homestays, and panoramic Doon valley & snow views.' },
  { canonical: 'Nainital', region: 'Kumaon', pattern: /\b(nainital|mallital|tallital|pangot|jeolikote|नैनीताल)\b/i, notes: 'Premier Kumaon lake district destination known for heritage cottages, vacation homes, and year-round hospitality demand.' },
  { canonical: 'Mukteshwar', region: 'Kumaon', pattern: /\b(mukteshwar|ramgarh|sargakhet|nathuakhan|मुक्तेश्वर)\b/i, notes: 'Fruit-orchard belt (~7,500 ft MSL) famous for Nanda Devi & Trishul Himalayan views, wooden cottages, and peaceful second homes.' },
  { canonical: 'Bhimtal', region: 'Kumaon', pattern: /\b(bhimtal|sattal|naukuchiatal|भीमताल)\b/i, notes: 'Scenic lake belt with wider road access than Nainital, popular for lake-view villas, apartments, and homestay plots.' },
  { canonical: 'Haldwani', region: 'Kumaon', pattern: /\b(haldwani|kathgodam|lalkuan|हल्द्वानी|काठगोदाम)\b/i, notes: 'Commercial gateway of Kumaon with strong residential colony, independent house, commercial shop, and plot appreciation.' },
  { canonical: 'Almora', region: 'Kumaon', pattern: /\b(almora|kasar\s*devi|binsar|अल्मोड़ा)\b/i, notes: 'Cultural capital of Kumaon (Kasar Devi & Binsar belt) sought after for serene mountain retreats and long-stay cottages.' },
  { canonical: 'Ranikhet', region: 'Kumaon', pattern: /\b(ranikhet|majkhali|chiliyanaula|रानीखेत)\b/i, notes: 'Pine and cedar cantonment hill town prized for golf-course proximity and wide Himalayan snow vistas.' },
  { canonical: 'Dhanaulti', region: 'Garhwal', pattern: /\b(dhanaulti|suwakholi|धनोल्टी)\b/i, notes: 'High-altitude deodar forest belt near Mussoorie ideal for eco-cottages, snow-view plots, and boutique resorts.' },
  { canonical: 'Kanatal', region: 'Garhwal', pattern: /\b(kanatal|chamba|कनाताल)\b/i, notes: 'Scenic Chamba–Mussoorie ridge destination popular for homestays, camps, and valley-facing cottages.' },
  { canonical: 'Tehri Garhwal', region: 'Garhwal', pattern: /\b(tehri|new\s*tehri|tehri\s*lake|koti\s*colony|टिहरी)\b/i, notes: 'Emerging tourism & lake-view corridor around Tehri Lake with growing resort and cottage demand.' },
  { canonical: 'Lansdowne', region: 'Garhwal', pattern: /\b(lansdowne|dugadda|gumkhal|लैंसडाउन)\b/i, notes: 'Quiet oak-and-pine hill town close to Delhi-NCR via Kotdwar (~250 km), ideal for weekend cottages.' },
  { canonical: 'Kotdwar', region: 'Garhwal', pattern: /\b(kotdwar|bhabar|कोटद्वार)\b/i, notes: 'Foothill railhead gateway to Pauri & Lansdowne with affordable residential plots and houses.' },
  { canonical: 'Bhowali', region: 'Kumaon', pattern: /\b(bhowali|shyamkhet|भवाली)\b/i, notes: 'Central Kumaon junction connecting Nainital, Bhimtal, Mukteshwar & Kainchi Dham — very high cottage & flat demand.' },
  { canonical: 'Chakrata', region: 'Garhwal', pattern: /\b(chakrata|चकराता)\b/i, notes: 'Pristine mountain belt in Dehradun district; note tribal/cantonment zone restrictions—verify local purchase eligibility carefully.' },
  { canonical: 'Kausani', region: 'Kumaon', pattern: /\b(kausani|कौसानी)\b/i, notes: 'Celebrated for 300-km wide Trishul, Nanda Devi & Panchachuli snow-peak panoramas.' },
  { canonical: 'Uttarkashi', region: 'Garhwal', pattern: /\b(uttarkashi|harsil|barkot|उत्तरकाशी)\b/i, notes: 'Bhagirathi valley hub along the Gangotri spiritual & orchard belt.' },
  { canonical: 'Rudraprayag', region: 'Garhwal', pattern: /\b(rudraprayag|chopta|ukhimath|रुद्रप्रयाग)\b/i, notes: 'Alaknanda–Mandakini confluence & Chopta spiritual tourism corridor.' },
  { canonical: 'Devprayag', region: 'Garhwal', pattern: /\b(devprayag|देवप्रयाग)\b/i, notes: 'Sacred Ganga confluence town on NH-7 between Rishikesh and Srinagar Garhwal.' },
  { canonical: 'Auli', region: 'Garhwal', pattern: /\b(auli|joshimath|औली)\b/i, notes: 'High-altitude ski and Himalayan adventure destination.' },
];

function formatNum(n: number, maxDecimals = 2): string {
  if (!Number.isFinite(n)) return '0';
  if (n > 0 && n < 0.01) return n.toFixed(4);
  const rounded = Number(n.toFixed(maxDecimals));
  return rounded.toLocaleString('en-IN');
}

export function formatInrDisplay(amount: number, isRent = false): string {
  if (!Number.isFinite(amount) || amount <= 0) return 'Price on Request';
  if (isRent) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}/mo`;
  }
  if (amount >= 10000000) {
    return `₹${Number((amount / 10000000).toFixed(2))} Cr`;
  }
  if (amount >= 100000) {
    return `₹${Number((amount / 100000).toFixed(2))} Lakh`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function parseMoneyAmountInr(text: string): number | null {
  const lower = text.toLowerCase().replace(/,/g, '');

  const crMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:cr|crore|crores|करोड़)/i);
  if (crMatch) return parseFloat(crMatch[1]) * 10000000;

  const lakhMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs|l\b|लाख)/i);
  if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;

  const kMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:k|thousand|हजार)\b/i);
  if (kMatch) return parseFloat(kMatch[1]) * 1000;

  const rawRupeeMatch = lower.match(/(?:₹|rs\.?|inr)\s*(\d{4,10})(?:\b|$)/i) || lower.match(/\b(\d{6,10})\b/);
  if (rawRupeeMatch) return parseFloat(rawRupeeMatch[1]);

  return null;
}

function detectLandConversion(text: string): SmartChatResult | null {
  const clean = text.replace(/,/g, '').trim();
  const lower = clean.toLowerCase();

  // Avoid mistaking "250 sq m rule" legal ceiling question unless user asks conversion
  if (/\b(rule|law|ceiling|outsider|outside|allowed|permission|section\s*154|bhoo\s*kanoon)\b/i.test(lower) && !/\b(in|to|into|convert|kitna|kitne|बराबर)\b/i.test(lower)) {
    return null;
  }

  // Find which units appear in the message and in what order
  const foundUnits: Array<{ spec: UnitSpec; index: number }> = [];
  for (const spec of UNIT_SPECS) {
    // Skip generic 'uk_bigha' if pucca_bigha or kaccha_bigha already matched at same spot
    if (spec.key === 'uk_bigha' && foundUnits.some((f) => f.spec.key === 'pucca_bigha' || f.spec.key === 'kaccha_bigha')) {
      continue;
    }
    const m = spec.aliases.exec(clean);
    if (m && m.index !== undefined) {
      foundUnits.push({ spec, index: m.index });
    }
  }

  if (foundUnits.length === 0) {
    if (/\b(land\s*unit|unit\s*converter|land\s*calculator|area\s*calculator|bhoomi\s*calculator|भूमि\s*कैलकुलेटर)\b/i.test(lower)) {
      return {
        isDeterministic: true,
        suggestedAction: 'calculator',
        reply:
          `📐 **Uttarakhand Land Measurement Reference:**\n\n` +
          `• **1 Nali** = **2,160 sq.ft** = **240 Gaj** = **16 Mutthi** (~200.67 sq.m)\n` +
          `• **1 Mutthi** = **135 sq.ft** = **15 Gaj**\n` +
          `• **1 UK Hill Bigha (पहाड़ी बीघा)** = **3.15 Nali** = **6,804 sq.ft** = **756 Gaj**\n` +
          `• **1 Pucca Bigha (Plains)** = **3,025 Gaj** = **27,225 sq.ft** (~12.6 Nali)\n` +
          `• **1 Acre** = **20.17 Nali** = **4,840 Gaj** = **43,560 sq.ft**\n\n` +
          `💡 You can also ask me any exact conversion like **"2.5 Nali in Gaj"** or tap **Nali Calculator** above!`,
      };
    }
    return null;
  }

  foundUnits.sort((a, b) => a.index - b.index);
  const fromSpec = foundUnits[0].spec;
  const toSpec = foundUnits.length > 1 ? foundUnits[1].spec : null;

  // Extract quantity immediately before `fromSpec`, or first number in text, default 1
  const prefix = clean.slice(0, foundUnits[0].index + 24);
  const numBefore = prefix.match(/(\d+(?:\.\d+)?)\s*$/);
  const anyNum = clean.match(/(\d+(?:\.\d+)?)/);
  const qty = numBefore ? parseFloat(numBefore[1]) : anyNum ? parseFloat(anyNum[1]) : 1;

  if (!Number.isFinite(qty) || qty <= 0) return null;

  // Make sure this message is actually about area/conversion and not e.g. "200 gaj plot in dehradun"
  const hasPropertySearchWords = /\b(plot|flat|house|villa|cottage|land\s+for|property|properties|buy|rent|sale|available|show|dehradun|rishikesh|haridwar|nainital|mussoorie|mukteshwar|haldwani|bhimtal)\b/i.test(lower);
  const hasConversionIntent = /\b(convert|in|into|to|equal|equals|kitna|kitne|how\s*many|how\s*much|what\s*is|meaning|बराबर|कितना|कितने|=)\b/i.test(lower) || (!hasPropertySearchWords && foundUnits.length >= 1 && clean.split(/\s+/).length <= 7);

  if (hasPropertySearchWords && !/\b(convert|into|kitna|kitne|how\s*many)\b/i.test(lower)) {
    return null;
  }
  if (!hasConversionIntent) return null;

  const totalSqFt = qty * fromSpec.sqFt;
  const isGenericBigha = fromSpec.key === 'uk_bigha' && !/\b(hill|pahadi|uttarakhand|uk)\b/i.test(lower);

  if (toSpec && toSpec.key !== fromSpec.key) {
    const converted = totalSqFt / toSpec.sqFt;
    let extraNote = '';
    if (isGenericBigha) {
      const plainsSqFt = qty * 27225;
      const plainsConverted = plainsSqFt / toSpec.sqFt;
      extraNote = `\n\n*(Note: In plains areas like Haridwar/Dehradun plains, **${formatNum(qty)} Pucca Bigha** = **${formatNum(plainsConverted)} ${toSpec.name}** / ${formatNum(plainsSqFt)} sq.ft)*`;
    }
    return {
      isDeterministic: true,
      suggestedAction: 'calculator',
      reply:
        `📐 **Land Unit Conversion:**\n\n` +
        `• **${formatNum(qty)} ${fromSpec.name}** = **${formatNum(converted, 3)} ${toSpec.name}**\n\n` +
        `**Quick Breakdown for ${formatNum(qty)} ${fromSpec.name}:**\n` +
        `• **Sq.Ft:** ${formatNum(totalSqFt)} sq.ft\n` +
        `• **Gaj (Sq. Yards):** ${formatNum(totalSqFt / 9)} Gaj\n` +
        `• **Nali:** ${formatNum(totalSqFt / 2160, 3)} Nali (${formatNum(totalSqFt / 135, 1)} Mutthi)\n` +
        `• **Sq. Meters:** ${formatNum(totalSqFt / 10.7639)} sq.m` +
        extraNote,
    };
  }

  let bighaNote = '';
  if (isGenericBigha) {
    bighaNote = `\n• **If Plains Pucca Bigha:** ${formatNum(qty * 27225)} sq.ft (${formatNum(qty * 3025)} Gaj / ${formatNum((qty * 27225) / 2160)} Nali)`;
  }

  return {
    isDeterministic: true,
    suggestedAction: 'calculator',
    reply:
      `📐 **${formatNum(qty)} ${fromSpec.name} — Exact Equivalents:**\n\n` +
      `• **Square Feet:** **${formatNum(totalSqFt)} sq.ft**\n` +
      `• **Gaj (Sq. Yards):** **${formatNum(totalSqFt / 9)} Gaj**\n` +
      `• **Nali:** **${formatNum(totalSqFt / 2160, 3)} Nali** (${formatNum(totalSqFt / 135, 2)} Mutthi)\n` +
      `• **Square Meters:** **${formatNum(totalSqFt / 10.7639)} sq.m**\n` +
      `• **UK Hill Bigha:** **${formatNum(totalSqFt / 6804, 3)} Bigha**` +
      bighaNote +
      `\n\n💡 Tap **Nali Calculator** above to convert across all 18 land units!`,
  };
}

function detectEmiQuery(text: string): SmartChatResult | null {
  const lower = text.toLowerCase();
  if (!/\b(emi|home\s*loan|housing\s*loan|loan\s*calculator|monthly\s*installment|interest\s*rate|down\s*payment|होम\s*लोन|ईएमआई|किस्त)\b/i.test(lower)) {
    return null;
  }

  const principal = parseMoneyAmountInr(text);
  const rateMatch = lower.match(/(\d+(?:\.\d+)?)\s*%/);
  const yearsMatch = lower.match(/(\d{1,2})\s*(?:yr|yrs|year|years|साल|वर्ष)/i);

  const annualRate = rateMatch ? Math.min(25, Math.max(4, parseFloat(rateMatch[1]))) : 8.5;
  const years = yearsMatch ? Math.min(30, Math.max(1, parseInt(yearsMatch[1], 10))) : 20;

  const calcEmi = (p: number, rAnnual: number, tenureYears: number) => {
    const r = rAnnual / 12 / 100;
    const n = tenureYears * 12;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - p;
    return { emi, totalPayable, totalInterest };
  };

  if (principal && principal >= 50000) {
    const { emi, totalPayable, totalInterest } = calcEmi(principal, annualRate, years);
    const altYears = years === 20 ? 15 : 20;
    const alt = calcEmi(principal, annualRate, altYears);

    return {
      isDeterministic: true,
      suggestedAction: 'emi',
      reply:
        `🏦 **Home Loan EMI Estimate for ${formatInrDisplay(principal)}:**\n\n` +
        `• **Monthly EMI (${years} yrs @ ${annualRate}% p.a.):** **₹${Math.round(emi).toLocaleString('en-IN')}/month**\n` +
        `• **Principal Loan:** ${formatInrDisplay(principal)}\n` +
        `• **Total Interest:** ${formatInrDisplay(totalInterest)}\n` +
        `• **Total Payable:** ${formatInrDisplay(totalPayable)}\n` +
        `• **${altYears}-Year Comparison:** ₹${Math.round(alt.emi).toLocaleString('en-IN')}/month\n\n` +
        `📌 *Tip: In Uttarakhand, major banks finance RERA/MDDA-approved homes and Section 143 residential plots. Always confirm final bank sanction & LTV terms.*`,
    };
  }

  const sample50L = calcEmi(5000000, 8.5, 20);
  return {
    isDeterministic: true,
    suggestedAction: 'emi',
    reply:
      `🏦 **Home Loan & EMI Guidance (Uttarakhand):**\n\n` +
      `• **Typical Interest Rate:** ~**8.35% – 9.15% p.a.** (SBI, HDFC, PNB, Bank of Baroda)\n` +
      `• **Example (₹50 Lakh Loan @ 8.5% for 20 yrs):** **₹${Math.round(sample50L.emi).toLocaleString('en-IN')}/month**\n` +
      `• **Loan Eligibility on Land/Homes:** Banks require clear Khatauni title, **Section 143** residential order (for non-municipal plots), or **MDDA/HRDA/RERA** approved building plans.\n\n` +
      `💡 Tell me an exact amount—for example, **"EMI for 40 Lakh for 15 years at 8.5%"**—and I will calculate it instantly!`,
  };
}

function detectStampDutyQuery(text: string): SmartChatResult | null {
  const lower = text.toLowerCase();
  if (!/\b(stamp\s*duty|registry\s*(?:cost|charge|fee|rate)|registration\s*(?:cost|charge|fee)|circle\s*rate|स्टाम्प|रजिस्ट्री\s*खर्च)\b/i.test(lower)) {
    return null;
  }

  const propVal = parseMoneyAmountInr(text);
  if (propVal && propVal >= 100000) {
    const maleStamp = propVal * 0.05;
    const femaleStamp = propVal * 0.0375;
    const regFee = propVal * 0.02;
    return {
      isDeterministic: true,
      reply:
        `🏛️ **Estimated Uttarakhand Stamp Duty & Registry (${formatInrDisplay(propVal)}):**\n\n` +
        `• **Male Buyer (~5% Stamp + 2% Registry):** ~**${formatInrDisplay(maleStamp + regFee)}** (${formatInrDisplay(maleStamp)} + ${formatInrDisplay(regFee)})\n` +
        `• **Female Buyer (~3.75% Concessional Stamp* + 2% Registry):** ~**${formatInrDisplay(femaleStamp + regFee)}**\n\n` +
        `*Note: Female stamp duty concession in Uttarakhand applies up to the state-notified value slab, and duty is calculated on the higher of sale price or circle rate. Verify exact payable fees at the local Sub-Registrar office.*`,
    };
  }

  return {
    isDeterministic: true,
    reply:
      `🏛️ **Uttarakhand Stamp Duty & Registration Charges:**\n\n` +
      `• **Male Buyers:** **5%** Stamp Duty + **2%** Registration Fee (**~7% total**)\n` +
      `• **Female Buyers:** **3.75%** Concessional Stamp Duty (up to applicable state slab) + **2%** Registration Fee (**~5.75% total**)\n` +
      `• **Joint (Husband + Wife):** Typically **4.375%** Stamp Duty + **2%** Registration Fee\n` +
      `• **Basis:** Calculated on the **Circle Rate** or **Sale Deed Value**, whichever is higher.\n\n` +
      `💡 Share a property price (e.g., **"registry cost for 50 lakh"**) for an instant rupee breakdown!`,
  };
}

function summarizeProperty(p: any): ChatPropertySummary {
  const isRent = Boolean(
    p.purpose === 'rent' ||
    p.isAvailableForRent ||
    /rent|lease|pg/i.test(String(p.type || '')) ||
    /rent/i.test(String(p.category || ''))
  );
  const numericPrice = isRent && p.monthlyRent ? Number(p.monthlyRent) : Number(p.price || 0);
  const priceDisplay = p.priceDisplay || formatInrDisplay(numericPrice, isRent);

  return {
    id: String(p.id || ''),
    title: String(p.title || 'Property in Uttarakhand'),
    city: String(p.city || 'Uttarakhand'),
    location: String(p.locality || p.location || p.city || 'Uttarakhand'),
    type: String(p.type || 'Property'),
    price: numericPrice,
    priceDisplay,
    areaDisplay: String(p.areaDisplay || (p.areaSqFt ? `${p.areaSqFt} Sq.Ft` : '')),
    bedrooms: Number(p.bedrooms || 0),
    configuration: String(p.configuration || p.type || ''),
    purpose: isRent ? 'rent' : 'sale',
    reraStatus: p.reraStatus ? String(p.reraStatus) : undefined,
  };
}

function searchPropertiesWithContext(
  message: string,
  history: ChatHistoryItem[],
  rawProperties: any[]
): SmartChatResult | null {
  const lower = message.toLowerCase();

  // Check if message has property search / browse / city / type / budget / bhk signals
  const matchedLoc = UTTARAKHAND_LOCATIONS.find((l) => l.pattern.test(message));
  const bhkMatch = lower.match(/\b([1-6])\s*bhk\b/i);
  const isRentIntent = /\b(rent|rental|lease|pg|tenant|kiraya|kiraye|किराया|किराये)\b/i.test(lower);
  const isBuyIntent = /\b(buy|sale|purchase|kharidna|खरीदना)\b/i.test(lower);

  let requestedType: string | null = null;
  if (/\b(plots?|land|jamin|jameen|प्लॉट|जमीन|भूमि)\b/i.test(lower)) requestedType = 'Plot';
  else if (/\b(flats?|apartments?|studio|penthouse|फ्लैट|अपार्टमेंट)\b/i.test(lower)) requestedType = 'Flat';
  else if (/\b(villas?|विला)\b/i.test(lower)) requestedType = 'Villa';
  else if (/\b(cottages?|कॉटेज)\b/i.test(lower)) requestedType = 'Cottage';
  else if (/\b(homestays?|resorts?|hotels?|होमस्टे|रिसॉर्ट)\b/i.test(lower)) requestedType = 'Homestay';
  else if (/\b(houses?|independent|duplex|kothi|घर|मकान|कोठी)\b/i.test(lower)) requestedType = 'House';
  else if (/\b(commercial|shops?|offices?|showrooms?|दुकान|कमर्शियल)\b/i.test(lower)) requestedType = 'Commercial';
  else if (/\b(farm\s*house|farmhouse|agricultural|फार्महाउस|कृषि)\b/i.test(lower)) requestedType = 'Farmhouse';

  // Budget extraction ("under 50 lakh", "below 1 cr", "between 30 lakh and 60 lakh")
  let maxBudget: number | null = null;
  let minBudget: number | null = null;
  const betweenMatch = lower.match(/between\s+(\d+(?:\.\d+)?\s*(?:lakh|lac|l|cr|crore|k)?)\s*(?:and|to|-)\s*(\d+(?:\.\d+)?\s*(?:lakh|lac|l|cr|crore|k)?)/i);
  if (betweenMatch) {
    const b1 = parseMoneyAmountInr(betweenMatch[1]);
    const b2 = parseMoneyAmountInr(betweenMatch[2]);
    if (b1 && b2) {
      minBudget = Math.min(b1, b2);
      maxBudget = Math.max(b1, b2);
    } else if (b2) {
      // e.g. "between 30 and 60 lakh"
      const unitSuffix = (betweenMatch[2].match(/(lakh|lac|l|cr|crore|k)/i) || [''])[0];
      minBudget = parseMoneyAmountInr(`${betweenMatch[1]} ${unitSuffix}`);
      maxBudget = b2;
    }
  } else if (/\b(under|below|less\s*than|upto|up\s*to|within|max|budget|तक|कम)\b/i.test(lower)) {
    maxBudget = parseMoneyAmountInr(message);
  } else if (/\b(above|over|more\s*than|min|starting)\b/i.test(lower)) {
    minBudget = parseMoneyAmountInr(message);
  }

  const explicitBrowseWords = /\b(show|find|search|available|listings?|properties|property|options?|suggest|recommend|cheapest|lowest|luxury|near|in\s+[a-z]+|दिखाओ|चाहिए|प्रॉपर्टी)\b/i.test(lower);

  // Exclude legal / post-ad / calculator questions from triggering property search unless explicit browse
  if (/\b(how\s+to\s+(?:list|post|sell)|post\s+ad|commission|brokerage|platform\s+fee|section\s*143|section\s*154|outside\s*buyer|land\s*ceiling|khatauni|dakhil\s*kharij|stamp\s*duty|emi|home\s*loan)\b/i.test(lower) && !/\b(show|available|listings?)\b/i.test(lower)) {
    return null;
  }

  const hasSearchSignal = Boolean(
    matchedLoc ||
    requestedType ||
    bhkMatch ||
    maxBudget ||
    minBudget ||
    isRentIntent ||
    (explicitBrowseWords && /\b(property|properties|listings?|plot|flat|villa|house|cottage|rent|buy|cheapest|all)\b/i.test(lower))
  );

  if (!hasSearchSignal) return null;

  // Inherit city or type from recent user messages if user is doing a follow-up like "under 50 lakh" or "only plots"
  let effectiveLoc = matchedLoc;
  let effectiveType = requestedType;
  if ((!effectiveLoc || !effectiveType) && Array.isArray(history) && history.length > 0) {
    const recentUserTexts = history
      .filter((h) => h.role === 'user')
      .slice(-2)
      .map((h) => h.text)
      .reverse();
    const isShortFollowUp = message.trim().split(/\s+/).length <= 6 && (Boolean(maxBudget || minBudget || bhkMatch || requestedType || isRentIntent));
    if (isShortFollowUp) {
      for (const prev of recentUserTexts) {
        if (!effectiveLoc) {
          effectiveLoc = UTTARAKHAND_LOCATIONS.find((l) => l.pattern.test(prev));
        }
        if (!effectiveType) {
          if (/\b(plots?|land)\b/i.test(prev)) effectiveType = 'Plot';
          else if (/\b(flats?|apartments?)\b/i.test(prev)) effectiveType = 'Flat';
          else if (/\b(villas?)\b/i.test(prev)) effectiveType = 'Villa';
          else if (/\b(cottages?)\b/i.test(prev)) effectiveType = 'Cottage';
          else if (/\b(houses?)\b/i.test(prev)) effectiveType = 'House';
        }
      }
    }
  }

  // Filter active non-sold properties
  const activeList = (Array.isArray(rawProperties) ? rawProperties : [])
    .filter((p) => p && !p.isSold && !p.isDeleted && !p.isHidden && p.approvalStatus !== 'rejected')
    .map(summarizeProperty);

  // Also check sub-locality keywords like AIIMS, Visthapit, Aam Bagh, Seema Dental, Tapovan, Rajpur, SIDCUL
  const subLocalityMatch = lower.match(/\b(aiims|visthapit|aam\s*bagh|seema\s*dental|tapovan|rajpur|sahastradhara|doiwala|jolly\s*grant|sidcul|kankhal|shivalik\s*nagar|mallital|tallital|kasar\s*devi)\b/i);

  let filtered = activeList.filter((p, idx) => {
    const raw = rawProperties[idx] || {};
    const hay = `${p.title} ${p.city} ${p.location} ${raw.address || ''} ${raw.description || ''} ${p.type} ${p.configuration}`.toLowerCase();

    if (subLocalityMatch) {
      const subKey = subLocalityMatch[1].toLowerCase().replace(/\s+/g, ' ');
      if (!hay.includes(subKey) && p.city.toLowerCase() !== (effectiveLoc?.canonical.toLowerCase() || '')) {
        return false;
      }
    } else if (effectiveLoc) {
      if (
        p.city.toLowerCase() !== effectiveLoc.canonical.toLowerCase() &&
        !effectiveLoc.pattern.test(hay)
      ) {
        return false;
      }
    }

    if (isRentIntent && p.purpose !== 'rent') return false;
    if (isBuyIntent && !isRentIntent && p.purpose === 'rent') return false;

    if (effectiveType) {
      if (effectiveType === 'Plot' && !/\b(plot|land|agriculture)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'Flat' && !/\b(flat|apartment|studio|penthouse)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'Villa' && !/\b(villa|house|cottage|duplex)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'Cottage' && !/\b(cottage|villa|homestay)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'Homestay' && !/\b(homestay|resort|hotel|cottage)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'House' && !/\b(house|villa|duplex|independent)\b/i.test(`${p.type} ${p.configuration}`)) return false;
      if (effectiveType === 'Commercial' && !/\b(shop|office|showroom|commercial|warehouse|hotel|resort|restaurant|cafe)\b/i.test(`${p.type} ${raw.category || ''} ${p.configuration}`)) return false;
    }

    if (bhkMatch) {
      const targetBhk = parseInt(bhkMatch[1], 10);
      if (p.bedrooms !== targetBhk && !hay.includes(`${targetBhk} bhk`) && !hay.includes(`${targetBhk}bhk`)) {
        return false;
      }
    }

    if (maxBudget && p.price > 0 && p.price > maxBudget) return false;
    if (minBudget && p.price > 0 && p.price < minBudget) return false;

    return true;
  });

  // Sort if user asked for cheapest / lowest or highest / luxury
  if (/\b(cheapest|lowest|budget|affordable|sasta|सस्ता)\b/i.test(lower)) {
    filtered = [...filtered].filter((p) => p.price > 0).sort((a, b) => a.price - b.price);
  } else if (/\b(luxury|premium|highest|expensive)\b/i.test(lower)) {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  // If user only asked "tell me about Mussoorie" (city info without property words) AND 0 listings in that city, provide rich city guide + available listings
  if (filtered.length > 0) {
    const top = filtered.slice(0, 4);
    const filterDescParts: string[] = [];
    if (bhkMatch) filterDescParts.push(`${bhkMatch[1]} BHK`);
    if (effectiveType) filterDescParts.push(effectiveType === 'Plot' ? 'Plots/Land' : `${effectiveType}s`);
    else filterDescParts.push(isRentIntent ? 'Rental Properties' : 'Properties');
    if (subLocalityMatch) filterDescParts.push(`near ${subLocalityMatch[1].toUpperCase()}`);
    else if (effectiveLoc) filterDescParts.push(`in ${effectiveLoc.canonical}`);
    if (maxBudget) filterDescParts.push(`under ${formatInrDisplay(maxBudget, isRentIntent)}`);

    const heading = filterDescParts.join(' ');
    const lines = top.map((p, i) => {
      const specs = [p.type, p.bedrooms > 0 ? `${p.bedrooms} BHK` : '', p.areaDisplay].filter(Boolean).join(' • ');
      return `${i + 1}. **${p.title}** (${p.location})\n   💰 **${p.priceDisplay}**${specs ? ` • ${specs}` : ''}`;
    });

    const locNote = effectiveLoc ? `\n\n📍 *${effectiveLoc.canonical} Insight:* ${effectiveLoc.notes}` : '';
    const moreNote =
      filtered.length > top.length
        ? `\n\nShowing top **${top.length}** of **${filtered.length}** matching listings. Tap a property below or tap **Browse Listings** to view photos & contact owners directly (**0% Platform Fee**).`
        : `\n\nTap any listing below or use **Browse Listings** to view photos & call/WhatsApp the lister directly (**0% Platform Fee**).`;

    return {
      isDeterministic: true,
      matchedProperties: top,
      suggestedAction: 'explore',
      reply: `🏡 **Found ${filtered.length} ${heading}:**\n\n${lines.join('\n\n')}${locNote}${moreNote}`,
    };
  }

  // 0 exact matches -> be completely transparent, show city market insight if applicable + closest available listings + Post Your Requirement!
  if (activeList.length > 0) {
    const fallbackPool = effectiveLoc
      ? activeList.filter((p) => p.city.toLowerCase() === effectiveLoc!.canonical.toLowerCase())
      : [];
    const closest = (fallbackPool.length > 0 ? fallbackPool : activeList).slice(0, 3);
    const wantedLabel = [
      bhkMatch ? `${bhkMatch[1]} BHK` : '',
      effectiveType || (isRentIntent ? 'rental property' : 'property'),
      effectiveLoc ? `in ${effectiveLoc.canonical}` : '',
      maxBudget ? `under ${formatInrDisplay(maxBudget, isRentIntent)}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const closestLines = closest.map(
      (p, i) => `${i + 1}. **${p.title}** (${p.city}) — **${p.priceDisplay}**${p.areaDisplay ? ` • ${p.areaDisplay}` : ''}`
    );

    const locInsight = effectiveLoc ? `\n\n📍 **${effectiveLoc.canonical} (${effectiveLoc.region}):** ${effectiveLoc.notes}` : '';

    return {
      isDeterministic: true,
      matchedProperties: closest,
      suggestedAction: 'explore',
      reply:
        `🔎 Right now there are **0 exact live listings** matching **${wantedLabel || 'that exact filter'}** on Uttarakhand Gateways.${locInsight}\n\n` +
        `**Available Listings You Can Explore Right Now:**\n${closestLines.join('\n')}\n\n` +
        `💡 **Want owners to contact you?** Fill out the **"Post Your Requirement"** form on the Home screen with your budget & phone number—there is **No Platform Fee**!`,
    };
  }

  if (effectiveLoc) {
    return {
      isDeterministic: true,
      suggestedAction: 'explore',
      reply:
        `📍 **${effectiveLoc.canonical} (${effectiveLoc.region} Region):**\n${effectiveLoc.notes}\n\n` +
        `Use **Browse Listings** on the Home screen to explore live properties in ${effectiveLoc.canonical}, or submit **Post Your Requirement** so verified owners & local listers can reach out directly!`,
    };
  }

  return null;
}

export function buildLiveContextForAi(rawProperties: any[]): string {
  const active = (Array.isArray(rawProperties) ? rawProperties : [])
    .filter((p) => p && !p.isSold && !p.isDeleted && !p.isHidden && p.approvalStatus !== 'rejected')
    .map(summarizeProperty);

  if (active.length === 0) {
    return 'Currently 0 cached listings in memory; advise user to browse the home feed or submit Post Your Requirement.';
  }

  const byCity: Record<string, number> = {};
  for (const p of active) {
    byCity[p.city] = (byCity[p.city] || 0) + 1;
  }
  const citySummary = Object.entries(byCity)
    .map(([c, n]) => `${c} (${n})`)
    .join(', ');

  const sampleLines = active
    .slice(0, 18)
    .map((p) => `- ${p.title} | ${p.city} (${p.location}) | ${p.purpose.toUpperCase()} | ${p.priceDisplay} | ${p.type} ${p.bedrooms ? p.bedrooms + 'BHK' : ''} ${p.areaDisplay}`)
    .join('\n');

  return `Total Live Active Listings: ${active.length}\nCities with Active Listings: ${citySummary}\nLive Listings Snapshot:\n${sampleLines}`;
}

export function generateSmartUkgReply(params: {
  message: string;
  history?: ChatHistoryItem[];
  properties?: any[];
}): SmartChatResult {
  const trimmed = (params.message || '').trim();
  const lower = trimmed.toLowerCase();
  const history = params.history || [];
  const properties = params.properties || [];

  // 1. Pure Greetings & Casual Check-ins
  if (/^(hi+|hey+|hello+|namaste+|namaskar+|pranam+|hola+|good\s*(morning|afternoon|evening|day)|yo|sup|kese\s*ho|kaise\s*ho|how\s*are\s*you)[!.,? ]*$/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `Namaste! 🙏 I'm **UKG ChatBot**, your Uttarakhand real estate assistant.\n\n` +
        `Ask me anything directly, such as:\n` +
        `• **"Plots or flats in Rishikesh / Dehradun"**\n` +
        `• **"Convert 2.5 Nali to Gaj"**\n` +
        `• **"EMI for 50 Lakh"** or **"Registry cost for 40 Lakh"**\n` +
        `• **"Can outside buyers buy land in Uttarakhand?"**`,
    };
  }

  // 2. Gratitude / Polite Closings
  if (/^(thanks?|thank\s*you|thx|ty|dhanyawad|shukriya|धन्यवाद|शुक्रिया|great|awesome|ok|okay|got\s*it|nice|perfect)[!.,? ]*$/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `You're most welcome! 🙏 Happy to help with your Uttarakhand property search.\n\n` +
        `Whenever you're ready, ask me about **live listings by city/budget**, **Nali–Gaj conversions**, **EMI**, or **Uttarakhand land laws**!`,
    };
  }

  // 3. Identity / Help / Capabilities
  if (/\b(who\s*are\s*you|what\s*can\s*you\s*do|your\s*name|help\s*me|how\s*do\s*you\s*work|आप\s*कौन|क्या\s*कर\s*सकते)\b/i.test(lower) || lower === 'help') {
    return {
      isDeterministic: true,
      reply:
        `🤖 I am **UKG ChatBot**, the official assistant for **Uttarakhand Gateways**.\n\n` +
        `**Here is what I can do for you instantly:**\n` +
        `• **Search Live Listings:** Filter by city (Dehradun, Rishikesh, Haridwar, Nainital, Mukteshwar, etc.), budget, BHK, Buy or Rent\n` +
        `• **Exact Land Math:** Convert Nali, Mutthi, Gaj, UK Hill Bigha, Pucca Bigha, Acre & Sq.Ft\n` +
        `• **Home Loan & Registry Math:** Calculate monthly EMI & Uttarakhand Stamp Duty\n` +
        `• **Land Law Guidance:** Explain Section 154 (250 sq.m rule), Section 143, Khatauni, RERA & MDDA\n` +
        `• **Platform Help:** Guide you through **+ Post Ad FREE**, **Post Your Requirement**, and **UKG Assurance**`,
    };
  }

  // 4. Exact Land Unit Conversion & Area Calculator
  const landResult = detectLandConversion(trimmed);
  if (landResult) return landResult;

  // 5. Home Loan & EMI Calculator
  const emiResult = detectEmiQuery(trimmed);
  if (emiResult) return emiResult;

  // 6. Stamp Duty & Registration Charges
  const stampResult = detectStampDutyQuery(trimmed);
  if (stampResult) return stampResult;

  // 7. Live Property Search & City Discovery
  const searchResult = searchPropertiesWithContext(trimmed, history, properties);
  if (searchResult) return searchResult;

  // 8. Outside Buyers / Land Ceiling / Section 154 / Bhoo Kanoon
  if (/\b(outside|outsider|non[\s-]*domicile|other\s*state|delhi|nri|bhoo\s*kanoon|bhu\s*kanoon|section\s*154|250\s*sq|land\s*ceiling|land\s*law|can\s*i\s*buy\s*land|बाहर\s*के\s*लोग|भू\s*कानून|धारा\s*154)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `📜 **Uttarakhand Land Rules for Outside Buyers (Non-Domicile Citizens):**\n\n` +
        `• **Municipal / Urban Areas (Dehradun, Haridwar, Rishikesh, Haldwani Nagar Nigam & MDDA/HRDA limits):** **No 250 sq.m cap** on registered urban flats, apartments, or approved residential plots.\n` +
        `• **Rural / Non-Municipal Land (Section 154):** Non-domicile Indian citizens have traditionally been permitted up to **250 sq. meters (~2,691 sq.ft / ~1.24 Nali / ~299 Gaj)** per family for residential purpose, subject to current Uttarakhand Bhoo-Kanoon notifications & affidavit compliance.\n` +
        `• **Commercial / Homestay / Resort (>250 sq.m):** Requires project approval from the District Magistrate / State Government.\n\n` +
        `⚠️ *Always verify the plot's exact municipal vs. revenue village status and latest district regulations with a local property advocate before paying token money.*`,
    };
  }

  // 9. Section 143 / Khatauni / Dakhil Kharij / RERA / MDDA / Legal Checklist
  if (/\b(143|section\s*80|khatauni|khasra|bhulekh|devbhoomi|dakhil\s*kharij|mutation|rera|mdda|hrda|encumbrance|clear\s*title|documents?\s*(?:required|check|needed)|due\s*diligence|खतौनी|दाखिल\s*खारिज|धारा\s*143)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `🏛️ **Essential Uttarakhand Property Legal Verification Checklist:**\n\n` +
        `• **Khatauni (Devbhoomi Bhulekh):** Official revenue record showing exact landowner name(s), Khasra number, area, and any bank mortgage notes.\n` +
        `• **Section 143 (Non-Agricultural Order):** SDM order converting agricultural land into residential (*Abadi*) land—vital for construction approval and bank home loans.\n` +
        `• **MDDA / HRDA / RERA:** Check sanctioned layout/building map in development authority zones and RERA registration for multi-unit projects.\n` +
        `• **Encumbrance Certificate (EC):** 12–30 year Sub-Registrar search confirming no prior sale agreement or lien.\n` +
        `• **Dakhil-Kharij (Mutation):** Mandatory revenue title transfer in your name after Sale Deed registration.`,
    };
  }

  // 10. Post Your Requirement
  if (/\b(post\s*(?:your|my|a)?\s*requirement|buyer\s*request|requirement\s*form|cant\s*find|can't\s*find|looking\s*for\s*custom)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `📝 **How "Post Your Requirement" Works:**\n\n` +
        `1. Scroll to the **Post Your Requirement** card on the Home screen.\n` +
        `2. Choose **Buy** or **Rent**, select your **Property Type**, **Preferred City**, and **Budget Range**.\n` +
        `3. Enter your **Full Name** and **10-digit Mobile Number** and tap Submit.\n\n` +
        `Verified property owners and our team can then match suitable Uttarakhand listings to your exact budget—with **0% Platform Fee**!`,
    };
  }

  // 11. UKG Assurance
  if (/\b(assurance|ukg\s*assurance|verified|safe|trust|fraud|scam|fake)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `🛡️ **UKG Assurance & Safe Property Discovery:**\n\n` +
        `• **Transparent Disclosures:** Listings clearly display whether posted by a direct **Owner** or **Broker**, along with title tags (Section 143, MDDA, RERA, Freehold).\n` +
        `• **Zero Platform Fee:** Uttarakhand Gateways charges **0% commission/brokerage** to connect buyers, tenants, and listers.\n` +
        `• **UKG Assurance Section:** Available right on the Home screen for buyers seeking guided checklist clarity.\n` +
        `• **Independent Due Diligence:** Never pay advance token money before inspecting the site, original Sale Deed, and live Devbhoomi Khatauni.`,
    };
  }

  // 12. Posting / Selling / Renting out Property / Fees / Brokerage
  if (/\b(post\s*ad|sell|list\s*(?:my|a)?\s*property|upload\s*property|fee|fees|free|commission|brokerage|charges|owner|प्रॉपर्टी\s*बेचें|विज्ञापन)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      suggestedAction: 'post-ad',
      reply:
        `🏷️ **Post Your Property Ad for FREE (0% Platform Fee):**\n\n` +
        `1. Tap **"+ Post Ad"** (on the Home banner, bottom bar, or quick button above).\n` +
        `2. Choose **Sell Property** or **Rent / Lease Property**, and select **Owner** or **Broker**.\n` +
        `3. Sign in quickly via **Email OTP**, add photos, price, area (Gaj/Nali/Sq.Ft), and location.\n` +
        `4. Publish instantly—interested buyers & tenants can call, WhatsApp, or message you directly with **no middleman fee**!`,
    };
  }

  // 13. Login / Account / Contact / Support / Phone
  if (/\b(login|sign\s*in|signup|register|otp|account|password|contact|customer\s*care|support|phone\s*number|whatsapp|call\s*owner|chat\s*with\s*owner)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      reply:
        `📞 **Connecting with Owners & Account Help:**\n\n` +
        `• **Contact Property Owners:** Open any listing card to **Call**, **WhatsApp**, or **Send a Chat Message** directly to the owner/lister.\n` +
        `• **Passwordless Login:** Tap **Profile / Sign In** and enter your email to receive a fast **6-digit OTP**—no password required.\n` +
        `• **Saved & Dashboard:** Shortlist properties with the bookmark icon and manage all your posted ads or inquiries from **Profile**.`,
    };
  }

  // 14. Investment / Best Places / Garhwal vs Kumaon / Homestay Advice
  if (/\b(best\s*(?:place|city|area|location)|invest|investment|appreciation|return|rental\s*yield|garhwal|kumaon|hill\s*station|snow\s*view|himalaya\s*view|river\s*view|ganga)\b/i.test(lower)) {
    return {
      isDeterministic: true,
      suggestedAction: 'explore',
      reply:
        `🏔️ **Top Uttarakhand Real Estate Corridors by Goal:**\n\n` +
        `• **End-Use & Urban Rental Yield:** **Dehradun** (Rajpur Rd, Sahastradhara Rd, Doiwala) & **Rishikesh** (near AIIMS, Visthapit, Tapovan)\n` +
        `• **Gated Plots & Highway Connectivity:** **Haridwar** (Shivalik Nagar, Kankhal, NH-334) & **Haldwani**\n` +
        `• **Snow-View Second Homes & Boutique Homestays:** **Mukteshwar**, **Bhimtal / Bhowali**, **Mussoorie / Dhanaulti**, **Kanatal** & **Ranikhet**\n\n` +
        `💡 Tell me your **preferred city** and **budget** (e.g., *"plots in Rishikesh under 50 lakh"* or *"cottages in Mukteshwar"*), and I'll check live listings for you!`,
    };
  }

  // 15. Smart Contextual Catch-All (Never repeats generic "Welcome to Uttarakhand Gateways"!)
  const activeCount = (Array.isArray(properties) ? properties : []).filter(
    (p) => p && !p.isSold && !p.isDeleted && !p.isHidden && p.approvalStatus !== 'rejected'
  ).length;

  return {
    isDeterministic: false,
    reply:
      `I want to make sure I give you an exact answer regarding **"${trimmed.slice(0, 70)}"**! 🙏\n\n` +
      `Could you share a quick detail so I can pull the right info${activeCount > 0 ? ` from our **${activeCount} live listings**` : ''}?\n` +
      `• **Searching property?** Mention **City + Type/Budget** *(e.g., "Plots in Dehradun under 60 Lakh" or "Flats in Rishikesh")*\n` +
      `• **Converting land area?** Mention **Amount + Unit** *(e.g., "3 Nali in Gaj" or "500 Gaj in Sq.Ft")*\n` +
      `• **Loan or Registry cost?** Mention **Price** *(e.g., "EMI for 45 Lakh" or "Stamp duty on 50 Lakh")*\n` +
      `• **Legal rules?** Ask about **Section 154 (Outside Buyers)**, **Section 143**, or **Khatauni**`,
  };
}
