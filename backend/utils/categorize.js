const CATEGORY_KEYWORDS = [
  { category: 'Groceries', keywords: ['walmart', 'kroger', 'aldi', 'costco', 'safeway'] },
  { category: 'Restaurants', keywords: ['mcdonald', 'starbucks', 'chipotle', 'domino', 'kfc'] },
  { category: 'Transport', keywords: ['uber', 'lyft', 'shell', 'chevron', 'exxon', 'bp'] },
  { category: 'Entertainment', keywords: ['netflix', 'spotify', 'hulu', 'amc', 'cinema'] },
  { category: 'Rent', keywords: ['rent', 'apartment', 'property'] },
  { category: 'Utilities', keywords: ['comcast', 'xfinity', 'pg&e', 'verizon', 'at&t'] },
];

function categorizeTransaction(merchant = '', defaultCategory = 'Uncategorized') {
  const m = merchant.toLowerCase();
  for (const { category, keywords } of CATEGORY_KEYWORDS) {
    if (keywords.some(k => m.includes(k))) return category;
  }
  return defaultCategory;
}

module.exports = { categorizeTransaction };
